import { useRef, useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { gatherPage, sweepFrom, sweepPage } from '@/bkdesign/lib/liquid-glass'

const PALETTES = [
  {
    name: '星云紫蓝',
    colors: ['#5b3dff', '#6c5afb', '#3291ff', '#7ce7ff'] as const,
  },
  {
    name: '极光青翠',
    colors: ['#047857', '#10b981', '#2dd4bf', '#99f6e4'] as const,
  },
]

export default function BkSweepBasicDemo() {
  const [idx, setIdx] = useState(0)
  const btnRef = useRef<HTMLButtonElement>(null)
  const current = PALETTES[idx % PALETTES.length]!

  const triggerSweep = () => {
    const el = btnRef.current
    const next = (idx + 1) % PALETTES.length
    if (!el) {
      setIdx(next)
      return
    }
    const work = new Promise((resolve) => setTimeout(resolve, 360))
    const played = sweepPage({
      ...sweepFrom(el),
      colors: PALETTES[next]!.colors,
      work,
      change: () => setIdx(next),
    })
    if (!played) setIdx(next)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassButton ref={btnRef} material="tinted" tone="brand" onClick={triggerSweep}>
          掀起色浪转场 · {current.name}
        </BkGlassButton>
        <BkGlassButton
          material="clear"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            gatherPage({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
          }}
        >
          触发汇聚涟漪 (gatherPage)
        </BkGlassButton>
      </div>
      <p className="font-mono text-caption text-muted-foreground">
        当前色板：{current.name}（第 {idx + 1} / {PALETTES.length} 组）
      </p>
    </div>
  )
}
