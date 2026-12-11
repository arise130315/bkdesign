// Theme colors shared by every WebGL2 canvas glass control (Switch, Checkbox, RangeSlider).
// Resolves live Blink `--bk-color-*` tokens for Light, Dark, and Elegant themes while keeping
// the verbatim upstream optical palette as fallback.

import { resolveBkTokenHex } from '../../glass-state'

export type GlassThemeName = 'light' | 'dark'

export type GlassTokens = {
  /** Page color the glass refracts where nothing is drawn beneath it. */
  surface: string
  track: string
  accent: string
  accentDeep: string
  frostCenter: string
  frostEdge: string
  text: string
  textMuted: string
  well: string
}

export const glassTokens: Record<GlassThemeName, GlassTokens> = {
  light: {
    surface: '#f5f7f9',
    track: '#c6c5c9',
    accent: '#1d1e1f',
    accentDeep: '#111212',
    frostCenter: '#f9fafc',
    frostEdge: '#e2e4e9',
    text: '#1d1d1f',
    textMuted: '#666666',
    well: 'rgba(0, 0, 0, 0.055)',
  },
  dark: {
    surface: '#17181c',
    track: '#34353b',
    accent: '#e6e6e6',
    accentDeep: '#c2c2c2',
    frostCenter: '#2a2c31',
    frostEdge: '#1c1d21',
    text: '#f5f5f7',
    textMuted: '#919191',
    well: 'rgba(255, 255, 255, 0.06)',
  },
}

let cachedKey = ''
let cachedTokens: GlassTokens | null = null

/** Resolve live Blink CSS variables into hex tokens for the WebGL2 controls renderer. */
export function resolveControlTokens(theme: GlassThemeName, scopeEl?: Element | null): GlassTokens {
  const base = glassTokens[theme]
  if (typeof document === 'undefined' || !document.body) return base
  const root = document.documentElement
  const appearance = root.getAttribute('data-appearance') ?? ''
  const scopedTheme = scopeEl?.closest?.('[data-theme]')?.getAttribute('data-theme') ?? ''
  const key = `${theme}|${appearance}|${scopedTheme}`
  if (key === cachedKey && cachedTokens) return cachedTokens

  const surface = resolveBkTokenHex('--bk-color-background-plate', base.surface, scopeEl)
  const accent = resolveBkTokenHex('rgb(var(--bk-color-public-normal))', base.accent, scopeEl)
  const accentDeep = resolveBkTokenHex('rgb(var(--bk-color-public-pressed))', base.accentDeep, scopeEl)
  const text = resolveBkTokenHex('--bk-color-text-primary', base.text, scopeEl)
  const textMuted = resolveBkTokenHex('--bk-color-text-secondary', base.textMuted, scopeEl)
  const isElegant = theme === 'light' && appearance === 'elegant'

  cachedKey = key
  cachedTokens = {
    surface,
    track: isElegant ? '#d4cdbf' : base.track,
    accent,
    accentDeep,
    frostCenter: isElegant ? '#fcfaf5' : base.frostCenter,
    frostEdge: isElegant ? '#ebe5d9' : base.frostEdge,
    text,
    textMuted,
    well: base.well,
  }
  return cachedTokens
}

export function invalidateControlTokensCache(): void {
  cachedKey = ''
  cachedTokens = null
}

export function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}
