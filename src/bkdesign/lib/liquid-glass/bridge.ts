'use client'

// BkGlassBridge — Sitewide imperative WebGL2 Liquid Glass attachment engine.
//
// Follows bilalgursen/liquid-glass docs + Blink bkdesign rules strictly:
//   - Floating light dock (`.bk-dock:not(.bk-dock--dark)`): `material="clear"` with FLOATING_CHROME_OPTICS.
//   - Card containers (`.bk-card`, `.stg-card`, `.produced-file`, `.bk-composer`, etc.) deliberately
//     keep Blink's crisp native `bk-glass.css` white-glass card styling (per user preference);
//     opt-in hero/showcase glass cards remain available via `<BkGlassCard />`.
//   - Compact/medium alert/confirm/approval dialogs (`.bk-dialog-backdrop > .bk-dialog-toast`,
//     `.skill-approval`, `.connector-enable-dialog`, `.deploy-modal`): `material="clear"` with
//     high-contrast DIALOG_OPTICS (84% light / 80% dark, 14px blur) and `except: '.bk-dialog-backdrop'`
//     so text and buttons stay crisp over colourful backgrounds; full-screen workbench modals
//     (Settings `.modal-settings`, BKDesign `.design-board`, Command Center `.wb-dialog`, etc.)
//     stay solid reading surfaces.
//   - Floating overlay panes & menus (`.bk-menu`, `.comment-popover`, `.qs-palette`, etc.):
//     `material="clear"` with verbatim PANE_OPTICS (no backdrop skip so menus inside modals refract
//     the real modal surface instead of bleeding through to the page underneath).
//   - Neutral/secondary/menu/trigger/pill buttons: `material="clear"` with verbatim GlassButton
//     hover swell, cursor-tracking specular light, press spring, gel pull, and cohesion.
//   - Solid colored CTA buttons (primary/danger/warning/send/export/install): `material="tinted"`
//     reading their exact Blink `--bk-color-*` fill with full hover swell, press glow, and gel pull.
//   - Search boxes (`.bk-search-box`): `material="clear"` with verbatim INPUT_OPTICS.
//
// Single source of truth: delegates directly to `attachGlassLayer` from `glass-layer.tsx`.

import { attachGlassLayer, type AttachGlassLayerOptions } from './glass-layer'
import { isBkGlassEnabled } from './glass-state'
import {
  DIALOG_BLUR,
  DIALOG_OPTICS,
  DIALOG_TINT,
  FLOATING_CHROME_BLUR,
  FLOATING_CHROME_OPTICS,
  FLOATING_CHROME_TINT,
  INPUT_BLUR,
  INPUT_OPTICS,
  INPUT_TINT,
  INTERACTIVE_CARD_OPTICS,
  INTERACTIVE_CARD_TINT,
  INTERACTIVE_VIVID_CARD_OPTICS,
  PANE_BLUR,
  PANE_OPTICS,
  PANE_TINT,
} from './presets'

export type GlassBridgeRule = {
  id: string
  selector: string
  options: Omit<AttachGlassLayerOptions, 'dropletRef' | 'tuneRef' | 'pulseHoldRef' | 'pokeRef' | 'pulseRef' | 'nodRef'>
  keepShadow?: boolean
  cardSurface?: boolean
}

