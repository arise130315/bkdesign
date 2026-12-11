import { BkGlassMenu } from '@/bkdesign/components/BkGlassMenu'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkMenuBasicDemo() {
  return (
    <GridBackdrop>
      <BkGlassMenu
        opening="grow"
        trigger="新建产物"
        items={[
          { id: 'sec', sectionLabel: 'Blink 工作区' },
          { id: 'web', label: '可交互网页原型', icon: <Icon name="flow-canvas" size={15} />, shortcut: '⌘N' },
          { id: 'deck', label: '演示幻灯片', icon: <Icon name="present" size={15} />, shortcut: '⌘⇧P' },
          { id: 'skill', label: '导入开源技能包', icon: <Icon name="skill-library" size={15} /> },
          { id: 'sep', separator: true },
          { id: 'archive', label: '归档旧版本', icon: <Icon name="history" size={15} />, danger: true },
        ]}
      />
    </GridBackdrop>
  )
}
