import { forwardRef, useRef, useState, type ChangeEvent, type InputHTMLAttributes } from 'react';
import {
  CONTROL_PRESS,
  pressedLens,
  roundRect,
  saturateControl,
  scaleOptics,
  sliderOptics,
  stepControlSpring,
  useGlassCanvas,
  type ControlSpring,
} from '../lib/liquid-glass';

/**
 * bk-checkbox — 通用液态玻璃复选框(自研 bk-* 通用件;遵循 Liquid Glass "Tick" 物理规范)。
 *
 * 原生 `<input type="checkbox">` 透明覆盖在视觉层上,保证点击 / 键盘 / 表单可达性;
 * 液态玻璃开启时由共享 WebGL2 controls 引擎渲染外探 1.2× 清澈玻璃透镜盖(按下膨胀 1.18×),
 * 勾选笔画在玻璃下方动态绘出;关闭液态玻璃或无 WebGL2 时无缝回落为原生 SVG 两态。
 * 样式见 styles/bk-checkbox.css。
 */
export type BkCheckboxSize = 'sm' | 'md' | 'lg';

export type BkCheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  shape?: 'square' | 'circle';
  size?: BkCheckboxSize;
  /** 可选自定义选中填充十六进制颜色。 */
  color?: string;
};

const BOX_SIZES: Record<BkCheckboxSize, number> = { sm: 16, md: 22, lg: 28 };
const BOX = 100;
const MARGIN = { x: 40, top: 40, bottom: 120 };
const CAP = 1.2;
const REST_BEND = 0.55;
const SWELL = 1.18;