export const GLASS_BRIDGE_RULES: readonly GlassBridgeRule[] = [
  // 1. Floating chrome surface (light dock; .bk-composer and cards keep native bk-glass.css styling)
  {
    id: 'floating-chrome',
    selector: '.bk-dock:not(.bk-dock--dark)',
    options: {
      material: 'clear',
      tint: FLOATING_CHROME_TINT,
      blur: FLOATING_CHROME_BLUR,
      optics: FLOATING_CHROME_OPTICS,
      swell: false,
      pull: false,
    },
    keepShadow: true,
  },
  // 2. Compact/medium Liquid Glass dialogs (alerts, confirmations, approvals — high-contrast DIALOG_OPTICS).
  // Full-screen/multi-column workbench modals (Settings .modal-settings, BKDesign .design-board,
  // Command Center .wb-dialog, etc.) intentionally stay crisp opaque surfaces per upstream layout rules.
  {
    id: 'floating-dialog',
    selector: [
      '.bk-dialog-backdrop > .bk-dialog-toast',
      '.bk-dialog-backdrop > .bk-dialog.skill-approval',
      '.bk-dialog-backdrop > .bk-dialog.connector-enable-dialog',
      '.bk-dialog-backdrop > .bk-dialog.deploy-modal',
    ].join(', '),
    options: {
      material: 'clear',
      tint: DIALOG_TINT,
      blur: DIALOG_BLUR,
      optics: DIALOG_OPTICS,
      except: '.bk-dialog-backdrop',
      swell: false,
      pull: false,
    },
    keepShadow: true,
  },
  // 3b. Floating overlay panes & menus (no .bk-dialog-backdrop skip so menus inside modals refract the modal)
  {
    id: 'floating-pane',
    selector: [
      '.bk-dialog-toast:not(.bk-dialog-backdrop > .bk-dialog-toast)',
      '.bk-menu:not(.bk-menu--dark)',
      '.comment-popover',
      '.qs-palette',
      '.chat-history-menu',
      '.inline-switcher__popover',
      '.palette-tweaks',
      '.staged-preview-card',
    ].join(', '),
    options: {
      material: 'clear',
      tint: PANE_TINT,
      blur: PANE_BLUR,
      optics: PANE_OPTICS,
      swell: false,
      pull: false,
    },
    keepShadow: true,
  },
  // 4. Clear Liquid Glass interactive controls (verbatim GlassButton default: clear + swell + cursorLight + pull)
  {
    id: 'clear-control',
    selector: [
      '.bk-button--secondary',
      '.bk-button--menu',
      '.home-hero__model-trigger',
      '.inline-switcher__chip',
      '.home-hero__footer-option',
      '.produced-file-download',
      '.bk-floating-pill',
      '.chat-jump-btn',
      '.app-update-bubble',
      '.bk-chip--action:not(.is-active):not([aria-selected="true"]):not(.active)',
    ].join(', '),
    options: {
      material: 'clear',
      swell: true,
      pull: true,
    },
    keepShadow: false,
  },
  // 4b. Interactive clickable cards (Button-aligned Liquid Glass: hover swell, cursor-tracking
  //     specular rim shimmer, radial press glow, and gentle gel pull; static/disabled/overflow-clipped
  //     container cards and .bk-composer/.stg-card stay crisp native surfaces).
  {
    id: 'interactive-card',
    selector: [
      '.bk-card:not(.bk-card--static):not(.bk-glass--vivid):not(:disabled):not([aria-disabled="true"]):not(.recent-projects__card):not(.ds-card):not(.automation-group)',
      '.bk-choice__item:not(:disabled)',
      '.agent-card-installed:not(.disabled)',
    ].join(', '),
    options: {
      material: 'clear',
      tint: INTERACTIVE_CARD_TINT,
      blur: 0,
      restHeight: 44,
      maxGrowPx: 2.5,
      optics: INTERACTIVE_CARD_OPTICS,
      swell: true,
      pull: true,
    },
    keepShadow: false,
  },
  // 4c. Interactive vivid solid-color clickable cards (e.g. Memory SOUL / IDENTITY profile cards)
  {
    id: 'interactive-vivid-card',
    selector: '.memory-profile-card:not(:disabled)',
    options: {
      material: 'tinted',
      restHeight: 44,
      maxGrowPx: 2.5,
      optics: INTERACTIVE_VIVID_CARD_OPTICS,
      swell: true,
      pull: true,
    },
    keepShadow: false,
  },
  // 5. Frosted search pill boxes (verbatim INPUT_OPTICS)
  {
    id: 'search-box',
    selector: '.bk-search-box',
    options: {
      material: 'clear',
      tint: INPUT_TINT,
      blur: INPUT_BLUR,
      optics: INPUT_OPTICS,
      swell: false,
      pull: false,
    },
    keepShadow: false,
  },
  // 6. Tinted solid CTA buttons (verbatim GlassButton material="tinted": takes CSS brand/ink/danger/warning fill)
  {
    id: 'tinted-control',
    selector: [
      '.bk-button--primary',
      '.bk-button--danger',
      '.bk-button--warning',
      '.composer-send',
      '.home-hero__submit',
      '.viewer-action-export',
      '.library-install-submit',
      '.chrome-action-primary',
      '.bk-chip--action.is-active',
      '.bk-chip--action[aria-selected="true"]',
      '.bk-chip--action.active',
    ].join(', '),
    options: {
      material: 'tinted',
      swell: true,
      pull: true,
    },
    keepShadow: false,
  },
]

