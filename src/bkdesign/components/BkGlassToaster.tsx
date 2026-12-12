import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  BkGlassReveal,
  GATHER,
  GLASS_REVEAL,
  IOS26_REFINED_TUNE,
  PANE_BLUR,
  PANE_DARK,
  PANE_OPTICS,
  gatherPage,
  getGlassEngine,
  isBkGlassEnabled,
  useBkGlassEnabled,
  type GlassOptics,
} from '../lib/liquid-glass';
import { BkGlassButton } from './BkGlassButton';
import { Icon } from './Icon';

export type BkGlassToastTone = 'default' | 'success' | 'info' | 'warning' | 'error' | 'loading';

export interface BkGlassToastAction {
  label: string;
  onClick: () => void;
}

export interface BkGlassToastItem {
  id: string;
  title: string;
  description?: string;
  tone: BkGlassToastTone;
  durationMs: number;
  action?: BkGlassToastAction;
  onDismiss?: () => void;
  /** 关闭退场动画中（保持挂在 DOM 播完模糊散开或侧滑）。 */
  ending?: boolean;
  swipeDir?: 'left' | 'right';
}

export interface BkGlassToastInput {
  title: string;
  description?: string;
  tone?: BkGlassToastTone;
  durationMs?: number;
  action?: BkGlassToastAction;
  onDismiss?: () => void;
}

/** 提示条文案句号净化：单行轻提示不带句尾句号，句中全角句号转为逗号。 */
function sanitizeToastText(text: string): string {
  return text
    .replace(/。+(?=[ \t]*(?:\n|$)|[」』）)】》”’"'])/gu, '')
    .replace(/。+[ \t]*/gu, '，')
    .replace(/\s*\n+\s*/g, ' ')
    .trim();
}

function resolveToastAsset(fileName: string): string {
  const metaEnv = (import.meta as unknown as { env?: { BASE_URL?: string } }).env;
  const base = metaEnv?.BASE_URL ?? '/';
  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}toast-icons/${fileName}`;
}

// Timing & spatial constants calibrated for single-line Figma 1089:5997 Liquid Glass bars (36px tall)
export const TOAST_ARRIVE = { wait: 0.5, from: 0.8, mass: 1, stiffness: 256, damping: 19.2, haze: 40 } as const;
export const TOAST_LEAVE = { time: 0.15, blur: 10, scale: 1.03 } as const;
const LEAD = 48;
const GAP = 8;
const DEFAULT_BAR_H = 36;
const ROW = 38;
const HEAD = ROW + 8;
const SLACK = { x: 96, y: 200, fixedWidth: true };
const MAX_VISIBLE = 5;
const SWIPE_THRESHOLD = 64;
const DEFAULT_DURATION_MS = 3800;

const TOAST_TINT_DEFAULT = 0.72;
const TOAST_TINT_SEMANTIC = 0.78;
const TOAST_BLUR = 6;

const BASE_TOAST_OPTICS: GlassOptics = {
  ...PANE_OPTICS,
  frostMix: 0.9,
  frostEdge: 1.15,
  saturation: 1.55,
  rim: 0.82,
  rimWidth: IOS26_REFINED_TUNE.rimWidth,
  iosSpec: 0.88,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  outlineWidth: 0.85,
  outlineAlpha: 0.2,
  dark: {
    ...PANE_DARK,
    tint: 0.64,
    rim: 0.68,
  },
};

const TONE_OPTICS: Record<BkGlassToastTone, GlassOptics> = {
  default: BASE_TOAST_OPTICS,
  success: {
    ...BASE_TOAST_OPTICS,
    outlineColor: '#2d6a14',
    outlineAlpha: 0.24,
    dark: { ...BASE_TOAST_OPTICS.dark, outlineColor: '#418f1f', outlineAlpha: 0.42 },
  },
  info: {
    ...BASE_TOAST_OPTICS,
    outlineColor: '#1954b3',
    outlineAlpha: 0.24,
    dark: { ...BASE_TOAST_OPTICS.dark, outlineColor: '#1f69e0', outlineAlpha: 0.42 },
  },
  loading: {
    ...BASE_TOAST_OPTICS,
    outlineColor: '#1954b3',
    outlineAlpha: 0.24,
    dark: { ...BASE_TOAST_OPTICS.dark, outlineColor: '#1f69e0', outlineAlpha: 0.42 },
  },
  warning: {
    ...BASE_TOAST_OPTICS,
    outlineColor: '#b84f12',
    outlineAlpha: 0.24,
    dark: { ...BASE_TOAST_OPTICS.dark, outlineColor: '#e2651a', outlineAlpha: 0.42 },
  },
  error: {
    ...BASE_TOAST_OPTICS,
    outlineColor: '#b32423',
    outlineAlpha: 0.24,
    dark: { ...BASE_TOAST_OPTICS.dark, outlineColor: '#dd3332', outlineAlpha: 0.42 },
  },
};

const HAZE = { x: 40, top: 44, bottom: 8, rampX: 143, rampTop: 110, rampBottom: 0, layers: 4, peak: 2 };

function hazeLayers(blur: number, cut: { left: number; right: number }) {
  const n = Math.max(1, Math.round(HAZE.layers));
  const squares = (n * (n + 1) * (2 * n + 1)) / 6;
  const most = Math.max(0, blur * HAZE.peak);
  return Array.from({ length: n }, (_, i) => {
    const at = (length: number, step: number, less = 0) => `${((Math.max(0, length) * step) / n - less).toFixed(1)}px`;
    const across = `linear-gradient(to right, transparent ${at(HAZE.rampX, i, cut.left)}, #000 ${at(HAZE.rampX, i + 1, cut.left)}, #000 calc(100% - ${at(HAZE.rampX, i + 1, cut.right)}), transparent calc(100% - ${at(HAZE.rampX, i, cut.right)}))`;
    const down = `linear-gradient(to bottom, transparent ${at(HAZE.rampTop, i)}, #000 ${at(HAZE.rampTop, i + 1)}, #000 calc(100% - ${at(HAZE.rampBottom, i + 1)}), transparent calc(100% - ${at(HAZE.rampBottom, i)}))`;
    return { blur: `blur(${((most * (i + 1)) / Math.sqrt(squares)).toFixed(2)}px)`, mask: `${across}, ${down}` };
  });
}

