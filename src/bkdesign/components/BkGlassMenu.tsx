import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import {
  BkGlassPopupAnchor,
  BkGlassPopupContext,
  BkGlassPopupSurface,
  OVER_CENTER,
  OVER_EDGE,
  spellLabel,
  useBkGlassEnabled,
  useBkGlassPopup,
  useBkGlassPopupPresence,
  useBkGlassPortalPosition,
  type GlassPopupFrom,
  type GlassPopupOpening,
  type GlassTempo,
} from '../lib/liquid-glass';

export interface BkGlassMenuItemDef {
  id: string;
  label?: string;
  icon?: ReactNode;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  checked?: boolean;
  separator?: boolean;
  sectionLabel?: string;
  onSelect?: () => void;
}

export interface BkGlassMenuProps {
  /** 默认按钮触发器文案或节点;若传 renderTrigger(如包裹 BkGlassButtonGroup),则以自定义触发器为锚点。 */
  trigger?: ReactNode;
  /** 自定义触发器(如嵌套 BkGlassButtonGroup,让下拉菜单直接从整组玻璃体长出)。 */
  renderTrigger?: (ctx: { open: boolean; toggle: () => void }) => ReactNode;
  items: BkGlassMenuItemDef[];
  /** `grow` = 按钮玻璃原地流向展开(GlassMenu 默认); `stretch` = 黏连下拉菜单(GlassDropdownMenu 默认); `morph` = 按钮自身变形展开。 */
  opening?: GlassPopupOpening;
  /** 仅用于下拉菜单覆于按钮之上变形展开(`center` / `edge`)。 */
  over?: 'center' | 'edge';
  from?: GlassPopupFrom;
  align?: 'start' | 'end';
  side?: 'bottom' | 'top';
  tempo?: GlassTempo;
  className?: string;
  'aria-label'?: string;
}

function MenuCheckIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * BkGlassMenu — 液态玻璃菜单(Grow & Open 动词)。
 * 100% 复刻 bilalgursen/liquid-glass GlassMenu(`opening="grow"`) 与 GlassDropdownMenu
 * (`opening="stretch"` / `over="center|edge"`),完整支持 `useBkGlassPopupPresence` 反向收回动画
 * 与 `BkGlassButtonGroup` 整组融合展开。
 */
export function BkGlassMenu({
  trigger,
  renderTrigger,
  items,
  opening = 'grow',
  over,
  from = 'top',
  align = 'start',
  side = 'bottom',
  tempo,
  className,
  'aria-label': ariaLabel,
}: BkGlassMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const glassEnabled = useBkGlassEnabled();
  const effectiveOpening: GlassPopupOpening = over ? 'morph' : opening;
  const popup = useBkGlassPopup({ opening: effectiveOpening, from, tempo });
  const presence = useBkGlassPopupPresence(open, panelRef);
  const anchorElRef = renderTrigger ? wrapRef : triggerRef;
  const portalPos = useBkGlassPortalPosition({
    open: presence.mounted,
    anchorRef: anchorElRef,
    popupRef: panelRef,
    side,
    align,
    gap: over ? 0 : 6,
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

  let itemIndex = 0;
  const toggle = () => setOpen((v) => !v);

  return (
    <BkGlassPopupContext.Provider value={popup}>
      <div ref={wrapRef} className={['bk-glass-popup-wrap', className].filter(Boolean).join(' ')}>
        {renderTrigger ? (
          renderTrigger({ open, toggle })
        ) : (
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={ariaLabel}
            data-glass-host={glassEnabled ? '' : undefined}
            data-bk-glass-native={glassEnabled ? '' : undefined}
            className="bk-glass-trigger"
            onClick={toggle}
          >
            {glassEnabled ? <BkGlassPopupAnchor popup={popup} /> : null}
            <span className="bk-glass-popup-trigger-content">
              {over || effectiveOpening === 'morph' ? spellLabel(trigger) : trigger}
            </span>
          </button>
        )}
        {presence.mounted ? (() => {
          const panelEl = (
            <div
              ref={panelRef}
              data-side={portalPos.actualSide}
              style={portalPos.style}
              className={[
                'bk-glass-popup-panel bk-glass-portal-menu',
                over === 'center' ? OVER_CENTER : over === 'edge' ? OVER_EDGE : '',
              ]
                .filter(Boolean)
                .join(' ')}
              {...presence.popupAttrs}
              onMouseDown={(e) => e.stopPropagation()}
            >
              {glassEnabled ? <BkGlassPopupSurface popup={popup} /> : null}
              <div role="menu" className="bk-glass-popup-list" data-glass-list="">
                {items.map((item) => {
                  if (item.separator) {
                    return <div key={item.id} role="separator" data-glass-item="" className="bk-glass-popup-sep" />;
                  }
                  if (item.sectionLabel) {
                    return (
                      <div key={item.id} className="bk-glass-popup-label">
                        {item.sectionLabel}
                      </div>
                    );
                  }
                  const idx = itemIndex++;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role={item.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
                      aria-checked={item.checked}
                      disabled={item.disabled}
                      data-disabled={item.disabled ? '' : undefined}
                      className={[
                        'bk-glass-popup-item',
                        item.danger ? 'bk-glass-popup-item--danger' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      style={{ '--glass-i': Math.min(idx, 6) } as CSSProperties}
                      onClick={(e) => {
                        if (item.disabled) return;
                        item.onSelect?.();
                        setOpen(false);
                        if (e.detail === 0) triggerRef.current?.focus();
                      }}
                    >
                      <span className="bk-glass-popup-item__lead">
                        {item.checked !== undefined ? (
                          <span aria-hidden className="bk-glass-popup-item__check">
                            {item.checked ? <MenuCheckIcon /> : null}
                          </span>
                        ) : null}
                        {item.icon ? <span aria-hidden className="bk-glass-popup-item__icon">{item.icon}</span> : null}
                        <span>{item.label}</span>
                      </span>
                      {item.shortcut ? (
                        <span className="bk-glass-popup-item__shortcut">{item.shortcut}</span>
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </div>
          );
          return typeof document !== 'undefined' ? createPortal(panelEl, document.body) : panelEl;
        })() : null}
      </div>
    </BkGlassPopupContext.Provider>
  );
}

/** 黏连下拉菜单便捷入口(Open 动词,等同于 `BkGlassMenu opening="stretch"`)。 */
export function BkGlassDropdownMenu(props: Omit<BkGlassMenuProps, 'opening'>) {
  return <BkGlassMenu {...props} opening="stretch" />;
}
