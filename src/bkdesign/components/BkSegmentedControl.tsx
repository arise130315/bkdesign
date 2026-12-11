import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Icon, type IconName } from './Icon';
import { BkGlassLens, useBkGlassEnabled } from '../lib/liquid-glass';

export interface BkSegmentedControlOption {
  value: string;
  /** 可见文字。省略即为「纯图标」段。 */
  label?: string;
  /** 前置图标。省略即为「纯文字」段。 */
  icon?: IconName;
  /** 单项禁用:点击无响应(可抖动提示),不参与选中。 */
  disabled?: boolean;
  /** 悬浮提示;纯图标段还会用作无障碍名称。 */
  title?: string;
  /** 透传 data-testid,便于测试 / 埋点定位单段。 */
  testId?: string;
}

interface Props {
  value: string;
  options: BkSegmentedControlOption[];
  onChange: (value: string) => void;
  /** 分组的无障碍名称。 */
  ariaLabel: string;
  className?: string;
  /** 整条禁用。 */
  disabled?: boolean;
  /** 透传到根节点的 data-testid(选项级用各 option.testId)。 */
  testId?: string;
}

const ICON_SIZE = 16;
const ACTIVE_ATTR = 'data-bk-seg-active';

/**
 * 只按选项自身几何(+ track 内边距与列距)计算展开态所需自然宽度,
 * 故意不读 track.scrollWidth,避免绝对定位外扩的液态玻璃 <canvas> 透镜污染测量。
 */
function measureNaturalWidth(track: HTMLDivElement): number {
  const opts = track.querySelectorAll<HTMLElement>('[data-bk-seg-option]');
  if (opts.length === 0) return track.clientWidth;
  const st = getComputedStyle(track);
  const padX = (parseFloat(st.paddingLeft) || 0) + (parseFloat(st.paddingRight) || 0);
  const gap = parseFloat(st.columnGap) || parseFloat(st.gap) || 0;
  let total = padX + gap * Math.max(0, opts.length - 1);
  for (const opt of opts) {
    const rectW = opt.getBoundingClientRect().width;
    const baseW = rectW > 0 ? rectW : opt.offsetWidth;
    const optOverflow =
      opt.scrollWidth > Math.ceil(baseW) + 1 ? opt.scrollWidth - baseW : 0;
    const label = opt.querySelector<HTMLElement>('.bk-segmentedcontrol__label');
    let labelOverflow = 0;
    if (label && getComputedStyle(label).display !== 'none') {
      const labelRectW = label.getBoundingClientRect().width;
      const labelW = labelRectW > 0 ? labelRectW : label.clientWidth;
      if (label.scrollWidth > Math.ceil(labelW) + 1) {
        labelOverflow = label.scrollWidth - labelW;
      }
    }
    total += baseW + Math.max(optOverflow, labelOverflow);
  }
  return total;
}

/**
 * 通用液态玻璃分段控制器(bk-* 体系;遵循 Liquid Glass "Travel" 物理规范)。
 * 受控:由 value / onChange 驱动。液态玻璃开启时由 `<BkGlassLens />` 在各段间
 * 滑行、膨胀 (+12% W / +35% H) 并放大折射途经的文字与图标,支持按住拖选;
 * 关闭液态玻璃或无 WebGL2 时无缝退回平滑 CSS 滑块。样式见 styles/bk-segmentedcontrol.css。
 */
