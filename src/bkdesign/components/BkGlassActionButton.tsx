import { useEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import {
  BkGlassLayer,
  BkGlassSwap,
  sweepFrom,
  sweepPage,
  type GlassMaterial,
  type SWEEP,
  type SweepFrom,
} from '../lib/liquid-glass';

export type BkGlassActionState = 'idle' | 'pending' | 'success';

export interface BkGlassActionSweep {
  change?: () => unknown;
  from?: SweepFrom;
  colors?: readonly string[] | null;
  tune?: Partial<typeof SWEEP>;
}

export interface BkGlassActionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'onClick'> {
  children: ReactNode;
  onAction: () => unknown;
  onActionError?: (error: unknown) => void;
  pendingLabel?: ReactNode;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  /** 成功后多少毫秒重新分裂回待机态(0 = 保持融合)。 */
  resetAfter?: number;
  resetKey?: unknown;
  icon?: ReactNode;
  /** 可选整页色浪转场(sweepPage)。 */
  sweep?: boolean | BkGlassActionSweep;
  material?: GlassMaterial;
  tone?: 'default' | 'brand';
  size?: 'sm' | 'md' | 'lg';
  tint?: number;
}

const SIZE_METRICS = {
  sm: { apart: 52, merged: 30 },
  md: { apart: 65, merged: 36 },
  lg: { apart: 78, merged: 42 },
} as const;

const MERGED_SHIFT = 3;
const SUCCESS_WAIT = 0.6;
const CHECK_DRAW = 0.54;

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const SpinnerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" data-glass-spin="" aria-hidden>
    <path d="M12 3a9 9 0 1 0 9 9" />
  </svg>
);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 13l4.5 4.5L19 7.5" data-glass-draw="" />
  </svg>
);

/**
 * BkGlassActionButton — 融合动作按钮(Merge 动词)。
 * 待机时箭头作为独立水滴悬浮在主按钮右侧(`droplet="apart"`),按下后水滴融合进主体并转为加载旋转,
 * 完成后绘出勾选并伴随一次脉冲膨胀;可选 `sweep` 触发整页色浪转场。
 */
export function BkGlassActionButton({
  children,
  onAction,
  onActionError,
  pendingLabel,
  successLabel,
  errorLabel,
  resetAfter = 0,
  resetKey,
  icon,
  sweep,
  material = 'tinted',
  tone = 'default',
  size = 'md',
  tint,
  className,
  disabled,
  type = 'button',
  ...rest
}: BkGlassActionButtonProps) {
  const [state, setState] = useState<BkGlassActionState>('idle');
  const [failed, setFailed] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const btnRef = useRef<HTMLButtonElement>(null);
  const runId = useRef(0);
  const prevReset = useRef(resetKey);

  useEffect(() => {
    if (Object.is(prevReset.current, resetKey)) return;
    prevReset.current = resetKey;
    runId.current += 1;
    setState('idle');
    setFailed(false);
  }, [resetKey]);

  useEffect(() => {
    if (state !== 'success' || resetAfter <= 0) return;
    const id = window.setTimeout(() => {
      setState('idle');
    }, resetAfter);
    return () => window.clearTimeout(id);
  }, [state, resetAfter]);

  const handleClick = async () => {
    if (disabled || state === 'pending') return;
    const current = ++runId.current;
    setFailed(false);
    setState('pending');

    const finishSuccess = () => {
      if (runId.current !== current) return;
      setState('success');
      setPulseCount((c) => c + 1);
    };

    try {
      if (sweep && btnRef.current) {
        const cfg = typeof sweep === 'object' ? sweep : {};
        const ran = sweepPage({
          ...sweepFrom(btnRef.current, cfg.from),
          colors: cfg.colors,
          tune: cfg.tune,
          work: Promise.resolve(onAction()),
          change: async () => {
            await cfg.change?.();
            flushSync(() => finishSuccess());
          },
        });
        if (ran) return;
      }
      await onAction();
      if (typeof sweep === 'object' && sweep.change) {
        await sweep.change();
      }
      finishSuccess();
    } catch (error) {
      if (runId.current !== current) return;
      setState('idle');
      setFailed(true);
      onActionError?.(error);
    }
  };

  const merged = state !== 'idle';
  const metrics = SIZE_METRICS[size];
  const label =
    state === 'pending'
      ? (pendingLabel ?? children)
      : state === 'success'
        ? (successLabel ?? children)
        : failed
          ? (errorLabel ?? children)
          : children;

  const glyph =
    state === 'pending' ? <SpinnerIcon /> : state === 'success' ? <CheckIcon /> : (icon ?? <ArrowIcon />);

  return (
    <button
      ref={btnRef}
      type={type}
      disabled={disabled || state === 'pending'}
      aria-busy={state === 'pending' || undefined}
      data-glass-host=""
      data-bk-glass-native=""
      data-glass-tempo="quick"
      data-action-state={state}
      className={[
        'bk-glass-action',
        `bk-glass-action--${size}`,
        material === 'tinted' ? 'bk-glass-action--tinted' : '',
        tone === 'brand' ? 'bk-glass-action--brand' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={() => void handleClick()}
      {...rest}
    >
      <BkGlassLayer
        material={material}
        tint={tint}
        droplet={merged ? 'merged' : 'apart'}
        pulse={pulseCount}
        pulseHold={CHECK_DRAW + SUCCESS_WAIT}
        disabled={disabled}
      />
      <span className="bk-glass-action__label">
        <BkGlassSwap>{label}</BkGlassSwap>
      </span>
      <span
        aria-hidden
        className="bk-glass-action__spacer"
        style={{ width: merged ? metrics.merged : metrics.apart }}
      />
      <span
        data-glass-drop=""
        aria-hidden
        className={`bk-glass-action__drop bk-glass-action__drop--${size}`}
        style={{ transform: merged ? `translateX(-${MERGED_SHIFT}px)` : 'translateX(0)' }}
      >
        <span className="bk-glass-action__drop-inner">
          <BkGlassSwap>{glyph}</BkGlassSwap>
        </span>
      </span>
    </button>
  );
}
