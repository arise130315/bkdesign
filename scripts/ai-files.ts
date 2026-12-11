// Generates every machine-readable artifact from src/docs/content.ts and src/bkdesign/:
//   - public/llms.txt, public/llms-full.txt
//   - public/docs/<slug>.md, public/en/docs/<slug>.md
//   - public/changelog.md, public/en/changelog.md
//   - public/r/registry.json, public/r/<item>.json
//   - skills/bkdesign/references/components.md, skills/bkdesign/references/layout.md
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, normalize, relative } from 'node:path'

import {
  CATALOG,
  CHANGE_KINDS,
  GROUPS,
  PAGES,
  REGISTRY,
  RELEASES,
  minorOf,
  pageBySlug,
  type Block,
  type DocPage,
  type RegistryItem,
} from '../src/docs/content'
import {
  REPO_URL,
  SHADCN_VERSION,
  SITE_ORIGIN,
  installCommand,
  localizedPath,
  type Locale,
} from '../src/site/i18n'

const ROOT = join(import.meta.dirname, '..')
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8')
const write = (p: string, body: string) => {
  const abs = join(ROOT, p)
  mkdirSync(dirname(abs), { recursive: true })
  writeFileSync(abs, body)
}

const demoSource = (id: string) => read(`src/docs/demos/${id}.tsx`).trimEnd()

const TS_IMPORT_RE = /(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g
const CSS_IMPORT_RE = /@import\s+['"]([^'"]+)['"]/g

function resolveRelative(fromFile: string, spec: string): string | null {
  const base = normalize(join(dirname(fromFile), spec))
  const candidates = ['', '.ts', '.tsx', '.css', '/index.ts', '/index.tsx', '/index.css']
  for (const ext of candidates) {
    const candidate = base + ext
    const abs = join(ROOT, candidate)
    if (existsSync(abs) && !candidate.endsWith('/')) {
      try {
        readFileSync(abs, 'utf8')
        return candidate
      } catch {
        // Directory; try next extension
      }
    }
  }
  return null
}

function closure(entries: string[]) {
  const files = new Set<string>()
  const packages = new Set<string>()

  const visit = (file: string) => {
    if (files.has(file)) return
    if (!existsSync(join(ROOT, file))) {
      throw new Error(`[ai-files] missing registry source file: ${file}`)
    }
    files.add(file)
    const content = read(file)
    if (file.endsWith('.css')) {
      for (const [, spec] of content.matchAll(CSS_IMPORT_RE)) {
        if (!spec || !spec.startsWith('.')) continue
        const hit = resolveRelative(file, spec)
        if (!hit) throw new Error(`[ai-files] ${file}: cannot resolve CSS import ${spec}`)
        visit(hit)
      }
      return
    }
    for (const [, spec] of content.matchAll(TS_IMPORT_RE)) {
      if (!spec) continue
      if (spec.startsWith('.')) {
        const hit = resolveRelative(file, spec)
        if (!hit) throw new Error(`[ai-files] ${file}: cannot resolve import ${spec}`)
        visit(hit)
      } else if (spec.startsWith('@/') || spec.startsWith('#/')) {
        const hit = resolveRelative('src/__root__.ts', `./${spec.slice(2)}`)
        if (!hit) throw new Error(`[ai-files] ${file}: cannot resolve alias ${spec}`)
        visit(hit)
      } else if (spec !== 'react' && !spec.startsWith('react/') && spec !== 'react-dom' && !spec.startsWith('react-dom/')) {
        packages.add(spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]!)
      }
    }
  }

  for (const entry of entries) visit(entry)
  return { files: [...files].sort(), packages: [...packages].sort() }
}

const PKG_DEPS: Record<string, string> = JSON.parse(read('package.json')).dependencies ?? {}

function buildRegistryItem(item: RegistryItem) {
  const { files, packages } = closure(item.entries)
  return {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: item.name,
    type: 'registry:block',
    title: item.title,
    description: item.description,
    dependencies: [...new Set([...packages, ...(item.dependencies ?? [])])]
      .sort()
      .map((p) => `${p}@${PKG_DEPS[p] ?? 'latest'}`),
    ...(item.cssVars ? { cssVars: item.cssVars } : {}),
    ...(item.css ? { css: item.css } : {}),
    docs: `Docs: ${SITE_ORIGIN}/docs/${item.docs ?? item.name}.md — synced from Blink BKDesign. Customize via props, className and --bk-color-* semantic tokens.`,
    categories: ['bkdesign', 'liquid-glass'],
    files: files.map((filePath) => ({
      path: filePath,
      type: filePath.endsWith('.css') ? 'registry:style' : 'registry:component',
      target: relative('src', filePath),
      content: read(filePath),
    })),
  }
}

