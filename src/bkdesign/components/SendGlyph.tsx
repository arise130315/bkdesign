// 输入条发送钮里的那颗图标:待发送=箭头,发送中=转圈。
//
// 首页(HomeHero)与项目页(ChatComposer)共用同一颗 —— 两处的发送钮本就是同款
// 32px 深底圆钮 + 16px 箭头,发送中的表现也该一模一样。
//
// 转圈延时 0.6s 才显形,这期间继续显示箭头:首页带附件发送要等上传 + 建项目,
// 慢到用户以为按钮卡住;而空手发送常常几十毫秒就走完,立刻转圈只会闪一下。
// 延时复用 useDelayedLoadingVisible —— 加载视觉延时显形的统一去处。
import { Icon } from './Icon';
import { useDelayedLoadingVisible } from './Loading';

/** 发送钮的转圈显形延时。 */
const SEND_SPINNER_DELAY_MS = 600;

export function SendGlyph({ pending }: { pending: boolean }) {
  return pending ? <PendingGlyph /> : <Icon name="hero-submit" size={16} />;
}

/** 只在发送中挂载:卸载即重置计时,下一次发送重新从 0 开始算这 0.6s。 */
function PendingGlyph() {
  const spinning = useDelayedLoadingVisible(SEND_SPINNER_DELAY_MS);
  return spinning ? <Icon name="spinner" size={16} /> : <Icon name="hero-submit" size={16} />;
}
