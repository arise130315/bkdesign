import { Rivets, column } from './chrome'
import { localizedPath, type Locale } from './i18n'
import { AppLink } from './router-lite'
import { UI } from './ui'

const UNITS = 10
const LAYERS = [0.5, 1, 2, 4, 8]

function EdgeBlur({ side }: { side: 'left' | 'right' }) {
  const angle = side === 'left' ? 270 : 90
  const slice = 100 / (LAYERS.length + 1)
  return (
    <span aria-hidden className={`band-blur pointer-events-none absolute inset-y-0 w-(--edge) ${side === 'left' ? 'left-0' : 'right-0'}`}>
      {LAYERS.map((px, i) => {
        const stops = [0, 1, 1, 0].map((alpha, j) => `rgb(0 0 0 / ${alpha}) ${(i + j) * slice}%`).join(', ')
        const mask = `linear-gradient(${angle}deg, ${stops})`
        return (
          <span
            key={px}
            className="absolute inset-0"
            style={{
              maskImage: mask,
              WebkitMaskImage: mask,
              backdropFilter: `blur(${px}px)`,
              WebkitBackdropFilter: `blur(${px}px)`,
            }}
          />
        )
      })}
    </span>
  )
}

export function AnnounceBand({ locale }: { locale: Locale }) {
  const t = UI[locale].band
  const half = Array.from({ length: UNITS }, (_, i) => (
    <span key={i} className="flex shrink-0 items-center">
      <span className="px-4">{t.text}</span>
      <i className="size-1 shrink-0 rounded-full bg-faint" />
    </span>
  ))
  return (
    <div className="relative z-[41] border-b border-rail">
      <div className={column}>
        <Rivets at={['bl', 'br']} />
        <AppLink
          to={localizedPath('/docs', locale)}
          data-sweep-above=""
          className="band relative flex h-(--band) items-center overflow-hidden text-caption font-medium whitespace-nowrap text-foreground -outline-offset-2 [--edge:3rem] sm:[--edge:5rem]"
        >
          <span className="sr-only">{t.label}</span>
          <span aria-hidden className="band-window flex w-full overflow-hidden">
            <span className="band-track flex w-max min-w-[200%] shrink-0">
              <span className="flex flex-[1_0_auto] items-center justify-around">{half}</span>
              <span className="flex flex-[1_0_auto] items-center justify-around">{half}</span>
            </span>
          </span>
          <span aria-hidden className="band-still w-full items-center justify-center">
            {t.text}
          </span>
          <EdgeBlur side="left" />
          <EdgeBlur side="right" />
        </AppLink>
      </div>
    </div>
  )
}
