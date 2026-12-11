import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  BkGlassSwap,
  INPUT_BLUR,
  INPUT_OPTICS,
  INPUT_TINT,
  pullPage,
  sweepFrom,
  sweepPage,
  type SweepFrom,
} from '../lib/liquid-glass';

export type BkGlassSlideState = 'idle' | 'pending' | 'success' | 'error';

export interface BkGlassSlideToConfirmProps {
  label?: ReactNode;
  pendingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  onConfirm: () => unknown;
  onConfirmError?: (error: unknown) => void;
  /** 完成后自动重置延迟(ms,0=保持完成态)。 */
  resetAfter?: number;
  resetKey?: unknown;
  /** 开启页面随拖拽倾斜与确认后色浪转场。 */
  sweep?: boolean | { change?: () => unknown; from?: SweepFrom; colors?: readonly string[] | null };
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

const CONFIRM_THRESHOLD = 0.86;
const THUMB_SIZE = 44;
const PAD = 4;

/**
 * BkGlassSlideToConfirm — 滑动确认液态玻璃条(Drag 动词)。
 * 拖拽液态玻璃滑块至轨道末端确认高风险操作;支持 `pullPage` 页面随拖拽倾斜、
 * 确认后 `sweepPage` 转场,并完整支持键盘 Enter / ArrowRight 触发确认。
 */
export function BkGlassSlideToConfirm({
  label = '滑动确认',
  pendingLabel = '处理中…',
  successLabel = '已确认',
  errorLabel = '操作失败，请重试',
  onConfirm,
  onConfirmError,
  resetAfter = 0,
  resetKey,
  sweep,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: BkGlassSlideToConfirmProps) {
  const [state, setState] = useState<BkGlassSlideState>('idle');
  const [progress, setProgress] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: number; startX: number; travel: number } | null>(null);
  const runId = useRef(0);
  const prevReset = useRef(resetKey);

  useEffect(() => {
    if (Object.is(prevReset.current, resetKey)) return;
    prevReset.current = resetKey;
    runId.current += 1;
    setState('idle');
    setProgress(0);
  }, [resetKey]);

  useEffect(() => {
    if (state !== 'success' || resetAfter <= 0) return;
    const id = window.setTimeout(() => {
      setState('idle');
      setProgress(0);
    }, resetAfter);
    return () => window.clearTimeout(id);
  }, [state, resetAfter]);

  useEffect(() => {
    const el = trackRef.current;
    if (!sweep || !el) return;
    const from = typeof sweep === 'object' ? sweep.from : undefined;
    return pullPage(el, from);
  }, [sweep]);

  const triggerConfirm = async () => {
    if (disabled || state === 'pending' || state === 'success') return;
    const current = ++runId.current;
    setProgress(1);
    setState('pending');
    try {
      if (sweep && trackRef.current) {
        const cfg = typeof sweep === 'object' ? sweep : {};
        const ran = sweepPage({
          ...sweepFrom(trackRef.current, cfg.from),
          colors: cfg.colors,
          work: Promise.resolve(onConfirm()),
          change: async () => {
            await cfg.change?.();
            if (runId.current === current) setState('success');
          },
        });
        if (ran) return;
      }
      await onConfirm();
      if (typeof sweep === 'object' && sweep.change) await sweep.change();
      if (runId.current === current) setState('success');
    } catch (error) {
      if (runId.current !== current) return;
      setState('error');
      setProgress(0);
      onConfirmError?.(error);
    }
  };

  const getTravel = () => {
    const w = trackRef.current?.clientWidth ?? 280;
    return Math.max(1, w - THUMB_SIZE - PAD * 2);
  };

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled || state === 'pending' || state === 'success' || e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Synthetic event in test
    }
    dragRef.current = { id: e.pointerId, startX: e.clientX, travel: getTravel() };
    if (state === 'error') setState('idle');
  };

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    const next = Math.max(0, Math.min(1, (e.clientX - d.startX) / d.travel));
    setProgress(next);
  };

  const onPointerUp = (e: PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d || e.pointerId !== d.id) return;
    dragRef.current = null;
    const finalProgress = Math.max(0, Math.min(1, (e.clientX - d.startX) / d.travel));
    if (e.type !== 'pointercancel' && finalProgress >= CONFIRM_THRESHOLD) {
      void triggerConfirm();
    } else {
      setProgress(0);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || state === 'pending' || state === 'success') return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'End') {
      e.preventDefault();
      void triggerConfirm();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = Math.min(1, progress + 0.25);
      if (next >= CONFIRM_THRESHOLD) void triggerConfirm();
      else setProgress(next);
    } else if (e.key === 'ArrowLeft' || e.key === 'Home') {
      e.preventDefault();
      setProgress(0);
    }
  };

  const activeText =
    state === 'pending'
      ? pendingLabel
      : state === 'success'
        ? successLabel
        : state === 'error'
          ? errorLabel
          : label;

  const travelPx = getTravel();
  const thumbX = progress * travelPx;

  return (
    <div
      ref={trackRef}
      role="slider"
      aria-label={ariaLabel ?? (typeof label === 'string' ? label : 'Slide to confirm')}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-disabled={disabled || undefined}
      data-state={state}
      data-glass-host=""
      data-bk-glass-native=""
      className={['bk-glass-slide', className].filter(Boolean).join(' ')}
    >
      <BkGlassLayer
        material="clear"
        tint={INPUT_TINT}
        blur={INPUT_BLUR}
        optics={INPUT_OPTICS}
        swell={false}
        pull={false}
        disabled={disabled}
      />
      <span
        aria-hidden
        className="bk-glass-slide__fill"
        style={{ width: `calc(${Math.round(progress * 100)}% * (1 - 0px))` }}
      />
      <span
        className="bk-glass-slide__label"
        style={{ opacity: state === 'idle' ? Math.max(0.22, 1 - progress * 1.15) : 1 }}
      >
        <BkGlassSwap>{activeText}</BkGlassSwap>
      </span>
      {state !== 'success' ? (
        <button
          type="button"
          disabled={disabled || state === 'pending'}
          aria-label={typeof label === 'string' ? label : 'Confirm'}
          data-glass-host=""
          data-bk-glass-native=""
          className="bk-glass-slide__thumb"
          style={{
            transform: `translateX(${thumbX}px)`,
            transition: dragRef.current ? 'none' : 'transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
        >
          <BkGlassLayer material="tinted" pull={false} disabled={disabled} />
          {state === 'pending' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" data-glass-spin="" aria-hidden>
              <path d="M12 3a9 9 0 1 0 9 9" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          )}
        </button>
      ) : null}
    </div>
  );
}
