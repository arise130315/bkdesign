import { useRef, useState, type ReactNode } from 'react';
import {
  BkGlassLayer,
  CARD_BLUR,
  CARD_OPTICS,
  CARD_TINT,
  followGlass,
} from '../lib/liquid-glass';

export interface BkGlassAccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface BkGlassAccordionProps {
  items: BkGlassAccordionItem[];
  variant?: 'pills' | 'tiles';
  multiple?: boolean;
  defaultValue?: string[];
  className?: string;
}

/**
 * BkGlassAccordion — 液态玻璃手风琴(Part 动词)。
 * 支持 `pills`(闭合胶囊平滑展开为折射玻璃卡片)与 `tiles`(相邻瓦片在展开时弹性分开),
 * 展开/收起时通过 `followGlass` 实时驱动相邻玻璃重新测量位置。
 */
export function BkGlassAccordion({
  items,
  variant = 'tiles',
  multiple = false,
  defaultValue = [],
  className,
}: BkGlassAccordionProps) {
  const [openSet, setOpenSet] = useState<string[]>(defaultValue);
  const rootRef = useRef<HTMLDivElement>(null);

  const toggle = (val: string) => {
    setOpenSet((prev) => {
      const exists = prev.includes(val);
      if (exists) return prev.filter((x) => x !== val);
      return multiple ? [...prev, val] : [val];
    });
    if (rootRef.current) followGlass(rootRef.current);
  };

  return (
    <div
      ref={rootRef}
      className={['bk-glass-accordion', `bk-glass-accordion--${variant}`, className].filter(Boolean).join(' ')}
    >
      {items.map((item) => {
        const isOpen = openSet.includes(item.value);
        return (
          <div
            key={item.value}
            data-open={isOpen ? 'true' : undefined}
            data-glass-host=""
            data-bk-glass-native=""
            data-glass-keep-shadow=""
            className="bk-glass-accordion__item"
          >
            <BkGlassLayer
              material="clear"
              tint={CARD_TINT}
              blur={CARD_BLUR}
              optics={CARD_OPTICS}
              swell={false}
              pull={false}
            />
            <button
              type="button"
              aria-expanded={isOpen}
              disabled={item.disabled}
              className="bk-glass-accordion__trigger"
              onClick={() => !item.disabled && toggle(item.value)}
            >
              <span>{item.title}</span>
              <span aria-hidden className="bk-glass-accordion__chevron">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>
            <div className="bk-glass-accordion__panel">
              <div className="bk-glass-accordion__panel-inner">
                <div className="bk-glass-accordion__body">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
