import { useState } from 'react'

import { BkSwitch } from '@/bkdesign/components/BkSwitch'
import { BkTextField } from '@/bkdesign/components/BkTextField'

export default function BkFieldBasicDemo() {
  const [repo, setRepo] = useState('arise130315/bkdesign')
  const [autoDeploy, setAutoDeploy] = useState(true)
  const hasSpace = repo.includes(' ')

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-5">
      <div className="bk-field">
        <label className="bk-field__label bk-field__label--required" htmlFor="bk-repo-field">
          开源仓库名称
        </label>
        <BkTextField id="bk-repo-field" value={repo} onChange={(e) => setRepo(e.target.value)} />
        {hasSpace ? (
          <span role="alert" className="bk-field__error">
            仓库路径不能包含空格
          </span>
        ) : (
          <span className="bk-field__hint">推送后由 GitHub Actions 自动构建静态站点</span>
        )}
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
