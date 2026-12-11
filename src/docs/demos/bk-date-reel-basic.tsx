import { useState } from 'react'

import { BkGlassDateReel, type BkGlassDateValue } from '@/bkdesign/components/BkGlassDateReel'

export default function BkDateReelBasicDemo() {
  const [date, setDate] = useState<BkGlassDateValue>({ year: 2026, month: 12, day: 11 })

  return (
    <div className="flex flex-col items-center gap-4">
      <BkGlassDateReel value={date} onChange={setDate} minYear={2020} maxYear={2032} />
      <p className="font-mono text-caption text-muted-foreground tabular-nums">
        当前选定：{date.year}-{String(date.month).padStart(2, '0')}-{String(date.day).padStart(2, '0')}
      </p>
    </div>
  )
}
