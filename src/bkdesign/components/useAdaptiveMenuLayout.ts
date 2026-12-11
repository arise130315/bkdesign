import { useLayoutEffect, useState } from 'react';
import type { CSSProperties } from 'react';

const MENU_EDGE_INSET = 8;
const MENU_TRIGGER_GAP = 6;
const CLIPPING_OVERFLOW = new Set(['auto', 'clip', 'hidden', 'overlay', 'scroll']);

export type AdaptiveMenuPlacement = 'up' | 'down';

/** 横向自适应结果:平移多少、要不要压宽(null = 原宽放得下,不动)。 */
export interface AdaptiveMenuFit {
  shiftX: number;
  width: number | null;
}

/** 纵向(翻转 + 限高)与横向(纠偏 + 夹宽)合起来的一套浮层布局。 */
export interface AdaptiveMenuLayout extends AdaptiveMenuFit {
  placement: AdaptiveMenuPlacement;
  maxHeight: number | null;
}

const NO_FIT: AdaptiveMenuFit = { shiftX: 0, width: null };

interface ElementRef {
  current: HTMLElement | null;
}

export function getAdaptiveMenuLayout({
  triggerTop,
  triggerBottom,
  boundaryTop,
  boundaryBottom,
  menuHeight,
  preferredPlacement,
  triggerGap = MENU_TRIGGER_GAP,
}: {
  triggerTop: number;
  triggerBottom: number;
  boundaryTop: number;
  boundaryBottom: number;
  menuHeight: number;
  preferredPlacement: AdaptiveMenuPlacement;
  triggerGap?: number;
}): { placement: AdaptiveMenuPlacement; maxHeight: number } {
  const availableAbove = Math.max(
    0,
    triggerTop - triggerGap - (boundaryTop + MENU_EDGE_INSET),
  );
  const availableBelow = Math.max(
    0,
    boundaryBottom - MENU_EDGE_INSET - (triggerBottom + triggerGap),
  );
  const fallbackPlacement: AdaptiveMenuPlacement =
    preferredPlacement === 'up' ? 'down' : 'up';
  const preferredHeight =
    preferredPlacement === 'up' ? availableAbove : availableBelow;
  const fallbackHeight =
    fallbackPlacement === 'up' ? availableAbove : availableBelow;
  const placement =
    menuHeight <= preferredHeight
      ? preferredPlacement
      : menuHeight <= fallbackHeight || fallbackHeight > preferredHeight
        ? fallbackPlacement
        : preferredPlacement;
  return {
    placement,
    maxHeight: Math.floor(placement === 'up' ? availableAbove : availableBelow),
  };
}

/**
 * 放不下时该压成多宽:菜单按自己样式长出来的宽度超过「裁切边界减两侧安全区」才返回
 * 数字,够宽就返回 null(不动它的宽度)。
 */
export function getAdaptiveMenuWidthLimit({
  menuWidth,
  boundaryLeft,
  boundaryRight,
  edgeInset = MENU_EDGE_INSET,
}: {
  menuWidth: number;
  boundaryLeft: number;
  boundaryRight: number;
  edgeInset?: number;
}): number | null {
  const available = Math.floor(boundaryRight - boundaryLeft - edgeInset * 2);
  if (available <= 0) return null;
  return menuWidth > available ? available : null;
}

/**
 * 菜单某一侧探出裁切边界时要平移多少:左侧探出往右推、右侧探出往左拉,都在里面就是 0。
 * 传进来的应当是「夹宽之后」的盒子,否则算出来的位移会差一个被夹掉的宽度。
 */
export function getAdaptiveMenuShiftX({
  menuLeft,
  menuRight,
  boundaryLeft,
  boundaryRight,
  edgeInset = MENU_EDGE_INSET,
}: {
  menuLeft: number;
  menuRight: number;
  boundaryLeft: number;
  boundaryRight: number;
  edgeInset?: number;
}): number {
  const min = boundaryLeft + edgeInset;
  const max = boundaryRight - edgeInset;
  if (max <= min) return 0;
  if (menuLeft < min) return Math.round(min - menuLeft);
  if (menuRight > max) return Math.round(max - menuRight);
  return 0;
}

/**
 * 从 element 往上找所有会裁切的祖先,收成一个可见边界矩形(视口为底)。
 * 导出给模型菜单的二级面板用:它要决定往右弹还是往左弹,边界口径必须与主菜单同一套。
 */
