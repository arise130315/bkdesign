import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkButtonClearDemo() {
  const [playing, setPlaying] = useState(false)
  return (
    <GridBackdrop>
      <BkGlassButton
        material="clear"
        size="lg"
        iconPosition="start"
        icon={
          playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M7 5.5v13l11-6.5-11-6.5Z" />
            </svg>
          )
        }
        onClick={() => setPlaying((p) => !p)}
      >
        {playing ? '暂停' : '播放'}
      </BkGlassButton>
    </GridBackdrop>
  )
}
