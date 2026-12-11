// Lightweight, base-path-aware client & static router for BKDesign.
// Preserves 100% of TanStack Router's <Link>, useLocation, useNavigate, and scroll restoration
// semantics while natively supporting both `/` (local) and `/bkdesign/` (GitHub Pages).
import {
  forwardRef,
  useEffect,
  useState,
  useSyncExternalStore,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from 'react'

import { DEFAULT_LOCALE, stripBase, withBase, type Locale } from './i18n'

export type RouteLocation = {
  /** Base-stripped logical pathname (e.g. `/docs/button` or `/en/docs/button`). */
  pathname: string
  searchStr: string
  search: Record<string, string>
  hash: string
}

const listeners = new Set<() => void>()
let cachedSnap: RouteLocation | null = null
let cachedKey = ''

function parseSearch(searchStr: string): Record<string, string> {
  const out: Record<string, string> = {}
  const sp = new URLSearchParams(searchStr)
  sp.forEach((v, k) => {
    if (v !== '') out[k] = v
  })
  return out
}

function readLocation(): RouteLocation {
  if (typeof window === 'undefined') {
    return { pathname: '/', searchStr: '', search: {}, hash: '' }
  }
  const key = `${window.location.pathname}|${window.location.search}|${window.location.hash}`
  if (cachedSnap && cachedKey === key) return cachedSnap
  cachedKey = key
  cachedSnap = {
    pathname: stripBase(window.location.pathname),
    searchStr: window.location.search,
    search: parseSearch(window.location.search),
    hash: window.location.hash,
  }
  return cachedSnap
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    cachedKey = ''
    listeners.forEach((l) => l())
  })
}

export function useLocation(): RouteLocation {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    readLocation,
    (): RouteLocation => ({ pathname: '/', searchStr: '', search: {}, hash: '' }),
  )
}

export function navigateTo(
  logicalPath: string,
  options?: {
    search?: Record<string, string | undefined>
    hash?: string
    replace?: boolean
    resetScroll?: boolean
  },
) {
  if (typeof window === 'undefined') return
  const fullPath = withBase(logicalPath)
  let query = ''
  if (options?.search) {
    const sp = new URLSearchParams()
    for (const [k, v] of Object.entries(options.search)) {
      if (v !== undefined && v !== '') sp.set(k, v)
    }
    const qs = sp.toString()
    if (qs) query = `?${qs}`
  }
  const hash = options?.hash ? (options.hash.startsWith('#') ? options.hash : `#${options.hash}`) : ''
  const nextUrl = `${fullPath}${query}${hash}`
  if (options?.replace) {
    window.history.replaceState(null, '', nextUrl)
  } else {
    window.history.pushState(null, '', nextUrl)
  }
  cachedKey = ''
  listeners.forEach((l) => l())
  if (options?.resetScroll !== false) {
    if (hash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(hash.slice(1))
        if (target) target.scrollIntoView()
      })
    } else {
      window.scrollTo(0, 0)
    }
  }
}

export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false)
  useEffect(() => setHydrated(true), [])
  return hydrated
}

export function splitLocalePath(logicalPathname: string): { locale: Locale; routePath: string } {
  const trimmed = logicalPathname === '/' ? '/' : logicalPathname.replace(/\/+$/, '')
  if (trimmed === '/en' || trimmed.startsWith('/en/')) {
    const rest = trimmed.slice(3) || '/'
    return { locale: 'en', routePath: rest }
  }
  return { locale: DEFAULT_LOCALE, routePath: trimmed || '/' }
}

export interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
  search?: Record<string, string | undefined>
  hash?: string
  exact?: boolean
  resetScroll?: boolean
}

export const AppLink = forwardRef<HTMLAnchorElement, AppLinkProps>(function AppLink(
  { to, search, hash, exact = true, resetScroll = true, onClick, ...rest },
  ref,
) {
  const loc = useLocation()
  const normCurrent = loc.pathname === '/' ? '/' : loc.pathname.replace(/\/+$/, '')
  const normTo = to === '/' ? '/' : to.replace(/\/+$/, '')
  const isCurrent = exact ? normCurrent === normTo : normCurrent === normTo || normCurrent.startsWith(`${normTo}/`)

  let query = ''
  if (search) {
    const sp = new URLSearchParams()
    for (const [k, v] of Object.entries(search)) {
      if (v !== undefined && v !== '') sp.set(k, v)
    }
    const qs = sp.toString()
    if (qs) query = `?${qs}`
  }
  const hashPart = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : ''
  const href = `${withBase(to)}${query}${hashPart}`

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank'
    ) {
      return
    }
    e.preventDefault()
    navigateTo(to, { search, hash, resetScroll })
  }

  return (
    <a
      ref={ref}
      href={href}
      aria-current={isCurrent ? 'page' : rest['aria-current']}
      onClick={handleClick}
      {...rest}
    />
  )
})
