import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  BkGlassPopupAnchor,
  BkGlassPopupSurface,
  spellLabel,
  useBkGlassEnabled,
  useBkGlassPopup,
  useBkGlassPopupPresence,
  useBkGlassPortalPosition,
  type GlassPopupFrom,
  type GlassTempo,
} from '../lib/liquid-glass';

export interface BkGlassPopoverProps {
  trigger: ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  from?: GlassPopupFrom;
  align?: 'start' | 'end';
  side?: 'bottom' | 'top';
  tempo?: GlassTempo;
  className?: string;
  panelClassName?: string;
  'aria-label'?: string;
}

/**
 * BkGlassPopover — 变形展开气泡(Unfold 动词)。
 * 驱动 `useBkGlassPopup({ opening: 'morph' })`:触发按钮自身无缝变形展开为磨砂液态玻璃面板,
 * 收起时按钮文字逐字浮现归位(`spellLabel`)。
 */
export function BkGlassPopover({
  trigger,
  children,
  open: controlledOpen,
  onOpenChange,
  from = 'top',
  align = 'start',
  side = 'bottom',
  tempo,
  className,
  panelClassName,
  'aria-label': ariaLabel,
}: BkGlassPopoverProps) {
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const glassEnabled = useBkGlassEnabled();
  const popup = useBkGlassPopup({ opening: 'morph', from, tempo });
  const presence = useBkGlassPopupPresence(open, panelRef);
  const portalPos = useBkGlassPortalPosition({
    open: presence.mounted,
    anchorRef: triggerRef,
    popupRef: panelRef,
    side,
    align,
  });

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={['bk-glass-popup-wrap', className].filter(Boolean).join(' ')}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={ariaLabel}
        data-glass-host={glassEnabled ? '' : undefined}
        data-bk-glass-native={glassEnabled ? '' : undefined}
        className="bk-glass-trigger"
        onClick={() => setOpen(!open)}
      >
        {glassEnabled ? <BkGlassPopupAnchor popup={popup} /> : null}
        <span className="bk-glass-popup-trigger-content">{spellLabel(trigger)}</span>
      </button>
      {presence.mounted ? (() => {
        const panelEl = (
          <div
            ref={panelRef}
            role="dialog"
            data-side={portalPos.actualSide}
            style={portalPos.style}
            className={[
              'bk-glass-popup-panel bk-glass-popup-panel--wide bk-glass-portal-menu',
              panelClassName,
            ]
              .filter(Boolean)
              .join(' ')}
            {...presence.popupAttrs}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {glassEnabled ? <BkGlassPopupSurface popup={popup} /> : null}
            <div data-glass-list="">
              {typeof children === 'function' ? children(() => setOpen(false)) : children}
            </div>
          </div>
        );
        return typeof document !== 'undefined' ? createPortal(panelEl, document.body) : panelEl;
      })() : null}
    </div>
  );
}
