import { Fragment, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { CATALOG, PAGES, VERSION } from '@/docs/content'

import { BLINK_URL, LOCALES, LOCALE_KEY, REPO_URL, localizedPath, withBase, type Locale } from './i18n'
import { DocLink } from './links'
import { AppLink, splitLocalePath, useHydrated, useLocation } from './router-lite'
import { UI } from './ui'

/** `code` and **bold** inside a docs string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') ? (
          <code key={i} className="rounded-[5px] border border-border bg-muted px-1 py-px font-mono wrap-anywhere text-[0.86em] text-foreground">
            {p.slice(1, -1)}
          </code>
        ) : p.startsWith('**') ? (
          <strong key={i} className="font-medium text-foreground">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  )
}

export function Wordmark({ className = 'h-9 w-auto' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="size-8 shrink-0">
        <rect x="2" y="2" width="32" height="32" rx="10" fill="currentColor" />
        <ellipse cx="13.5" cy="18" rx="2.5" ry="4.4" fill="var(--background)" />
        <ellipse cx="22.5" cy="18" rx="2.5" ry="4.4" fill="var(--background)" />
      </svg>
      <span className="font-display text-[20px] leading-none tracking-[-0.02em] text-foreground">BKDesign</span>
    </span>
  )
}

export function VersionTag({
  locale,
  ...rest
}: { locale: Locale } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children' | 'className'>) {
  return (
    <AppLink
      {...rest}
      to={localizedPath('/changelog', locale)}
      aria-label={`${UI[locale].changelog.title}: v${VERSION}`}
      className="absolute -bottom-1.5 left-[2.65rem] font-mono text-[0.625rem] leading-none whitespace-nowrap text-faint transition-colors duration-150 before:absolute before:-inset-x-2 before:-inset-y-1.5 hover:text-foreground"
    >
      v{VERSION}
    </AppLink>
  )
}

export function Logo({ className = 'h-10 w-auto', style }: { className?: string; style?: CSSProperties }) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`} style={style}>
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="size-10 shrink-0">
        <rect x="2" y="2" width="36" height="36" rx="11" fill="currentColor" />
        <ellipse cx="15" cy="20" rx="2.8" ry="5" fill="var(--background)" />
        <ellipse cx="25" cy="20" rx="2.8" ry="5" fill="var(--background)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[21px] tracking-[-0.02em] text-foreground">BKDesign</span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.04em] text-muted-foreground">BLINK DESIGN SYSTEM</span>
      </span>
    </span>
  )
}

export function GitHubMark({ className = 'size-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  )
}

export const column = 'relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]'

const rivetAt: Record<'tl' | 'tr' | 'bl' | 'br', CSSProperties> = {
  tl: { left: -0.5, top: -0.5, translate: '-50% -50%' },
  tr: { right: -0.5, top: -0.5, translate: '50% -50%' },
  bl: { left: -0.5, bottom: -0.5, translate: '-50% 50%' },
  br: { right: -0.5, bottom: -0.5, translate: '50% 50%' },
}

export function Rivets({ at = ['tl', 'tr'] }: { at?: (keyof typeof rivetAt)[] }) {
  return (
    <>
      {at.map((k) => (
        <i key={k} aria-hidden className="rivet" style={rivetAt[k]} />
      ))}
    </>
  )
}

export function FrameSection({
  children,
  id,
  className = '',
  inner = '',
}: {
  children: ReactNode
  id?: string
  className?: string
  inner?: string
}) {
  return (
    <section id={id} className={`border-t border-rail ${className}`}>
      <div className={`${column} ${inner}`}>
        <Rivets />
        {children}
      </div>
    </section>
  )
}

function LangSwitch({ locale }: { locale: Locale }) {
  const t = UI[locale].lang
  const loc = useLocation()
  const hydrated = useHydrated()
  const { routePath } = splitLocalePath(loc.pathname)

  return (
    <nav aria-label={t.label} className="flex items-center rounded-full border border-border p-0.5">
      {LOCALES.map((l) => {
        const target = localizedPath(routePath, l)
        return (
          <AppLink
            key={l}
            to={target}
            search={hydrated ? loc.search : undefined}
            hash={hydrated ? loc.hash : undefined}
            resetScroll={false}
            hrefLang={l === 'zh' ? 'zh-CN' : 'en'}
            lang={l === 'zh' ? 'zh-CN' : 'en'}
            aria-current={l === locale ? 'true' : undefined}
            onClick={() => {
              try {
                localStorage.setItem(LOCALE_KEY, l)
              } catch {}
            }}
            className={`press flex h-6 items-center rounded-full px-2.5 ${
              l === locale ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {t[l]}
          </AppLink>
        )
      })}
    </nav>
  )
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = UI[locale]
  const head = 'pb-3 text-caption font-medium text-foreground'
  const link = 'text-ui text-muted-foreground transition-colors duration-150 hover:text-foreground'
  return (
    <footer className="w-full border-t border-rail">
      <div className={`${column} grid grid-cols-2 gap-10 px-6 pt-14 pb-10 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}>
        <Rivets />
        <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
          <a href={BLINK_URL} target="_blank" rel="noreferrer" aria-label="Blink" className="flex items-center text-foreground">
            <Logo />
          </a>
          <p className="max-w-[30ch] text-ui leading-relaxed text-muted-foreground">{t.hero.subtitle}</p>
          <Badge asChild size="lg" className="press h-7 gap-2 pr-3 pl-2.5 text-caption">
            <AppLink to={localizedPath('/changelog', locale)}>
              <span aria-hidden className="size-1.5 rounded-full bg-kind-new" />
              <span className="font-mono">v{VERSION}</span>
              <span aria-hidden className="text-faint">
                ·
              </span>
              {t.nav.whatsNew}
            </AppLink>
          </Badge>
        </div>
        <nav aria-label={t.nav.docs} className="flex flex-col gap-2">
          <p className={head}>{t.nav.docs}</p>
          {PAGES.filter((x) => x.group === 'start').map((x) => (
            <DocLink key={x.slug} page={x} locale={locale} className={link}>
              {x.title[locale]}
            </DocLink>
          ))}
        </nav>
        <nav aria-label={t.docs.resources} className="flex flex-col gap-2 lg:col-start-4 lg:row-start-1">
          <p className={head}>{t.docs.resources}</p>
          <AppLink to={localizedPath('/changelog', locale)} className={link}>
            {t.changelog.title}
          </AppLink>
          <AppLink to={localizedPath('/sponsors', locale)} className={link}>
            {t.sponsors.title}
          </AppLink>
          <a href={withBase('/llms.txt')} className={link}>
            llms.txt
          </a>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className={link}>
            GitHub
          </a>
        </nav>
        <nav aria-label={t.nav.components} className="flex flex-col gap-2 lg:col-start-3 lg:row-start-1">
          <p className={head}>{t.nav.components}</p>
          {CATALOG.map((x) => (
            <DocLink key={x.slug} page={x} locale={locale} className={link}>
              {x.title[locale]}
            </DocLink>
          ))}
        </nav>
      </div>
      <div className="border-t border-rail">
        <div className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-caption text-faint sm:px-10`}>
          <Rivets />
          <p>
            {t.footer}{' '}
            <a href={BLINK_URL} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
              Blink Team
            </a>{' '}
            {t.footerFrom}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-mono">{t.stack}</p>
            <LangSwitch locale={locale} />
          </div>
        </div>
      </div>
    </footer>
  )
}

export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`relative flex items-center justify-center bg-stage ${className}`}>{children}</div>
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-caption text-muted-foreground ${className}`}>{children}</p>
}
