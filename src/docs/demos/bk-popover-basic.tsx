import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassPopover } from '@/bkdesign/components/BkGlassPopover'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkPopoverBasicDemo() {
  return (
    <GridBackdrop>
      <BkGlassPopover trigger="光学参数说明">
        {(close) => (
          <div className="flex w-[248px] flex-col gap-3 p-3.5 text-left">
            <div className="flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-foreground">Unfold 原位展开</p>
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                触发按钮自身变形舒展为磨砂玻璃面板；收起时文字经 `spellLabel` 逐字归位。
              </p>
            </div>
            <div className="flex justify-end">
              <BkGlassButton size="sm" material="tinted" tone="brand" onClick={close}>
                知道了
              </BkGlassButton>
            </div>
          </div>
        )}
      </BkGlassPopover>
    </GridBackdrop>
  )
}
