import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkToastBasicDemo() {
  return (
    <GridBackdrop>
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <BkGlassButton material="clear" onClick={() => bkGlassToast.show('已复制到剪贴板')}>
            默认提示
          </BkGlassButton>
          <BkGlassButton
            material="tinted"
            style={{ background: '#16a34a', color: '#ffffff' }}
            onClick={() => bkGlassToast.success('组件库已同步更新')}
          >
            成功提示
          </BkGlassButton>
          <BkGlassButton
            material="tinted"
            tone="brand"
            onClick={() => bkGlassToast.info('发现 2 项新增设计令牌')}
          >
            信息提示
          </BkGlassButton>
          <BkGlassButton
            material="tinted"
            style={{ background: '#f59e0b', color: '#0a0a0a' }}
            onClick={() => bkGlassToast.warning('连接器授权即将到期')}
          >
            警告提示
          </BkGlassButton>
          <BkGlassButton
            material="tinted"
            tone="danger"
            onClick={() => bkGlassToast.error('同步失败，请稍后重试')}
          >
            失败提示
          </BkGlassButton>
          <BkGlassButton
            material="clear"
            onClick={() =>
              void bkGlassToast.promise(new Promise((resolve) => setTimeout(resolve, 1100)), {
                loading: '正在同步组件快照',
                success: '组件快照同步完成',
                error: '快照同步失败',
              })
            }
          >
            加载转完成
          </BkGlassButton>
        </div>
        <p className="text-center text-caption text-muted-foreground">
          轻提示默认显示在应用容器的居中上方；连点多条可叠成液态玻璃通知堆，点击展开完整列表，亦支持横滑关闭
        </p>
      </div>
    </GridBackdrop>
  )
}
