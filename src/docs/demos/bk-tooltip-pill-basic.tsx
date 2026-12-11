import { Icon } from '@/bkdesign/components/Icon'

export default function BkTooltipPillBasicDemo() {
  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="bk-floating-pill bk-floating-pill--interactive bk-tooltip"
          data-tooltip="全局单例 BkTooltipLayer 自动进行视口防裁切定位"
        >
          <Icon name="sparkles" size={14} />
          悬停查看全局防裁切气泡
        </button>
        <span className="bk-floating-pill bk-floating-pill--sm bk-floating-pill--warn">
          2 项组件已更新
        </span>
      </div>

      <div className="flex w-full flex-col items-end gap-2.5">
        <div className="bk-bubble">
          帮我把 Blink 的 bkdesign 设计系统做成实时同步的液态玻璃交互文档站
        </div>
        <div className="bk-bubble bk-bubble--status">
          <Icon name="check-circle-16" size={16} />
          <span className="text-caption">已校验 34 个组件页面与双语注册表</span>
        </div>
      </div>
    </div>
  )
}
