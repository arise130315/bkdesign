import { useState } from 'react'

import { BkCodeInput } from '@/bkdesign/components/BkCodeInput'

export default function BkCodeInputBasicDemo() {
  const [code, setCode] = useState('2026')
  const [verified, setVerified] = useState(false)

  return (
    <div className="flex flex-col items-center gap-4">
      <BkCodeInput
        ariaLabel="六位邮箱验证码"
        value={code}
        invalid={code.length === 6 && code !== '202612'}
        onChange={(next) => {
          setCode(next)
          if (next.length < 6) setVerified(false)
        }}
        onComplete={(full) => setVerified(full === '202612')}
      />
      <p className="font-mono text-caption text-muted-foreground">
        {code.length < 6
          ? '继续输入最后两位（试填 202612 通过校验，其他 6 位展示错误描边）'
          : verified
            ? '✓ 验证码校验通过'
            : '校验未通过：请输入 202612'}
      </p>
    </div>
  )
}
