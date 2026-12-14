// date-reel-model — pure data model, locale layout, controller, and 3D drum physics
// for BkGlassDateReel (zero third-party UI dependencies).
//
// Motion constants measured on Arc UI's Date reel and aligned with bilalgursen/liquid-glass (MIT):
//   20°/row drum, radius 3.36 rows, eye depth 4 radii, cos^1.5 fade, e^-3t friction glide,
//   non-bouncing settle spring (ω 17.5, ζ 1.04), rubberBand overdrag (limit 3, resistance 0.5).

import { rubberBand, stepSpring, type Spring } from './engine'

export type BkDateReelMode = 'datetime' | 'date' | 'time'
export type BkDateReelSegmentType = 'year' | 'month' | 'day' | 'hour' | 'minute' | 'dayPeriod'
export type BkDateReelMinuteStep = 1 | 5 | 10 | 15 | 30
export type BkDateReelSize = 'md' | 'sm'

export const DATE_REEL = {
  row: 36,
  rowSm: 30,
  angle: (20 * Math.PI) / 180,
  radius: 3.36,
  depth: 4,
  fade: 1.5,
  drag: 42,
  dragSm: 35,
  friction: 3,
  spring: { omega: 17.5, zeta: 1.04 },
  set: { omega: 12.75, zeta: 1.04 },
  stretch: { limit: 3, resistance: 0.5 },
  wheel: 60,
  wheelSpring: { omega: 52.5, zeta: 1.18 },
  stagger: 0.07,
  intro: 6,
  reveal: { duration: 0.36, ease: 'cubic-bezier(.22,1,.36,1)', turn: 0.12 },
} as const

// Rows drawn on each side of the band: past 4 rows, angle exceeds 90° and hides behind the drum.
export const REEL_SIDE = 5
export const REEL_NODES = REEL_SIDE * 2 + 1

export type DateReelParts = {
  year: number
  month: number // 1..12
  day: number // 1..31
  hour: number // 0..23
  minute: number // 0..59
}

export type ReelSpec = {
  type: BkDateReelSegmentType
  min: number
  count: number
  step: number
  cyclic: boolean
  label: (value: number) => string
  ariaLabel: string
}

export type DateReelController = {
  setValue: (value: string | null) => boolean
  getValue: () => string | null
  subscribe: (listener: (value: string | null) => void) => () => void
  /** Internal: sync latest rendered value back without re-notifying. */
  _sync: (value: string | null) => void
}

