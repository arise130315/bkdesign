export interface BkLoadingProps {
  /** 加载状态文案。 */
  label: string;
  /**
   * 尺寸档。默认双眼 34px，用于启动页、页面级中央加载；
   * `sm` 双眼 24px，用于内容区里的局部加载（如文件预览面板）——
   * 那里整页尺寸会压过内容本身。
   */
  size?: 'sm';
  /**
   * 颜色档，按加载件所在的底色选（Figma 675:22580）：
   * 默认 = 浅灰底，白眼白黑瞳孔；
   * `white` = 白底（卡片、弹窗、菜单）上，眼白换浅灰、瞳孔换深灰 —— 白眼白贴在白底上只剩两颗黑点；
   * `dark` = 深色底上，眼睛不变、文案反白。
   */
  tone?: 'white' | 'dark';
}

/**
 * Blink 通用加载组件：双眼动画 + 状态文案。
 *
 * 组件只负责统一视觉与状态播报；全屏覆盖、内容区居中、延时出现等布局或时序
 * 由使用方负责。样式见 styles/bk-loading.css。
 */
export function BkLoading({ label, size, tone }: BkLoadingProps) {
  const className = ['bk-loading', size ? `bk-loading--${size}` : '', tone ? `bk-loading--${tone}` : '']
    .filter(Boolean)
    .join(' ');
  return (
    <div className={className} role="status" aria-live="polite">
      <span className="bk-loading__eyes" aria-hidden="true" />
      <span className="bk-loading__label">{label}</span>
    </div>
  );
}
