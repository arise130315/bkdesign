import { useState, type ReactNode } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { Icon } from '@/bkdesign/components/Icon'

const FILTER_TAGS = ['全部', '液态玻璃', '表单输入', '反馈状态'] as const

function Row({ prop, children }: { prop: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <code className="w-24 shrink-0 font-mono text-xs text-muted-foreground">{prop}</code>
      <div className="relative isolate flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export default function BkButtonPropsDemo() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_TAGS)[number]>('液态玻璃')

  return (
    <div className="flex w-full max-w-xl flex-col gap-9">
      <Row prop="material">
        <BkGlassButton size="lg">清透</BkGlassButton>
        <BkGlassButton size="lg" material="tinted" tone="brand">
          保存
        </BkGlassButton>
        <BkGlassButton size="lg" material="tinted" tone="danger">
          删除
        </BkGlassButton>
        <BkGlassButton
          size="lg"
          material="tinted"
          style={{ background: '#ffffff', color: '#171717', borderColor: 'rgba(0,0,0,0.14)' }}
        >
          分享
        </BkGlassButton>
      </Row>

      <Row prop="tint">
        {[0, 0.25, 0.5, 0.75, 1].map((tint) => (
          <span key={tint} className="relative isolate">
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 -z-10 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b35]"
            />
            <BkGlassButton size="lg" tint={tint} className="w-18 justify-center px-0">
              {tint}
            </BkGlassButton>
          </span>
        ))}
      </Row>

      <Row prop="size">
        <BkGlassButton size="sm" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          sm
        </BkGlassButton>
        <BkGlassButton size="md" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          md
        </BkGlassButton>
        <BkGlassButton size="lg" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          lg
        </BkGlassButton>
        <BkGlassButton size="xl" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          xl
        </BkGlassButton>
      </Row>

      <Row prop="icon">
        <BkGlassButton size="lg" icon={<Icon name="arrow-left" size={16} />} iconPosition="start">
          返回
        </BkGlassButton>
        <BkGlassButton size="lg" material="tinted" tone="brand" icon={<Icon name="arrow-right-tail" size={16} />}>
          下一步
        </BkGlassButton>
        <BkGlassButton
          size="lg"
          material="tinted"
          aria-label="新建"
          className="w-10 justify-center px-0"
          style={{ background: '#f59e0b', color: '#0a0a0a', minWidth: 40, paddingInline: 0 }}
        >
          <Icon name="plus-16" size={16} />
        </BkGlassButton>
      </Row>

      <Row prop="BkIconBtn">
        <BkIconBtn size="lg" pill icon="plus-16" aria-label="添加附件" tooltip="添加附件" />
        <BkIconBtn size="lg" pill icon="lightning" aria-label="调用技能" tooltip="调用技能" />
        <BkIconBtn size="lg" pill icon="sliders" aria-label="光学参数" tooltip="光学参数" />
        <BkIconBtn size="lg" pill icon="copy-16" aria-label="复制代码" tooltip="复制代码" />
        <BkIconBtn size="lg" pill icon="close" aria-label="关闭面板" tooltip="关闭面板" />
      </Row>

      <Row prop="filter">
        {FILTER_TAGS.map((tag) => {
          const selected = activeFilter === tag
          return (
            <BkGlassButton
              key={tag}
              size="md"
              material={selected ? 'tinted' : 'clear'}
              aria-pressed={selected}
              onClick={() => setActiveFilter(tag)}
            >
              {tag}
            </BkGlassButton>
          )
        })}
      </Row>

      <Row prop="pull">
        <BkGlassButton size="lg" material="tinted">
          按住并拖动
        </BkGlassButton>
        <BkGlassButton size="lg" pull={false}>
          保持不动
        </BkGlassButton>
      </Row>
    </div>
  )
}
