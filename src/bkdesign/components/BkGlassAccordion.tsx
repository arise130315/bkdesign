import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  IOS26_REFINED_TUNE,
  getGlassEngine,
  lightGlass,
  useBkGlassEnabled,
  useGlassTempo,
  type GlassOptics,
  type GlassTempo,
} from '../lib/liquid-glass';
import { BkGlassButton, type BkGlassButtonProps } from './BkGlassButton';

export type BkGlassAccordionVariant = 'pills' | 'tiles';

export interface BkGlassAccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface BkGlassAccordionProps {
  /** 声明式数据项（同时支持复合子组件 BkGlassAccordionList / BkGlassAccordionItem）。 */
  items?: BkGlassAccordionItem[];
  children?: ReactNode;
  /**
   * `pills`：闭合胶囊宽高同步变形展开为卡片，邻项实时避让；
   * `tiles`：叠合瓦片在展开时以弹簧物理分开并动态圆化相邻圆角。
   */
  variant?: BkGlassAccordionVariant;
  /** `tiles` 模式下高度与间距是否带微弹过冲（stiffness 300, damping 20，默认 true）。 */
  bounce?: boolean;
  /** `pills` 模式下使用 `items` 声明式渲染时，是否展示上下步进与右上角关闭控制钮。 */
  showControls?: boolean;
  multiple?: boolean;
  /** 是否允许点击已展开项将其收起（默认 true）。 */
  collapsible?: boolean;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  tempo?: GlassTempo;
  tint?: number;
  blur?: number;
  optics?: GlassOptics;
  className?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
}

export type BkGlassAccordionListProps = HTMLAttributes<HTMLDivElement>;

export interface BkGlassAccordionItemProps extends HTMLAttributes<HTMLDivElement> {
  value: string;
  disabled?: boolean;
}

export type BkGlassAccordionTriggerProps = ButtonHTMLAttributes<HTMLButtonElement>;
export type BkGlassAccordionContentProps = HTMLAttributes<HTMLDivElement>;
export type BkGlassAccordionControlProps = Omit<BkGlassButtonProps, 'disabled'>;

// ── Motion & optical constants (aligned 1:1 with bilalgursen/liquid-glass GlassAccordion) ──

const MORPH = { seconds: 0.45, closeSeconds: 0.45, ease: [0.645, 0.045, 0.355, 1] as const };
const MORPH_QUICK = { seconds: 0.3, closeSeconds: 0.25 };

const STIFFNESS = 300;
const DAMPING = { bounce: 20, flat: 35 };
const TILES_QUICK = { stiffness: 545, bounce: 35, flat: 47 };
const GAP = 10;
const CORNER = 20;

const TINT = 0.6;
const BLUR = 10.25;
const ACCORDION_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#000000',
  borderAlpha: 0,
  borderWidth: 0.5,
  outlineColor: '#000000',
  outlineAlpha: 0.18,
  outlineWidth: 0.85,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  frostMix: 0.89,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0.82,
  rim: 0.55,
  rimWidth: 0.7,
  iosSpec: 0.72,
  iosLightPol: 0.85,
  specWidth: 1.1,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  inner: IOS26_REFINED_TUNE.inner,
  reflection: IOS26_REFINED_TUNE.reflection,
  caustic: 0.12,
  fresnel: 0.3,
  mirror: 0,
  cursorLight: false,
  shadow: 0,
};
const ACCORDION_DARK = {
  tintColor: '#222429',
  tint: 0.58,
  borderColor: '#ffffff',
  borderAlpha: 0,
  outlineColor: '#000000',
  outlineAlpha: 0.54,
  rim: 0.48,
  iosLightPol: 0.14,
};

const SLACK_TILES = { y: 256 };
const ROOM_PILLS = { x: 320, y: 256 };
const TILES_SELECTOR = '[data-glass-accordion-item]';
const PILLS_SELECTOR = '[data-glass-accordion-item],[data-glass-accordion-control]';

type Entry = { value: string; disabled: boolean };

type AccordionCtxValue = {
  variant: BkGlassAccordionVariant;
  quick: boolean;
  tint: number;
  blur: number;
  optics: GlassOptics;
  glassEnabled: boolean;
  openValues: string[];
  toggleItem: (val: string) => void;
};

type ItemCtxValue = {
  value: string;
  isOpen: boolean;
  disabled: boolean;
  triggerId: string;
  panelId: string;
};