let seq = 0;
let items: BkGlassToastItem[] = [];
const timers = new Map<string, number>();
const listeners = new Set<() => void>();

function emit() {
  for (const fn of listeners) fn();
}

function clearItemTimer(id: string) {
  const t = timers.get(id);
  if (t !== undefined) {
    window.clearTimeout(t);
    timers.delete(id);
  }
}

function scheduleAutoDismiss(entry: BkGlassToastItem) {
  clearItemTimer(entry.id);
  if (entry.durationMs > 0 && Number.isFinite(entry.durationMs) && typeof window !== 'undefined') {
    timers.set(
      entry.id,
      window.setTimeout(() => {
        dismissToast(entry.id);
      }, entry.durationMs),
    );
  }
}

function removeToastNow(id: string) {
  clearItemTimer(id);
  const existing = items.find((x) => x.id === id);
  if (!existing) return;
  items = items.filter((x) => x.id !== id);
  emit();
  existing.onDismiss?.();
}

function dismissToast(id: string, swipeDir?: 'left' | 'right') {
  clearItemTimer(id);
  const existing = items.find((x) => x.id === id);
  if (!existing || existing.ending) return;
  if (typeof window === 'undefined' || !isBkGlassEnabled() || !getGlassEngine()) {
    removeToastNow(id);
    return;
  }
  items = items.map((x) => (x.id === id ? { ...x, ending: true, swipeDir } : x));
  emit();
  window.setTimeout(() => removeToastNow(id), swipeDir ? 300 : Math.round(TOAST_LEAVE.time * 1000) + 30);
}

function clearAllToasts() {
  const activeIds = items.filter((x) => !x.ending).map((x) => x.id);
  for (const id of activeIds) dismissToast(id);
}

