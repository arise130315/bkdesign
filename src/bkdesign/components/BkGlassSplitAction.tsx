import {
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  clamp,
  getGlassEngine,
  isBkGlassEnabled,
  stepSpring,
  useBkGlassEnabled,
  type Spring,
} from '../lib/liquid-glass';

export interface BkGlassSplitActionProps {
  /** false = 单钮收起态(如「选择」); true = 展开多钮态(如「删除」+「取消」)。 */
  expanded: boolean;
  /** 始终留在锚位的按钮(收起态为「选择」,展开态原地切换为「取消」)。 */
  anchor: ReactNode;
  /** 展开后从锚钮分裂出来的子按钮(1–3 个,如「删除」)。 */
  children: ReactNode;
  /** 分裂方向:'left' 向锚钮左侧长出(默认,适合右上角工具栏); 'right' 向右侧长出。 */
  direction?: 'left' | 'right';
  className?: string;
  role?: string;
  'aria-label'?: string;
}

const SPLIT_SPRING = { omega: 13.5, zeta: 0.82 } as const;
const MERGE_SPRING = { omega: 15, zeta: 0.92 } as const;
const REST_GAP_PX = 8;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const u = clamp((x - edge0) / (edge1 - edge0));
  return u * u * (3 - 2 * u);
}

/**
 * BkGlassSplitAction — 1 按钮 ↔ 多按钮液态水滴分裂合拢容器(Split / Coalesce 动词)。
 *
 * 使用规范(bkdesign):
 * - 适用场景:1 个入口按钮原地分裂成 2–3 个成组状态按钮(如全部项目「选择」↔「删除」+「取消」、
 *   行内二次确认「删除」↔「确认」+「取消」等)。
 * - 物理机制:复用全站共享 WebGL2 `COHESION` 元球距离场——运动期间(`data-bk-liquid-split="moving"`)
 *   同步驱动四维弹簧插值:①锚钮自身宽度逐帧 `glass-measure` 平滑形变(避免「批量选择↔取消」字宽突变
 *   造成跳移)、②子按钮槽宽 `0 ↔ naturalW` 与 `gap 0 ↔ 8px` 连续伸缩(无论左对齐/居中/右对齐容器均
 *   零跳动)、③每颗子按钮由锚钮正中心经 `translate3d` 拉丝分裂并回拢、④容器透明度联动 WebGL2 元球
 *   融合淡出。落定后清空全部行内样式并恢复 0 RAF 休眠。
 * - 无障碍与降级:`data-bk-glass="off"`、`prefers-reduced-motion: reduce` 或无 WebGL2(如 jsdom)
 *   下同步显隐,零延时零残留。
 */
