import { useEffect, useRef, type HTMLAttributes } from 'react';
import {
  IOS26_REFINED_TUNE,
  drawAround,
  drawDom,
  getGlassEngine,
  rgbCss,
  surfaceColorOf,
  useBkGlassEnabled,
  type GlassView,
  type Rgb,
} from '../lib/liquid-glass';

export interface BkGlassBadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  children: string;
  /** 分隔圆点色(CSS),默认跟随文字颜色。 */
  dotColor?: string;
  /** 静止时每秒循环次数(默认 0.4)。 */
  speed?: number;
  /** 染色不透明度(0–1,默认 0.82)。 */
  tint?: number;
}

const OPTION_UNITS = 80;
const OPTICS = (OPTION_UNITS * 1.35) / 120;
const HOVER_SPEED = 3.5;
const HOVER_ACCEL = 1.6;

/**
 * BkGlassBadge — 流光透镜徽章(Flow 动词)。
 * 文字直接绘制在 WebGL2 玻璃透镜底层并随透镜边缘弧度实时折射流动;
 * 悬停父级时平滑加速;关闭液态玻璃或减弱动效时退回清晰静止/CSS 跑马灯徽章。
 */
export function BkGlassBadge({
  children,
  dotColor,
  speed = 0.4,
  tint = 0.82,
  className,
  ...rest
}: BkGlassBadgeProps) {
  const glassEnabled = useBkGlassEnabled();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!glassEnabled) return;
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const engine = getGlassEngine();
    if (!canvas || !host || !engine) return;
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let surface: Rgb = [1, 1, 1];
    let paint = 'rgb(108, 90, 251)';
    let ink = '#ffffff';
    let dot = '#ffffff';
    let font = '600 12px sans-serif';
    let offset = 0;
    let still = false;
    let rate = 1;
    let hovered = false;
    const snap = {
      canvas: document.createElement('canvas'),
      small: document.createElement('canvas'),
      stale: true,
      at: 0,
    };

    const measure = () => {
      w = host.offsetWidth;
      h = host.offsetHeight;
      const s = engine.resolveColor(surfaceColorOf(host.parentElement));
      surface = [s[0], s[1], s[2]];
      const had = 'glassReady' in host.dataset;
      if (had) delete host.dataset.glassReady;
      const st = getComputedStyle(host);
      const p = engine.resolveColor(st.backgroundColor);
      if (had) host.dataset.glassReady = '';
      paint = rgbCss([p[0], p[1], p[2]]);
      ink = st.color;
      dot = dotColor ?? st.color;
      font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
      snap.stale = true;
    };

    const view: GlassView = {
      canvas,
      ctx,
      dirty: true,
      visible: false,
      step: (dt, reduced) => {
        still = reduced;
        if (reduced || !view.visible) return false;
        rate += ((hovered ? HOVER_SPEED : 1) - rate) * Math.min(1, dt * HOVER_ACCEL);
        offset += dt * speed * rate;
        return true;
      },
      lens: (refresh) => {
        if (refresh || !w) measure();
        if (w < 2 || h < 2) return null;
        const padX = 16;
        const padTop = 12;
        const padBottom = Math.round(h * 1.15 + 12);
        const box = host.getBoundingClientRect();
        const lightSurface = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] > 0.5;
        return {
          left: -padX,
          top: -padTop,
          width: w + 2 * padX,
          height: h + padTop + padBottom,
          unit: h / OPTION_UNITS,
          cx: padX + w / 2,
          cy: padTop + h / 2,
          hx: w / 2,
          hy: h / 2,
          radius: 999,
          bodyX: 0,
          bevel: OPTION_UNITS * 0.42,
          shadow: 0.1 * IOS26_REFINED_TUNE.shadow,
          shadowSoftness: 30 * OPTICS * IOS26_REFINED_TUNE.shadowSoftness,
          shadowOffset: 12 * OPTICS * IOS26_REFINED_TUNE.shadowOffset,
          strength: 1,
          color: surface,
          outline: {
            color: [0, 0, 0] as Rgb,
            alpha: lightSurface ? 0.14 : 0.34,
            width: 0.85,
            gradient: IOS26_REFINED_TUNE.outlineGradient,
          },
          tune: {
            rim: lightSurface ? 0.85 : 0.78,
            rimWidth: IOS26_REFINED_TUNE.rimWidth,
            inner: 0.14,
            reflection: 0.16,
            iosSpec: 0.65,
            iosLightPol: 0.24,
            specWidth: IOS26_REFINED_TUNE.specWidth,
            specSpread: IOS26_REFINED_TUNE.specSpread,
          },
          hover: hovered ? 1 : 0,
          surface,
          edgeClear: 0,
          refraction: {
            paint: (back) => {
              const dpr = back.getTransform().a;
              back.translate(padX, padTop);
              const now = performance.now();
              const W = back.canvas.width;
              const H = back.canvas.height;
              if (snap.stale || now - snap.at > 500) {
                snap.stale = false;
                snap.at = now;
                const sw = Math.max(1, Math.round(W / 4));
                const sh = Math.max(1, Math.round(H / 4));
                snap.small.width = sw;
                snap.small.height = sh;
                const sc = snap.small.getContext('2d');
                if (sc) {
                  sc.setTransform(dpr / 4, 0, 0, dpr / 4, (padX * dpr) / 4, (padTop * dpr) / 4);
                  sc.fillStyle = rgbCss(surface);
                  sc.fillRect(-padX, -padTop, W, H);
                  const root = host.offsetParent ?? document.body;
                  drawDom(sc, root, {
                    origin: { left: box.left, top: box.top },
                    region: {
                      left: box.left - padX,
                      top: box.top - padTop,
                      right: box.right + padX,
                      bottom: box.bottom + padBottom,
                    },
                    skip: (el) => el === host,
                    onStale: () => {
                      snap.stale = true;
                      view.dirty = true;
                      engine.wake();
                    },
                  });
                }
              }
              back.save();
              back.setTransform(1, 0, 0, 1, 0, 0);
              back.imageSmoothingQuality = 'high';
              back.drawImage(snap.small, 0, 0, W, H);
              back.restore();
              back.globalAlpha = tint;
              back.fillStyle = paint;
              back.fillRect(-padX, -padTop, w + 2 * padX, h + padTop + padBottom);
              back.globalAlpha = 1;
              back.font = font;
              back.textBaseline = 'middle';
              back.fillStyle = ink;
              const mid = h / 2 + 0.5;
              if (still) {
                back.textAlign = 'center';
                back.fillText(children, w / 2, mid);
                return;
              }
              const tw = back.measureText(children).width + 12;
              back.textAlign = 'left';
              for (let x = -((offset % 1) * tw) - tw; x < w + tw; x += tw) {
                back.fillStyle = ink;
                back.fillText(children, x + 6, mid);
                back.fillStyle = dot;
                back.fillRect(x - 2, h / 2 - 1.5, 4, 4);
              }
            },
            refract: 22 * OPTICS,
            magnify: 0.1,
            dispersion: 0.12,
            blurCenter: 0,
            blurEdge: 2.2,
            frost: 0,
          },
          cursorLight: true,
          pointerLight: true,
          reflection:
            tint > 0.6
              ? undefined
              : {
                  height: h,
                  paint: (around, reach) => {
                    drawAround(
                      around,
                      document.body,
                      { left: box.left - padX, top: box.top - padTop, width: w + 2 * padX, height: h + padTop + padBottom },
                      reach,
                      {
                        skip: (el) => el === host || el.hasAttribute('data-glass-skip'),
                        onStale: () => {
                          view.dirty = true;
                          engine.wake();
                        },
                      },
                    );
                  },
                },
          screenX: box.left + box.width / 2,
          screenY: box.top + box.height / 2,
          scale: box.width / Math.max(w, 1e-3),
        };
      },
      drawn: () => {
        host.dataset.glassReady = '';
      },
      lost: () => {
        delete host.dataset.glassReady;
      },
    };

    const parent = host.offsetParent ?? host.parentElement;
    const onEnter = () => {
      hovered = true;
      engine.wake();
    };
    const onLeave = () => {
      hovered = false;
      engine.wake();
    };
    parent?.addEventListener('pointerenter', onEnter);
    parent?.addEventListener('pointerleave', onLeave);

    const io = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      view.visible = entry.isIntersecting;
      view.dirty = true;
      engine.wake();
    });
    io.observe(host);
    const ro = new ResizeObserver(() => {
      view.dirty = true;
      engine.wake();
    });
    ro.observe(host);
    engine.add(view);

    return () => {
      engine.remove(view);
      io.disconnect();
      ro.disconnect();
      parent?.removeEventListener('pointerenter', onEnter);
      parent?.removeEventListener('pointerleave', onLeave);
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
      delete host.dataset.glassReady;
    };
  }, [glassEnabled, children, dotColor, speed, tint]);

  return (
    <span
      data-glass-host=""
      data-bk-glass-native=""
      className={['bk-glass-badge', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {glassEnabled ? (
        <canvas
          ref={canvasRef}
          data-glass-canvas=""
          aria-hidden
          style={{ position: 'absolute', zIndex: -1, maxWidth: 'none', pointerEvents: 'none', width: 0, height: 0 }}
        />
      ) : null}
      <span data-glass-fallback="" className="bk-glass-badge__fallback" aria-hidden>
        <span className="bk-glass-badge__track">
          <span>{children}</span>
          <span className="bk-glass-badge__dot" />
        </span>
      </span>
      <span className="bk-sr-only">{children}</span>
    </span>
  );
}
