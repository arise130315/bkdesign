import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * 全局 bk-tooltip 层 —— 在 App 根挂一次即可。监听任意带 `.bk-tooltip[data-tooltip]`
 * 的元素的 hover / focus,把气泡 fixed 定位到 body:默认元素正下方居中,下方空间不足
 * 自动翻到上方;水平 clamp 到视口内、距边缘 ≥4px,所以**不会被贴边裁剪**。
 *
 * 纯 CSS ::after 做不到视口避让 / 上下翻转(感知不到边缘),故改 JS 测量定位。气泡样式
 * 见 styles/bk-tooltip.css 的 `.bk-tooltip-bubble`。BkIconBtn 等通用件自动带标记类。
 * 注:viewer-action 的旧 `[data-tooltip]::after` 走各自 CSS,不在本层管辖(无 .bk-tooltip)。
 */
const MARGIN = 4;
const GAP = 7;

type TipState = { text: string; rect: DOMRect; placement: 'top' | 'bottom' };

export function BkTooltipLayer() {
  const [state, setState] = useState<TipState | null>(null);
  const targetRef = useRef<Element | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);

  // 气泡渲染后测量自身尺寸,据「目标 rect + 视口」定位:下方优先、不足翻上、左右避让。
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!tip || !state) return;
    const r = state.rect;
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let top: number;
    if (state.placement === 'top') {
      // 优先上方;上方空间不足才翻到下方
      top = r.top - GAP - th;
      if (top < MARGIN) top = r.bottom + GAP;
    } else {
      // 默认下方;下方空间不足才翻到上方
      top = r.bottom + GAP;
      if (top + th > window.innerHeight - MARGIN) top = r.top - GAP - th;
    }
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - tw - MARGIN));
    tip.style.top = `${Math.round(top)}px`;
    tip.style.left = `${Math.round(left)}px`;
    tip.style.opacity = '1';
  }, [state]);

  useEffect(() => {
    const SEL = '.bk-tooltip[data-tooltip]';
    let suppressMouseover = false;
    let suppressTimer = 0;
    const hide = () => {
      if (!targetRef.current) return;
      targetRef.current = null;
      setState(null);
    };
    function onEnter(e: Event) {
      if (suppressMouseover) return;
      const el = (e.target as Element | null)?.closest?.(SEL) ?? null;
      if (!el || el === targetRef.current) return;
      if (e.type === 'focusin' && !el.matches(':focus-visible')) return;
      if (el.getAttribute('aria-expanded') === 'true') {
        hide();
        return;
      }
      const text = el.getAttribute('data-tooltip');
      if (!text) return;
      const placement = el.getAttribute('data-tooltip-placement') === 'top' ? 'top' : 'bottom';
      targetRef.current = el;
      setState({ text, rect: el.getBoundingClientRect(), placement });
    }
    function onLeave(e: Event) {
      const el = (e.target as Element | null)?.closest?.(SEL) ?? null;
      if (!el || el !== targetRef.current) return;
      // 仍停在同一元素内部(如移到按钮里的图标)不隐藏,避免边界抖动。
      const related = (e as MouseEvent & FocusEvent).relatedTarget as Node | null;
      if (related && el.contains(related)) return;
      hide();
    }
    // 窗口失活(OS 文件选择器/alt-tab)→ 清 tooltip,并短暂屏蔽 mouseover,
    // 防止对话框关闭时 Chromium 合成的 mouseover 把 tooltip 重新触发。
    function onWindowBlur() {
      hide();
      suppressMouseover = true;
    }
    function onWindowFocus() {
      clearTimeout(suppressTimer);
      suppressTimer = window.setTimeout(() => { suppressMouseover = false; }, 100);
    }
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);
    document.addEventListener('pointerdown', hide, true);
    document.addEventListener('click', hide, true);
    document.addEventListener('focusin', onEnter);
    document.addEventListener('focusout', onLeave);
    window.addEventListener('scroll', hide, true);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('focus', onWindowFocus);
    return () => {
      clearTimeout(suppressTimer);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      document.removeEventListener('pointerdown', hide, true);
      document.removeEventListener('click', hide, true);
      document.removeEventListener('focusin', onEnter);
      document.removeEventListener('focusout', onLeave);
      window.removeEventListener('scroll', hide, true);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('focus', onWindowFocus);
    };
  }, []);

  if (!state) return null;
  return createPortal(
    <div ref={tipRef} className="bk-tooltip-bubble" role="tooltip" style={{ opacity: 0 }}>
      {state.text}
    </div>,
    document.body,
  );
}
