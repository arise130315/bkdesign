import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassSplitAction } from '@/bkdesign/components/BkGlassSplitAction'
import { BkSplitButton } from '@/bkdesign/components/BkSplitButton'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSplitActionBasicDemo() {
  const [selecting, setSelecting] = useState(false)
  const [channel, setChannel] = useState('线上正式版')

  return (
    <GridBackdrop>
      <div className="flex flex-col items-center gap-6">
        <BkGlassSplitAction
          expanded={selecting}
          direction="left"
          aria-label="批量选择操作组"
          anchor={
            <BkGlassButton material="clear" onClick={() => setSelecting((v) => !v)}>
              {selecting ? '取消' : '批量选择'}
            </BkGlassButton>
          }
        >
          <BkGlassButton material="tinted" tone="danger" onClick={() => setSelecting(false)}>
            删除所选 (3)
          </BkGlassButton>
        </BkGlassSplitAction>

        <BkSplitButton
          variant="primary"
          menuLabel="切换发布目标"
          onClick={() => {}}
          renderMenu={(close) => (
            <div className="bk-menu" role="menu">
              {['线上正式版', '客户端测试版', 'GitHub Pages 预览'].map((item) => (
                <button
                  key={item}
                  type="button"
                  role="menuitem"
                  className="bk-menu__item"
                  onClick={() => {
                    setChannel(item)
                    close()
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        >
          发布至 · {channel}
        </BkSplitButton>
      </div>
    </GridBackdrop>
  )
}
