import { useEffect, useState } from 'react';

import { BkLoading } from './BkLoading';
import { Icon } from './Icon';

/* 加载视觉延时显形的统一时长:快请求(常见的几十毫秒)不该让加载图标闪一下。
   BkLoading 的契约把“延时出现”交给使用方,这里给出使用方共用的实现。 */
const LOADING_REVEAL_DELAY_MS = 1000;

/**
 * 等待 {@link LOADING_REVEAL_DELAY_MS} 后才返回 true。用于把加载视觉推迟显形，
 * 避免快请求造成图标闪动；卸载时清掉定时器。
 */
export function useDelayedLoadingVisible(delayMs: number = LOADING_REVEAL_DELAY_MS): boolean {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShown(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [delayMs]);

  return shown;
}

interface SpinnerProps {
  size?: number;
}

export function Spinner({ size = 14 }: SpinnerProps) {
  return (
    <span className="loading-spinner" aria-hidden="true">
      <Icon name="spinner" size={size} />
    </span>
  );
}

interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  className?: string;
}

export function Skeleton({ width, height = 14, radius = 6, className }: SkeletonProps) {
  return (
    <span
      className={`skeleton-block${className ? ` ${className}` : ''}`}
      style={{ width, height, borderRadius: radius }}
      aria-hidden
    />
  );
}

/**
 * Centered overlay used while bootstrap data loads (agents, skills, design
 * systems, project list). Sits inside a flex/grid parent, grows with it, and
 * waits one second (or delayMs) before revealing the visual so fast requests do not flash.
 * Cloud panels can use a silent spinner; other hosts keep the white-tone eyes.
 */
export function CenteredLoader({ label, testId, variant = 'eyes', delayMs }: { label: string; testId?: string; variant?: 'eyes' | 'spinner'; delayMs?: number }) {
  const shown = useDelayedLoadingVisible(delayMs);
  const spinner = variant === 'spinner';

  return (
    <div className={`centered-loader${spinner ? ' centered-loader--spinner' : ''}`} data-testid={testId}
      role={spinner && shown ? 'status' : undefined} aria-label={spinner && shown ? label : undefined}>
      {shown ? spinner ? <Spinner size={24} /> : <BkLoading label={label} tone="white" /> : null}
    </div>
  );
}
