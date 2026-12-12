import type { L } from '../site/i18n'
import autoComponentsRaw from './auto-components.json'
import autoReleasesRaw from './auto-releases.json'
import syncManifestRaw from './sync-manifest.json'
import { BK_EXCLUSIVE_PAGES } from './pages-bk'
import { CORE_PAGES_A } from './pages-core-a'
import { CORE_PAGES_B } from './pages-core-b'
import { START_PAGES } from './pages-start'
import { CURATED_RELEASES } from './releases-data'
import {
  CHANGE_KINDS,
  bi,
  componentBlocks,
  type Block,
  type Change,
  type ChangeKind,
  type DocGroup,
  type DocPage,
  type PropRow,
  type RegistryItem,
  type Release,
} from './types'

export {
  CHANGE_KINDS,
  type Block,
  type Change,
  type ChangeKind,
  type DocGroup,
  type DocPage,
  type PropRow,
  type RegistryItem,
  type Release,
}

type AutoComponentRecord = {
  slug: string
  name: string
  title: L
  description: L
  signature: L
  sourceFiles: string[]
  props: PropRow[]
}

export const GROUPS: { id: DocGroup; title: L }[] = [
  { id: 'start', title: bi('开始', 'Get started') },
  { id: 'components', title: bi('组件', 'Components') },
]

const CURATED_COMPONENTS: DocPage[] = [...CORE_PAGES_A, ...CORE_PAGES_B, ...BK_EXCLUSIVE_PAGES]
const curatedSlugs = new Set([...START_PAGES, ...CURATED_COMPONENTS].map((p) => p.slug))

const autoComponents = (autoComponentsRaw as AutoComponentRecord[]).filter((c) => !curatedSlugs.has(c.slug))

const AUTO_PAGES: DocPage[] = autoComponents.map((c) => ({
  slug: c.slug,
  group: 'components',
  title: c.title,
  name: c.name,
  verb: bi('同步 · Sync', 'Sync'),
  description: c.description,
  signature: c.signature,
  hero: 'bk-auto-component',
  blocks: componentBlocks({
    item: c.slug,
    use: [
      bi(
        `在需要 \`${c.name}\` 标准能力的界面中直接复用，保持与 Blink 主仓一致的语义令牌与无障碍行为。`,
        `Use \`${c.name}\` wherever its canonical Blink behavior and semantic tokens fit.`,
      ),
    ],
    avoid: [
      bi('避免手写平行样式覆盖其内部结构；如需扩展请通过公开属性与语义令牌定制。', 'Avoid hand-rolling parallel CSS overrides; customize via props and semantic tokens.'),
    ],
    usage: `import { ${c.name} } from '@/bkdesign'\n\n// Source synced from: ${c.sourceFiles.join(', ')}`,
    props: c.props.length
      ? c.props
      : [
          {
            name: 'className',
            type: 'string',
            description: bi('附加到根节点的可选类名。', 'Optional class name forwarded to the root element.'),
          },
        ],
    a11y: bi(
      '完整遵循 BKDesign 语义令牌对比度、键盘焦点环与 `data-bk-glass="off"` 无损 CSS 降级契约。',
      'Follows BKDesign semantic token contrast, keyboard focus ring and `data-bk-glass="off"` CSS fallback.',
    ),
  }),
}))

export const PAGES: DocPage[] = [...START_PAGES, ...CURATED_COMPONENTS, ...AUTO_PAGES]
export const CATALOG: DocPage[] = PAGES.filter((p) => p.group === 'components')
export const SOON: DocPage[] = []

export const pageBySlug = (slug: string): DocPage | undefined => PAGES.find((p) => p.slug === slug)

// ── Registry ────────────────────────────────────────────────────────────────

const bkComp = (file: string) => `src/bkdesign/components/${file}`
const bkStyle = (file: string) => `src/bkdesign/styles/${file}`
const bkLib = (file: string) => `src/bkdesign/lib/liquid-glass/${file}`

