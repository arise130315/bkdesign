import { useState } from 'react'

import { Icon } from '@/bkdesign/components/Icon'

const OPTIONS = [
  { id: 'zh', label: '简体中文优先 (默认)', desc: '根路径直接展示中文，页脚一键切换 English' },
  { id: 'sync', label: '主仓推送自动同步', desc: 'pre-push 钩子增量计算变更并自动追加更新日志' },
  { id: 'css', label: '全天候纯 CSS 降级兜底', desc: '无 WebGL2 或开启减弱透明度时保持 1:1 几何尺寸' },
]

export default function BkChoiceBasicDemo() {
  const [selected, setSelected] = useState('zh')

  return (
    <div className="w-full max-w-[420px]">
      <div className="bk-choice" role="radiogroup" aria-label="文档站点策略">
        {OPTIONS.map((opt) => {
          const checked = selected === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={checked}
              className="bk-choice__item"
              onClick={() => setSelected(opt.id)}
            >
              <span className="bk-choice__text">
                <span className="bk-choice__label">{opt.label}</span>
                <span className="bk-choice__desc">{opt.desc}</span>
              </span>
              {checked ? (
                <span className="bk-choice__check" aria-hidden>
                  <Icon name="check" size={12} />
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}