function pushToast(input: BkGlassToastInput): string {
  const id = `bk-glass-toast-${++seq}`;
  const entry: BkGlassToastItem = {
    id,
    title: sanitizeToastText(input.title),
    tone: input.tone ?? 'default',
    durationMs: input.durationMs ?? DEFAULT_DURATION_MS,
    action: input.action,
    onDismiss: input.onDismiss,
  };
  items = [entry, ...items].slice(0, MAX_VISIBLE + 2);
  emit();
  scheduleAutoDismiss(entry);
  return id;
}

function updateToast(id: string, patch: Partial<BkGlassToastInput>) {
  const existing = items.find((x) => x.id === id);
  if (!existing) return;
  const next: BkGlassToastItem = {
    ...existing,
    ...patch,
    title: patch.title !== undefined ? sanitizeToastText(patch.title) : existing.title,
    ending: false,
  };
  items = items.map((x) => (x.id === id ? next : x));
  emit();
  if (patch.durationMs !== undefined) scheduleAutoDismiss(next);
}

export const bkGlassToast = {
  show: (input: BkGlassToastInput | string) =>
    pushToast(typeof input === 'string' ? { title: input } : input),
  success: (title: string, _description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, tone: 'success', ...opts }),
  info: (title: string, _description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, tone: 'info', ...opts }),
  warning: (title: string, _description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, tone: 'warning', ...opts }),
  error: (title: string, _description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, tone: 'error', ...opts }),
  loading: (title: string, _description?: string) =>
    pushToast({ title, tone: 'loading', durationMs: 0 }),
  promise: <T,>(
    task: Promise<T>,
    messages: { loading: string; success: string | ((val: T) => string); error: string | ((err: unknown) => string) },
  ): Promise<T> => {
    const id = pushToast({ title: messages.loading, tone: 'loading', durationMs: 0 });
    return task.then(
      (val) => {
        updateToast(id, {
          title: typeof messages.success === 'function' ? messages.success(val) : messages.success,
          tone: 'success',
          durationMs: DEFAULT_DURATION_MS,
        });
        return val;
      },
      (err) => {
        updateToast(id, {
          title: typeof messages.error === 'function' ? messages.error(err) : messages.error,
          tone: 'error',
          durationMs: DEFAULT_DURATION_MS,
        });
        throw err;
      },
    );
  },
  update: updateToast,
  dismiss: (id: string) => dismissToast(id),
  clear: clearAllToasts,
};

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function getSnapshot() {
  return items;
}

function useFollow() {
  const hosts = useRef(new Set<HTMLElement>());
  const placed = useRef(new WeakMap<HTMLElement, string>());
  const state = useRef({ running: false, still: 0, release: null as (() => void) | null });
  useEffect(() => () => state.current.release?.(), []);
  return (host: HTMLElement | null) => {
    if (host) hosts.current.add(host);
    const s = state.current;
    s.still = 0;
    if (s.running) return;
    const engine = getGlassEngine();
    if (!engine) return;
    s.running = true;
    s.release = engine.drive((dt) => {
      let moved = false;
      for (const el of hosts.current) {
        if (!el.isConnected) {
          hosts.current.delete(el);
          continue;
        }
        const box = el.getBoundingClientRect();
        const at = `${box.left.toFixed(2)}|${box.top.toFixed(2)}|${box.width.toFixed(2)}|${box.height.toFixed(2)}`;
        if (at === placed.current.get(el)) continue;
        placed.current.set(el, at);
        el.dispatchEvent(new Event('glass-measure'));
        moved = true;
      }
      s.still = moved ? 0 : s.still + dt;
      s.running = s.still < 0.25;
      return s.running;
    });
  };
}

const Reaching = createContext(false);
function HeaderFace({ word, at, children }: { word: string; at: 'rest' | 'reach'; children: ReactNode }) {
  return (
    <BkGlassReveal word={word} shown={useContext(Reaching) === (at === 'reach')}>
      {children}
    </BkGlassReveal>
  );
}

