import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'
import { dropFullStops } from '@/bkdesign/components/Toast'

export default function BkToastBasicDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassButton
          material="tinted"
          tone="brand"
          onClick={() =>
            bkGlassToast.success(
              dropFullStops('组件库已同步至 v1.7.0。'),
              '右上角通知落位时带动页面轻倾与色散涟漪，多条通知可点击展开或横滑关闭',
            )
          }
        >
          推送成功通知
        </BkGlassButton>
        <BkGlassButton
          material="clear"
          onClick={() =>
            bkGlassToast.show({
              title: '发现 2 项样式令牌更新',
              description: 'bk-liquid-glass.css 与 bk-icon-btn.css 已写入更新日志',
              tone: 'info',
            })
          }
        >
          叠放新通知
        </BkGlassButton>
        <BkGlassButton
          material="tinted"
          tone="danger"
          onClick={() => bkGlassToast.error('连接器参数校验未通过', '已拦截未声明的额外字段')}
        >
          异常通知
        </BkGlassButton>
      </div>
      <p className="text-center text-caption text-muted-foreground">
        连点多次可体验右上角叠放卡片堆，点击卡片堆即可展开完整队列
      </p>
    </div>
  )
}
