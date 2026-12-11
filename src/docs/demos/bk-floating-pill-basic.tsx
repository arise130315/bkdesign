import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkFloatingPillBasicDemo() {
  return (
    <GridBackdrop>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="bk-floating-pill bk-floating-pill--interactive"
          onClick={() => bkGlassToast.show('已回到最新消息底部')}
        >
          <Icon name="arrow-down" size={14} />
          回到最新消息
        </button>
        <span className="bk-floating-pill bk-floating-pill--sm bk-floating-pill--warn">
          2 项组件待同步
        </span>
        <span className="bk-floating-pill bk-floating-pill--sm bk-floating-pill--error">
          离线预览中
        </span>
      </div>
    </GridBackdrop>
  )
}
