import {
  useEffect,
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

const SPLIT_SPRING = { omega: 13, zeta: 0.78 } as const;
const MERGE_SPRING = { omega: 15, zeta: 0.92 } as const;

/**
 * BkGlassSplitAction — 1 按钮 ↔ 多按钮液态水滴分裂合拢容器(Split / Coalesce 动词)。
 *
 * 使用规范(bkdesign):
 * - 适用场景:1 个入口按钮原地分裂成 2–3 个成组状态按钮(如全部项目「选择」↔「删除」+「取消」、
 *   行内二次确认「删除」↔「确认」+「取消」等)。
 * - 物理机制:复用全站共享 WebGL2 `COHESION` 元球距离场——运动期间(`data-bk-liquid-split="moving"`)
 *   将邻接融合软度提升至 `0.48 × h`,由共享弹簧经纯 `translate3d` 与轻量 `glass-move`(零重排、零整页
 *   `drawDom`)在 GPU 120 FPS 驱动子按钮从锚钮本体拉丝分裂、断开微弹,收起时平滑淡出并反向回融进锚钮
 *   (卸载前锁定隐藏防 1 帧幻影闪回),落定后自动恢复常规间距与 0 RAF 休眠。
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

  const [mounted, setMounted] = useState(expanded);
  const [moving, setMoving] = useState(false);

  const springRef = useRef<Spring>({ x: expanded ? 1 : 0, v: 0 });
  const mountedRef = useRef(mounted);
  mountedRef.current = mounted;
  const expandedRef = useRef(expanded);
  expandedRef.current = expanded;
  const didInitRef = useRef(false);

  const reducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Keep mounted state in sync before layout paint so buds mount synchronously when opening
  useLayoutEffect(() => {
    const engine = glassEnabled && isBkGlassEnabled() ? getGlassEngine() : null;
    if (!engine || reducedMotion()) {
      springRef.current = { x: expanded ? 1 : 0, v: 0 };
      setMounted(expanded);
      setMoving(false);
      didInitRef.current = true;
      return;
    }

    if (!didInitRef.current) {
      didInitRef.current = true;
      springRef.current = { x: expanded ? 1 : 0, v: 0 };
      setMounted(expanded);
      setMoving(false);
      return;
    }

    if (expanded) {
      if (!mountedRef.current) {
        springRef.current = { x: 0, v: 0 };
        setMounted(true);
      }
      setMoving(true);
    } else if (mountedRef.current) {
      setMoving(true);
    }
  }, [expanded, glassEnabled]);

  useEffect(() => {
    if (!moving || !mounted) return;
    const engine = glassEnabled && isBkGlassEnabled() ? getGlassEngine() : null;
    const root = rootRef.current;
    const buds = budsRef.current;
    if (!engine || !root || !buds) {
      setMoving(false);
      if (!expanded) setMounted(false);
      return;
    }

    const anchorWrap = anchorWrapRef.current;
    const anchorHost = anchorWrap?.querySelector<HTMLElement>('[data-glass-host]') ?? null;
    const budEls = Array.from(buds.children).filter((n): n is HTMLElement => n instanceof HTMLElement);

    // Measure true resting-slot distance from each bud center to anchor center (zero far-side overshoot)
    buds.style.transform = '';
    buds.style.opacity = '';
    for (const el of budEls) {
      el.style.transform = '';
    }
    const anchorRect = anchorWrap?.getBoundingClientRect() ?? null;
    const anchorCenterX = anchorRect ? anchorRect.left + anchorRect.width / 2 : 0;
    const dir = direction === 'left' ? 1 : -1;
    const fallbackTravel = Math.max(24, Math.round(buds.offsetWidth * 0.56) + 8) * dir;
    const deltas = budEls.map((el) => {
      if (!anchorRect) return fallbackTravel;
      const r = el.getBoundingClientRect();
      return anchorCenterX - (r.left + r.width / 2);
    });

    const target = expanded ? 1 : 0;
    const tune = expanded ? SPLIT_SPRING : MERGE_SPRING;

    buds.style.visibility = 'visible';

    const notifyMoved = () => {
      const hosts = root.querySelectorAll<HTMLElement>('[data-glass-host]');
      for (const h of hosts) h.dispatchEvent(new Event('glass-move'));
    };

    const clearInline = () => {
      buds.style.transform = '';
      buds.style.opacity = '';
      buds.style.visibility = '';
      for (const el of budEls) {
        el.style.transform = '';
      }
    };

    const applyFrame = (x: number) => {
      // Smooth liquid emergence & clean dissolve back into anchor center without peeking out far side.
      // Keep opacity on `.bk-glass-split__buds` so `engine.ts` reads `budOp` for WebGL2 cohesion fade.
      const alpha = expanded ? clamp((x - 0.05) / 0.42) : clamp((x - 0.08) / 0.58);
      buds.style.opacity = alpha.toFixed(3);
      if (budEls.length > 0) {
        for (let i = 0; i < budEls.length; i++) {
          const el = budEls[i]!;
          const offsetX = (1 - x) * (deltas[i] ?? fallbackTravel);
          el.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
        }
      } else {
        const offsetX = (1 - x) * fallbackTravel;
        buds.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
      }
      notifyMoved();
    };

    applyFrame(springRef.current.x);

    const stop = engine.drive((dt) => {
      const s = springRef.current;
      stepSpring(s, target, tune, dt);
      applyFrame(s.x);
      if (expanded) {
        if (Math.abs(1 - s.x) < 0.004 && Math.abs(s.v) < 0.025) {
          s.x = 1;
          s.v = 0;
          clearInline();
          notifyMoved();
          setMoving(false);
          return false;
        }
        return true;
      }
      if (s.x <= 0.02) {
        s.x = 0;
        s.v = 0;
        // Keep hidden until React unmounts `mounted = false` — prevents 1-frame phantom teleport flash
        buds.style.opacity = '0';
        buds.style.visibility = 'hidden';
        if (anchorHost) {
          anchorHost.dispatchEvent(new Event('glass-move'));
        }
        setMoving(false);
        setMounted(false);
        return false;
      }
      return true;
    });

    return () => {
      stop();
      // Only clear inline transform/opacity if staying expanded; keep hidden when collapsing/unmounting
      if (expandedRef.current) {
        clearInline();
      }
    };
  }, [moving, mounted, expanded, direction, glassEnabled]);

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
