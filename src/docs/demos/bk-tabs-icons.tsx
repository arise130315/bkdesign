import { useState } from 'react'

import { BkSegmentedControl } from '@/bkdesign/components/BkSegmentedControl'

export default function BkTabsIconsDemo() {
  const [device, setDevice] = useState('computer')
  const [align, setAlign] = useState('left')

  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <BkSegmentedControl
        ariaLabel="终端预览"
        value={device}
        onChange={setDevice}
        options={[
          { value: 'computer', icon: 'computer', label: '桌面' },
          { value: 'tablet', icon: 'tablet', label: '平板' },
          { value: 'phone', icon: 'smartphone', label: '手机' },
        ]}
      />
      <BkSegmentedControl
        ariaLabel="排版对齐"
        value={align}
        onChange={setAlign}
        options={[
          { value: 'left', icon: 'align-left', title: '左对齐' },
          { value: 'center', icon: 'align-center', title: '居中对齐' },
          { value: 'right', icon: 'align-right', title: '右对齐' },
        ]}
      />
    </div>
  )
}
