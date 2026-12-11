import { useState } from 'react'

import { BkNotice, BkNoticeInline } from '@/bkdesign/components/BkNotice'

export default function BkNoticeBasicDemo() {
  const [tone, setTone] = useState<'neutral' | 'warning' | 'error'>('warning')

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-4">
      <BkNotice
        tone={tone}
        title={
          tone === 'error'
            ? '检测到硬编码色值，守卫已拦截'
            : tone === 'warning'
              ? '发现未登记的新通用组件'
              : 'BKDesign 同步检查全部通过'
        }
        description="所有组件颜色须走 --bk-color-* 语义令牌，新增通用件自动同步至开源文档站。"
        actions={
          <button
            type="button"
            className="bk-button bk-button--secondary bk-button--sm"
            onClick={() =>
              setTone((prev) => (prev === 'warning' ? 'neutral' : prev === 'neutral' ? 'error' : 'warning'))
            }
          >
            切换提醒档位
          </button>
        }
      />
      <BkNoticeInline tone="success">✓ 已连接 Blink 主仓 pre-push 实时同步管道</BkNoticeInline>
    </div>
  )
}