const COMBINED_SELECTOR = GLASS_BRIDGE_RULES.map((r) => r.selector).join(', ')
const VOID_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT', 'IMG', 'SVG', 'CANVAS', 'VIDEO', 'IFRAME', 'HR', 'BR'])

type BridgeEntry = {
  ruleId: string
  canvas: HTMLCanvasElement
  disposeGlass: () => void
  childObserver: MutationObserver
}

function matchRule(el: HTMLElement): GlassBridgeRule | null {
  for (const rule of GLASS_BRIDGE_RULES) {
    if (el.matches(rule.selector)) return rule
  }
  return null
}

function shouldSkipElement(el: HTMLElement): boolean {
  if (VOID_TAGS.has(el.tagName)) return true
  if (
    el.hasAttribute('data-bk-glass-native') ||
    el.hasAttribute('data-glass-skip') ||
    el.hasAttribute('data-glass-popup') ||
    el.hasAttribute('data-glass-anchor')
  ) {
    return true
  }
  // Already owned by a React <BkGlassLayer> / <BkGlassLens> / <BkGlassPopup> (not this bridge)
  if (el.hasAttribute('data-glass-host') && !el.hasAttribute('data-glass-bridge')) return true
  // Buttons inside a BkGlassButtonGroup / BkSplitButton share the parent group's single lens,
  // whereas floating popups/menus anchored nearby still get their own floating pane glass.
  if (!el.matches('.bk-menu, [role="menu"], [role="dialog"]') && el.closest('[data-bk-glass-group]')) return true
  // Respect dark canvas chrome islands and opt-out subtrees
  if (el.closest('.bk-menu--dark, .bk-dock--dark, [data-glass-skip], [data-bk-glass-skip]')) return true
  return false
}

export type GlassBridgeController = {
  /** Force an immediate scan of the root subtree (useful in tests). */
  scan: () => void
  /** Number of currently bridged host elements (useful for telemetry & tests). */
  size: () => number
  /** Tear down every bridged glass canvas and disconnect all observers. */
  dispose: () => void
}

/**
 * Starts observing `root` (defaults to `document.body`) and attaches WebGL2 Liquid Glass
 * surfaces to matching Blink `.bk-*` controls, cards, menus, dialogs, and floating chrome.
 */
