import { useState } from 'react'

import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
  BkGlassButtonGroupSeparator,
} from '@/bkdesign/components/BkGlassButtonGroup'
import { BkGlassDropdownMenu } from '@/bkdesign/components/BkGlassMenu'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkDropdownMenuBasicDemo() {
  const [grid, setGrid] = useState(true)
  const [rulers, setRulers] = useState(false)

  const items = [
    { id: 'sec-view', sectionLabel: '画布辅助' },
    { id: 'grid', label: '显示对齐网格', shortcut: '⌘G', checked: grid, onSelect: () => setGrid((v) => !v) },
    { id: 'rulers', label: '显示像素标尺', shortcut: '⇧R', checked: rulers, onSelect: () => setRulers((v) => !v) },
    { id: 'sep-1', separator: true },
    { id: 'copy', label: '复制设计令牌', icon: <Icon name="copy-16" size={15} />, shortcut: '⌘C' },
    { id: 'reset', label: '重置当前视口', icon: <Icon name="trash-16" size={15} />, danger: true },
  ]

  return (
    <GridBackdrop>
      <BkGlassDropdownMenu trigger="视图选项" items={items} />
      <BkGlassDropdownMenu
        items={items}
        align="end"
        renderTrigger={({ open, toggle }) => (
          <BkGlassButtonGroup aria-label="组合菜单操作">
            <BkGlassButtonGroupItem>发布预览</BkGlassButtonGroupItem>
            <BkGlassButtonGroupSeparator />
            <BkGlassButtonGroupItem
              aria-label="更多发布选项"
              aria-expanded={open}
              onClick={toggle}
              icon={<Icon name="chevron-down" size={14} />}
            />
          </BkGlassButtonGroup>
        )}
      />
    </GridBackdrop>
  )
}