export function menuBoundary(element: HTMLElement): {
  top: number;
  bottom: number;
  left: number;
  right: number;
} {
  let top = 0;
  let bottom = document.documentElement.clientHeight || window.innerHeight;
  let left = 0;
  let right = document.documentElement.clientWidth || window.innerWidth;
  let parent = element.parentElement;
  while (parent) {
    const style = window.getComputedStyle(parent);
    const rect = parent.getBoundingClientRect();
    if (CLIPPING_OVERFLOW.has(style.overflowY)) {
      top = Math.max(top, rect.top);
      bottom = Math.min(bottom, rect.bottom);
    }
    if (CLIPPING_OVERFLOW.has(style.overflowX)) {
      left = Math.max(left, rect.left);
      right = Math.min(right, rect.right);
    }
    parent = parent.parentElement;
  }
  return { top, bottom, left, right };
}

/**
 * 量一次「本来会长成什么样」再算横向纠偏。
 *
 * 夹宽之后盒子往哪边缩,取决于菜单自己是靠 left 还是靠 right 定位(over-constrained
 * 时还会有第三种结果),从计算样式上分不出来 —— 所以不猜:摘掉上一轮的夹宽与平移量到
 * 自然盒子,需要夹就夹一次再量,拿夹紧后的真实盒子算位移。两次读取都在 layout 副作用里
 * 同步做完,不会闪。
 */
function measureHorizontalFit(
  menu: HTMLElement,
  boundary: { left: number; right: number },
): AdaptiveMenuFit {
  const previous = {
    width: menu.style.width,
    minWidth: menu.style.minWidth,
    maxWidth: menu.style.maxWidth,
    translate: menu.style.translate,
  };
  // 快路径:还没下发过任何修正、且当前就在边界里(绝大多数菜单的常态)——
  // 只读一次矩形就走,省掉下面那两次「改样式再量」的强制回流(滚动时每帧都会走到这)。
  if (previous.width === '' && (previous.translate === '' || previous.translate === 'none')) {
    const rect = menu.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return NO_FIT;
    if (
      rect.left >= boundary.left + MENU_EDGE_INSET &&
      rect.right <= boundary.right - MENU_EDGE_INSET
    ) {
      return NO_FIT;
    }
  }
  // 只撤掉上一轮自己下发的行内值(置空 = 交还给样式表),不能写 'none'/'0' —— 那会连
  // 菜单自己 CSS 里的宽度约束一起废掉,量出来的就不是它本该长成的样子。
  menu.style.width = '';
  menu.style.minWidth = '';
  menu.style.maxWidth = '';
  menu.style.translate = '';
  const natural = menu.getBoundingClientRect();
  if (natural.width === 0 && natural.height === 0) {
    // 没有布局(测试环境 / 还没显形):量不出东西,别凭 0 尺寸推出一个假位移
    menu.style.width = previous.width;
    menu.style.minWidth = previous.minWidth;
    menu.style.maxWidth = previous.maxWidth;
    menu.style.translate = previous.translate;
    return NO_FIT;
  }
  const width = getAdaptiveMenuWidthLimit({
    menuWidth: natural.width,
    boundaryLeft: boundary.left,
    boundaryRight: boundary.right,
  });
  if (width !== null) {
    // 与 adaptiveMenuStyle 下发的一组值一致:钉死宽度,并放开场景自己的 min/max-width
    // (CSS 里 min-width 天生赢 width,不放开就压不下去)。
    menu.style.width = `${width}px`;
    menu.style.minWidth = '0';
    menu.style.maxWidth = 'none';
  }
  const box = width === null ? natural : menu.getBoundingClientRect();
  const shiftX = getAdaptiveMenuShiftX({
    menuLeft: box.left,
    menuRight: box.right,
    boundaryLeft: boundary.left,
    boundaryRight: boundary.right,
  });
  menu.style.width = previous.width;
  menu.style.minWidth = previous.minWidth;
  menu.style.maxWidth = previous.maxWidth;
  menu.style.translate = previous.translate;
  return { shiftX, width };
}

/**
 * 把布局结果写成行内样式:限高/夹宽走 .bk-menu--adaptive 认的令牌,横向纠偏走
 * `translate`(与 .bk-menu 入场动画用的 `transform` 是两个属性,互不覆盖)。
 * 没有需要下发的值就返回 undefined,菜单保持原样。
 */
