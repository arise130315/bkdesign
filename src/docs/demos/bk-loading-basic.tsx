import { BkLoading } from '@/bkdesign/components/BkLoading'

export default function BkLoadingBasicDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="flex items-center justify-center rounded-2xl border border-border bg-background px-6 py-5">
        <BkLoading label="正在编译着色器…" tone="white" />
      </div>
      <div className="flex items-center justify-center rounded-2xl border border-border bg-surface px-5 py-5">
        <BkLoading label="同步清单" size="sm" tone="white" />
      </div>
      <div className="flex items-center justify-center rounded-2xl bg-neutral-900 px-5 py-5 text-white">
        <BkLoading label="深色底加载" size="sm" tone="dark" />
      </div>
    </div>
  )
}
