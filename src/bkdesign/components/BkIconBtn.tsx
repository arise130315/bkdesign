import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { useGlassButtonGroupSize, useInGlassButtonGroup } from './BkGlassButtonGroup';
import {
  BkGlassLayer,
  BkGlassPopupAnchor,
  useBkGlassEnabled,
  type GlassPopup,
} from '../lib/liquid-glass';

export type BkIconBtnSize = 'xs' | 'sm' | 'md' | 'lg';
export type BkIconBtnVariant = 'ghost' | 'outline' | 'hairline';

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** 图标名(走 Icon 集,currentColor 跟随按钮 color)。省略时渲染 children 作自定义图形。 */
  icon?: IconName;
  /** 自定义图形(自绘 svg / 字符),仅在不传 icon 时生效;尺寸由使用方自控。 */
  children?: ReactNode;
  /** 无障碍名称:必填,描述按钮功能(如「删除」),供屏幕阅读器朗读。 */
  'aria-label': string;
  /** 尺寸档(同名同高):xs 24 / sm 28(默认,最常用)/ md 32 / lg 40。 */
  size?: BkIconBtnSize;
  /** 配色变体:独立单图标按钮(sm/md/lg)默认走 hairline 液态玻璃圆钮(同输入条 +/⚡);
   *  xs 内嵌微钮、BkGlassButtonGroup 内子钮或显式传 ghost 时保持轻浅透明无嵌套玻璃;
   *  outline 保留兼容(实底 + 次级图标色)。 */
  variant?: BkIconBtnVariant;
  /** 全圆(药丸,与 bk-button--pill 同名同义):方钮变正圆。2026-08-26 拍板为输入条圆钮引入。 */
  pill?: boolean;
  /** 悬浮提示文字(bk-tooltip 气泡)。省略则回落到 title。 */
  tooltip?: string;
  /** 可选:挂接 Liquid Glass Popup 锚点(用于 + 菜单等下拉按钮,展开时从按钮本体融合长出菜单)。 */
  glassPopup?: GlassPopup | null;
  /** 是否挂载 WebGL2 玻璃层(默认 true;卡片隐藏态悬停按钮可传 false 实现按需激活、零空闲/重渲染开销)。 */
  glass?: boolean;
}

/** 各尺寸档对应的图标边长(px):xs/sm/md 16,lg 18。 */
const ICON_SIZE: Record<BkIconBtnSize, number> = {
  xs: 16,
  sm: 16,
  md: 16,
  lg: 18,
};

/**
 * 通用图标按钮(bk-* 体系)。纯图标、无文案,故 aria-label 在类型层强制必填以保可达性。
 * hover / focus 自带 bk-tooltip 气泡(文字取 tooltip,缺省回落 title;原生 title 不再
 * 输出,避免与气泡重复)。激活态传 aria-pressed;浮层展开传 aria-expanded。
 *
 * 严格遵循 macOS Liquid Glass 规范(2026-12-11):
 * - 独立单图标按钮(sm / md / lg)默认采用 hairline 圆形液态玻璃按钮(clear 边缘折射 +
 *   hover 微膨 + 光标跟随高光 + 拖拽橡胶回弹 + icon-primary 深图标);
 * - 置于 BkGlassButtonGroup 内时自动共享父级玻璃胶囊、不嵌套第二层玻璃;
 * - xs 内嵌微钮及显式 variant="ghost"(搜索框清除、浮动工具条内部钮等)保持轻盈透明。
 * 样式见 styles/bk-icon-btn.css。
 */
export const BkIconBtn = forwardRef<HTMLButtonElement, Props>(function BkIconBtn({
  icon,
  children,
  size: sizeProp,
  variant,
  pill,
  className,
  type = 'button',
  tooltip,
  title,
  disabled,
  glassPopup,
  glass = true,
  ...rest
}: Props, ref) {
  const inGlassGroup = useInGlassButtonGroup();
  const groupSize = useGlassButtonGroupSize();
  const size: BkIconBtnSize = sizeProp ?? groupSize ?? 'sm';
  const resolvedVariant: BkIconBtnVariant = inGlassGroup
    ? 'ghost'
    : (variant ?? (size === 'xs' ? 'ghost' : 'hairline'));
  const glassEnabled = useBkGlassEnabled() && glass;
  const usePopup = glassEnabled && !inGlassGroup && Boolean(glassPopup);
  const useGlass = glassEnabled && (resolvedVariant === 'outline' || resolvedVariant === 'hairline');
  const tip = tooltip ?? title;
  const glyph = icon ? <Icon name={icon} size={ICON_SIZE[size]} /> : children;
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      data-bk-glass-native={useGlass || usePopup ? '' : undefined}
      data-glass-host={useGlass || usePopup ? '' : undefined}
      className={[
        'bk-icon-btn',
        resolvedVariant === 'ghost' ? '' : `bk-icon-btn--${resolvedVariant}`,
        `bk-icon-btn--${size}`,
        pill ? 'bk-icon-btn--pill' : '',
        tip ? 'bk-tooltip' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      data-tooltip={tip || undefined}
      {...rest}
    >
      {usePopup && glassPopup ? (
        <BkGlassPopupAnchor popup={glassPopup} />
      ) : useGlass ? (
        <BkGlassLayer material="clear" pull={!disabled} disabled={disabled} />
      ) : null}
      {usePopup ? <span className="bk-glass-popup-trigger-content">{glyph}</span> : glyph}
    </button>
  );
});
