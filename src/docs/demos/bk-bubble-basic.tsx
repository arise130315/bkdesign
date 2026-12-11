import { Icon } from '@/bkdesign/components/Icon'

export default function BkBubbleBasicDemo() {
  return (
    <div className="flex w-full max-w-[440px] flex-col items-end gap-2.5">
      <div className="bk-bubble">
        帮我把 Blink 的 bkdesign 设计系统做成实时同步的液态玻璃交互文档站
      </div>
      <div className="bk-bubble bk-bubble--compact">
        保持零第三方 UI 库依赖，所有颜色走语义令牌
      </div>
      <div className="bk-bubble bk-bubble--status">
        <Icon name="check-circle-16" size={16} />
        <span className="text-caption">已校验全部组件页面与双语注册表</span>
      </div>
    </div>
  )
}
