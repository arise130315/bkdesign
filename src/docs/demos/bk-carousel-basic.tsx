import { BkGlassCarousel } from '@/components/BkGlassCarousel'

export default function BkCarouselBasicDemo() {
  return (
    <BkGlassCarousel
      aria-label="BKDesign 核心光学特性轮播"
      slides={[
        {
          id: 'refract',
          eyebrow: '01 · REFRACT',
          title: '真实 DOM 边缘色散折射',
          description: '实时采样卡片下方背景色彩与几何线条，沿超椭圆边缘弯曲折射。',
          accent: 'linear-gradient(135deg, rgba(108,90,251,0.22), rgba(50,145,255,0.14))',
        },
        {
          id: 'cohesion',
          eyebrow: '02 · COHESION',
          title: '元球黏连与水滴分裂',
          description: '相邻玻璃控件靠近时自动产生液态颈部拉丝，分离后弹性回弹。',
          accent: 'linear-gradient(135deg, rgba(16,185,129,0.22), rgba(45,212,191,0.14))',
        },
        {
          id: 'sleep',
          eyebrow: '03 · ZERO IDLE',
          title: '静止零开销与无损降级',
          description: '弹簧落定后 WebGL2 帧循环立即休眠；无 WebGL2 环境无缝切换纯 CSS。',
          accent: 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(236,72,153,0.14))',
        },
      ]}
    />
  )
}
