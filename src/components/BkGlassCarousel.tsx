import { useRef, useState, type ReactNode } from 'react'

import { BkGlassCard } from '../bkdesign/components/BkGlassCard'
import { BkIconBtn } from '../bkdesign/components/BkIconBtn'

export interface BkGlassCarouselSlide {
  id: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  accent?: string
}

export interface BkGlassCarouselProps {
  slides: BkGlassCarouselSlide[]
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  'aria-label'?: string
  className?: string
}

/**
 * BkGlassCarousel — 液态玻璃轮播(Glide 动词)。
 * 组合 BkGlassCard 径向折射卡片与 BkIconBtn 圆形清透液态玻璃导航钮，支持滑动吸附与键盘切换。
 */
export function BkGlassCarousel({
  slides,
  defaultIndex = 0,
  onIndexChange,
  'aria-label': ariaLabel = '轮播展示',
  className = '',
}: BkGlassCarouselProps) {
  const [index, setIndex] = useState(defaultIndex)
  const trackRef = useRef<HTMLDivElement>(null)

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, next))
    setIndex(clamped)
    onIndexChange?.(clamped)
    const track = trackRef.current
    const card = track?.children[clamped] as HTMLElement | undefined
    if (card && track) {
      track.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' })
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={`relative flex w-full max-w-[640px] flex-col gap-4 ${className}`}
    >
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div key={s.id} className="w-[272px] shrink-0 snap-center sm:w-[300px]">
            <BkGlassCard
              className="relative flex min-h-[176px] flex-col justify-between overflow-hidden p-5 transition-transform duration-200"
              style={{
                background: s.accent ?? 'linear-gradient(135deg, rgba(108,90,251,0.16), rgba(50,145,255,0.12))',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {s.eyebrow ?? `0${i + 1}`}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {i + 1} / {slides.length}
                </span>
              </div>
              <div className="mt-6 flex flex-col gap-1.5">
                <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-foreground">{s.title}</h3>
                {s.description ? <p className="text-[13px] leading-snug text-muted-foreground">{s.description}</p> : null}
              </div>
            </BkGlassCard>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-3">
        <BkIconBtn
          size="md"
          icon="chevron-left"
          aria-label="上一张"
          disabled={index === 0}
          onClick={() => go(index - 1)}
        />
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`跳转至第 ${i + 1} 张`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                i === index ? 'w-5 bg-foreground' : 'w-1.5 bg-foreground/25 hover:bg-foreground/45'
              }`}
            />
          ))}
        </div>
        <BkIconBtn
          size="md"
          icon="chevron-right"
          aria-label="下一张"
          disabled={index >= slides.length - 1}
          onClick={() => go(index + 1)}
        />
      </div>
    </div>
  )
}
