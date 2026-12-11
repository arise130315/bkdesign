import { useState } from 'react'

import { BkSplitButton } from '@/bkdesign/components/BkSplitButton'
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSplitButtonBasicDemo() {
  const [channel, setChannel] = useState('线上正式版')

  return (
    <GridBackdrop>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <BkSplitButton
          variant="primary"
          menuLabel="切换发布目标"
          onClick={() => bkGlassToast.success(`已发起发布 · ${channel}`)}
          renderMenu={(close) => (
            <div className="bk-menu" role="menu">
              {['线上正式版', '客户端测试版', 'GitHub Pages 预览'].map((item) => (
                <button
                  key={item}
                  type="button"
                  role="menuitem"
                  className={`bk-menu__item${item === channel ? ' is-selected' : ''}`}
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
