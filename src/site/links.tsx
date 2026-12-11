import { forwardRef, type AnchorHTMLAttributes } from 'react'

import type { DocPage } from '@/docs/content'

import { localizedPath, type Locale } from './i18n'
import { AppLink } from './router-lite'

export const DocLink = forwardRef<
  HTMLAnchorElement,
  { page: DocPage; locale: Locale } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
>(function DocLink({ page, locale, children, ...rest }, ref) {
  const path = page.slug === 'introduction' ? localizedPath('/docs', locale) : localizedPath(`/docs/${page.slug}`, locale)
  return (
    <AppLink ref={ref} to={path} exact {...rest}>
      {children}
    </AppLink>
  )
})