export function createDateReelController(initial: string | null = null): DateReelController {
  let current = initial
  const listeners = new Set<(value: string | null) => void>()
  return {
    setValue(next) {
      current = next
      for (const fn of listeners) fn(next)
      return true
    },
    getValue() {
      return current
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    _sync(next) {
      current = next
    },
  }
}

export const reelMod = (a: number, n: number) => ((a % n) + n) % n
export const pad2 = (v: number) => String(v).padStart(2, '0')
export const daysInMonth = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate()

export function reelRowHeight(size: BkDateReelSize): number {
  return size === 'sm' ? DATE_REEL.rowSm : DATE_REEL.row
}

export function reelDragPx(size: BkDateReelSize): number {
  return size === 'sm' ? DATE_REEL.dragSm : DATE_REEL.drag
}

export function snapMinute(minute: number, step: number): number {
  const snapped = Math.round(minute / step) * step
  return snapped >= 60 ? 60 - step : Math.max(0, snapped)
}

export function nowParts(step = 1): DateReelParts {
  const d = new Date()
  const total = Math.round(d.getMinutes() / step) * step
  d.setMinutes(total, 0, 0)
  return {
    year: d.getFullYear(),
    month: d.getMonth() + 1,
    day: d.getDate(),
    hour: d.getHours(),
    minute: d.getMinutes(),
  }
}

export function formatIsoValue(parts: DateReelParts, mode: BkDateReelMode): string {
  const day = Math.min(Math.max(1, parts.day), daysInMonth(parts.year, parts.month))
  const date = `${String(parts.year).padStart(4, '0')}-${pad2(parts.month)}-${pad2(day)}`
  const time = `${pad2(parts.hour)}:${pad2(parts.minute)}`
  if (mode === 'date') return date
  if (mode === 'time') return time
  return `${date}T${time}`
}

export function nowIsoValue(mode: BkDateReelMode, step = 1): string {
  return formatIsoValue(nowParts(step), mode)
}

export function parseIsoValue(raw: string | null | undefined, mode: BkDateReelMode, fallback?: DateReelParts): DateReelParts {
  const base = fallback ?? nowParts(1)
  if (!raw) return base
  const s = raw.trim()
  if (mode === 'time') {
    const m = /^(\d{1,2}):(\d{2})/.exec(s)
    if (!m) return base
    const hour = Math.max(0, Math.min(23, Number(m[1])))
    const minute = Math.max(0, Math.min(59, Number(m[2])))
    return { ...base, hour, minute }
  }
  const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(s)
  if (!m) return base
  const year = Number(m[1])
  const month = Math.max(1, Math.min(12, Number(m[2])))
  const day = Math.max(1, Math.min(daysInMonth(year, month), Number(m[3])))
  const hour = m[4] !== undefined ? Math.max(0, Math.min(23, Number(m[4]))) : base.hour
  const minute = m[5] !== undefined ? Math.max(0, Math.min(59, Number(m[5]))) : base.minute
  return { year, month, day, hour, minute }
}

/** Lexicographic ISO comparison matching YYYY-MM-DD / YYYY-MM-DDTHH:mm / HH:mm. */
export function isIsoOutOfRange(value: string, min?: string, max?: string): boolean {
  if (!value) return false
  if (min && value < min) return true
  if (max && value > max) return true
  return false
}

export function segmentValueOf(parts: DateReelParts, type: BkDateReelSegmentType, twelveHour: boolean): number {
  switch (type) {
    case 'year':
      return parts.year
    case 'month':
      return parts.month
    case 'day':
      return parts.day
    case 'hour':
      return twelveHour ? (parts.hour % 12 || 12) : parts.hour
    case 'minute':
      return parts.minute
    case 'dayPeriod':
      return parts.hour >= 12 ? 1 : 0
  }
}

export function applySegmentChange(
  parts: DateReelParts,
  type: BkDateReelSegmentType,
  value: number,
  twelveHour: boolean,
): DateReelParts {
  const next = { ...parts }
  switch (type) {
    case 'year':
      next.year = value
      next.day = Math.min(next.day, daysInMonth(next.year, next.month))
      break
    case 'month':
      next.month = Math.max(1, Math.min(12, value))
      next.day = Math.min(next.day, daysInMonth(next.year, next.month))
      break
    case 'day':
      next.day = Math.max(1, Math.min(daysInMonth(next.year, next.month), value))
      break
    case 'hour':
      if (twelveHour) {
        const isPm = next.hour >= 12
        next.hour = (value % 12) + (isPm ? 12 : 0)
      } else {
        next.hour = Math.max(0, Math.min(23, value))
      }
      break
    case 'minute':
      next.minute = Math.max(0, Math.min(59, value))
      break
    case 'dayPeriod': {
      const h12 = next.hour % 12
      next.hour = value === 1 ? h12 + 12 : h12
      break
    }
  }
  return next
}

const ARIA_LABELS: Record<'zh' | 'en', Record<BkDateReelSegmentType, string>> = {
  zh: {
    year: '年份',
    month: '月份',
    day: '日期',
    hour: '小时',
    minute: '分钟',
    dayPeriod: '时段',
  },
  en: {
    year: 'Year',
    month: 'Month',
    day: 'Day',
    hour: 'Hour',
    minute: 'Minute',
    dayPeriod: 'AM/PM',
  },
}

/** Resolves locale-appropriate segment order and 12h/24h clock cycle via Intl.DateTimeFormat. */
export function resolveReelLayout(
  mode: BkDateReelMode,
  locale: string | undefined,
  hourCycle?: 12 | 24,
): { order: BkDateReelSegmentType[]; twelveHour: boolean } {
  const isZh = (locale ?? '').toLowerCase().startsWith('zh')
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'UTC',
    ...(mode !== 'time' ? { year: 'numeric', month: 'short', day: 'numeric' } : {}),
    ...(mode !== 'date'
      ? {
          hour: 'numeric',
          minute: '2-digit',
          ...(hourCycle === 12 ? { hour12: true } : hourCycle === 24 ? { hour12: false } : {}),
        }
      : {}),
  }

  let rawTypes: BkDateReelSegmentType[] = []
  try {
    const fmt = new Intl.DateTimeFormat(locale || undefined, options)
    const parts = fmt.formatToParts(new Date(Date.UTC(2026, 1, 13, 15, 5)))
    const allowed = new Set<BkDateReelSegmentType>(['year', 'month', 'day', 'hour', 'minute', 'dayPeriod'])
    for (const p of parts) {
      if (allowed.has(p.type as BkDateReelSegmentType)) {
        const t = p.type as BkDateReelSegmentType
        if (!rawTypes.includes(t)) rawTypes.push(t)
      }
    }
  } catch {
    rawTypes = []
  }

  const twelveHour =
    mode !== 'date' && (hourCycle ? hourCycle === 12 : rawTypes.includes('dayPeriod'))

  // Fallback guarantees every required wheel exists even in minimal ICU builds.
  const dateDefault: BkDateReelSegmentType[] = isZh ? ['year', 'month', 'day'] : ['month', 'day', 'year']
  const timeDefault: BkDateReelSegmentType[] = twelveHour
    ? isZh
      ? ['dayPeriod', 'hour', 'minute']
      : ['hour', 'minute', 'dayPeriod']
    : ['hour', 'minute']

  const needed = new Set<BkDateReelSegmentType>([
    ...(mode !== 'time' ? dateDefault : []),
    ...(mode !== 'date' ? timeDefault : []),
  ])

  const order = rawTypes.filter((t) => needed.has(t))
  for (const t of [...(mode !== 'time' ? dateDefault : []), ...(mode !== 'date' ? timeDefault : [])]) {
    if (!order.includes(t)) order.push(t)
  }
  return { order, twelveHour }
}

