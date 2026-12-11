import { HugeiconsIcon } from '@hugeicons/react'
import { MenuIcon, MoonStarIcon, Sun01Icon, XIcon } from '@hugeicons/core-free-icons'
import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { CATALOG, PAGES, SOON, VERSION } from '@/docs/content'
import { cn } from '@/lib/utils'

import { GitHubMark, Rivets, VersionTag, Wordmark, column } from './chrome'
import { REPO_URL, localizedPath, withBase, type Locale } from './i18n'
import { DocLink } from './links'
import { AppLink, splitLocalePath, useLocation } from './router-lite'
import { turnTheme, useTheme, warmTheme } from './theme'
import { UI } from './ui'

type MenuId = 'docs'

function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme] = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      onPointerEnter={warmTheme}
      onFocus={warmTheme}
      onClick={(event) => turnTheme(theme === 'dark' ? 'light' : 'dark', event.currentTarget)}
      aria-label={UI[locale].theme.label}
    >
      <HugeiconsIcon icon={Sun01Icon} className="dark:hidden" />
      <HugeiconsIcon icon={MoonStarIcon} className="hidden dark:block" />
    </Button>
  )
}

const STARS_KEY = 'bkdesign-stars'
let starsRequest: Promise<number | null> | null = null

function loadStars(): Promise<number | null> {
  try {
    const cached = sessionStorage.getItem(STARS_KEY)
    if (cached !== null) return Promise.resolve(Number(cached))
  } catch {}
  starsRequest ??= fetch(`https://api.github.com/repos/${new URL(REPO_URL).pathname.slice(1)}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((repo: { stargazers_count?: number } | null) => {
      const n = typeof repo?.stargazers_count === 'number' && repo.stargazers_count > 0 ? repo.stargazers_count : null
      try {
        if (n !== null) sessionStorage.setItem(STARS_KEY, String(n))
      } catch {}
      return n
    })
    .catch(() => null)
  return starsRequest
}

function useStars() {
  const [stars, setStars] = useState<number | null>(null)
  useEffect(() => {
    let live = true
    loadStars().then((n) => live && setStars(n))
    return () => {
      live = false
    }
  }, [])
  return stars
}

function GitHubButton({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const stars = useStars()
  const tag = locale === 'zh' ? 'zh-CN' : 'en-US'
  return (
    <Button asChild variant="ghost" size="icon" className={stars === null ? undefined : 'w-auto gap-1.5 px-2.5'}>
      <a
        href={REPO_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={stars === null ? t.nav.github : `${t.nav.github}, ${new Intl.NumberFormat(tag).format(stars)} ${t.nav.stars}`}
      >
        <GitHubMark />
        {stars !== null && (
          <span className="text-ui font-medium tabular-nums text-muted-foreground">
            {new Intl.NumberFormat(tag, { notation: 'compact', maximumFractionDigits: 1 }).format(stars)}
          </span>
        )}
      </a>
    </Button>
  )
}

const item = 'group flex rounded-lg transition-colors duration-100 hover:bg-muted hover:duration-0'

function DocsPanel({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const start = PAGES.filter((p) => p.group === 'start')
  return (
    <div className="flex w-[min(520px,calc(100vw-2rem))] flex-col gap-1 p-2">
      <ul className="flex flex-col gap-0.5">
        {start.map((p) => (
          <li key={p.slug}>
            <NavigationMenuLink asChild>
              <DocLink page={p} locale={locale} className={`${item} flex-col gap-1 px-3 py-2.5`}>
                <span className="text-ui leading-none font-medium text-foreground">{p.title[locale]}</span>
                <span className="text-ui leading-snug text-muted-foreground">{p.description[locale]}</span>
              </DocLink>
            </NavigationMenuLink>
          </li>
        ))}
        <li>
          <NavigationMenuLink asChild>
            <AppLink to={localizedPath('/changelog', locale)} className={`${item} flex-col gap-1 px-3 py-2.5`}>
              <span className="text-ui leading-none font-medium text-foreground">{t.changelog.title}</span>
              <span className="text-ui leading-snug text-muted-foreground">{t.changelog.description}</span>
            </AppLink>
          </NavigationMenuLink>
        </li>
        <li>
          <NavigationMenuLink asChild>
            <AppLink to={localizedPath('/sponsors', locale)} className={`${item} flex-col gap-1 px-3 py-2.5`}>
              <span className="text-ui leading-none font-medium text-foreground">{t.sponsors.title}</span>
              <span className="text-ui leading-snug text-muted-foreground">{t.sponsors.short}</span>
            </AppLink>
          </NavigationMenuLink>
        </li>
      </ul>
      <div className="border-t border-border pt-1">
        <NavigationMenuLink asChild>
          <a href={withBase('/llms.txt')} className={`${item} items-center justify-between gap-3 px-3 py-2.5`}>
            <span className="font-mono text-caption text-foreground">llms.txt</span>
            <span className="text-ui text-muted-foreground">{t.nav.llms}</span>
          </a>
        </NavigationMenuLink>
      </div>
    </div>
  )
}

type Hl = { x: number; w: number; instant: boolean }

function Dock({ locale, section }: { locale: Locale; section: string | null }) {
  const t = UI[locale].nav
  const [value, setValue] = useState('')
  const [hl, setHl] = useState<Hl | null>(null)
  const [pointerIn, setPointerIn] = useState(false)
  const [focusIn, setFocusIn] = useState(false)
  const triggers = useRef<Partial<Record<MenuId, HTMLButtonElement | null>>>({})

  const shown = !!hl && (pointerIn || focusIn || value !== '')
  const shownRef = useRef(shown)
  shownRef.current = shown

  const moveTo = useCallback((el: HTMLElement | null | undefined) => {
    if (el) setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !shownRef.current })
  }, [])

  const follow = {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'mouse') moveTo(e.currentTarget)
    },
    onFocus: (e: FocusEvent<HTMLElement>) => moveTo(e.currentTarget),
  }

  return (
    <NavigationMenu
      aria-label={t.primary}
      value={value}
      onValueChange={(v) => {
        setValue(v)
        if (v) moveTo(triggers.current[v as MenuId])
      }}
      delayDuration={80}
      onFocus={() => setFocusIn(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusIn(false)
      }}
    >
      <NavigationMenuList
        onPointerEnter={() => setPointerIn(true)}
        onPointerLeave={() => setPointerIn(false)}
        className="rounded-full border border-border bg-surface/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
      >
        <li
          aria-hidden
          role="presentation"
          className={cn(
            'pointer-events-none absolute inset-y-1 left-0 rounded-full bg-muted shadow-[inset_0_0_0_1px_var(--border)] motion-reduce:transition-opacity',
            hl?.instant ? 'transition-opacity duration-150' : 'transition-[translate,width,opacity] duration-[220ms,220ms,150ms] ease-(--ease-drawer)',
          )}
          style={{ translate: `${hl?.x ?? 0}px 0`, width: hl?.w ?? 0, opacity: shown ? 1 : 0 }}
        />
        <NavigationMenuItem value="docs">
          <NavigationMenuTrigger
            ref={(el) => {
              triggers.current.docs = el
            }}
            {...follow}
            aria-current={section === 'docs' ? 'true' : undefined}
            className={cn(section === 'docs' && 'font-medium text-foreground')}
          >
            {t.docs}
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <DocsPanel locale={locale} />
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <AppLink
              to={localizedPath('/docs', locale)}
              {...follow}
              className={cn(navigationMenuTriggerStyle(), section === 'components' && 'font-medium text-foreground')}
            >
              {t.components}
            </AppLink>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <AppLink
              to={localizedPath('/docs/ai', locale)}
              {...follow}
              className={cn(navigationMenuTriggerStyle(), section === 'ai' && 'font-medium text-foreground')}
            >
              {t.ai}
            </AppLink>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem className="max-lg:hidden">
          <NavigationMenuLink asChild>
            <AppLink
              to={localizedPath('/sponsors', locale)}
              {...follow}
              className={cn(navigationMenuTriggerStyle(), section === 'sponsors' && 'font-medium text-foreground')}
            >
              {t.sponsors}
            </AppLink>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function MobileMenu({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 48rem)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  const row =
    'flex h-11 items-center justify-between gap-3 rounded-lg px-3 text-body text-foreground transition-colors duration-150 hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium'
  const group = 'px-3 pb-2 text-caption font-medium text-muted-foreground'
  const close = (node: ReactNode, key?: string) => (
    <SheetClose key={key} asChild>
      {node}
    </SheetClose>
  )

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={t.nav.menu} className="md:hidden">
          <HugeiconsIcon icon={MenuIcon} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="top"
        overlay={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(e) => {
          e.preventDefault()
          closeRef.current?.focus()
        }}
        className="bottom-0 border-b-0 md:hidden"
      >
        <SheetTitle className="sr-only">{t.nav.menu}</SheetTitle>
        <div className="border-b border-rail">
          <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
            <Rivets at={['bl', 'br']} />
            <span className="relative flex">
              {close(
                <AppLink to={localizedPath('/', locale)} aria-label="BKDesign" className="flex items-center text-foreground">
                  <Wordmark />
                </AppLink>,
              )}
              {close(<VersionTag locale={locale} />)}
            </span>
            <div className="ml-auto flex items-center gap-2">
              <GitHubButton locale={locale} />
              <ThemeToggle locale={locale} />
              <SheetClose asChild>
                <Button ref={closeRef} variant="ghost" size="icon" aria-label={t.nav.close}>
                  <HugeiconsIcon icon={XIcon} />
                </Button>
              </SheetClose>
            </div>
          </div>
        </div>
        <div className={`${column} min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-10`}>
          <nav aria-label={t.nav.primary} className="flex flex-col gap-7">
            <div className="flex flex-col">
              <p className={group}>{t.nav.docs}</p>
              {PAGES.filter((x) => x.group === 'start').map((x) =>
                close(
                  <DocLink page={x} locale={locale} className={row}>
                    {x.title[locale]}
                  </DocLink>,
                  x.slug,
                ),
              )}
              {close(
                <AppLink to={localizedPath('/changelog', locale)} className={row}>
                  {t.changelog.title}
                  <span className="font-mono text-micro text-muted-foreground">v{VERSION}</span>
                </AppLink>,
              )}
              {close(
                <AppLink to={localizedPath('/sponsors', locale)} className={row}>
                  {t.sponsors.title}
                </AppLink>,
              )}
            </div>
            <div className="flex flex-col">
              <p className={group}>{t.nav.components}</p>
              {CATALOG.map((x) =>
                close(
                  <DocLink page={x} locale={locale} className={row}>
                    {x.title[locale]}
                  </DocLink>,
                  x.slug,
                ),
              )}
              {SOON.map((x) => (
                <p key={x.slug} className="flex h-11 items-center justify-between gap-3 px-3 text-body text-faint">
                  {x.title[locale]}
                  <span className="text-caption">{t.docs.soon}</span>
                </p>
              ))}
            </div>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const loc = useLocation()
  const { routePath } = splitLocalePath(loc.pathname)
  const home = routePath === '/'
  const section =
    routePath === '/docs/ai'
      ? 'ai'
      : CATALOG.some((x) => routePath === `/docs/${x.slug}`)
        ? 'components'
        : routePath.startsWith('/docs')
          ? 'docs'
          : routePath.startsWith('/changelog')
            ? 'changelog'
            : routePath === '/sponsors'
              ? 'sponsors'
              : null

  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const solid = scrolled || !home

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rail">
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 transition-[background-color] duration-200 ${
          solid ? 'bg-background/80 backdrop-blur-xl backdrop-saturate-150' : 'bg-transparent'
        }`}
      />
      <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
        <Rivets at={['bl', 'br']} />
        <div className="relative flex shrink-0 items-center">
          <AppLink to={localizedPath('/', locale)} aria-label="BKDesign" className="flex items-center text-foreground">
            <Wordmark />
          </AppLink>
          <VersionTag locale={locale} />
        </div>
        <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
          <Dock locale={locale} section={section} />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <GitHubButton locale={locale} />
          <ThemeToggle locale={locale} />
          <MobileMenu locale={locale} />
        </div>
      </div>
    </header>
  )
}
