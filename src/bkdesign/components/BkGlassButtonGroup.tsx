import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type FocusEvent,
  type HTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from 'react';
import {
  BkGlassLayer,
  BkGlassPopupAnchor,
  BkGlassPopupContext,
  BkGlassReveal,
  BkGlassSwap,
  GLASS_REVEAL,
  followGlass,
  useBkGlassEnabled,
  type GlassMaterial,
  type GlassPopup,
  type GlassTempo,
} from '../lib/liquid-glass';

type GroupCtx = {
  rootRef: React.RefObject<HTMLDivElement | null>;
  orientation: 'horizontal' | 'vertical';
  size: 'sm' | 'md' | 'lg';
};

const GlassGroupContext = createContext<GroupCtx | null>(null);
const STACKED_OPTICS = { shadowOffset: 0.32, shadowSoftness: 0.95 };
const TOUCH_HOLD = 1200;

/** 当前子控件是否位于 BkGlassButtonGroup 共享玻璃胶囊内（用于自动抑制嵌套第二层玻璃）。 */
export function useInGlassButtonGroup(): boolean {
  return useContext(GlassGroupContext) !== null;
}

export interface BkGlassButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  /** clear: 清透折射玻璃(默认); tinted: 取自身背景色。 */
  material?: GlassMaterial;
  size?: 'sm' | 'md' | 'lg';
  orientation?: 'horizontal' | 'vertical';
  tint?: number;
  disabled?: boolean;
  tempo?: GlassTempo;
  /** 可选:直接挂接 Liquid Glass Popup 锚点,使组内下拉菜单从按钮组本体液态融合展开。 */
  popup?: GlassPopup | null;
}

/**
 * BkGlassButtonGroup — 共享玻璃体按钮组(Share 动词)。
 * 100% 复刻 bilalgursen/liquid-glass GlassButtonGroup:
 * - 多个相关操作共享一整块液态玻璃透镜:鼠标指到其中任意一项,整个玻璃体同步微膨;
 * - 嵌套 BkGlassButtonGroup 自动成为有间距的独立玻璃分簇(如 [←] [归档 | 举报] [⋯]);
 * - 放入 BkGlassDropdownMenu / BkGlassMenu 内部时,整组玻璃直接成为弹层锚点,下拉菜单从按钮组本体融合长出;
 * - 子项传 `reveal` 时悬停/键盘聚焦自动从图标平滑展露文字并带动玻璃体跟随伸缩(`followGlass`)。
 */
