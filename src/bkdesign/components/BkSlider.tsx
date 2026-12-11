import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react';
import {
  CONTROL_PRESS,
  drawTrack,
  pressedLens,
  saturateControl,
  scaleOptics,
  sliderOptics,
  stepControlSpring,
  useGlassCanvas,
  type ControlSpring,
} from '../lib/liquid-glass';

export type BkSliderSize = 'sm' | 'md' | 'lg' | 'xl';

export interface BkSliderProps {
  id?: string;
  testId?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  'aria-label'?: string;
  name?: string;
  /** 填充色十六进制(默认跟随 Blink --bk-color-public-normal)。 */
  color?: string;
  size?: BkSliderSize;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  showValue?: boolean;
  disabled?: boolean;
  /** 静止时 1=白色磨砂药丸,0=始终清澈玻璃。按住始终转为清澈折射透镜。 */
  restFrost?: number;
  lensScale?: number;
  refraction?: number;
  dispersion?: number;
  rimIntensity?: number;
  magnification?: number;
  motionStretch?: number;
  className?: string;
}

// Verbatim hero RangeSlider design units from bilalgursen/liquid-glass
const TRACK = 32;
const LENS = { w: 245, h: 120 };
const REST = { w: 132, h: 68 };
const PRESS_LEAD = 22;
const MIN_LENS = REST.h / LENS.h;
const MARGIN = { x: 80, top: 80, bottom: 220 };
const TRACK_HEIGHTS: Record<BkSliderSize, number> = { sm: 8, md: 12, lg: 18, xl: 26 };

/**
 * BkSlider — 液态玻璃滑块(Slide 动词)。
 * 100% 复刻 Liquid Glass 折射滑块:拖动时白色药丸膨胀为清澈球面玻璃透镜,
 * 随拖拽速度产生形变拉伸(squash & stretch)与边缘色散折射;关闭液态玻璃或无 WebGL2 时
 * 自动退回原生 `<input type="range">` 保证键盘与表单可达性。
 */