type StepsCtxValue = {
  open: boolean;
  next: (offset: -1 | 1) => Entry | undefined;
  step: (offset: -1 | 1) => void;
  close: () => void;
};

const AccordionContext = createContext<AccordionCtxValue | null>(null);
const ItemContext = createContext<ItemCtxValue | null>(null);
const StepsContext = createContext<StepsCtxValue | null>(null);

const px = (value: number) => `${value.toFixed(2)}px`;

function isReducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;
}

/**
 * Steps motion on the shared WebGL2 engine frame BEFORE it draws, so every glass surface is
 * painted at the exact rect its DOM host has on that same frame (falling back to RAF when
 * WebGL2 is unavailable).
 */
function onFrames(advance: (dt: number) => boolean) {
  let running = false;
  let release: (() => void) | null = null;
  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.064, Math.max(0, (now - last) / 1000));
    last = now;
    running = advance(dt);
    frame = running ? requestAnimationFrame(tick) : 0;
  };
  return {
    run() {
      if (running) return;
      running = true;
      const engine = getGlassEngine();
      if (engine) {
        release = engine.drive((dt) => {
          running = advance(dt);
          return running;
        });
      } else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    },
    stop() {
      release?.();
      release = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      running = false;
    },
  };
}

function follow(hosts: HTMLElement[], own: Set<HTMLElement>, placed: WeakMap<HTMLElement, string>) {
  for (const host of hosts) {
    const box = host.getBoundingClientRect();
    const at = `${box.left.toFixed(2)}|${box.top.toFixed(2)}|${box.width.toFixed(2)}|${box.height.toFixed(2)}`;
    if (!own.has(host) && at === placed.get(host)) continue;
    placed.set(host, at);
    host.dispatchEvent(new Event('glass-measure'));
  }
}

// ── Pills bezier morph driver ──

function bezier(x1: number, y1: number, x2: number, y2: number) {
  const at = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  const slope = (a: number, b: number, t: number) => 3 * a * (1 - t) ** 2 + 6 * (b - a) * t * (1 - t) + 3 * (1 - b) * t * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const d = slope(x1, x2, t);
      if (Math.abs(d) < 1e-6) break;
      t = Math.min(1, Math.max(0, t - (at(x1, x2, t) - x) / d));
    }
    return at(y1, y2, t);
  };
}

const EASE = bezier(...MORPH.ease);

type Tween = { from: number; to: number; x: number; t: number; d: number; k: number };
type PillState = { open: boolean; width: Tween; height: Tween; moving: boolean };

const tween = (): Tween => ({ from: 0, to: 0, x: 0, t: 0, d: 0, k: 1 });

function head(side: Tween, from: number, to: number, time: { seconds: number; closeSeconds: number }) {
  const back = side.t < side.d && Math.abs(to - side.from) < 0.5;
  const come = side.d > 0 ? EASE(Math.min(1, side.t / side.d)) : 1;
  side.k = back ? Math.min(1, Math.max(0, come * side.k + (1 - side.k))) : 1;
  side.from = side.x = from;
  side.to = to;
  side.t = 0;
  side.d = (to >= from ? time.seconds : time.closeSeconds) * side.k;
}

function walk(side: Tween, dt: number) {
  side.t += dt;
  if (side.t >= side.d) {
    side.x = side.to;
    return false;
  }
  side.x = side.from + (side.to - side.from) * EASE(side.t / side.d);
  return true;
}

