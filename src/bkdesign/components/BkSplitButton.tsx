import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './Icon';
import { adaptiveMenuStyle, useAdaptiveMenuLayout } from './useAdaptiveMenuLayout';
import {
  BkGlassPopupAnchor,
  BkGlassPopupSurface,
  useBkGlassEnabled,
  useBkGlassPopup,
  useBkGlassPopupPresence,
} from '../lib/liquid-glass';

export type BkSplitButtonSize = 'sm' | 'md' | 'lg';
export type BkSplitButtonVariant = 'primary' | 'secondary';

interface Props {
  /** 主动作的内容(文案,可带头像 / 图标)。 */
  children: ReactNode;
  /** 主动作。不给 = 整颗按钮就是菜单开关(文案 + 箭头,点哪都打开菜单),用于「当前选的是 X,点开换」。 */
  onClick?: () => void;
  /** 只禁用主动作;箭头仍可打开菜单(看清为什么用不了、换个选项)。 */
  disabled?: boolean;
  /** 箭头的悬浮提示与无障碍名称(纯图标按钮必配);整颗是菜单开关时作悬浮提示。 */
  menuLabel: string;
  /** 菜单内容:用 .bk-menu__item 等现成件拼;close() 收起菜单。 */
  renderMenu: (close: () => void) => ReactNode;
  size?: BkSplitButtonSize;
  variant?: BkSplitButtonVariant;
  type?: 'button' | 'submit';
  className?: string;
}

/**
 * 分裂按钮(bk-* 体系 + Liquid Glass Share/Stretch 融合展开):
 * 左边主动作 + 右边下拉箭头共享同一个液态玻璃体(悬停任一半整体微膨),点开菜单直接从
 * 分裂按钮拉出液态玻璃颈部融合展开并可自适应上下翻转与横向纠偏。
 * 样式见 styles/bk-split-button.css。
 */
export function BkSplitButton({
  children,
  onClick,
  disabled,
  menuLabel,
  renderMenu,
  size = 'md',
  variant = 'primary',
  type = 'button',
  className,
}: Props) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const glassEnabled = useBkGlassEnabled();
  const popup = useBkGlassPopup({ opening: 'stretch', tempo: 'quick' });
  const presence = useBkGlassPopupPresence(open, menuRef);
  const layout = useAdaptiveMenuLayout({ open, preferredPlacement: 'down', wrapRef, triggerRef, menuRef });

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // 先收菜单,别让外层弹窗跟着关:挂在 window 的捕获阶段,比弹窗挂在 document 上的 Esc 更早收到,拦下后弹窗就收不到了
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  const sizeClass = size === 'md' ? '' : ` bk-button--${size}`;
  const base = `bk-button bk-button--${variant}${sizeClass}`;
  const chevron = <Icon name="chevron-down" size={size === 'lg' ? 16 : 12} />;
  return (
    <div ref={wrapRef} className={`bk-split-button${className ? ` ${className}` : ''}`}>
      {onClick ? (
        <>
          <button
            type={type}
            className={`${base} bk-split-button__main`}
            disabled={disabled}
            onClick={type === 'submit' ? undefined : onClick}
          >
            {children}
          </button>
          <button
            ref={triggerRef}
            type="button"
            data-bk-glass-native={glassEnabled ? '' : undefined}
            data-glass-host={glassEnabled ? '' : undefined}
            className={`${base} bk-split-button__toggle bk-tooltip${open ? ' is-active' : ''}`}
            data-tooltip={menuLabel}
            aria-label={menuLabel}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {glassEnabled ? <BkGlassPopupAnchor popup={popup} /> : null}
            <span className="bk-glass-popup-trigger-content">{chevron}</span>
          </button>
        </>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          data-bk-glass-native={glassEnabled ? '' : undefined}
          data-glass-host={glassEnabled ? '' : undefined}
          className={`${base} bk-split-button__main bk-split-button__main--menu bk-tooltip${open ? ' is-active' : ''}`}
          data-tooltip={menuLabel}
          aria-haspopup="menu"
          aria-expanded={open}
          disabled={disabled}
          onClick={() => setOpen((value) => !value)}
        >
          {glassEnabled ? <BkGlassPopupAnchor popup={popup} /> : null}
          <span className="bk-glass-popup-trigger-content">
            {children}
            {chevron}
          </span>
        </button>
      )}
      {presence.mounted ? (
        <div
          ref={menuRef}
          className={`bk-menu bk-menu--adaptive bk-scrollbar bk-split-button__menu${layout.placement === 'up' ? ' bk-menu--up' : ''}`}
          data-placement={layout.placement}
          data-side={layout.placement === 'up' ? 'top' : 'bottom'}
          data-bk-glass-native={glassEnabled ? '' : undefined}
          style={adaptiveMenuStyle(layout)}
          {...presence.popupAttrs}
        >
          {glassEnabled ? <BkGlassPopupSurface popup={popup} /> : null}
          <div className="bk-glass-popup-list bk-scrollbar" role="menu" aria-label={menuLabel} data-glass-list="">
            {renderMenu(() => setOpen(false))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
