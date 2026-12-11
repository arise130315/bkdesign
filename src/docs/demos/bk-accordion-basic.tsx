import {
  BkGlassAccordion,
  BkGlassAccordionClose,
  BkGlassAccordionContent,
  BkGlassAccordionItem,
  BkGlassAccordionList,
  BkGlassAccordionNext,
  BkGlassAccordionPrevious,
  BkGlassAccordionTrigger,
} from '@/bkdesign/components/BkGlassAccordion'

const COLS = 15
const ROWS = 13

const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const ITEMS = [
  {
    value: 'refraction',
    title: '边缘径向折射',
    text: '单 WebGL2 着色器实时采样底层 DOM 快照，在边缘 6.5% 区域弯曲并提亮经过的底纹与色彩。',
  },
  {
    value: 'specular',
    title: 'iOS 26 月牙高光',
    text: '上下弧面仅保留 1.1px 锐利顶底高光与 360° 渐变唇线，中心区域保持洁净高对比度。',
  },
  {
    value: 'tokens',
    title: '双层语义颜色令牌',
    text: '全部 81 个颜色走 --bk-color-* 语义令牌，横跨浅色、暗色与雅致三套主题自动翻转。',
  },
  {
    value: 'dormant',
    title: '静止零帧休眠',
    text: '弹簧归零或标签页切入后台后渲染循环立即完全休眠（0 RAF），仅在交互瞬间按需唤醒。',
  },
  {
    value: 'fallback',
    title: '无损 CSS 降级',
    text: '开启减弱透明度或关闭液态玻璃开关时，无缝退回 1:1 几何尺寸与圆角阶梯的纯 CSS 材质。',
  },
]

export default function BkAccordionBasicDemo() {
  return (
    <BkGlassAccordion variant="pills" className="flex min-h-[28rem] max-w-xl items-center gap-4 px-4 sm:gap-6">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]"
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-5">
        <BkGlassAccordionPrevious aria-label="上一项" />
        <BkGlassAccordionNext aria-label="下一项" />
      </div>
      <BkGlassAccordionList aria-label="BKDesign 光学核心机制">
        {ITEMS.map((item) => (
          <BkGlassAccordionItem key={item.value} value={item.value}>
            <BkGlassAccordionTrigger>{item.title}</BkGlassAccordionTrigger>
            <BkGlassAccordionContent>
              <p>
                <span className="font-semibold">{item.title}。</span> {item.text}
              </p>
            </BkGlassAccordionContent>
          </BkGlassAccordionItem>
        ))}
      </BkGlassAccordionList>
      <BkGlassAccordionClose aria-label="关闭卡片" className="bk-glass-accordion__close" />
    </BkGlassAccordion>
  )
}
