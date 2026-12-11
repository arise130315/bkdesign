import { useState } from 'react'

import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { EntryFeatureBanner } from '@/bkdesign/components/EntryFeatureBanner'

export default function BkPanelDockBasicDemo() {
  const [tool, setTool] = useState<'cursor' | 'draw' | 'sliders'>('cursor')

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-5">
      <div className="w-full">
        <EntryFeatureBanner
          kind="skills"
          title="BKDesign 结构化面板与横幅"
          description="复用 Blink 入口页横幅、结构化面板与底部浮动工具坞。"
          imageSrc={`${import.meta.env.BASE_URL}page-banners/skills.webp`}
        />
      </div>

      <div className="bk-panel w-full">
        <div className="bk-panel__head">
          <div className="bk-section-head w-full">
            <div>
              <h3 className="bk-panel__title">组件同步管道</h3>
            </div>
            <span className="font-mono text-micro text-muted-foreground">pre-push</span>
          </div>
        </div>
        <div className="bk-panel__body">
          <div className="bk-panel bk-panel--inset bk-panel--code">
            pnpm run sync:bkdesign -- --push
          </div>
        </div>
      </div>

      <div className="bk-dock" role="toolbar" aria-label="画布底部浮动工具条">
        <BkIconBtn
          size="md"
          variant="ghost"
          icon="cursor"
          aria-label="选择工具"
          aria-pressed={tool === 'cursor'}
          tooltip="点选元素"
          onClick={() => setTool('cursor')}
        />
        <BkIconBtn
          size="md"
          variant="ghost"
          icon="draw"
          aria-label="绘制工具"
          aria-pressed={tool === 'draw'}
          tooltip="局部标注"
          onClick={() => setTool('draw')}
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
    </div>
  )
}