export const BkCheckbox = forwardRef<HTMLInputElement, BkCheckboxProps>(
  function BkCheckbox(
    {
      className,
      shape = 'square',
      size = 'sm',
      color,
      checked,
      defaultChecked,
      onChange,
      disabled,
      style,
      ...rest
    },
    ref,
  ) {
    const isControlled = checked !== undefined;
    const [uncontrolled, setUncontrolled] = useState(Boolean(defaultChecked));
    const isOn = isControlled ? Boolean(checked) : uncontrolled;
    const pressedRef = useRef(false);

    const box = BOX_SIZES[size];
    const unit = box / BOX;
    const radius = shape === 'circle' ? BOX / 2 : 30;
    const sim = useRef({
      fill: { x: isOn ? 1 : 0, v: 0 } as ControlSpring,
      press: { x: 0, v: 0 } as ControlSpring,
    });

    const { canvasRef, active, ready } = useGlassCanvas({
      width: (BOX + MARGIN.x * 2) * unit,
      height: (BOX + MARGIN.top + MARGIN.bottom) * unit,
      unit,
      cursorLight: true,
      step(dt, reduced) {
        const s = sim.current;
        if (reduced) {
          s.fill = { x: isOn ? 1 : 0, v: 0 };
          s.press = { x: pressedRef.current ? 1 : 0, v: 0 };
          return false;
        }
        const a = stepControlSpring(s.fill, isOn ? 1 : 0, 18, 1, dt);
        const b = stepControlSpring(s.press, pressedRef.current ? 1 : 0, CONTROL_PRESS.omega, CONTROL_PRESS.zeta, dt);
        return a || b;
      },
      draw(bg, _fg, tokens, theme) {
        const s = sim.current;
        const x = MARGIN.x * unit;
        const y = MARGIN.top * unit;
        const r = (radius / BOX) * box;
        roundRect(bg, x, y, box, box, r);
        bg.fillStyle = tokens.well;
        bg.fill();
        const p = saturateControl(s.fill.x);
        if (p > 0) {
          bg.save();
          bg.globalAlpha = p;
          roundRect(bg, x, y, box, box, r);
          bg.fillStyle = color ?? tokens.accent;
          bg.fill();
          if (p > 0.02) {
            const cx = x + box / 2;
            const cy = y + box / 2;
            const pts: [number, number][] = [
              [cx - 0.27 * box, cy + 0.02 * box],
              [cx - 0.08 * box, cy + 0.2 * box],
              [cx + 0.29 * box, cy - 0.2 * box],
            ];
            const l1 = Math.hypot(pts[1]![0] - pts[0]![0], pts[1]![1] - pts[0]![1]);
            const l2 = Math.hypot(pts[2]![0] - pts[1]![0], pts[2]![1] - pts[1]![1]);
            // In dark mode Blink's default public accent flips light, so invert the check stroke for AAA contrast
            bg.strokeStyle = !color && theme === 'dark' ? '#111212' : '#ffffff';
            bg.lineWidth = box * 0.13;
            bg.lineCap = 'round';
            bg.lineJoin = 'round';
            bg.setLineDash([l1 + l2, l1 + l2]);
            bg.lineDashOffset = (l1 + l2) * (1 - p);
            bg.beginPath();
            bg.moveTo(pts[0]![0], pts[0]![1]);
            bg.lineTo(pts[1]![0], pts[1]![1]);
            bg.lineTo(pts[2]![0], pts[2]![1]);
            bg.stroke();
          }
          bg.restore();
        }
        const scaled = scaleOptics(sliderOptics, (BOX * CAP * SWELL) / 120);
        const o = { ...scaled, restRefraction: scaled.refraction * REST_BEND, cornerRadius: radius * CAP * SWELL };
        const lens = pressedLens(
          s.press.x,
          { w: BOX * CAP, h: BOX * CAP },
          { w: BOX * CAP * SWELL, h: BOX * CAP * SWELL },
          0,
          o,
        );
        lens.radius = radius * (lens.hy / (BOX / 2));
        return { ...lens, x: MARGIN.x + BOX / 2, y: MARGIN.top + BOX / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
      },
    });

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setUncontrolled(e.target.checked);
      onChange?.(e);
    };

    return (
      <span
        data-bk-glass-native=""
        data-glass-ready={ready ? '' : undefined}
        className={[
          'bk-checkbox',
          size === 'sm' ? '' : `bk-checkbox--${size}`,
          ready ? 'bk-checkbox--glass' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        style={size !== 'sm' ? { width: box, height: box, ...style } : style}
        onPointerDown={() => {
          if (!disabled) pressedRef.current = true;
        }}
        onPointerUp={() => {
          pressedRef.current = false;
        }}
        onPointerLeave={() => {
          pressedRef.current = false;
        }}
        onPointerCancel={() => {
          pressedRef.current = false;
        }}
      >
        <input
          ref={ref}
          type="checkbox"
          className="bk-checkbox__input"
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          onChange={handleChange}
          {...rest}
        />
        {active ? (
          <canvas
            ref={canvasRef}
            data-glass-canvas=""
            aria-hidden="true"
            className="bk-checkbox__canvas"
            style={{
              left: -MARGIN.x * unit,
              top: -MARGIN.top * unit,
              width: (BOX + MARGIN.x * 2) * unit,
              height: (BOX + MARGIN.top + MARGIN.bottom) * unit,
            }}
          />
        ) : null}
        <svg className="bk-checkbox__svg" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect className="bk-checkbox__fill-off" x="2" y="2" width="12" height="12" rx={shape === 'circle' ? 6 : 3} />
          <rect className="bk-checkbox__stroke-off" x="1.5" y="1.5" width="13" height="13" rx={shape === 'circle' ? 6.5 : 3.5} />
          <rect className="bk-checkbox__fill-on" x="1.5" y="1.5" width="13" height="13" rx={shape === 'circle' ? 6.5 : 3.5} />
          <path
            className="bk-checkbox__tick"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.7516 5.22034C12.0772 5.51924 12.0835 6.00982 11.7657 6.31608L7.69472 10.7664C7.3906 11.0594 6.89652 11.0793 6.56687 10.8118L4.28564 8.38744C3.94116 8.10786 3.90288 7.61857 4.20014 7.29457C4.4974 6.97058 5.01765 6.93458 5.36213 7.21416L7.05673 9.16239L10.5865 5.23365C10.9043 4.92739 11.4259 4.92143 11.7516 5.22034Z"
          />
        </svg>
      </span>
    );
  },
);