function bindPills(root: HTMLElement, report: (entries: Entry[]) => void, quick: () => boolean) {
  const pills = new WeakMap<HTMLElement, PillState>();
  const placed = new WeakMap<HTMLElement, string>();
  let reported = '';

  const all = (selector: string) =>
    [...root.querySelectorAll<HTMLElement>(selector)].filter((el) => el.closest('[data-glass-accordion]') === root);
  const part = (host: HTMLElement, name: string) =>
    host.querySelector<HTMLElement>(`:scope > [data-glass-accordion-clip] > [data-glass-accordion-${name}]`);

  const write = (host: HTMLElement, pill: PillState) => {
    host.style.width = pill.moving ? px(pill.width.x) : '';
    host.style.height = pill.moving ? px(pill.height.x) : '';
  };

  const frames = onFrames((dt) => {
    const hosts = all(PILLS_SELECTOR);
    const own = new Set<HTMLElement>();
    let moving = false;
    for (const host of hosts) {
      const pill = pills.get(host);
      if (!pill?.moving) continue;
      const wide = walk(pill.width, dt);
      const tall = walk(pill.height, dt);
      pill.moving = wide || tall;
      write(host, pill);
      own.add(host);
      moving ||= pill.moving;
    }
    follow(hosts, own, placed);
    return moving;
  });

  const aim = (still: boolean) => {
    const hosts = all(TILES_SELECTOR);
    const entries = hosts
      .map((host) => ({
        value: host.getAttribute('data-glass-accordion-item') ?? '',
        disabled: host.hasAttribute('data-disabled'),
      }))
      .filter((entry) => entry.value);
    const key = JSON.stringify(entries);
    if (key !== reported) {
      reported = key;
      report(entries);
    }
    const reduced = isReducedMotion();
    const own = new Set<HTMLElement>();
    let opened: HTMLElement | null = null;
    let closed: HTMLElement | null = null;
    let moving = false;

    for (const host of hosts) {
      const open = host.hasAttribute('data-open');
      const pill = pills.get(host);
      if (!pill) {
        pills.set(host, { open, width: tween(), height: tween(), moving: false });
        continue;
      }
      if (open === pill.open) continue;
      pill.open = open;
      if (open) opened = host;
      else closed = host;
      if (open && !still && !reduced) lightGlass(host);

      const heading = part(host, 'heading');
      const card = part(host, 'panel');
      const leaving = open ? heading : card;
      const arriving = open ? card : heading;
      const grows = !!arriving && !still && !reduced && arriving.offsetWidth > 0 && arriving.offsetHeight > 0;
      if (arriving && grows) {
        const was = leaving ?? arriving;
        const from = pill.moving
          ? { width: pill.width.x, height: pill.height.x }
          : { width: was.offsetWidth, height: was.offsetHeight };
        const time = quick() ? MORPH_QUICK : MORPH;
        head(pill.width, from.width, arriving.offsetWidth, time);
        head(pill.height, from.height, arriving.offsetHeight, time);
      }
      pill.moving = grows;
      write(host, pill);
      own.add(host);
      moving ||= pill.moving;
    }

    follow(all(PILLS_SELECTOR), own, placed);
    if (moving) frames.run();

    const active = typeof document !== 'undefined' ? document.activeElement : null;
    if (!(active instanceof HTMLElement) || !root.contains(active)) return;
    const onLabel = !!active.closest('[data-glass-accordion-heading]');
    if (opened && onLabel) {
      part(opened, 'panel')?.focus({ preventScroll: true });
    } else if (closed && !onLabel && !hosts.some((h) => h.hasAttribute('data-open'))) {
      part(closed, 'heading')?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
    }
  };

  aim(true);
  const marked = (node: Node) =>
    node instanceof HTMLElement &&
    (node.matches('[data-glass-accordion-item],[data-glass-accordion-panel]') || !!node.querySelector(TILES_SELECTOR));
  const observer = new MutationObserver((records) => {
    if (
      records.some(
        (record) => record.type === 'attributes' || [...record.addedNodes, ...record.removedNodes].some(marked),
      )
    ) {
      aim(false);
    }
  });
  observer.observe(root, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['data-open', 'data-disabled'],
  });

  return () => {
    observer.disconnect();
    frames.stop();
  };
}

// ── Tiles spring parting driver ──

type TileSpring = { x: number; v: number; to: number };
type TileState = {
  height: TileSpring;
  settled: boolean;
  open: boolean;
  marginTop: TileSpring;
  marginBottom: TileSpring;
  top: TileSpring;
  bottom: TileSpring;
};

const tileSpring = (x: number): TileSpring => ({ x, v: 0, to: x });

function stepTileSpring(s: TileSpring, stiffness: number, damping: number, dt: number) {
  if (s.x === s.to && s.v === 0) return false;
  const slices = Math.max(1, Math.ceil(dt / 0.00025));
  const h = dt / slices;
  for (let i = 0; i < slices; i++) {
    s.v += (-stiffness * (s.x - s.to) - damping * s.v) * h;
    s.x += s.v * h;
  }
  if (Math.abs(s.x - s.to) < 0.05 && Math.abs(s.v) < 0.5) {
    s.x = s.to;
    s.v = 0;
    return false;
  }
  return true;
}

