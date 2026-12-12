import { useState } from 'react'

import { BkLoading } from '@/bkdesign/components/BkLoading'
import { Icon } from '@/bkdesign/components/Icon'
import { Spinner } from '@/bkdesign/components/Loading'

type CircleBtnState = 'loading' | 'idle' | 'stop'

export default function BkLoadingBasicDemo() {
  const [btnState, setBtnState] = useState<CircleBtnState>('loading')

  const cycleBtn = () => {
    setBtnState((s) => (s === 'loading' ? 'stop' : s === 'stop' ? 'idle' : 'loading'))
  }

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-6">
      {/* 1. Blink 标志性双眼眨动加载 */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center justify-center rounded-2xl border border-border bg-background px-6 py-5">
          <BkLoading label="正在编译着色器…" tone="white" />
        </div>
        <div className="flex items-center justify-center rounded-2xl border border-border bg-surface px-5 py-5">
          <BkLoading label="同步清单" size="sm" tone="white" />
        </div>
        <div className="flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-5 text-white">
          <BkLoading label="深色底加载" size="sm" tone="dark" />
        </div>
      </div>

      {/* 2. Blink 黑色转圈加载器与 32px 墨黑圆形加载按钮 */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
          <span className="bk-loading-spinner">
            <Spinner size={16} />
          </span>
          <span className="bk-loading-spinner">
            <Spinner size={24} />
          </span>
          <span className="text-caption text-muted-foreground">黑色转圈加载器 (Spinner)</span>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
          <button
            type="button"
            className="bk-loading-circle-btn"
            aria-busy={btnState === 'loading'}
            aria-label={btnState === 'loading' ? '加载中' : btnState === 'stop' ? '停止' : '发送'}
            title="点击切换：转圈加载 → 停止 → 待发送"
            onClick={cycleBtn}
          >
            {btnState === 'loading' ? (
              <Icon name="spinner" size={16} />
            ) : btnState === 'stop' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
                <rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            ) : (
              <Icon name="hero-submit" size={16} />
            )}
          </button>
          <span className="text-caption text-muted-foreground">
            {btnState === 'loading'
              ? '黑色圆钮 · 转圈加载中（点击切换）'
              : btnState === 'stop'
                ? '黑色圆钮 · 运行可停止（点击切换）'
                : '黑色圆钮 · 待发送（点击切换）'}
          </span>
        </div>
      </div>
    </div>
  )
}
