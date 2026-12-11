import type { HTMLAttributes, ReactNode } from 'react';

export interface BkNoticeProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> {
  /** 14px / 22px 的提示标题。 */
  title: ReactNode;
  /** 12px / 20px 的补充说明。 */
  description: ReactNode;
  /** 右下角操作区；按钮由使用方组合现有 .bk-button。 */
  actions?: ReactNode;
  /** 错误用 alert，其余提醒默认用 status。 */
  role?: 'status' | 'alert';
  /** 色调:块级错误 / 警示卡走 error / warning(2026-08-27 批5 收编红底错误条)。 */
  tone?: 'neutral' | 'error' | 'warning';
}

/**
 * 异常与提醒通用卡片。视觉规格来自 Figma「异常弹窗」503:6752；组件只负责
 * 外壳、标题/说明层级和右下操作区,不替业务判断错误级别或操作行为。
 */
export function BkNotice({
  title,
  description,
  actions,
  role = 'status',
  tone = 'neutral',
  className,
  ...rest
}: BkNoticeProps) {
  return (
    <section
      className={[
        'bk-notice',
        actions ? '' : 'bk-notice--no-actions',
        tone === 'neutral' ? '' : `bk-notice--${tone}`,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      {...rest}
    >
      <div className="bk-notice__copy">
        <div className="bk-notice__title">{title}</div>
        <div className="bk-notice__description">{description}</div>
      </div>
      {actions ? <div className="bk-notice__actions">{actions}</div> : null}
    </section>
  );
}

/** 行内提醒的语义档;中性走 text-secondary,其余走对应状态色。 */
export type BkNoticeTone = 'neutral' | 'success' | 'warning' | 'error';

export interface BkNoticeInlineProps
  extends Omit<HTMLAttributes<HTMLParagraphElement>, 'children' | 'role'> {
  tone?: BkNoticeTone;
  /** 错误用 alert,其余提醒默认用 status。 */
  role?: 'status' | 'alert';
  children: ReactNode;
}

/**
 * BkNotice 的轻量行内变体:一句话状态反馈(「测试中…」「连接失败:xxx」),
 * 贴在操作行里、跟着按钮走,所以去掉卡壳与内距,只保留语义色和会换行的正文。
 *
 * 什么时候用它、什么时候用 .bk-status:一句话 → 这里;一个词的短标签 → .bk-status。
 */
export function BkNoticeInline({
  tone = 'neutral',
  role = 'status',
  className,
  children,
  ...rest
}: BkNoticeInlineProps) {
  return (
    <p
      className={[
        'bk-notice-inline',
        tone === 'neutral' ? '' : `bk-notice-inline--${tone}`,
        className,
      ].filter(Boolean).join(' ')}
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      {...rest}
    >
      {children}
    </p>
  );
}
