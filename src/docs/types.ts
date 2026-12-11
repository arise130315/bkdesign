import type { L } from '../site/i18n'

export type PropRow = {
  name: string
  type: string
  default?: string
  description: L
}

export type Block =
  | { type: 'p'; text: L }
  | { type: 'h'; text: L }
  | { type: 'list'; items: L[] }
  | { type: 'note'; text: L }
  | { type: 'demo'; id: string; title?: L }
  | { type: 'code'; code: string; title?: string }
  | { type: 'install'; item: string }
  | { type: 'props'; rows: PropRow[] }
  | { type: 'when'; use: L[]; avoid: L[] }
  | { type: 'index' }

export type DocGroup = 'start' | 'components'

export type DocPage = {
  slug: string
  group: DocGroup
  title: L
  name?: string
  description: L
  verb?: L
  signature?: L
  hero?: string
  tempo?: boolean
  blocks: Block[]
}

export type RegistryItem = {
  name: string
  title: string
  description: string
  entries: string[]
  docs?: string
  dependencies?: string[]
  css?: Record<string, unknown>
  cssVars?: Record<string, Record<string, string>>
}

export const CHANGE_KINDS = ['new', 'improved', 'fixed', 'removed'] as const
export type ChangeKind = (typeof CHANGE_KINDS)[number]

export type Change = {
  kind: ChangeKind
  page?: string
  also?: string[]
  text: L
}

export type Release = {
  version: string
  date: string
  title: L
  changes: Change[]
  blinkCommit?: string
}

export const bi = (zh: string, en: string): L => ({ zh, en })
export const h = (zh: string, en: string): Block => ({ type: 'h', text: bi(zh, en) })

export function componentBlocks(spec: {
  item: string
  use: L[]
  avoid: L[]
  usage: string
  usageTitle?: string
  extraDemos?: { id: string; title: L }[]
  notes?: L[]
  props: PropRow[]
  a11y: L
}): Block[] {
  const out: Block[] = [
    { type: 'when', use: spec.use, avoid: spec.avoid },
    { type: 'install', item: spec.item },
    h('用法', 'Usage'),
    { type: 'code', title: spec.usageTitle ?? 'app.tsx', code: spec.usage },
  ]
  if (spec.notes?.length) {
    for (const n of spec.notes) out.push({ type: 'note', text: n })
  }
  if (spec.extraDemos?.length) {
    out.push(h('进阶示例', 'Examples'))
    for (const d of spec.extraDemos) {
      out.push({ type: 'demo', id: d.id, title: d.title })
    }
  }
  out.push(
    h('API 参考', 'API reference'),
    { type: 'props', rows: spec.props },
    h('无障碍与降级', 'Accessibility'),
    { type: 'p', text: spec.a11y },
  )
  return out
}
