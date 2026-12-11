import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkIconButtonBasicDemo() {
  return (
    <GridBackdrop>
      <BkIconBtn size="lg" pill icon="plus" aria-label="新建" tooltip="新建产物 (lg 40px)" />
      <BkIconBtn size="md" pill icon="lightning" aria-label="调用技能" tooltip="调用技能 (md 32px)" />
      <BkIconBtn size="sm" pill icon="sliders" aria-label="光学调节" tooltip="光学调节 (sm 28px)" />
      <BkIconBtn size="md" variant="outline" icon="copy-16" aria-label="复制源码" tooltip="实底描边档 (outline)" />
      <BkIconBtn size="xs" variant="ghost" icon="close" aria-label="清除" tooltip="紧凑透明微钮 (xs 24px)" />
    </GridBackdrop>
  )
}
