// Static multi-route postbuild generator for GitHub Pages (`https://arise130315.github.io/bkdesign/`).
// Duplicates `dist/index.html` into static HTML entrypoints for every localized route with route-specific
// `<title>` and `<meta name="description">`, plus `dist/404.html` and `dist/.nojekyll`, so direct loads and
// browser refreshes on any route return HTTP 200 with zero SPA 404 flashes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

import { PAGES } from '../src/docs/content'
import { LOCALES, localizedPath, type Locale } from '../src/site/i18n'
import { UI } from '../src/site/ui'

const ROOT = join(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const templatePath = join(DIST, 'index.html')

if (!existsSync(templatePath)) {
  throw new Error('[postbuild-pages] dist/index.html not found — run `vite build` first.')
}

const baseHtml = readFileSync(templatePath, 'utf8')

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function renderHtml(title: string, description: string, lang: string): string {
  return baseHtml
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(description)}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
    )
}

function writeRoute(route: string, title: string, description: string, locale: Locale) {
  const lang = locale === 'zh' ? 'zh-CN' : 'en'
  const html = renderHtml(title, description, lang)
  const clean = route.replace(/^\/+|\/+$/g, '')
  if (!clean) {
    writeFileSync(join(DIST, 'index.html'), html)
    return
  }
  const indexFile = join(DIST, clean, 'index.html')
  mkdirSync(dirname(indexFile), { recursive: true })
  writeFileSync(indexFile, html)
  const flatFile = join(DIST, `${clean}.html`)
  mkdirSync(dirname(flatFile), { recursive: true })
  writeFileSync(flatFile, html)
}

const SITE_NAME = 'BKDesign'

let count = 0
for (const locale of LOCALES) {
  const u = UI[locale]
  writeRoute(
    localizedPath('/', locale),
    `${SITE_NAME} — ${u.hero.release}`,
    u.hero.search,
    locale,
  )
  count += 1

  writeRoute(
    localizedPath('/changelog', locale),
    `${u.changelog.title} — ${SITE_NAME}`,
    u.changelog.description,
    locale,
  )
  count += 1

  writeRoute(
    localizedPath('/sponsors', locale),
    `${u.sponsors.title} — ${SITE_NAME}`,
    u.sponsors.short,
    locale,
  )
  count += 1

  for (const page of PAGES) {
    const route =
      page.slug === 'introduction'
        ? localizedPath('/docs', locale)
        : localizedPath(`/docs/${page.slug}`, locale)
    writeRoute(
      route,
      `${page.title[locale]} — ${SITE_NAME}`,
      page.description[locale],
      locale,
    )
    // Also emit `/docs/introduction` alias so direct links never 404
    if (page.slug === 'introduction') {
      writeRoute(
        localizedPath('/docs/introduction', locale),
        `${page.title[locale]} — ${SITE_NAME}`,
        page.description[locale],
        locale,
      )
    }
    count += 1
  }
}

// GitHub Pages fallback 404.html (serves the SPA shell so client router renders NotFound or resolves trailing slashes)
writeFileSync(
  join(DIST, '404.html'),
  renderHtml(`404 — ${SITE_NAME}`, UI.zh.hero.search, 'zh-CN'),
)
// Disable Jekyll on GitHub Pages so files/folders starting with underscore or dot work cleanly
writeFileSync(join(DIST, '.nojekyll'), '')

console.log(`[postbuild-pages] generated static HTML entrypoints for ${count} localized routes + 404.html + .nojekyll`)
