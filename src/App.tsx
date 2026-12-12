import { useEffect } from 'react'

import { BkGlassBridge } from '@/bkdesign/components/BkGlassBridge'
import { BkGlassToaster } from '@/bkdesign/components/BkGlassToaster'
import { BkTooltipLayer } from '@/bkdesign/components/BkTooltip'
import { pageBySlug } from '@/docs/content'

import { AnnounceBand } from './site/announce-band'
import { ChangelogPage } from './site/changelog'
import { SiteFooter } from './site/chrome'
import { DocArticle, DocsShell } from './site/doc-page'
import { SiteHeader } from './site/header'
import { HomePage } from './site/home'
import { NotFound } from './site/not-found'
import { splitLocalePath, useLocation } from './site/router-lite'
import { UI } from './site/ui'

const LEGACY_SLUG_ALIASES: Record<string, string> = {
  'icon-button': 'button',
  'split-button': 'dropdown-menu',
  'choice-field': 'choice',
  chip: 'badge',
  'chip-kbd': 'badge',
  'tooltip-pill': 'tooltip',
  'notice-empty': 'notice',
  'loading-step': 'loading',
  dock: 'button-group',
  'panel-dock': 'panel',
}

function resolveDocPage(rawSlug: string) {
  const slug = LEGACY_SLUG_ALIASES[rawSlug] ?? rawSlug
  return slug !== 'introduction' ? pageBySlug(slug) : undefined
}

export function App() {
  const loc = useLocation()
  const { locale, routePath } = splitLocalePath(loc.pathname)
  const home = routePath === '/'

  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en'
    let title = locale === 'zh' ? 'BKDesign — Blink 设计系统与 WebGL2 液态玻璃组件库' : 'BKDesign — Blink Design System & WebGL2 Liquid Glass UI'
    if (routePath === '/docs') {
      const intro = pageBySlug('introduction')
      if (intro) title = `${intro.title[locale]} — BKDesign`
    } else if (routePath.startsWith('/docs/')) {
      const slug = routePath.slice('/docs/'.length)
      const p = slug === 'introduction' ? pageBySlug('introduction') : resolveDocPage(slug)
      if (p) title = `${p.title[locale]} — BKDesign`
    } else if (routePath === '/changelog') {
      title = `${UI[locale].changelog.title} — BKDesign`
    }
    document.title = title
  }, [locale, routePath])

  let content = <NotFound locale={locale} />
  if (routePath === '/') {
    content = <HomePage locale={locale} />
  } else if (routePath === '/docs' || routePath === '/docs/introduction') {
    const page = pageBySlug('introduction')
    content = page ? (
      <DocsShell locale={locale}>
        <DocArticle page={page} locale={locale} />
      </DocsShell>
    ) : (
      <NotFound locale={locale} />
    )
  } else if (routePath.startsWith('/docs/')) {
    const slug = routePath.slice('/docs/'.length)
    const page = resolveDocPage(slug)
    content = page ? (
      <DocsShell locale={locale}>
        <DocArticle page={page} locale={locale} />
      </DocsShell>
    ) : (
      <NotFound locale={locale} />
    )
  } else if (routePath === '/changelog') {
    content = (
      <DocsShell locale={locale}>
        <ChangelogPage locale={locale} />
      </DocsShell>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        {UI[locale].nav.skip}
      </a>
      {home && <AnnounceBand locale={locale} />}
      <SiteHeader locale={locale} />
      <div id="content" className="flex-1">
        {content}
      </div>
      <SiteFooter locale={locale} />
      <BkGlassBridge />
      <BkGlassToaster />
      <BkTooltipLayer />
    </div>
  )
}
