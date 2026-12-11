import { useEffect } from 'react';
import { startBkGlassBridge, useBkGlassEnabled } from '../lib/liquid-glass';

/**
 * BkGlassBridge — 根级液态玻璃桥接器(挂在 App.tsx,紧邻 BkTooltipLayer)。
 *
 * 将 WebGL2 Liquid Glass 引擎按 docs/layout.md 规则自动覆写到 Blink 既有
 * `.bk-button` / `.bk-composer` / `.bk-dock` / `.bk-dialog` / `.bk-menu` /
 * `.bk-search-box` / 悬浮胶囊控件上:
 * - 平底控件走 `tinted`(零页面快照、零滚动开销);
 * - 悬浮层走 `clear`(完整折射+磨砂+光晕);
 * - 关闭液态玻璃开关或启用系统「降低透明度」时自动彻底卸载画布并恢复实心界面。
 */
export function BkGlassBridge() {
  const glassEnabled = useBkGlassEnabled();

  useEffect(() => {
    if (!glassEnabled) return;
    const controller = startBkGlassBridge(document.body);
    return () => {
      controller.dispose();
    };
  }, [glassEnabled]);

  return null;
}
