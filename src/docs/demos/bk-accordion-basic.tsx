import { BkGlassAccordion } from '@/bkdesign/components/BkGlassAccordion'

export default function BkAccordionBasicDemo() {
  return (
    <div className="w-full max-w-[440px]">
      <BkGlassAccordion
        variant="pills"
        defaultValue={['engine']}
        items={[
          {
            value: 'engine',
            title: '单 WebGL2 上下文怎么绘制整页玻璃？',
            content:
              '全页所有玻璃表面共用同一个离屏 WebGL2 着色器实例；静止时渲染循环完全休眠（0 RAF），仅在弹簧运动或指针悬停时按需唤醒。',
          },
          {
            value: 'tokens',
            title: '为什么严格使用 --bk-color-* 语义令牌？',
            content:
              '所有颜色走语义令牌而非硬编码色值，浅色与深色主题切换时玻璃折射底色、描边高光与文字对比度自动同步。',
          },
          {
            value: 'fallback',
            title: '关闭液态玻璃或减弱动态时会怎样？',
            content:
              '自动回退为同尺寸、同圆角阶梯的纯 CSS 材质表面，布局零抖动，键盘焦点与屏幕阅读器语义 100% 保留。',
          },
        ]}
      />
    </div>
  )
}
