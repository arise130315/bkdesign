// Single source of truth for Blink Liquid Glass optical presets.
// Keeps bilalgursen/liquid-glass thick-jelly refraction & physics (blur 0 on controls,
// bevel 1.0, refraction 1.0, hover 1.04, press 1.08, PULL, GLOW, COHESION) 100% intact while
// applying the finalized iOS 26 Plan A calibration uniformly across every component:
//   1. Whisper-soft flush ambient drop shadow (shadow 0.28 / 0.20, shadowSoftness 1.60,
//      shadowOffset 0.48, shadowFlush true, shadowFloor 0.15);
//   2. 360° 0.55px (1 physical px on Retina) refined gentle light-reactive dark hairline (#000000,
//      outlineAlpha 0.18 / 0.17, outlineFlatMin 0.62 — crisp on curved side arcs, gently lighter
//      along top/bottom & hover glints without ever erasing or bleaching the outer stroke);
//   3. Dual-mode top/bottom specular highlight:
//      - Light mode: blazing 1px pure #FFFFFF lip melting smoothly over 6–10px into a spotless,
//        subtly sculpted translucent interior (bodyDepth 0.022, inner 0, reflection 0);
//      - Dark mode: razor-sharp ~0.62px obsidian edge blade with zero foggy bloom (dark.rim 0.83).

import type { GlassOptics } from './glass-layer';

/** Finalized iOS 26 Plan A optical calibration tokens (single source of truth). */
export const IOS26_REFINED_TUNE = {
  shadow: 0.28,
  shadowSoftness: 1.6,
  shadowOffset: 0.48,
  shadowFlush: true,
  shadowFloor: 0.15,
  rimWidth: 0.78,
  rim: 1.18,
  outlineGradient: 1,
  outlineWidth: 0.55,
  outlineAlpha: 0.18,
  outlineFlatMin: 0.62,
  iosSpec: 1,
  specWidth: 2.65,
  specSpread: 1.1,
  bodyDepth: 0.022,
  inner: 0,
  reflection: 0,
} as const;

/** Clear GlassButton / BkIconBtn / BkGlassButtonGroup / trigger default tint. */
export const BUTTON_CLEAR_TINT = 0.52;

/**
 * Default optics for all interactive clear Liquid Glass controls (BkGlassButton, BkIconBtn,
 * BkGlassButtonGroup, BkGlassSplitAction, BkGlassPopupAnchor triggers, clear-control bridge):
 * Preserves full thick-jelly refraction & hover/press springs with Plan A 0.55px gentle-gradient
 * dark hairline, light-mode 1px bright lip → slow silky falloff, dark-mode razor blade rim,
 * subtle optical belly volume, and flush soft ambient drop shadow.
 */
export const CONTROL_CLEAR_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: IOS26_REFINED_TUNE.outlineAlpha,
  outlineWidth: IOS26_REFINED_TUNE.outlineWidth,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  outlineFlatMin: IOS26_REFINED_TUNE.outlineFlatMin,
  rim: IOS26_REFINED_TUNE.rim,
  rimWidth: IOS26_REFINED_TUNE.rimWidth,
  iosSpec: IOS26_REFINED_TUNE.iosSpec,
  iosLightPol: 0.85,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  bodyDepth: IOS26_REFINED_TUNE.bodyDepth,
  inner: IOS26_REFINED_TUNE.inner,
  reflection: IOS26_REFINED_TUNE.reflection,
  mirror: 0.12,
  shadow: IOS26_REFINED_TUNE.shadow,
  shadowSoftness: IOS26_REFINED_TUNE.shadowSoftness,
  shadowOffset: IOS26_REFINED_TUNE.shadowOffset,
  shadowFlush: IOS26_REFINED_TUNE.shadowFlush,
  shadowFloor: IOS26_REFINED_TUNE.shadowFloor,
  dark: {
    tintColor: '#24262b',
    tint: BUTTON_CLEAR_TINT,
    outlineColor: '#000000',
    outlineAlpha: 0.56,
    rim: Number((IOS26_REFINED_TUNE.rim * 0.7).toFixed(2)),
    iosLightPol: 0.14,
  },
};