export function BkGlassButtonGroup({
  children,
  material = 'clear',
  size = 'md',
  orientation = 'horizontal',
  tint,
  disabled,
  tempo,
  popup: popupProp,
  className,
  ...rest
}: BkGlassButtonGroupProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contextPopup = useContext(BkGlassPopupContext);
  const popup = popupProp ?? contextPopup;
  const glassEnabled = useBkGlassEnabled();
  const vertical = orientation === 'vertical';

  // 嵌套按钮组:外层仅作间距排布,每个子组保持各自独立玻璃体
  const hasNestedGroup = Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === BkGlassButtonGroup,
  );
  if (hasNestedGroup) {
    return (
      <div
        role="toolbar"
        aria-orientation={orientation}
        data-glass-tempo={tempo}
        className={[
          'bk-glass-group-cluster',
          vertical ? 'bk-glass-group-cluster--vertical' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {children}
      </div>
    );
  }

  return (
    <GlassGroupContext.Provider value={{ rootRef, orientation, size }}>
      <div
        ref={rootRef}
        role="group"
        aria-disabled={disabled || undefined}
        data-bk-glass-group=""
        data-glass-host={glassEnabled ? '' : undefined}
        data-bk-glass-native={glassEnabled ? '' : undefined}
        data-glass-fill={popup && material === 'tinted' ? '' : undefined}
        data-glass-tempo={tempo}
        data-orientation={orientation}
        className={[
          'bk-glass-group',
          `bk-glass-group--${size}`,
          vertical ? 'bk-glass-group--vertical' : '',
          material === 'tinted' ? 'bk-glass-group--tinted' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {glassEnabled ? (
          popup ? (
            <BkGlassPopupAnchor popup={popup} />
          ) : (
            <BkGlassLayer
              material={material}
              tint={tint}
              swell={!disabled}
              pull={false}
              disabled={disabled}
              optics={vertical ? STACKED_OPTICS : undefined}
            />
          )
        ) : null}
        {children}
      </div>
    </GlassGroupContext.Provider>
  );
}

export interface BkGlassButtonGroupItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  /** 悬停/聚焦或显式开启时从图标平滑展开出文字(BkGlassReveal)。 */
  reveal?: string;
  revealed?: boolean;
  keepIcon?: boolean;
}

export function BkGlassButtonGroupItem({
  children,
  icon,
  reveal,
  revealed,
  keepIcon = true,
  className,
  type = 'button',
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...rest
}: BkGlassButtonGroupItemProps) {
  const ctx = useContext(GlassGroupContext);
  const [open, setOpen] = useState(false);
  const timerRef = useRef(0);
  const shown = revealed ?? open;

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const turn = (el: Element, next: boolean, delay = 0) => {
    window.clearTimeout(timerRef.current);
    const go = () => {
      setOpen(next);
      const host = el.closest('[role="toolbar"]') ?? ctx?.rootRef.current ?? el.closest('[data-glass-host]') ?? el;
      followGlass(host);
    };
    if (delay > 0) {
      timerRef.current = window.setTimeout(go, delay);
    } else {
      go();
    }
  };

  useEffect(() => {
    if (reveal && revealed !== undefined && ctx?.rootRef.current) {
      followGlass(ctx.rootRef.current);
    }
  }, [revealed, reveal, ctx]);

  return (
    <button
      type={type}
      aria-label={rest['aria-label'] ?? reveal}
      className={['bk-glass-group__item', reveal ? GLASS_REVEAL : '', className].filter(Boolean).join(' ')}
      onPointerEnter={(e: PointerEvent<HTMLButtonElement>) => {
        onPointerEnter?.(e);
        if (reveal !== undefined && revealed === undefined) turn(e.currentTarget, true);
      }}
      onPointerLeave={(e: PointerEvent<HTMLButtonElement>) => {
        onPointerLeave?.(e);
        if (reveal !== undefined && revealed === undefined) {
          turn(e.currentTarget, false, e.pointerType === 'touch' ? TOUCH_HOLD : 0);
        }
      }}
      onFocus={(e: FocusEvent<HTMLButtonElement>) => {
        onFocus?.(e);
        if (reveal !== undefined && revealed === undefined && e.currentTarget.matches(':focus-visible')) {
          turn(e.currentTarget, true);
        }
      }}
      onBlur={(e: FocusEvent<HTMLButtonElement>) => {
        onBlur?.(e);
        if (reveal !== undefined && revealed === undefined) turn(e.currentTarget, false);
      }}
      {...rest}
    >
      {reveal !== undefined ? (
        <BkGlassReveal word={reveal} shown={shown} keep={keepIcon}>
          {icon ?? children}
        </BkGlassReveal>
      ) : (
        <>
          {icon ? <BkGlassSwap>{icon}</BkGlassSwap> : null}
          {children ? <BkGlassSwap>{children}</BkGlassSwap> : null}
        </>
      )}
    </button>
  );
}

export function BkGlassButtonGroupSeparator({ className }: { className?: string }) {
  const ctx = useContext(GlassGroupContext);
  const vertical = ctx?.orientation === 'vertical';
  return (
    <span
      role="separator"
      aria-orientation={vertical ? 'horizontal' : 'vertical'}
      aria-hidden
      className={['bk-glass-group__sep', vertical ? 'bk-glass-group__sep--h' : '', className]
        .filter(Boolean)
        .join(' ')}
    />
  );
}

export function BkGlassButtonGroupText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={['bk-glass-group__text', className].filter(Boolean).join(' ')}>{children}</span>;
}
