import { useState } from 'react'

import { BkGlassBadge } from '@/bkdesign/components/BkGlassBadge'
import { BkStatus } from '@/bkdesign/components/BkStatus'
import { Icon } from '@/bkdesign/components/Icon'

export default function BkBadgeBasicDemo() {
  const [removableTags, setRemovableTags] = useState(['液态玻璃规范', '语义令牌'])

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-6">
      {/* 1. 流光透镜徽章 */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassBadge style={{ background: '#6c5afb', color: '#ffffff' }}>
          BKDESIGN · 液态玻璃引擎 v1.8
        </BkGlassBadge>
        <BkGlassBadge speed={0.55} style={{ background: '#0b7a5c', color: '#ffffff' }}>
          WEBGL2 · 实时边缘色散折射
        </BkGlassBadge>
      </div>

      {/* 2. 六色语义状态标签 */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <BkStatus tone="success" dot>已通过守卫</BkStatus>
        <BkStatus tone="info" dot>同步就绪</BkStatus>
        <BkStatus tone="brand">开源组件库</BkStatus>
        <BkStatus tone="warning" dot>待验收</BkStatus>
        <BkStatus tone="error" dot>校验未通过</BkStatus>
        <BkStatus tone="neutral">草稿</BkStatus>
      </div>

      {/* 3. 静态信息标签、可移除标签与内联引用标签 */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-body-sm text-foreground">
        <span className="bk-chip bk-chip--static">v1.8.0 稳定版</span>
        <span className="bk-chip bk-chip--static bk-chip--compact">WebGL2</span>
        {removableTags.map((tag) => (
          <span key={tag} className="bk-chip bk-chip--removable">
            <span className="bk-chip__label">{tag}</span>
            <button
              type="button"
              className="bk-chip__remove"
              aria-label={`移除 ${tag}`}
              onClick={() => setRemovableTags((prev) => prev.filter((x) => x !== tag))}
            >
              <Icon name="close" size={12} />
            </button>
          </span>
        ))}
        {removableTags.length < 2 ? (
          <button
            type="button"
            className="bk-chip bk-chip--static cursor-pointer"
            onClick={() => setRemovableTags(['液态玻璃规范', '语义令牌'])}
          >
            恢复标签
          </button>
        ) : null}
        <span className="bk-ref-tag">
          <span className="bk-ref-tag__chip">
            <span className="bk-ref-tag__icon">
              <Icon name="skill-library" size={14} />
            </span>
            <span className="bk-ref-tag__label">@bkdesign 设计系统</span>
          </span>
        </span>
      </div>
    </div>
  )
}
