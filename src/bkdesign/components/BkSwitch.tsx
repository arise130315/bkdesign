import { useId, useRef, type ButtonHTMLAttributes, type PointerEvent } from 'react';
import {
  CONTROL_PRESS,
  drawTrack,
  pressedLens,
  resolveBkTokenHex,
  saturateControl,
  scaleOptics,
  sliderOptics,
  stepControlSpring,
  useGlassCanvas,
  type ControlSpring,
} from '../lib/liquid-glass';

/**
 * bk-switch — 通用液态玻璃开关(自研 bk-* 通用件;遵循 Liquid Glass "Flip" 物理规范)。
 *
 * 受控组件:checked / onChange;role="switch" + aria-checked 保证可达性,纯图形
 * 无文案,故 aria-label 在类型层强制必填。开启态配色分两档:brand(默认,跟随
 * --bk-color-public-normal)/ danger(危险红,如「允许完全访问」)。
 *
 * 液态玻璃开启时由共享 WebGL2 controls 引擎绘制:按下/拖动/拨动时白色磨砂滑块
 * 膨胀 1.55× 为清澈折射透镜滑过轨道并回弹;关闭液态玻璃或无 WebGL2 时无缝回落
 * 为纯 CSS 实心开关。样式见 styles/bk-switch.css。
 */
export type BkSwitchTone = 'brand' | 'danger';
export type BkSwitchSize = 'sm' | 'md' | 'lg';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> {
  checked: boolean;
  onChange: (next: boolean) => void;
  /** 开启态配色:brand(默认,免输出修饰类)/ danger。 */
  tone?: BkSwitchTone;
  /** 尺寸档:sm(默认 20px 高,紧凑行内)/ md(28px)/ lg(36px)。 */
  size?: BkSwitchSize;
  /** 可选自定义开启态十六进制颜色(优先于 tone)。 */
  color?: string;
  'aria-label': string;
}

// Verbatim iOS Liquid Glass Switch design proportions (bilalgursen/liquid-glass Switch.tsx)
const TRACK = { w: 137, h: 60 };
const KNOB = { w: 81, h: 51 };
const PAD = (TRACK.h - KNOB.h) / 2;
const MARGIN = { x: 60, top: 50, bottom: 130 };
const HEIGHTS: Record<BkSwitchSize, number> = { sm: 20, md: 28, lg: 36 };
const LENS_SCALE = 1.55;
const REFRACTION = 26;
const KNOB_BOUNCE = 0.3;
const FLICK = { speed: 0.11, window: 80 };

