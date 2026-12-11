import { BkGlassBadge } from '@/bkdesign/components/BkGlassBadge'
import { BkStatus } from '@/bkdesign/components/BkStatus'

export default function BkBadgeBasicDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassBadge style={{ background: '#6c5afb', color: '#ffffff' }}>
          BKDESIGN · 液态玻璃引擎 v1.7
        </BkGlassBadge>
        <BkGlassBadge speed={0.55} style={{ background: '#0b7a5c', color: '#ffffff' }}>
          WEBGL2 · 实时边缘色散折射
        </BkGlassBadge>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <BkStatus tone="success" dot>已通过守卫</BkStatus>
        <BkStatus tone="info" dot>同步就绪</BkStatus>
        <BkStatus tone="brand">34 个组件</BkStatus>
        <BkStatus tone="warning" dot>待验收</BkStatus>
        <BkStatus tone="error" dot>校验未通过</BkStatus>
        <BkStatus tone="neutral">草稿</BkStatus>
      </div>
    </div>
  )
}
