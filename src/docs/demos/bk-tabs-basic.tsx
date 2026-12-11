import { useState } from 'react'

import { BkSegmentedControl } from '@/bkdesign/components/BkSegmentedControl'
import { BkTabWidget } from '@/bkdesign/components/BkTabWidget'

export default function BkTabsBasicDemo() {
  const [segment, setSegment] = useState('design')
  const [filter, setFilter] = useState('all')

  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-6">
      <BkSegmentedControl
        ariaLabel="视图模式"
        value={segment}
        onChange={setSegment}
        options={[
          { value: 'design', label: '设计稿' },
          { value: 'preview', label: '交互预览' },
          { value: 'tokens', label: '语义令牌' },
          { value: 'code', label: '源码' },
        ]}
      />
      <div className="w-full rounded-2xl border border-border bg-surface px-4 py-3">
        <BkTabWidget
          ariaLabel="组件筛选"
          value={filter}
          onChange={setFilter}
          flush
          items={[
            { id: 'all', label: '全部组件', count: 34 },
            { id: 'glass', label: '液态玻璃', count: 22 },
            { id: 'system', label: '工作区通用件', count: 12 },
          ]}
        />
      </div>
    </div>
  )
}