export function BkGlassSplitAction({
  expanded,
  anchor,
  children,
  direction = 'left',
  className,
  role,
  'aria-label': ariaLabel,
}: BkGlassSplitActionProps) {
  const glassEnabled = useBkGlassEnabled();
  const rootRef = useRef<HTMLDivElement>(null);
  const anchorWrapRef = useRef<HTMLSpanElement>(null);
  const budsRef = useRef<HTMLDivElement>(null);

  // Keeping `mounted = expanded || rendered` mounts buds on the exact commit `expanded` turns true,
  // eliminating any 1-frame pre-mount paint jump before `useLayoutEffect` locks frame 0.
  const [rendered, setRendered] = useState(expanded);
  const [moving, setMoving] = useState(false);
  const mounted = expanded || rendered;

  const springRef = useRef<Spring>({ x: expanded ? 1 : 0, v: 0 });
  const anchorWidthRef = useRef<number | null>(null);
  const prevExpandedRef = useRef(expanded);
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;

  const reducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const anchorWrap = anchorWrapRef.current;
    const anchorEl =
      anchorWrap?.querySelector<HTMLElement>('[data-glass-host]') ??
      (anchorWrap?.firstElementChild instanceof HTMLElement ? anchorWrap.firstElementChild : null);
    const buds = budsRef.current;

    const engine = glassEnabled && isBkGlassEnabled() ? getGlassEngine() : null;
    const changed = prevExpandedRef.current !== expanded;
    prevExpandedRef.current = expanded;

    // When WebGL2 glass is disabled or reduced-motion is active (including mid-flight toggles),
    // always clear inline split geometry and settle immediately with zero residual half-open state.
    if (!engine || reducedMotion()) {
      springRef.current = { x: expanded ? 1 : 0, v: 0 };
      if (root) {
        root.dataset.bkLiquidSplit = 'idle';
        delete root.dataset.bkLiquidSplitBlend;
        delete root.dataset.bkLiquidSplitAnchorPeak;
        root.style.gap = '';
      }
      if (anchorEl) {
        anchorEl.style.width = '';
        anchorWidthRef.current = anchorEl.offsetWidth;
      }
      if (buds) {
        buds.style.width = '';
        buds.style.transform = '';
        buds.style.opacity = '';
        buds.style.visibility = '';
        for (const el of Array.from(buds.children)) {
          if (el instanceof HTMLElement) el.style.transform = '';
        }
      }
      setMoving(false);
      setRendered(expanded);
      return;
    }

    // Initial mount or non-toggle re-render: sync cached anchor width and mounted flag only
    if (!changed) {
      if (anchorEl && root?.dataset.bkLiquidSplit !== 'moving') {
        anchorWidthRef.current = anchorEl.offsetWidth;
      }
      if (expanded && !rendered) setRendered(true);
      return;
    }

    if (!root || !buds) {
      setMoving(false);
      setRendered(expanded);
      return;
    }

    if (expanded && !rendered) setRendered(true);
    setMoving(true);

    const budEls = Array.from(buds.children).filter((n): n is HTMLElement => n instanceof HTMLElement);

    // 1. Capture live visual width of the anchor button BEFORE switching to its new natural width
    const prevAnchorW =
      anchorWidthRef.current ??
      (anchorEl ? anchorEl.getBoundingClientRect().width : 0);

    // 2. Temporarily clear moving flag & inline geometry to measure exact resting slot sizes
    root.dataset.bkLiquidSplit = 'idle';
    root.style.gap = `${REST_GAP_PX}px`;
    buds.style.width = '';
    buds.style.transform = '';
    buds.style.opacity = '';
    buds.style.visibility = 'visible';
    for (const el of budEls) el.style.transform = '';
    if (anchorEl) anchorEl.style.width = '';

    const nextAnchorW = anchorEl ? anchorEl.offsetWidth : prevAnchorW;
    const naturalBudsW = buds.offsetWidth;
    const budsRect = buds.getBoundingClientRect();

    // Anchor width when collapsed (x = 0) vs expanded (x = 1)
    const anchorW0 = expanded ? prevAnchorW : nextAnchorW;
    const anchorW1 = expanded ? nextAnchorW : prevAnchorW;
    const anchorPeakW = Math.ceil(Math.max(anchorW0, anchorW1));
    const dir = direction === 'left' ? 1 : -1;
    const fallbackDelta = Math.max(24, Math.round(naturalBudsW * 0.56) + REST_GAP_PX) * dir;

    // Exact translation placing every bud dead-center behind anchor at x = 0 and at 0px at x = 1
    const deltas = budEls.map((el) => {
      const r = el.getBoundingClientRect();
      const center = r.left + r.width / 2;
      if (direction === 'left') {
        const dRight = budsRect.right - center;
        return dRight + anchorW0 / 2;
      }
      const dLeft = center - budsRect.left;
      return -(dLeft + anchorW0 / 2);
    });

    const target = expanded ? 1 : 0;
    const tune = expanded ? SPLIT_SPRING : MERGE_SPRING;

    // Synchronously mark moving & peak anchor width BEFORE frame 0 so engine.ts & glass-layer.tsx
    // never depend on async React state commit timing or reallocate anchor's canvas mid-flight.
    root.dataset.bkLiquidSplit = 'moving';
    if (anchorPeakW > 0) root.dataset.bkLiquidSplitAnchorPeak = `${anchorPeakW}`;

    const notifyMoved = (fullMeasure = false) => {
      const hosts = root.querySelectorAll<HTMLElement>('[data-glass-host]');
      for (const h of hosts) {
        if (fullMeasure && h === anchorEl) {
          h.dispatchEvent(new Event('glass-measure'));
        } else {
          h.dispatchEvent(new Event('glass-move'));
        }
      }
    };

    const clearInline = () => {
      delete root.dataset.bkLiquidSplitBlend;
      delete root.dataset.bkLiquidSplitAnchorPeak;
      root.style.gap = '';
      buds.style.width = '';
      buds.style.transform = '';
      buds.style.opacity = '';
      buds.style.visibility = '';
      for (const el of budEls) el.style.transform = '';
      if (anchorEl) anchorEl.style.width = '';
    };

    const applyFrame = (x: number) => {
      const t = clamp(x);
      // Continuous liquid cohesion pinch: thick metaball neck while emerging/merging (x < 0.36),
      // smoothly thinning to 0 by x = 0.84 so droplets detach gracefully BEFORE coming to rest.
      const cohesionBlend = 1 - smoothstep(0.36, 0.84, t);
      root.dataset.bkLiquidSplitBlend = cohesionBlend.toFixed(3);

      // Smoothly morph anchor pill width (`批量选择` ↔ `取消`) so its edge never snaps
      const curAnchorW = anchorW0 + (anchorW1 - anchorW0) * t;
      anchorWidthRef.current = curAnchorW;
      if (anchorEl && curAnchorW > 0) {
        anchorEl.style.width = `${curAnchorW.toFixed(2)}px`;
      }

      // Smoothly grow/shrink bud container width & gap so left/center/right parents never jump
      buds.style.width = `${(t * naturalBudsW).toFixed(2)}px`;
      root.style.gap = `${(t * REST_GAP_PX).toFixed(2)}px`;

      // Keep opacity on `.bk-glass-split__buds` so `engine.ts` reads `budOp` for WebGL2 cohesion fade
      const alpha = expanded ? clamp((x - 0.04) / 0.38) : clamp((x - 0.06) / 0.52);
      buds.style.opacity = alpha.toFixed(3);

      if (budEls.length > 0) {
        for (let i = 0; i < budEls.length; i++) {
          const el = budEls[i]!;
          const offsetX = (1 - x) * (deltas[i] ?? fallbackDelta);
          el.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
        }
      } else {
        const offsetX = (1 - x) * fallbackDelta;
        buds.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
      }

      // Use lightweight `glass-move` per frame (updates width without full getComputedStyle/DOM walks).
      notifyMoved(false);
    };

    // Lock frame 0 synchronously before browser paints — guarantees 0-frame jump
    applyFrame(springRef.current.x);

    const stop = engine.drive((dt) => {
      const s = springRef.current;
      stepSpring(s, target, tune, dt);
      applyFrame(s.x);
      if (expanded) {
        if (Math.abs(1 - s.x) < 0.01 && Math.abs(s.v) < 0.05) {
          s.x = 1;
          s.v = 0;
          // Synchronously flip to idle BEFORE clearing inline attrs so the current engine frame
          // can NEVER see `data-bk-liquid-split="moving"` with a deleted blend attribute.
          root.dataset.bkLiquidSplit = 'idle';
          clearInline();
          if (anchorEl) anchorWidthRef.current = anchorEl.offsetWidth;
          notifyMoved(true);
          setMoving(false);
          return false;
        }
        return true;
      }
      if (s.x <= 0.015) {
        s.x = 0;
        s.v = 0;
        root.dataset.bkLiquidSplit = 'idle';
        delete root.dataset.bkLiquidSplitBlend;
        delete root.dataset.bkLiquidSplitAnchorPeak;
        root.style.gap = '';
        buds.style.width = '0px';
        buds.style.opacity = '0';
        buds.style.visibility = 'hidden';
        if (anchorEl) {
          anchorEl.style.width = '';
          anchorWidthRef.current = anchorEl.offsetWidth;
          anchorEl.dispatchEvent(new Event('glass-measure'));
        }
        setMoving(false);
        setRendered(false);
        return false;
      }
      return true;
    });

    return () => {
      stop();
      root.dataset.bkLiquidSplit = 'idle';
      delete root.dataset.bkLiquidSplitBlend;
      delete root.dataset.bkLiquidSplitAnchorPeak;
      if (expandedRef.current) {
        clearInline();
        if (anchorEl) {
          anchorWidthRef.current = anchorEl.offsetWidth;
          anchorEl.dispatchEvent(new Event('glass-measure'));
        }
      }
    };
  }, [expanded, direction, glassEnabled]);

  return (
    <div
      ref={rootRef}
      role={role}
      aria-label={ariaLabel}
      data-bk-liquid-split={moving ? 'moving' : 'idle'}
      className={[
        'bk-glass-split',
        direction === 'right' ? 'bk-glass-split--right' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {mounted ? (
        <div
          ref={budsRef}
          className="bk-glass-split__buds"
          aria-hidden={!expanded || undefined}
        >
          {children}
        </div>
      ) : null}
      <span ref={anchorWrapRef} className="bk-glass-split__anchor">
        {anchor}
      </span>
    </div>
  );
}