export function BkSlider({
  id: explicitId,
  testId,
  value,
  defaultValue = 50,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  'aria-label': ariaLabel,
  name,
  color,
  size = 'md',
  startIcon,
  endIcon,
  showValue = true,
  disabled = false,
  restFrost = 1,
  lensScale = 1,
  refraction = 37,
  dispersion = 0.12,
  rimIntensity = 0.55,
  magnification = 0,
  motionStretch = 3,
  className,
}: BkSliderProps) {
  const generatedId = useId();
  const id = explicitId ?? generatedId;
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const current = isControlled ? value : internal;
  const setCurrent = (next: number) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const trackRef = useRef<HTMLDivElement>(null);
  const [areaW, setAreaW] = useState(240);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setAreaW(w);
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const unit = TRACK_HEIGHTS[size] / TRACK;
  const length = Math.max(areaW / unit, 1);
  const areaH = REST.h * unit + 8;
  const fraction = max > min ? saturateControl((current - min) / (max - min)) : 0;

  const sim = useRef({
    value: { x: fraction, v: 0 } as ControlSpring,
    press: { x: 0, v: 0 } as ControlSpring,
    stretch: 0,
    pressed: false,
  });
  const drag = useRef<{
    id: number;
    startX: number;
    startFraction: number;
    before: number;
    moved: boolean;
  } | null>(null);

  const scale = Math.min(1, Math.max(MIN_LENS, lensScale)) || 1;
  const full = { ...sliderOptics, refraction, dispersion, rimIntensity, magnification };
  const optics = scale === 1 ? full : scaleOptics(full, scale);
  const held = scale === 1 ? LENS : { w: LENS.w * scale, h: LENS.h * scale };

  const glassCenter = () => {
    const s = sim.current;
    const lens = pressedLens(s.press.x, REST, held, restFrost, optics);
    const pc = saturateControl(s.press.x);
    const inset = lens.hx * (1 - 0.44 * pc);
    return {
      lens,
      x: Math.min(length - inset, Math.max(inset, s.value.x * length - PRESS_LEAD * scale * pc)),
    };
  };

  const { canvasRef, active, ready } = useGlassCanvas(
    {
      width: areaW + MARGIN.x * 2 * unit,
      height: (MARGIN.top + MARGIN.bottom) * unit,
      unit,
      cursorLight: true,
      step(dt, reduced) {
        const s = sim.current;
        const pressTarget = s.pressed ? 1 : 0;
        if (reduced) {
          s.value = { x: fraction, v: 0 };
          s.press = { x: pressTarget, v: 0 };
          s.stretch = 0;
          return false;
        }
        const moving = stepControlSpring(s.value, fraction, 30, 1, dt);
        const speed = s.value.v * length;
        const stretch = Math.max(-0.04, Math.min(0.04, speed * 3e-5 * motionStretch));
        s.stretch += (stretch - s.stretch) * Math.min(1, dt * 18);
        const pressing = stepControlSpring(s.press, pressTarget, CONTROL_PRESS.omega, CONTROL_PRESS.zeta, dt);
        return moving || pressing || Math.abs(s.stretch) > 1e-4;
      },
      draw(bg, _fg, tokens) {
        const s = sim.current;
        drawTrack(bg, {
          x: MARGIN.x * unit,
          y: MARGIN.top * unit,
          length: areaW,
          height: TRACK * unit,
          fillEnd: (MARGIN.x + s.value.x * length) * unit,
          track: tokens.track,
          accent: color ?? tokens.accent,
        });
        const { lens, x } = glassCenter();
        return {
          ...lens,
          x: MARGIN.x + x,
          y: MARGIN.top,
          stretchX: 1 + Math.abs(s.stretch),
          stretchY: 1 - Math.abs(s.stretch) * 0.45,
          shiftX: s.stretch * -60,
          frostCenter: '#ffffff',
          frostEdge: '#e9ebef',
        };
      },
    },
    disabled,
  );

  const setFraction = (f: number) => {
    const raw = min + saturateControl(f) * (max - min);
    const snapped = Math.round((raw - min) / step) * step + min;
    setCurrent(Math.min(max, Math.max(min, Number(snapped.toFixed(6)))));
  };

  const localX = (e: PointerEvent<HTMLDivElement>) => e.clientX - e.currentTarget.getBoundingClientRect().left;

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!ready || disabled || e.button !== 0 || drag.current) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic test events
    }
    sim.current.pressed = true;
    const x = localX(e);
    const { lens, x: gx } = glassCenter();
    let start = fraction;
    if (Math.abs(x / unit - gx) > lens.hx + 8) {
      start = areaW > 0 ? x / areaW : 0;
      setFraction(start);
    }
    drag.current = { id: e.pointerId, startX: x, startFraction: start, before: current, moved: false };
    e.preventDefault();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = localX(e) - d.startX;
    if (Math.abs(dx) > 3) d.moved = true;
    if (areaW > 0) setFraction(d.startFraction + dx / areaW);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (d && e.pointerId !== d.id) return;
    if (d && e.type === 'pointercancel' && !d.moved) setCurrent(d.before);
    drag.current = null;
    sim.current.pressed = false;
  };

  return (
    <div
      data-bk-glass-native=""
      className={['bk-slider', disabled ? 'bk-slider--disabled' : '', className].filter(Boolean).join(' ')}
    >
      {label || showValue ? (
        <div className="bk-slider__head">
          {label ? (
            <label htmlFor={id} className="bk-slider__label">
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue ? <span className="bk-slider__value">{Math.round(current * 100) / 100}</span> : null}
        </div>
      ) : null}
      <div className="bk-slider__row">
        {startIcon ? <span aria-hidden>{startIcon}</span> : null}
        <div
          ref={trackRef}
          className={`bk-slider__track-wrap${ready ? ' bk-slider__track-wrap--glass' : ''}`}
          style={{ height: areaH }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {active ? (
            <canvas
              ref={canvasRef}
              data-glass-canvas=""
              aria-hidden="true"
              className="bk-slider__canvas"
              style={{
                left: -MARGIN.x * unit,
                top: areaH / 2 - MARGIN.top * unit,
                width: areaW + MARGIN.x * 2 * unit,
                height: (MARGIN.top + MARGIN.bottom) * unit,
              }}
            />
          ) : null}
          <input
            id={id}
            data-testid={testId}
            name={name}
            type="range"
            min={min}
            max={max}
            step={step}
            value={current}
            disabled={disabled}
            aria-label={ariaLabel ?? label ?? 'Slider'}
            className="bk-slider__input"
            onChange={(e) => setCurrent(Number(e.target.value))}
          />
        </div>
        {endIcon ? <span aria-hidden>{endIcon}</span> : null}
      </div>
    </div>
  );
}