export function BkSwitch({
  checked,
  onChange,
  tone = 'brand',
  size = 'sm',
  color,
  className,
  type = 'button',
  disabled = false,
  onClick,
  onPointerDown: userPointerDown,
  onPointerMove: userPointerMove,
  onPointerUp: userPointerUp,
  onPointerCancel: userPointerCancel,
  style,
  ...rest
}: Props) {
  useId();
  const unit = HEIGHTS[size] / TRACK.h;
  const w = Math.round(TRACK.w * unit);
  const h = HEIGHTS[size];
  const travel = TRACK.w - KNOB.w - PAD * 2;

  const sim = useRef({
    pos: { x: checked ? 1 : 0, v: 0 } as ControlSpring,
    press: { x: 0, v: 0 } as ControlSpring,
    pressed: false,
    dragPos: null as number | null,
  });
  const drag = useRef<{
    id: number;
    startX: number;
    startPos: number;
    moved: boolean;
    trail: { x: number; t: number }[];
  } | null>(null);
  const pointerToggled = useRef(false);

  const { canvasRef, active, ready } = useGlassCanvas({
    width: (TRACK.w + MARGIN.x * 2) * unit,
    height: (TRACK.h + MARGIN.top + MARGIN.bottom) * unit,
    unit,
    cursorLight: true,
    step(dt, reduced) {
      const s = sim.current;
      const target = s.dragPos ?? (checked ? 1 : 0);
      if (reduced) {
        s.pos = { x: target, v: 0 };
        s.press = { x: s.pressed ? 1 : 0, v: 0 };
        return false;
      }
      const travelling = s.dragPos === null && Math.abs(s.pos.x - target) > 0.08;
      const a =
        s.dragPos !== null
          ? stepControlSpring(s.pos, target, 40, 1, dt)
          : stepControlSpring(s.pos, target, 15, 1 - KNOB_BOUNCE, dt);
      const b = stepControlSpring(s.press, s.pressed || travelling ? 1 : 0, CONTROL_PRESS.omega, CONTROL_PRESS.zeta, dt);
      return a || b;
    },
    draw(bg, _fg, tokens) {
      const s = sim.current;
      const accentColor =
        color ??
        (tone === 'danger'
          ? resolveBkTokenHex('rgb(var(--bk-color-error-normal))', '#dd3332')
          : tokens.accent);
      drawTrack(bg, {
        x: MARGIN.x * unit,
        y: (MARGIN.top + TRACK.h / 2) * unit,
        length: TRACK.w * unit,
        height: h,
        fillEnd: (MARGIN.x + TRACK.w) * unit,
        track: tokens.track,
        accent: accentColor,
        fillOpacity: saturateControl(s.pos.x),
      });
      const k = (KNOB.h * LENS_SCALE) / 120;
      const o = { ...scaleOptics(sliderOptics, k), refraction: REFRACTION, cornerRadius: 999 };
      const lens = pressedLens(s.press.x, KNOB, { w: KNOB.w * LENS_SCALE, h: KNOB.h * LENS_SCALE }, 1, o);
      return {
        ...lens,
        x: MARGIN.x + PAD + KNOB.w / 2 + s.pos.x * travel,
        y: MARGIN.top + TRACK.h / 2,
        stretchX: 1,
        stretchY: 1,
        shiftX: 0,
        frostCenter: '#ffffff',
        frostEdge: '#e9ebef',
      };
    },
  });

  const localX = (e: PointerEvent<HTMLButtonElement>) => e.clientX - e.currentTarget.getBoundingClientRect().left;

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    userPointerDown?.(e);
    if (!ready || disabled || e.button !== 0 || drag.current) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic events in jsdom do not have an active pointer id
    }
    sim.current.pressed = true;
    drag.current = {
      id: e.pointerId,
      startX: localX(e),
      startPos: checked ? 1 : 0,
      moved: false,
      trail: [{ x: localX(e), t: e.timeStamp }],
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    userPointerMove?.(e);
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    d.trail.push({ x: localX(e), t: e.timeStamp });
    while (d.trail.length > 2 && e.timeStamp - d.trail[0]!.t > FLICK.window) d.trail.shift();
    const dx = localX(e) - d.startX;
    if (!d.moved && Math.abs(dx) < 3) return;
    d.moved = true;
    sim.current.dragPos = saturateControl(d.startPos + dx / (travel * unit));
  };

  const handlePointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.type === 'pointercancel') userPointerCancel?.(e);
    else userPointerUp?.(e);
    const d = drag.current;
    if (d && e.pointerId !== d.id) return;
    drag.current = null;
    const s = sim.current;
    s.pressed = false;
    if (!d) return;
    if (e.type === 'pointercancel') {
      s.dragPos = null;
      return;
    }
    const first = d.trail[0]!;
    const span = e.timeStamp - first.t;
    const speed = span > 0 && span <= FLICK.window * 2 ? (localX(e) - first.x) / span : 0;
    const next = !d.moved ? !checked : Math.abs(speed) >= FLICK.speed ? speed > 0 : (s.dragPos ?? 0) > 0.5;
    s.dragPos = null;
    pointerToggled.current = true;
    onChange(next);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (pointerToggled.current) {
      pointerToggled.current = false;
      return;
    }
    if (!disabled) onChange(!checked);
  };

  return (
    <button
      type={type}
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      data-bk-glass-native=""
      data-glass-ready={ready ? '' : undefined}
      className={[
        'bk-switch',
        tone === 'brand' ? '' : `bk-switch--${tone}`,
        size === 'sm' ? '' : `bk-switch--${size}`,
        checked ? 'is-on' : '',
        ready ? 'bk-switch--glass' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{
        width: w,
        height: h,
        ...(color ? ({ '--bk-switch-accent': color } as React.CSSProperties) : {}),
        ...style,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleClick}
      {...rest}
    >
      {active ? (
        <canvas
          ref={canvasRef}
          data-glass-canvas=""
          aria-hidden="true"
          className="bk-switch__canvas"
          style={{
            left: -MARGIN.x * unit,
            top: -MARGIN.top * unit,
            width: (TRACK.w + MARGIN.x * 2) * unit,
            height: (TRACK.h + MARGIN.top + MARGIN.bottom) * unit,
          }}
        />
      ) : null}
      <span className="bk-switch__thumb" aria-hidden />
    </button>
  );
}
