import { useState } from 'react'

import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
} from '@/bkdesign/components/BkGlassButtonGroup'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkButtonGroupBasicDemo() {
  const [tool, setTool] = useState<'cursor' | 'draw' | 'locate' | 'sliders'>('cursor')

  return (
    <GridBackdrop>
      <div className="flex flex-col items-center gap-5">
        {/* 顶栏动作分簇：单图标正圆 + 共享玻璃胶囊（无分割线，悬停展字） */}
        <BkGlassButtonGroup aria-label="顶栏操作组">
          <BkGlassButtonGroup>
            <BkIconBtn pill icon="arrow-left" aria-label="返回" tooltip="返回上一级" />
          </BkGlassButtonGroup>
          <BkGlassButtonGroup>
            <BkGlassButtonGroupItem icon={<Icon name="copy-16" size={16} />} reveal="复制">
              复制
            </BkGlassButtonGroupItem>
            <BkGlassButtonGroupItem icon={<Icon name="share" size={16} />} reveal="分享">
              分享
            </BkGlassButtonGroupItem>
            <BkGlassButtonGroupItem icon={<Icon name="export-html" size={16} />} reveal="导出">
              导出
            </BkGlassButtonGroupItem>
          </BkGlassButtonGroup>
        </BkGlassButtonGroup>

        {/* 画布底部浮动工具条（原 .bk-dock 统一收敛至 BkGlassButtonGroup，去竖线分组） */}
        <BkGlassButtonGroup aria-label="画布底部工具条">
          <BkGlassButtonGroup>
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="cursor"
              aria-label="点选元素"
              aria-pressed={tool === 'cursor'}
              tooltip="点选元素"
              onClick={() => setTool('cursor')}
            />
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="draw"
              aria-label="局部标注"
              aria-pressed={tool === 'draw'}
              tooltip="局部标注"
              onClick={() => setTool('draw')}
            />
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="locate"
              aria-label="居中画布"
              aria-pressed={tool === 'locate'}
              tooltip="居中画布"
              onClick={() => setTool('locate')}
            />
          </BkGlassButtonGroup>
          <BkGlassButtonGroup>
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="sliders"
              aria-label="属性精修"
              aria-pressed={tool === 'sliders'}
              tooltip="滑块精修"
              onClick={() => setTool('sliders')}
            />
          </BkGlassButtonGroup>
        </BkGlassButtonGroup>
      </div>
    </GridBackdrop>
  )
}
