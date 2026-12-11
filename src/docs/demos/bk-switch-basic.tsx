import { useState } from 'react'

import { BkSwitch } from '@/bkdesign/components/BkSwitch'

export default function BkSwitchBasicDemo() {
  const [glassOn, setGlassOn] = useState(true)
  const [syncOn, setSyncOn] = useState(true)
  const [fullAccess, setFullAccess] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer items-center justify-between gap-8 text-body-sm text-foreground">
        <span>WebGL2 液态玻璃折射</span>
        <BkSwitch
          size="lg"
          aria-label="WebGL2 液态玻璃折射"
          checked={glassOn}
          onChange={setGlassOn}
        />
      </label>
      <label className="flex cursor-pointer items-center justify-between gap-8 text-body-sm text-foreground">
        <span>推送时同步更新组件站</span>
        <BkSwitch
          size="md"
          aria-label="推送时同步更新组件站"
          checked={syncOn}
          onChange={setSyncOn}
        />
      </label>
      <label className="flex cursor-pointer items-center justify-between gap-8 text-body-sm text-foreground">
        <span>允许连接器完全访问</span>
        <BkSwitch
          size="sm"
          tone="danger"
          aria-label="允许连接器完全访问"
          checked={fullAccess}
          onChange={setFullAccess}
        />
      </label>
    </div>
  )
}
