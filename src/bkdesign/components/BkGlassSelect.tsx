import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import {
  BkGlassPopupAnchor,
  BkGlassPopupSurface,
  useBkGlassEnabled,
  useBkGlassPopup,
  useBkGlassPopupPresence,
  useBkGlassPortalPosition,
  type GlassTempo,
} from '../lib/liquid-glass';

export interface BkGlassSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface BkGlassSelectProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  options: BkGlassSelectOption[];
  placeholder?: string;
  disabled?: boolean;
  'aria-label'?: string;
  tempo?: GlassTempo;
  className?: string;
}

function SelectCheckIcon() {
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
 * BkGlassSelect — 拉伸黏连下拉选择器(Stretch 动词)。
 * 与 `BkGlassDropdownMenu` 共享完全一致的触发器胶囊造型、6px 间距、液态颈部拉伸与反向收拢物理、
 * 以及前置勾选对齐与逐项错峰入场(`--glass-i`);完整支持键盘上下选择、Enter 确认与 Escape 关闭。
 */
export function BkGlassSelect({
  value,
  defaultValue,
  onChange,
  options,
  placeholder = '请选择',
  disabled = false,
  'aria-label': ariaLabel,
  tempo,
  className,
}: BkGlassSelectProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue ?? options[0]?.value ?? '');
  const current = isControlled ? value : internal;
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const glassEnabled = useBkGlassEnabled();
  const popup = useBkGlassPopup({ opening: 'stretch', tempo });
  const presence = useBkGlassPopupPresence(open, panelRef);
  const portalPos = useBkGlassPortalPosition({
    open: presence.mounted,
    anchorRef: triggerRef,
    popupRef: panelRef,
    align: 'start',
    gap: 6,
    matchWidth: true,
  });

  const selected = options.find((o) => o.value === current);

  useEffect(() => {
    if (!open) {
      setHighlighted(-1);
      return;
    }
    const onPointer = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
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

  const choose = (opt: BkGlassSelectOption, restoreKeyboardFocus = false) => {
    if (opt.disabled) return;
    if (!isControlled) setInternal(opt.value);
    onChange?.(opt.value);
    setOpen(false);
    if (restoreKeyboardFocus) triggerRef.current?.focus();
  };

  const onTriggerKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlighted(Math.max(0, options.findIndex((o) => o.value === current)));
        return;
      }
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      setHighlighted((i) => (i + delta + options.length) % options.length);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (open && highlighted >= 0 && options[highlighted]) {
        choose(options[highlighted]!, true);
      } else {
        setOpen((v) => !v);
      }
    }
  };

  return (
    <div ref={wrapRef} className={['bk-glass-popup-wrap', className].filter(Boolean).join(' ')}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        disabled={disabled}
        data-glass-host={glassEnabled ? '' : undefined}
        data-bk-glass-native={glassEnabled ? '' : undefined}
        className="bk-glass-trigger bk-glass-trigger--select"
        onClick={() => !disabled && setOpen((v) => !v)}
        onKeyDown={onTriggerKeyDown}
      >
        {glassEnabled ? <BkGlassPopupAnchor popup={popup} /> : null}
        <span className="bk-glass-popup-trigger-content bk-glass-trigger__select-content">
          <span>{selected?.label ?? placeholder}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="bk-glass-trigger__chevron"
            aria-hidden
          >
            <path d="m7 10 5 5 5-5" />
          </svg>
        </span>
      </button>
      {presence.mounted ? (() => {
        const panelEl = (
          <div
            ref={panelRef}
            data-side={portalPos.actualSide}
            style={portalPos.style}
            className="bk-glass-popup-panel bk-glass-portal-menu"
            {...presence.popupAttrs}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {glassEnabled ? <BkGlassPopupSurface popup={popup} /> : null}
            <div
              role="listbox"
              className="bk-glass-popup-list"
              data-glass-list=""
              onMouseLeave={() => setHighlighted(-1)}
            >
              {options.map((opt, idx) => {
                const isSelected = opt.value === current;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    disabled={opt.disabled}
                    aria-selected={isSelected}
                    data-highlighted={idx === highlighted ? 'true' : undefined}
                    data-disabled={opt.disabled ? '' : undefined}
                    className="bk-glass-popup-item"
                    style={{ '--glass-i': Math.min(idx, 6) } as CSSProperties}
                    onMouseEnter={() => setHighlighted(idx)}
                    onClick={(e) => choose(opt, e.detail === 0)}
                  >
                    <span className="bk-glass-popup-item__lead">
                      <span aria-hidden className="bk-glass-popup-item__check">
                        {isSelected ? <SelectCheckIcon /> : null}
                      </span>
                      <span>{opt.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
        return typeof document !== 'undefined' ? createPortal(panelEl, document.body) : panelEl;
      })() : null}
    </div>
  );
}
