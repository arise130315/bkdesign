import { useSyncExternalStore } from 'react'

import { THEME_KEY } from './i18n'

export const BAR = { light: '#fbfbfc', dark: '#08090a' }
export type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()
const read = (): Theme =>
  typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'

export function useTheme(): [Theme, (t: Theme) => void] {
  const theme = useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => 'light' as Theme,
  )
  return [theme, setTheme]
}

const TURN = {
  look: 'band' as const,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
}

const PALETTE = {
  dark: {
    a: [0.6845, 0.4668, 0.5485] as [number, number, number],
    b: [0.3523, 0.3275, 0.4449] as [number, number, number],
    c: [0.5, 0.5, 0.5] as [number, number, number],
    d: [0.8777, 0.2144, 0.525] as [number, number, number],
  },
  light: {
    a: [0.2145, 0.5587, 0.8347] as [number, number, number],
    b: [0.258, 0.2285, 0.173] as [number, number, number],
    c: [0.5, 0.5, 0.5] as [number, number, number],
    d: [0.3511, 0.9302, 0.6401] as [number, number, number],
  },
}

const sweep = () => import('@/bkdesign/lib/liquid-glass/glass-sweep')
export const warmTheme = () => void sweep().catch(() => {})

export function turnTheme(t: Theme, control: Element) {
  sweep().then(
    ({ sweepFrom, sweepPage }) => {
      const { at, keep, above } = sweepFrom(control, 'center')
      const played = sweepPage({
        at,
        keep,
        above,
        from: 'top',
        colors: null,
        tune: { ...TURN, palette: PALETTE[t] },
        work: Promise.resolve(),
        change: () => setTheme(t),
      })
      if (!played) setTheme(t)
    },
    () => setTheme(t),
  )
}

export function setTheme(t: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', t)
  document.documentElement.style.colorScheme = t
  for (const m of document.querySelectorAll('meta[name="theme-color"]')) m.setAttribute('content', BAR[t])
  try {
    localStorage.setItem(THEME_KEY, t)
  } catch {}
  listeners.forEach((l) => l())
  if (typeof ResizeObserver !== 'undefined') {
    const swap = new ResizeObserver(() => {
      swap.disconnect()
      if (typeof document.getAnimations === 'function') {
        for (const a of document.getAnimations()) {
          if ('transitionProperty' in a) a.finish()
        }
      }
    })
    swap.observe(document.documentElement)
  }
}
