# 按钮 (BkGlassButton)

> 在指针下微膨并实时折射底纹的清透或染色液态玻璃按钮，同时兼容工作区 `.bk-button` 语义按钮体系。

```tsx
import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkButtonClearDemo() {
  const [playing, setPlaying] = useState(false)
  return (
    <GridBackdrop>
      <BkGlassButton
        material="clear"
        size="lg"
        iconPosition="start"
        icon={
          playing ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M7 5.5v13l11-6.5-11-6.5Z" />
            </svg>
          )
        }
        onClick={() => setPlaying((p) => !p)}
      >
        {playing ? '暂停' : '播放'}
      </BkGlassButton>
    </GridBackdrop>
  )
}
```

**适用场景**

- 需要承载真实光学焦点的页面主行动点、悬浮播放钮或画布级操作按钮。
- 常规工作区表单底栏与次级动作可直接使用同套令牌的 `.bk-button--primary` / `--secondary`。

**不适用场景**

- 需要等待异步请求并以内联水滴合并反馈结果时，请改用 `BkGlassActionButton`。
- 多个紧密关联的工具按钮并排时，请放进 `BkGlassButtonGroup` 共享同一块玻璃体。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/button.json
```

## 用法

```tsx
import { BkGlassButton } from '@/bkdesign'

export function Example() {
  return (
    <BkGlassButton material="tinted" tone="brand" size="md">
      保存更改
    </BkGlassButton>
  )
}
```

## 进阶示例

### 材质档位与 .bk-button 工作区体系

```tsx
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
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `clear` 折射背后的页面底纹；`tinted` 融合品牌色或危险色染色玻璃。 |
| `tone` | `'default' \| 'brand' \| 'danger'` | `'default'` | 染色语义色调，配合 `material="tinted"` 强化主操作或高危警示。 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'icon'` | `'md'` | 同名同高尺寸档位：`sm` 28px、`md` 32px、`lg` 40px、`icon` 正圆图标钮。 |
| `icon` | `ReactNode` | — | 前置或后置图标节点，切换时自动附带 `BkGlassSwap` 柔化过渡。 |
| `iconPosition` | `'start' \| 'end'` | `'start'` | 图标相对于按钮文字的位置。 |
| `tint` | `number` | — | 自定义染色不透明度（`0`–`1`）。 |

## 无障碍与降级

底层就是原生 `<button>`：完整保留 Tab 聚焦、空格/回车触发与禁用态语义；开启 `prefers-reduced-motion` 或 `data-bk-glass="off"` 时自动停用微膨弹簧并保持高对比度焦点环。

Source: https://arise130315.github.io/bkdesign/docs/button

---

# 操作按钮 (BkGlassActionButton)

> 末端悬浮独立箭头水滴的异步操作按钮：点击瞬间水滴融进主按钮并切换等待、完成与失败态。

```tsx
import { BkGlassActionButton } from '@/bkdesign/components/BkGlassActionButton'

export default function BkActionButtonBasicDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <BkGlassActionButton
        tone="brand"
        pendingLabel="发布中…"
        successLabel="已发布"
        resetAfter={2200}
        onAction={() => new Promise((resolve) => setTimeout(resolve, 900))}
      >
        发布组件版本
      </BkGlassActionButton>
      <BkGlassActionButton
        material="clear"
        pendingLabel="同步中…"
        successLabel="已同步"
        resetAfter={2200}
        onAction={() => new Promise((resolve) => setTimeout(resolve, 800))}
      >
        同步设计令牌
      </BkGlassActionButton>
    </div>
  )
}
```

**适用场景**

- 提交发布、同步配置、发送邀请等需要明确展示「执行中 → 已完成」闭环的异步操作。
- 配合 `sweep` 属性在异步任务成功时直接掀起整页色散波浪转场。

**不适用场景**

- 瞬时完成的普通跳转或开关切换，使用常规 `BkGlassButton` 更轻巧。
- 不可逆的高危破坏性操作（如删库、清空线上环境），建议改用 `BkGlassSlideToConfirm`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/action-button.json
```

## 用法

```tsx
import { BkGlassActionButton } from '@/bkdesign'

export function PublishButton() {
  return (
    <BkGlassActionButton
      tone="brand"
      pendingLabel="发布中…"
      successLabel="已发布"
      resetAfter={2000}
      onAction={async () => {
        await fetch('/api/publish', { method: 'POST' })
      }}
    >
      发布到线上
    </BkGlassActionButton>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `onAction` | `() => unknown \| Promise<unknown>` | — | 点击触发的异步或同步回调；返回 Promise 时自动进入 `pending` 并在 resolve/reject 后切至结果态。 |
| `pendingLabel` | `ReactNode` | `'处理中…'` | 水滴融入主体期间显示的等待文案。 |
| `successLabel` | `ReactNode` | `'已完成'` | 异步调用成功后的确认文案。 |
| `errorLabel` | `ReactNode` | `'重试'` | 异步调用抛出异常时的错误提示文案。 |
| `resetAfter` | `number` | `0` | 成功后自动重置回初始水滴分离态的毫秒数（`0` 表示保持完成态）。 |
| `sweep` | `boolean \| SweepOptions` | — | 成功瞬间是否从按钮位置发起 `sweepPage` 整页色浪转场。 |

## 无障碍与降级

执行期间自动设置 `aria-busy="true"` 并锁定重入点击，状态文案通过无障碍实时区域播报，无需额外浮层即可让读屏用户知晓任务进展。

Source: https://arise130315.github.io/bkdesign/docs/action-button

---

# 标签页 (BkSegmentedControl)

> 选中态化作清澈放大透镜在选项间膨胀滑行的分段控制器，搭配 `BkTabWidget` 底部细线计数筛选条。

```tsx
import { useState } from 'react'

import { BkSegmentedControl } from '@/bkdesign/components/BkSegmentedControl'
import { BkTabWidget } from '@/bkdesign/components/BkTabWidget'

export default function BkTabsBasicDemo() {
  const [segment, setSegment] = useState('design')
  const [filter, setFilter] = useState('all')

  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-6">
      <BkSegmentedControl
        ariaLabel="视图模式"
        value={segment}
        onChange={setSegment}
        options={[
          { value: 'design', label: '设计稿' },
          { value: 'preview', label: '交互预览' },
          { value: 'tokens', label: '语义令牌' },
          { value: 'code', label: '源码' },
        ]}
      />
      <div className="w-full rounded-2xl border border-border bg-surface px-4 py-3">
        <BkTabWidget
          ariaLabel="组件筛选"
          value={filter}
          onChange={setFilter}
          flush
          items={[
            { id: 'all', label: '全部组件', count: 34 },
            { id: 'glass', label: '液态玻璃', count: 22 },
            { id: 'system', label: '工作区通用件', count: 12 },
          ]}
        />
      </div>
    </div>
  )
}
```

**适用场景**

- 2–5 个互斥视图、终端预览档位或属性面板模式切换（`BkSegmentedControl`）。
- 带实时数量徽标的列表分类筛选（如「全部 34 / 液态玻璃 22」，使用 `BkTabWidget`）。

**不适用场景**

- 超过 6 个选项的下拉枚举选择，请改用 `BkGlassSelect`。
- 触发一次性命令而非切换当前视图的操作组，请改用 `BkGlassButtonGroup`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/tabs.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkSegmentedControl } from '@/bkdesign'

export function ViewTabs() {
  const [tab, setTab] = useState('preview')
  return (
    <BkSegmentedControl
      ariaLabel="视图切换"
      value={tab}
      onChange={setTab}
      options={[
        { value: 'preview', label: '预览' },
        { value: 'tokens', label: '令牌' },
        { value: 'code', label: '源码' },
      ]}
    />
  )
}
```

## 进阶示例

### 图文混排与纯图标分段

```tsx
import { useState } from 'react'

import { BkSegmentedControl } from '@/bkdesign/components/BkSegmentedControl'

export default function BkTabsIconsDemo() {
  const [device, setDevice] = useState('computer')
  const [align, setAlign] = useState('left')

  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <BkSegmentedControl
        ariaLabel="终端预览"
        value={device}
        onChange={setDevice}
        options={[
          { value: 'computer', icon: 'computer', label: '桌面' },
          { value: 'tablet', icon: 'tablet', label: '平板' },
          { value: 'phone', icon: 'smartphone', label: '手机' },
        ]}
      />
      <BkSegmentedControl
        ariaLabel="排版对齐"
        value={align}
        onChange={setAlign}
        options={[
          { value: 'left', icon: 'align-left', title: '左对齐' },
          { value: 'center', icon: 'align-center', title: '居中对齐' },
          { value: 'right', icon: 'align-right', title: '右对齐' },
        ]}
      />
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | — | 当前选中项的稳定标识（受控属性）。 |
| `options` | `BkSegmentedControlOption[]` | — | 分段列表，每项支持 `value`、`label`、`icon`、`disabled` 与 `title`。 |
| `onChange` | `(value: string) => void` | — | 点击、键盘方向键或指针拖拽落定新分段时触发。 |
| `ariaLabel` | `string` | — | 必填分组无障碍名称。 |
| `items (BkTabWidget)` | `BkTabWidgetItem[]` | — | 下划线标签条数据项，支持可选 `count` 计数徽标与横向溢出渐隐。 |

## 无障碍与降级

遵循 WAI-ARIA 单选分段与选项卡键盘约定：支持左右方向键循环焦点、纯图标段自动回退 `title` 作为读屏标签，横向窄容器下自动压缩防截断。

Source: https://arise130315.github.io/bkdesign/docs/tabs

---

# 徽章 (BkGlassBadge)

> 文字在弧面玻璃透镜底层持续折射流动的胶囊徽章，搭配 `BkStatus` 六色语义状态标签。

```tsx
import { BkGlassBadge } from '@/bkdesign/components/BkGlassBadge'
import { BkStatus } from '@/bkdesign/components/BkStatus'

export default function BkBadgeBasicDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassBadge style={{ background: '#6c5afb', color: '#ffffff' }}>
          BKDESIGN · 液态玻璃引擎 v1.7
        </BkGlassBadge>
        <BkGlassBadge speed={0.55} style={{ background: '#0b7a5c', color: '#ffffff' }}>
          WEBGL2 · 实时边缘色散折射
        </BkGlassBadge>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <BkStatus tone="success" dot>已通过守卫</BkStatus>
        <BkStatus tone="info" dot>同步就绪</BkStatus>
        <BkStatus tone="brand">34 个组件</BkStatus>
        <BkStatus tone="warning" dot>待验收</BkStatus>
        <BkStatus tone="error" dot>校验未通过</BkStatus>
        <BkStatus tone="neutral">草稿</BkStatus>
      </div>
    </div>
  )
}
```

**适用场景**

- 版本发布头条、Hero 顶部新特性公告条（`BkGlassBadge`）。
- 列表中明确汇报「已通过 / 待验收 / 校验失败 / 数量标记」等语义事实（`BkStatus`）。

**不适用场景**

- 可多选或可点击移除的分类筛选药丸，请改用 `.bk-chip--action`（见「筛选药丸与键帽」）。
- 整段多行异常说明与操作入口，请改用块级提醒卡 `BkNotice`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/badge.json
```

## 用法

```tsx
import { BkGlassBadge, BkStatus } from '@/bkdesign'

export function ReleaseHeader() {
  return (
    <div className="flex items-center gap-2">
      <BkGlassBadge style={{ background: '#6c5afb', color: '#fff' }}>
        BKDESIGN · 现已开源
      </BkGlassBadge>
      <BkStatus tone="success" dot>构建正常</BkStatus>
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children` | `string` | — | `BkGlassBadge` 内循环流淌的纯文本内容（同时输出隐藏读屏节点避免重复朗读）。 |
| `speed` | `number` | `0.4` | 静止态每秒滚动循环速率；指针悬停时自动平滑加速。 |
| `tint` | `number` | `0.82` | 徽章底色染色浓度（`0`–`1`）。 |
| `tone (BkStatus)` | `'success' \| 'info' \| 'warning' \| 'error' \| 'brand' \| 'neutral'` | — | `BkStatus` 的六档标准语义状态色。 |
| `dot (BkStatus)` | `boolean` | `false` | 是否在状态文字前渲染同色语义圆点。 |

## 无障碍与降级

`BkGlassBadge` 将动画画布设为 `aria-hidden` 并提供单一静态 `.bk-sr-only` 文本供读屏器一次性朗读；系统开启 `prefers-reduced-motion` 时跑马灯自动定格。

Source: https://arise130315.github.io/bkdesign/docs/badge

---

# 滑动确认 (BkGlassSlideToConfirm)

> 将清透液态玻璃滑块拖至轨道尽头才触发执行的防误触确认条，支持页面随拖拽倾侧与色浪衔接。

