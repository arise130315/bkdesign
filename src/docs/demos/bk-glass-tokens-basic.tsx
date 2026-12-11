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

function toggleGlobalGlass(next: boolean) {
  if (next) {
    document.documentElement.removeAttribute('data-bk-glass')
  } else {
    document.documentElement.setAttribute('data-bk-glass', 'off')
  }
}

export default function BkGlassTokensBasicDemo() {
  const glassOn = useBkGlassEnabled()

  return (
    <div className="flex w-full max-w-[540px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-4 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-body-sm font-medium text-foreground">
            全站液态玻璃总开关 (`BkGlassBridge`)
          </span>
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
            checked={glassOn}
            onChange={toggleGlobalGlass}
          />
        </div>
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
