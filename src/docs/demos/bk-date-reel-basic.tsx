import { useId, useState, useSyncExternalStore } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassDateReel, createDateReelController } from '@/bkdesign/components/BkGlassDateReel'

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

const atDaysNine = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return iso(d)
}

const inAnHour = () => {
  const d = new Date()
  d.setHours(d.getHours() + 1, Math.round(d.getMinutes() / 5) * 5, 0, 0)
  return iso(d)
}

const nextMondayOffset = () => (8 - new Date().getDay()) % 7 || 7

const onLang = (cb: () => void) => {
  if (typeof MutationObserver === 'undefined') return () => {}
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  return () => mo.disconnect()
}

export default function BkDateReelBasicDemo() {
  const labelId = useId()
  const [ctl] = useState(() => createDateReelController())
  const [initial] = useState(() => atDaysNine(1))
  const [value, setValue] = useState<string | null>(initial)
  const docLang = useSyncExternalStore(
    onLang,
    () => document.documentElement.lang || 'zh-CN',
    () => 'zh-CN',
  )
  const isEn = docLang.toLowerCase().startsWith('en')
  const when = value ? new Date(value) : null
  const formatted =
    when && !Number.isNaN(when.getTime())
      ? when.toLocaleString(isEn ? 'en-US' : 'zh-CN', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          hour: isEn ? 'numeric' : '2-digit',
          minute: '2-digit',
          hour12: isEn,
        })
      : ''

  return (
    <div className="flex min-h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <span id={labelId} className="sr-only">
        {isEn ? 'Schedule time' : '定时发送时间'}
      </span>
      <BkGlassDateReel
        aria-labelledby={labelId}
        controller={ctl}
        defaultValue={initial}
        minuteStep={5}
        locale={isEn ? 'en-US' : 'zh-CN'}
        onValueChange={setValue}
      />
      <div className="flex flex-wrap justify-center gap-2">
        <BkGlassButton
          size="sm"
          material="tinted"
          style={{ background: '#f97316', color: '#ffffff' }}
          onClick={() => ctl.setValue(inAnHour())}
        >
          {isEn ? 'In an hour' : '一小时后'}
        </BkGlassButton>
        <BkGlassButton size="sm" material="clear" onClick={() => ctl.setValue(atDaysNine(1))}>
          {isEn ? 'Tomorrow, 9:00' : '明天 9:00'}
        </BkGlassButton>
        <BkGlassButton
          size="sm"
          material="tinted"
          style={{ background: '#9333ea', color: '#ffffff' }}
          onClick={() => ctl.setValue(atDaysNine(nextMondayOffset()))}
        >
          {isEn ? 'Monday, 9:00' : '下周一 9:00'}
        </BkGlassButton>
      </div>
      <p aria-live="polite" className="h-5 text-sm text-muted-foreground tabular-nums">
        {formatted}
      </p>
    </div>
  )
}
