// Single source of truth for Blink Liquid Glass optical presets.
// Keeps bilalgursen/liquid-glass thick-jelly refraction & physics (tint 0.60, blur 0 on controls,
// bevel 1.0, refraction 1.0, hover 1.04, press 1.08, PULL, GLOW, COHESION) 100% intact while
// applying the finalized iOS 26 calibration uniformly across every component:
//   1. Soft wide-diffused ambient drop shadow (shadow 0.24, shadowSoftness 1.45, shadowOffset 0.42);
//   2. 360° dark directional gradient hairline (#000000 in both light & dark, crisp at curved side
//      arcs and fading gently across top/bottom, with Option 1 cursor-tracking rim shimmer on hover);
//   3. Razor-sharp top/bottom crescent specular highlight (iosSpec 0.90, specWidth 1.10px,
//      specSpread 0.65) and spotless clean interior (inner 0.03, reflection 0.02).

import type { GlassOptics } from './glass-layer';

/** Finalized iOS 26 optical calibration tokens (single source of truth). */
export const IOS26_REFINED_TUNE = {
  shadow: 0.24,
  shadowSoftness: 1.45,
  shadowOffset: 0.42,
  rimWidth: 0.78,
  rim: 0.92,
  outlineGradient: 1,
  outlineWidth: 0.9,
  outlineAlpha: 0.26,
  iosSpec: 0.9,
  specWidth: 1.1,
  specSpread: 0.65,
  inner: 0.03,
  reflection: 0.02,
} as const;

/** Clear GlassButton / BkIconBtn / BkGlassButtonGroup / trigger default tint. */
export const BUTTON_CLEAR_TINT = 0.6;
/** Interactive clickable card default tint (crisp light surface + button-grade specular & hover shimmer). */
export const INTERACTIVE_CARD_TINT = 0.72;

/**
 * Default optics for all interactive clear Liquid Glass controls (BkGlassButton, BkIconBtn,
 * BkGlassButtonGroup, BkGlassSplitAction, BkGlassPopupAnchor triggers, clear-control bridge):
 * Preserves full thick-jelly refraction & hover/press springs with iOS 26 top/bottom crescent
 * highlight, Option 1 hover rim shimmer, dark gradient outer hairline, and soft diffused shadow.
 */
export const CONTROL_CLEAR_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: IOS26_REFINED_TUNE.outlineAlpha,
  outlineWidth: IOS26_REFINED_TUNE.outlineWidth,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  rim: IOS26_REFINED_TUNE.rim,
  rimWidth: IOS26_REFINED_TUNE.rimWidth,
  iosSpec: IOS26_REFINED_TUNE.iosSpec,
  iosLightPol: 0.85,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  inner: IOS26_REFINED_TUNE.inner,
  reflection: IOS26_REFINED_TUNE.reflection,
  mirror: 0.12,
  shadow: IOS26_REFINED_TUNE.shadow,
  shadowSoftness: IOS26_REFINED_TUNE.shadowSoftness,
  shadowOffset: IOS26_REFINED_TUNE.shadowOffset,
  shadowFlush: false,
  dark: {
    tintColor: '#24262b',
    tint: BUTTON_CLEAR_TINT,
    outlineColor: '#000000',
    outlineAlpha: 0.61,
    rim: Number((IOS26_REFINED_TUNE.rim * 0.88).toFixed(2)),
    iosLightPol: 0.14,
  },
};

/**
 * Interactive clickable cards (.bk-card interactive items, .bk-choice__item):
 * Shares CONTROL_CLEAR_OPTICS iOS 26 specular highlight, cursor-tracking hover rim shimmer,
 * radial press glow, and dark directional gradient hairline, with slightly calmer ambient
 * shadow & outline calibrated for multi-card grids and list stacks.
 */
export const INTERACTIVE_CARD_OPTICS: GlassOptics = {
  ...CONTROL_CLEAR_OPTICS,
  outlineAlpha: 0.22,
  shadow: 0.2,
  shadowSoftness: 1.5,
  shadowOffset: 0.36,
  dark: {
    ...CONTROL_CLEAR_OPTICS.dark,
    tint: INTERACTIVE_CARD_TINT,
    outlineAlpha: 0.54,
  },
};

/**
 * Default optics for solid tinted CTA buttons (primary ink, brand, danger, warning):
 * Shares the exact same soft diffused shadow & top/bottom razor crescent highlight as clear
 * controls while preserving rich glossy jewel depth (inner 0.16, reflection 0.18).
 */
export const CONTROL_TINTED_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: 0.11,
  outlineWidth: 0.85,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  rim: IOS26_REFINED_TUNE.rim,
  rimWidth: IOS26_REFINED_TUNE.rimWidth,
  iosSpec: 0.45,
  iosLightPol: 0.22,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  inner: 0.16,
  reflection: 0.18,
  shadow: IOS26_REFINED_TUNE.shadow,
  shadowSoftness: IOS26_REFINED_TUNE.shadowSoftness,
  shadowOffset: IOS26_REFINED_TUNE.shadowOffset,
  shadowFlush: false,
  dark: {
    outlineColor: '#000000',
    outlineAlpha: 0.24,
    rim: Number((IOS26_REFINED_TUNE.rim * 0.88).toFixed(2)),
    iosLightPol: 0.22,
  },
};

/**
 * Interactive vivid/colored clickable cards (e.g. Memory SOUL / IDENTITY profile cards):
 * Preserves full tinted Liquid Glass hover wobble, cursor-tracking rim shimmer, radial press
 * glow, and gel rubber-band pull with calm card-calibrated ambient shadow.
 */
