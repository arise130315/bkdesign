import { useState } from 'react'

import { BkLoading } from '@/bkdesign/components/BkLoading'
import { Icon } from '@/bkdesign/components/Icon'
import { StepBar } from '@/bkdesign/components/StepBar'

export default function BkLoadingStepBasicDemo() {
  const [open, setOpen] = useState(true)
  const [executing, setExecuting] = useState(true)

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-border bg-surface px-6 py-4">
        <BkLoading label="正在编译着色器…" tone="white" />
        <BkLoading label="同步清单" size="sm" tone="white" />
      </div>

      <div className="w-full rounded-2xl border border-border bg-surface px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-micro text-muted-foreground">对话流过程步骤条 · StepBar</span>
          <button
            type="button"
            className="bk-button bk-button--ghost bk-button--sm"
            onClick={() => setExecuting((v) => !v)}
          >
            {executing ? '切换为已完成' : '恢复扫光执行态'}
          </button>
        </div>
        <StepBar
          icon={<Icon name="sparkles" size={16} />}
          label={executing ? '正在同步 35 个 Bk* 组件与 42 份样式表…' : '已完成 BKDesign 组件快照同步'}
          executing={executing}
          open={open}
          onToggle={() => setOpen((v) => !v)}
        >
          <div className="font-mono text-[12px] leading-relaxed text-muted-foreground">
            ✓ WebGL2 光学内核 19 个模块校验一致
            <br />✓ 生成 public/r/*.json 与 llms-full.txt
          </div>
        </StepBar>
      </div>
    </div>
  )
}
