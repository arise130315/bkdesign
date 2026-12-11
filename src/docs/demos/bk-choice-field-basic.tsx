import { useState } from 'react'

import { BkSwitch } from '@/bkdesign/components/BkSwitch'
import { BkTextField } from '@/bkdesign/components/BkTextField'
import { Icon } from '@/bkdesign/components/Icon'

const OPTIONS = [
  { id: 'zh', label: '简体中文优先 (默认)', desc: '根路径直接展示中文，页脚一键切换 English' },
  { id: 'sync', label: '主仓推送自动同步', desc: 'pre-push 钩子增量计算变更并自动追加更新日志' },
]

export default function BkChoiceFieldBasicDemo() {
  const [selected, setSelected] = useState('zh')
  const [autoDeploy, setAutoDeploy] = useState(true)

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-5">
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

      <div className="bk-field">
        <label className="bk-field__label bk-field__label--required" htmlFor="bk-repo-field">
          开源仓库名称
        </label>
        <BkTextField id="bk-repo-field" defaultValue="arise130315/bkdesign" />
        <span className="bk-field__hint">推送后由 GitHub Actions 自动构建静态站点</span>
      </div>

      <div className="bk-field bk-field--row">
        <div className="bk-field__text">
          <span className="bk-field__label">启用 GitHub Pages 自动部署</span>
          <span className="bk-field__hint">每次 main 分支更新后零配置上线</span>
        </div>
        <BkSwitch
          size="md"
          aria-label="启用 GitHub Pages 自动部署"
          checked={autoDeploy}
          onChange={setAutoDeploy}
        />
      </div>
    </div>
  )
}