/**
 * 1:1 Figma node 1089:5997 semantic 16×16 icon compositions using locally hosted SVG assets
 * (zero temporary Figma URLs, preserving intrinsic SVG root dimensions and exact layer insets).
 */
function ToastTypeIcon({ tone }: { tone: BkGlassToastTone }) {
  if (tone === 'default') return null;

  if (tone === 'info') {
    return (
      <span aria-hidden className="bk-glass-toast__icon">
        <img alt="" className="bk-glass-toast__icon-base" src={resolveToastAsset('225f1247361212d5.svg')} />
        <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--info-mark">
          <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('ff1d7efeac5a1191.svg')} />
        </span>
      </span>
    );
  }

  if (tone === 'loading') {
    return (
      <span aria-hidden className="bk-glass-toast__icon bk-glass-toast__icon--loading" data-glass-spin="">
        <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--load-0">
          <span className="bk-glass-toast__icon-sub bk-glass-toast__icon-sub--load-0">
            <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('4d364ff29b6ed671.svg')} />
          </span>
        </span>
        <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--load-1">
          <span className="bk-glass-toast__icon-sub bk-glass-toast__icon-sub--load-1">
            <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('fa2cc425998e8c77.svg')} />
          </span>
        </span>
        <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--load-2">
          <span className="bk-glass-toast__icon-sub bk-glass-toast__icon-sub--load-2">
            <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('2fb2b92da544fbf1.svg')} />
          </span>
        </span>
      </span>
    );
  }

  if (tone === 'error') {
    return (
      <span aria-hidden className="bk-glass-toast__icon">
        <img alt="" className="bk-glass-toast__icon-base" src={resolveToastAsset('ccc55fa1e771da7e.svg')} />
        <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--error-mark">
          <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('5d2bf3f655f52834.svg')} />
        </span>
      </span>
    );
  }

  if (tone === 'success') {
    return (
      <span aria-hidden className="bk-glass-toast__icon">
        <img alt="" className="bk-glass-toast__icon-base" src={resolveToastAsset('fd0808ee5934d141.svg')} />
        <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--success-mark">
          <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('1fa8f3ce9cffcc6c.svg')} />
        </span>
      </span>
    );
  }

  return (
    <span aria-hidden className="bk-glass-toast__icon">
      <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--warn-tri">
        <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('2e5e5e34d88e7dcb.svg')} />
      </span>
      <span className="bk-glass-toast__icon-part bk-glass-toast__icon-part--warn-mark">
        <img alt="" className="bk-glass-toast__icon-img" src={resolveToastAsset('05f905cedcb313f5.svg')} />
      </span>
    </span>
  );
}

