import { useState } from 'react'

import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkDockBasicDemo() {
  const [tool, setTool] = useState<'cursor' | 'draw' | 'sliders' | 'locate'>('cursor')

  return (
    <GridBackdrop>
      <div className="bk-dock" role="toolbar" aria-label="画布底部浮动工具坞">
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
        <span className="bk-dock__divider" aria-hidden />
        <BkIconBtn
          size="md"
          variant="ghost"
          icon="sliders"
          aria-label="属性精修"
          aria-pressed={tool === 'sliders'}
          tooltip="滑块精修"
          onClick={() => setTool('sliders')}
        />
      </div>
    </GridBackdrop>
  )
}
