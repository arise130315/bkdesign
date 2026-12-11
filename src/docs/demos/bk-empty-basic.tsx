import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'

export default function BkEmptyBasicDemo() {
  return (
    <div className="w-full max-w-[420px]">
      <div className="bk-empty rounded-2xl border border-border bg-surface">
        <img
          className="bk-empty__illustration"
          src={`${import.meta.env.BASE_URL}illustrations/empty-state/projects.png`}
          alt=""
        />
        <p className="bk-empty__title">暂无待处理的差异项</p>
        <p className="bk-empty__desc">Blink 主仓与 BKDesign 开源仓库处于完全对齐状态。</p>
        <div className="bk-empty__action">
          <button
            type="button"
            className="bk-button bk-button--secondary bk-button--sm"
            onClick={() => bkGlassToast.success('已完成组件库最新快照校验')}
          >
            立即检查更新
          </button>
        </div>
      </div>
    </div>
  )
}