```tsx
import { useState } from 'react'

import { BkGlassSlideToConfirm } from '@/bkdesign/components/BkGlassSlideToConfirm'

export default function BkSlideConfirmBasicDemo() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex w-full max-w-[340px] flex-col items-center gap-3">
      <BkGlassSlideToConfirm
        label="滑动部署生产环境"
        pendingLabel="正在构建产物…"
        successLabel="已部署至线上"
        resetAfter={2000}
        onConfirm={async () => {
          await new Promise((resolve) => setTimeout(resolve, 650))
          setCount((n) => n + 1)
        }}
        className="w-full"
      />
      <p className="font-mono text-caption text-muted-foreground">
        {count > 0 ? `已完成 ${count} 次滑动确认` : '向右拖动玻璃滑块到底，或聚焦后按 Enter'}
      </p>
    </div>
  )
}
```

**适用场景**

- 生产环境部署、正式发版、不可逆删除或首屏沉浸式进入仪式（如本站首页「滑动开始探索」）。

**不适用场景**

- 高频日常保存或表单提交——频繁拖拽会增加操作负担，请用 `BkGlassButton` 或 `BkGlassActionButton`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/slide-to-confirm.json
```

## 用法

```tsx
import { BkGlassSlideToConfirm } from '@/bkdesign'

