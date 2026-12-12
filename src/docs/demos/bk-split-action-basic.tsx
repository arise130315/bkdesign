import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassSplitAction } from '@/bkdesign/components/BkGlassSplitAction'
import { BkGlassSwap } from '@/bkdesign/lib/liquid-glass'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSplitActionBasicDemo() {
  const [selecting, setSelecting] = useState(false)

  return (
    <GridBackdrop>
      <BkGlassSplitAction
        expanded={selecting}
        direction="left"
        aria-label="批量选择操作组"
        anchor={
          <BkGlassButton material="clear" size="lg" onClick={() => setSelecting((v) => !v)}>
            <BkGlassSwap>{selecting ? '取消' : '批量选择'}</BkGlassSwap>
          </BkGlassButton>
        }
      >
        <BkGlassButton material="clear" size="lg" onClick={() => setSelecting(false)}>
          归档 (3)
        </BkGlassButton>
        <BkGlassButton material="tinted" tone="danger" size="lg" onClick={() => setSelecting(false)}>
          删除所选
        </BkGlassButton>
      </BkGlassSplitAction>
    </GridBackdrop>
  )
}
