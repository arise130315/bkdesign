import { useState } from 'react'

import { Icon } from '@/bkdesign/components/Icon'

const TAGS = ['全部', '液态玻璃', '表单输入', '反馈状态']

export default function BkChipKbdBasicDemo() {
  const [active, setActive] = useState('液态玻璃')

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-selected={active === tag}
            className={`bk-chip bk-chip--action${active === tag ? ' is-active' : ''}`}
            onClick={() => setActive(tag)}
          >
            {tag}
          </button>
        ))}
        <span className="bk-chip bk-chip--static">v1.7.0 稳定版</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-body-sm text-foreground">
        <span className="bk-ref-tag">
          <span className="bk-ref-tag__chip">
            <span className="bk-ref-tag__icon">
              <Icon name="skill-library" size={14} />
            </span>
            <span className="bk-ref-tag__label">bkdesign 规范包</span>
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5 text-caption text-muted-foreground">
          快速检索
          <kbd className="bk-kbd">⌘</kbd>
          <kbd className="bk-kbd">K</kbd>
          · 确认
          <kbd className="bk-kbd bk-kbd--sm">↵</kbd>
        </span>
      </div>
    </div>
  )
}