export const INTERACTIVE_VIVID_CARD_OPTICS: GlassOptics = {
  ...CONTROL_TINTED_OPTICS,
  shadow: 0.2,
  shadowSoftness: 1.5,
  shadowOffset: 0.36,
};

/** GlassCard optics (radial rim bend + 3px frost + 1.5x saturation + iOS 26 dark gradient hairline). */
export const CARD_TINT = 0.85;
export const CARD_BLUR = 3;
export const CARD_DARK = {
  tintColor: '#24262b',
  tint: 0.62,
  borderColor: '#ffffff',
  borderAlpha: 0,
  outlineColor: '#000000',
  outlineAlpha: 0.5,
  rim: 0.44,
  iosLightPol: 0.14,
} as const;

export const CARD_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#ffffff',
  borderAlpha: 0,
  borderWidth: 0.8,
  outlineColor: '#000000',
  outlineAlpha: 0.18,
  outlineWidth: 0.85,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0.8,
  rim: 0.48,
  rimWidth: 0.68,
  iosSpec: 0.7,
  iosLightPol: 0.85,
  specWidth: 1.15,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  inner: 0.02,
  reflection: 0.02,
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
 * no ghost bleed), radial edge bend, iOS 26 dark directional gradient hairline, and crisp subtle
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
  outlineAlpha: 0.54,
  rim: 0.48,
  iosLightPol: 0.14,
} as const;

export const PANE_OPTICS: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#ffffff',
  borderAlpha: 0,
  borderWidth: 0.6,
  outlineColor: '#000000',
  outlineAlpha: 0.2,
  outlineWidth: 0.85,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  frostMix: 1,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0.85,
  rim: 0.55,
  rimWidth: 0.7,
  iosSpec: 0.72,
  iosLightPol: 0.85,
  specWidth: 1.15,
  specSpread: IOS26_REFINED_TUNE.specSpread,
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
 * Keeps full radial rim refraction + iOS 26 dark gradient hairline while raising frost & tint
 * (84% light, 80% #24262b dark, 14px blur) so title, body, and buttons stay effortlessly legible.
 */
export const DIALOG_TINT = 0.84;
export const DIALOG_BLUR = 14;
export const DIALOG_OPTICS: GlassOptics = {
  ...PANE_OPTICS,
  frostMix: 0.94,
  outlineAlpha: 0.22,
  dark: {
    tintColor: '#24262b',
    tint: 0.8,
    borderColor: '#ffffff',
    borderAlpha: 0,
    outlineColor: '#000000',
    outlineAlpha: 0.58,
    rim: 0.45,
    iosLightPol: 0.14,
  },
};

/**
 * Compact floating chrome / dock optics:
 * Uses the exact PANE radial refraction + iOS 26 gradient rim with slightly lighter blur (8px)
 * for crispness over dense chat/canvas content, preserving Blink's soft CSS elevation underneath.
 */
export const FLOATING_CHROME_TINT = 0.72;
export const FLOATING_CHROME_BLUR = 8;
export const FLOATING_CHROME_OPTICS: GlassOptics = {
  ...PANE_OPTICS,
  outlineAlpha: 0.22,
  dark: {
    tintColor: '#24262b',
    tint: 0.66,
    borderColor: '#ffffff',
    borderAlpha: 0,
    outlineColor: '#000000',
    outlineAlpha: 0.54,
    rim: 0.52,
    iosLightPol: 0.14,
  },
};

/**
 * Search & Input frosted field optics (BkGlassSearch, BkGlassInput, .bk-search-box):
 * Retains 74% tint & 3.5px frost with iOS 26 dark gradient hairline, razor top/bottom highlight,
 * spotless interior (inner 0.03), and wide soft diffused shadow instead of heavy flush shadow.
 */
export const INPUT_TINT = 0.74;
export const INPUT_BLUR = 3.5;
export const INPUT_OPTICS: GlassOptics = {
  outlineColor: '#000000',
  outlineAlpha: 0.24,
  outlineWidth: 0.85,
  outlineGradient: IOS26_REFINED_TUNE.outlineGradient,
  inner: IOS26_REFINED_TUNE.inner,
  reflection: IOS26_REFINED_TUNE.reflection,
  caustic: 0.2,
  rim: 0.78,
  rimWidth: 0.74,
  iosSpec: 0.85,
  iosLightPol: 0.85,
  specWidth: IOS26_REFINED_TUNE.specWidth,
  specSpread: IOS26_REFINED_TUNE.specSpread,
  mirror: 0,
  saturation: 1.5,
  shadow: 0.2,
  shadowSoftness: 1.5,
  shadowOffset: 0.36,
  shadowFlush: false,
  dark: {
    tintColor: '#24262b',
    tint: 0.68,
    outlineColor: '#000000',
    outlineAlpha: 0.52,
    rim: 0.68,
    iosLightPol: 0.14,
  },
};

/** CSS elevation shadow matching soft wide-diffused iOS 26 floating panes (WebGL shadow is 0). */
export const CARD_SHADOW_CSS = '0 10px 28px rgba(0, 0, 0, 0.055), 0 2px 10px rgba(0, 0, 0, 0.035)';
export const DIALOG_SHADOW_CSS = '0 22px 56px rgba(0, 0, 0, 0.12), 0 4px 16px rgba(0, 0, 0, 0.05)';
