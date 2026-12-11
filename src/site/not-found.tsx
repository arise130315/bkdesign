import { Button } from '@/components/ui/button'

import { localizedPath, type Locale } from './i18n'
import { AppLink } from './router-lite'
import { UI } from './ui'

export function NotFound({ locale }: { locale: Locale }) {
  const t = UI[locale].notFound
  return (
    <main className="mx-auto flex max-w-md flex-col items-center gap-3 px-6 py-32 text-center">
      <h1 className="font-display text-[28px] tracking-[-0.01em] text-foreground">{t.title}</h1>
      <p className="text-body text-muted-foreground">{t.body}</p>
      <Button asChild className="mt-3">
        <AppLink to={localizedPath('/', locale)}>{t.home}</AppLink>
      </Button>
    </main>
  )
}