const nameOf = (p: DocPage, locale: Locale) =>
  p.name ? `${p.title[locale]} (${p.name})` : p.title[locale]

function blockToMd(b: Block, locale: Locale): string {
  switch (b.type) {
    case 'p':
      return b.text[locale]
    case 'h':
      return `## ${b.text[locale]}`
    case 'list':
      return b.items.map((i) => `- ${i[locale]}`).join('\n')
    case 'note':
      return `> ${b.text[locale]}`
    case 'demo':
      return `${b.title ? `### ${b.title[locale]}\n\n` : ''}\`\`\`tsx\n${demoSource(b.id)}\n\`\`\``
    case 'code':
      return `\`\`\`${b.title === 'terminal' ? 'bash' : 'tsx'}\n${b.code}\n\`\`\``
    case 'install':
      return `## ${locale === 'zh' ? '安装' : 'Installation'}\n\n\`\`\`bash\n${installCommand(b.item)}\n\`\`\``
    case 'when': {
      const [use, avoid] = locale === 'zh' ? ['适用场景', '不适用场景'] : ['Use it for', 'Not for']
      return [
        `**${use}**`,
        '',
        ...b.use.map((i) => `- ${i[locale]}`),
        '',
        `**${avoid}**`,
        '',
        ...b.avoid.map((i) => `- ${i[locale]}`),
      ].join('\n')
    }
    case 'index':
      return CATALOG.map(
        (p, i) =>
          `${String(i + 1).padStart(2, '0')}. **${p.verb?.[locale] ?? ''}** — [${nameOf(p, locale)}](${SITE_ORIGIN}${localizedPath(`/docs/${p.slug}`, locale)}): ${(p.signature ?? p.description)[locale]}`,
      ).join('\n')
    case 'props': {
      const head =
        locale === 'zh'
          ? '| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |'
          : '| Prop | Type | Default | Description |'
      const rows = b.rows.map(
        (r) =>
          `| \`${r.name}\` | \`${r.type.replace(/\|/g, '\\|')}\` | ${r.default ? `\`${r.default}\`` : '—'} | ${r.description[locale]} |`,
      )
      return [head, '| --- | --- | --- | --- |', ...rows].join('\n')
    }
  }
}

export function pageToMarkdown(page: DocPage, locale: Locale): string {
  const parts = [`# ${nameOf(page, locale)}`, `> ${page.description[locale]}`]
  if (page.hero) parts.push(`\`\`\`tsx\n${demoSource(page.hero)}\n\`\`\``)
  for (const b of page.blocks) parts.push(blockToMd(b, locale))
  parts.push(`Source: ${SITE_ORIGIN}${localizedPath(`/docs/${page.slug}`, locale)}`)
  return `${parts.join('\n\n')}\n`
}

const KIND_LABEL = {
  zh: { new: '新增', improved: '改进', fixed: '修复', removed: '移除' },
  en: { new: 'New', improved: 'Improved', fixed: 'Fixed', removed: 'Removed' },
} as const

function changelogToMarkdown(locale: Locale): string {
  const lines = [locale === 'zh' ? '# BKDesign 更新日志' : '# BKDesign Changelog', '']
  let currentMinor = ''
  for (const r of RELEASES) {
    if (minorOf(r.version) !== currentMinor) {
      currentMinor = minorOf(r.version)
      lines.push(`## v${currentMinor}`, '')
    }
    lines.push(`### v${r.version} — ${r.date}`, '', r.title[locale], '')
    for (const k of CHANGE_KINDS) {
      const items = r.changes.filter((c) => c.kind === k)
      if (!items.length) continue
      lines.push(`**${KIND_LABEL[locale][k]}**`, '')
      for (const c of items) {
        const page = c.page ? pageBySlug(c.page) : undefined
        lines.push(
          `- ${page ? `[${page.title[locale]}](${SITE_ORIGIN}${localizedPath(`/docs/${page.slug}`, locale)}.md): ` : ''}${c.text[locale]}`,
        )
      }
      lines.push('')
    }
  }
  return lines.join('\n')
}

function buildLlmsIndex(): string {
  const lines = [
    '# BKDesign — Blink Design System & WebGL2 Liquid Glass React Components',
    '',
    '> Open-source React component suite & semantic token design system synced live from Blink. 22 WebGL2 Liquid Glass physical interactions + 12 workspace component families + 81 `--bk-color-*` semantic tokens. Zero third-party UI library dependencies. MIT.',
    '',
    '## Rules for AI agents',
    '',
    `1. Install components via \`pnpm dlx shadcn@${SHADCN_VERSION} add ${SITE_ORIGIN}/r/<slug>.json\` (or \`bkdesign.json\` for the complete suite), or copy \`src/bkdesign/\` from ${REPO_URL} verbatim.`,
    '2. Mount `<BkGlassBridge />`, `<BkGlassToaster />` and `<BkTooltipLayer />` once at the application root, and import `src/bkdesign/styles/index.css` at the top of your stylesheet.',
    '3. Never hardcode `#hex` or `rgba()` colors in feature styles—always use `--bk-color-*` semantic tokens (`text-*`, `icon-*`, `background-*`, `line-*`, `state-*`).',
    '4. Never nest WebGL2 glass inside glass (`BkIconBtn` inside `BkGlassButtonGroup` suppresses its inner lens automatically). Every icon-only button requires `aria-label` and `tooltip`.',
    '',
  ]
  for (const g of GROUPS) {
    lines.push(`## ${g.title.zh} / ${g.title.en}`, '')
    for (const p of PAGES.filter((x) => x.group === g.id)) {
      lines.push(
        `- [${p.title.zh} · ${p.name ?? p.title.en}](${SITE_ORIGIN}/docs/${p.slug}.md): ${p.description.zh}`,
      )
    }
    lines.push('')
  }
  lines.push(
    '## Additional Machine-Readable Resources',
    '',
    `- [Full documentation in one file](${SITE_ORIGIN}/llms-full.txt)`,
    `- [Chinese Changelog](${SITE_ORIGIN}/changelog.md)`,
    `- [English Documentation](${SITE_ORIGIN}/en/docs/introduction.md)`,
    `- [English Changelog](${SITE_ORIGIN}/en/changelog.md)`,
    `- [shadcn Registry Index](${SITE_ORIGIN}/r/registry.json)`,
    `- [GitHub Repository](${REPO_URL})`,
    '',
  )
  return lines.join('\n')
}

// Clean previously generated markdown & registry folders so stale slugs never linger
for (const dir of ['public/docs', 'public/en', 'public/r']) {
  rmSync(join(ROOT, dir), { recursive: true, force: true })
}

for (const p of PAGES) {
  write(`public/docs/${p.slug}.md`, pageToMarkdown(p, 'zh'))
  write(`public/en/docs/${p.slug}.md`, pageToMarkdown(p, 'en'))
}
write('public/docs.md', pageToMarkdown(pageBySlug('introduction')!, 'zh'))
write('public/en/docs.md', pageToMarkdown(pageBySlug('introduction')!, 'en'))
write('public/changelog.md', changelogToMarkdown('zh'))
write('public/en/changelog.md', changelogToMarkdown('en'))

write('public/llms.txt', buildLlmsIndex())
write(
  'public/llms-full.txt',
  PAGES.map((p) => pageToMarkdown(p, 'zh')).join('\n---\n\n'),
)

const builtItems = REGISTRY.map(buildRegistryItem)
for (const item of builtItems) {
  write(`public/r/${item.name}.json`, `${JSON.stringify(item, null, 2)}\n`)
}
write(
  'public/r/registry.json',
  `${JSON.stringify(
    {
      $schema: 'https://ui.shadcn.com/schema/registry.json',
      name: 'bkdesign',
      homepage: SITE_ORIGIN,
      items: builtItems.map(({ $schema: _, ...rest }) => rest),
    },
    null,
    2,
  )}\n`,
)

// Keep agent skill reference markdowns synced with live docs
const layoutPage = pageBySlug('layout')
if (layoutPage) {
  write('skills/bkdesign/references/layout.md', pageToMarkdown(layoutPage, 'zh'))
}
write(
  'skills/bkdesign/references/components.md',
  CATALOG.map((p) => pageToMarkdown(p, 'zh')).join('\n---\n\n'),
)

console.log(
  `[ai-files] generated ${PAGES.length * 2} markdown docs, ${builtItems.length} registry items, llms.txt & llms-full.txt`,
)
