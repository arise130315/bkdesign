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
  PANE_BLUR,
  PANE_DARK,
  PANE_OPTICS,
  PANE_TINT,
  gatherPage,
  getGlassEngine,
  isBkGlassEnabled,
  useBkGlassEnabled,
  type GlassOptics,
} from '../lib/liquid-glass';
import { BkGlassButton } from './BkGlassButton';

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
  /** 关闭退场动画中(保持挂在 DOM 播完模糊散开或侧滑)。 */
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

// Verbatim bilalgursen/liquid-glass Toast timing & spatial constants
export const TOAST_ARRIVE = { wait: 0.5, from: 0.8, mass: 1, stiffness: 256, damping: 19.2, haze: 40 } as const;
export const TOAST_LEAVE = { time: 0.15, blur: 10, scale: 1.03 } as const;
const LEAD = 48;
const GAP = 10;
const ROW = 44;
const HEAD = ROW + 10;
const SLACK = { x: 96, y: 240, fixedWidth: true };
const MAX_VISIBLE = 5;
const SWIPE_THRESHOLD = 64;
const DEFAULT_DURATION_MS = 4200;

const TOAST_OPTICS: GlassOptics = {
  ...PANE_OPTICS,
  dark: { ...PANE_DARK },
};

const HAZE = { x: 40, top: 50, bottom: 10, rampX: 143, rampTop: 120, rampBottom: 0, layers: 4, peak: 2 };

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
    title: input.title,
    description: input.description,
    tone: input.tone ?? 'default',
    durationMs: input.durationMs ?? DEFAULT_DURATION_MS,
    action: input.action,
    onDismiss: input.onDismiss,
  };
  // Newest toast stands at index 0 (front of the pile)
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
    ending: false,
  };
  items = items.map((x) => (x.id === id ? next : x));
  emit();
  if (patch.durationMs !== undefined) scheduleAutoDismiss(next);
}

export const bkGlassToast = {
  show: (input: BkGlassToastInput | string) =>
    pushToast(typeof input === 'string' ? { title: input } : input),
  success: (title: string, description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, description, tone: 'success', ...opts }),
  info: (title: string, description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, description, tone: 'info', ...opts }),
  warning: (title: string, description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, description, tone: 'warning', ...opts }),
  error: (title: string, description?: string, opts?: Omit<BkGlassToastInput, 'title' | 'description' | 'tone'>) =>
    pushToast({ title, description, tone: 'error', ...opts }),
  loading: (title: string, description?: string) =>
    pushToast({ title, description, tone: 'loading', durationMs: 0 }),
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

/**
 * Keeps every toast's WebGL2 canvas tracking its live CSS transition / swipe rect on the
 * engine's frame (`engine.drive`), stopping 0.25s after all toasts come to rest.
 */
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

function ToastTypeIcon({ tone }: { tone: BkGlassToastTone }) {
  if (tone === 'default') return null;
  const stroke = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className: `bk-glass-toast__icon bk-glass-toast__icon--${tone}`,
  };
  if (tone === 'success') {
    return (
      <svg {...stroke}>
        <circle cx="12" cy="12" r="9" opacity="0.35" />
        <path data-glass-draw="" d="M8 12.5l2.75 2.75L16 9.5" />
      </svg>
    );
  }
  if (tone === 'info') {
    return (
      <svg {...stroke}>
        <circle cx="12" cy="12" r="9" opacity="0.35" />
        <path d="M12 11v5.5M12 7.75v.01" />
      </svg>
    );
  }
  if (tone === 'warning') {
    return (
      <svg {...stroke}>
        <path d="M12 4.5l8.5 14.5h-17z" opacity="0.35" />
        <path d="M12 10.5v3.75M12 16.9v.01" />
      </svg>
    );
  }
  if (tone === 'error') {
    return (
      <svg {...stroke}>
        <circle cx="12" cy="12" r="9" opacity="0.35" />
        <path d="M9 9l6 6M15 9l-6 6" />
      </svg>
    );
  }
  return (
    <svg {...stroke} data-glass-spin="">
      <circle cx="12" cy="12" r="9" opacity="0.2" />
      <path d="M21 12a9 9 0 0 0-9-9" />
    </svg>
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
  }, []);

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
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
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
  frontHeight,
  expanded,
  side,
  gather,
  regionRef,
  moved,
  onHeight,
}: {
  item: BkGlassToastItem;
  index: number;
  offsetY: number;
  frontHeight: number;
  expanded: boolean;
  side: 'top' | 'bottom';
  gather: boolean;
  regionRef: React.RefObject<HTMLDivElement | null>;
  moved: (host: HTMLElement | null) => void;
  onHeight: (id: string, h: number) => void;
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
    const h = el.offsetHeight;
    if (h > 0) onHeight(item.id, h);
  }, [item.id, item.title, item.description, onHeight]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    moved(host);
    const follow = () => moved(host);
    host.addEventListener('transitionrun', follow);

    // Trigger page lean-in + chromatic dispersion ripple for newly arriving front toast
    const region = regionRef.current;
    const met = gather && glassEnabled && isFront && !item.ending && !!region && !!getGlassEngine();
    const waitMs = met ? LEAD + Math.round(GATHER.in * TOAST_ARRIVE.wait) : 0;
    host.style.setProperty('--glass-toast-wait', `${waitMs}ms`);

    const begin = window.setTimeout(() => {
      if (!met || !region || !host.isConnected || item.ending) return;
      const box = region.getBoundingClientRect();
      const h = host.offsetHeight || 64;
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

  const scale = expanded ? 1 : Math.max(0.85, 1 - index * 0.05);
  const y = expanded
    ? (side === 'top' ? HEAD + offsetY : -(offsetY))
    : (side === 'top' ? index * 10 : -index * 10);

  const cardStyle: CSSProperties = {
    zIndex: 100 - index,
    height: !expanded && !isFront && frontHeight > 0 ? `${frontHeight}px` : undefined,
    '--bk-toast-y': `${y}px`,
    '--bk-toast-scale': String(scale),
    '--bk-toast-swipe-x': `${swipeX}px`,
  } as CSSProperties;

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
          tint={PANE_TINT}
          blur={PANE_BLUR}
          optics={TOAST_OPTICS}
          slack={SLACK}
          swell={false}
          pull={false}
        />
      ) : null}
      <span aria-hidden className="bk-glass-toast__shadow" />
      <div className="bk-glass-toast__inner">
        <ToastTypeIcon tone={item.tone} />
        <div className="bk-glass-toast__body">
          <div className="bk-glass-toast__title">{item.title}</div>
          {item.description ? <div className="bk-glass-toast__desc">{item.description}</div> : null}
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
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.75} strokeLinecap="round" aria-hidden>
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}