function ToastHead({
  shown,
  side,
  title,
  less,
  clear,
  moved,
  onLess,
  onClear,
}: {
  shown: boolean;
  side: 'top' | 'bottom';
  title?: ReactNode;
  less: string;
  clear: string;
  moved: (host: HTMLElement | null) => void;
  onLess: () => void;
  onClear: () => void;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState({ left: 0, right: 0 });
  const [clearing, setClearing] = useState(false);

  useLayoutEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const left = Math.max(0, Math.ceil(HAZE.x - box.left));
      const right = Math.max(0, Math.ceil(HAZE.x - (document.documentElement.clientWidth - box.right)));
      setCut((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [shown]);

  const haze = useMemo(() => hazeLayers(PANE_BLUR, cut), [cut]);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const follow = () => el.querySelectorAll<HTMLElement>('[data-glass-host]').forEach(moved);
    follow();
    el.addEventListener('transitionrun', follow);
    return () => el.removeEventListener('transitionrun', follow);
  }, [moved]);

  useEffect(() => {
    if (!shown) setClearing(false);
  }, [shown]);

  return (
    <div
      ref={rowRef}
      className={['bk-glass-toast-head', shown ? 'is-shown' : '', side === 'bottom' ? 'bk-glass-toast-head--bottom' : '']
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden
        className="bk-glass-toast-head__haze"
        style={{ top: -HAZE.top, bottom: -HAZE.bottom, left: cut.left - HAZE.x, right: cut.right - HAZE.x }}
      >
        {haze.map((layer, i) => (
          <span
            key={i}
            className="bk-glass-toast-head__haze-layer"
            style={{
              backdropFilter: layer.blur,
              maskImage: layer.mask,
              WebkitMaskImage: layer.mask,
              maskComposite: 'intersect',
              WebkitMaskComposite: 'source-in',
            }}
          />
        ))}
      </span>
      <div className="bk-glass-toast-head__bar">
        <span className="bk-glass-toast-head__title">{title}</span>
        <Reaching.Provider value={clearing}>
          <BkGlassButton
            size="sm"
            tint={1}
            pull={false}
            aria-label={less}
            onClick={onLess}
            className={`bk-glass-toast-head__btn ${GLASS_REVEAL}`}
          >
            <HeaderFace word={less} at="rest">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={side === 'top' ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
              </svg>
            </HeaderFace>
          </BkGlassButton>
          <BkGlassButton
            size="sm"
            tint={1}
            pull={false}
            aria-label={clear}
            onClick={onClear}
            onPointerEnter={() => setClearing(true)}
            onPointerLeave={() => setClearing(false)}
            onFocus={(e: FocusEvent<HTMLButtonElement>) => e.currentTarget.matches(':focus-visible') && setClearing(true)}
            onBlur={() => setClearing(false)}
            className={`bk-glass-toast-head__btn ${GLASS_REVEAL}`}
          >
            <HeaderFace word={clear} at="reach">
              <Icon name="close" size={12} />
            </HeaderFace>
          </BkGlassButton>
        </Reaching.Provider>
      </div>
    </div>
  );
}

function ToastCard({
  item,
  index,
  offsetY,
  frontBox,
  expanded,
  side,
  gather,
  regionRef,
  moved,
  onMeasure,
}: {
  item: BkGlassToastItem;
  index: number;
  offsetY: number;
  frontBox: { w: number; h: number };
  expanded: boolean;
  side: 'top' | 'bottom';
  gather: boolean;
  regionRef: React.RefObject<HTMLDivElement | null>;
  moved: (host: HTMLElement | null) => void;
  onMeasure: (id: string, w: number, h: number) => void;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const glassEnabled = useBkGlassEnabled();
  const [arriving, setArriving] = useState(true);
  const [swipeX, setSwipeX] = useState(0);
  const [swiping, setSwiping] = useState(false);
  const dragRef = useRef<{ id: number; startX: number; lastX: number; lastT: number; vx: number } | null>(null);
  const isFront = index === 0;

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (!isFront && !expanded) return;
    const h = el.offsetHeight;
    const w = el.offsetWidth;
    if (h > 0 && w > 0) onMeasure(item.id, w, h);
  }, [item.id, item.title, item.tone, isFront, expanded, onMeasure]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    moved(host);
    const follow = () => moved(host);
    host.addEventListener('transitionrun', follow);

    const region = regionRef.current;
    const met = gather && glassEnabled && isFront && !item.ending && !!region && !!getGlassEngine();
    const waitMs = met ? LEAD + Math.round(GATHER.in * TOAST_ARRIVE.wait) : 0;
    host.style.setProperty('--glass-toast-wait', `${waitMs}ms`);

    const begin = window.setTimeout(() => {
      if (!met || !region || !host.isConnected || item.ending) return;
      const box = host.getBoundingClientRect();
      const h = box.height || DEFAULT_BAR_H;
      const y = side === 'top' ? box.top + h / 2 : box.bottom - h / 2;
      gatherPage({ x: box.left + box.width / 2, y }, { skip: (el) => el === region, haze: TOAST_ARRIVE.haze });
    }, LEAD);

    const arriveTimer = window.setTimeout(() => setArriving(false), waitMs + 650);

    return () => {
      window.clearTimeout(begin);
      window.clearTimeout(arriveTimer);
      host.removeEventListener('transitionrun', follow);
    };
  }, []);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as Element).closest('button, a')) return;
    dragRef.current = { id: e.pointerId, startX: e.clientX, lastX: e.clientX, lastT: performance.now(), vx: 0 };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.startX;
    if (!swiping && Math.abs(dx) < 6) return;
    if (!swiping) {
      setSwiping(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.vx = ((e.clientX - d.lastX) / dt) * 1000;
    d.lastX = e.clientX;
    d.lastT = now;
    setSwipeX(dx);
    moved(hostRef.current);
  };

  const finishSwipe = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    dragRef.current = null;
    if (!swiping) return;
    setSwiping(false);
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) >= SWIPE_THRESHOLD || Math.abs(d.vx) > 420) {
      dismissToast(item.id, dx >= 0 ? 'right' : 'left');
    } else {
      setSwipeX(0);
      moved(hostRef.current);
    }
  };

  const scale = expanded ? 1 : Math.max(0.86, 1 - index * 0.045);
  const y = expanded
    ? side === 'top'
      ? HEAD + offsetY
      : -offsetY
    : side === 'top'
      ? index * 7
      : -index * 7;

  const cardStyle: CSSProperties = {
    zIndex: 100 - index,
    width: !expanded && !isFront && frontBox.w > 0 ? `${frontBox.w}px` : undefined,
    height: !expanded && !isFront && frontBox.h > 0 ? `${frontBox.h}px` : undefined,
    '--bk-toast-y': `${y}px`,
    '--bk-toast-scale': String(scale),
    '--bk-toast-swipe-x': `${swipeX}px`,
  } as CSSProperties;

  const tintAmount = item.tone === 'default' ? TOAST_TINT_DEFAULT : TOAST_TINT_SEMANTIC;

  return (
    <div
      ref={hostRef}
      role={item.tone === 'error' ? 'alert' : 'status'}
      aria-live={item.tone === 'error' ? 'assertive' : 'polite'}
      data-glass-host={glassEnabled ? '' : undefined}
      data-bk-glass-native={glassEnabled ? '' : undefined}
      data-glass-toast=""
      data-front={isFront ? '' : undefined}
      data-arriving={arriving ? '' : undefined}
      data-ending-style={item.ending ? '' : undefined}
      data-swiping={swiping ? '' : undefined}
      data-swipe-direction={item.swipeDir}
      data-tone={item.tone}
      className={['bk-glass-toast', `bk-glass-toast--${item.tone}`, expanded ? 'is-expanded' : ''].filter(Boolean).join(' ')}
      style={cardStyle}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishSwipe}
      onPointerCancel={finishSwipe}
    >
      {glassEnabled ? (
        <BkGlassLayer
          material="clear"
          tint={tintAmount}
          blur={TOAST_BLUR}
          optics={TONE_OPTICS[item.tone]}
          slack={SLACK}
          swell={false}
          pull={false}
        />
      ) : null}
      <span aria-hidden className="bk-glass-toast__shadow" />
      <div className="bk-glass-toast__inner">
        <div className="bk-glass-toast__content">
          <ToastTypeIcon tone={item.tone} />
          <span className="bk-glass-toast__title">{item.title}</span>
        </div>
        {item.action ? (
          <button
            type="button"
            data-glass-pick=""
            className="bk-glass-toast__action"
            onClick={() => {
              item.action?.onClick();
              dismissToast(item.id);
            }}
          >
            {item.action.label}
          </button>
        ) : null}
      </div>
      <button
        type="button"
        className="bk-glass-toast__corner-close"
        aria-label="关闭通知"
        onClick={() => dismissToast(item.id)}
      >
        <Icon name="close" size={10} />
      </button>
    </div>
  );
}

