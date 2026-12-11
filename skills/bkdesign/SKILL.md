---
name: bkdesign
description: Build and refine React UIs with BKDesign — Blink's open-source WebGL2 Liquid Glass component suite & 81-color --bk-color-* semantic token design system. Use when installing or composing BkGlass* / Bk* components, choosing between the 22 Liquid Glass interaction verbs and 12 workspace primitives, or applying BKDesign layout & token discipline.
---

# BKDesign — Agent Skill

BKDesign is Blink's open-source React component library and design system (`https://github.com/arise130315/bkdesign`, live interactive showcase at `https://arise130315.github.io/bkdesign/`).

## 1. Core Principles

1. **Single-responsibility component catalog**: Pick the exact component by its interaction verb from `references/components.md`. Never hand-roll parallel buttons, switches, modals, tooltips, or empty states.
2. **100% `--bk-color-*` semantic tokens**: Text (`text-*`), icons (`icon-*`), surfaces (`background-*`), borders (`line-*`), and status tones (`success/warning/error/info`) must resolve through `--bk-color-*` tokens in `src/bkdesign/styles/blink-color-tokens.css`. Never hardcode `#hex` or `rgba()` colors in feature styles.
3. **One shared WebGL2 optical engine, zero idle cost**: Mount `<BkGlassBridge />`, `<BkGlassToaster />`, and `<BkTooltipLayer />` once at the application root. Never stack WebGL2 glass inside glass (`BkIconBtn` inside `BkGlassButtonGroup` automatically suppresses its inner lens).
4. **Row height & concentric superellipse discipline**: Controls sharing a horizontal row must share one height tier (`xs` 24px, `sm` 28px, `md` 32px, `lg` 40px). Every icon-only button (`BkIconBtn`) requires both `aria-label` and `tooltip`.
5. **Zero-shift CSS fallback**: Toggling `html[data-bk-glass="off"]`, `prefers-reduced-motion: reduce`, or running without WebGL2 keeps 1:1 layout geometry with crisp semantic token surfaces.

## 2. Installation

Install individual components or the full suite via the shadcn CLI:

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/bkdesign.json
```

Or install a single component closure (e.g. `button`, `tabs`, `slider`, `split-action`):

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/button.json
```

## 3. Reference Files in This Skill

- `references/layout.md` — Full-screen composition rules, three glass material families, concentric superellipse radii, and the 5-question pre-ship checklist.
- `references/components.md` — Complete live demo code, Use-it-for / Not-for matrices, and TypeScript prop tables for all 34 BKDesign component families.
- `references/blink-spec/` — Canonical Blink BKDesign specifications (`SKILL.md`, `COMPONENTS.md`, `DESIGN.md`, `TEMPLATES.md`, `CRAFT.md`) synced directly from Blink's main repository.
