import { BkGlassActionButton } from '@/bkdesign/components/BkGlassActionButton'

export default function BkActionButtonBasicDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <BkGlassActionButton
        tone="brand"
        pendingLabel="发布中…"
        successLabel="已发布"
        resetAfter={2200}
        onAction={() => new Promise((resolve) => setTimeout(resolve, 900))}
      >
        发布组件版本
      </BkGlassActionButton>
      <BkGlassActionButton
        material="clear"
        pendingLabel="同步中…"
        successLabel="已同步"
        resetAfter={2200}
        onAction={() => new Promise((resolve) => setTimeout(resolve, 800))}
      >
        同步设计令牌
      </BkGlassActionButton>
    </div>
  )
}
