import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkTooltipBasicDemo() {
  return (
    <GridBackdrop>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <BkGlassButton
          className="bk-tooltip"
          data-tooltip="上方弹出 · 贴近视口边缘时自动翻转防裁切"
          data-tooltip-placement="top"
        >
          上方提示
        </BkGlassButton>
        <BkGlassButton
          className="bk-tooltip"
          data-tooltip="下方弹出 · 支持鼠标悬停与键盘 Tab 聚焦"
          data-tooltip-placement="bottom"
        >
          下方提示
        </BkGlassButton>
        <BkIconBtn size="lg" pill icon="sparkles" aria-label="AI 辅助说明" tooltip="纯图标按钮内置防裁切悬浮提示" />
      </div>
    </GridBackdrop>
  )
}