export interface BkGlassToasterProps {
  /** 停靠方位：默认 top-center（应用容器居中上方）。 */
  position?: 'top-center' | 'top-right' | 'bottom-center' | 'bottom-right';
  /** 设为 true 时以 position: absolute 锚定在最近相对定位的应用容器居中上方；默认固定在应用视口居中上方。 */
  withinContainer?: boolean;
  /** 开启页面汇聚倾入 + 色散波纹（gatherPage，默认 true）。 */
  gather?: boolean;
  /** 展开列表顶部标题。 */
  title?: ReactNode;
  labels?: { less?: string; clear?: string };
}

/**
 * BkGlassToaster — 单行液态玻璃全局轻提示栈（Arrive 动词），默认停靠在应用容器的居中上方（`top-center`）。
 * 布局与图标严格对齐 Figma 节点 `1089:5997`（单行 36px 紧凑横条、12px 圆角、16px 语义填充图标、13px/20px 精简文案），
 * 材质全面对齐 Blink 语义色系液态玻璃（默认=清透液态玻璃；成功=绿色系液态玻璃；信息/加载=蓝色系液态玻璃；警告=橙色系液态玻璃；错误=红色系液态玻璃）。
 */
export function BkGlassToaster({
  position = 'top-center',
  withinContainer = false,
  gather = true,
  title = '通知',
  labels,
}: BkGlassToasterProps) {
  const list = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const regionRef = useRef<HTMLDivElement>(null);
  const [listed, setListed] = useState(false);
  const [boxes, setBoxes] = useState<Record<string, { w: number; h: number }>>({});
  const downPos = useRef({ x: 0, y: 0 });
  const moved = useFollow();

  const visible = list.slice(0, MAX_VISIBLE);
  const activeCount = visible.filter((x) => !x.ending).length;
  const open = listed && visible.length > 1;
  const side: 'top' | 'bottom' = position.startsWith('bottom') ? 'bottom' : 'top';

  useEffect(() => {
    if (visible.length < 2) setListed(false);
  }, [visible.length]);

  const onMeasure = useMemo(
    () => (id: string, w: number, h: number) => {
      setBoxes((prev) => {
        const cur = prev[id];
        if (cur && cur.w === w && cur.h === h) return prev;
        return { ...prev, [id]: { w, h } };
      });
    },
    [],
  );

  if (visible.length === 0) return null;

  const frontBox = boxes[visible[0]!.id] ?? { w: 0, h: DEFAULT_BAR_H };
  const offsets: number[] = [];
  let acc = 0;
  let maxCardW = frontBox.w;
  for (const item of visible) {
    offsets.push(acc);
    const box = boxes[item.id];
    acc += (box?.h ?? DEFAULT_BAR_H) + GAP;
    if (box && box.w > maxCardW) maxCardW = box.w;
  }
  const stackWidth = Math.max(200, maxCardW);

  const totalHeight = open
    ? Math.max(frontBox.h, acc - GAP + HEAD)
    : frontBox.h + Math.max(0, visible.length - 1) * 7;

  const handlePileClick = (e: MouseEvent<HTMLDivElement>) => {
    if (open || visible.length < 2) return;
    if ((e.target as Element).closest('button, a, input, textarea, select')) return;
    if (Math.hypot(e.clientX - downPos.current.x, e.clientY - downPos.current.y) > 6) return;
    setListed(true);
  };

  return (
    <div
      ref={regionRef}
      data-glass-skip=""
      data-listed={open ? '' : undefined}
      className={[
        'bk-glass-toaster',
        `bk-glass-toaster--${position}`,
        withinContainer ? 'bk-glass-toaster--in-container' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ height: `${totalHeight}px`, '--bk-toast-stack-w': `${stackWidth}px` } as CSSProperties}
      onPointerDown={(e) => {
        downPos.current = { x: e.clientX, y: e.clientY };
      }}
      onClick={handlePileClick}
    >
      {visible.length > 1 ? (
        <ToastHead
          shown={open && activeCount > 1}
          side={side}
          title={title}
          less={labels?.less ?? '收起'}
          clear={labels?.clear ?? '清空'}
          moved={moved}
          onLess={() => setListed(false)}
          onClear={clearAllToasts}
        />
      ) : null}
      {visible.map((item, idx) => (
        <ToastCard
          key={item.id}
          item={item}
          index={idx}
          offsetY={offsets[idx] ?? 0}
          frontBox={frontBox}
          expanded={open}
          side={side}
          gather={gather}
          regionRef={regionRef}
          moved={moved}
          onMeasure={onMeasure}
        />
      ))}
    </div>
  );
}
