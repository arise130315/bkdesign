// 通用语义状态标签(Figma 605:10841)。
//
// 用它报「这东西现在是什么状态」——错误 / 成功 / 警告 / 中性提醒;
// 品牌档(brand)不报好坏,只做强调性的计数 / 标记(如提醒组卡上的「3 条」)。
// 不要拿它做分类标签或筛选控件(那是 .bk-chip),也不要拿它做整块异常
// 提醒(那是 BkNotice)。
import type { ReactNode } from 'react';

/**
 * 中性提醒 = info(设计稿里的「中性」档,蓝色系);
 * neutral = 不带情绪的灰档,报「这东西现在还没到可用状态」这类事实
 * (如「待开放」),不该被读成成功/警告。
 * brand = 品牌紫档,不带好坏含义的强调标记(计数等)。
 */
export type BkStatusTone = 'error' | 'success' | 'warning' | 'info' | 'neutral' | 'brand';

/** 设计稿只出了这两档:`md` 24px(默认)、`sm` 20px。 */
export type BkStatusSize = 'sm' | 'md';

export function BkStatus({
  tone,
  size = 'md',
  dot = false,
  className,
  role,
  title,
  testId,
  onClick,
  pressed,
  tooltip,
  children,
}: {
  tone: BkStatusTone;
  size?: BkStatusSize;
  /** 文字前的状态圆点,跟随语义档取色。 */
  dot?: boolean;
  className?: string;
  /** 需要播报时传 'status' / 'alert';默认不播报(标签通常挨着已可读的内容)。 */
  role?: 'status' | 'alert';
  title?: string;
  testId?: string;
  /**
   * 传了就渲染成按钮,只给两种场景:这枚标签**本身**是那个开关(设置页「已配置 ⇄ 已停用」),
   * 或打开这枚标签所指的内容(看板抽屉的「需求原文」,和同排状态标签同款,2026-11-12 本人定)。
   * 标签形态的其它动作仍走 .bk-chip--action。
   */
  onClick?: () => void;
  /** 可交互档的按下语义(aria-pressed);仅在 onClick 存在时有意义。 */
  pressed?: boolean;
  /** 悬浮提示:纯状态标签变成控件后,必须说清「点一下会发生什么」。 */
  tooltip?: string;
  children: ReactNode;
}) {
  const interactive = typeof onClick === 'function';
  const cls = [
    'bk-status',
    `bk-status--${tone}`,
    size === 'sm' ? 'bk-status--sm' : '',
    interactive ? 'bk-status--interactive' : '',
    interactive && tooltip ? 'bk-tooltip' : '',
    className ?? '',
  ].filter(Boolean).join(' ');
  const shared = {
    className: cls,
    ...(role ? { role } : {}),
    ...(title ? { title } : {}),
    ...(testId ? { 'data-testid': testId } : {}),
  };
  const inner = (
    <>
      {dot ? <span className="bk-status__dot" aria-hidden /> : null}
      {children}
    </>
  );
  if (interactive) {
    return (
      <button
        type="button"
        {...shared}
        {...(tooltip ? { 'data-tooltip': tooltip } : {})}
        {...(typeof pressed === 'boolean' ? { 'aria-pressed': pressed } : {})}
        onClick={onClick}
      >
        {inner}
      </button>
    );
  }
  return <span {...shared}>{inner}</span>;
}
