import { useState } from 'react'

import { BkCheckbox } from '@/bkdesign/components/BkCheckbox'

export default function BkCheckboxBasicDemo() {
  const [items, setItems] = useState({
    tokens: true,
    a11y: true,
    circle: false,
  })

  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-3 text-body-sm text-foreground select-none">
        <BkCheckbox
          size="lg"
          checked={items.tokens}
          onChange={(e) => setItems((s) => ({ ...s, tokens: e.target.checked }))}
          aria-label="校验语义颜色令牌"
        />
        <span>校验 `--bk-color-*` 语义颜色令牌</span>
      </label>
      <label className="flex cursor-pointer items-center gap-3 text-body-sm text-foreground select-none">
        <BkCheckbox
          size="md"
          checked={items.a11y}
          onChange={(e) => setItems((s) => ({ ...s, a11y: e.target.checked }))}
          aria-label="启用减弱动态降级"
        />
        <span>启用 `prefers-reduced-motion` 无障碍降级</span>
      </label>
      <label className="flex cursor-pointer items-center gap-3 text-body-sm text-foreground select-none">
        <BkCheckbox
          size="md"
          shape="circle"
          color="#3291ff"
          checked={items.circle}
          onChange={(e) => setItems((s) => ({ ...s, circle: e.target.checked }))}
          aria-label="圆形清单勾选"
        />
        <span>圆形待办勾选 (`shape=&quot;circle&quot;`)</span>
      </label>
    </div>
  )
}