function bindTiles(root: HTMLElement, feel: () => { k: number; c: number }) {
  const tiles = new WeakMap<HTMLElement, TileState>();
  const placed = new WeakMap<HTMLElement, string>();

  const hostsOf = () =>
    ([...root.children] as HTMLElement[]).filter((el) => el.hasAttribute('data-glass-accordion-item'));
  const panelOf = (host: HTMLElement) =>
    ([...host.children] as HTMLElement[]).find((el) => el.hasAttribute('data-glass-accordion-panel'));

  const write = (host: HTMLElement, tile: TileState) => {
    const style = host.style;
    const edges =
      tile.marginTop.x !== tile.marginTop.to ||
      tile.marginBottom.x !== tile.marginBottom.to ||
      tile.top.x !== tile.top.to ||
      tile.bottom.x !== tile.bottom.to;
    if (edges) {
      const top = px(Math.max(0, tile.top.x));
      const bottom = px(Math.max(0, tile.bottom.x));
      style.marginTop = px(tile.marginTop.x);
      style.marginBottom = px(tile.marginBottom.x);
      style.borderTopLeftRadius = style.borderTopRightRadius = top;
      style.borderBottomLeftRadius = style.borderBottomRightRadius = bottom;
    } else {
      style.marginTop =
        style.marginBottom =
        style.borderTopLeftRadius =
        style.borderTopRightRadius =
        style.borderBottomLeftRadius =
        style.borderBottomRightRadius =
          '';
    }
    const panel = panelOf(host);
    if (panel) {
      panel.style.height = tile.settled ? '' : px(Math.max(0, tile.height.x));
      panel.style.marginBottom = tile.settled || tile.height.x >= 0 ? '' : px(tile.height.x);
    }
  };

  const frames = onFrames((dt) => {
    const { k, c } = feel();
    const hosts = hostsOf();
    const own = new Set<HTMLElement>();
    let moving = false;
    for (const host of hosts) {
      const tile = tiles.get(host);
      if (!tile) continue;
      const springs = [tile.height, tile.marginTop, tile.marginBottom, tile.top, tile.bottom];
      const was = springs.map((s) => s.x);
      const height = stepTileSpring(tile.height, k, c, dt);
      const edges = [tile.marginTop, tile.marginBottom, tile.top, tile.bottom]
        .map((s) => stepTileSpring(s, k, c, dt))
        .some(Boolean);
      const settles = !height && tile.height.to > 0 && !tile.settled;
      if (settles) tile.settled = true;
      write(host, tile);
      if (settles || springs.some((s, i) => s.x !== was[i])) own.add(host);
      moving ||= height || edges;
    }
    follow(hosts, own, placed);
    return moving;
  });

  const aim = (still: boolean) => {
    const hosts = hostsOf();
    const open = hosts.map((host) => host.hasAttribute('data-open'));
    const reduced = isReducedMotion();
    const own = new Set<HTMLElement>();
    let moving = false;

    hosts.forEach((host, i) => {
      const isOpen = Boolean(open[i]);
      const above = i > 0 && Boolean(open[i - 1]);
      const below = i < hosts.length - 1 && Boolean(open[i + 1]);
      const rest = {
        marginTop: isOpen ? GAP : i === 0 || above ? 0 : -1,
        marginBottom: isOpen ? GAP : 0,
        top: isOpen || i === 0 || above ? CORNER : 0,
        bottom: isOpen || i === hosts.length - 1 || below ? CORNER : 0,
      };
      const panel = panelOf(host);
      let tile = tiles.get(host);
      if (!tile) {
        tile = {
          height: tileSpring(0),
          settled: isOpen,
          open: isOpen,
          marginTop: tileSpring(rest.marginTop),
          marginBottom: tileSpring(rest.marginBottom),
          top: tileSpring(rest.top),
          bottom: tileSpring(rest.bottom),
        };
        tiles.set(host, tile);
        write(host, tile);
        return;
      }
      if (isOpen && !tile.open && !still && !reduced) lightGlass(host);
      tile.open = isOpen;
      tile.marginTop.to = rest.marginTop;
      tile.marginBottom.to = rest.marginBottom;
      tile.top.to = rest.top;
      tile.bottom.to = rest.bottom;

      const measuredContent = (panel?.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
      if (isOpen) {
        if (!tile.settled) tile.height.to = measuredContent;
      } else {
        if (tile.settled) {
          tile.height.x = panel?.offsetHeight ?? measuredContent;
          tile.height.v = 0;
          tile.settled = false;
        }
        tile.height.to = 0;
      }

      const springs = [tile.height, tile.marginTop, tile.marginBottom, tile.top, tile.bottom];
      const jumps = still || reduced || (isOpen && measuredContent === 0);
      if (jumps) {
        for (const s of springs) {
          s.x = s.to;
          s.v = 0;
        }
        if (isOpen) tile.settled = true;
      }
      const turned = springs.some((s) => s.x !== s.to || s.v !== 0);
      write(host, tile);
      if (turned || jumps) own.add(host);
      moving ||= turned;
    });

    follow(hosts, own, placed);
    if (moving) frames.run();
  };

  aim(true);
  const observer = new MutationObserver((records) => {
    if (
      records.some(
        (record) =>
          record.type === 'attributes' ||
          [...record.addedNodes, ...record.removedNodes].some(
            (node) =>
              node instanceof HTMLElement &&
              (node.hasAttribute('data-glass-accordion-item') || node.hasAttribute('data-glass-accordion-panel')),
          ),
      )
    ) {
      aim(false);
    }
  });
  observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-open'] });

  return () => {
    observer.disconnect();
    frames.stop();
  };
}

// ── Components ──

/**
 * BkGlassAccordion — 液态玻璃手风琴（Part 动词）。
 * 100% 复刻上游 `GlassAccordion` 的帧同步物理循环（`engine.drive` + `glass-measure`）：
 * - `pills`：闭合胶囊宽高在引擎同一帧同步变形为卡片，文字先退场、卡片留足空间后内容上浮入场，支持上下步进切换与 Esc 归还；
 * - `tiles`：叠合瓦片以 `stiffness 300 / damping 20` 弹簧推开 `10px` 间距并同步圆化自身与上下相邻瓦片圆角。
 */
export function BkGlassAccordion({
  items,
  children,
  variant = 'tiles',
  bounce = true,
  showControls = false,
  multiple = false,
  collapsible = true,
  value,
  defaultValue = [],
  onValueChange,
  tempo,
  tint = TINT,
  blur = BLUR,
  optics,
  className,
  onKeyDown,
}: BkGlassAccordionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const glassEnabled = useBkGlassEnabled();
  const quick = useGlassTempo(tempo) === 'quick';
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const openValues = isControlled ? value : internal;
  const openRef = useRef(openValues);
  openRef.current = openValues;

  const setOpenValues = useCallback(
    (next: string[]) => {
      if (!isControlled) setInternal(next);
      onValueChange?.(next);
    },
    [isControlled, onValueChange],
  );

  const toggleItem = useCallback(
    (val: string) => {
      const prev = openRef.current;
      const exists = prev.includes(val);
      if (exists) {
        if (!collapsible && prev.length <= 1) return;
        setOpenValues(prev.filter((x) => x !== val));
      } else {
        setOpenValues(multiple ? [...prev, val] : [val]);
      }
    },
    [collapsible, multiple, setOpenValues],
  );

  const feel = useRef({ k: STIFFNESS, c: DAMPING.bounce });
  feel.current = quick
    ? { k: TILES_QUICK.stiffness, c: bounce ? TILES_QUICK.bounce : TILES_QUICK.flat }
    : { k: STIFFNESS, c: bounce ? DAMPING.bounce : DAMPING.flat };
  const quickNow = useRef(quick);
  quickNow.current = quick;

  const [entries, setEntries] = useState<Entry[]>([]);
  const entriesRef = useRef(entries);
  entriesRef.current = entries;

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    return variant === 'tiles'
      ? bindTiles(el, () => feel.current)
      : bindPills(el, setEntries, () => quickNow.current);
  }, [variant]);

  const mergedOptics = useMemo<GlassOptics>(
    () => ({
      ...ACCORDION_OPTICS,
      ...optics,
      dark: {
        ...ACCORDION_DARK,
        ...(optics?.outlineColor ? { outlineColor: optics.outlineColor } : null),
        ...(optics?.outlineAlpha !== undefined ? { outlineAlpha: optics.outlineAlpha } : null),
        ...optics?.dark,
      },
    }),
    [optics],
  );

  const ctx = useMemo<AccordionCtxValue>(
    () => ({
      variant,
      quick,
      tint,
      blur,
      optics: mergedOptics,
      glassEnabled,
      openValues,
      toggleItem,
    }),
    [variant, quick, tint, blur, mergedOptics, glassEnabled, openValues, toggleItem],
  );

  const nextEntry = useCallback((open: string[], offset: -1 | 1): Entry | undefined => {
    const list = entriesRef.current;
    let i = list.findIndex((entry) => open.includes(entry.value));
    if (i === -1) return undefined;
    do {
      i += offset;
    } while (list[i]?.disabled);
    return list[i];
  }, []);

  const steps = useMemo<StepsCtxValue>(
    () => ({
      open: openValues.length > 0,
      next: (offset) => {
        let i = entries.findIndex((entry) => openValues.includes(entry.value));
        if (i === -1) return undefined;
        do {
          i += offset;
        } while (entries[i]?.disabled);
        return entries[i];
      },
      step: (offset) => {
        const to = nextEntry(openRef.current, offset);
        if (to) setOpenValues([to.value]);
      },
      close: () => {
        if (!collapsible && openRef.current.length <= 1) return;
        setOpenValues([]);
      },
    }),
    [openValues, entries, nextEntry, setOpenValues, collapsible],
  );

  const body =
    children ??
    (items ? (
      variant === 'pills' ? (
        <>
          {showControls ? (
            <div className="bk-glass-accordion__stepper">
              <BkGlassAccordionPrevious aria-label="上一项" />
              <BkGlassAccordionNext aria-label="下一项" />
            </div>
          ) : null}
          <BkGlassAccordionList>
            {items.map((item) => (
              <BkGlassAccordionItem key={item.value} value={item.value} disabled={item.disabled}>
                <BkGlassAccordionTrigger>{item.title}</BkGlassAccordionTrigger>
                <BkGlassAccordionContent>{item.content}</BkGlassAccordionContent>
              </BkGlassAccordionItem>
            ))}
          </BkGlassAccordionList>
          {showControls ? <BkGlassAccordionClose aria-label="收起卡片" className="bk-glass-accordion__close" /> : null}
        </>
      ) : (
        items.map((item) => (
          <BkGlassAccordionItem key={item.value} value={item.value} disabled={item.disabled}>
            <BkGlassAccordionTrigger>{item.title}</BkGlassAccordionTrigger>
            <BkGlassAccordionContent>{item.content}</BkGlassAccordionContent>
          </BkGlassAccordionItem>
        ))
      )
    ) : null);

  if (variant === 'tiles') {
    return (
      <AccordionContext.Provider value={ctx}>
        <div
          ref={rootRef}
          data-glass-accordion=""
          className={['bk-glass-accordion', 'bk-glass-accordion--tiles', className].filter(Boolean).join(' ')}
          onKeyDown={onKeyDown}
        >
          {body}
        </div>
      </AccordionContext.Provider>
    );
  }

  return (
    <AccordionContext.Provider value={ctx}>
      <StepsContext.Provider value={steps}>
        <div
          ref={rootRef}
          data-glass-accordion=""
          className={[
            'bk-glass-accordion',
            'bk-glass-accordion--pills',
            showControls ? 'bk-glass-accordion--with-controls' : '',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (event.key !== 'Escape' || event.defaultPrevented || !openRef.current.length) return;
            if (!collapsible && openRef.current.length <= 1) return;
            setOpenValues([]);
            event.preventDefault();
          }}
        >
          {body}
        </div>
      </StepsContext.Provider>
    </AccordionContext.Provider>
  );
}