export interface BkGlassToasterProps {
  /** 停靠方位:默认 top-right(与官网 GlassToaster 一致)。 */
  position?: 'top-right' | 'bottom-right' | 'top-center' | 'bottom-center';
  /** 开启页面汇聚倾入 + 色散波纹(gatherPage,默认 true)。 */
  gather?: boolean;
  /** 展开列表顶部标题。 */
  title?: ReactNode;
  labels?: { less?: string; clear?: string };
}

/**
 * BkGlassToaster — 液态玻璃通知栈(Arrive 动词)。
 * 100% 复刻 bilalgursen/liquid-glass GlassToaster:
 * - 新通知到达时页面向通知位倾入并释放色散波纹(gatherPage + ARRIVE.haze = 40);
 * - 多条通知自动收拢成堆叠玻璃卡片(后卡探出 10px 并逐层缩 5%);
 * - 点击堆叠展开为完整列表,顶部带渐进模糊 HAZE 与「收起 / 清空」液态玻璃变形按钮;
 * - 每条支持左右滑动关闭、悬停左上角 × 关闭与模糊散开退场(LEAVE)。
 */
export function BkGlassToaster({
  position = 'top-right',
  gather = true,
  title = '通知',
  labels,
}: BkGlassToasterProps) {
  const list = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const regionRef = useRef<HTMLDivElement>(null);
  const [listed, setListed] = useState(false);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const downPos = useRef({ x: 0, y: 0 });
  const moved = useFollow();

  const visible = list.slice(0, MAX_VISIBLE);
  const activeCount = visible.filter((x) => !x.ending).length;
  const open = listed && visible.length > 1;
  const side: 'top' | 'bottom' = position.startsWith('bottom') ? 'bottom' : 'top';

  useEffect(() => {
    if (visible.length < 2) setListed(false);
  }, [visible.length]);

  const onHeight = useMemo(
    () => (id: string, h: number) => {
      setHeights((prev) => (prev[id] === h ? prev : { ...prev, [id]: h }));
    },
    [],
  );

  if (visible.length === 0) return null;

  const frontHeight = heights[visible[0]!.id] ?? 64;
  const offsets: number[] = [];
  let acc = 0;
  for (const item of visible) {
    offsets.push(acc);
    acc += (heights[item.id] ?? 64) + GAP;
  }

  const totalHeight = open
    ? Math.max(frontHeight, acc - GAP + HEAD)
    : frontHeight + Math.max(0, visible.length - 1) * 10;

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
      className={`bk-glass-toaster bk-glass-toaster--${position}`}
      style={{ height: `${totalHeight}px` }}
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
          frontHeight={frontHeight}
          expanded={open}
          side={side}
          gather={gather}
          regionRef={regionRef}
          moved={moved}
          onHeight={onHeight}
        />
      ))}
    </div>
  );
}
