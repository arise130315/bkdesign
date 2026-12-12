// Lightweight transient toast unified with Liquid Glass BkGlassToaster (Arrive verb).
// Preserves full legacy Toast API (message, details, code, ttlMs, onDismiss, action, role, placement).
// When WebGL2 Liquid Glass is enabled in a real browser and no multi-line `code` block is attached,
// delegates directly to the global top-center BkGlassToaster (page lean-in + chromatic ripple +
// stacked pile + swipe-to-dismiss). In jsdom / glass-off / code-block mode, renders inline `.bk-toast`.

import { useEffect, useRef } from 'react';
import { useI18n, useT } from '../i18n';
import {
  BkGlassLayer,
  PANE_BLUR,
  PANE_OPTICS,
  PANE_TINT,
  gatherPage,
  getGlassEngine,
  useBkGlassEnabled,
} from '../lib/liquid-glass';
import { bkGlassToast } from './BkGlassToaster';

/** 提示条文案不带句号(2026-09-17 用户定):行末 / 收尾引号前的句号直接去掉,句中的换成逗号。
 *  放在组件里统一处理,调用方拼进来的 daemon 报错原话也一起管住;只动全角句号,拉丁句点不碰。 */
export function dropFullStops(text: string, comma = '，'): string {
  return text
    .replace(/。+(?=[ \t]*(?:\n|$)|[」』）)】》”’"'])/gu, '')
    .replace(/。+[ \t]*/gu, comma);
}

export interface ToastProps {
  message: string;
  details?: string | null;
  code?: string | null;
  ttlMs?: number;
  onDismiss?: () => void;
  /** 行动入口：一句提示后面挂一个「下一步」。点完由调用方负责收起 toast。 */
  action?: { label: string; onClick: () => void };
  /** ARIA role. Use "alert" for error messages (announced immediately),
   *  "status" (default) for non-urgent confirmations. */
  role?: 'status' | 'alert';
  placement?: 'bottom' | 'top';
  /** 开启页面汇聚涟漪(Liquid Glass "Arrive" gatherPage 动效,默认 true)。 */
  gather?: boolean;
}

const DEFAULT_TTL = 4000;

export function Toast({
  message,
  details,
  code,
  ttlMs = DEFAULT_TTL,
  onDismiss,
  role = 'status',
  placement = 'bottom',
  action,
  gather = true,
}: ToastProps) {
  const t = useT();
  const glassEnabled = useBkGlassEnabled();
  const comma = useI18n().locale === 'ja' ? '、' : '，';
  const effectiveTtl = code ? 0 : ttlMs;
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  const actionRef = useRef(action);
  actionRef.current = action;
  const canDismiss = Boolean(onDismiss);
  const toastRef = useRef<HTMLDivElement>(null);

  // Route standard transient toasts through global Liquid Glass Toaster when WebGL2 is live
  const useLiquidToaster = glassEnabled && !code && Boolean(getGlassEngine());

  useEffect(() => {
    if (!useLiquidToaster) return;
    const cleanTitle = dropFullStops(message, comma);
    const cleanDesc = details ? dropFullStops(details, comma) : undefined;
    const id = bkGlassToast.show({
      title: cleanTitle,
      description: cleanDesc,
      tone: role === 'alert' ? 'error' : 'default',
      durationMs: canDismiss && Number.isFinite(effectiveTtl) && effectiveTtl > 0 ? effectiveTtl : 0,
      action: actionRef.current
        ? {
            label: actionRef.current.label,
            onClick: () => actionRef.current?.onClick(),
          }
        : undefined,
      onDismiss: () => onDismissRef.current?.(),
    });
    return () => {
      bkGlassToast.dismiss(id);
    };
  }, [useLiquidToaster, message, details, comma, role, effectiveTtl, canDismiss]);

  useEffect(() => {
    if (useLiquidToaster) return;
    if (!canDismiss || !Number.isFinite(effectiveTtl) || effectiveTtl <= 0) return;
    const id = window.setTimeout(() => {
      onDismissRef.current?.();
    }, effectiveTtl);
    return () => window.clearTimeout(id);
  }, [useLiquidToaster, message, details, code, effectiveTtl, canDismiss]);

  useEffect(() => {
    if (useLiquidToaster || !gather || !glassEnabled) return;
    const el = toastRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    return gatherPage({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }) ?? undefined;
  }, [useLiquidToaster, gather, glassEnabled, message]);

  if (useLiquidToaster) {
    return null;
  }

  return (
    <div
      ref={toastRef}
      data-bk-glass-native={glassEnabled ? '' : undefined}
      data-glass-host={glassEnabled ? '' : undefined}
      data-glass-keep-shadow={glassEnabled ? '' : undefined}
      className={`bk-toast placement-${placement}`}
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
    >
      {glassEnabled ? (
        <BkGlassLayer
          material="clear"
          tint={PANE_TINT}
          blur={PANE_BLUR}
          optics={PANE_OPTICS}
          swell={false}
          pull={false}
        />
      ) : null}
      <div className="bk-toast-message">
        {dropFullStops(message, comma)}
        {action ? (
          <button type="button" className="bk-toast-action" onClick={action.onClick}>
            {action.label}
          </button>
        ) : null}
      </div>
      {details ? <div className="bk-toast-details">{dropFullStops(details, comma)}</div> : null}
      {code ? (
        <pre className="bk-toast-code">{code}</pre>
      ) : null}
      {code && onDismiss ? (
        <button
          type="button"
          className="bk-toast-dismiss"
          onClick={onDismiss}
          aria-label={t('skillPluginCandidate.dismiss')}
        >
          {t('skillPluginCandidate.dismiss')}
        </button>
      ) : null}
    </div>
  );
}
