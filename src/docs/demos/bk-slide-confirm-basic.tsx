import { useState } from 'react'

import { BkGlassSlideToConfirm } from '@/bkdesign/components/BkGlassSlideToConfirm'

export default function BkSlideConfirmBasicDemo() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center gap-3">
      <BkGlassSlideToConfirm
        label="滑动部署生产环境"
        pendingLabel="正在构建产物…"
        successLabel="已部署至线上"
        resetAfter={2000}
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 650))
          setCount((n) => n + 1)
        }}
        className="w-full"
      />
      <p className="font-mono text-caption text-muted-foreground">
        {count > 0 ? `已完成 ${count} 次滑动确认` : '向右拖动玻璃滑块到底，或聚焦后按 Enter'}
      </p>
    </div>
  )
}
