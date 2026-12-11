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

/**
 * BkGlassSelect — 拉伸黏连下拉选择器(Stretch 动词)。
 * 底层直接驱动 `useBkGlassPopup({ matchWidth: true, opening: 'stretch' })`:
 * 展开时触发器与下拉列表形成液态颈部拉伸再断开回弹,关闭时原路逆向收拢;
 * 完整支持键盘上下选择、Enter 确认与 Escape 关闭。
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
  const popup = useBkGlassPopup({ matchWidth: true, opening: 'stretch', tempo });
  const presence = useBkGlassPopupPresence(open, panelRef);
  const portalPos = useBkGlassPortalPosition({
    open: presence.mounted,
    anchorRef: triggerRef,
    popupRef: panelRef,
    align: 'start',
    matchWidth: true,
  });

  const selected = options.find((o) => o.value === current);

  useEffect(() => {
    if (!open) return;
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

  const choose = (opt: BkGlassSelectOption) => {
    if (opt.disabled) return;
    if (!isControlled) setInternal(opt.value);
    onChange?.(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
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
        choose(options[highlighted]!);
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
        className="bk-glass-trigger"
        onClick={() => !disabled && setOpen((v) => !v)}
        onKeyDown={onTriggerKeyDown}
      >
        {glassEnabled ? <BkGlassPopupAnchor popup={popup} /> : null}
        <span>{selected?.label ?? placeholder}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m7 10 5 5 5-5" />
        </svg>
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
            <div role="listbox" className="bk-glass-popup-list">
              {options.map((opt, idx) => (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  disabled={opt.disabled}
                  aria-selected={opt.value === current}
                  data-highlighted={idx === highlighted ? 'true' : undefined}
                  data-disabled={opt.disabled ? '' : undefined}
                  className="bk-glass-popup-item"
                  style={{ '--glass-i': Math.min(idx, 6) } as CSSProperties}
                  onMouseEnter={() => setHighlighted(idx)}
                  onClick={() => choose(opt)}
                >
                  <span>{opt.label}</span>
                  {opt.value === current ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        );
        return typeof document !== 'undefined' ? createPortal(panelEl, document.body) : panelEl;
      })() : null}
    </div>
  );
}
