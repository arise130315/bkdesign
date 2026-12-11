import { useState } from 'react'

import { BkGlassInput } from '@/bkdesign/components/BkGlassInput'
import { BkTextField } from '@/bkdesign/components/BkTextField'
import { Icon } from '@/bkdesign/components/Icon'

export default function BkInputBasicDemo() {
  const [handle, setHandle] = useState('bkdesign-ui')
  const invalid = handle.trim().length > 0 && !/^[a-z0-9-]+$/.test(handle)

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-5">
      <BkGlassInput
        value={handle}
        onValueChange={setHandle}
        placeholder="输入开源仓库标识 (小写字母与连字符)"
        start={<Icon name="github" size={16} />}
        invalid={invalid}
        errorMessage={invalid ? '仅支持小写字母、数字与连字符 (-)' : undefined}
      />
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-micro text-muted-foreground">工作区标准单行输入 · BkTextField</span>
        <BkTextField size="md" defaultValue="Blink Design System v1.7" aria-label="组件库标题" />
      </div>
    </div>
  )
}
