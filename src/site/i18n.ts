// Locales and URLs. Default Chinese ('zh') lives at the root (/docs/…), English under /en (/en/docs/…).
// Plain TS (no React): also imported by scripts/ai-files.ts and scripts/postbuild-pages.ts.
export const SITE_ORIGIN = 'https://arise130315.github.io/bkdesign'
export const REPO_URL = 'https://github.com/arise130315/bkdesign'
export const BLINK_URL = 'https://blinkwork.cn'
export const SHADCN_VERSION = '4.24.1'

export const LOCALES = ['zh', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'zh'
export const LOCALE_KEY = 'bkdesign-locale'
export const THEME_KEY = 'bkdesign-theme'
export const ENTERED_KEY = 'bkdesign-entered'
export const PM_KEY = 'bkdesign-pm'

export const PACKAGE_MANAGERS = ['pnpm', 'npm', 'yarn', 'bun'] as const
export type PackageManager = (typeof PACKAGE_MANAGERS)[number]

const RUNNERS: Record<PackageManager, string> = {
  pnpm: 'pnpm dlx',
  npm: 'npx',
  yarn: 'yarn dlx',
  bun: 'bunx --bun',
}

export const installCommand = (item: string, pm: PackageManager = 'pnpm') =>
  `${RUNNERS[pm]} shadcn@${SHADCN_VERSION} add ${SITE_ORIGIN}/r/${item}.json`

export type L = { zh: string; en: string }

export function localizedPath(path: string, locale: Locale): string {
  const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
  return locale === DEFAULT_LOCALE ? clean || '/' : `/${locale}${clean}`
}

/** Resolve base-prefixed URL in browser or build (`/` locally, `/bkdesign/` on GitHub Pages). */
export function withBase(routePath: string): string {
  const rawBase =
    typeof import.meta !== 'undefined' && import.meta.env && typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/'
  const base = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase
  const clean = routePath.startsWith('/') ? routePath : `/${routePath}`
  if (!base) return clean
  return clean === '/' ? `${base}/` : `${base}${clean}`
}

/** Strip Vite BASE_URL prefix from a browser `location.pathname` so route matching is base-agnostic. */
export function stripBase(pathname: string): string {
  const rawBase =
    typeof import.meta !== 'undefined' && import.meta.env && typeof import.meta.env.BASE_URL === 'string'
      ? import.meta.env.BASE_URL
      : '/'
  const base = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase
  if (base && (pathname === base || pathname.startsWith(`${base}/`))) {
    const rest = pathname.slice(base.length)
    return rest || '/'
  }
  return pathname || '/'
}
