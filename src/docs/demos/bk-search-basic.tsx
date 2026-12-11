import { useState } from 'react'

import { BkGlassSearch } from '@/bkdesign/components/BkGlassSearch'
import { Icon } from '@/bkdesign/components/Icon'

const ITEMS = [
  { id: 'button', label: 'BkGlassButton · 液态玻璃按钮', meta: 'Press' },
  { id: 'tabs', label: 'BkSegmentedControl · 分段透镜', meta: 'Travel' },
  { id: 'slider', label: 'BkSlider · 球面折射滑块', meta: 'Slide' },
  { id: 'split', label: 'BkGlassSplitAction · 水滴分裂动作', meta: 'Split' },
  { id: 'tokens', label: '--bk-color-* · 语义颜色令牌体系', meta: 'Tokens' },
]

export default function BkSearchBasicDemo() {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<string | null>(null)

  const filtered = ITEMS.filter((i) =>
    !query.trim() ? true : i.label.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="flex w-full max-w-[380px] flex-col items-center gap-3">
      <BkGlassSearch
        value={query}
        onValueChange={setQuery}
        placeholder="搜索 BKDesign 组件或令牌…"
        items={filtered}
        onSelect={(item) => {
          setPicked(item.label)
          setQuery(item.label.split(' · ')[0] ?? item.label)
        }}
        actions={[
          {
            id: 'filter',
            label: '按物理动词筛选',
            icon: <Icon name="sliders" size={15} />,
            onClick: () => setQuery('BkGlass'),
          },
        ]}
        className="w-full"
      />
      {picked ? (
        <p className="font-mono text-caption text-muted-foreground">已定位：{picked}</p>
      ) : null}
    </div>
  )
}
