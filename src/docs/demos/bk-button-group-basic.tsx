import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
  BkGlassButtonGroupSeparator,
} from '@/bkdesign/components/BkGlassButtonGroup'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkButtonGroupBasicDemo() {
  return (
    <GridBackdrop>
      <BkGlassButtonGroup aria-label="画布工具组">
        <BkGlassButtonGroup>
          <BkIconBtn icon="arrow-left" aria-label="返回" tooltip="返回上一级" />
        </BkGlassButtonGroup>
        <BkGlassButtonGroup>
          <BkGlassButtonGroupItem icon={<Icon name="copy-16" size={16} />} reveal="复制">
            复制
          </BkGlassButtonGroupItem>
          <BkGlassButtonGroupSeparator />
          <BkGlassButtonGroupItem icon={<Icon name="share" size={16} />} reveal="分享">
            分享
          </BkGlassButtonGroupItem>
          <BkGlassButtonGroupSeparator />
          <BkGlassButtonGroupItem icon={<Icon name="export-html" size={16} />} reveal="导出">
            导出
          </BkGlassButtonGroupItem>
        </BkGlassButtonGroup>
      </BkGlassButtonGroup>
    </GridBackdrop>
  )
}
