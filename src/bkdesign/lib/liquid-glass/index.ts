// Blink Liquid Glass Engine — Unified Public Entrypoint
// Pure WebGL2 implementation faithfully ported from bilalgursen/liquid-glass
// with Blink 3-theme (Light / Dark / Elegant) integration, global toggle teardown,
// prefers-reduced-transparency compliance, and tab visibility RAF pause.

export {
  isBkGlassEnabled,
  subscribeBkGlassEnabled,
  useBkGlassEnabled,
  resolveBkTheme,
  cssColorToHex,
  resolveBkTokenHex,
} from './glass-state'

export {
  IOS26_REFINED_TUNE,
  CONTROL_CLEAR_OPTICS,
  CONTROL_TINTED_OPTICS,
  CARD_TINT,
  CARD_BLUR,
  CARD_DARK,
  CARD_OPTICS,
  PANE_TINT,
  PANE_BLUR,
  PANE_DARK,
  PANE_OPTICS,
  DIALOG_TINT,
  DIALOG_BLUR,
  DIALOG_OPTICS,
  FLOATING_CHROME_TINT,
  FLOATING_CHROME_BLUR,
  FLOATING_CHROME_OPTICS,
  INPUT_TINT,
  INPUT_BLUR,
  INPUT_OPTICS,
  BUTTON_CLEAR_TINT,
  CARD_SHADOW_CSS,
  DIALOG_SHADOW_CSS,
} from './presets'

export {
  getGlassEngine,
  SPRINGS,
  GLOW,
  GLOW_SMALL,
  MIRROR,
  LIGHT,
  PULL,
  COHESION,
  BUD,
  GOOEY,
  MORPH,
  MENU,
  QUICK,
  HANDED_ON,
  TEMPO_CSS,
  setGlassTempo,
  onGlassTempo,
  tempoOf,
  clamp,
  lerp,
  smooth,
  rubberBand,
  stepSpring,
  mixRgb,
  rgbCss,
  surfaceColorOf,
  isNestedInteractiveControl,
  type Rgb,
  type Rgba,
  type Spring,
  type GlassTempo,
  type GlassLens as EngineGlassLens,
  type GlassView,
  type GlassEngine,
} from './engine'

export {
  drawDom,
  drawAround,
  isModalScrimElement,
  effectiveStackZIndex,
  shouldSkipOverlayForHost,
  type DomSnapshotOptions,
} from './dom-snapshot'

export {
  attachGlassLayer,
  hasPinnedBackdropChanged,
  GlassLayer,
  BkGlassLayer,
  GlassSwap,
  BkGlassSwap,
  GlassReveal,
  BkGlassReveal,
  GlassStyles,
  GLASS_REVEAL,
  lightGlass,
  followGlass,
  useGlassTempo,
  whenSettled,
  type AttachGlassLayerOptions,
  type GlassMaterial,
  type GlassDroplet,
  type GlassOptics,
  type GlassLayerProps,
} from './glass-layer'

export {
  GlassLens,
  BkGlassLens,
  type GlassLensProps,
} from './glass-lens'

export {
  useGlassPopup,
  useBkGlassPopup,
  GlassPopupAnchor,
  BkGlassPopupAnchor,
  GlassPopupSurface,
  BkGlassPopupSurface,
  GlassPopupText,
  BkGlassPopupText,
  GlassPopupContext,
  BkGlassPopupContext,
  useBkGlassPopupPresence,
  useBkGlassPortalPosition,
  computePortalPosition,
  BK_DROPDOWN_GAP,
  computeGroupNeckOffset,
  shouldUsePopupLiveBackdrop,
  spellLabel,
  OVER_CENTER,
  OVER_EDGE,
  SURFACE_CARD,
  type BkGlassPortalPositionOptions,
  type PortalPositionInput,
  type GlassPopup,
  type GlassPopupOpening,
  type GlassPopupFrom,
} from './glass-popup'

export {
  gatherPage,
  leanPage,
  warmLean,
  GATHER,
  type GatherOptions,
  type PageLean,
} from './glass-gather'

export {
  sweepPage,
  sweepFrom,
  pullPage,
  warmSweep,
  SWEEP,
  type SweepFrom,
  type SweepLook,
  type SweepOptions,
} from './glass-sweep'

export {
  startBkGlassBridge,
  GLASS_BRIDGE_RULES,
  type GlassBridgeRule,
  type GlassBridgeController,
} from './bridge'

export { useGlassCanvas } from './controls/glass/useGlassCanvas'
export {
  glassTokens,
  resolveControlTokens,
  invalidateControlTokensCache,
  hexToRgb,
  type GlassThemeName,
  type GlassTokens,
} from './controls/glass/tokens'
export {
  PRESS as CONTROL_PRESS,
  HOVER_X as CONTROL_HOVER_X,
  HOVER_Y as CONTROL_HOVER_Y,
  stepSpring as stepControlSpring,
  saturate as saturateControl,
  lerp as lerpControl,
  sliderOptics,
  pressedLens,
  type Spring as ControlSpring,
  type LensState,
  type GlassOptics as ControlGlassOptics,
} from './controls/glass/physics'
export { roundRect, fontFamily, drawTrack, drawLabel, drawIcon, scaleOptics } from './controls/glass/draw'
export type { GlassViewSpec, GlassViewHandle, GlassViewStats } from './controls/glass/runtime'
export {
  DATE_REEL,
  createDateReelController,
  formatIsoValue,
  parseIsoValue,
  nowIsoValue,
  isIsoOutOfRange,
  resolveReelLayout,
  type BkDateReelMode,
  type BkDateReelMinuteStep,
  type BkDateReelSegmentType,
  type BkDateReelSize,
  type DateReelParts,
  type DateReelController,
} from './date-reel-model'
