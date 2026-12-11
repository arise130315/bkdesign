import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassDialog } from '@/bkdesign/components/BkGlassDialog'

export default function BkDialogBasicDemo() {
  const [open, setOpen] = useState(false)
  const [alertOpen, setAlertOpen] = useState(false)

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <BkGlassButton material="clear" onClick={() => setOpen(true)}>
        打开标准弹窗
      </BkGlassButton>
      <BkGlassButton material="tinted" tone="danger" onClick={() => setAlertOpen(true)}>
        打开警示确认
      </BkGlassButton>

      <BkGlassDialog
        open={open}
        onOpenChange={setOpen}
        title="同步 BKDesign 组件快照"
        description="将从 Blink 主仓增量比对 35 个通用组件与 42 份样式令牌，并自动追加本次版本更新日志。"
        actions={[
          { label: '稍后', variant: 'quiet', onClick: () => setOpen(false) },
          { label: '立即同步', variant: 'solid', onClick: () => setOpen(false) },
        ]}
      />

      <BkGlassDialog
        alert
        open={alertOpen}
        onOpenChange={setAlertOpen}
        title="回退至上一可用版本？"
        description="回退不会删除历史记录，您可以随时从版本时间线重新恢复。"
        actions={[
          { label: '取消', variant: 'quiet', onClick: () => setAlertOpen(false) },
          { label: '确认回退', variant: 'destructive', onClick: () => setAlertOpen(false) },
        ]}
      />
    </div>
  )
}
