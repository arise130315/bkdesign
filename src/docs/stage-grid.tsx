import type { ReactNode } from 'react'

/**
 * Radial-faded 40px hairline backdrop grid (matching liquidglass.onemorethink.dev Press/Open stages)
 * so clear WebGL2 liquid glass visibly refracts crisp geometric lines behind it.
 */
export function GridBackdrop({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-[260px] w-full max-w-[560px] items-center justify-center">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-content-center"
        style={{
          maskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, #000 35%, transparent 100%)',
        }}
      >
        <div className="grid grid-cols-[repeat(13,40px)] grid-rows-[repeat(7,40px)] gap-px bg-black/10 p-px dark:bg-white/10">
          {Array.from({ length: 91 }, (_, i) => (
            <span key={i} className="bg-stage" />
          ))}
        </div>
      </div>
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">{children}</div>
    </div>
  )
}