/**
 * Default optics for solid tinted CTA buttons (primary ink, brand, danger, warning):
 * Shares the exact same flush soft diffused shadow, 0.55px hairline, and razor jewel highlight
 * while preserving rich glossy jewel depth (inner 0.16, reflection 0.18).
 */
export const CONTROL_TINTED_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: 0.12,
  outlineWidth: IOS26_REFINED_TUNE.outlineWidth,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  outlineFlatMin: IOS26_REFINED_TUNE.outlineFlatMin,
  rim: IOS26_REFINED_TUNE.rim,
  rimWidth: IOS26_REFINED_TUNE.rimWidth,
  iosSpec: 0.45,
  iosLightPol: 0.22,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  bodyDepth: 0,
  inner: 0.16,
  reflection: 0.18,
  shadow: IOS26_REFINED_TUNE.shadow,
  shadowSoftness: IOS26_REFINED_TUNE.shadowSoftness,
  shadowOffset: IOS26_REFINED_TUNE.shadowOffset,
  shadowFlush: IOS26_REFINED_TUNE.shadowFlush,
  shadowFloor: IOS26_REFINED_TUNE.shadowFloor,
  dark: {
    outlineColor: '#000000',
    outlineAlpha: 0.28,
    rim: Number((IOS26_REFINED_TUNE.rim * 0.7).toFixed(2)),
    iosLightPol: 0.22,
  },
};

/** GlassCard optics (radial rim bend + 3px frost + 1.5x saturation + iOS 26 0.55px hairline). */
export const CARD_TINT = 0.85;
export const CARD_BLUR = 3;
export const CARD_DARK = {
  tintColor: '#24262b',
  tint: 0.62,
  borderColor: '#ffffff',
  borderAlpha: 0,
  outlineColor: '#000000',
  outlineAlpha: 0.48,
  rim: 0.62,
  iosLightPol: 0.14,
} as const;

export const CARD_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#ffffff',
  borderAlpha: 0,
  borderWidth: 0.8,
  outlineColor: '#000000',
  outlineAlpha: 0.15,
  outlineWidth: IOS26_REFINED_TUNE.outlineWidth,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  outlineFlatMin: IOS26_REFINED_TUNE.outlineFlatMin,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0.8,
  rim: 0.72,
  rimWidth: 0.68,
  iosSpec: 0.82,
  iosLightPol: 0.85,
  specWidth: 2.35,
  specSpread: 1.02,
  bodyDepth: 0,
  inner: 0,
  reflection: 0,
  caustic: 0.1,
  fresnel: 0.28,
  mirror: 0,
  cursorLight: false,
  shadow: 0,
  dark: { ...CARD_DARK },
};

/**
 * Floating surface optics shared by Popup/Menu/Select/Popover, Toast, Accordion, and Dock:
 * Balanced 42% light / 48% dark frosted veil with 4.8px Gaussian sigma frost (100% pure frostMix,
 * no ghost bleed), radial edge bend, iOS 26 0.55px gentle-gradient dark hairline, and crisp
 * top/bottom specular highlight — keeps frosted backdrop unmistakably legible over light text and
 * cards while maintaining >11:1 menu foreground readability.
 */
export const PANE_TINT = 0.42;
export const PANE_BLUR = 4.8;
export const PANE_DARK = {
  tintColor: '#222429',
  tint: 0.48,
  borderColor: '#ffffff',
  borderAlpha: 0,
  outlineColor: '#000000',
  outlineAlpha: 0.5,
  rim: 0.64,
  iosLightPol: 0.14,
} as const;

export const PANE_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#ffffff',
  borderAlpha: 0,
  borderWidth: 0.6,
  outlineColor: '#000000',
  outlineAlpha: 0.16,
  outlineWidth: IOS26_REFINED_TUNE.outlineWidth,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  outlineFlatMin: IOS26_REFINED_TUNE.outlineFlatMin,
  frostMix: 1,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0.85,
  rim: 0.78,
  rimWidth: 0.7,
  iosSpec: 0.85,
  iosLightPol: 0.85,
  specWidth: 2.4,
  specSpread: 1.05,
  bodyDepth: 0,
  inner: IOS26_REFINED_TUNE.inner,
  reflection: IOS26_REFINED_TUNE.reflection,
  caustic: 0.15,
  fresnel: 0.35,
  mirror: 0,
  cursorLight: false,
  shadow: 0,
  dark: { ...PANE_DARK },
};

