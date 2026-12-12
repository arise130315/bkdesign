import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import {
  DATE_REEL,
  REEL_NODES,
  ReelsEngine,
  applySegmentChange,
  buildReelSpecs,
  createDateReelController,
  formatIsoValue,
  indexOfValue,
  isIsoOutOfRange,
  nowIsoValue,
  parseIsoValue,
  reelDragPx,
  reelMod,
  reelRowHeight,
  resolveReelLayout,
  segmentValueOf,
  snapMinute,
  valueAtIndex,
  type BkDateReelMinuteStep,
  type BkDateReelMode,
  type BkDateReelSize,
  type DateReelController,
  type ReelSpec,
  type ReelState,
} from '../lib/liquid-glass/date-reel-model';

export { DATE_REEL, createDateReelController };
export type {
  BkDateReelMinuteStep,
  BkDateReelMode,
  BkDateReelSize,
  DateReelController,
};

export interface BkGlassDateReelProps {
  /** Which wheels: date + time ('datetime'), date only ('date'), or time only ('time'). */
  mode?: BkDateReelMode;
  /** Controlled ISO string: `"2026-12-10T09:00"`, `"2026-12-10"`, or `"09:00"`. */
  value?: string | null;
  /** Initial ISO string when uncontrolled; defaults to now snapped to `minuteStep`. */
  defaultValue?: string | null;
  /** Runs once a wheel settles on a new entry, or immediately on keyboard / controller changes. */
  onValueChange?: (value: string | null) => void;
  /** Earliest valid ISO value (also bounds the start of the year wheel). */
  min?: string;
  /** Latest valid ISO value (also bounds the end of the year wheel). */
  max?: string;
  /** Force 12-hour or 24-hour clock; defaults to the active locale's convention. */
  hourCycle?: 12 | 24;
  /** BCP-47 locale for wheel order, month labels, and AM/PM; defaults to document language. */
  locale?: string;
  /** Minute wheel interval: 1 (default), 5, 10, 15, or 30. */
  minuteStep?: BkDateReelMinuteStep;
  /** Visual density: `'md'` (36px row, default) or `'sm'` (30px compact popover row). */
  size?: BkDateReelSize;
  /** Play staggered wheel entrance when first scrolled into view (default `true`). */
  intro?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  /** Form field name for submitting the ISO value via a hidden input. */
  name?: string;
  form?: string;
  /** External controller (`createDateReelController()`) for programmatic staggered rolls. */
  controller?: DateReelController;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  className?: string;
}

const onPageLang = (change: () => void) => {
  if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }
  const watch = new MutationObserver(change);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  return () => watch.disconnect();
};

const fadeTransition = (order: number) =>
  `opacity ${DATE_REEL.reveal.duration}s ${DATE_REEL.reveal.ease} ${order * DATE_REEL.stagger}s`;

/**
 * BkGlassDateReel — 3D 圆柱滚筒日期时间选择器(Spin 动词)。
 *
 * 复刻 Arc UI / liquid-glass 3D 滚筒物理:20°/行弧面透视与 cos^1.5 渐隐、
 * 甩动惯性减速自动吸附整格、月/日/时/分首尾循环、年份与上下午橡皮筋越界回弹、
 * 中央扁平高亮带 + 锐利文字层、交错入场与外部控制器联动,以及完整键盘/数字输入无障碍支持。
 */
