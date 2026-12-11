import { BkGlassCard } from '@/bkdesign/components/BkGlassCard'
import { BkStatus } from '@/bkdesign/components/BkStatus'

export default function BkAutoComponentDemo() {
  return (
    <BkGlassCard className="flex max-w-[360px] flex-col items-start gap-2.5 p-5">
      <BkStatus tone="brand" dot>
        自动同步新组件
      </BkStatus>
      <p className="text-[13px] leading-relaxed text-muted-foreground">
        该组件由 Blink `sync-bkdesign.ts` 从主仓新增源码自动扫描收录，API 属性表与源码快照已实时对齐。
      </p>
    </BkGlassCard>
  )
}