/**
 * High-contrast modal dialog optics (confirm / alert / approval dialogs over colorful cards):
 * Keeps full radial rim refraction + iOS 26 0.55px hairline while raising frost & tint
 * (84% light, 80% #24262b dark, 14px blur) so title, body, and buttons stay effortlessly legible.
 */
export const DIALOG_TINT = 0.84;
export const DIALOG_BLUR = 14;
export const DIALOG_OPTICS: GlassOptics = {
  ...PANE_OPTICS,
  frostMix: 0.94,
  outlineAlpha: 0.17,
  dark: {
    tintColor: '#24262b',
    tint: 0.8,
    borderColor: '#ffffff',
    borderAlpha: 0,
    outlineColor: '#000000',
    outlineAlpha: 0.54,
    rim: 0.6,
    iosLightPol: 0.14,
  },
};

/**
 * Compact floating chrome / dock optics:
 * Uses the exact PANE radial refraction + iOS 26 0.55px hairline with slightly lighter blur (8px)
 * for crispness over dense chat/canvas content, preserving Blink's soft CSS elevation underneath.
 */
export const FLOATING_CHROME_TINT = 0.72;
export const FLOATING_CHROME_BLUR = 8;
export const FLOATING_CHROME_OPTICS: GlassOptics = {
  ...PANE_OPTICS,
  outlineAlpha: 0.17,
  dark: {
    tintColor: '#24262b',
    tint: 0.66,
    borderColor: '#ffffff',
    borderAlpha: 0,
    outlineColor: '#000000',
    outlineAlpha: 0.5,
    rim: 0.68,
    iosLightPol: 0.14,
  },
};

/**
 * Search & Input frosted capsule optics (BkGlassSearch, BkGlassInput, .bk-search-box, .bk-search-field):
 * Plan A calibrated 48% translucent tint & 3.5px frost with refined 0.55px gentle-gradient dark hairline
 * (outlineAlpha 0.17), blazing 1px pure white lip → slow silky falloff, subtly sculpted spotless interior,
 * and whisper-soft flush diffused shadow (shadow 0.20).
 */
export const INPUT_TINT = 0.48;
export const INPUT_BLUR = 3.5;
export const INPUT_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: 0.17,
  outlineWidth: IOS26_REFINED_TUNE.outlineWidth,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  outlineFlatMin: IOS26_REFINED_TUNE.outlineFlatMin,
  bodyDepth: IOS26_REFINED_TUNE.bodyDepth,
  inner: IOS26_REFINED_TUNE.inner,
  reflection: IOS26_REFINED_TUNE.reflection,
  caustic: 0.2,
  rim: Number((IOS26_REFINED_TUNE.rim * 0.94).toFixed(2)),
  rimWidth: 0.74,
  iosSpec: IOS26_REFINED_TUNE.iosSpec,
  iosLightPol: 0.85,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  mirror: 0,
  saturation: 1.5,
  shadow: 0.2,
  shadowSoftness: IOS26_REFINED_TUNE.shadowSoftness,
  shadowOffset: IOS26_REFINED_TUNE.shadowOffset,
  shadowFlush: IOS26_REFINED_TUNE.shadowFlush,
  shadowFloor: IOS26_REFINED_TUNE.shadowFloor,
  dark: {
    tintColor: '#24262b',
    tint: 0.66,
    outlineColor: '#000000',
    outlineAlpha: 0.56,
    rim: Number((IOS26_REFINED_TUNE.rim * 0.7 * 0.94).toFixed(2)),
    iosLightPol: 0.14,
  },
};

/** CSS elevation shadow matching soft wide-diffused iOS 26 floating panes (WebGL shadow is 0). */
export const CARD_SHADOW_CSS = '0 10px 28px rgba(0, 0, 0, 0.055), 0 2px 10px rgba(0, 0, 0, 0.035)';
export const DIALOG_SHADOW_CSS = '0 22px 56px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.05)';