export function buildReelSpecs(
  order: BkDateReelSegmentType[],
  twelveHour: boolean,
  locale: string | undefined,
  parts: DateReelParts,
  minuteStep: BkDateReelMinuteStep,
  years: [number, number],
): ReelSpec[] {
  const isZh = (locale ?? '').toLowerCase().startsWith('zh')
  const labels = ARIA_LABELS[isZh ? 'zh' : 'en']
  const monthFmt = new Intl.DateTimeFormat(locale || undefined, { month: 'short', timeZone: 'UTC' })
  const monthNames = Array.from({ length: 12 }, (_, m) => monthFmt.format(Date.UTC(2001, m, 1)))
  const periodFmt = new Intl.DateTimeFormat(locale || undefined, { hour: 'numeric', hour12: true, timeZone: 'UTC' })
  const periodName = (h: number) =>
    periodFmt.formatToParts(Date.UTC(2001, 0, 1, h)).find((p) => p.type === 'dayPeriod')?.value ??
    (h < 12 ? (isZh ? '上午' : 'AM') : isZh ? '下午' : 'PM')
  const periodNames = [periodName(9), periodName(21)]
  const maxDay = daysInMonth(parts.year, parts.month)

  return order.map((type): ReelSpec => {
    switch (type) {
      case 'year':
        return {
          type,
          min: years[0],
          count: Math.max(1, years[1] - years[0] + 1),
          step: 1,
          cyclic: false,
          label: isZh ? (v) => `${v}年` : String,
          ariaLabel: labels.year,
        }
      case 'month':
        return {
          type,
          min: 1,
          count: 12,
          step: 1,
          cyclic: true,
          label: (v) => monthNames[v - 1] ?? String(v),
          ariaLabel: labels.month,
        }
      case 'day':
        return {
          type,
          min: 1,
          count: maxDay,
          step: 1,
          cyclic: true,
          label: isZh ? (v) => `${v}日` : String,
          ariaLabel: labels.day,
        }
      case 'hour':
        return twelveHour
          ? {
              type,
              min: 1,
              count: 12,
              step: 1,
              cyclic: true,
              label: String,
              ariaLabel: labels.hour,
            }
          : {
              type,
              min: 0,
              count: 24,
              step: 1,
              cyclic: true,
              label: pad2,
              ariaLabel: labels.hour,
            }
      case 'minute':
        return {
          type,
          min: 0,
          count: Math.floor(59 / minuteStep) + 1,
          step: minuteStep,
          cyclic: true,
          label: pad2,
          ariaLabel: labels.minute,
        }
      case 'dayPeriod':
        return {
          type,
          min: 0,
          count: 2,
          step: 1,
          cyclic: false,
          label: (v) => periodNames[v] ?? '',
          ariaLabel: labels.dayPeriod,
        }
    }
  })
}

export const indexOfValue = (spec: ReelSpec, value: number) => Math.round((value - spec.min) / spec.step)

export const valueAtIndex = (spec: ReelSpec, i: number) =>
  spec.min + (spec.cyclic ? reelMod(i, spec.count) : Math.max(0, Math.min(spec.count - 1, i))) * spec.step

export type ReelState = {
  spec: ReelSpec
  pos: number
  target: number
  value: number
  motion: 'rest' | 'drag' | 'glide' | 'spring' | 'wheel'
  spring: Spring
  pace: { omega: number; zeta: number }
  rate: number
  wait: number
  commit: boolean
  wheelTarget: number
  wheelIdle: number
  drag: { y0: number; pos0: number; samples: { t: number; y: number }[]; moved: number; pointer: number } | null
  drum: HTMLElement[]
  lens: HTMLElement[]
  shown: string[]
}

/** Shared single-RAF loop driving all columns of one BkGlassDateReel instance. */
export class ReelsEngine {
  reels = new Map<BkDateReelSegmentType, ReelState>()
  raf = 0
  last = 0
  reduced = false
  rowHeight: number = DATE_REEL.row
  keyAt = -Infinity
  commit: (type: BkDateReelSegmentType, value: number) => void = () => {}

