import { useEffect, useRef, useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkSwitch } from '@/bkdesign/components/BkSwitch'
import { useBkGlassEnabled } from '@/bkdesign/lib/liquid-glass'

const SWATCHES = [
  { label: 'text-primary', token: 'var(--bk-color-text-primary)' },
  { label: 'background-middle', token: 'var(--bk-color-background-middle)' },
  { label: 'line-regular', token: 'var(--bk-color-line-regular)' },
  { label: 'success-normal', token: 'rgb(var(--bk-color-success-normal))' },
  { label: 'warning-normal', token: 'rgb(var(--bk-color-warning-normal))' },
  { label: 'error-normal', token: 'rgb(var(--bk-color-error-normal))' },
]

export default function BkGlassTokensBasicDemo() {
  const glassOn = useBkGlassEnabled()
  // Keep optimistic switch state so BkSwitch finishes its 240ms liquid-glass spring flip
  // BEFORE `data-bk-glass="off"` tears down the WebGL2 canvas (avoids abrupt instant snap).
  const [checked, setChecked] = useState(glassOn)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    setChecked(glassOn)
  }, [glassOn])

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleToggle = (next: boolean) => {
    setChecked(next)
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      if (next) {
        document.documentElement.removeAttribute('data-bk-glass')
      } else {
        document.documentElement.setAttribute('data-bk-glass', 'off')
      }
    }, 240)
  }

  return (
    <div className="flex w-full max-w-[540px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-4 py-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-body-sm font-medium text-foreground">全站液态玻璃总开关</span>
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-micro text-muted-foreground">
              BkGlassBridge
            </code>
          </div>
          <span className="font-mono text-micro text-muted-foreground">
            {glassOn ? '当前：WebGL2 实时折射已激活' : '当前：html[data-bk-glass="off"] 纯 CSS 降级态'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <BkGlassButton size="sm" material="clear">
            实时对比样板
          </BkGlassButton>
          <BkSwitch
            size="md"
            aria-label="切换全站液态玻璃"
            checked={checked}
            onChange={handleToggle}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-body-sm font-medium text-foreground">控件与浮层</span>
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-micro text-muted-foreground">
              WebGL2 · Bridge
            </code>
          </div>
          <p className="text-micro leading-relaxed text-muted-foreground">
            按钮、搜索框、菜单、紧凑弹窗自动接入实时边缘折射与光标流光。
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <BkGlassButton size="sm" material="clear">
              清透按钮
            </BkGlassButton>
            <BkGlassButton size="sm" material="tinted" tone="brand">
              实彩主钮
            </BkGlassButton>
          </div>
        </div>

        <button
          type="button"
          className="bk-card bk-glass bk-glass--card flex flex-col justify-between gap-2.5 p-4 text-left"
        >
          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-body-sm font-medium text-foreground">常规内容卡片</span>
            <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-micro text-muted-foreground">
              CSS · 0 WebGL
            </code>
          </div>
          <p className="text-micro leading-relaxed text-muted-foreground">
            项目、技能、模版网格卡走纯 CSS 白玻璃（.bk-card），零 DOM 快照、滚动稳 60fps。
          </p>
          <span className="font-mono text-micro text-muted-foreground">.bk-card · bk-glass.css</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {SWATCHES.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3 py-2"
          >
            <span
              aria-hidden
              className="size-5 shrink-0 rounded-md border border-border-strong"
              style={{ background: s.token }}
            />
            <span className="truncate font-mono text-micro text-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
