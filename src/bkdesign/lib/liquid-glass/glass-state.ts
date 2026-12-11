'use client';

// Single source of truth for Blink Liquid Glass runtime state:
// - Global user toggle (`html[data-bk-glass="off"]`, Settings -> General)
// - OS accessibility (`prefers-reduced-transparency: reduce`)
// - Blink 3-theme color resolution (Light / Dark / Elegant)

import { useSyncExternalStore } from 'react';

type Listener = () => void;

const listeners = new Set<Listener>();
let initialized = false;
let currentEnabled = true;

function computeEnabled(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (document.documentElement.getAttribute('data-bk-glass') === 'off') return false;
  if (typeof window.matchMedia === 'function') {
    if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return false;
  }
  return true;
}

function notifyIfChanged(): void {
  const next = computeEnabled();
  if (next === currentEnabled) return;
  currentEnabled = next;
  for (const listener of listeners) listener();
}

function ensureSubscribed(): void {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return;
  initialized = true;
  currentEnabled = computeEnabled();

  if (typeof MutationObserver !== 'undefined') {
    const mo = new MutationObserver(notifyIfChanged);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-bk-glass'],
    });
  }

  if (typeof window.matchMedia === 'function') {
    const mq = window.matchMedia('(prefers-reduced-transparency: reduce)');
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', notifyIfChanged);
    }
  }
}

/** True when Liquid Glass WebGL2 rendering is globally enabled and allowed by OS transparency prefs. */
export function isBkGlassEnabled(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  ensureSubscribed();
  return computeEnabled();
}

export function subscribeBkGlassEnabled(listener: Listener): () => void {
  ensureSubscribed();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** React hook synced with `html[data-bk-glass="off"]` and `prefers-reduced-transparency: reduce`. */
export function useBkGlassEnabled(): boolean {
  return useSyncExternalStore(
    subscribeBkGlassEnabled,
    () => isBkGlassEnabled(),
    () => false,
  );
}

/** Resolve light/dark polarity for an element in Blink (respects scoped data-theme, html.dark, system prefers-color-scheme). */
export function resolveBkTheme(el?: Element | null): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'light';
  const scoped = el?.closest?.('[data-theme]')?.getAttribute('data-theme');
  if (scoped === 'dark') return 'dark';
  if (scoped === 'light') return 'light';
  const root = document.documentElement;
  const rootTheme = root.getAttribute('data-theme');
  if (rootTheme === 'dark' || root.classList.contains('dark')) return 'dark';
  if (rootTheme === 'light') return 'light';
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

/** Parse any resolved CSS color (`rgb(r, g, b)`, `rgba(...)`, `#hex`) to a 6-digit `#rrggbb` hex string. */
export function cssColorToHex(css: string, fallback: string): string {
  const trimmed = css.trim();
  if (!trimmed) return fallback;
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed;
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const [, r, g, b] = trimmed;
    return `#${r}${r}${g}${g}${b}${b}`;
  }
  const rgbMatch = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(trimmed);
  if (rgbMatch) {
    const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return `#${toHex(Number(rgbMatch[1]))}${toHex(Number(rgbMatch[2]))}${toHex(Number(rgbMatch[3]))}`;
  }
  return fallback;
}

let colorProbeEl: HTMLSpanElement | null = null;

/** Resolve a Blink CSS color expression (e.g. `var(--bk-color-public-normal)` or `rgb(var(--bk-color-error-normal))`) to `#rrggbb`. */
export function resolveBkTokenHex(cssExpr: string, fallback: string, scopeEl?: Element | null): string {
  if (typeof document === 'undefined' || !document.body) return fallback;
  const host = (scopeEl instanceof HTMLElement ? scopeEl : document.documentElement);
  const raw = cssExpr.startsWith('--') ? getComputedStyle(host).getPropertyValue(cssExpr).trim() : cssExpr;
  if (/^\d+\s*,\s*\d+\s*,\s*\d+$/.test(raw)) {
    return cssColorToHex(`rgb(${raw})`, fallback);
  }
  if (!colorProbeEl || !colorProbeEl.isConnected) {
    colorProbeEl = document.createElement('span');
    colorProbeEl.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;width:0;height:0';
    colorProbeEl.setAttribute('data-glass-skip', '');
    document.body.appendChild(colorProbeEl);
  }
  colorProbeEl.style.color = '';
  colorProbeEl.style.color = cssExpr.startsWith('--') ? `var(${cssExpr})` : cssExpr;
  const computed = getComputedStyle(colorProbeEl).color;
  return cssColorToHex(computed, fallback);
}