export function BkGlassDateReel({
  mode = 'datetime',
  value,
  defaultValue,
  onValueChange,
  min,
  max,
  hourCycle,
  locale,
  minuteStep = 1,
  size = 'md',
  intro = true,
  disabled = false,
  readOnly = false,
  required = false,
  name,
  form,
  controller,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  className,
}: BkGlassDateReelProps) {
  const rowH = reelRowHeight(size);
  const dragPx = reelDragPx(size);
  const height = 2 * DATE_REEL.radius * rowH;

  const pageLang = useSyncExternalStore(
    onPageLang,
    () => locale ?? (document.documentElement.lang || navigator.language || 'zh-CN'),
    () => locale ?? 'zh-CN',
  );

  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<string>(() => {
    const seed = defaultValue ?? nowIsoValue(mode, minuteStep);
    return seed;
  });

  const isoValue = isControlled ? (value ?? '') : internal;
  const fallbackParts = useMemo(() => parseIsoValue(null, mode), [mode]);
  const parts = useMemo(() => {
    const parsed = parseIsoValue(isoValue, mode, fallbackParts);
    if (mode !== 'date' && minuteStep > 1 && parsed.minute % minuteStep !== 0) {
      return { ...parsed, minute: snapMinute(parsed.minute, minuteStep) };
    }
    return parsed;
  }, [isoValue, mode, fallbackParts, minuteStep]);

  const effectiveIso = useMemo(() => formatIsoValue(parts, mode), [parts, mode]);
  const invalid = useMemo(() => isIsoOutOfRange(effectiveIso, min, max), [effectiveIso, min, max]);

  const { order, twelveHour } = useMemo(
    () => resolveReelLayout(mode, pageLang, hourCycle),
    [mode, pageLang, hourCycle],
  );

  const thisYear = new Date().getFullYear();
  const minYear = min ? Number(min.slice(0, 4)) || thisYear - 100 : thisYear - 100;
  const maxYear = max ? Number(max.slice(0, 4)) || thisYear + 20 : thisYear + 20;
  const years: [number, number] = [Math.min(minYear, maxYear), Math.max(minYear, maxYear)];

  const specs = useMemo(
    () => buildReelSpecs(order, twelveHour, pageLang, parts, minuteStep, years),
    // Rebuild specs when calendar month/year changes daysInMonth or locale/bounds change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [order, twelveHour, pageLang, parts.year, parts.month, minuteStep, years[0], years[1]],
  );

  const reels = useMemo(() => new ReelsEngine(), []);
  reels.rowHeight = rowH;

  const partsRef = useRef(parts);
  partsRef.current = parts;
  const onValueChangeRef = useRef(onValueChange);
  onValueChangeRef.current = onValueChange;

  const commitIso = useCallback(
    (nextIso: string | null) => {
      if (!isControlled && nextIso !== null) setInternal(nextIso);
      controller?._sync(nextIso);
      onValueChangeRef.current?.(nextIso);
    },
    [isControlled, controller],
  );

  reels.commit = (type, nextVal) => {
    const nextParts = applySegmentChange(partsRef.current, type, nextVal, twelveHour);
    commitIso(formatIsoValue(nextParts, mode));
  };

  // Sync external controller -> state & notify
  useEffect(() => {
    if (!controller) return;
    controller._sync(effectiveIso);
    return controller.subscribe((next) => {
      if (!next) {
        if (!isControlled) setInternal(nowIsoValue(mode, minuteStep));
        onValueChangeRef.current?.(next);
        return;
      }
      const parsed = parseIsoValue(next, mode, partsRef.current);
      if (mode !== 'date' && minuteStep > 1) {
        parsed.minute = snapMinute(parsed.minute, minuteStep);
      }
      const formatted = formatIsoValue(parsed, mode);
      if (!isControlled) setInternal(formatted);
      controller._sync(formatted);
      onValueChangeRef.current?.(formatted);
    });
  }, [controller, isControlled, mode, minuteStep]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    controller?._sync(effectiveIso);
  }, [controller, effectiveIso]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return () => reels.stop();
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => {
      reels.reduced = media.matches;
    };
    read();
    media.addEventListener('change', read);
    return () => {
      media.removeEventListener('change', read);
      reels.stop();
    };
  }, [reels]);

  const rootRef = useRef<HTMLDivElement>(null);
  const [introState, setIntro] = useState<'wait' | 'play' | 'done'>(() =>
    intro && typeof IntersectionObserver !== 'undefined' ? 'wait' : 'done',
  );

  useEffect(() => {
    if (introState !== 'wait' || !rootRef.current) return;
    const el = rootRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        let idx = 0;
        for (const reel of reels.reels.values()) {
          const { spec } = reel;
          const to = reel.target;
          let from = to - DATE_REEL.intro - idx;
          if (!spec.cyclic && from < 0) {
            from =
              to + DATE_REEL.intro + idx < spec.count
                ? to + DATE_REEL.intro + idx
                : to === 0
                  ? Math.min(spec.count - 1, 1)
                  : 0;
          }
          reel.pos = from;
          reel.motion = 'glide';
          // Slightly brisker damping on intro glide so the 5th/6th staggered wheels settle cleanly in ~1s.
          reel.rate = DATE_REEL.friction * 1.6;
          reel.wait = idx * DATE_REEL.stagger + DATE_REEL.reveal.turn;
          reel.commit = false;
          reels.draw(reel);
          idx++;
        }
        setIntro('play');
        reels.wake();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [introState, reels]);

  // Animate any external value changes (controller, controlled prop, keyboard, day clamp) smoothly
  useLayoutEffect(() => {
    const pace = performance.now() - reels.keyAt < 250 ? DATE_REEL.spring : DATE_REEL.set;
    let staggerOrder = 0;
    for (const spec of specs) {
      const reel = reels.reels.get(spec.type);
      if (!reel) continue;
      const segVal = segmentValueOf(parts, spec.type, twelveHour);
      const rawIdx = indexOfValue(spec, segVal);
      const want = spec.cyclic ? rawIdx : Math.max(0, Math.min(spec.count - 1, rawIdx));
      const current = spec.cyclic ? reelMod(reel.target, spec.count) : reel.target;
      reel.value = segVal;
      if (want === current || reel.motion === 'drag') continue;
      let to = want;
      if (spec.cyclic) {
        const n = spec.count;
        let d = reelMod(want - current, n);
        if (d > n / 2) d -= n;
        to = reel.target + d;
      }
      reels.settle(reel, to, { wait: staggerOrder * DATE_REEL.stagger, pace });
      staggerOrder++;
    }
  });

  const handleSegmentDirect = useCallback(
    (type: ReelSpec['type'], nextVal: number) => {
      reels.keyAt = performance.now();
      const nextParts = applySegmentChange(partsRef.current, type, nextVal, twelveHour);
      commitIso(formatIsoValue(nextParts, mode));
    },
    [reels, twelveHour, mode, commitIso],
  );

  const defaultAriaLabel = pageLang.toLowerCase().startsWith('zh')
    ? mode === 'time'
      ? '选择时间'
      : mode === 'date'
        ? '选择日期'
        : '选择日期与时间'
    : mode === 'time'
      ? 'Select time'
      : mode === 'date'
        ? 'Select date'
        : 'Select date and time';

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? defaultAriaLabel)}
      aria-labelledby={ariaLabelledBy}
      aria-invalid={invalid || undefined}
      aria-disabled={disabled || undefined}
      data-slot="date-reel"
      data-reel-size={size}
      data-reel-intro={introState === 'wait' ? '' : undefined}
      data-invalid={invalid ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      className={['bk-glass-reel', size === 'sm' ? 'bk-glass-reel--sm' : '', className].filter(Boolean).join(' ')}
    >
      {name ? <input type="hidden" name={name} form={form} required={required} value={effectiveIso} /> : null}
      <div
        aria-hidden
        className="bk-glass-reel__band"
        style={{ top: height / 2 - rowH / 2, height: rowH }}
      />
      {specs.map((spec, i) => (
        <ReelColumn
          key={spec.type}
          spec={spec}
          value={segmentValueOf(parts, spec.type, twelveHour)}
          order={i}
          reels={reels}
          rowH={rowH}
          dragPx={dragPx}
          height={height}
          disabled={disabled}
          readOnly={readOnly}
          playing={introState === 'play'}
          onStepValue={(v) => handleSegmentDirect(spec.type, v)}
        />
      ))}
    </div>
  );
}

