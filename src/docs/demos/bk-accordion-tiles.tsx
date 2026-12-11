import {
  BkGlassAccordion,
  BkGlassAccordionContent,
  BkGlassAccordionItem,
  BkGlassAccordionTrigger,
} from '@/bkdesign/components/BkGlassAccordion'

const COLS = 13
const ROWS = 11

const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const QUESTIONS = [
  {
    value: 'sync',
    question: '组件库如何与 Blink 主仓保持实时同步？',
    answer: '主仓内置 pre-push 同步管道，组件或令牌一旦更新即自动计算 SHA-256 差异、写入更新日志并构建发布。',
  },
  {
    value: 'install',
    question: '可以只按需安装单个组件吗？',
    answer: '可以。每个组件页都生成了独立的 shadcn 注册表 JSON，一条命令即可连同依赖样式复制到你的项目。',
  },
  {
    value: 'theme',
    question: '深色模式和减弱动态需要额外配置吗？',
    answer: '无需额外配置。组件自动监听 html 的主题属性与操作系统 prefers-reduced-motion / transparency 偏好。',
  },
  {
    value: 'group',
    question: '把图标按钮放进按钮组会嵌套两层玻璃吗？',
    answer: '不会。BkIconBtn 通过上下文自动感知 BkGlassButtonGroup，入组即卸下内层透镜，整组共享单一通透胶囊。',
  },
]

export default function BkAccordionTilesDemo() {
  return (
    <div className="relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]"
      >
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <BkGlassAccordion variant="tiles" defaultValue={['sync']} className="max-w-md">
        {QUESTIONS.map((item) => (
          <BkGlassAccordionItem key={item.value} value={item.value}>
            <BkGlassAccordionTrigger>{item.question}</BkGlassAccordionTrigger>
            <BkGlassAccordionContent>{item.answer}</BkGlassAccordionContent>
          </BkGlassAccordionItem>
        ))}
      </BkGlassAccordion>
    </div>
  )
}
