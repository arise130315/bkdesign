import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  INPUT_BLUR,
  INPUT_OPTICS,
  INPUT_TINT,
  PANE_BLUR,
  PANE_OPTICS,
  PANE_TINT,
} from '../lib/liquid-glass';

export interface BkGlassSearchItem {
  id: string;
  label: string;
  meta?: string;
}

export interface BkGlassSearchAction {
  id: string;
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

export interface BkGlassSearchProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  items?: BkGlassSearchItem[];
  onSelect?: (item: BkGlassSearchItem) => void;
  /** 搜索激活时从末端萌发出的附加玻璃水滴操作钮(BUD 链式水滴)。 */
  actions?: BkGlassSearchAction[];
  clearLabel?: string;
  className?: string;
}

const HEIGHT = 40;
const DROP_GAP = 10;

/**
 * BkGlassSearch — 液态玻璃搜索框(Find 动词)。
 * 聚焦或键入时右侧依次萌发出独立玻璃水滴按钮(`BUD` 链式分裂),下方展开磨砂折射结果列表,
 * 完整支持方向键选中、回车确认与 Escape 收起。
 */
export function BkGlassSearch({
  value,
  defaultValue = '',
  onValueChange,
  placeholder = '搜索…',
  items = [],
  onSelect,
  actions = [],
  clearLabel = '清除搜索',
  className,
}: BkGlassSearchProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(defaultValue);
  const query = isControlled ? value : internal;
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const setQuery = (next: string) => {
    if (!isControlled) setInternal(next);
    onValueChange?.(next);
    setActiveIndex(0);
  };

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const filtered = query.trim()
    ? items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
    : items;

  const hasClear = query.length > 0;
  const buds: BkGlassSearchAction[] = [
    ...actions,
    ...(hasClear
      ? [
          {
            id: '__clear__',
            label: clearLabel,
            icon: (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round" aria-hidden>
                <path d="M7 7l10 10M17 7 7 17" />
              </svg>
            ),
            onClick: () => {
              setQuery('');
              inputRef.current?.focus();
            },
          },
        ]
      : []),
  ];

  const apart = (focused || hasClear) && buds.length > 0;
  const spacerWidth = apart ? buds.length * (HEIGHT + DROP_GAP) : 12;

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      if (query) setQuery('');
      else setFocused(false);
      return;
    }
    if (!filtered.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      const picked = filtered[activeIndex];
      if (picked) {
        e.preventDefault();
        onSelect?.(picked);
        setFocused(false);
      }
    }
  };

  return (
    <div ref={rootRef} className={['bk-glass-search', className].filter(Boolean).join(' ')}>
      <div
        data-glass-host=""
        data-bk-glass-native=""
        className="bk-glass-input bk-glass-input--md"
      >
        <BkGlassLayer
          material="clear"
          tint={INPUT_TINT}
          blur={INPUT_BLUR}
          optics={INPUT_OPTICS}
          droplet={buds.length > 0 ? (apart ? 'apart' : 'merged') : 'none'}
          swell={false}
          pull={false}
        />
        <span className="bk-glass-input__affix bk-glass-input__affix--start" aria-hidden>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </span>
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={focused && filtered.length > 0}
          aria-autocomplete="list"
          placeholder={placeholder}
          value={query}
          className="bk-glass-input__field"
          onFocus={() => setFocused(true)}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <span aria-hidden className="bk-glass-input__spacer" style={{ width: spacerWidth }} />
        {buds.map((bud, idx) => (
          <button
            key={bud.id}
            type="button"
            aria-label={bud.label}
            data-glass-drop=""
            tabIndex={apart ? 0 : -1}
            className="bk-glass-search__bud"
            style={{
              width: HEIGHT,
              height: HEIGHT,
              right: (buds.length - 1 - idx) * (HEIGHT + DROP_GAP),
            }}
            onClick={bud.onClick}
          >
            {bud.icon}
          </button>
        ))}
      </div>
      {focused && filtered.length > 0 ? (
        <div
          role="listbox"
          data-glass-host=""
          data-bk-glass-native=""
          data-glass-keep-shadow=""
          className="bk-glass-search__results"
        >
          <BkGlassLayer
            material="clear"
            tint={PANE_TINT}
            blur={PANE_BLUR}
            optics={PANE_OPTICS}
            swell={false}
            pull={false}
          />
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={idx === activeIndex}
              data-active={idx === activeIndex ? 'true' : undefined}
              className="bk-glass-search__item"
              onMouseEnter={() => setActiveIndex(idx)}
              onClick={() => {
                onSelect?.(item);
                setFocused(false);
              }}
            >
              <span>{item.label}</span>
              {item.meta ? <span className="bk-glass-search__item-meta">{item.meta}</span> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