interface ReelColumnProps {
  spec: ReelSpec;
  value: number;
  order: number;
  reels: ReelsEngine;
  rowH: number;
  dragPx: number;
  height: number;
  disabled: boolean;
  readOnly: boolean;
  playing: boolean;
  onStepValue: (value: number) => void;
}

function ReelColumn({
  spec,
  value,
  order,
  reels,
  rowH,
  dragPx,
  height,
  disabled,
  readOnly,
  playing,
  onStepValue,
}: ReelColumnProps) {
  const colRef = useRef<HTMLDivElement>(null);
  const drumRef = useRef<HTMLSpanElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);
  const typedRef = useRef<{ buf: string; at: number }>({ buf: '', at: 0 });

  useLayoutEffect(() => {
    let reel: ReelState | undefined = reels.reels.get(spec.type);
    const raw = indexOfValue(spec, value);
    const at = spec.cyclic ? raw : Math.max(0, Math.min(spec.count - 1, raw));
    if (!reel) {
      reel = {
        spec,
        pos: at,
        target: at,
        value,
        motion: 'rest',
        spring: { x: at, v: 0 },
        pace: DATE_REEL.spring,
        rate: DATE_REEL.friction,
        wait: 0,
        commit: false,
        wheelTarget: at,
        wheelIdle: 0,
        drag: null,
        drum: [],
        lens: [],
        shown: [],
      };
      reels.reels.set(spec.type, reel);
    } else if (reel.spec !== spec) {
      const resting = reel.motion === 'rest';
      reel.spec = spec;
      if (resting) reel.pos = reel.target = reel.spring.x = at;
    }
    reel.drum = Array.from(drumRef.current?.children ?? []) as HTMLElement[];
    reel.lens = Array.from(lensRef.current?.children ?? []) as HTMLElement[];
    reel.shown = [];
    reels.draw(reel);
  }, [reels, spec, rowH]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => void reels.reels.delete(spec.type), [reels, spec.type]);

  useEffect(() => {
    const node = colRef.current;
    if (!node) return;
    const onWheel = (e: WheelEvent) => {
      const reel = reels.reels.get(spec.type);
      if (!reel || disabled || readOnly) return;
      e.preventDefault();
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * node.clientHeight : e.deltaY;
      if (reel.motion !== 'wheel') {
        reel.wheelTarget = reel.motion === 'rest' ? reel.target : reel.pos;
        reel.spring.x = reel.pos;
      }
      reel.motion = 'wheel';
      reel.commit = true;
      reel.wait = 0;
      reel.wheelIdle = 0;
      reel.wheelTarget += dy / DATE_REEL.wheel;
      if (!spec.cyclic) reel.wheelTarget = Math.max(0, Math.min(spec.count - 1, reel.wheelTarget));
      reels.wake();
    };
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => node.removeEventListener('wheel', onWheel);
  }, [reels, spec, disabled, readOnly]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(spec.type);
    if (!reel || disabled || e.button !== 0) return;
    e.preventDefault();
    const hit = hitRef.current;
    if (hit) {
      hit.dataset.pressed = '';
      hit.focus({ preventScroll: true });
    }
    if (readOnly) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic event in tests
    }
    reel.motion = 'drag';
    reel.wait = 0;
    reel.drag = {
      y0: e.clientY,
      pos0: reel.pos,
      samples: [{ t: performance.now(), y: e.clientY }],
      moved: 0,
      pointer: e.pointerId,
    };
    e.currentTarget.closest('[data-slot="date-reel"]')?.setAttribute('data-dragging', '');
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(spec.type);
    const drag = reel?.drag;
    if (!reel || !drag || drag.pointer !== e.pointerId) return;
    drag.moved = Math.max(drag.moved, Math.abs(e.clientY - drag.y0));
    drag.samples.push({ t: performance.now(), y: e.clientY });
    if (drag.samples.length > 8) drag.samples.shift();
    const raw = drag.pos0 - (e.clientY - drag.y0) / dragPx;
    reel.pos = reels.dragOffset(reel, raw);
    reels.draw(reel);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const reel = reels.reels.get(spec.type);
    const drag = reel?.drag;
    if (!reel || !drag || drag.pointer !== e.pointerId) return;
    reel.drag = null;
    e.currentTarget.closest('[data-slot="date-reel"]')?.removeAttribute('data-dragging');

    // Tap off-center to spin that entry smoothly into the band
    if (drag.moved < 4 && e.type === 'pointerup') {
      const box = e.currentTarget.getBoundingClientRect();
      const R = DATE_REEL.radius * rowH;
      const y = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / R));
      const rows = Math.asin(y) / DATE_REEL.angle;
      reels.settle(reel, reels.land(reel, reel.pos + rows), { commit: true });
      return;
    }

    // Flick velocity over the last 60ms -> exponential friction glide landing exactly on an entry
    const now = performance.now();
    const recent = drag.samples.filter((s) => now - s.t < 60);
    const first = recent[0];
    const end = recent[recent.length - 1];
    const span = first && end ? (end.t - first.t) / 1000 : 0;
    const v = first && end && span > 0.004 ? -((end.y - first.y) / dragPx) / span : 0;
    reel.spring.v = v;
    const past = !spec.cyclic && (reel.pos < 0 || reel.pos > spec.count - 1);
    if (!past && Math.abs(v) > 0.5) {
      const target = reels.land(reel, reel.pos + v / DATE_REEL.friction);
      const rate = v / (target - reel.pos);
      if (rate > 1 && rate < 8) {
        reel.target = target;
        reel.rate = rate;
        reel.motion = 'glide';
        reel.commit = true;
        reel.wait = 0;
        reels.wake();
        return;
      }
      reels.settle(reel, target, { commit: true });
      reel.spring.v = v;
      return;
    }
    reels.settle(reel, reels.land(reel, reel.pos), { commit: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Shift' && hitRef.current) delete hitRef.current.dataset.pressed;
    if (disabled || readOnly) return;

    const at = indexOfValue(spec, value);
    let nextIdx: number | null = null;
    if (e.key === 'ArrowUp') nextIdx = at + 1;
    else if (e.key === 'ArrowDown') nextIdx = at - 1;
    else if (e.key === 'PageUp') nextIdx = at + (spec.type === 'year' ? 5 : 3);
    else if (e.key === 'PageDown') nextIdx = at - (spec.type === 'year' ? 5 : 3);
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = spec.count - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      onStepValue(valueAtIndex(spec, nextIdx));
      return;
    }

    // AM/PM quick toggle by typing 'a' / 'p'
    if (spec.type === 'dayPeriod') {
      const lower = e.key.toLowerCase();
      if (lower === 'a' || lower === 'p') {
        e.preventDefault();
        onStepValue(lower === 'a' ? 0 : 1);
      }
      return;
    }

    // Numeric typing buffer (e.g. typing "15" on day/minute or "2027" on year)
    if (/^\d$/.test(e.key)) {
      e.preventDefault();
      const now = performance.now();
      const maxDigits = spec.type === 'year' ? 4 : 2;
      const fresh = now - typedRef.current.at > 750 || typedRef.current.buf.length >= maxDigits;
      const buf = (fresh ? '' : typedRef.current.buf) + e.key;
      typedRef.current = { buf, at: now };
      const num = Number(buf);
      const maxVal = spec.min + (spec.count - 1) * spec.step;
      if (spec.type === 'year') {
        if (buf.length === 4) {
          onStepValue(Math.max(spec.min, Math.min(maxVal, num)));
        }
      } else if (num >= spec.min && num <= maxVal) {
        const snapped = valueAtIndex(spec, indexOfValue(spec, num));
        onStepValue(snapped);
      }
    }
  };

  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    delete e.currentTarget.dataset.pressed;
    typedRef.current = { buf: '', at: 0 };
  };

  const labels = useMemo(() => {
    if (spec.type === 'year') {
      return [spec.label(spec.min), spec.label(spec.min + (spec.count - 1) * spec.step)];
    }
    return Array.from({ length: Math.min(spec.count, 60) }, (_, i) => spec.label(spec.min + i * spec.step));
  }, [spec]);
  const itemStyle: CSSProperties = {
    height: rowH,
    marginTop: -rowH / 2,
    lineHeight: `${rowH}px`,
    opacity: 0,
  };
  const maxVal = spec.min + (spec.count - 1) * spec.step;

  return (
    <div
      ref={colRef}
      data-reel={spec.type}
      className="bk-glass-reel__col"
      style={{ height, '--reel-i': order } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* Hidden sizer ensures column width fits its widest entry without jitter */}
      <span
        aria-hidden
        className="bk-glass-reel__sizer"
        style={{ height: rowH, lineHeight: `${rowH}px`, marginTop: height / 2 - rowH / 2 }}
      >
        {labels.map((l, i) => (
          <span key={i} className="bk-glass-reel__sizer-item">
            {l}
          </span>
        ))}
      </span>

      {/* Muted 3D drum behind the selection band */}
      <span
        ref={drumRef}
        aria-hidden
        data-reel-drum=""
        className="bk-glass-reel__drum"
        style={{ transition: fadeTransition(playing ? order : 0) }}
      >
        {Array.from({ length: REEL_NODES }, (_, i) => (
          <span key={i} data-reel-item="" className="bk-glass-reel__item" style={itemStyle} />
        ))}
      </span>

      {/* Crisp foreground window clipped to the central selection band */}
      <span
        ref={lensRef}
        aria-hidden
        data-reel-drum=""
        data-reel-window=""
        className="bk-glass-reel__window"
        style={{ top: height / 2 - rowH / 2, height: rowH, transition: fadeTransition(playing ? order : 0) }}
      >
        {Array.from({ length: REEL_NODES }, (_, i) => (
          <span
            key={i}
            data-reel-item=""
            className="bk-glass-reel__item"
            style={{ ...itemStyle, top: rowH / 2 }}
          />
        ))}
      </span>

      {/* Accessible spinbutton overlay for Tab focus, arrow keys, and numeric typing */}
      <div
        ref={hitRef}
        role="spinbutton"
        tabIndex={disabled ? -1 : 0}
        aria-label={spec.ariaLabel}
        aria-valuenow={value}
        aria-valuemin={spec.min}
        aria-valuemax={maxVal}
        aria-valuetext={spec.label(value)}
        aria-disabled={disabled || undefined}
        aria-readonly={readOnly || undefined}
        className="bk-glass-reel__hit"
        onKeyDown={onKeyDown}
        onBlur={onBlur}
      />
    </div>
  );
}

export default BkGlassDateReel;
