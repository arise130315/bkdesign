import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export interface BkTabWidgetItem {
  /** 稳定标识,作为受控 value 比对依据。 */
  id: string;
  /** 可见文字。 */
  label: ReactNode;
  /** 可选计数徽标(0 也会显示;省略则不渲染徽标)。 */
  count?: number;
  /** 可选:透传到该标签按钮的 data-testid(省略则不渲染)。 */
  testId?: string;
}

interface Props {
  value: string;
  items: BkTabWidgetItem[];
  onChange: (id: string) => void;
  /** 分组的无障碍名称。 */
  ariaLabel: string;
  /** 尺寸档:base = 默认(13px) · lg = 大档(14px)。 */
  size?: 'base' | 'lg';
  /** 去掉上下留白(--flush),让标签条紧贴容器上缘。 */
  flush?: boolean;
  className?: string;
  /** 透传到根节点的 data-testid。 */
  testId?: string;
}

/**
 * 通用选项卡(bk-* 体系)。底部细线 + 文字标签的下划线式分页,可选计数徽标。
 * 受控:由 value / onChange 驱动。与 BkSegmentedControl(药丸滑块式)区分——
 * 这里是「全部 / 分类」式的筛选标签条。样式见 styles/bk-tabwidget.css。
 * 尺寸两档:base(13px,默认)/ lg(14px,--lg)。
 */
export function BkTabWidget({
  value,
  items,
  onChange,
  ariaLabel,
  size = 'base',
  flush = false,
  className,
  testId,
}: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState<'none' | 'left' | 'right' | 'both'>('none');

  // 溢出时按滚动位置切两侧淡出:right=还能右滑 / left=还能左滑 / both=两端都能。
  const updateFade = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 1) {
      setFade('none');
      return;
    }
    const atStart = el.scrollLeft <= 1;
    const atEnd = el.scrollLeft >= max - 1;
    setFade(atStart ? 'right' : atEnd ? 'left' : 'both');
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateFade();
    el.addEventListener('scroll', updateFade, { passive: true });
    // ResizeObserver 在 jsdom(单测)里不存在,守一下避免渲染崩。
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateFade);
      ro.observe(el);
    }
    return () => {
      el.removeEventListener('scroll', updateFade);
      ro?.disconnect();
    };
  }, [updateFade]);

  // 选项卡集合变化(分类增减/切换变体)后内容宽度变,重新评估溢出。
  useEffect(() => {
    updateFade();
  }, [items, updateFade]);

  return (
    <div
      ref={scrollRef}
      className={`bk-tabwidget${size === 'lg' ? ' bk-tabwidget--lg' : ''}${flush ? ' bk-tabwidget--flush' : ''}${className ? ` ${className}` : ''}`}
      role="tablist"
      aria-label={ariaLabel}
      data-testid={testId}
      data-fade={fade}
    >
      {items.map((item) => {
        const isActive = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-testid={item.testId}
            className={`bk-tabwidget__tab${isActive ? ' is-active' : ''}`}
            onClick={() => onChange(item.id)}
          >
            <span className="bk-tabwidget__label">{item.label}</span>
            {item.count !== undefined && (
              <span className="bk-tabwidget__count">{item.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