export function startBkGlassBridge(root?: HTMLElement | null): GlassBridgeController {
  const entries = new Map<HTMLElement, BridgeEntry>()
  const container = root ?? (typeof document !== 'undefined' ? document.body : null)

  if (!container || typeof MutationObserver === 'undefined' || !isBkGlassEnabled()) {
    return { scan: () => {}, size: () => 0, dispose: () => {} }
  }

  let disposed = false
  let pendingScan = 0
  let fullScanNeeded = false
  const dirtyRoots = new Set<HTMLElement>()
  const dirtyAttrs = new Set<HTMLElement>()

  const detach = (host: HTMLElement) => {
    const entry = entries.get(host)
    if (!entry) return
    entries.delete(host)
    entry.childObserver.disconnect()
    entry.disposeGlass()
    entry.canvas.width = entry.canvas.height = 0
    if (entry.canvas.parentElement === host) {
      entry.canvas.remove()
    }
    delete host.dataset.glassBridge
    delete host.dataset.glassHost
    delete host.dataset.glassKeepShadow
    delete host.dataset.glassCardSurface
    delete host.dataset.glassReady
    delete host.dataset.glassTone
  }

  const attach = (host: HTMLElement, rule: GlassBridgeRule) => {
    if (entries.has(host) || shouldSkipElement(host)) return

    const canvas = document.createElement('canvas')
    canvas.setAttribute('data-glass-canvas', '')
    canvas.setAttribute('data-glass-bridge-canvas', '')
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText = 'position:absolute;z-index:-1;max-width:none;pointer-events:none;width:0;height:0;padding:0;margin:0;border:0;box-sizing:content-box'

    host.dataset.glassBridge = rule.id
    host.dataset.glassHost = ''
    if (rule.keepShadow) host.dataset.glassKeepShadow = ''
    if (rule.cardSurface) host.dataset.glassCardSurface = ''

    host.prepend(canvas)

    const disposeGlass = attachGlassLayer(canvas, rule.options)
    if (!disposeGlass) {
      canvas.remove()
      delete host.dataset.glassBridge
      delete host.dataset.glassHost
      delete host.dataset.glassKeepShadow
      delete host.dataset.glassCardSurface
      return
    }

    // Self-heal if React 18 replaces textContent on a bridged button/chip (e.g. "Save" -> "Saved")
    let healing = false
    const childObserver = new MutationObserver(() => {
      if (disposed || healing || !host.isConnected) return
      if (canvas.parentElement !== host) {
        healing = true
        host.prepend(canvas)
        healing = false
      }
    })
    childObserver.observe(host, { childList: true })

    entries.set(host, {
      ruleId: rule.id,
      canvas,
      disposeGlass,
      childObserver,
    })
  }

  const syncElement = (el: HTMLElement) => {
    if (!el.isConnected || shouldSkipElement(el)) {
      if (entries.has(el)) detach(el)
      return
    }
    const rule = matchRule(el)
    const existing = entries.get(el)
    if (!rule) {
      if (existing) detach(el)
      return
    }
    if (existing && existing.ruleId === rule.id) return
    if (existing) detach(el)
    attach(el, rule)
  }

  const scan = () => {
    if (disposed) return
    if (!isBkGlassEnabled()) {
      for (const host of [...entries.keys()]) detach(host)
      return
    }
    // Prune disconnected hosts first
    for (const host of [...entries.keys()]) {
      if (!host.isConnected) detach(host)
    }
    // Sync all matching descendants
    const matched = container.querySelectorAll<HTMLElement>(COMBINED_SELECTOR)
    for (const el of matched) syncElement(el)
    // Re-check any existing bridged host whose classes/attributes may no longer match
    for (const host of [...entries.keys()]) {
      syncElement(host)
    }
  }

  const flushDirty = () => {
    if (disposed) return
    if (!isBkGlassEnabled()) {
      dirtyRoots.clear()
      dirtyAttrs.clear()
      fullScanNeeded = false
      for (const host of [...entries.keys()]) detach(host)
      return
    }
    if (fullScanNeeded) {
      dirtyRoots.clear()
      dirtyAttrs.clear()
      fullScanNeeded = false
      scan()
      return
    }
    for (const host of [...entries.keys()]) {
      if (!host.isConnected) detach(host)
    }
    for (const rootEl of dirtyRoots) {
      if (!rootEl.isConnected) continue
      if (rootEl.matches(COMBINED_SELECTOR) || entries.has(rootEl)) syncElement(rootEl)
      const matched = rootEl.querySelectorAll<HTMLElement>(COMBINED_SELECTOR)
      for (const el of matched) syncElement(el)
    }
    dirtyRoots.clear()
    for (const el of dirtyAttrs) {
      if (el.isConnected) syncElement(el)
    }
    dirtyAttrs.clear()
  }

  const scheduleScan = (full = false) => {
    if (full) fullScanNeeded = true
    if (disposed || pendingScan) return
    pendingScan = window.requestAnimationFrame(() => {
      pendingScan = 0
      flushDirty()
    })
  }

  const rootObserver = new MutationObserver((records) => {
    if (disposed) return
    let touched = false
    for (const rec of records) {
      if (rec.type === 'attributes') {
        if (rec.target instanceof HTMLElement) {
          if (entries.has(rec.target) || rec.target.matches(COMBINED_SELECTOR)) {
            dirtyAttrs.add(rec.target)
            touched = true
          }
        }
      } else if (rec.addedNodes.length > 0 || rec.removedNodes.length > 0) {
        for (const n of rec.addedNodes) {
          if (n instanceof HTMLElement && !n.hasAttribute('data-glass-canvas')) {
            if (n.closest('[data-bk-liquid-split]')) {
              scan()
              return
            }
            dirtyRoots.add(n)
            touched = true
          }
        }
        for (const n of rec.removedNodes) {
          if (n instanceof HTMLElement && !n.hasAttribute('data-glass-canvas')) {
            // Only prune disconnected entries on removals — no full DOM query needed.
            touched = true
          }
        }
      }
    }
    if (touched) scheduleScan(false)
  })

  rootObserver.observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'aria-selected', 'data-glass-skip', 'data-bk-glass-native', 'data-glass-popup'],
  })

  // Initial synchronous pass so glass attaches immediately on mount
  scan()

  return {
    scan,
    size: () => entries.size,
    dispose: () => {
      if (disposed) return
      disposed = true
      if (pendingScan) {
        window.cancelAnimationFrame(pendingScan)
        pendingScan = 0
      }
      rootObserver.disconnect()
      dirtyRoots.clear()
      dirtyAttrs.clear()
      for (const host of [...entries.keys()]) detach(host)
    },
  }
}
