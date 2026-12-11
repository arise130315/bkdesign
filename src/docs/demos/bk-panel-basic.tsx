export default function BkPanelBasicDemo() {
  return (
    <div className="w-full max-w-[460px]">
      <div className="bk-panel w-full">
        <div className="bk-panel__head">
          <div className="bk-section-head w-full">
            <div>
              <h3 className="bk-panel__title">组件同步管道</h3>
              <p className="mt-0.5 text-caption text-muted-foreground">推送主仓时自动导出开源快照并生成更新日志</p>
            </div>
            <span className="font-mono text-micro text-muted-foreground">pre-push</span>
          </div>
        </div>
        <div className="bk-panel__body">
          <div className="bk-panel bk-panel--inset bk-panel--code">
            pnpm run sync:bkdesign -- --push
          </div>
        </div>
      </div>
    </div>
  )
}