export function BkSegmentedControl({
  value,
  options,
  onChange,
  ariaLabel,
  className,
  disabled,
  testId,
}: Props) {
  const glassEnabled = useBkGlassEnabled();
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [compact, setCompact] = useState(false);
  const compactRef = useRef(false);
  const naturalWidthRef = useRef(0);
  const [shaking, setShaking] = useState<string | null>(null);
  const shakeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevValueRef = useRef(value);
  const clickInitiatedRef = useRef(false);

  compactRef.current = compact;

  const sig = options
    .map((o) => `${o.value}:${o.label ?? ''}:${o.icon ?? ''}`)
    .join('|');

  const positionThumb = useCallback((snap: boolean) => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;
    const active = track.querySelector<HTMLElement>(`[${ACTIVE_ATTR}="true"]`);
    if (!active) {
      thumb.style.opacity = '0';
      return;
    }
    if (snap) thumb.style.transition = 'none';
    thumb.style.opacity = '1';
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft - track.clientLeft}px)`;
    if (snap) {
      void thumb.offsetWidth;
      thumb.style.transition = '';
    }
  }, []);

  const recompute = useCallback((snap: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const st = getComputedStyle(track);
    const borderX =
      (parseFloat(st.borderLeftWidth) || 0) + (parseFloat(st.borderRightWidth) || 0);
    const rectW = track.getBoundingClientRect().width;
    const availableWidth = rectW > 0 ? Math.max(0, rectW - borderX) : track.clientWidth;
    if (availableWidth > 0) {
      if (!compactRef.current) {
        naturalWidthRef.current = measureNaturalWidth(track);
      }
      const fits = availableWidth + 1 >= naturalWidthRef.current;
      setCompact((prev) => (prev === !fits ? prev : !fits));
    }
    positionThumb(snap);
  }, [positionThumb]);

  useLayoutEffect(() => {
    const valueChanged = prevValueRef.current !== value;
    const clicked = valueChanged && clickInitiatedRef.current;
    prevValueRef.current = value;
    if (valueChanged) clickInitiatedRef.current = false;
    recompute(!clicked);
    if (!ready) {
      const id = requestAnimationFrame(() => setReady(true));
      return () => cancelAnimationFrame(id);
    }
    return undefined;
  }, [value, sig, compact, ready, recompute, glassEnabled]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver(() => recompute(true));
    ro.observe(track);
    return () => ro.disconnect();
  }, [recompute]);

  useEffect(
    () => () => {
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
    },
    [],
  );

  const handleClick = (opt: BkSegmentedControlOption) => {
    if (disabled) return;
    if (opt.disabled) {
      setShaking(opt.value);
      if (shakeTimer.current) clearTimeout(shakeTimer.current);
      shakeTimer.current = setTimeout(() => setShaking(null), 320);
      return;
    }
    if (opt.value !== value) {
      clickInitiatedRef.current = true;
      onChange(opt.value);
    }
  };

  return (
    <div
      ref={trackRef}
      className={`bk-segmentedcontrol${glassEnabled ? ' bk-segmentedcontrol--glass' : ''}${className ? ` ${className}` : ''}`}
      role="group"
      aria-label={ariaLabel}
      data-testid={testId}
      data-bk-glass-native=""
      data-ready={ready ? 'true' : undefined}
      data-compact={compact ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
    >
      {glassEnabled ? (
        <BkGlassLens value={value} orientation="horizontal" disabled={disabled} />
      ) : (
        <span ref={thumbRef} className="bk-segmentedcontrol__thumb" aria-hidden />
      )}
      {options.map((opt) => {
        const selected = opt.value === value;
        const hasIcon = opt.icon != null;
        const hasLabel = opt.label != null && opt.label !== '';
        return (
          <button
            key={opt.value}
            type="button"
            className={[
              'bk-segmentedcontrol__option',
              hasIcon ? 'bk-segmentedcontrol__option--has-icon' : '',
              hasLabel ? '' : 'bk-segmentedcontrol__option--icon-only',
              shaking === opt.value ? 'bk-segmentedcontrol__option--shake' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            disabled={disabled}
            aria-pressed={selected}
            aria-disabled={opt.disabled || undefined}
            aria-label={hasLabel ? undefined : (opt.title ?? opt.value)}
            title={opt.title}
            data-testid={opt.testId}
            data-bk-seg-option=""
            {...{ [ACTIVE_ATTR]: selected ? 'true' : undefined }}
            onClick={() => handleClick(opt)}
          >
            {glassEnabled && selected ? (
              <span data-glass-highlight="" className="bk-segmentedcontrol__highlight" aria-hidden />
            ) : null}
            <span className="bk-segmentedcontrol__content">
              {hasIcon ? <Icon name={opt.icon as IconName} size={ICON_SIZE} /> : null}
              {hasLabel ? (
                <span className="bk-segmentedcontrol__label">{opt.label}</span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
