import { BkCardFile } from '@/bkdesign/components/BkCardFile'
import { BkGlassCard } from '@/bkdesign/components/BkGlassCard'

export default function BkCardBasicDemo() {
  return (
    <div
      data-bleed=""
      className="relative flex w-full flex-wrap items-center justify-center gap-5 overflow-hidden px-6 py-10"
      style={{
        background:
          'radial-gradient(120% 95% at 18% 15%, rgba(108,90,251,0.34), transparent 58%), radial-gradient(110% 90% at 84% 82%, rgba(50,145,255,0.30), transparent 55%), radial-gradient(85% 85% at 52% 48%, rgba(255,149,0,0.18), transparent 62%)',
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center gap-8 opacity-75"
      >
        <span className="h-20 w-20 rounded-full bg-[#6c5afb]/55 blur-md" />
        <span className="h-24 w-36 rounded-3xl bg-[#3291ff]/45 blur-md" />
        <span className="h-20 w-20 rounded-full bg-[#10b981]/45 blur-md" />
      </div>

      <BkGlassCard className="relative z-10 flex w-[264px] flex-col gap-2.5 p-5">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Hold · 径向折射卡片
        </span>
        <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-foreground">
          iOS 26 边缘色散光学
        </h3>
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          6.5% 视口径向边缘折射与 3px 柔雾磨砂，透出底层流动色彩而保持文字清晰可读。
        </p>
      </BkGlassCard>

      <BkCardFile
        className="relative z-10 w-[236px] text-left"
        preview={
          <div
            className="flex h-full w-full items-center justify-center font-mono text-caption text-white"
            style={{ background: 'linear-gradient(135deg, #6c5afb 0%, #3291ff 100%)' }}
          >
            BKDesign.fig
          </div>
        }
        title="Blink 设计系统母版"
        description="包含全部语义颜色令牌、圆角阶梯与 34 类生产级交互组件。"
      />
    </div>
  )
}
