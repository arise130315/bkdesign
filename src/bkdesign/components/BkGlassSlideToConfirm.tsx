import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  IOS26_REFINED_TUNE,
  SPRINGS,
  clamp,
  drawAround,
  drawDom,
  getGlassEngine,
  lerp,
  mixRgb,
  pullPage,
  smooth,
  stepSpring,
  surfaceColorOf,
  sweepFrom,
  sweepPage,
  useBkGlassEnabled,
  type GlassView,
  type Rgb,
  type Spring,
  type SweepFrom,
} from '../lib/liquid-glass';

export type BkGlassSlideState = 'idle' | 'pending' | 'success' | 'error';
export type BkGlassSlideSize = 'sm' | 'md' | 'lg' | 'xl';
export type BkGlassSlideFillTone = 'public' | 'brand' | 'success';

export interface BkGlassSlideToConfirmProps {
  /** 轨道内引导文案(可传字符串或通过 children 传入)。 */
  label?: ReactNode;
  /** 与上游 GlassSlideToConfirm 对齐的 children 文案写法。 */
  children?: ReactNode;
  pendingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  onConfirm: () => unknown;
  onConfirmError?: (error: unknown) => void;
  /** 松手触发确认的行程比例(默认 0.88;滑到尽头无需松手即刻确认)。 */
  threshold?: number;
  /** 完成后自动重置延迟(ms,0=保持完成态)。 */
  resetAfter?: number;
  resetKey?: unknown;
  /** 未触碰前每隔数秒轻推滑块提示可拖动(默认 true)。 */
  hint?: boolean;
  /** 轨道引导文案流光扫字动效,且在透明透镜下方实时折射(默认 true)。 */
  shimmer?: boolean;
  /** 自定义静止态滑块图标(默认为 3 点折线右箭头 `>`,确认时平滑弯折为对勾 `✓`)。 */
  icon?: ReactNode;
  /** 四档尺寸:sm(40)/ md(48)/ lg(56)/ xl(96,首屏与主展示大滑块)。 */
  size?: BkGlassSlideSize;
  /** 是否在滑块后方拉出液态染色填充带(`false` 为纯粹柔雾凹槽轨道,如首页大滑块)。 */
  fill?: boolean;
  /** 填充带与完成态语义色调:public(默认墨黑/亮白)/ brand(品牌紫)/ success(成功绿)。 */
  fillTone?: BkGlassSlideFillTone;
  /** 拖拽时滑块弧面边缘映射周围页面环境色彩。 */
  mirror?: boolean;
  /** 开启页面随拖拽倾斜与确认后色浪转场。 */
  sweep?: boolean | { change?: () => unknown; from?: SweepFrom; colors?: readonly string[] | null };
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

const OPTION_UNITS = 80;
const FLICK = { speed: 0.6, from: 0.5, window: 80 };
const OPTICS = (OPTION_UNITS * 1.35) / 120;
const SWELL = 0.12;
const STRETCH_W = 0.2;
const STRETCH_H = 0.12;
const TAIL = { omega: 17, zeta: 0.8 };
const NECK_SLOPE = 0.2;
const NECK_PINCH = 0.74;
const BULGE = 0.043;
const BULGE_REACH = 1.35;
const BULGE_SPEED = 0.8;
const MEMBRANE = { omega: 24, zeta: 0.32 };
const RUBBER_TRACK = 0.78;
const OVERFLOW = 16;
const WALL_GIVE = 0.75;
const SQUASH_RATE = 1.15;
const SQUASH = 0.2;
const SQUASH_TALL = 0.6;
const FILL_BULGE = 0.8;
const FILL_SHOWN = 6;
const REST = 'inset(8px 0 round 999px)';
const HINT_EVERY = 4200;
const SHIMMER = { seconds: 2, spread: 2.2, reach: 75 };

const bandOf = (letters: number): CSSProperties => {
  const widthPx = Math.max(48, Math.round(2 * SHIMMER.spread * Math.max(letters, 6)));
  const mask = `linear-gradient(90deg, transparent, #000, transparent) center / ${widthPx}px 100% no-repeat`;
  return { mask, WebkitMask: mask };
};

const SPIN_AT = 0.6;
const SPIN = { omega: 18, zeta: 1 };
const DISSOLVE = { omega: 40, zeta: 1 };
const MORPH = { omega: 20, zeta: 1 };
const SWAP = { omega: 30, zeta: 1 };
const SWAP_SCALE = 0.25;
const SWAP_BLUR = 4;
const REFORM = 0.75;
const REOPEN = 0.09;
const POP = 0.12;
const POP_KICK_X = 29;
const POP_KICK_Y = 18.7;
const DRAWN = 0.99;
const DRAW = { omega: 13.4, zeta: 1 };
const HOME = { omega: 22, zeta: 0.75 };

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const CHEVRON = [9.5, 5.5, 16, 12, 9.5, 18.5] as const;
const CHECK = [4.5, 12.75, 10.5, 18.75, 19.5, 5.25] as const;

const markPath = (k: number) => {
  const p = CHEVRON.map((from, i) => Number(lerp(from, CHECK[i]!, k).toFixed(2)));
  return `M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}`;
};

function SlideSpinner() {
  return (
    <svg {...svgProps} strokeWidth="2.4" data-glass-spin="" aria-hidden>
      <path d="M21 12a9 9 0 1 1-6.22-8.56" />
    </svg>
  );
}

type SlideController = {
  unlock: () => void;
  wake: () => void;
  syncGlass: (enabled: boolean) => void;
};

function toPlainString(node: ReactNode, fallback: string): string {
  if (typeof node === 'string' && node.trim()) return node;
  if (typeof node === 'number') return String(node);
  return fallback;
}

/**
 * BkGlassSlideToConfirm — 滑动确认液态玻璃条(Drag 动词)。
 *
 * 几何、柔雾凹槽轨道、弹性隔膜鼓起、流光扫字与折线右箭头(`>` → `✓`)完整对齐 Liquid Glass
 * `GlassSlideToConfirm`(`sm` / `md` / `lg` / `xl` 四档);圆形滑块采用 Blink 定稿的
 * iOS 26 推荐精修液态玻璃材质(`IOS26_REFINED_TUNE`:顶/底凌厉月牙高光、360° 渐变暗色细描边、
 * 柔扩散投影与光标跟随流光),关闭全局液态玻璃开关时自动无缝退回纯 CSS 白玻璃圆盘。
 */
export function BkGlassSlideToConfirm({
  label = '滑动确认',
  children,
  pendingLabel = '处理中…',
  successLabel = '已确认',
  errorLabel = '操作失败，请重试',
  onConfirm,
  onConfirmError,
  threshold = 0.88,
  resetAfter = 0,
  resetKey,
  hint = true,
  shimmer = true,
  icon,
  size = 'lg',
  fill = true,
  fillTone = 'public',
  mirror = false,
  sweep,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: BkGlassSlideToConfirmProps) {
  const glassEnabled = useBkGlassEnabled();
  const [state, setState] = useState<'idle' | 'pending' | 'success'>('idle');
  const [failed, setFailed] = useState(false);
  const [touched, setTouched] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const controller = useRef<SlideController | null>(null);
  const alive = useRef(true);
  const runId = useRef(0);
  const prevReset = useRef(resetKey);
  const lastStatus = useRef<ReactNode>('');

  const primaryLabel = children ?? label;
  const displayNode = failed ? (errorLabel ?? primaryLabel) : primaryLabel;
  const plainText = toPlainString(displayNode, '滑动确认');
  const ariaText = ariaLabel ?? toPlainString(primaryLabel, 'Slide to confirm');

  const toIdle = (didFail: boolean) => {
    setState('idle');
    setFailed(didFail);
    controller.current?.unlock();
  };

  useEffect(() => {
    if (Object.is(prevReset.current, resetKey)) return;
    prevReset.current = resetKey;
    runId.current += 1;
    toIdle(false);
  }, [resetKey]);

  useEffect(() => {
    const el = rootRef.current;
    if (!sweep || !el) return;
    const from = typeof sweep === 'object' ? sweep.from : undefined;
    return pullPage(el, from);
  }, [sweep]);

  const run = async () => {
    const current = ++runId.current;
    setTouched(true);
    setFailed(false);
    setState('pending');
    try {
      if (sweep && rootRef.current) {
        const cfg = typeof sweep === 'object' ? sweep : {};
        const ran = sweepPage({
          ...sweepFrom(rootRef.current, cfg.from),
          colors: cfg.colors,
          work: Promise.resolve(onConfirm()),
          change: async () => {
            await cfg.change?.();
            if (alive.current && runId.current === current) setState('success');
          },
        });
        if (ran) return;
      }
      await onConfirm();
      if (typeof sweep === 'object' && sweep.change) await sweep.change();
      if (alive.current && runId.current === current) setState('success');
    } catch (error) {
      if (alive.current && runId.current === current) toIdle(true);
      onConfirmError?.(error);
    }
  };

  const shimmers = shimmer && !failed && !disabled && typeof displayNode === 'string';
  const live = useRef({
    run,
    threshold,
    hint,
    disabled,
    state,
    fill,
    mirror,
    shimmers,
    glassEnabled,
  });
  live.current = {
    run,
    threshold,
    hint,
    disabled,
    state,
    fill,
    mirror,
    shimmers,
    glassEnabled,
  };

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  useEffect(() => {
    controller.current?.wake();
  }, [state, shimmers, plainText]);

  useEffect(() => {
    controller.current?.syncGlass(glassEnabled);
  }, [glassEnabled]);

  useEffect(() => {
    if (state !== 'success' || resetAfter <= 0) return;
    const id = window.setTimeout(() => toIdle(false), resetAfter);
    return () => window.clearTimeout(id);
  }, [state, resetAfter]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!root || !canvas || !ctx) return;

    const part = (name: string) => root.querySelector<HTMLElement>(`[data-glass-slide="${name}"]`);
    const track = part('track');
    const bed = part('bed');
    const labelEl = part('label');
    const fillEl = part('fill');
    const copy = part('copy');
    const status = part('status');
    const thumb = part('thumb');
    const disc = part('disc');
    const done = part('done');
    const mark = part('mark');
    const glyph = part('glyph');
    const spinner = part('spinner');
    const check = part('check');
    if (
      !track ||
      !bed ||
      !labelEl ||
      !fillEl ||
      !copy ||
      !status ||
      !thumb ||
      !disc ||
      !done ||
      !mark ||
      !spinner ||
      !check
    ) {
      return;
    }

    const ink = mark.querySelector('[data-glass-slide="ink"]');
    const checkPath = check.querySelector('path');
    let engine = live.current.glassEnabled ? getGlassEngine() : null;
    const reduced =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

    let W = 0;
    let h = 0;
    let d = 0;
    let pad = 0;
    let travel = 1;
    let color: Rgb = [1, 1, 1];
    let fillColor: Rgb = [0.11, 0.12, 0.12];
    let surface: Rgb = [1, 1, 1];
    let lightSurface = true;

    let input: 'none' | 'drag' | 'hold' | 'keys' = 'none';
    let locked = live.current.state !== 'idle';
    let arrived = locked;
    let reopening = false;
    let dragGoal = 0;
    let grab = 0;
    let finger = -1;
    let trail: { x: number; t: number }[] = [];
    let keyValue = 0;
    let nudged = false;
    let lensOn = false;
    let valueNow = '';

    const x: Spring = { x: 0, v: 0 };
    const tail: Spring = { x: 0, v: 0 };
    let stretchX = 1;
    let stretchY = 1;
    let shown = 0;
    const swell: Spring = { x: 0, v: 0 };
    let margin = 8;
    let rim = 8;
    let shaped = false;
    let fillVeil = '';
    let homing = false;
    let bulged = false;

    const press: Spring = { x: 0, v: 0 };
    const collapse: Spring = { x: locked ? 1 : 0, v: 0 };
    const spin: Spring = { x: 0, v: 0 };
    const dissolve: Spring = { x: 0, v: 0 };
    const morph: Spring = { x: 0, v: 0 };
    const swap: Spring = { x: 0, v: 0 };
    const popX: Spring = { x: 0, v: 0 };
    const popY: Spring = { x: 0, v: 0 };
    let greeted = live.current.state === 'success';
    let marks = '';

    let faded = false;
    let shimmering = false;
    let bands: Animation[] = [];

    const syncShimmer = () => {
      const band = part('band');
      const lit = band?.firstElementChild as HTMLElement | null;
      const canAnimate = typeof band?.animate === 'function' && typeof lit?.animate === 'function';
      const on =
        Boolean(band && lit && canAnimate) &&
        live.current.shimmers &&
        view.visible &&
        !faded &&
        !reduced.matches;
      if (on === shimmering) return;
      shimmering = on;
      bands.forEach((one) => one.cancel());
      bands = [];
      if (!on || !band || !lit) return;
      const to = `translateX(${SHIMMER.reach}%)`;
      const from = `translateX(${-SHIMMER.reach}%)`;
      const timing = { duration: SHIMMER.seconds * 1000, iterations: Infinity };
      bands = [
        band.animate({ transform: [from, to] }, timing),
        lit.animate({ transform: [to, from] }, timing),
      ];
    };

    let scratch: HTMLCanvasElement | null = null;
    let litPicture: HTMLCanvasElement | null = null;
    let litKey = '';
    const forgetLit = () => {
      litKey = '';
    };

    const paintBand = (back: CanvasRenderingContext2D, origin: DOMRect) => {
      const band = shimmering ? part('band') : null;
      const lit = band?.firstElementChild as HTMLElement | null;
      if (!band || !lit) return;
      const at = lit.getBoundingClientRect();
      const lane = band.getBoundingClientRect();
      const wide = Math.ceil(at.width);
      const tall = Math.ceil(at.height);
      const pen = (scratch ??= document.createElement('canvas')).getContext('2d');
      const inkCtx = (litPicture ??= document.createElement('canvas')).getContext('2d');
      if (!pen || !inkCtx || !wide || !tall) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      scratch.width = Math.ceil(wide * dpr);
      scratch.height = Math.ceil(tall * dpr);
      const look = getComputedStyle(lit);
      const key = `${wide}|${tall}|${dpr}|${lit.textContent}|${look.color}|${look.font}|${look.letterSpacing}|${document.documentElement.lang}`;
      if (key !== litKey) {
        litKey = key;
        litPicture.width = scratch.width;
        litPicture.height = scratch.height;
        inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawDom(inkCtx, lit, { origin: at });
      }
      pen.drawImage(litPicture, 0, 0);
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mid = lane.left + lane.width / 2 - at.left;
      const half = Math.max(24, SHIMMER.spread * Math.max((lit.textContent ?? '').length, 6));
      const light = pen.createLinearGradient(mid - half, 0, mid + half, 0);
      light.addColorStop(0, 'rgba(0,0,0,0)');
      light.addColorStop(0.5, '#000');
      light.addColorStop(1, 'rgba(0,0,0,0)');
      pen.globalCompositeOperation = 'destination-in';
      pen.fillStyle = light;
      pen.fillRect(0, 0, wide, tall);
      back.save();
      if (fillVeil !== 'hidden') {
        const ahead = fillEl.getBoundingClientRect().right - origin.left;
        back.beginPath();
        back.rect(ahead, -1e4, 2e4, 2e4);
        back.clip();
      }
      back.globalAlpha = Number(labelEl.style.opacity || 1);
      back.drawImage(scratch, at.left - origin.left, at.top - origin.top, wide, tall);
      back.restore();
    };

    const measure = () => {
      W = root.offsetWidth || 320;
      h = root.offsetHeight || (size === 'xl' ? 96 : size === 'lg' ? 56 : size === 'md' ? 48 : 40);
      d = thumb.offsetWidth || Math.max(24, h - 8);
      pad = (h - d) / 2;
      travel = Math.max(1, W - h);
      margin = Math.max(0, -bed.offsetTop);
      rim = Math.max(0, pad - fillEl.offsetTop);
      root.style.setProperty('--glass-slide-ink', getComputedStyle(fillEl).color);
      copy.style.width = `${Math.max(0, W - h)}px`;
      if (arrived && input === 'none') x.x = tail.x = travel;
      if (engine) {
        const page = engine.resolveColor(surfaceColorOf(root.parentElement));
        surface = [page[0], page[1], page[2]];
        lightSurface = 0.2126 * surface[0] + 0.7152 * surface[1] + 0.0722 * surface[2] > 0.5;
        const c = engine.resolveColor(getComputedStyle(disc).backgroundColor);
        color = c[3] > 0.02 ? [c[0], c[1], c[2]] : lightSurface ? [1, 1, 1] : [0.18, 0.19, 0.22];
        const f = engine.resolveColor(getComputedStyle(done).backgroundColor);
        fillColor = [f[0], f[1], f[2]];
      }
    };

    const write = () => {
      const p = clamp(x.x / travel);
      const c = clamp(collapse.x);
      const off = c * travel;
      const r = d / 2;
      const push = input === 'drag' ? 0 : Math.max(0, -x.x);
      const squash = d > 0 ? Math.min(SQUASH, (SQUASH_RATE * push) / d) : 0;
      const at = Math.max(x.x, -(pad + r * squash));
      shown = at;
      const back = Math.min(0, shown + r * squash);
      const tailAt = Math.max(0, tail.x - off - back);
      const headAt = Math.max(0, shown - off - back);
      const gap = headAt - tailAt;
      const shift = 12 * p;
      const speed = d > 0 ? clamp(Math.abs(x.v) / (22 * d)) : 0;
      const lead = Math.min(OVERFLOW, WALL_GIVE * Math.min(pad, Math.max(0, -at)));
      const stretch = Math.min(OVERFLOW, RUBBER_TRACK * Math.max(0, at - travel));
      stretchX = (1 + STRETCH_W * speed) * (1 - squash) * (1 + POP * popX.x);
      stretchY = (1 - STRETCH_H * speed) * (1 + SQUASH_TALL * squash) * (1 + POP * popY.x);
      disc.style.scale =
        Math.abs(stretchX - 1) > 0.004 || Math.abs(stretchY - 1) > 0.004
          ? `${stretchX.toFixed(3)} ${stretchY.toFixed(3)}`
          : '';
      const fade = String(Number(((1 - 0.7 * p) * (1 - smooth(0, 1 / 3, c))).toFixed(3)));
      const amp = Math.max(0, swell.x) * BULGE * h * (1 + BULGE_SPEED * speed);
      const reach = Math.max(1, (BULGE_REACH * d) / 2);

      thumb.style.translate = `${shown.toFixed(2)}px`;
      track.style.left = `${(off - lead).toFixed(2)}px`;
      track.style.right = `${(-stretch).toFixed(2)}px`;
      fillEl.style.translate = `${(off + back).toFixed(2)}px`;
      fillEl.style.width = `${(Math.max(tailAt, headAt) + d).toFixed(2)}px`;

      const lift = amp * FILL_BULGE;
      if ((gap > 0.5 || lift > 0.02) && r > 0) {
        const a = tailAt + r;
        const b = headAt + r;
        const rise = (pos: number) => lift * Math.exp(-(((pos - b) / reach) ** 2));
        const steps = Math.max(1, Math.round((a - r) / 6));
        let upper = '';
        let lower = '';
        for (let i = 0; i <= steps; i++) {
          const pos = r + ((a - r) * i) / steps;
          const up = rise(pos);
          upper += `L${pos.toFixed(1)} ${(rim - up).toFixed(2)}`;
          lower = `L${pos.toFixed(1)} ${(rim + d + up).toFixed(2)}${lower}`;
        }
        let end = a;
        let over = '';
        let under = '';
        if (gap > 0.5) {
          const waist = Math.min(NECK_SLOPE * gap, NECK_PINCH * r);
          const mid = (a + gap / 2).toFixed(1);
          const top = (rim + waist).toFixed(2);
          const low = (rim + d - waist).toFixed(2);
          over = `C${mid} ${top} ${mid} ${top} ${b.toFixed(1)} ${(rim - rise(b)).toFixed(2)}`;
          under = `C${mid} ${low} ${mid} ${low} ${a.toFixed(1)} ${(rim + d + rise(a)).toFixed(2)}`;
          end = b;
        }
        const first = rise(r);
        const last = rise(end);
        const cap = (by: number) => `A${r} ${(r + by).toFixed(2)} 0 0 1 `;
        fillEl.style.clipPath = `path('M${r} ${(rim - first).toFixed(2)}${upper}${over}${cap(last)}${end.toFixed(1)} ${(rim + d + last).toFixed(2)}${under}${lower}${cap(first)}${r} ${(rim - first).toFixed(2)}Z')`;
        shaped = true;
      } else if (shaped) {
        fillEl.style.clipPath = REST;
        shaped = false;
      }

      const out = Math.max(tailAt, headAt) - 0.5;
      const show = live.current.fill ? lerp(lensOn ? clamp(press.x) : 0, 1, clamp(out / FILL_SHOWN)) : 0;
      const veil = show < 0.01 ? 'hidden' : show > 0.99 ? '' : String(Number(show.toFixed(3)));
      if (veil !== fillVeil) {
        fillVeil = veil;
        fillEl.style.visibility = veil === 'hidden' ? 'hidden' : '';
        fillEl.style.opacity = veil === 'hidden' ? '' : veil;
      }

      const width = W - off + lead + stretch;
      if (amp > 0.02 && width - h > 1 && h > 0) {
        const R = h / 2;
        const centre = pad + shown + d / 2 - off + lead;
        const rise = (pos: number) => amp * Math.exp(-(((pos - centre) / reach) ** 2));
        const steps = Math.max(2, Math.round((width - h) / 6));
        let upper = '';
        let lower = '';
        for (let i = 0; i <= steps; i++) {
          const pos = R + ((width - h) * i) / steps;
          const up = rise(pos);
          upper += `L${pos.toFixed(1)} ${(margin - up).toFixed(2)}`;
          lower = `L${pos.toFixed(1)} ${(margin + h + up).toFixed(2)}${lower}`;
        }
        const start = rise(R);
        const end = rise(width - R);
        const cap = (by: number) => `A${R} ${(R + by).toFixed(2)} 0 0 1 `;
        bed.style.clipPath = `path('M${R} ${(margin - start).toFixed(2)}${upper}${cap(end)}${(width - R).toFixed(1)} ${(margin + h + end).toFixed(2)}${lower}${cap(start)}${R} ${(margin - start).toFixed(2)}Z')`;
        bulged = true;
      } else if (bulged) {
        bed.style.clipPath = REST;
        bulged = false;
      }

      labelEl.style.translate = `${shift.toFixed(2)}px`;
      labelEl.style.opacity = fade;
      faded = Number(fade) < 0.01;
      copy.style.translate = `${(shift - off - back).toFixed(2)}px`;
      copy.style.opacity = fade;
      status.style.opacity = String(Number(smooth(0.5, 1, c).toFixed(3)));

      const s = Number(clamp(spin.x).toFixed(3));
      const u = Number(clamp(dissolve.x).toFixed(3));
      const k = Number(clamp(morph.x).toFixed(3));
      const v = Number(clamp(swap.x).toFixed(3));
      const next = `${s} ${u} ${k} ${v} ${lensOn}`;
      if (next !== marks) {
        marks = next;
        done.style.opacity = lensOn ? '0' : String(Number(Math.sqrt(u).toFixed(3)));
        bed.style.opacity = u > 0 ? String(Number((1 - u).toFixed(3))) : '';
        disc.style.opacity = u > 0 && !lensOn ? String(Number((1 - u).toFixed(3))) : '';
        mark.style.opacity = String(Number(((1 - s) * (1 - v)).toFixed(3)));
        spinner.style.opacity = String(s);
        check.style.opacity = String(Number(((1 - s) * v).toFixed(3)));
        if (ink && checkPath) {
          const pathData = markPath(k);
          ink.setAttribute('d', pathData);
          checkPath.setAttribute('d', pathData);
        } else if (glyph) {
          const leave = v > 0 && v < 1;
          glyph.style.scale = leave ? String(Number(lerp(1, SWAP_SCALE, v).toFixed(3))) : '';
          glyph.style.filter = leave ? `blur(${Number((SWAP_BLUR * v).toFixed(2))}px)` : '';
          check.style.scale = leave ? String(Number(lerp(SWAP_SCALE, 1, v).toFixed(3))) : '';
          check.style.filter = leave ? `blur(${Number((SWAP_BLUR * (1 - v)).toFixed(2))}px)` : '';
        }
      }

      const nowVal = String(Math.round(p * 100));
      if (nowVal !== valueNow) root.setAttribute('aria-valuenow', (valueNow = nowVal));
    };

    const stopLens = () => {
      if (!lensOn) return;
      lensOn = false;
      press.x = press.v = 0;
      delete root.dataset.glassMoving;
      delete root.dataset.glassTraveling;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      view.dirty = true;
    };

    const startLens = () => {
      if (!live.current.glassEnabled) return;
      if (!engine) engine = getGlassEngine();
      if (lensOn || !engine || !view.visible || reduced.matches) return;
      measure();
      lensOn = true;
      view.dirty = true;
    };

    const commit = () => {
      locked = true;
      input = 'none';
      root.style.cursor = '';
    };

    let early: DOMRect | null = null;
    let active = false;

    const step = (dt: number, still: boolean) => {
      let goal = locked ? travel : 0;
      if (input === 'drag') {
        goal = dragGoal < 0 ? (pad * dragGoal) / (d / 2 - dragGoal) : Math.min(dragGoal, travel);
      } else if (input === 'keys') {
        goal = keyValue * travel;
      }

      let moving = false;
      if (still) {
        x.x = tail.x = goal;
        x.v = tail.v = swell.x = swell.v = 0;
        stopLens();
      } else {
        const following = input === 'drag';
        if (input !== 'none') homing = false;
        const a = stepSpring(x, goal, following ? SPRINGS.drag : homing ? HOME : SPRINGS.slide, dt);
        if (!a) homing = false;
        const open = lensOn && (following || Math.abs(x.x - goal) > d * 0.06);
        const b = lensOn && stepSpring(press, open ? 1 : 0, SPRINGS.press, dt);
        if (lensOn) {
          const landing = locked && input === 'none' && !live.current.fill && press.x > 0.5;
          if (!open && !landing) delete root.dataset.glassTraveling;
          else if ('glassMoving' in root.dataset) root.dataset.glassTraveling = '';
        }
        const c = stepSpring(tail, x.x, TAIL, dt);
        const e = stepSpring(swell, following ? 1 : 0, MEMBRANE, dt);
        moving = a || b || c || e;
      }

      if (locked && !arrived && !reopening && Math.abs(x.x - travel) <= Math.max(1, d * 0.06)) {
        arrived = true;
        nudged = true;
        void live.current.run();
      }

      const target = arrived ? 1 : 0;
      let closing = false;
      if (still) {
        collapse.x = target;
        collapse.v = 0;
      } else {
        closing = stepSpring(collapse, target, DRAW, dt);
      }

      let freed = false;
      if (reopening && collapse.x <= REOPEN) {
        reopening = locked = false;
        freed = homing = true;
      }

      const nowState = live.current.state;
      const confirmed = nowState === 'success' && input === 'none' && collapse.x > DRAWN;
      if (confirmed && !greeted && !still) {
        popX.v += POP_KICK_X;
        popY.v += POP_KICK_Y;
        engine?.light(view, { on: disc, press: true, brief: true });
      }
      greeted = confirmed;

      const spinGoal = nowState === 'pending' && collapse.x > SPIN_AT ? 1 : 0;
      const dissolveGoal =
        confirmed || (nowState !== 'success' && dissolve.x > 0.5 && collapse.x > REFORM) ? 1 : 0;
      const morphGoal = confirmed ? 1 : 0;

      let marking = false;
      if (still) {
        spin.x = spinGoal;
        dissolve.x = swap.x = dissolveGoal;
        morph.x = morphGoal;
        popX.x = popY.x = 0;
        spin.v = dissolve.v = morph.v = swap.v = popX.v = popY.v = 0;
      } else {
        const a = stepSpring(spin, spinGoal, spinGoal ? SPIN : DISSOLVE, dt);
        const b = stepSpring(dissolve, dissolveGoal, DISSOLVE, dt);
        const c = stepSpring(morph, morphGoal, MORPH, dt);
        const e = stepSpring(swap, dissolveGoal, ink ? DISSOLVE : SWAP, dt);
        const f = stepSpring(popX, 0, SPRINGS.hoverX, dt);
        const g = stepSpring(popY, 0, SPRINGS.hoverY, dt);
        marking = a || b || c || e || f || g;
      }

      write();
      syncShimmer();
      const glinting = shimmering && lensOn && press.x > 0.05;
      return moving || closing || marking || freed || glinting;
    };

    const tick = (dt: number, still: boolean) => {
      early = active && lensOn ? root.getBoundingClientRect() : null;
      active = step(dt, still);
      return active;
    };

    let raf = 0;
    let last = 0;
    const loop = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      if (tick(dt, reduced.matches)) raf = requestAnimationFrame(loop);
      else last = 0;
    };
    const wake = () => {
      if (engine && live.current.glassEnabled) engine.wake();
      else if (!raf) raf = requestAnimationFrame(loop);
    };

    const view: GlassView = {
      canvas,
      ctx,
      dirty: false,
      visible: false,
      step: tick,
      lens: (refresh) => {
        if (!lensOn || !engine || !live.current.glassEnabled) return null;
        if (refresh) {
          measure();
          forgetLit();
        }
        const p = clamp(press.x, -0.12, 1.15);
        const pc = clamp(press.x);
        const dissolved = clamp(dissolve.x);
        // Blink iOS 26 refined Liquid Glass material: luminous frosted pearl orb at rest (84% light / 76% dark
        // frost with razor crescent specular & 360° directional hairline), opening into 0% frost clear lens on drag.
        const restFrost = lightSurface ? 0.84 : 0.76;
        const frost = lerp(dissolved, lerp(restFrost, 1, dissolved), 1 - pc);
        const spill = live.current.state !== 'idle' ? 72 : 0;
        const padX = Math.round(d * 0.75 + 14) + OVERFLOW + spill;
        const padTop = Math.round(d * 0.34 + 8) + spill;
        const padBottom = Math.round(d * 1.1 + 10) + spill;
        const box = early ?? root.getBoundingClientRect();
        early = null;
        const cx = pad + shown + d / 2;
        const gl = engine;
        const baseRim = lightSurface
          ? IOS26_REFINED_TUNE.rim
          : Number((IOS26_REFINED_TUNE.rim * 0.88).toFixed(2));

        return {
          left: -padX,
          top: -padTop,
          width: W + 2 * padX,
          height: h + padTop + padBottom,
          unit: d / OPTION_UNITS,
          cx: padX + cx,
          cy: padTop + h / 2,
          hx: (d / 2) * (1 + SWELL * p) * stretchX,
          hy: (d / 2) * (1 + SWELL * p) * stretchY,
          radius: 999,
          bodyX: 0,
          bevel: lerp(OPTION_UNITS * 0.44, 62 * OPTICS, pc),
          shadow: 0.14 * IOS26_REFINED_TUNE.shadow * lerp(0.7, 1.05, pc),
          shadowSoftness: 34 * OPTICS * IOS26_REFINED_TUNE.shadowSoftness * lerp(0.72, 1, pc),
          shadowOffset: 22 * OPTICS * IOS26_REFINED_TUNE.shadowOffset * lerp(0.56, 1, pc),
          strength: 1,
          tune: {
            rim: baseRim * lerp(1, 1.22, pc),
            rimWidth: IOS26_REFINED_TUNE.rimWidth,
            inner: IOS26_REFINED_TUNE.inner,
            reflection: IOS26_REFINED_TUNE.reflection,
            iosSpec: IOS26_REFINED_TUNE.iosSpec,
            iosLightPol: lightSurface ? 0.85 : 0.14,
            specWidth: IOS26_REFINED_TUNE.specWidth,
            specSpread: IOS26_REFINED_TUNE.specSpread,
            fresnel: lerp(0.88, 1.18, pc),
            caustic: lerp(0.32, 1, pc),
            saturation: lerp(1.15, 1.42, pc),
            mirror: live.current.mirror ? 0.22 : 0.1,
          },
          outline: {
            color: [0, 0, 0] as Rgb,
            alpha:
              (lightSurface ? IOS26_REFINED_TUNE.outlineAlpha : 0.56) *
              (1 - 0.35 * dissolved),
            width: IOS26_REFINED_TUNE.outlineWidth,
            gradient: IOS26_REFINED_TUNE.outlineGradient,
          },
          color: mixRgb(color, fillColor, dissolved),
          surface,
          edgeClear: 0.18 * (1 - pc),
          refraction: {
            paint: (back) => {
              back.translate(padX, padTop);
              drawDom(back, root, {
                origin: box,
                skip: (el) =>
                  el === canvas ||
                  el === thumb ||
                  (el as HTMLElement).dataset?.glassSlide === 'band',
                onStale: () => {
                  view.dirty = true;
                  gl.wake();
                },
              });
              paintBand(back, box);
            },
            refract: lerp(10, 38, pc) * OPTICS * lerp(0.28, 1, pc),
            magnify: 0.12 * pc,
            dispersion: 0.12 * pc,
            blurCenter: lerp(0.35, 3.6, 1 - pc),
            blurEdge: lerp(2.1, 3.8, 1 - pc),
            frost,
            part: true,
          },
          cursorLight: true,
          pointerLight: true,
          reflection: live.current.mirror
            ? {
                height: d,
                paint: (around, reach) => {
                  drawAround(
                    around,
                    document.body,
                    {
                      left: box.left - padX,
                      top: box.top - padTop,
                      width: W + 2 * padX,
                      height: h + padTop + padBottom,
                    },
                    reach,
                    {
                      skip: (el) =>
                        el === canvas || el === thumb || el.hasAttribute('data-glass-skip'),
                      onStale: () => {
                        view.dirty = true;
                        gl.wake();
                      },
                    },
                  );
                },
              }
            : undefined,
          screenX: box.left + cx,
          screenY: box.top + h / 2,
        };
      },
      drawn: () => {
        if (!lensOn || 'glassMoving' in root.dataset) return;
        root.dataset.glassMoving = '';
        if (input !== 'none' || press.x > 0.05) root.dataset.glassTraveling = '';
      },
      lost: () => {
        engine = null;
        stopLens();
        wake();
      },
    };

    const usable = () => !locked && !live.current.disabled && live.current.state === 'idle';
    const localX = (e: PointerEvent) => e.clientX - root.getBoundingClientRect().left;

    const onMove = (e: PointerEvent) => {
      if (input !== 'drag' || e.pointerId !== finger) return;
      dragGoal = localX(e) - grab;
      const t = e.timeStamp;
      trail.push({ x: dragGoal, t });
      while (trail.length > 2 && t - trail[0]!.t > FLICK.window) trail.shift();
      if (dragGoal >= travel) commit();
      wake();
    };

    const onUp = (e: PointerEvent) => {
      if (input !== 'drag' || e.pointerId !== finger) return;
      finger = -1;
      root.style.cursor = '';
      const way = clamp(dragGoal, 0, travel) / travel;
      const first = trail[0];
      const speed =
        first && e.timeStamp - first.t > 0 && e.timeStamp - first.t <= FLICK.window * 2
          ? (dragGoal - first.x) / (e.timeStamp - first.t)
          : 0;
      trail = [];
      if (
        e.type === 'pointerup' &&
        (way >= live.current.threshold || (way >= FLICK.from && speed >= FLICK.speed))
      ) {
        commit();
      } else {
        input = 'none';
      }
      wake();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || input === 'drag' || !usable()) return;
      const at = localX(e);
      const left = pad + x.x;
      if (at < left - 12 || at > left + d + 12) return;
      nudged = true;
      input = 'drag';
      finger = e.pointerId;
      grab = at - x.x;
      dragGoal = x.x;
      trail = [{ x: x.x, t: e.timeStamp }];
      try {
        root.setPointerCapture(e.pointerId);
      } catch {
        // Synthetic events in unit tests do not register active pointer IDs
      }
      root.style.cursor = 'grabbing';
      startLens();
      wake();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!usable()) return;
      const k = e.key;
      const delta =
        k === 'ArrowRight' || k === 'ArrowUp'
          ? 0.2
          : k === 'ArrowLeft' || k === 'ArrowDown'
            ? -0.2
            : k === 'PageUp'
              ? 0.35
              : k === 'PageDown'
                ? -0.35
                : 0;
      const immediateConfirm = k === ' ' || k === 'Enter' || k === 'End';
      if (!delta && !immediateConfirm && k !== 'Home') return;
      e.preventDefault();
      if (input === 'drag') return;
      nudged = true;
      if (immediateConfirm) {
        if (!engine || !live.current.glassEnabled || reduced.matches) {
          locked = true;
          arrived = true;
          x.x = tail.x = travel;
          collapse.x = 1;
          write();
          void live.current.run();
          return;
        }
        commit();
      } else if (k === 'Home') {
        keyValue = 0;
        input = 'none';
      } else {
        keyValue = clamp((input === 'keys' ? keyValue : x.x / travel) + delta);
        input = 'keys';
        if (keyValue >= live.current.threshold) commit();
        else if (keyValue <= 0.001) input = 'none';
      }
      startLens();
      wake();
    };

    const letGo = () => {
      if (input !== 'keys') return;
      input = 'none';
      wake();
    };

    controller.current = {
      unlock: () => {
        if (!locked) return;
        arrived = false;
        reopening = true;
        input = 'none';
        wake();
      },
      wake: () => {
        forgetLit();
        syncShimmer();
        wake();
      },
      syncGlass: (enabled: boolean) => {
        if (!enabled) {
          if (engine) {
            engine.remove(view);
            engine = null;
          }
          stopLens();
          wake();
        } else {
          if (!engine) {
            engine = getGlassEngine();
            engine?.add(view);
          }
          if (view.visible) {
            startLens();
            wake();
          }
        }
      },
    };

    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);
    root.addEventListener('keydown', onKeyDown);
    root.addEventListener('blur', letGo);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(([entry]) => {
            if (!entry) return;
            view.visible = entry.isIntersecting;
            if (view.visible) {
              startLens();
              view.dirty = true;
              wake();
            }
            syncShimmer();
          })
        : null;
    if (io) io.observe(root);
    else {
      view.visible = true;
      startLens();
    }

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measure();
            write();
            if (lensOn) view.dirty = true;
            wake();
          })
        : null;
    ro?.observe(root);

    document.fonts?.addEventListener('loadingdone', forgetLit);
    const nudge = window.setInterval(() => {
      if (
        nudged ||
        !live.current.hint ||
        !usable() ||
        input !== 'none' ||
        !view.visible ||
        reduced.matches ||
        document.hidden
      ) {
        return;
      }
      x.v = 8 * d;
      wake();
    }, HINT_EVERY);

    measure();
    write();
    engine?.add(view);

    return () => {
      engine?.remove(view);
      cancelAnimationFrame(raf);
      window.clearInterval(nudge);
      bands.forEach((one) => one.cancel());
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      io?.disconnect();
      ro?.disconnect();
      document.fonts?.removeEventListener('loadingdone', forgetLit);
      root.removeEventListener('pointerdown', onDown);
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerup', onUp);
      root.removeEventListener('pointercancel', onUp);
      root.removeEventListener('keydown', onKeyDown);
      root.removeEventListener('blur', letGo);
      root.style.cursor = '';
      delete root.dataset.glassMoving;
      delete root.dataset.glassTraveling;
      root.style.removeProperty('--glass-slide-ink');
      controller.current = null;
    };
  }, [size]);

  const swapAttr = touched ? { 'data-glass-in': '' as const } : {};
  const statusNode =
    state === 'pending' ? pendingLabel : state === 'success' ? successLabel : '';
  if (statusNode) lastStatus.current = statusNode;
  const effectiveState: BkGlassSlideState = failed && state === 'idle' ? 'error' : state;

  return (
    <div
      ref={rootRef}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={ariaText}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={state === 'idle' ? 0 : 100}
      aria-valuetext={typeof statusNode === 'string' && statusNode ? statusNode : undefined}
      aria-busy={state === 'pending'}
      aria-disabled={disabled || state !== 'idle' || undefined}
      data-bk-glass-native=""
      data-state={effectiveState}
      data-fill={fill ? 'true' : 'false'}
      data-disabled={disabled ? '' : undefined}
      className={[
        'bk-glass-slide',
        `bk-glass-slide--${size}`,
        `bk-glass-slide--tone-${fillTone}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <canvas
        ref={canvasRef}
        data-glass-canvas=""
        aria-hidden
        className="bk-glass-slide__canvas"
      />
      <span data-glass-slide="track" className="bk-glass-slide__track">
        <span
          aria-hidden
          data-glass-slide="bed"
          className="bk-glass-slide__bed"
          style={{ clipPath: REST }}
        />
        <span aria-hidden data-glass-slide="done" className="bk-glass-slide__done" />
        <span role="status" aria-live="polite" data-glass-slide="status" className="bk-glass-slide__status">
          {statusNode ? (
            <span key={String(lastStatus.current)} {...swapAttr}>
              {statusNode}
            </span>
          ) : null}
        </span>
      </span>

      <span
        aria-hidden
        data-glass-slide="label"
        className={[
          'bk-glass-slide__label',
          failed ? 'bk-glass-slide__label--error' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {shimmers ? (
          <span className="bk-glass-slide__shimmer">
            <span className="bk-glass-slide__shimmer-dim">{plainText}</span>
            <span
              data-glass-slide="band"
              className="bk-glass-slide__shimmer-band"
              style={bandOf(plainText.length)}
            >
              <span className="bk-glass-slide__shimmer-lit">{plainText}</span>
            </span>
          </span>
        ) : (
          displayNode
        )}
      </span>

      <span
        aria-hidden
        data-glass-slide="fill"
        className="bk-glass-slide__fill"
        style={{ clipPath: REST }}
      >
        <span data-glass-slide="copy" className="bk-glass-slide__copy">
          {displayNode}
        </span>
      </span>

      <button
        type="button"
        tabIndex={-1}
        disabled={disabled || state === 'pending'}
        aria-label={ariaText}
        data-glass-slide="thumb"
        className="bk-glass-slide__thumb"
      >
        <span data-glass-slide="disc" className="bk-glass-slide__disc" />
        <span
          data-glass-slide="mark"
          className={[
            'bk-glass-slide__mark',
            mirror ? 'bk-glass-slide__mark--mirror' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <span data-glass-slide="glyph" className="bk-glass-slide__glyph">
            {icon ?? (
              <svg {...svgProps} strokeWidth="2.25" aria-hidden>
                <path data-glass-slide="ink" d={markPath(0)} />
              </svg>
            )}
          </span>
        </span>
        <span data-glass-slide="spinner" className="bk-glass-slide__overlay">
          <SlideSpinner />
        </span>
        <span data-glass-slide="check" className="bk-glass-slide__overlay bk-glass-slide__check">
          <svg {...svgProps} strokeWidth={icon ? 2.5 : 2.25} aria-hidden>
            <path d={markPath(1)} />
          </svg>
        </span>
      </button>

      {failed && !statusNode ? (
        <span role="status" className="bk-sr-only">
          {errorLabel}
        </span>
      ) : null}
    </div>
  );
}
