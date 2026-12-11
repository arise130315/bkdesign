import { useState } from 'react'

import { BkGlassSelect } from '@/bkdesign/components/BkGlassSelect'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSelectBasicDemo() {
  const [tier, setTier] = useState('ios26')

  return (
    <GridBackdrop>
      <BkGlassSelect
        aria-label="选择光学材质档位"
        value={tier}
        onChange={setTier}
        options={[
          { value: 'ios26', label: 'iOS 26 精修清透透镜' },
          { value: 'pane', label: 'Pane 10.25px 浮层磨砂' },
          { value: 'card', label: 'Card 6.5% 径向边缘折射' },
          { value: 'fallback', label: 'CSS 材质降级档 (零 GPU)' },
        ]}
      />
    </GridBackdrop>
  )
}