export function BkGlassAccordionList({ children, className, ...rest }: BkGlassAccordionListProps) {
  return (
    <div
      role="list"
      className={['bk-glass-accordion__list', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

export function BkGlassAccordionItem({
  value,
  disabled = false,
  children,
  className,
  style,
  ...rest
}: BkGlassAccordionItemProps) {
  const ctx = useContext(AccordionContext);
  const variant = ctx?.variant ?? 'tiles';
  const isOpen = ctx ? ctx.openValues.includes(value) : false;
  const glassEnabled = ctx?.glassEnabled ?? true;
  const safeId = value.replace(/[^a-zA-Z0-9_-]/g, '-');
  const itemCtx = useMemo<ItemCtxValue>(
    () => ({
      value,
      isOpen,
      disabled,
      triggerId: `bk-acc-trigger-${safeId}`,
      panelId: `bk-acc-panel-${safeId}`,
    }),
    [value, isOpen, disabled, safeId],
  );

  const lookStyle = {
    '--glass-accordion-tint': `${Math.min(1, Math.max(0, ctx?.tint ?? TINT)) * 100}%`,
    '--glass-accordion-blur': `${Math.max(0, ctx?.blur ?? BLUR)}px`,
    ...style,
  } as CSSProperties;

  if (variant === 'tiles') {
    return (
      <ItemContext.Provider value={itemCtx}>
        <div
          data-glass-host={glassEnabled ? '' : undefined}
          data-bk-glass-native={glassEnabled ? '' : undefined}
          data-glass-accordion-item={value}
          data-open={isOpen ? 'true' : undefined}
          data-closed={!isOpen ? '' : undefined}
          data-disabled={disabled ? '' : undefined}
          className={['bk-glass-accordion__item', 'bk-glass-accordion__tile', className].filter(Boolean).join(' ')}
          style={lookStyle}
          {...rest}
        >
          {glassEnabled ? (
            <BkGlassLayer
              material="clear"
              tint={ctx?.tint ?? TINT}
              blur={ctx?.blur ?? BLUR}
              optics={ctx?.optics ?? ACCORDION_OPTICS}
              slack={SLACK_TILES}
              except={TILES_SELECTOR}
              swell={false}
              pull={false}
            />
          ) : null}
          <span aria-hidden className="bk-glass-accordion__shadow" />
          {children}
        </div>
      </ItemContext.Provider>
    );
  }

  return (
    <ItemContext.Provider value={itemCtx}>
      <div
        role="listitem"
        data-glass-host={glassEnabled ? '' : undefined}
        data-bk-glass-native={glassEnabled ? '' : undefined}
        data-glass-accordion-item={value}
        data-open={isOpen ? 'true' : undefined}
        data-closed={!isOpen ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        className={['bk-glass-accordion__item', 'bk-glass-accordion__pill', className].filter(Boolean).join(' ')}
        style={lookStyle}
        {...rest}
      >
        {glassEnabled ? (
          <BkGlassLayer
            material="clear"
            tint={ctx?.tint ?? TINT}
            blur={ctx?.blur ?? BLUR}
            optics={ctx?.optics ?? ACCORDION_OPTICS}
            slack={ROOM_PILLS}
            except={PILLS_SELECTOR}
            swell={false}
            pull={false}
          />
        ) : null}
        <span aria-hidden className="bk-glass-accordion__shadow" />
        <div data-glass-accordion-clip="" className="bk-glass-accordion__clip">
          {children}
        </div>
      </div>
    </ItemContext.Provider>
  );
}

export function BkGlassAccordionTrigger({
  children,
  className,
  onClick,
  ...rest
}: BkGlassAccordionTriggerProps) {
  const ctx = useContext(AccordionContext);
  const item = useContext(ItemContext);
  const variant = ctx?.variant ?? 'tiles';
  const isOpen = item?.isOpen ?? false;
  const disabled = item?.disabled || Boolean(rest.disabled);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || disabled || !item) return;
    ctx?.toggleItem(item.value);
  };

  if (variant === 'tiles') {
    return (
      <h3 className="bk-glass-accordion__tile-heading">
        <button
          type="button"
          id={item?.triggerId}
          aria-expanded={isOpen}
          aria-controls={item?.panelId}
          disabled={disabled}
          data-disabled={disabled ? '' : undefined}
          className={['bk-glass-accordion__trigger', 'bk-glass-accordion__tile-trigger', className]
            .filter(Boolean)
            .join(' ')}
          onClick={handleClick}
          {...rest}
        >
          <span>{children}</span>
          <span aria-hidden className="bk-glass-accordion__chevron">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </button>
      </h3>
    );
  }

  return (
    <h3 data-glass-accordion-heading="" className="bk-glass-accordion__heading">
      <button
        type="button"
        id={item?.triggerId}
        tabIndex={isOpen ? -1 : 0}
        aria-expanded={isOpen}
        aria-controls={item?.panelId}
        disabled={disabled}
        data-disabled={disabled ? '' : undefined}
        className={[
          'bk-glass-accordion__trigger',
          'bk-glass-accordion__pill-trigger',
          ctx?.quick ? 'bk-glass-accordion__pill-trigger--quick' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={handleClick}
        {...rest}
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="bk-glass-accordion__plus"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M8 12h8M12 8v8" />
        </svg>
        <span>{children}</span>
      </button>
    </h3>
  );
}

export function BkGlassAccordionContent({ children, className, ...rest }: BkGlassAccordionContentProps) {
  const ctx = useContext(AccordionContext);
  const item = useContext(ItemContext);
  const variant = ctx?.variant ?? 'tiles';
  const isOpen = item?.isOpen ?? false;

  if (variant === 'tiles') {
    return (
      <div
        role="region"
        id={item?.panelId}
        aria-labelledby={item?.triggerId}
        aria-hidden={!isOpen}
        data-glass-accordion-panel=""
        data-open={isOpen ? 'true' : undefined}
        data-closed={!isOpen ? '' : undefined}
        className={[
          'bk-glass-accordion__tile-panel',
          ctx?.quick ? 'bk-glass-accordion__tile-panel--quick' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        <div className={['bk-glass-accordion__tile-answer', className].filter(Boolean).join(' ')}>{children}</div>
      </div>
    );
  }

  return (
    <div
      role="region"
      id={item?.panelId}
      aria-labelledby={item?.triggerId}
      aria-hidden={!isOpen}
      tabIndex={-1}
      data-glass-accordion-panel=""
      data-open={isOpen ? 'true' : undefined}
      data-closed={!isOpen ? '' : undefined}
      className={[
        'bk-glass-accordion__pill-panel',
        ctx?.quick ? 'bk-glass-accordion__pill-panel--quick' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <div
        className={[
          'bk-glass-accordion__pill-content',
          ctx?.quick ? 'bk-glass-accordion__pill-content--quick' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
    </div>
  );
}

function AccordionControl({
  children,
  className,
  shown,
  inactive,
  onClick,
  ...rest
}: BkGlassAccordionControlProps & { shown: boolean; inactive?: boolean }) {
  return (
    <span
      data-shown={shown ? '' : undefined}
      className={['bk-glass-accordion__control-wrap', className].filter(Boolean).join(' ')}
    >
      <BkGlassButton
        data-glass-accordion-control=""
        tabIndex={shown ? 0 : -1}
        aria-disabled={inactive || !shown || undefined}
        pull={false}
        size="sm"
        className={`bk-glass-accordion__control-btn${inactive ? ' is-inactive' : ''}`}
        onClick={(e) => {
          if (!shown || inactive) {
            e.preventDefault();
            return;
          }
          onClick?.(e);
        }}
        {...rest}
      >
        {children}
      </BkGlassButton>
    </span>
  );
}

const controlIcon = (d: string) => (
  <svg
    aria-hidden
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.4}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export function BkGlassAccordionPrevious({ children, onClick, ...rest }: BkGlassAccordionControlProps) {
  const steps = useContext(StepsContext);
  const to = steps?.next(-1);
  return (
    <AccordionControl
      aria-label="上一项"
      shown={Boolean(steps?.open)}
      inactive={!to}
      onClick={(e) => {
        steps?.step(-1);
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? controlIcon('m18 15-6-6-6 6')}
    </AccordionControl>
  );
}

export function BkGlassAccordionNext({ children, onClick, ...rest }: BkGlassAccordionControlProps) {
  const steps = useContext(StepsContext);
  const to = steps?.next(1);
  return (
    <AccordionControl
      aria-label="下一项"
      shown={Boolean(steps?.open)}
      inactive={!to}
      onClick={(e) => {
        steps?.step(1);
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? controlIcon('m6 9 6 6 6-6')}
    </AccordionControl>
  );
}

export function BkGlassAccordionClose({ children, onClick, ...rest }: BkGlassAccordionControlProps) {
  const steps = useContext(StepsContext);
  return (
    <AccordionControl
      aria-label="关闭"
      shown={Boolean(steps?.open)}
      onClick={(e) => {
        e.currentTarget.focus({ preventScroll: true });
        steps?.close();
        onClick?.(e);
      }}
      {...rest}
    >
      {children ?? controlIcon('M18 6 6 18M6 6l12 12')}
    </AccordionControl>
  );
}
