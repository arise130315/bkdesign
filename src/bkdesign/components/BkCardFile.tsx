import type { ButtonHTMLAttributes, ReactNode } from 'react';

/**
 * BkCardFile — Blink 通用文件 / 模版卡片。
 *
 * 标准来源:首页「预设模版」卡。结构为「预览区(132 高)+ 标题(单行)
 * + 描述(两行截断)」。视觉(描边 / 圆角 / 投影 / hover 态)统一在
 * styles/card.css 的 `.bk-card-file` 里。
 *
 * 外层定位 / 宽度(如横向滚动条里的固定宽、scroll-snap)由调用方通过
 * `className` 传入,组件本身不关心摆放位置。
 */
export interface BkCardFileProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'type'> {
  /** 预览区内容:图片 / iframe / 自定义节点。 */
  preview: ReactNode;
  /** 标题(单行省略)。 */
  title: ReactNode;
  /** 描述(两行截断)。 */
  description: ReactNode;
  /** 选中态(等同 hover 视觉)。 */
  active?: boolean;
  /** 处理中:整卡半透明。 */
  pending?: boolean;
}

export function BkCardFile({
  preview,
  title,
  description,
  active = false,
  pending = false,
  className,
  ...rest
}: BkCardFileProps) {
  const classes = [
    'bk-card',
    'bk-card-file',
    active ? 'is-active' : '',
    pending ? 'is-pending' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} {...rest}>
      <span className="bk-card-file__preview" aria-hidden>
        {preview}
      </span>
      <span className="bk-card-file__body">
        <span className="bk-card-file__title">{title}</span>
        <span className="bk-card-file__desc">{description}</span>
      </span>
    </button>
  );
}