const COMPONENT_ENTRIES: Record<string, string[]> = {
  button: [
    bkComp('BkGlassButton.tsx'),
    bkComp('BkIconBtn.tsx'),
    bkComp('Icon.tsx'),
    bkStyle('bk-button.css'),
    bkStyle('bk-icon-btn.css'),
  ],
  'action-button': [bkComp('BkGlassActionButton.tsx')],
  tabs: [
    bkComp('BkSegmentedControl.tsx'),
    bkComp('BkTabWidget.tsx'),
    bkStyle('bk-segmentedcontrol.css'),
    bkStyle('bk-tabwidget.css'),
  ],
  badge: [
    bkComp('BkGlassBadge.tsx'),
    bkComp('BkStatus.tsx'),
    bkStyle('bk-status.css'),
    bkStyle('chip.css'),
    bkStyle('bk-ref-tag.css'),
  ],
  'slide-to-confirm': [bkComp('BkGlassSlideToConfirm.tsx')],
  card: [bkComp('BkGlassCard.tsx'), bkComp('BkCardFile.tsx'), bkStyle('card.css')],
  slider: [bkComp('BkSlider.tsx')],
  switch: [bkComp('BkSwitch.tsx'), bkStyle('bk-switch.css')],
  checkbox: [bkComp('BkCheckbox.tsx'), bkStyle('bk-checkbox.css')],
  select: [bkComp('BkGlassSelect.tsx'), bkStyle('bk-picker.css')],
  'button-group': [bkComp('BkGlassButtonGroup.tsx'), bkStyle('bk-dock.css')],
  'dropdown-menu': [bkComp('BkGlassMenu.tsx')],
  popover: [bkComp('BkGlassPopover.tsx')],
  menu: [bkComp('BkGlassMenu.tsx'), bkStyle('menu.css')],
  search: [bkComp('BkGlassSearch.tsx'), bkStyle('search.css')],
  input: [bkComp('BkGlassInput.tsx'), bkComp('BkTextField.tsx'), bkStyle('bk-textfield.css')],
  dialog: [bkComp('BkGlassDialog.tsx'), bkStyle('bk-dialog.css')],
  accordion: [bkComp('BkGlassAccordion.tsx')],
  toast: [bkComp('BkGlassToaster.tsx'), bkComp('Toast.tsx'), bkStyle('bk-toast.css')],
  'date-reel': [bkComp('BkGlassDateReel.tsx'), bkLib('date-reel-model.ts')],
  sweep: [bkLib('glass-sweep.ts'), bkLib('glass-gather.ts')],
  carousel: ['src/components/BkGlassCarousel.tsx'],
  'split-action': [bkComp('BkGlassSplitAction.tsx')],
  'code-input': [bkComp('BkCodeInput.tsx'), bkStyle('bk-code-input.css')],
  'prompt-composer': [
    bkComp('BkPromptEditor.tsx'),
    bkComp('SendGlyph.tsx'),
    bkStyle('bk-composer.css'),
    bkStyle('bk-prompt-editor.css'),
  ],
  'attachment-tile': [bkComp('BkAttachmentTile.tsx'), bkStyle('bk-attachment-tile.css')],
  choice: [bkStyle('bk-choice.css')],
  field: [bkStyle('bk-field.css')],
  kbd: [bkStyle('bk-kbd.css')],
  tooltip: [bkComp('BkTooltip.tsx'), bkStyle('bk-tooltip.css')],
  'floating-pill': [bkStyle('bk-floating-pill.css')],
  bubble: [bkStyle('bk-bubble.css')],
  notice: [bkComp('BkNotice.tsx'), bkStyle('bk-notice.css')],
  empty: [bkStyle('bk-empty.css')],
  loading: [bkComp('BkLoading.tsx'), bkComp('Loading.tsx'), bkComp('SendGlyph.tsx'), bkStyle('bk-loading.css')],
  'step-bar': [bkComp('StepBar.tsx')],
  panel: [bkStyle('bk-panel.css'), bkStyle('bk-section-head.css')],
  'feature-banner': [bkComp('EntryFeatureBanner.tsx'), bkStyle('home/entry-feature-banner.css')],
  'dynamic-avatar': [
    bkComp('BkDynamicAvatar.tsx'),
    bkComp('BkMascot.tsx'),
    bkStyle('bk-dynamic-avatar.css'),
    bkStyle('bk-mascot.css'),
  ],
  'glass-tokens': [
    bkComp('BkGlassBridge.tsx'),
    bkStyle('blink-color-tokens.css'),
    bkStyle('bk-scale-tokens.css'),
    bkStyle('bk-liquid-glass.css'),
    bkStyle('bk-glass.css'),
  ],
}

for (const auto of autoComponents) {
  COMPONENT_ENTRIES[auto.slug] = auto.sourceFiles
}

const ITEM_LIST: RegistryItem[] = CATALOG.map((page) => ({
  name: page.slug,
  title: page.name ?? page.title.en,
  description: page.description.en,
  entries: COMPONENT_ENTRIES[page.slug] ?? ['src/bkdesign/index.ts'],
  docs: page.slug,
}))

export const REGISTRY: RegistryItem[] = [
  {
    name: 'bkdesign',
    title: 'BKDesign (Complete Suite)',
    description:
      'Every BKDesign WebGL2 Liquid Glass component, Blink workspace primitive and semantic token stylesheet.',
    entries: Array.from(
      new Set([
        'src/bkdesign/index.ts',
        'src/bkdesign/styles/index.css',
        ...ITEM_LIST.flatMap((i) => i.entries),
      ]),
    ),
    docs: 'introduction',
  },
  ...ITEM_LIST,
]

// ── Releases & Badges ───────────────────────────────────────────────────────

function mergeReleases(autoList: Release[], curatedList: Release[]): Release[] {
  const seen = new Set<string>()
  const merged: Release[] = []
  for (const r of [...autoList, ...curatedList]) {
    if (seen.has(r.version)) continue
    seen.add(r.version)
    merged.push(r)
  }
  return merged
}

export const RELEASES: Release[] = mergeReleases(autoReleasesRaw as Release[], CURATED_RELEASES)
export const LATEST: Release = RELEASES[0] ?? CURATED_RELEASES[0]!

export const minorOf = (version: string) => version.split('.').slice(0, 2).join('.')

const manifestVersion = (syncManifestRaw as { latestSiteVersion?: string }).latestSiteVersion
export const VERSION: string = RELEASES[0]?.version ?? manifestVersion ?? '1.7.0'

const isComponent = (slug?: string) => CATALOG.some((p) => p.slug === slug)
const isAnnounced = (r: Release) =>
  /^\d+\.\d+\.0$/.test(r.version) || r.changes.some((c) => c.kind === 'new' && isComponent(c.page))

export const FEATURED: Release = RELEASES.find(isAnnounced) ?? LATEST

export const newsOf = (slug: string) =>
  RELEASES.flatMap((r) =>
    r.changes
      .filter((c) => c.page === slug || c.also?.includes(slug))
      .map((c) => ({ ...c, version: r.version, date: r.date })),
  )

const CURRENT = RELEASES.slice(0, Math.max(1, RELEASES.indexOf(FEATURED) + 1))

export const badgeOf = (slug: string): 'new' | 'updated' | null =>
  CURRENT.some((r) => r.changes.some((c) => c.kind === 'new' && c.page === slug))
    ? 'new'
    : isComponent(slug) && CURRENT.some((r) => r.changes.some((c) => c.page === slug || c.also?.includes(slug)))
      ? 'updated'
      : null
