import { useState } from 'react'

import { EntryFeatureBanner } from '@/bkdesign/components/EntryFeatureBanner'

const KINDS = [
  {
    kind: 'skills' as const,
    title: '开源技能宿主',
    description: '声明能力契约与运行期真门，让有价值的技能在本地可预期跑通。',
    img: 'skills.webp',
  },
  {
    kind: 'connectors' as const,
    title: '外部应用连接器',
    description: '严格分离平台说明与第三方业务参数，统一遵循工作区权限档位。',
    img: 'connectors.webp',
  },
]

export default function BkFeatureBannerBasicDemo() {
  const [idx, setIdx] = useState(0)
  const item = KINDS[idx]!

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-4">
      <div className="w-full">
        <EntryFeatureBanner
          kind={item.kind}
          title={item.title}
          description={item.description}
          imageSrc={`${import.meta.env.BASE_URL}page-banners/${item.img}`}
        />
      </div>
      <button
        type="button"
        className="bk-button bk-button--secondary bk-button--sm"
        onClick={() => setIdx((i) => (i + 1) % KINDS.length)}
      >
        切换入口横幅主题
      </button>
    </div>
  )
}
