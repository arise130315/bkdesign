import { useState } from 'react'

import { BkSlider } from '@/bkdesign/components/BkSlider'
import { Icon } from '@/bkdesign/components/Icon'

export default function BkSliderBasicDemo() {
  const [refraction, setRefraction] = useState(68)
  const [blur, setBlur] = useState(36)

  return (
    <div className="flex w-full max-w-[380px] flex-col gap-6">
      <BkSlider
        label="边缘折射强度"
        size="lg"
        value={refraction}
        onChange={setRefraction}
        startIcon={<Icon name="sun" size={16} />}
        endIcon={<Icon name="sparkles" size={16} />}
      />
      <BkSlider
        label="磨砂柔化半径"
        size="sm"
        value={blur}
        onChange={setBlur}
        color="#3291ff"
      />
    </div>
  )
}
