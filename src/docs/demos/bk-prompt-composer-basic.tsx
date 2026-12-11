import { useMemo, useState } from 'react'

import { BkAttachmentTile } from '@/bkdesign/components/BkAttachmentTile'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { BkPromptEditor, type EditorPart } from '@/bkdesign/components/BkPromptEditor'

const ATOM = '@bkdesign '

function parseParts(value: string): EditorPart[] {
  const idx = value.indexOf(ATOM)
  if (idx < 0) return [{ kind: 'text', text: value }]
  const out: EditorPart[] = []
  if (idx > 0) out.push({ kind: 'text', text: value.slice(0, idx) })
  out.push({
    kind: 'atom',
    token: ATOM,
    className: 'bk-ref-tag',
    html: '<span class="bk-ref-tag__chip"><span class="bk-ref-tag__label">@bkdesign 设计系统</span></span>',
  })
  const rest = value.slice(idx + ATOM.length)
  if (rest) out.push({ kind: 'text', text: rest })
  return out
}

export default function BkPromptComposerBasicDemo() {
  const [text, setText] = useState('@bkdesign 帮我按液态玻璃规范生成组件预览面板')
  const [files, setFiles] = useState(['SPEC.md', 'tokens.json'])
  const parts = useMemo(() => parseParts(text), [text])

  return (
    <div className="bk-composer w-full max-w-[480px] p-3">
      {files.length > 0 ? (
        <div className="mb-2.5 flex flex-wrap gap-2">
          {files.map((name) => (
            <BkAttachmentTile
              key={name}
              kind="file"
              label={name.split('.').pop() ?? 'file'}
              name={name}
              path={`~/code/bkdesign/${name}`}
              onRemove={() => setFiles((prev) => prev.filter((f) => f !== name))}
            />
          ))}
        </div>
      ) : null}
      <BkPromptEditor
        ariaLabel="Blink 指令输入框"
        value={text}
        parts={parts}
        onChange={setText}
        placeholder="输入一句话交代任务，支持 @原子引用…"
      />
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <BkIconBtn
            size="sm"
            pill
            icon="plus"
            aria-label="添加示例附件"
            tooltip="添加示例附件"
            onClick={() =>
              setFiles((prev) => (prev.includes('preview.png') ? prev : [...prev, 'preview.png']))
            }
          />
          <BkIconBtn
            size="sm"
            pill
            icon="lightning"
            aria-label="插入 @bkdesign 引用"
            tooltip="插入 @bkdesign 原子标签"
            onClick={() => {
              if (!text.includes(ATOM)) setText(`${ATOM}${text}`)
            }}
          />
        </div>
        <BkIconBtn size="sm" pill icon="arrow-up" aria-label="发送指令" tooltip="发送指令" />
      </div>
    </div>
  )
}
