import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'

export default function BkButtonVariantsDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassButton material="clear" size="sm">清透小号</BkGlassButton>
        <BkGlassButton material="clear" size="md">清透默认</BkGlassButton>
        <BkGlassButton material="tinted" tone="brand" size="md">品牌强调</BkGlassButton>
        <BkGlassButton material="tinted" tone="danger" size="md">高危操作</BkGlassButton>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button type="button" className="bk-button bk-button--primary">主操作 .bk-button--primary</button>
        <button type="button" className="bk-button bk-button--secondary">次级 .bk-button--secondary</button>
        <button type="button" className="bk-button bk-button--danger">危险 .bk-button--danger</button>
        <button type="button" className="bk-button bk-button--ghost">轻量 .bk-button--ghost</button>
      </div>
    </div>
  )
}
