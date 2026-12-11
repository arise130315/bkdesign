import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useEffect, useRef, type CSSProperties } from 'react'

import { BkGlassSlideToConfirm } from '@/bkdesign/components/BkGlassSlideToConfirm'
import { SWEEP, pullPage, sweepFrom, sweepPage } from '@/bkdesign/lib/liquid-glass'
import { CATALOG } from '@/docs/content'

import { FrameSection, column } from './chrome'
import { CodeBlock, InstallCommand } from './code'
import { ENTERED_KEY, localizedPath, type Locale } from './i18n'
import { LANDING_TURN } from './landing-turn'
import { DocLink } from './links'
import { AppLink, navigateTo } from './router-lite'
import { UI } from './ui'

const USAGE_ZH = `import { BkGlassButton, BkSegmentedControl } from '@/components/bkdesign'

<BkSegmentedControl
  ariaLabel="视图切换"
  value={view}
  onChange={setView}
  options={[
    { value: 'preview', label: '预览' },
    { value: 'code', label: '代码' },
  ]}
/>
<BkGlassButton material="tinted" tone="brand">
  保存更改
</BkGlassButton>`

const USAGE_EN = `import { BkGlassButton, BkSegmentedControl } from '@/components/bkdesign'

<BkSegmentedControl
  ariaLabel="View mode"
  value={view}
  onChange={setView}
  options={[
    { value: 'preview', label: 'Preview' },
    { value: 'code', label: 'Code' },
  ]}
/>
<BkGlassButton material="tinted" tone="brand">
  Save changes
</BkGlassButton>`

const at = (d: number, rise?: string) => ({ '--d': `${d}s`, ...(rise ? { '--rise': rise } : {}) }) as CSSProperties
const h2 = 'font-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-foreground sm:text-[48px]'

export function HomePage({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const slide = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const pill = slide.current?.querySelector('[role="slider"]')
    if (pill) return pullPage(pill, LANDING_TURN.from)
  }, [])

  const openDocs = async () => {
    const target = localizedPath('/docs', locale)
    const pill = slide.current?.querySelector('[role="slider"]')
    if (pill) {
      const work = new Promise((leaned) => window.setTimeout(leaned, SWEEP.gather))
      if (
        sweepPage({
          ...sweepFrom(pill, LANDING_TURN.from),
          under: null,
          colors: LANDING_TURN.colors,
          tune: LANDING_TURN.tune,
          work,
          change: () => navigateTo(target),
        })
      ) {
        return work
      }
    }
    window.setTimeout(() => navigateTo(target), 420)
  }

  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute('data-entered', '')
      try {
        sessionStorage.setItem(ENTERED_KEY, '1')
      } catch {}
    }, 2800)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <main className="-mt-16">
      <section className="relative overflow-hidden">
        <div className={`${column} bg-background`}>
          <div className="relative flex min-h-[max(560px,calc(100svh-var(--band,0px)))] flex-col items-center justify-center px-4 pt-28 pb-20 text-center sm:px-5 sm:pt-32 sm:pb-24">
            <h1 className="font-display text-[44px] leading-[1.06] tracking-[-0.015em] text-balance text-foreground sm:text-[clamp(46px,6.8vw,96px)] sm:whitespace-nowrap">
              <span className="enter -m-6 block p-6" style={at(0.4)}>
                {t.hero.lines.join(locale === 'zh' ? '' : ' ')}
              </span>
            </h1>
            <p className="enter mt-6 max-w-[42ch] text-lead leading-relaxed text-balance text-muted-foreground sm:text-[19px]" style={at(0.6, '12px')}>
              {t.hero.subtitle}
            </p>
            <div ref={slide} className="enter mt-12 flex w-full justify-center" style={at(0.75, '12px')}>
              <div data-sweep-keep="" className="-mx-20 -mt-12 -mb-28 box-content flex w-full max-w-sm justify-center rounded-[80px] px-20 pt-12 pb-28">
                <BkGlassSlideToConfirm
                  size="xl"
                  fill={false}
                  mirror
                  label={t.hero.slide}
                  pendingLabel={t.hero.opening}
                  successLabel={t.hero.opening}
                  onConfirm={openDocs}
                  className="w-full max-w-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <FrameSection inner="px-6 pt-24 pb-32 sm:pt-28 md:pb-40">
        <p className="mx-auto max-w-[34ch] text-center font-display text-[26px] leading-[1.22] tracking-[-0.01em] text-balance sm:text-[36px]">
          <span className="text-foreground">{t.set.title}</span> <span className="text-muted-foreground">{t.set.description}</span>
        </p>
        <ul className="mx-auto mt-10 flex max-w-[56rem] flex-wrap justify-center gap-x-5 gap-y-2.5 text-body text-muted-foreground">
          {CATALOG.map((page) => (
            <li key={page.slug}>
              <DocLink page={page} locale={locale} className="transition-colors duration-150 hover:text-foreground">
                {page.title[locale]}
              </DocLink>
            </li>
          ))}
          <li>
            <AppLink to={localizedPath('/docs', locale)} className="group inline-flex items-center gap-1 text-foreground">
              {t.nav.allComponents}
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                aria-hidden
                className="size-4 motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
              />
            </AppLink>
          </li>
        </ul>
      </FrameSection>

      <FrameSection inner="px-6 py-28 sm:px-10 md:py-40">
        <h2 className={`${h2} mx-auto max-w-[22ch] text-center`}>{t.facts.title}</h2>
        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
          {t.facts.items.map((item) => (
            <div key={item.fig} className="flex flex-col items-center text-center">
              <p className="font-mono text-caption text-muted-foreground">{item.fig}</p>
              <p className="mt-6 text-[64px] leading-none font-semibold tracking-[-0.05em] text-foreground tabular-nums sm:text-[80px]">
                {item.stat}
              </p>
              <p className="mt-4 text-lead font-medium tracking-[-0.01em] text-foreground">{item.title}</p>
              <p className="mt-3 max-w-[32ch] text-body leading-relaxed text-pretty text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </FrameSection>

      <FrameSection id="start" className="scroll-mt-14" inner="p-2 sm:p-3">
        <div className="rounded-[28px] bg-[linear-gradient(to_bottom,var(--background),var(--muted)_420px)] px-6 pt-24 pb-14 sm:px-12 md:pt-32 md:pb-16">
          <div className="mx-auto flex max-w-[34rem] flex-col items-center gap-4 text-center">
            <h2 className={h2}>{t.install.title}</h2>
            <p className="max-w-[46ch] text-lead text-pretty text-muted-foreground">{t.install.description}</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-[1040px] gap-5 md:grid-cols-[5fr_6fr] md:items-start">
            <div className="flex min-w-0 flex-col gap-5">
              <InstallCommand item="bkdesign" locale={locale} />
              <p className="px-1 text-body-sm leading-relaxed text-muted-foreground">
                {t.install.ai}{' '}
                <AppLink
                  to={localizedPath('/docs/ai', locale)}
                  className="text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
                >
                  {t.install.aiLink}
                </AppLink>
              </p>
            </div>
            <CodeBlock code={locale === 'zh' ? USAGE_ZH : USAGE_EN} title="toolbar.tsx" locale={locale} className="min-w-0" />
          </div>
        </div>
      </FrameSection>
    </main>
  )
}