  wake() {
    if (this.raf || typeof window === 'undefined') return
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  frame = (now: number) => {
    this.raf = 0
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000))
    this.last = now
    let moving = false
    for (const reel of this.reels.values()) {
      if (this.step(reel, dt)) moving = true
      this.draw(reel)
    }
    if (moving) this.wake()
  }

  settle(
    reel: ReelState,
    target: number,
    { commit = false, wait = 0, pace = DATE_REEL.spring }: { commit?: boolean; wait?: number; pace?: { omega: number; zeta: number } } = {},
  ) {
    reel.target = target
    reel.pace = pace
    reel.commit = commit
    reel.wait = this.reduced ? 0 : wait
    reel.motion = 'spring'
    reel.spring.x = reel.pos
    this.wake()
  }

  land(reel: ReelState, at: number) {
    const i = Math.round(at)
    return reel.spec.cyclic ? i : Math.max(0, Math.min(reel.spec.count - 1, i))
  }

  dragOffset(reel: ReelState, raw: number): number {
    if (reel.spec.cyclic) return raw
    const { limit, resistance } = DATE_REEL.stretch
    const last = reel.spec.count - 1
    if (raw < 0) return -rubberBand(-raw, limit, resistance)
    if (raw > last) return last + rubberBand(raw - last, limit, resistance)
    return raw
  }

  step(reel: ReelState, dt: number): boolean {
    if (reel.motion === 'rest' || reel.motion === 'drag') return false
    if (reel.wait > 0) {
      reel.wait -= dt
      return true
    }
    if (this.reduced) {
      reel.pos = reel.target
      return this.rest(reel)
    }
    if (reel.motion === 'glide') {
      const left = (reel.target - reel.pos) * Math.exp(-reel.rate * dt)
      reel.pos = reel.target - left
      reel.spring.v = reel.rate * left
      if (Math.abs(left) < 0.002) {
        reel.pos = reel.target
        return this.rest(reel)
      }
      return true
    }
    if (reel.motion === 'wheel') {
      reel.wheelIdle += dt
      if (reel.wheelIdle > 0.15) reel.wheelTarget = this.land(reel, reel.wheelTarget)
      const moving = stepSpring(reel.spring, reel.wheelTarget, DATE_REEL.wheelSpring, dt)
      reel.pos = reel.spring.x
      if (!moving && reel.wheelIdle > 0.15) {
        reel.target = reel.wheelTarget
        return this.rest(reel)
      }
      return true
    }
    const moving = stepSpring(reel.spring, reel.target, reel.pace, dt)
    reel.pos = reel.spring.x
    return moving ? true : this.rest(reel)
  }

  rest(reel: ReelState) {
    const { spec } = reel
    reel.motion = 'rest'
    reel.spring.v = 0
    if (spec.cyclic) {
      const wrapped = reelMod(reel.target, spec.count)
      reel.pos += wrapped - reel.target
      reel.target = wrapped
    }
    reel.spring.x = reel.pos
    if (reel.commit) {
      reel.commit = false
      const value = valueAtIndex(spec, reel.target)
      if (value !== reel.value) {
        reel.value = value
        this.commit(spec.type, value)
      }
    }
    return false
  }

  /** Projects each pooled node onto the 3D cylinder: arc Y, perspective scale, cosine fade. */
  draw(reel: ReelState) {
    const { angle, radius, depth, fade } = DATE_REEL
    const R = radius * this.rowHeight
    const D = depth * R
    const base = Math.round(reel.pos)
    for (let k = -REEL_SIDE; k <= REEL_SIDE; k++) {
      const i = base + k
      const slot = reelMod(i, REEL_NODES)
      const off = i - reel.pos
      const theta = off * angle
      const inside = reel.spec.cyclic || (i >= 0 && i < reel.spec.count)
      const text = inside ? reel.spec.label(valueAtIndex(reel.spec, i)) : ''
      const visible = Math.abs(theta) < Math.PI / 2 - 1e-3
      const cos = Math.cos(theta)
      const p = D / (D + R * (1 - cos))
      const transform = visible
        ? `translate3d(0px, ${(R * Math.sin(theta)).toFixed(2)}px, 0px) scale(${p.toFixed(4)}, ${(p * cos).toFixed(4)})`
        : 'scale(0)'
      const opacity = visible ? Math.pow(cos, fade).toFixed(3) : '0'
      const drumNode = reel.drum[slot]
      if (drumNode) {
        if (reel.shown[slot] !== text) {
          drumNode.textContent = text
          reel.shown[slot] = text
        }
        drumNode.style.transform = transform
        drumNode.style.opacity = opacity
      }
      const lensNode = reel.lens[slot]
      if (lensNode) {
        if (reel.shown[slot + REEL_NODES] !== text) {
          lensNode.textContent = text
          reel.shown[slot + REEL_NODES] = text
        }
        lensNode.style.transform = transform
        lensNode.style.opacity = visible ? '1' : '0'
      }
    }
  }
}
