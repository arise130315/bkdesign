import { useState } from 'react'

import { BkNotice } from '@/bkdesign/components/BkNotice'

export default function BkNoticeEmptyBasicDemo() {
  const [tone, setTone] = useState<'neutral' | 'warning' | 'error'>('warning')

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-5">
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

      <div className="bk-empty bk-empty--sm rounded-2xl border border-border bg-surface">
        <img
          className="bk-empty__illustration"
          style={{ width: 88, height: 88 }}
          src={`${import.meta.env.BASE_URL}illustrations/empty-state/projects.png`}
          alt=""
        />
        <p className="bk-empty__title">暂无待处理的差异项</p>
        <p className="bk-empty__desc">Blink 主仓与 BKDesign 开源仓库处于完全对齐状态。</p>
      </div>
    </div>
  )
}