export function adaptiveMenuStyle(
  layout: Partial<AdaptiveMenuLayout> | null,
): CSSProperties | undefined {
  if (!layout) return undefined;
  const style: Record<string, string> = {};
  if (layout.maxHeight != null) {
    style['--bk-adaptive-menu-max-height'] = `${layout.maxHeight}px`;
  }
  if (layout.width != null) {
    // 压宽是「再窄也得让人看全」的兜底:钉死宽度并放开场景自己的 min/max-width,
    // 否则 min-width 会赢过来、菜单照样探出容器。
    style.width = `${layout.width}px`;
    style.minWidth = '0';
    style.maxWidth = 'none';
  }
  if (layout.shiftX) style.translate = `${layout.shiftX}px`;
  return Object.keys(style).length > 0 ? (style as CSSProperties) : undefined;
}

function sameFit(a: AdaptiveMenuFit, b: AdaptiveMenuFit): boolean {
  return a.shiftX === b.shiftX && a.width === b.width;
}

/**
 * 只做横向自适应的浮层:菜单探出裁切容器时先平移回来,实在放不下再夹宽。
 * 给那些「不能上下翻转」的浮层用(比如顶栏里的分享/导出面板,翻上去就出界了)。
 */
export function useAdaptiveMenuHorizontalFit({
  open,
  menuRef,
  contentKey = null,
}: {
  open: boolean;
  menuRef: ElementRef;
  contentKey?: string | number | boolean | null;
}): AdaptiveMenuFit {
  const [fit, setFit] = useState<AdaptiveMenuFit>(NO_FIT);

  useLayoutEffect(() => {
    if (!open) {
      setFit((current) => (sameFit(current, NO_FIT) ? current : NO_FIT));
      return;
    }
    const updateFit = () => {
      const menu = menuRef.current;
      if (!menu) return;
      const next = measureHorizontalFit(menu, menuBoundary(menu));
      setFit((current) => (sameFit(current, next) ? current : next));
    };
    updateFit();
    window.addEventListener('resize', updateFit);
    document.addEventListener('scroll', updateFit, true);
    return () => {
      window.removeEventListener('resize', updateFit);
      document.removeEventListener('scroll', updateFit, true);
    };
  }, [contentKey, menuRef, open]);

  return fit;
}

export function useAdaptiveMenuLayout({
  open,
  preferredPlacement,
  wrapRef,
  triggerRef,
  menuRef,
  contentKey = null,
  triggerGap = MENU_TRIGGER_GAP,
  menuHeightLimit = null,
}: {
  open: boolean;
  preferredPlacement: AdaptiveMenuPlacement;
  wrapRef: ElementRef;
  triggerRef: ElementRef;
  menuRef: ElementRef;
  contentKey?: string | number | boolean | null;
  triggerGap?: number;
  menuHeightLimit?: number | null;
}): AdaptiveMenuLayout {
  const [layout, setLayout] = useState<AdaptiveMenuLayout>({
    placement: preferredPlacement,
    maxHeight: null,
    ...NO_FIT,
  });

  useLayoutEffect(() => {
    if (!open) return;
    const updateMenuLayout = () => {
      const wrap = wrapRef.current;
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!wrap || !trigger || !menu) return;
      const triggerRect = trigger.getBoundingClientRect();
      const boundary = menuBoundary(wrap);
      const borderHeight = Math.max(0, menu.offsetHeight - menu.clientHeight);
      const naturalMenuHeight = menu.scrollHeight + borderHeight;
      const vertical = getAdaptiveMenuLayout({
        triggerTop: triggerRect.top,
        triggerBottom: triggerRect.bottom,
        boundaryTop: boundary.top,
        boundaryBottom: boundary.bottom,
        menuHeight:
          menuHeightLimit === null
            ? naturalMenuHeight
            : Math.min(naturalMenuHeight, menuHeightLimit),
        preferredPlacement,
        triggerGap,
      });
      const next: AdaptiveMenuLayout = {
        ...vertical,
        ...measureHorizontalFit(menu, boundary),
      };
      setLayout((current) =>
        current.placement === next.placement &&
        current.maxHeight === next.maxHeight &&
        sameFit(current, next)
          ? current
          : next,
      );
    };
    updateMenuLayout();
    window.addEventListener('resize', updateMenuLayout);
    document.addEventListener('scroll', updateMenuLayout, true);
    return () => {
      window.removeEventListener('resize', updateMenuLayout);
      document.removeEventListener('scroll', updateMenuLayout, true);
    };
  }, [
    contentKey,
    menuHeightLimit,
    menuRef,
    open,
    preferredPlacement,
    triggerGap,
    triggerRef,
    wrapRef,
  ]);

  return layout;
}
