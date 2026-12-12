import { useEffect, useMemo, useState, type CSSProperties } from 'react'

import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { BkPromptEditor, type EditorPart } from '@/bkdesign/components/BkPromptEditor'
import { Icon } from '@/bkdesign/components/Icon'
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'

const ATOM = '@bkdesign '
const SKILL_ICON_SVG =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.33 1.33 2.67 9.33h4.66l-.66 5.34 6.66-8H8.67l.66-5.34Z"/></svg>'

function parseParts(value: string): EditorPart[] {
  const idx = value.indexOf(ATOM)
  if (idx < 0) return [{ kind: 'text', text: value }]
  const out: EditorPart[] = []
  if (idx > 0) out.push({ kind: 'text', text: value.slice(0, idx) })
  out.push({
    kind: 'atom',
    token: ATOM,
    className: 'bk-ref-tag',
    html: `<span class="bk-ref-tag__chip"><span class="bk-ref-tag__icon">${SKILL_ICON_SVG}</span><span class="bk-ref-tag__label">@bkdesign 设计系统</span></span>`,
  })
  const rest = value.slice(idx + ATOM.length)
  if (rest) out.push({ kind: 'text', text: rest })
  return out
}

type SendPhase = 'idle' | 'sending' | 'running'

export default function BkPromptComposerBasicDemo() {
  const [text, setText] = useState('@bkdesign 帮我按液态玻璃规范生成组件预览面板')
  const [phase, setPhase] = useState<SendPhase>('idle')
  const parts = useMemo(() => parseParts(text), [text])
  const canSend = text.trim().length > 0

  useEffect(() => {
    if (phase !== 'sending') return
    const timer = window.setTimeout(() => setPhase('running'), 1100)
    return () => window.clearTimeout(timer)
  }, [phase])

  const handleSubmit = () => {
    if (phase === 'running') {
      setPhase('idle')
      bkGlassToast.show('已停止本次生成')
      return
    }
    if (!canSend || phase === 'sending') return
    setPhase('sending')
  }

  return (
    <div
      className="bk-composer bk-glass bk-glass--panel flex w-full max-w-[540px] flex-col gap-3 p-3"
      style={{ '--home-hero-prompt-line-height': '28px' } as CSSProperties}
    >
      <BkPromptEditor
        className="min-h-[56px] text-[15px] leading-[28px] text-foreground"
        ariaLabel="Blink 指令输入框"
        value={text}
        parts={parts}
        onChange={setText}
        placeholder="输入一句话交代任务，支持 @ 引用技能与文件…"
      />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BkIconBtn
            size="md"
            pill
            icon="plus-16"
            aria-label="添加附件"
            tooltip="添加本地文件或参考图"
            onClick={() => bkGlassToast.info('支持本地文件、截图与粘贴导入')}
          />
          <BkIconBtn
            size="md"
            pill
            icon="lightning"
            aria-label="调用技能"
            tooltip="插入 @bkdesign 原子引用"
            onClick={() => {
              if (!text.includes(ATOM)) setText(`${ATOM}${text}`)
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="bk-button bk-button--secondary inline-flex h-8 min-w-0 items-center gap-1.5 px-3 text-[12px]"
            onClick={() => bkGlassToast.show('当前模型：Blink 官方模型')}
          >
            <span>Blink Pro</span>
            <Icon name="chevron-down" size={12} />
          </button>

          <button
            type="button"
            className="bk-loading-circle-btn"
            disabled={phase === 'idle' && !canSend}
            aria-busy={phase === 'sending'}
            aria-label={phase === 'running' ? '停止生成' : phase === 'sending' ? '发送中' : '发送指令'}
            title={phase === 'running' ? '点击停止生成' : phase === 'sending' ? '正在发送…' : '发送指令'}
            onClick={handleSubmit}
          >
            {phase === 'sending' ? (
              <Icon name="spinner" size={16} />
            ) : phase === 'running' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
                <rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            ) : (
              <Icon name="hero-submit" size={16} />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
