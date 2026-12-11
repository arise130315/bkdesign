import { useEffect, useId, useMemo, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  BkGlassLayer,
  DIALOG_BLUR,
  DIALOG_OPTICS,
  DIALOG_TINT,
  type GlassOptics,
} from '../lib/liquid-glass';

export interface BkGlassDialogAction {
  label: string;
  variant?: 'quiet' | 'solid' | 'destructive';
  disabled?: boolean;
  onClick: () => void;
}

export interface BkGlassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  actions?: BkGlassDialogAction[];
  /** true = 警示弹窗(窄尺寸,点击遮罩不关闭,强制明确表态)。 */
  alert?: boolean;
  tint?: number;
  blur?: number;
  optics?: GlassOptics;
  className?: string;
}

/**
 * BkGlassDialog — 浮升液态玻璃弹窗(Rise 动词)。
 * 严格遵循 Apple HIG 警告/对话框比例与 Liquid Glass PANE_OPTICS(60% 染色 + 10.25px 磨砂 +
 * 径向折射边缘 + 发丝高光),支持 Escape 与 Cmd+. 取消及焦点自动还原。
 */
export function BkGlassDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  actions,
  alert = false,
  tint = DIALOG_TINT,
  blur = DIALOG_BLUR,
  optics,
  className,
}: BkGlassDialogProps) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;
  const mergedOptics = useMemo<GlassOptics>(() => ({ ...DIALOG_OPTICS, ...optics }), [optics]);

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.requestAnimationFrame(() => {
      const firstBtn = dialogRef.current?.querySelector<HTMLElement>('button, [tabindex]:not([tabindex="-1"])');
      firstBtn?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || (e.metaKey && e.key === '.')) {
        e.preventDefault();
        onOpenChangeRef.current(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <>
      <div
        className="bk-glass-dialog-backdrop"
        data-glass-skip=""
        aria-hidden="true"
        onMouseDown={() => {
          if (!alert) onOpenChange(false);
        }}
      />
      <div
        className="bk-glass-dialog-stage"
        onMouseDown={(e) => {
          if (!alert && e.target === e.currentTarget) onOpenChange(false);
        }}
      >
        <div
          ref={dialogRef}
          role={alert ? 'alertdialog' : 'dialog'}
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descId : undefined}
          data-glass-host=""
          data-bk-glass-native=""
          data-glass-keep-shadow=""
          className={['bk-glass-dialog', alert ? 'bk-glass-dialog--alert' : '', className].filter(Boolean).join(' ')}
        >
          <BkGlassLayer
            material="clear"
            tint={tint}
            blur={blur}
            optics={mergedOptics}
            except=".bk-glass-dialog-backdrop"
            swell={false}
            pull={false}
          />
          <h2 id={titleId} className="bk-glass-dialog__title">
            {title}
          </h2>
          {description ? (
            <p id={descId} className="bk-glass-dialog__desc">
              {description}
            </p>
          ) : null}
          {children}
          {actions && actions.length > 0 ? (
            <div className="bk-glass-dialog__footer">
              {actions.map((action, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={action.disabled}
                  className={`bk-glass-dialog__action bk-glass-dialog__action--${action.variant ?? 'quiet'}`}
                  onClick={action.onClick}
                >
                  {action.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </>,
    document.body,
  );
}
