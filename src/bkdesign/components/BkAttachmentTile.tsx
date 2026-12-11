import { translate } from '../i18n';
// 通用附件瓦片(自研 bk-* 通用件)—— 56×56 方瓦,统一首页 / 对话框两个指令输入框
// 的附件外观(Figma node 274:7512)。文件显示扩展名标签,图片显示缩略图;hover/focus
// 右上角浮出关闭按钮,整瓦挂 .bk-tooltip 显示本地路径(全局 BkTooltipLayer 定位)。
// 状态(normal/hover/pressed/选中)走 CSS,见 styles/bk-attachment-tile.css。
import { Icon } from './Icon';

export interface BkAttachmentTileProps {
  /** 'image' 显示缩略图(需 imageUrl);否则显示扩展名标签。 */
  kind: 'image' | 'file';
  /** 非图片文件中央显示的扩展名标签,如 "md" / "zip"。 */
  label: string;
  /** 图片附件的缩略图地址(File→objectURL 或项目内 raw URL)。 */
  imageUrl?: string | null;
  /** 完整本地路径 —— hover 时作为全局工具提示显示。 */
  path: string;
  /** 无障碍文件名。 */
  name: string;
  /** 移除该附件。不传则不渲染移除按钮(如只读的已发送消息)。 */
  onRemove?: () => void;
  /** 点击瓦片主体(如图片打开预览);不传则主体不可聚焦、纯展示。 */
  onActivate?: () => void;
  /** 关闭按钮无障碍标签。 */
  removeLabel?: string;
  testId?: string;
}

export function BkAttachmentTile({
  kind,
  label,
  imageUrl,
  path,
  name,
  onRemove,
  onActivate,
  removeLabel = translate('ui.BkAttachmentTile.removeAttachment'),
  testId,
}: BkAttachmentTileProps) {
  const showImage = kind === 'image' && Boolean(imageUrl);
  const body = showImage ? (
    <img className="bk-attachment-tile__thumb" src={imageUrl ?? ''} alt="" draggable={false} />
  ) : (
    <span className="bk-attachment-tile__ext">{label}</span>
  );
  return (
    <div
      className={`bk-attachment-tile bk-attachment-tile--${kind} bk-tooltip`}
      data-tooltip={path}
      data-tooltip-placement="top"
      data-testid={testId}
    >
      {onActivate ? (
        <button
          type="button"
          className="bk-attachment-tile__body"
          onClick={onActivate}
          aria-label={name}
        >
          {body}
        </button>
      ) : (
        <span className="bk-attachment-tile__body" aria-label={name} role="img">
          {body}
        </span>
      )}
      {onRemove ? (
        <button
          type="button"
          className="bk-attachment-tile__remove"
          onClick={onRemove}
          aria-label={removeLabel}
        >
          <Icon name="close" size={10} />
        </button>
      ) : null}
    </div>
  );
}