export function DeployTrack() {
  return (
    <BkGlassSlideToConfirm
      label="滑动发布正式版"
      pendingLabel="正在签名公证…"
      successLabel="已发布"
      resetAfter={2000}
      onConfirm={() => fetch('/api/release', { method: 'POST' })}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `onConfirm` | `() => unknown \| Promise<unknown>` | — | 滑块拖过确认阈值（或键盘确认）时执行的回调。 |
| `label` | `ReactNode` | `'滑动确认'` | 轨道中央带微光扫过的引导文案。 |
| `pendingLabel` | `ReactNode` | `'处理中…'` | 异步确认执行期间文案。 |
| `successLabel` | `ReactNode` | `'已确认'` | 确认完成后的文案。 |
| `resetAfter` | `number` | `0` | 完成后自动弹回起点的延迟毫秒数。 |
| `sweep` | `boolean \| SweepOptions` | — | 确认后直接衔接 `sweepPage` 波浪转场。 |

## 无障碍与降级

滑块具备 `role="slider"` 与完整 `aria-valuenow` 进度播报；不方便拖拽的键盘用户可直接聚焦滑块后按 `Enter` 或 `ArrowRight` 完成确认。

Source: https://arise130315.github.io/bkdesign/docs/slide-to-confirm

---

# 卡片 (BkGlassCard)

> 叠加在色彩、插图或流动背景上的径向折射焦点卡片，以及工作区标准文件/模版卡 `BkCardFile`。

```tsx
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
```

**适用场景**

- 悬浮在渐变海报、动态封面、画布网格之上的焦点信息卡（`BkGlassCard`）。
- 工作区项目网格、设计模版画廊中的「132px 预览 + 单行标题 + 双行摘要」卡片（`BkCardFile`）。

**不适用场景**

- 平底纯白/纯黑页面上的大段设置表单——不要为用玻璃而包玻璃，普通结构化容器请用 `.bk-panel`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/card.json
```

## 用法

```tsx
import { BkGlassCard } from '@/bkdesign'

export function FeatureCard() {
  return (
    <BkGlassCard className="max-w-xs p-5">
      <h3 className="font-semibold">液态折射焦点卡</h3>
      <p className="mt-1 text-sm opacity-80">边缘实时折射背景色彩，中心保持清晰对比度。</p>
    </BkGlassCard>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `material` | `'clear' \| 'tinted'` | `'clear'` | 卡片光学材质档位。 |
| `tint` | `number` | `0.85 (浅) / 0.62 (深)` | 卡片核心区的明暗底色染色不透明度。 |
| `blur` | `number` | `3` | 高斯柔化像素半径。 |
| `live` | `boolean` | `false` | 卡片背后存在持续自发动画或视频时设为 `true` 以连续刷新快照。 |
| `preview / title / description (BkCardFile)` | `ReactNode` | — | `BkCardFile` 的三段标准插槽，内置 `active` 与 `pending` 视觉态。 |

## 无障碍与降级

`BkGlassCard` 保持纯净语义容器且静止时零 GPU 消耗；`BkCardFile` 采用原生 `<button>` 承载整卡点击，键盘焦点与悬停态严格对齐。

Source: https://arise130315.github.io/bkdesign/docs/card

---

# 滑块 (BkSlider)

> 按住瞬间从白色磨砂药丸膨胀为清澈球面折射透镜的连续数值滑块，随拖拽速度自然拉伸回弹。

```tsx
import { useState } from 'react'

import { BkSlider } from '@/bkdesign/components/BkSlider'
import { Icon } from '@/bkdesign/components/Icon'

export default function BkSliderBasicDemo() {
  const [refraction, setRefraction] = useState(68)
  const [blur, setBlur] = useState(36)

  return (
    <div className="flex w-full max-w-[380px] flex-col gap-6">
      <BkSlider
        label="边缘折射强度"
        size="lg"
        value={refraction}
        onChange={setRefraction}
        startIcon={<Icon name="sun" size={16} />}
        endIcon={<Icon name="sparkles" size={16} />}
      />
      <BkSlider
        label="磨砂柔化半径"
        size="sm"
        value={blur}
        onChange={setBlur}
        color="#3291ff"
      />
    </div>
  )
}
```

**适用场景**

- 圆角半径、折射率、音量、缩放比例、不透明度等需要边拖边看即时视觉反馈的连续参数精修。

**不适用场景**

- 只有 2–4 个固定档位的离散选择，请改用 `BkSegmentedControl`。
- 需要精确输入如 `1920` 像素数的表单项，应搭配数字输入框而非仅给滑块。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/slider.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkSlider } from '@/bkdesign'

export function RadiusControl() {
  const [radius, setRadius] = useState(24)
  return (
    <BkSlider
      label="超椭圆圆角"
      min={0}
      max={48}
      value={radius}
      onChange={setRadius}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value / defaultValue` | `number` | `50` | 受控或非受控当前数值。 |
| `onChange` | `(value: number) => void` | — | 拖拽或键盘方向键改变数值时实时回调。 |
| `min / max / step` | `number` | `0 / 100 / 1` | 数值区间下限、上限与步进精度。 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 轨道粗细与透镜比例（轨道高 8 / 12 / 18 / 26px）。 |
| `label / showValue` | `string / boolean` | `undefined / true` | 顶部字段标题与右侧等宽实时数值读数。 |
| `startIcon / endIcon` | `ReactNode` | — | 轨道两端辅助语义图标（如最小/最大亮度）。 |
| `color` | `string` | — | 自定义已填充轨道十六进制色（默认跟随 `--bk-color-public-normal`）。 |

## 无障碍与降级

内部同步隐藏原生 `<input type="range">` 表单控件，完整支持方向键、`Home`/`End`、`PageUp`/`PageDown` 微调；无 WebGL2 时直接显示原生样式化滑块。

Source: https://arise130315.github.io/bkdesign/docs/slider

---

# 开关 (BkSwitch)

> 拨动或按住横滑时滑块膨胀 1.55× 化作清澈折射透镜跨越轨道的双态即时开关。

```tsx
import { useState } from 'react'

import { BkSwitch } from '@/bkdesign/components/BkSwitch'

export default function BkSwitchBasicDemo() {
  const [glassOn, setGlassOn] = useState(true)
  const [syncOn, setSyncOn] = useState(true)
  const [fullAccess, setFullAccess] = useState(false)

  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer items-center justify-between gap-8 text-body-sm text-foreground">
        <span>WebGL2 液态玻璃折射</span>
        <BkSwitch
          size="lg"
          aria-label="WebGL2 液态玻璃折射"
          checked={glassOn}
          onChange={setGlassOn}
        />
      </label>
      <label className="flex cursor-pointer items-center justify-between gap-8 text-body-sm text-foreground">
        <span>推送时同步更新组件站</span>
        <BkSwitch
          size="md"
          aria-label="推送时同步更新组件站"
          checked={syncOn}
          onChange={setSyncOn}
        />
      </label>
      <label className="flex cursor-pointer items-center justify-between gap-8 text-body-sm text-foreground">
        <span>允许连接器完全访问</span>
        <BkSwitch
          size="sm"
          tone="danger"
          aria-label="允许连接器完全访问"
          checked={fullAccess}
          onChange={setFullAccess}
        />
      </label>
    </div>
  )
}
```

**适用场景**

- 拨动后立即生效、无需再点「保存」的系统开关（如开启液态玻璃、自动同步、深色跟随）。
- 高风险权限开关（如「允许完全访问」）可传 `tone="danger"` 以警示红着色。

**不适用场景**

- 需要在表单提交时才一并生效的多选协议勾选，请改用 `BkCheckbox`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/switch.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkSwitch } from '@/bkdesign'

export function SyncToggle() {
  const [enabled, setEnabled] = useState(true)
  return (
    <BkSwitch
      size="md"
      aria-label="推送时自动同步组件站"
      checked={enabled}
      onChange={setEnabled}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | — | 当前开关状态（受控必填）。 |
| `onChange` | `(next: boolean) => void` | — | 点击或轻拂切换状态时触发。 |
| `aria-label` | `string` | — | 类型层强制必填的无障碍名称（开关本身无内嵌文字）。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | 三档尺寸：`sm` 20px（紧凑行内）、`md` 28px、`lg` 36px。 |
| `tone` | `'brand' \| 'danger'` | `'brand'` | 开启态语义色：`brand` 走主题强调色，`danger` 走警示红。 |
| `color` | `string` | — | 可选自定义开启态十六进制色（如疾速模式橙 `#ff9500`）。 |

## 无障碍与降级

采用原生 `<button role="switch" aria-checked={checked}>`，类型系统强制要求 `aria-label`，支持空格与回车切换，关闭玻璃时回退为高对比度实心开关。

Source: https://arise130315.github.io/bkdesign/docs/switch

---

# 复选框 (BkCheckbox)

> 覆有一层 1.2× 外探清澈玻璃透镜盖的复选框，按下微膨并在透镜下方动态绘出勾选笔画。

```tsx
import { useState } from 'react'

import { BkCheckbox } from '@/bkdesign/components/BkCheckbox'

export default function BkCheckboxBasicDemo() {
  const [items, setItems] = useState({
    tokens: true,
    a11y: true,
    circle: false,
  })

  return (
    <div className="flex flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-3 text-body-sm text-foreground select-none">
        <BkCheckbox
          size="lg"
          checked={items.tokens}
          onChange={(e) => setItems((s) => ({ ...s, tokens: e.target.checked }))}
          aria-label="校验语义颜色令牌"
        />
        <span>校验 `--bk-color-*` 语义颜色令牌</span>
      </label>
      <label className="flex cursor-pointer items-center gap-3 text-body-sm text-foreground select-none">
        <BkCheckbox
          size="md"
          checked={items.a11y}
          onChange={(e) => setItems((s) => ({ ...s, a11y: e.target.checked }))}
          aria-label="启用减弱动态降级"
        />
        <span>启用 `prefers-reduced-motion` 无障碍降级</span>
      </label>
      <label className="flex cursor-pointer items-center gap-3 text-body-sm text-foreground select-none">
        <BkCheckbox
          size="md"
          shape="circle"
          color="#3291ff"
          checked={items.circle}
          onChange={(e) => setItems((s) => ({ ...s, circle: e.target.checked }))}
          aria-label="圆形清单勾选"
        />
        <span>圆形待办勾选 (`shape=&quot;circle&quot;`)</span>
      </label>
    </div>
  )
}
```

**适用场景**

- 表单多选清单、批量条目勾选、导出项配置与圆形待办事项（`shape="circle"`）。

**不适用场景**

- 拨动即刻改变全局系统状态的独立开关，请改用 `BkSwitch`。
- 聊天流内带整行说明文字的单选/多选题卡，请改用 `.bk-choice`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/checkbox.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkCheckbox } from '@/bkdesign'

export function TaskCheck() {
  const [done, setDone] = useState(true)
  return (
    <label className="inline-flex items-center gap-2.5">
      <BkCheckbox
        size="md"
        checked={done}
        onChange={(e) => setDone(e.target.checked)}
      />
      <span>运行推送前守卫检查</span>
    </label>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `checked / defaultChecked` | `boolean` | — | 受控或非受控勾选状态，完整透传原生 `<input type="checkbox">` 属性。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | 方盒尺寸档位：`sm` 16px、`md` 22px、`lg` 28px。 |
| `shape` | `'square' \| 'circle'` | `'square'` | 超椭圆圆角方框（默认）或正圆勾选框。 |
| `color` | `string` | — | 自定义选中填充色十六进制值。 |

## 无障碍与降级

原生 `<input type="checkbox">` 透明覆盖在视觉画布上方，因此 `<label>` 关联、表单 `FormData` 提交、空格勾选与屏幕阅读器播报均为 100% 浏览器原生行为。

Source: https://arise130315.github.io/bkdesign/docs/checkbox

---

# 选择 (BkGlassSelect)

> 展开时下拉面板从触发按钮拉出液态玻璃颈部、断开后弹性落位并等宽对齐的选择器。

```tsx
import { useState } from 'react'

import { BkGlassSelect } from '@/bkdesign/components/BkGlassSelect'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSelectBasicDemo() {
  const [tier, setTier] = useState('ios26')

  return (
    <GridBackdrop>
      <BkGlassSelect
        aria-label="选择光学材质档位"
        value={tier}
        onChange={setTier}
        options={[
          { value: 'ios26', label: 'iOS 26 精修清透透镜' },
          { value: 'pane', label: 'Pane 10.25px 浮层磨砂' },
          { value: 'card', label: 'Card 6.5% 径向边缘折射' },
          { value: 'fallback', label: 'CSS 材质降级档 (零 GPU)' },
        ]}
      />
    </GridBackdrop>
  )
}
```

**适用场景**

- 从 5 个以上互斥枚举值中选出当前项（如模型切换、材质预设、同步分支）。

**不适用场景**

- 仅有 2–4 个高频切换项且空间充裕时，`BkSegmentedControl` 一眼可见、少点一次。
- 触发动作命令而非选择表单值时，请改用 `BkGlassDropdownMenu`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/select.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassSelect } from '@/bkdesign'

export function ModelSelect() {
  const [model, setModel] = useState('pro')
  return (
    <BkGlassSelect
      aria-label="选择推理模型"
      value={model}
      onChange={setModel}
      options={[
        { value: 'pro', label: 'Blink Pro · 深度推理' },
        { value: 'flash', label: 'Blink Flash · 极速响应' },
      ]}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value / defaultValue` | `string` | — | 受控或非受控当前选中值。 |
| `options` | `BkGlassSelectOption[]` | — | 选项列表：`{ value, label, disabled? }`。 |
| `onChange` | `(value: string) => void` | — | 选定新选项时回调并自动收起浮层。 |
| `placeholder` | `string` | `'请选择'` | 未匹配任何值时的占位文本。 |
| `tempo` | `'default' \| 'quick'` | `'default'` | 动效节奏；标题栏右侧打开「疾速」开关可体验 250ms 快速开合。 |

## 无障碍与降级

支持 `ArrowDown` / `ArrowUp` 高亮巡航、`Enter` / `Space` 选定、`Escape` 收起并将焦点归还触发按钮；浮层通过 Portal 渲染至顶层，不受父级 `overflow: hidden` 裁切。

Source: https://arise130315.github.io/bkdesign/docs/select

---

# 按钮组 (BkGlassButtonGroup)

> 将一组相关操作收纳进同一块液态玻璃胶囊，支持嵌套分簇、图标悬停展字与整组菜单锚定。

```tsx
import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
  BkGlassButtonGroupSeparator,
} from '@/bkdesign/components/BkGlassButtonGroup'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkButtonGroupBasicDemo() {
  return (
    <GridBackdrop>
      <BkGlassButtonGroup aria-label="画布工具组">
        <BkGlassButtonGroup>
          <BkIconBtn icon="arrow-left" aria-label="返回" tooltip="返回上一级" />
        </BkGlassButtonGroup>
        <BkGlassButtonGroup>
          <BkGlassButtonGroupItem icon={<Icon name="copy-16" size={16} />} reveal="复制">
            复制
          </BkGlassButtonGroupItem>
          <BkGlassButtonGroupSeparator />
          <BkGlassButtonGroupItem icon={<Icon name="share" size={16} />} reveal="分享">
            分享
          </BkGlassButtonGroupItem>
          <BkGlassButtonGroupSeparator />
          <BkGlassButtonGroupItem icon={<Icon name="export-html" size={16} />} reveal="导出">
            导出
          </BkGlassButtonGroupItem>
        </BkGlassButtonGroup>
      </BkGlassButtonGroup>
    </GridBackdrop>
  )
}
```

**适用场景**

- 画布顶栏或浮层工具条中紧密关联的操作簇（如「返回」+「复制 | 分享 | 导出」）。
- 与 `BkGlassDropdownMenu` 组合，让下拉菜单直接从整组按钮胶囊下方液态融合长出。

**不适用场景**

- 表示当前激活视图的互斥切换器，请改用带滑行透镜的 `BkSegmentedControl`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/button-group.json
```

## 用法

```tsx
import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
  BkGlassButtonGroupSeparator,
  BkIconBtn,
} from '@/bkdesign'

export function CanvasToolbar() {
  return (
    <BkGlassButtonGroup aria-label="文档操作">
      <BkIconBtn icon="copy-16" aria-label="复制" />
      <BkGlassButtonGroupSeparator />
      <BkGlassButtonGroupItem reveal="分享链接">分享</BkGlassButtonGroupItem>
    </BkGlassButtonGroup>
  )
}
```

> **零嵌套玻璃自动协同：** 将 `BkIconBtn` 放入 `BkGlassButtonGroup` 内部时，`BkIconBtn` 会通过 `useInGlassButtonGroup()` 自动关闭自身独立玻璃层，确保整组只由外层绘制单一通透胶囊。

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 水平横排或垂直叠放工具条。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 整组统一高度档位。 |
| `material` | `'clear' \| 'tinted'` | `'clear'` | 共享胶囊的玻璃材质。 |
| `reveal (Item)` | `string` | — | 在 `BkGlassButtonGroupItem` 上传入后，默认只显图标，悬停或键盘 `:focus-visible` 时平滑展开文字。 |
| `tempo` | `'default' \| 'quick'` | `'default'` | 作为下拉弹层锚点时的开合节奏。 |

## 无障碍与降级

根节点具备 `role="toolbar"` 与 `aria-orientation`；使用 `reveal` 隐藏常态文字时自动将 `reveal` 字符串设为按钮 `aria-label`，读屏器始终可读。

Source: https://arise130315.github.io/bkdesign/docs/button-group

---

# 下拉菜单 (BkGlassDropdownMenu)

> 从触发按钮或整组 `BkGlassButtonGroup` 液态拉伸展开的命令菜单，支持分组标题、勾选态、快捷键与危险项。

```tsx
import { useState } from 'react'

import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
  BkGlassButtonGroupSeparator,
} from '@/bkdesign/components/BkGlassButtonGroup'
import { BkGlassDropdownMenu } from '@/bkdesign/components/BkGlassMenu'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkDropdownMenuBasicDemo() {
  const [grid, setGrid] = useState(true)
  const [rulers, setRulers] = useState(false)

  const items = [
    { id: 'sec-view', sectionLabel: '画布辅助' },
    { id: 'grid', label: '显示对齐网格', shortcut: '⌘G', checked: grid, onSelect: () => setGrid((v) => !v) },
    { id: 'rulers', label: '显示像素标尺', shortcut: '⇧R', checked: rulers, onSelect: () => setRulers((v) => !v) },
    { id: 'sep-1', separator: true },
    { id: 'copy', label: '复制设计令牌', icon: <Icon name="copy-16" size={15} />, shortcut: '⌘C' },
    { id: 'reset', label: '重置当前视口', icon: <Icon name="trash-16" size={15} />, danger: true },
  ]

  return (
    <GridBackdrop>
      <BkGlassDropdownMenu trigger="视图选项" items={items} />
      <BkGlassDropdownMenu
        items={items}
        align="end"
        renderTrigger={({ open, toggle }) => (
          <BkGlassButtonGroup aria-label="组合菜单操作">
            <BkGlassButtonGroupItem>发布预览</BkGlassButtonGroupItem>
            <BkGlassButtonGroupSeparator />
            <BkGlassButtonGroupItem
              aria-label="更多发布选项"
              aria-expanded={open}
              onClick={toggle}
              icon={<Icon name="chevron-down" size={14} />}
            />
          </BkGlassButtonGroup>
        )}
      />
    </GridBackdrop>
  )
}
```

**适用场景**

- 收纳次级动作、视图开关（`checked`）、带快捷键提示的操作列表或分裂动作组菜单。

**不适用场景**

- 表单字段取值选择请用 `BkGlassSelect`；内嵌输入框或说明段落的自由面板请用 `BkGlassPopover`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/dropdown-menu.json
```

## 用法

```tsx
import { BkGlassDropdownMenu } from '@/bkdesign'

export function MoreActions() {
  return (
    <BkGlassDropdownMenu
      trigger="更多操作"
      items={[
        { id: 'copy', label: '复制组件源码', shortcut: '⌘C' },
        { id: 'sep', separator: true },
        { id: 'del', label: '移除快照', danger: true },
      ]}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `trigger` | `ReactNode` | — | 默认液态玻璃触发按钮文案或图标。 |
| `renderTrigger` | `(ctx: { open: boolean; toggle: () => void }) => ReactNode` | — | 自定义触发器（如包裹 `BkGlassButtonGroup` 使菜单从整组玻璃长出）。 |
| `items` | `BkGlassMenuItemDef[]` | — | 菜单项数组：支持 `label`、`icon`、`shortcut`、`checked`、`danger`、`separator` 与 `sectionLabel`。 |
| `align / side` | `'start' \| 'end' / 'bottom' \| 'top'` | `'start' / 'bottom'` | 水平对齐边与首选展开方向（视口空间不足时自动翻转）。 |
| `tempo` | `'default' \| 'quick'` | `'default'` | 开合弹簧时序档位。 |

## 无障碍与降级

具备 `aria-haspopup="menu"`、`aria-expanded`、`role="menu"` 与 `menuitem` / `menuitemcheckbox` 语义；按 `Escape` 或点击外部立即收起并将焦点归还触发钮。

Source: https://arise130315.github.io/bkdesign/docs/dropdown-menu

---

# 弹出框 (BkGlassPopover)

> 触发按钮自身原地变形舒展为磨砂玻璃卡片的气泡浮层，收起时按钮标题逐字浮现归位。

```tsx
import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassPopover } from '@/bkdesign/components/BkGlassPopover'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkPopoverBasicDemo() {
  return (
    <GridBackdrop>
      <BkGlassPopover trigger="光学参数说明">
        {(close) => (
          <div className="flex w-[248px] flex-col gap-3 p-3.5 text-left">
            <div className="flex flex-col gap-1">
              <p className="text-[13px] font-semibold text-foreground">Unfold 原位展开</p>
              <p className="text-[12px] leading-relaxed text-muted-foreground">
                触发按钮自身变形舒展为磨砂玻璃面板；收起时文字经 `spellLabel` 逐字归位。
              </p>
            </div>
            <div className="flex justify-end">
              <BkGlassButton size="sm" material="tinted" tone="brand" onClick={close}>
                知道了
              </BkGlassButton>
            </div>
          </div>
        )}
      </BkGlassPopover>
    </GridBackdrop>
  )
}
```

**适用场景**

- 轻量参数微调面板、光学/令牌解释卡片、行内快捷分享框或两步轻量确认。

**不适用场景**

- 纯命令列表请用 `BkGlassDropdownMenu` 或 `BkGlassMenu`；必须阻断页面背景的强确认请用 `BkGlassDialog`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/popover.json
```

## 用法

```tsx
import { BkGlassPopover } from '@/bkdesign'

export function InfoPopover() {
  return (
    <BkGlassPopover trigger="查看折射参数">
      {(close) => (
        <div className="w-60 p-3 text-sm">
          <p>边缘折射率 1.52，磨砂半径 10.25px。</p>
          <button onClick={close} className="mt-2 underline">关闭</button>
        </div>
      )}
    </BkGlassPopover>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `trigger` | `ReactNode` | — | 触发按钮内容；变形收起时自动应用 `spellLabel` 逐字归位动效。 |
| `children` | `ReactNode \| ((close: () => void) => ReactNode)` | — | 气泡面板内容，可接收 `close` 回调主动收起。 |
| `open / onOpenChange` | `boolean / (open: boolean) => void` | — | 可选受控展开态。 |
| `side / align` | `'bottom' \| 'top' / 'start' \| 'end'` | `'bottom' / 'start'` | 展开方位与边缘对齐。 |
| `tempo` | `'default' \| 'quick'` | `'default'` | 展开与折叠速度档位。 |

## 无障碍与降级

触发器绑定 `aria-haspopup="dialog"` 与 `aria-expanded`，支持 `Escape` 键一键收起并恢复触发按钮焦点。

Source: https://arise130315.github.io/bkdesign/docs/popover

---

# 菜单 (BkGlassMenu)

> 玻璃体沿指定方向原地流向生长的上下文动作菜单，同时涵盖工作区 `.bk-menu` 双行图文富菜单规范。

```tsx
import { BkGlassMenu } from '@/bkdesign/components/BkGlassMenu'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkMenuBasicDemo() {
  return (
    <GridBackdrop>
      <BkGlassMenu
        opening="grow"
        trigger="新建产物"
        items={[
          { id: 'sec', sectionLabel: 'Blink 工作区' },
          { id: 'web', label: '可交互网页原型', icon: <Icon name="flow-canvas" size={15} />, shortcut: '⌘N' },
          { id: 'deck', label: '演示幻灯片', icon: <Icon name="present" size={15} />, shortcut: '⌘⇧P' },
          { id: 'skill', label: '导入开源技能包', icon: <Icon name="skill-library" size={15} /> },
          { id: 'sep', separator: true },
          { id: 'archive', label: '归档旧版本', icon: <Icon name="history" size={15} />, danger: true },
        ]}
      />
    </GridBackdrop>
  )
}
```

**适用场景**

- 新建入口（`+` 号菜单）、切换工作区上下文、支持 `over="center" | "edge"` 覆于按钮之上的原位菜单。

**不适用场景**

- 单选枚举表单控件请用 `BkGlassSelect`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/menu.json
```

## 用法

```tsx
import { BkGlassMenu } from '@/bkdesign'

export function CreateMenu() {
  return (
    <BkGlassMenu
      opening="grow"
      trigger="新建"
      items={[
        { id: 'proto', label: '网页原型', shortcut: '⌘N' },
        { id: 'slide', label: '汇报幻灯片', shortcut: '⌘⇧P' },
      ]}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `opening` | `'grow' \| 'stretch' \| 'morph'` | `'grow'` | 三种液态开合动力学：流向生长（`grow`）、颈部拉伸（`stretch`）或自身变形（`morph`）。 |
| `over` | `'center' \| 'edge'` | — | 使展开后的菜单直接覆于触发按钮正中或对齐边缘。 |
| `from` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | 玻璃生长起始方向。 |
| `items` | `BkGlassMenuItemDef[]` | — | 菜单项、分隔线与分组标题定义。 |

## 无障碍与降级

与 `BkGlassDropdownMenu` 共用完整无障碍键盘与焦点管理内核，`prefers-reduced-motion` 下自动切换为瞬时淡入淡出。

Source: https://arise130315.github.io/bkdesign/docs/menu

---

# 搜索 (BkGlassSearch)

> 聚焦或键入时从末端链式萌发出独立水滴操作钮（BUD）并向下展开磨砂结果面板的液态玻璃搜索框。

```tsx
import { useState } from 'react'

import { BkGlassSearch } from '@/bkdesign/components/BkGlassSearch'
import { Icon } from '@/bkdesign/components/Icon'

const ITEMS = [
  { id: 'button', label: 'BkGlassButton · 液态玻璃按钮', meta: 'Press' },
  { id: 'tabs', label: 'BkSegmentedControl · 分段透镜', meta: 'Travel' },
  { id: 'slider', label: 'BkSlider · 球面折射滑块', meta: 'Slide' },
  { id: 'split', label: 'BkGlassSplitAction · 水滴分裂动作', meta: 'Split' },
  { id: 'tokens', label: '--bk-color-* · 语义颜色令牌体系', meta: 'Tokens' },
]

export default function BkSearchBasicDemo() {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<string | null>(null)

  const filtered = ITEMS.filter((i) =>
    !query.trim() ? true : i.label.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="flex w-full max-w-[380px] flex-col items-center gap-3">
      <BkGlassSearch
        value={query}
        onValueChange={setQuery}
        placeholder="搜索 BKDesign 组件或令牌…"
        items={filtered}
        onSelect={(item) => {
          setPicked(item.label)
          setQuery(item.label.split(' · ')[0] ?? item.label)
        }}
        actions={[
          {
            id: 'filter',
            label: '按物理动词筛选',
            icon: <Icon name="sliders" size={15} />,
            onClick: () => setQuery('BkGlass'),
          },
        ]}
        className="w-full"
      />
      {picked ? (
        <p className="font-mono text-caption text-muted-foreground">已定位：{picked}</p>
      ) : null}
    </div>
  )
}
```

**适用场景**

- 命令面板、组件/技能检索、带实时候选建议与附加筛选水滴钮的全局搜索入口。

**不适用场景**

- 无需下拉建议面板的普通表单文本录入，请改用 `BkGlassInput` 或 `BkTextField`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/search.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassSearch } from '@/bkdesign'

export function ComponentFinder() {
  const [q, setQ] = useState('')
  return (
    <BkGlassSearch
      value={q}
      onValueChange={setQ}
      placeholder="搜索组件…"
      items={[
        { id: 'button', label: 'BkGlassButton', meta: 'Press' },
        { id: 'slider', label: 'BkSlider', meta: 'Slide' },
      ]}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value / defaultValue` | `string` | — | 受控或非受控搜索词。 |
| `onValueChange` | `(value: string) => void` | — | 输入或点击清除水滴时触发。 |
| `items` | `BkGlassSearchItem[]` | `[]` | 候选结果列表 `{ id, label, meta? }`。 |
| `onSelect` | `(item: BkGlassSearchItem) => void` | — | 回车或点击某条结果时回调。 |
| `actions` | `BkGlassSearchAction[]` | `[]` | 搜索激活时从末端萌发出的附加玻璃水滴操作钮。 |

## 无障碍与降级

输入框关联 `role="combobox"` 与结果列表 `aria-activedescendant`，完整支持上下方向键巡航、`Enter` 选定与 `Escape` 收起。

Source: https://arise130315.github.io/bkdesign/docs/search

---

# 输入框 (BkGlassInput)

> 有内容时末端裂出独立清除水滴、校验失败时触发 Lué 曲线轻抖与胶囊错误条的磨砂输入框，搭配工作区 `BkTextField`。

```tsx
import { useState } from 'react'

import { BkGlassInput } from '@/bkdesign/components/BkGlassInput'
import { BkTextField } from '@/bkdesign/components/BkTextField'
import { Icon } from '@/bkdesign/components/Icon'

export default function BkInputBasicDemo() {
  const [handle, setHandle] = useState('bkdesign-ui')
  const invalid = handle.trim().length > 0 && !/^[a-z0-9-]+$/.test(handle)

  return (
    <div className="flex w-full max-w-[360px] flex-col gap-5">
      <BkGlassInput
        value={handle}
        onValueChange={setHandle}
        placeholder="输入开源仓库标识 (小写字母与连字符)"
        start={<Icon name="github" size={16} />}
        invalid={invalid}
        errorMessage={invalid ? '仅支持小写字母、数字与连字符 (-)' : undefined}
      />
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-micro text-muted-foreground">工作区标准单行输入 · BkTextField</span>
        <BkTextField size="md" defaultValue="Blink Design System v1.7" aria-label="组件库标题" />
      </div>
    </div>
  )
}
```

**适用场景**

- 登录、命名、链接粘贴、带即时格式校验反馈的独立焦点输入（`BkGlassInput`）。
- 高密度设置页、弹窗表单与对话顶栏行内重命名（使用 `BkTextField` 的 `md` / `lg` / `display` 三档）。

**不适用场景**

- 支持 `@` 原子引用标签与粘贴图片的多行富文本指令框，请用 `BkPromptEditor`。
- 固定位数的数字验证码，请用 `BkCodeInput`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/input.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassInput } from '@/bkdesign'

export function SlugInput() {
  const [val, setVal] = useState('bkdesign')
  const invalid = val.includes(' ')
  return (
    <BkGlassInput
      value={val}
      onValueChange={setVal}
      invalid={invalid}
      errorMessage={invalid ? '标识不能包含空格' : undefined}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 输入框高度：`sm` 32px、`md` 40px、`lg` 48px。 |
| `clearable` | `boolean` | `true` | 非空时是否从右侧分离出清除水滴按钮。 |
| `invalid` | `boolean` | `false` | 校验未通过时触发水平弹性轻抖并标记 `aria-invalid="true"`。 |
| `errorMessage` | `ReactNode` | — | 输入框下方浮现的磨砂胶囊错误提示（`BkGlassInputError`）。 |
| `start / end` | `ReactNode` | — | 框内前缀图标或后缀装饰节点。 |
| `size (BkTextField)` | `'md' \| 'lg' \| 'display'` | `'md'` | 工作区标准单行框尺码，`display` 用于 20px 字号行内标题编辑。 |

## 无障碍与降级

错误消息自动通过 `aria-describedby` 与 `role="alert"` 绑定到输入框；开启系统减弱动态时自动跳过水平抖动，仅保留清晰的语义错误提示。

Source: https://arise130315.github.io/bkdesign/docs/input

---

# 对话框 (BkGlassDialog)

> 背景柔化压暗、采用 10.25px 浮层磨砂与径向折射边缘浮升而起的模态对话框与强制表态警示框。

```tsx
import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassDialog } from '@/bkdesign/components/BkGlassDialog'

export default function BkDialogBasicDemo() {
  const [open, setOpen] = useState(false)
  const [alertOpen, setAlertOpen] = useState(false)

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <BkGlassButton material="clear" onClick={() => setOpen(true)}>
        打开标准弹窗
      </BkGlassButton>
      <BkGlassButton material="tinted" tone="danger" onClick={() => setAlertOpen(true)}>
        打开警示确认
      </BkGlassButton>

      <BkGlassDialog
        open={open}
        onOpenChange={setOpen}
        title="同步 BKDesign 组件快照"
        description="将从 Blink 主仓增量比对 35 个通用组件与 42 份样式令牌，并自动追加本次版本更新日志。"
        actions={[
          { label: '稍后', variant: 'quiet', onClick: () => setOpen(false) },
          { label: '立即同步', variant: 'solid', onClick: () => setOpen(false) },
        ]}
      />

      <BkGlassDialog
        alert
        open={alertOpen}
        onOpenChange={setAlertOpen}
        title="回退至上一可用版本？"
        description="回退不会删除历史记录，您可以随时从版本时间线重新恢复。"
        actions={[
          { label: '取消', variant: 'quiet', onClick: () => setAlertOpen(false) },
          { label: '确认回退', variant: 'destructive', onClick: () => setAlertOpen(false) },
        ]}
      />
    </div>
  )
}
```

**适用场景**

- 需要用户暂停当前上下文做出明确决定的确认框、授权审批或关键配置弹窗。
- 破坏性操作传 `alert` 开启窄幅警示模式（点击背景遮罩不误关）。

**不适用场景**

- 无需打断用户心流的操作成功反馈，请改用右上角轻提示 `bkGlassToast`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/dialog.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassButton, BkGlassDialog } from '@/bkdesign'

export function ConfirmReset() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <BkGlassButton onClick={() => setOpen(true)}>重置工作区</BkGlassButton>
      <BkGlassDialog
        alert
        open={open}
        onOpenChange={setOpen}
        title="确认重置当前布局？"
        description="所有未保存的面板拖拽位置将恢复默认。"
        actions={[
          { label: '取消', variant: 'quiet', onClick: () => setOpen(false) },
          { label: '确认重置', variant: 'destructive', onClick: () => setOpen(false) },
        ]}
      />
    </>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open / onOpenChange` | `boolean / (open: boolean) => void` | — | 受控开关状态与关闭回调。 |
| `title / description` | `ReactNode` | — | 弹窗主标题与辅助说明段落，自动关联 `aria-labelledby` 与 `aria-describedby`。 |
| `actions` | `BkGlassDialogAction[]` | — | 底部操作按钮列表，支持 `quiet`、`solid` 与 `destructive` 三种语义样式。 |
| `alert` | `boolean` | `false` | 设为 `true` 时切换为 `role="alertdialog"` 窄版警示框，禁用遮罩点击关闭。 |

## 无障碍与降级

打开时自动将焦点移入首个可交互控件，按 `Escape` 或 macOS 习惯快捷键 `⌘.` 关闭并将焦点精准归还给打开弹窗前的触发元素。

Source: https://arise130315.github.io/bkdesign/docs/dialog

---

# 手风琴 (BkGlassAccordion)

> 点击展开为折射玻璃卡、并实时驱动相邻项通过 `followGlass` 重新测量避让的折叠手风琴。

```tsx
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
```

**适用场景**

- 常见问题解答（FAQ）、高级光学参数分组折叠、多步骤说明详情展开。

**不适用场景**

- 智能体对话流里的单行执行过程折叠条，请使用专用的扫光步骤条 `StepBar`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/accordion.json
```

## 用法

```tsx
import { BkGlassAccordion } from '@/bkdesign'

export function FaqList() {
  return (
    <BkGlassAccordion
      variant="pills"
      defaultValue={['q1']}
      items={[
        { value: 'q1', title: '支持按需复制单组件吗？', content: '每个组件页均提供独立 CLI 安装命令。' },
        { value: 'q2', title: '无 WebGL2 环境如何展示？', content: '自动无缝退回纯 CSS 语义令牌卡片。' },
      ]}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `BkGlassAccordionItem[]` | — | 折叠项数组 `{ value, title, content, disabled? }`。 |
| `variant` | `'pills' \| 'tiles'` | `'tiles'` | `pills` 每项为独立圆角胶囊并在展开时成卡；`tiles` 为紧凑分块在展开处分开。 |
| `multiple` | `boolean` | `false` | 是否允许多个折叠项同时保持展开。 |
| `defaultValue` | `string[]` | `[]` | 初始默认展开的 `value` 标识列表。 |

## 无障碍与降级

每个折叠标题均为原生 `<button aria-expanded>`，完整支持 Tab 巡航与回车/空格开合，收起态隐藏内容不抢夺键盘焦点。

Source: https://arise130315.github.io/bkdesign/docs/accordion

---

# 轻提示 (BkGlassToaster)

> 抵达瞬间带动页面向落点轻倾并荡开色散涟漪的右上角磨砂通知堆，支持点击展开列表、横滑消除与句号自动净化。

```tsx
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
```

**适用场景**

- 复制成功、后台同步完成、连接器参数拦截提醒、带单步「撤销/重试」入口的非阻断反馈。

**不适用场景**

- 不要自行添加「已接收，等待处理」这类无实质信息的排队小字提示（遵循克制过程提示原则）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/toast.json
```

## 用法

```tsx
import { bkGlassToast } from '@/bkdesign'

export function SaveAction() {
  return (
    <button
      onClick={() =>
        bkGlassToast.success('已保存更改', '所有组件令牌已写入工作区')
      }
    >
      保存
    </button>
  )
}
```

> **句末全角句号自动净化：** 兼容组件 `<Toast />` 与 `dropFullStops()` 会自动去掉提示语末尾多余的中文句号并将句中句号转为逗号，保持通知短促干净。

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `bkGlassToast.show` | `(input: BkGlassToastInput \| string) => string` | — | 命令式推送通知并返回唯一 `id`，支持 `title`、`description`、`tone`、`action` 与 `durationMs`。 |
| `bkGlassToast.promise` | `(task: Promise<T>, messages) => Promise<T>` | — | 自动跟踪 Promise 从 `loading` 无缝原位更新到 `success` 或 `error`。 |
| `position (BkGlassToaster)` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` | 全局挂载宿主在视口四角的位置。 |
| `gather (BkGlassToaster)` | `boolean` | `true` | 新通知抵达时是否触发 `gatherPage` 页面轻倾与色散波纹。 |

## 无障碍与降级

错误通知采用 `role="alert"` 立即播报，常规通知采用 `role="status"` 礼貌播报；鼠标悬停或键盘焦点进入通知堆时自动暂停倒计时消失。

Source: https://arise130315.github.io/bkdesign/docs/toast

---

# 日期滚轮 (BkGlassDateReel)

> 年、月、日三列独立惯性拖拽与滚轮步进的日期选择器，中央横贯清透放大液态玻璃选定条。

```tsx
import { useState } from 'react'

import { BkGlassDateReel, type BkGlassDateValue } from '@/bkdesign/components/BkGlassDateReel'

export default function BkDateReelBasicDemo() {
  const [date, setDate] = useState<BkGlassDateValue>({ year: 2026, month: 12, day: 11 })

  return (
    <div className="flex flex-col items-center gap-4">
      <BkGlassDateReel value={date} onChange={setDate} minYear={2020} maxYear={2032} />
      <p className="font-mono text-caption text-muted-foreground tabular-nums">
        当前选定：{date.year}-{String(date.month).padStart(2, '0')}-{String(date.day).padStart(2, '0')}
      </p>
    </div>
  )
}
```

**适用场景**

- 定时自动化任务日期设定、里程碑复盘回溯、移动端与桌面端一致的紧凑滚轮选日。

**不适用场景**

- 跨度几十年的出生年月日快速录入，提供可直接敲数字的 `BkGlassInput` 往往更快。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/date-reel.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassDateReel } from '@/bkdesign'

export function ScheduleDate() {
  const [date, setDate] = useState({ year: 2026, month: 12, day: 11 })
  return <BkGlassDateReel value={date} onChange={setDate} />
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value / defaultValue` | `{ year: number; month: number; day: number }` | — | 受控或非受控年月日对象（`month` 为 `1`–`12`）。 |
| `onChange` | `(value: BkGlassDateValue) => void` | — | 任一滚轮吸附新刻度后触发。 |
| `minYear / maxYear` | `number` | `1970 / 2036` | 年份滚轮起止范围。 |

## 无障碍与降级

年、月、日三列均具备独立 `role="spinbutton"`、`aria-valuenow` 与中文读屏值，支持键盘上下方向键逐行步进与鼠标滚轮调节。

Source: https://arise130315.github.io/bkdesign/docs/date-reel

---

# 色浪转场 (sweepPage)

> 以一道折射弯曲并柔化旧画面的绚丽色浪横扫整屏完成重大转场，同源提供 `gatherPage` 局部汇聚涟漪。

```tsx
import { useRef, useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { gatherPage, sweepFrom, sweepPage } from '@/bkdesign/lib/liquid-glass'

const PALETTES = [
  {
    name: '星云紫蓝',
    colors: ['#5b3dff', '#6c5afb', '#3291ff', '#7ce7ff'] as const,
  },
  {
    name: '极光青翠',
    colors: ['#047857', '#10b981', '#2dd4bf', '#99f6e4'] as const,
  },
]

export default function BkSweepBasicDemo() {
  const [idx, setIdx] = useState(0)
  const btnRef = useRef<HTMLButtonElement>(null)
  const current = PALETTES[idx % PALETTES.length]!

  const triggerSweep = () => {
    const el = btnRef.current
    const next = (idx + 1) % PALETTES.length
    if (!el) {
      setIdx(next)
      return
    }
    const work = new Promise((resolve) => setTimeout(resolve, 360))
    const played = sweepPage({
      ...sweepFrom(el),
      colors: PALETTES[next]!.colors,
      work,
      change: () => setIdx(next),
    })
    if (!played) setIdx(next)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassButton ref={btnRef} material="tinted" tone="brand" onClick={triggerSweep}>
          掀起色浪转场 · {current.name}
        </BkGlassButton>
        <BkGlassButton
          material="clear"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            gatherPage({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
          }}
        >
          触发汇聚涟漪 (gatherPage)
        </BkGlassButton>
      </div>
      <p className="font-mono text-caption text-muted-foreground">
        当前色板：{current.name}（第 {idx + 1} / {PALETTES.length} 组）
      </p>
    </div>
  )
}
```

**适用场景**

- 整站只有一两处的标志性仪式时刻：首次引导完成进入工作区、首页滑动开启文档站、重大版本切换。

**不适用场景**

- 常规菜单路由切换或普通按钮点击——它是高光时刻，不是每次导航都要播放的习惯动作。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/sweep.json
```

## 用法

```tsx
import { sweepFrom, sweepPage } from '@/bkdesign'

export function enterWorkspace(buttonEl: HTMLElement, navigate: () => void) {
  const work = new Promise((r) => setTimeout(r, 420))
  const started = sweepPage({
    ...sweepFrom(buttonEl),
    colors: ['#5b3dff', '#6c5afb', '#3291ff', '#7ce7ff'],
    work,
    change: navigate,
  })
  if (!started) navigate()
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `work` | `Promise<unknown>` | — | 新视图准备数据或路由加载的异步任务；等待期间页面保持蓄力轻倾。 |
| `change` | `() => void` | — | 波峰遮蔽旧画面时同步执行的视图切换回调（由 View Transitions API 衔接新旧快照）。 |
| `colors` | `readonly [string, string, string, string] \| null` | — | 自定义四阶波浪色板（从尾迹深色到波峰亮色）。 |
| `from` | `'top' \| 'bottom' \| 'left' \| 'right' \| { x: number; y: number }` | — | 波浪发起边缘或由 `sweepFrom(element)` 计算出的触发器屏幕坐标。 |
| `gatherPage({ x, y })` | `(point: { x: number; y: number }) => (() => void) \| undefined` | — | 不翻页的局部汇聚涟漪（轻提示抵达同款光学波纹）。 |

## 无障碍与降级

转场进行中用户只要按下任意按键、点击或滚动滚轮，转场会立即干净结束并把交互透传给新页面；开启 `prefers-reduced-motion` 时 `sweepPage` 直接返回 `false` 跳过动画。

Source: https://arise130315.github.io/bkdesign/docs/sweep

---

# 轮播 (BkGlassCarousel)

> 将多张径向折射 `BkGlassCard` 组合成支持触控滑动吸附、圆点进度跳转与圆形清透玻璃导航钮的焦点轮播。

```tsx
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
```

**适用场景**

- 新功能亮点导览、设计风格母版画廊预览、3–6 张并列焦点卡片的紧凑横向浏览。

**不适用场景**

- 用户需要同时一眼对比全部参数的表格或核心操作入口，平铺网格优于隐藏在后续轮播页中。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/carousel.json
```

## 用法

```tsx
import { BkGlassCarousel } from '@/components/BkGlassCarousel'

export function Highlights() {
  return (
    <BkGlassCarousel
      slides={[
        { id: '1', title: '真实边缘折射', description: '实时采样底层 DOM 像素。' },
        { id: '2', title: '81 色语义令牌', description: '明暗主题零硬编码自动切换。' },
      ]}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `slides` | `BkGlassCarouselSlide[]` | — | 轮播页数据：`{ id, eyebrow?, title, description?, accent? }`。 |
| `defaultIndex` | `number` | `0` | 初始停靠的幻灯片索引。 |
| `onIndexChange` | `(index: number) => void` | — | 切换至新幻灯片时触发。 |

## 无障碍与降级

外层声明 `role="region"` 与 `aria-roledescription="carousel"`，上下张圆形图标按钮与底部圆点均具备明确无障碍名称与 `aria-current` 状态。

Source: https://arise130315.github.io/bkdesign/docs/carousel

---

# 图标按钮 (BkIconBtn)

> Blink 全站统一的纯图标按钮与 200+ 内置矢量图标集（`Icon`），独立使用时默认采用圆形清透液态玻璃，入组自动去嵌套。

```tsx
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkIconButtonBasicDemo() {
  return (
    <GridBackdrop>
      <BkIconBtn size="lg" pill icon="plus" aria-label="新建" tooltip="新建产物 (lg 40px)" />
      <BkIconBtn size="md" pill icon="lightning" aria-label="调用技能" tooltip="调用技能 (md 32px)" />
      <BkIconBtn size="sm" pill icon="sliders" aria-label="光学调节" tooltip="光学调节 (sm 28px)" />
      <BkIconBtn size="md" variant="outline" icon="copy-16" aria-label="复制源码" tooltip="实底描边档 (outline)" />
      <BkIconBtn size="xs" variant="ghost" icon="close" aria-label="清除" tooltip="紧凑透明微钮 (xs 24px)" />
    </GridBackdrop>
  )
}
```

**适用场景**

- 顶栏收起侧栏、指令框左侧 `+` 添加附件 / `⚡` 调用技能、浮动工具条（`.bk-dock`）与卡片右上角快捷动作。

**不适用场景**

- 空间足够放下 2–4 个字且图标含义不够直白的主操作，优先使用带文字的 `BkGlassButton`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/icon-button.json
```

## 用法

```tsx
import { BkIconBtn } from '@/bkdesign'

export function ComposerActions() {
  return (
    <div className="flex items-center gap-2">
      <BkIconBtn size="sm" pill icon="plus" aria-label="添加附件" tooltip="添加附件" />
      <BkIconBtn size="sm" pill icon="lightning" aria-label="调用技能" tooltip="调用技能" />
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `icon` | `IconName` | — | 内置 `Icon` 矢量集名称（200+ 线性语义图标，自动跟随 `currentColor`）。 |
| `aria-label` | `string` | — | 必填无障碍读屏名称。 |
| `tooltip` | `string` | — | 悬停与键盘聚焦时由全局 `BkTooltipLayer` 展示的提示文字（省略时回退 `title` 且不产生原生双气泡）。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'sm'` | 同名同高四档边长：`xs` 24px、`sm` 28px、`md` 32px、`lg` 40px。 |
| `variant` | `'hairline' \| 'outline' \| 'ghost'` | `'hairline' (sm+)` | 独立按钮默认 `hairline` 液态玻璃；`xs` 或按钮组内自动走轻量透明 `ghost`。 |
| `pill` | `boolean` | `false` | 将超椭圆方钮切换为正圆胶囊（输入条圆钮规范）。 |

## 无障碍与降级

纯图标按钮必配悬浮提示与 `aria-label` 是 BKDesign 的硬门禁；组件自动把原生 `title` 转为防裁切 `.bk-tooltip` 并保留 `aria-pressed` / `aria-expanded` 状态反馈。

Source: https://arise130315.github.io/bkdesign/docs/icon-button

---

# 分裂操作 (BkGlassSplitAction)

> 单颗入口按钮原地经 WebGL2 元球距离场拉丝分裂为多颗状态按钮、收起时反向回融的容器，以及主动作+下拉合体钮 `BkSplitButton`。

```tsx
import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassSplitAction } from '@/bkdesign/components/BkGlassSplitAction'
import { BkSplitButton } from '@/bkdesign/components/BkSplitButton'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSplitActionBasicDemo() {
  const [selecting, setSelecting] = useState(false)
  const [channel, setChannel] = useState('线上正式版')

  return (
    <GridBackdrop>
      <div className="flex flex-col items-center gap-6">
        <BkGlassSplitAction
          expanded={selecting}
          direction="left"
          aria-label="批量选择操作组"
          anchor={
            <BkGlassButton material="clear" onClick={() => setSelecting((v) => !v)}>
              {selecting ? '取消' : '批量选择'}
            </BkGlassButton>
          }
        >
          <BkGlassButton material="tinted" tone="danger" onClick={() => setSelecting(false)}>
            删除所选 (3)
          </BkGlassButton>
        </BkGlassSplitAction>

        <BkSplitButton
          variant="primary"
          menuLabel="切换发布目标"
          onClick={() => {}}
          renderMenu={(close) => (
            <div className="bk-menu" role="menu">
              {['线上正式版', '客户端测试版', 'GitHub Pages 预览'].map((item) => (
                <button
                  key={item}
                  type="button"
                  role="menuitem"
                  className="bk-menu__item"
                  onClick={() => {
                    setChannel(item)
                    close()
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        >
          发布至 · {channel}
        </BkSplitButton>
      </div>
    </GridBackdrop>
  )
}
```

**适用场景**

- 项目列表右上角「批量选择」原地分裂为「删除所选 + 取消」，或行内二次确认（`BkGlassSplitAction`）。
- 具备一个高频默认主动作、右侧箭头可切换目标环境的双区分裂按钮（`BkSplitButton`）。

**不适用场景**

- 静态常驻的普通并排按钮组，请直接用 `BkGlassButtonGroup`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/split-action.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassButton, BkGlassSplitAction } from '@/bkdesign'

export function BatchSelectBar() {
  const [open, setOpen] = useState(false)
  return (
    <BkGlassSplitAction
      expanded={open}
      anchor={
        <BkGlassButton onClick={() => setOpen((v) => !v)}>
          {open ? '取消' : '选择'}
        </BkGlassButton>
      }
    >
      <BkGlassButton material="tinted" tone="danger">删除</BkGlassButton>
    </BkGlassSplitAction>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `expanded` | `boolean` | — | `false` 为单钮收起态，`true` 为水滴拉丝分裂展开态。 |
| `anchor` | `ReactNode` | — | 始终留在原锚位的按钮（如「选择」原地切换为「取消」）。 |
| `children` | `ReactNode` | — | 展开时从锚钮本体分裂长出的 1–3 颗子操作按钮。 |
| `direction` | `'left' \| 'right'` | `'left'` | 子按钮向锚钮左侧（适合右上角工具栏）或右侧分裂长出。 |
| `menuLabel / renderMenu (BkSplitButton)` | `string / (close) => ReactNode` | — | `BkSplitButton` 右侧下拉箭头的无障碍提示与自适应菜单渲染器。 |

## 无障碍与降级

收起卸载前自动锁定隐藏防止 1 帧残影且不留隐藏可聚焦节点；`BkSplitButton` 主动作禁用时右侧箭头仍可点开切换可用选项，且按 `Esc` 只收菜单不误关外层弹窗。

Source: https://arise130315.github.io/bkdesign/docs/split-action

---

# 验证码输入 (BkCodeInput)

> 逐位自动进格、支持整串粘贴与系统短信自动填充、全角数字自动转半角的一次性数字验证码输入组件。

```tsx
import { useState } from 'react'

import { BkCodeInput } from '@/bkdesign/components/BkCodeInput'

export default function BkCodeInputBasicDemo() {
  const [code, setCode] = useState('2026')
  const [verified, setVerified] = useState(false)

  return (
    <div className="flex flex-col items-center gap-4">
      <BkCodeInput
        ariaLabel="六位邮箱验证码"
        value={code}
        invalid={code.length === 6 && code !== '202612'}
        onChange={(next) => {
          setCode(next)
          if (next.length < 6) setVerified(false)
        }}
        onComplete={(full) => setVerified(full === '202612')}
      />
      <p className="font-mono text-caption text-muted-foreground">
        {code.length < 6
          ? '继续输入最后两位（试填 202612 通过校验，其他 6 位展示错误描边）'
          : verified
            ? '✓ 验证码校验通过'
            : '校验未通过：请输入 202612'}
      </p>
    </div>
  )
}
```

**适用场景**

- 邮箱登录六位验证码、双重身份认证（2FA）、设备配对短码输入。

**不适用场景**

- 普通密码或带字母符号的邀请码，请改用 `BkGlassInput`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/code-input.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkCodeInput } from '@/bkdesign'

export function OtpForm() {
  const [code, setCode] = useState('')
  return (
    <BkCodeInput
      ariaLabel="六位登录验证码"
      value={code}
      onChange={setCode}
      onComplete={(full) => console.log('提交验证码:', full)}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value / onChange` | `string / (value: string) => void` | — | 当前连续数字串与变更回调。 |
| `onComplete` | `(value: string) => void` | — | 用户亲手填满最后一位时触发（外部重置不误触）。 |
| `length` | `number` | `6` | 验证码位数。 |
| `invalid` | `boolean` | `false` | 校验失败时整组方格切换语义错误描边。 |
| `ariaLabel` | `string` | — | 整组验证码输入框的读屏名称。 |

## 无障碍与降级

外层 `role="group"` 搭配每格独立数字 `inputMode="numeric"`、`autocomplete="one-time-code"` 与第 N 位读屏标签，支持退格回删与左右方向键巡航。

Source: https://arise130315.github.io/bkdesign/docs/code-input

---

# 指令编辑器 (BkPromptEditor)

> Blink 首页与对话流共用的富文本指令输入框（`.bk-composer` + `BkPromptEditor`）与 56×56 附件方瓦 `BkAttachmentTile`。

```tsx
import { useMemo, useState } from 'react'

import { BkAttachmentTile } from '@/bkdesign/components/BkAttachmentTile'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { BkPromptEditor, type EditorPart } from '@/bkdesign/components/BkPromptEditor'

const ATOM = '@bkdesign '

function parseParts(value: string): EditorPart[] {
  const idx = value.indexOf(ATOM)
  if (idx < 0) return [{ kind: 'text', text: value }]
  const out: EditorPart[] = []
  if (idx > 0) out.push({ kind: 'text', text: value.slice(0, idx) })
  out.push({
    kind: 'atom',
    token: ATOM,
    className: 'bk-ref-tag',
    html: '<span class="bk-ref-tag__chip"><span class="bk-ref-tag__label">@bkdesign 设计系统</span></span>',
  })
  const rest = value.slice(idx + ATOM.length)
  if (rest) out.push({ kind: 'text', text: rest })
  return out
}

export default function BkPromptComposerBasicDemo() {
  const [text, setText] = useState('@bkdesign 帮我按液态玻璃规范生成组件预览面板')
  const [files, setFiles] = useState(['SPEC.md', 'tokens.json'])
  const parts = useMemo(() => parseParts(text), [text])

  return (
    <div className="bk-composer w-full max-w-[480px] p-3">
      {files.length > 0 ? (
        <div className="mb-2.5 flex flex-wrap gap-2">
          {files.map((name) => (
            <BkAttachmentTile
              key={name}
              kind="file"
              label={name.split('.').pop() ?? 'file'}
              name={name}
              path={`~/code/bkdesign/${name}`}
              onRemove={() => setFiles((prev) => prev.filter((f) => f !== name))}
            />
          ))}
        </div>
      ) : null}
      <BkPromptEditor
        ariaLabel="Blink 指令输入框"
        value={text}
        parts={parts}
        onChange={setText}
        placeholder="输入一句话交代任务，支持 @原子引用…"
      />
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <BkIconBtn
            size="sm"
            pill
            icon="plus"
            aria-label="添加示例附件"
            tooltip="添加示例附件"
            onClick={() =>
              setFiles((prev) => (prev.includes('preview.png') ? prev : [...prev, 'preview.png']))
            }
          />
          <BkIconBtn
            size="sm"
            pill
            icon="lightning"
            aria-label="插入 @bkdesign 引用"
            tooltip="插入 @bkdesign 原子标签"
            onClick={() => {
              if (!text.includes(ATOM)) setText(`${ATOM}${text}`)
            }}
          />
        </div>
        <BkIconBtn size="sm" pill icon="arrow-up" aria-label="发送指令" tooltip="发送指令" />
      </div>
    </div>
  )
}
```

**适用场景**

- AI 智能体自然语言指令输入、支持 `@` 引用技能/文件/设计模版、粘贴截图与挂载本地附件瓦片。

**不适用场景**

- 普通单行表单字段（如用户名、搜索词），请用 `BkTextField` 或 `BkGlassInput`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/prompt-composer.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkAttachmentTile, BkPromptEditor } from '@/bkdesign'

export function AgentComposer() {
  const [prompt, setPrompt] = useState('')
  return (
    <div className="bk-composer p-3">
      <BkAttachmentTile kind="file" label="md" name="AGENTS.md" path="~/AGENTS.md" />
      <BkPromptEditor
        ariaLabel="任务指令"
        value={prompt}
        parts={[{ kind: 'text', text: prompt }]}
        onChange={setPrompt}
        placeholder="用一句话交代任务…"
      />
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value / onChange` | `string / (value: string) => void` | — | 纯文本序列化真源与变更回调。 |
| `parts` | `EditorPart[]` | — | 由 `value` 解析出的渲染分段：支持 `text` 普通文本、`atom` 不可拆原子引用标签与 `slot` 高亮填空槽位。 |
| `onPasteFiles` | `(files: File[]) => boolean` | — | 拦截剪贴板粘贴图片或文件直接转为 `BkAttachmentTile`。 |
| `onCaretChange` | `(offset: number) => void` | — | 光标字符偏移实时回调，供 `@` 提及浮层精确计算查询前缀。 |
| `kind / label / path (BkAttachmentTile)` | `'image' \| 'file' / string / string` | — | 56×56 附件方瓦的缩略图/扩展名形态与全局 `.bk-tooltip` 路径提示。 |

## 无障碍与降级

具备 `role="textbox"`、`aria-multiline="true"` 与占位符播报；附件方瓦关闭钮与主体预览钮独立可聚焦，悬停通过全局 `BkTooltipLayer` 展示完整路径。

Source: https://arise130315.github.io/bkdesign/docs/prompt-composer

---

# 点选项与字段组 (bk-choice / bk-field)

> 对话内提问的无外描边点选项（`.bk-choice`）与统一五个设置域的纵横双态表单字段编组（`.bk-field`）。

```tsx
import { useState } from 'react'

import { BkSwitch } from '@/bkdesign/components/BkSwitch'
import { BkTextField } from '@/bkdesign/components/BkTextField'
import { Icon } from '@/bkdesign/components/Icon'

const OPTIONS = [
  { id: 'zh', label: '简体中文优先 (默认)', desc: '根路径直接展示中文，页脚一键切换 English' },
  { id: 'sync', label: '主仓推送自动同步', desc: 'pre-push 钩子增量计算变更并自动追加更新日志' },
]

export default function BkChoiceFieldBasicDemo() {
  const [selected, setSelected] = useState('zh')
  const [autoDeploy, setAutoDeploy] = useState(true)

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-5">
      <div className="bk-choice" role="radiogroup" aria-label="文档站点策略">
        {OPTIONS.map((opt) => {
          const checked = selected === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={checked}
              className="bk-choice__item"
              onClick={() => setSelected(opt.id)}
            >
              <span className="bk-choice__text">
                <span className="bk-choice__label">{opt.label}</span>
                <span className="bk-choice__desc">{opt.desc}</span>
              </span>
              {checked ? (
                <span className="bk-choice__check" aria-hidden>
                  <Icon name="check" size={12} />
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="bk-field">
        <label className="bk-field__label bk-field__label--required" htmlFor="bk-repo-field">
          开源仓库名称
        </label>
        <BkTextField id="bk-repo-field" defaultValue="arise130315/bkdesign" />
        <span className="bk-field__hint">推送后由 GitHub Actions 自动构建静态站点</span>
      </div>

      <div className="bk-field bk-field--row">
        <div className="bk-field__text">
          <span className="bk-field__label">启用 GitHub Pages 自动部署</span>
          <span className="bk-field__hint">每次 main 分支更新后零配置上线</span>
        </div>
        <BkSwitch
          size="md"
          aria-label="启用 GitHub Pages 自动部署"
          checked={autoDeploy}
          onChange={setAutoDeploy}
        />
      </div>
    </div>
  )
}
```

**适用场景**

- 智能体在对话流内向用户发起 2–5 个带说明的方案拍板题（`.bk-choice`）。
- 设置面板与弹窗中「标题 + 输入框 + 说明/报错」纵排（`.bk-field`）或「左文案 + 右开关」横排（`.bk-field--row`）。

**不适用场景**

- 紧凑工具栏里的横向分段切换，请用 `BkSegmentedControl`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/choice-field.json
```

## 用法

```tsx
<div className="bk-field bk-field--row">
  <div className="bk-field__text">
    <span className="bk-field__label">自动同步更新日志</span>
    <span className="bk-field__hint">每次推送主仓后自动更新组件站</span>
  </div>
  <BkSwitch size="md" aria-label="自动同步更新日志" checked={on} onChange={setOn} />
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-choice / .bk-choice__item` | `CSS BEM (aria-checked)` | — | 40px 最小高度点选行，`aria-checked="true"` 激活深描边并配合 `.bk-choice__check` 显示对勾圆。 |
| `.bk-field / .bk-field--row` | `CSS BEM` | — | 默认纵排（6px 间距）；叠 `--row` 切换为两端对齐开关行（12px 间距）。 |
| `.bk-field__label--required` | `CSS Modifier` | — | 自动追加语义错误色必填星号 ` *`。 |
| `.bk-field__hint / .bk-field__error` | `CSS Element` | — | 三级灰辅助说明行与语义红字段报错行（配合 `role="alert"`）。 |

## 无障碍与降级

样式直接绑定在 `role="radio"` / `role="checkbox"` 与 `aria-checked` 真属性上而非私有状态类，已回答锁定态（`disabled`）仍保持已选项清晰可读。

Source: https://arise130315.github.io/bkdesign/docs/choice-field

---

# 筛选药丸与键帽 (bk-chip / bk-ref-tag / bk-kbd)

> 可交互分类筛选药丸（`.bk-chip`）、富文本内联引用胶囊（`.bk-ref-tag`）与微雕等宽快捷键键帽（`.bk-kbd`）。

```tsx
import { useState } from 'react'

import { Icon } from '@/bkdesign/components/Icon'

const TAGS = ['全部', '液态玻璃', '表单输入', '反馈状态']

export default function BkChipKbdBasicDemo() {
  const [active, setActive] = useState('液态玻璃')

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-selected={active === tag}
            className={`bk-chip bk-chip--action${active === tag ? ' is-active' : ''}`}
            onClick={() => setActive(tag)}
          >
            {tag}
          </button>
        ))}
        <span className="bk-chip bk-chip--static">v1.7.0 稳定版</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-body-sm text-foreground">
        <span className="bk-ref-tag">
          <span className="bk-ref-tag__chip">
            <span className="bk-ref-tag__icon">
              <Icon name="skill-library" size={14} />
            </span>
            <span className="bk-ref-tag__label">bkdesign 规范包</span>
          </span>
        </span>

        <span className="inline-flex items-center gap-1.5 text-caption text-muted-foreground">
          快速检索
          <kbd className="bk-kbd">⌘</kbd>
          <kbd className="bk-kbd">K</kbd>
          · 确认
          <kbd className="bk-kbd bk-kbd--sm">↵</kbd>
        </span>
      </div>
    </div>
  )
}
```

**适用场景**

- 模版画廊/技能库顶部的分类筛选药丸条（`.bk-chip--action`）与只读分类标签（`.bk-chip--static`）。
- 菜单、命令面板底栏与新手提示中的键盘快捷键展示（`<kbd class="bk-kbd">⌘K</kbd>`）。

**不适用场景**

- 表达「成功 / 警告 / 报错」等运行状态时，禁止使用 `.bk-chip`，请统一用 `BkStatus`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/chip-kbd.json
```

## 用法

```tsx
<div className="flex items-center gap-2">
  <button type="button" aria-selected="true" className="bk-chip bk-chip--action is-active">
    全部模版
  </button>
  <kbd className="bk-kbd">⌘</kbd>
  <kbd className="bk-kbd">K</kbd>
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-chip--action` | `32px Interactive Pill` | — | 32px 高无描边可点击筛选药丸，`aria-selected="true"` 或 `.is-active` 时反色高亮（浅底深字/暗色深底亮字）。 |
| `.bk-chip--static / --compact` | `24px / 20px Tag` | — | 只读分类展示标签与紧凑超椭圆小标签。 |
| `.bk-ref-tag` | `Inline Reference Capsule` | — | 24px 内联蓝底品牌色引用胶囊，在浅色与深色主题下自动按 `color-mix` 调和对比度。 |
| `.bk-kbd / .bk-kbd--sm` | `20px / 18px Keycap` | — | 0.5px 细边超椭圆快捷键键帽，支持标准 20px 与紧凑 18px 两档。 |

## 无障碍与降级

筛选药丸使用原生 `<button aria-selected>`，暗色主题下激活态悬停经过特异性加固不会发生「深字落深底」对比度丢失；快捷键采用语义 `<kbd>` 标签。

Source: https://arise130315.github.io/bkdesign/docs/chip-kbd

---

# 悬浮提示与气泡 (BkTooltipLayer)

> 全局单例视口防裁切悬浮提示层（`BkTooltipLayer`）、边缘浮动状态胶囊（`.bk-floating-pill`）与对话消息气泡（`.bk-bubble`）。

```tsx
import { Icon } from '@/bkdesign/components/Icon'

export default function BkTooltipPillBasicDemo() {
  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="bk-floating-pill bk-floating-pill--interactive bk-tooltip"
          data-tooltip="全局单例 BkTooltipLayer 自动进行视口防裁切定位"
        >
          <Icon name="sparkles" size={14} />
          悬停查看全局防裁切气泡
        </button>
        <span className="bk-floating-pill bk-floating-pill--sm bk-floating-pill--warn">
          2 项组件已更新
        </span>
      </div>

      <div className="flex w-full flex-col items-end gap-2.5">
        <div className="bk-bubble">
          帮我把 Blink 的 bkdesign 设计系统做成实时同步的液态玻璃交互文档站
        </div>
        <div className="bk-bubble bk-bubble--status">
          <Icon name="check-circle-16" size={16} />
          <span className="text-caption">已校验 34 个组件页面与双语注册表</span>
        </div>
      </div>
    </div>
  )
}
```

**适用场景**

- 为任意元素加上 `className="bk-tooltip" data-tooltip="说明"` 即可接入全局防裁切悬浮气泡。
- 画布边缘浮动状态条（`.bk-floating-pill`）与用户聊天消息/附件状态气泡（`.bk-bubble`）。

**不适用场景**

- 内含可点击按钮或长段说明的浮层，请改用 `BkGlassPopover`（Tooltip 仅承载简短纯文本提示）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/tooltip-pill.json
```

## 用法

```tsx
// 应用根部挂载一次 <BkTooltipLayer /> 后，任意节点直接声明属性即可：
<button
  type="button"
  className="bk-floating-pill bk-floating-pill--interactive bk-tooltip"
  data-tooltip="点击回到最新消息底部"
  data-tooltip-placement="top"
>
  回到底部 ↓
</button>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data-tooltip` | `string` | — | 悬浮或键盘 `:focus-visible` 时显示的气泡文字。 |
| `data-tooltip-placement` | `'top' \| 'bottom'` | `'top'` | 首选弹出方位；顶/底空间不足时自动翻转并距视口边缘保留安全留白。 |
| `.bk-floating-pill (--sm / --interactive / --warn / --error)` | `CSS BEM` | — | 浮在内容上方的全圆角阴影胶囊，液态玻璃开启时自动升级为磨砂浮片。 |
| `.bk-bubble (--compact / --status)` | `CSS BEM` | — | 20px 平滑超椭圆对话气泡、16px 行内插话气泡与右下小角状态气泡。 |

## 无障碍与降级

`BkTooltipLayer` 同时响应鼠标悬停与键盘 `:focus-visible`，按下 `Escape`、页面滚动或窗口失焦时立即收起，不遮挡后续操作。

Source: https://arise130315.github.io/bkdesign/docs/tooltip-pill

---

# 提醒卡与空态 (BkNotice)

> 承接块级异常与状态说明的 `BkNotice`（含单行 `BkNoticeInline`），搭配三档透明手绘插图空态 `.bk-empty`。

```tsx
import { useState } from 'react'

import { BkNotice } from '@/bkdesign/components/BkNotice'

export default function BkNoticeEmptyBasicDemo() {
  const [tone, setTone] = useState<'neutral' | 'warning' | 'error'>('warning')

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-5">
      <BkNotice
        tone={tone}
        title={
          tone === 'error'
            ? '检测到硬编码色值，守卫已拦截'
            : tone === 'warning'
              ? '发现未登记的新通用组件'
              : 'BKDesign 同步检查全部通过'
        }
        description="所有组件颜色须走 --bk-color-* 语义令牌，新增通用件自动同步至开源文档站。"
        actions={
          <button
            type="button"
            className="bk-button bk-button--secondary bk-button--sm"
            onClick={() =>
              setTone((prev) => (prev === 'warning' ? 'neutral' : prev === 'neutral' ? 'error' : 'warning'))
            }
          >
            切换提醒档位
          </button>
        }
      />

      <div className="bk-empty bk-empty--sm rounded-2xl border border-border bg-surface">
        <img
          className="bk-empty__illustration"
          style={{ width: 88, height: 88 }}
          src={`${import.meta.env.BASE_URL}illustrations/empty-state/projects.png`}
          alt=""
        />
        <p className="bk-empty__title">暂无待处理的差异项</p>
        <p className="bk-empty__desc">Blink 主仓与 BKDesign 开源仓库处于完全对齐状态。</p>
      </div>
    </div>
  )
}
```

**适用场景**

- 设置页顶部授权异常提醒、连接器断连重试卡（`BkNotice`）与表单底部一句话连接状态（`BkNoticeInline`）。
- 列表为空、搜索无结果或侧栏暂无记录时的引导空态（`.bk-empty` + 透明主体插图）。

**不适用场景**

- 几秒后可自动消失的轻量保存成功反馈，请用 `bkGlassToast` 而非在页面里常驻一块 `BkNotice`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/notice-empty.json
```

## 用法

```tsx
import { BkNotice } from '@/bkdesign'

export function AuthWarning() {
  return (
    <BkNotice
      tone="warning"
      title="连接器授权即将过期"
      description="重新连接后将继续保留既有工作区配置。"
      actions={<button className="bk-button bk-button--secondary bk-button--sm">重新授权</button>}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `title / description` | `ReactNode` | — | `BkNotice` 的 14px 标题与 12px 补充说明。 |
| `tone` | `'neutral' \| 'warning' \| 'error'` | `'neutral'` | 块级提醒卡语义色调（行内版 `BkNoticeInline` 额外支持 `success`）。 |
| `actions` | `ReactNode` | — | 右下角操作按钮插槽（组合 `.bk-button`）。 |
| `role` | `'status' \| 'alert'` | `'status'` | 无障碍播报级别：`alert` 设为 `aria-live="assertive"`。 |
| `.bk-empty / .bk-empty--sm` | `CSS BEM` | — | 通用空态容器，内含 `__illustration`（128px/紧凑档更小）、`__title`、`__desc` 与 `__action`。 |

## 无障碍与降级

`BkNotice` 自动根据 `role` 绑定 `aria-live` 实时播报；`.bk-empty__illustration` 纯装饰插图统一设 `alt=""` 避免读屏器念出无意义文件名。

Source: https://arise130315.github.io/bkdesign/docs/notice-empty

---

# 双眼加载与步骤条 (BkLoading / StepBar)

> Blink 标志性的双眼眨动加载指示器 `BkLoading` 与智能体对话流可折叠扫光过程步骤条 `StepBar`。

```tsx
import { useState } from 'react'

import { BkLoading } from '@/bkdesign/components/BkLoading'
import { Icon } from '@/bkdesign/components/Icon'
import { StepBar } from '@/bkdesign/components/StepBar'

export default function BkLoadingStepBasicDemo() {
  const [open, setOpen] = useState(true)
  const [executing, setExecuting] = useState(true)

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-border bg-surface px-6 py-4">
        <BkLoading label="正在编译着色器…" tone="white" />
        <BkLoading label="同步清单" size="sm" tone="white" />
      </div>

      <div className="w-full rounded-2xl border border-border bg-surface px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-micro text-muted-foreground">对话流过程步骤条 · StepBar</span>
          <button
            type="button"
            className="bk-button bk-button--ghost bk-button--sm"
            onClick={() => setExecuting((v) => !v)}
          >
            {executing ? '切换为已完成' : '恢复扫光执行态'}
          </button>
        </div>
        <StepBar
          icon={<Icon name="sparkles" size={16} />}
          label={executing ? '正在同步 35 个 Bk* 组件与 42 份样式表…' : '已完成 BKDesign 组件快照同步'}
          executing={executing}
          open={open}
          onToggle={() => setOpen((v) => !v)}
        >
          <div className="font-mono text-[12px] leading-relaxed text-muted-foreground">
            ✓ WebGL2 光学内核 19 个模块校验一致
            <br />✓ 生成 public/r/*.json 与 llms-full.txt
          </div>
        </StepBar>
      </div>
    </div>
  )
}
```

**适用场景**

- 工作区启动、面板局部内容异步读取（`BkLoading`，面板内传 `size="sm" tone="white"`）。
- AI 智能体执行工具调用、读写代码或同步组件库时的可展开过程折叠行（`StepBar`）。

**不适用场景**

- 按钮自身点击后的短暂等待，请直接用 `BkGlassActionButton` 的内联等待态，不要整块替换为 `BkLoading`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/loading-step.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkLoading, StepBar } from '@/bkdesign'

export function BuildProgress() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-col gap-3">
      <BkLoading label="正在准备环境…" size="sm" tone="white" />
      <StepBar label="运行样式令牌守卫" executing open={open} onToggle={() => setOpen(!open)}>
        <pre>✓ 0 hardcoded hex colors</pre>
      </StepBar>
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label (BkLoading)` | `string` | — | 双眼图标右侧的加载状态短文案。 |
| `size (BkLoading)` | `'sm' \| undefined` | — | 默认双眼 34px（整页居中）；`sm` 24px（卡片/侧栏局部加载）。 |
| `tone (BkLoading)` | `'white' \| 'dark' \| undefined` | — | 所在底色适配：白卡/弹窗上传 `white`（浅灰眼白防融底），深色底上传 `dark`。 |
| `executing (StepBar)` | `boolean` | `false` | 开启执行中流光扫字动效。 |
| `open / onToggle (StepBar)` | `boolean / () => void` | — | 控制下方明细面板平滑展开与折叠（收起时自动移出 Tab 焦点序）。 |

## 无障碍与降级

`BkLoading` 具备 `role="status" aria-live="polite"`；`StepBar` 折叠态通过 `visibility: hidden` 将内部隐藏明细移出键盘 Tab 顺序，展开态支持按 `Escape` 一键收起。

Source: https://arise130315.github.io/bkdesign/docs/loading-step

---

# 面板与浮动工具坞 (bk-panel / bk-dock / EntryFeatureBanner)

> 非卡片结构化分组面板（`.bk-panel`）、分区标题行（`.bk-section-head`）、画布底部浮动工具坞（`.bk-dock`）与入口视觉横幅 `EntryFeatureBanner`。

```tsx
import { useState } from 'react'

import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { EntryFeatureBanner } from '@/bkdesign/components/EntryFeatureBanner'

export default function BkPanelDockBasicDemo() {
  const [tool, setTool] = useState<'cursor' | 'draw' | 'sliders'>('cursor')

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-5">
      <div className="w-full">
        <EntryFeatureBanner
          kind="skills"
          title="BKDesign 结构化面板与横幅"
          description="复用 Blink 入口页横幅、结构化面板与底部浮动工具坞。"
          imageSrc={`${import.meta.env.BASE_URL}page-banners/skills.webp`}
        />
      </div>

      <div className="bk-panel w-full">
        <div className="bk-panel__head">
          <div className="bk-section-head w-full">
            <div>
              <h3 className="bk-panel__title">组件同步管道</h3>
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

      <div className="bk-dock" role="toolbar" aria-label="画布底部浮动工具条">
        <BkIconBtn
          size="md"
          variant="ghost"
          icon="cursor"
          aria-label="选择工具"
          aria-pressed={tool === 'cursor'}
          tooltip="点选元素"
          onClick={() => setTool('cursor')}
        />
        <BkIconBtn
          size="md"
          variant="ghost"
          icon="draw"
          aria-label="绘制工具"
          aria-pressed={tool === 'draw'}
          tooltip="局部标注"
          onClick={() => setTool('draw')}
        />
        <span className="bk-dock__divider" aria-hidden />
        <BkIconBtn
          size="md"
          variant="ghost"
          icon="sliders"
          aria-label="属性精修"
          aria-pressed={tool === 'sliders'}
          tooltip="滑块精修"
          onClick={() => setTool('sliders')}
        />
      </div>
    </div>
  )
}
```

**适用场景**

- 设置分组卡、命令代码块（`.bk-panel--code`）、弹窗内嵌次级信息块（`.bk-panel--inset`）。
- 网页可视化精修或流程画布底部的居中浮动工具条（`.bk-dock` / 深色画布 `.bk-dock--dark`）及一级入口页顶部介绍横幅（`EntryFeatureBanner`）。

**不适用场景**

- 盖在彩色海报上的光学焦点卡请用 `BkGlassCard`；可整卡点击打开的文件项请用 `BkCardFile`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/panel-dock.json
```

## 用法

```tsx
<div className="bk-panel">
  <div className="bk-panel__head">
    <h3 className="bk-panel__title">同步命令</h3>
  </div>
  <div className="bk-panel__body">
    <div className="bk-panel bk-panel--inset bk-panel--code">pnpm sync:bkdesign</div>
  </div>
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-panel (--lg / --inset / --code)` | `CSS BEM` | — | 带 `__head`、`__body`、`__foot` 插槽的结构化面板，自动管理嵌套控件反衬填充色。 |
| `.bk-section-head` | `CSS BEM` | — | 左「标题+说明」右「不折行动作组」的标准分区头布局。 |
| `.bk-dock / .bk-dock--dark` | `CSS BEM` | — | 40px 高（4px 内距 + 32px `BkIconBtn`）毛玻璃浮动工具坞，含 `__divider` 竖线。 |
| `kind / title / description / imageSrc (EntryFeatureBanner)` | `EntryFeatureBannerProps` | — | 技能、连接器、自动化等一级入口页顶部带插图的柔光横幅。 |

## 无障碍与降级

`EntryFeatureBanner` 使用语义 `<section aria-label>` 且右侧插图标记 `aria-hidden="true"`；`.bk-dock` 配合 `role="toolbar"` 与 `BkIconBtn` 的 `aria-pressed` 清晰表达当前激活工具。

Source: https://arise130315.github.io/bkdesign/docs/panel-dock

---

# 动态 IP 头像 (BkDynamicAvatar / BkMascot)

> Blink 三维毛绒吉祥物动态头像 `BkDynamicAvatar`（待机眨眼挥手 / 深度思考 / 编码执行四段无缝解码切换）与轻量矢量吉祥物 `BkMascot`。

```tsx
import { useState } from 'react'

import { BkDynamicAvatar } from '@/bkdesign/components/BkDynamicAvatar'
import { BkMascot } from '@/bkdesign/components/BkMascot'
import { BkSegmentedControl } from '@/bkdesign/components/BkSegmentedControl'
import type { MascotMode } from '@/bkdesign/runtime/mascot-state'

export default function BkDynamicAvatarBasicDemo() {
  const [mode, setMode] = useState<MascotMode>('idle')
  const [lookingAround, setLookingAround] = useState(false)

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-10">
        <div className="flex flex-col items-center gap-2">
          <div className="flex size-24 items-center justify-center rounded-3xl border border-border bg-surface p-2">
            <BkDynamicAvatar mode={mode} />
          </div>
          <span className="font-mono text-micro text-muted-foreground">BkDynamicAvatar ({mode})</span>
        </div>

        <button
          type="button"
          onClick={() => setLookingAround((v) => !v)}
          className="flex cursor-pointer flex-col items-center gap-2"
        >
          <div className="flex size-24 items-center justify-center rounded-3xl border border-border bg-surface">
            <BkMascot lookingAround={lookingAround} />
          </div>
          <span className="font-mono text-micro text-muted-foreground">
            BkMascot ({lookingAround ? '左右张望' : '点击切换张望'})
          </span>
        </button>
      </div>

      <BkSegmentedControl
        ariaLabel="切换动态 IP 头像状态"
        value={mode}
        onChange={(v) => setMode(v as MascotMode)}
        options={[
          { value: 'idle', label: '待机呼吸' },
          { value: 'thinking', label: '深度思考' },
          { value: 'working', label: '编码执行' },
        ]}
      />
    </div>
  )
}
```

**适用场景**

- 智能体对话流头像、任务思考/编码状态拟人化陪伴反馈（`BkDynamicAvatar`）。
- 首页问候区呼吸眨眼标识、输入框聚焦低头注视与读取屏幕时左右张望（`BkMascot`）。

**不适用场景**

- 普通面板或列表局部数据加载指示，请用更克制的 `BkLoading` 双眼指示器。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/dynamic-avatar.json
```

## 用法

```tsx
import { BkDynamicAvatar, BkMascot } from '@/bkdesign'

export function AssistantHeader({ running }: { running: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="size-14">
        <BkDynamicAvatar mode={running ? 'working' : 'idle'} />
      </div>
      <BkMascot lookingDown={running} />
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mode (BkDynamicAvatar)` | `'idle' \| 'thinking' \| 'working'` | — | 驱动三维毛绒头像在日常眨眼/周期挥手、思考与敲键盘四支短片间平滑切换。 |
| `lookingDown (BkMascot)` | `boolean` | `false` | 首页指令框聚焦时面部与视线微向下移注视输入区。 |
| `lookingAround (BkMascot)` | `boolean` | `false` | 左右张望且眨眼更勤，表达智能体正在观察上下文。 |

## 无障碍与降级

标签页切到后台（`document.hidden`）或系统开启 `prefers-reduced-motion: reduce` 时，`BkDynamicAvatar` 自动暂停全部 `<video>` 解码并静帧回落到高清 `.webp` 海报图，零后台电量消耗。

Source: https://arise130315.github.io/bkdesign/docs/dynamic-avatar

---

# 材质桥接与语义令牌 (BkGlassBridge)

> 把全站 CSS 类名组件自动接入共享 WebGL2 光学引擎的 `<BkGlassBridge />`，以及 81 色 `--bk-color-*` 语义令牌与圆角阶梯。

```tsx
import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkSwitch } from '@/bkdesign/components/BkSwitch'
import { useBkGlassEnabled } from '@/bkdesign/lib/liquid-glass'

const SWATCHES = [
  { label: 'text-primary', token: 'var(--bk-color-text-primary)' },
  { label: 'background-middle', token: 'var(--bk-color-background-middle)' },
  { label: 'line-regular', token: 'var(--bk-color-line-regular)' },
  { label: 'success-normal', token: 'rgb(var(--bk-color-success-normal))' },
  { label: 'warning-normal', token: 'rgb(var(--bk-color-warning-normal))' },
  { label: 'error-normal', token: 'rgb(var(--bk-color-error-normal))' },
]

function toggleGlobalGlass(next: boolean) {
  if (next) {
    document.documentElement.removeAttribute('data-bk-glass')
  } else {
    document.documentElement.setAttribute('data-bk-glass', 'off')
  }
}

export default function BkGlassTokensBasicDemo() {
  const glassOn = useBkGlassEnabled()

  return (
    <div className="flex w-full max-w-[540px] flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface px-4 py-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-body-sm font-medium text-foreground">
            全站液态玻璃总开关 (`BkGlassBridge`)
          </span>
          <span className="font-mono text-micro text-muted-foreground">
            {glassOn ? '当前：WebGL2 实时折射已激活' : '当前：html[data-bk-glass="off"] 纯 CSS 降级态'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <BkGlassButton size="sm" material="clear">
            实时对比样板
          </BkGlassButton>
          <BkSwitch
            size="md"
            aria-label="切换全站液态玻璃"
            checked={glassOn}
            onChange={toggleGlobalGlass}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {SWATCHES.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-surface px-3 py-2"
          >
            <span
              aria-hidden
              className="size-5 shrink-0 rounded-md border border-border-strong"
              style={{ background: s.token }}
            />
            <span className="truncate font-mono text-micro text-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
```

**适用场景**

- 在应用根组件挂载 `<BkGlassBridge />` 并提供「设置 → 外观 → 液态玻璃质感」用户开关（`useBkGlassEnabled` / `setBkGlassEnabled`）。
- 查阅与校验 `--bk-color-text-*`、`background-*`、`line-*`、`state-*` 语义令牌及 `--bk-round-*` 圆角阶梯。

**不适用场景**

- 严禁在业务样式里写 `#fff`、`rgba(...)` 硬编码色值或自造未登记的色阶变量。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/glass-tokens.json
```

## 用法

```tsx
import { BkGlassBridge, useBkGlassEnabled } from '@/bkdesign'

export function AppearanceSetting() {
  const glass = useBkGlassEnabled()
  const toggle = () => {
    if (glass) document.documentElement.setAttribute('data-bk-glass', 'off')
    else document.documentElement.removeAttribute('data-bk-glass')
  }
  return (
    <>
      <BkGlassBridge />
      <button onClick={toggle}>
        液态玻璃：{glass ? '已开启' : '已关闭 (纯 CSS)'}
      </button>
    </>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `BkGlassBridge` | `() => null` | — | 全局无 UI 桥接组件：通过 `MutationObserver` 自动为匹配 `.bk-*` 选择器的表面挂载共享 WebGL2 折射画布。 |
| `useBkGlassEnabled()` | `() => boolean` | — | 订阅当前全站液态玻璃开关与系统透明度无障碍偏好的 React Hook。 |
| `html[data-bk-glass="off"]` | `HTML Attribute` | — | 在 `<html>` 上切换该属性即可实时启停全站 WebGL2 玻璃折射并切回纯 CSS 令牌外观。 |
| `--bk-color-*` | `81 CSS Custom Properties` | — | 覆盖文字（`text-*`）、图标（`icon-*`）、背景（`background-*`）、线条（`line-*`）与语义状态（`success/warning/error/info`）。 |

## 无障碍与降级

当用户关闭液态玻璃开关、设备不支持 WebGL2 或处于自动化测试环境时，`html[data-bk-glass="off"]` 让全部 34 类组件保持 1:1 几何尺寸与高对比度纯 CSS 令牌外观。

Source: https://arise130315.github.io/bkdesign/docs/glass-tokens
