import { useState } from 'react'

import { BkDynamicAvatar } from '@/bkdesign/components/BkDynamicAvatar'
import { BkMascot } from '@/bkdesign/components/BkMascot'
import { BkSegmentedControl } from '@/bkdesign/components/BkSegmentedControl'
import type { MascotMode } from '@/bkdesign/runtime/mascot-state'

export default function BkDynamicAvatarBasicDemo() {
  const [mode, setMode] = useState<MascotMode>('idle')
  const [lookingAround, setLookingAround] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <div className="flex size-24 items-center justify-center rounded-3xl border border-border bg-surface p-2">
            <BkDynamicAvatar mode={mode} />
          </div>
          <span className="font-mono text-micro text-muted-foreground">BkDynamicAvatar ({mode})</span>
        </div>

        <button
          type="button"
          onClick={() => setLookingAround((v) => !v)}
          className="flex cursor-pointer flex-col items-center gap-2"
        >
          <div className="flex size-24 items-center justify-center rounded-3xl border border-border bg-surface">
            <BkMascot lookingAround={lookingAround} />
          </div>
          <span className="font-mono text-micro text-muted-foreground">
            BkMascot ({lookingAround ? '左右张望' : '点击切换张望'})
          </span>
        </button>
      </div>

      <BkSegmentedControl
        ariaLabel="切换动态 IP 头像状态"
        value={mode}
        onChange={(v) => setMode(v as MascotMode)}
        options={[
          { value: 'idle', label: '待机呼吸' },
          { value: 'thinking', label: '深度思考' },
          { value: 'working', label: '编码执行' },
        ]}
      />
    </div>
  )
}
