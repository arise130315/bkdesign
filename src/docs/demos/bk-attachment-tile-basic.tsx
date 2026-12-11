import { useState } from 'react'

import { BkAttachmentTile } from '@/bkdesign/components/BkAttachmentTile'
import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'

const INITIAL_FILES = [
  { id: '1', kind: 'file' as const, label: 'md', name: 'AGENTS.md', path: '~/code/blink/AGENTS.md' },
  { id: '2', kind: 'file' as const, label: 'json', name: 'tokens.json', path: '~/code/bkdesign/tokens.json' },
  {
    id: '3',
    kind: 'image' as const,
    label: 'webp',
    name: 'skills-banner.webp',
    path: '~/code/bkdesign/public/page-banners/skills.webp',
    imageUrl: `${import.meta.env.BASE_URL}page-banners/skills.webp`,
  },
]

export default function BkAttachmentTileBasicDemo() {
  const [items, setItems] = useState(INITIAL_FILES)

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex min-h-[60px] flex-wrap items-center justify-center gap-3">
        {items.map((f) => (
          <BkAttachmentTile
            key={f.id}
            kind={f.kind}
            label={f.label}
            name={f.name}
            path={f.path}
            imageUrl={f.imageUrl}
            onRemove={() => setItems((prev) => prev.filter((x) => x.id !== f.id))}
          />
        ))}
      </div>
      {items.length < INITIAL_FILES.length ? (
        <BkGlassButton size="sm" onClick={() => setItems(INITIAL_FILES)}>
          恢复示例附件
        </BkGlassButton>
      ) : (
        <p className="text-caption text-muted-foreground">悬停瓦片查看完整路径提示，点击右上角移除</p>
      )}
    </div>
  )
}
