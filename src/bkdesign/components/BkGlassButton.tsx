import {
  Children,
  cloneElement,
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  BkGlassSwap,
  type GlassMaterial,
  type GlassTempo,
} from '../lib/liquid-glass';

export type BkGlassButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export type BkGlassButtonTone = 'default' | 'brand' | 'danger';

export interface BkGlassButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children?: ReactNode;
  /** clear: 折射背后内容; tinted: 取按钮自身色彩(零快照开销,推荐用于平底面板)。 */
  material?: GlassMaterial;
  size?: BkGlassButtonSize;
  /** tinted 模式下的语义色档。 */
  tone?: BkGlassButtonTone;
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  tint?: number;
  /** 按住拖动时橡胶拉伸回弹(默认 true)。 */
  pull?: boolean;
  /** 将液态玻璃直接施加到唯一子元素(如 <a>)。 */
  asChild?: boolean;
  tempo?: GlassTempo;
}

/**
 * BkGlassButton — 液态玻璃按钮(Press 动词)。
 * 完整支持悬浮果冻微膨、按压点亮光晕、橡胶拖拽拉扯(PULL)、近邻融并(COHESION)
 * 与文案/图标变化时的逐字模糊浮现(BkGlassSwap)。返回 Promise 的 onClick 自动防重入。
 */
export const BkGlassButton = forwardRef<HTMLButtonElement, BkGlassButtonProps>(function BkGlassButton(
  {
    children,
    material = 'clear',
    size = 'md',
    tone = 'default',
    icon,
    iconPosition = 'end',
    tint,
    pull = true,
    asChild = false,
    tempo,
    className,
    type = 'button',
    disabled,
    onClick,
    ...rest
  },
  ref,
) {
  const [pending, setPending] = useState(false);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (pending || disabled) return;
    const res = onClick?.(e) as unknown;
    if (res && typeof (res as Promise<unknown>).then === 'function') {
      setPending(true);
      void Promise.resolve(res).finally(() => setPending(false));
    }
  };

  const classes = [
    'bk-glass-btn',
    `bk-glass-btn--${size}`,
    material === 'tinted' ? 'bk-glass-btn--tinted' : '',
    tone === 'brand' ? 'bk-glass-btn--brand' : '',
    tone === 'danger' ? 'bk-glass-btn--danger' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const renderContent = (label: ReactNode) => (
    <>
      <BkGlassLayer material={material} tint={tint} pull={pull} disabled={disabled} />
      {icon && iconPosition === 'start' ? <BkGlassSwap>{icon}</BkGlassSwap> : null}
      <BkGlassSwap>{label}</BkGlassSwap>
      {icon && iconPosition === 'end' ? <BkGlassSwap>{icon}</BkGlassSwap> : null}
    </>
  );

  if (asChild) {
    const child = Children.only(children) as ReactElement<{ className?: string; children?: ReactNode }>;
    return cloneElement(
      child,
      {
        ...rest,
        'data-glass-host': '',
        'data-bk-glass-native': '',
        'data-glass-tempo': tempo,
        className: [classes, child.props.className].filter(Boolean).join(' '),
      } as Record<string, unknown>,
      renderContent(child.props.children),
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || pending}
      aria-busy={pending || undefined}
      data-glass-host=""
      data-bk-glass-native=""
      data-glass-tempo={tempo}
      className={classes}
      onClick={handleClick}
      {...rest}
    >
      {renderContent(children)}
    </button>
  );
});
