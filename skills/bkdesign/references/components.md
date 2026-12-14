# 按钮 (BkGlassButton / BkIconBtn)

> 在指针下微膨并实时折射底纹的清透/染色液态玻璃按钮（`BkGlassButton`）、圆形纯图标按钮（`BkIconBtn` + 200+ 内置 `Icon`）与工作区 `.bk-button` 按钮体系。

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

- 需要承载真实光学焦点的主行动点、悬浮播放钮、带前置/后置图标按钮（`BkGlassButton`）。
- 纯图标快捷按钮（`BkIconBtn`，内置防裁切悬浮提示，独立为圆形液态玻璃、入组自动去嵌套）、分类筛选切换条（`BkGlassButton` 切 `clear` ↔ `tinted`）及常规工作区 `.bk-button`。

**不适用场景**

- 需要等待异步请求并以内联水滴合并反馈结果时，请改用 `BkGlassActionButton`。
- 多个紧密关联的工具按钮并排时，请放进 `BkGlassButtonGroup` 共享同一块玻璃体。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/button.json
```

## 用法

```tsx
import { BkGlassButton, BkIconBtn } from '@/bkdesign'

export function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <BkGlassButton material="tinted" tone="brand" size="lg">
        保存更改
      </BkGlassButton>
      <BkIconBtn size="lg" pill icon="plus" aria-label="新建项目" tooltip="新建项目" />
    </div>
  )
}
```

## 进阶示例

### 每个属性，并排摆放

```tsx
import { useState, type ReactNode } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { Icon } from '@/bkdesign/components/Icon'

const FILTER_TAGS = ['全部', '液态玻璃', '表单输入', '反馈状态'] as const

function Row({ prop, children }: { prop: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
      <code className="w-24 shrink-0 font-mono text-xs text-muted-foreground">{prop}</code>
      <div className="relative isolate flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  )
}

export default function BkButtonPropsDemo() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_TAGS)[number]>('液态玻璃')

  return (
    <div className="flex w-full max-w-xl flex-col gap-9">
      <Row prop="material">
        <BkGlassButton size="lg">清透</BkGlassButton>
        <BkGlassButton size="lg" material="tinted" tone="brand">
          保存
        </BkGlassButton>
        <BkGlassButton size="lg" material="tinted" tone="danger">
          删除
        </BkGlassButton>
        <BkGlassButton
          size="lg"
          material="tinted"
          style={{ background: '#ffffff', color: '#171717', borderColor: 'rgba(0,0,0,0.14)' }}
        >
          分享
        </BkGlassButton>
      </Row>

      <Row prop="tint">
        {[0, 0.25, 0.5, 0.75, 1].map((tint) => (
          <span key={tint} className="relative isolate">
            <span
              aria-hidden
              className="absolute top-1/2 left-1/2 -z-10 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6b35]"
            />
            <BkGlassButton size="lg" tint={tint} className="w-18 justify-center px-0">
              {tint}
            </BkGlassButton>
          </span>
        ))}
      </Row>

      <Row prop="size">
        <BkGlassButton size="sm" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          sm
        </BkGlassButton>
        <BkGlassButton size="md" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          md
        </BkGlassButton>
        <BkGlassButton size="lg" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          lg
        </BkGlassButton>
        <BkGlassButton size="xl" material="tinted" style={{ background: '#059669', color: '#ffffff' }}>
          xl
        </BkGlassButton>
      </Row>

      <Row prop="icon">
        <BkGlassButton size="lg" icon={<Icon name="arrow-left" size={16} />} iconPosition="start">
          返回
        </BkGlassButton>
        <BkGlassButton size="lg" material="tinted" tone="brand" icon={<Icon name="arrow-right-tail" size={16} />}>
          下一步
        </BkGlassButton>
        <BkGlassButton
          size="lg"
          material="tinted"
          aria-label="新建"
          className="w-10 justify-center px-0"
          style={{ background: '#f59e0b', color: '#0a0a0a', minWidth: 40, paddingInline: 0 }}
        >
          <Icon name="plus-16" size={16} />
        </BkGlassButton>
      </Row>

      <Row prop="BkIconBtn">
        <BkIconBtn size="lg" pill icon="plus-16" aria-label="添加附件" tooltip="添加附件" />
        <BkIconBtn size="lg" pill icon="lightning" aria-label="调用技能" tooltip="调用技能" />
        <BkIconBtn size="lg" pill icon="sliders" aria-label="光学参数" tooltip="光学参数" />
        <BkIconBtn size="lg" pill icon="copy-16" aria-label="复制代码" tooltip="复制代码" />
        <BkIconBtn size="lg" pill icon="close" aria-label="关闭面板" tooltip="关闭面板" />
      </Row>

      <Row prop="filter">
        {FILTER_TAGS.map((tag) => {
          const selected = activeFilter === tag
          return (
            <BkGlassButton
              key={tag}
              size="md"
              material={selected ? 'tinted' : 'clear'}
              aria-pressed={selected}
              onClick={() => setActiveFilter(tag)}
            >
              {tag}
            </BkGlassButton>
          )
        })}
      </Row>

      <Row prop="pull">
        <BkGlassButton size="lg" material="tinted">
          按住并拖动
        </BkGlassButton>
        <BkGlassButton size="lg" pull={false}>
          保持不动
        </BkGlassButton>
      </Row>
    </div>
  )
}
```

### 工作区 .bk-button 语义按钮体系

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
| `material` | `'clear' \| 'tinted'` | `'clear'` | `clear` 折射背后的页面底纹；`tinted` 融合品牌色、危险色或按钮自身背景色。 |
| `tone` | `'default' \| 'brand' \| 'danger'` | `'default'` | 染色语义色调，配合 `material="tinted"` 强化主操作或高危警示。 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 四档尺寸：`sm`、`md`、`lg`、`xl`。 |
| `tint` | `number` | — | 清透玻璃染色浓度（`0` 完全清澈透底 ～ `1` 完全遮盖底纹）。 |
| `icon / iconPosition` | `ReactNode / 'start' \| 'end'` | `undefined / 'end'` | 前置或后置图标节点，切换时自动附带 `BkGlassSwap` 柔化过渡。 |
| `pull` | `boolean` | `true` | 按住拖离时是否跟随指针产生橡胶拉伸回弹；`false` 保持原位不动。 |
| `icon / tooltip / pill (BkIconBtn)` | `IconName / string / boolean` | — | 纯图标按钮 `BkIconBtn` 必填 `aria-label` 与悬浮提示，支持 200+ 内置 `Icon` 矢量图标与 `pill` 正圆胶囊形态。 |

## 无障碍与降级

`BkGlassButton` 与 `BkIconBtn` 底层均为原生 `<button>`：`BkIconBtn` 在类型层强制要求 `aria-label` 并自动把提示交给全局防裁切 `BkTooltipLayer`；开启 `prefers-reduced-motion` 或 `data-bk-glass="off"` 时自动停用微膨弹簧。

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

# 徽章与标签 (BkGlassBadge)

> 统一归类的标识与标签家族：流光折射透镜徽章（`BkGlassBadge`）、六色语义状态标签（`BkStatus`）、静态/可移除信息标签（`.bk-chip`）及富文本内联引用标签（`.bk-ref-tag`）。

```tsx
import { useState } from 'react'

import { BkGlassBadge } from '@/bkdesign/components/BkGlassBadge'
import { BkStatus } from '@/bkdesign/components/BkStatus'
import { Icon } from '@/bkdesign/components/Icon'

export default function BkBadgeBasicDemo() {
  const [removableTags, setRemovableTags] = useState(['液态玻璃规范', '语义令牌'])

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-6">
      {/* 1. 流光透镜徽章 */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <BkGlassBadge style={{ background: '#6c5afb', color: '#ffffff' }}>
          BKDESIGN · 液态玻璃引擎 v1.8
        </BkGlassBadge>
        <BkGlassBadge speed={0.55} style={{ background: '#0b7a5c', color: '#ffffff' }}>
          WEBGL2 · 实时边缘色散折射
        </BkGlassBadge>
      </div>

      {/* 2. 六色语义状态标签 */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <BkStatus tone="success" dot>已通过守卫</BkStatus>
        <BkStatus tone="info" dot>同步就绪</BkStatus>
        <BkStatus tone="brand">开源组件库</BkStatus>
        <BkStatus tone="warning" dot>待验收</BkStatus>
        <BkStatus tone="error" dot>校验未通过</BkStatus>
        <BkStatus tone="neutral">草稿</BkStatus>
      </div>

      {/* 3. 静态信息标签、可移除标签与内联引用标签 */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-body-sm text-foreground">
        <span className="bk-chip bk-chip--static">v1.8.0 稳定版</span>
        <span className="bk-chip bk-chip--static bk-chip--compact">WebGL2</span>
        {removableTags.map((tag) => (
          <span key={tag} className="bk-chip bk-chip--removable">
            <span className="bk-chip__label">{tag}</span>
            <button
              type="button"
              className="bk-chip__remove"
              aria-label={`移除 ${tag}`}
              onClick={() => setRemovableTags((prev) => prev.filter((x) => x !== tag))}
            >
              <Icon name="close" size={12} />
            </button>
          </span>
        ))}
        {removableTags.length < 2 ? (
          <button
            type="button"
            className="bk-chip bk-chip--static cursor-pointer"
            onClick={() => setRemovableTags(['液态玻璃规范', '语义令牌'])}
          >
            恢复标签
          </button>
        ) : null}
        <span className="bk-ref-tag">
          <span className="bk-ref-tag__chip">
            <span className="bk-ref-tag__icon">
              <Icon name="skill-library" size={14} />
            </span>
            <span className="bk-ref-tag__label">@bkdesign 设计系统</span>
          </span>
        </span>
      </div>
    </div>
  )
}
```

**适用场景**

- 版本发布头条、Hero 顶部新特性公告条（`BkGlassBadge`）。
- 列表中明确汇报「已通过 / 待验收 / 校验失败 / 数量标记」等语义事实（`BkStatus`）。
- 只读版本号/能力标记（`.bk-chip--static` / `--compact`）、可移除上下文标签（`.bk-chip--removable`）与指令流 `@技能` 引用胶囊（`.bk-ref-tag`）。

**不适用场景**

- 可点击切换分类的筛选条，请直接使用按钮家族（`BkGlassButton` 切换 `clear` ↔ `tinted`），避免与按钮重复造件。
- 整段多行异常说明与操作入口，请改用块级提醒卡 `BkNotice`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/badge.json
```

## 用法

```tsx
import { BkGlassBadge, BkStatus } from '@/bkdesign'

export function ReleaseTags() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <BkGlassBadge style={{ background: '#6c5afb', color: '#fff' }}>
        BKDESIGN · 现已开源
      </BkGlassBadge>
      <BkStatus tone="success" dot>构建正常</BkStatus>
      <span className="bk-chip bk-chip--static">v1.8.0 稳定版</span>
      <span className="bk-ref-tag">
        <span className="bk-ref-tag__chip">
          <span className="bk-ref-tag__label">@bkdesign 设计系统</span>
        </span>
      </span>
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `children (BkGlassBadge)` | `string` | — | `BkGlassBadge` 内循环流淌的纯文本内容（同时输出隐藏读屏节点避免重复朗读）。 |
| `speed (BkGlassBadge)` | `number` | `0.4` | 静止态每秒滚动循环速率；指针悬停时自动平滑加速。 |
| `tone / dot (BkStatus)` | `'success' \| 'info' \| 'warning' \| 'error' \| 'brand' \| 'neutral'` | — | `BkStatus` 的六档标准语义状态色与可选前缀语义圆点。 |
| `.bk-chip--static / --compact / --removable` | `CSS BEM Class` | — | 24px 只读标签、20px 超椭圆紧凑标签与带移除钮的上下文标签。 |
| `.bk-ref-tag` | `CSS BEM Class` | — | 24px 高、8px 圆角的品牌浅蓝内联引用胶囊，供指令框与对话气泡复用。 |

## 无障碍与降级

`BkGlassBadge` 将动画画布设为 `aria-hidden` 并提供单一静态 `.bk-sr-only` 文本；可移除标签的关闭按钮具备清晰 `aria-label` 与键盘焦点环，系统开启 `prefers-reduced-motion` 时跑马灯自动定格。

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
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <BkGlassSlideToConfirm
        size="xl"
        fill={false}
        mirror
        label="滑动部署生产环境"
        pendingLabel="正在构建产物…"
        successLabel="已部署至线上"
        resetAfter={2200}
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
      size="xl"
      fill={false}
      mirror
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
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 轨道尺寸：`sm` 40px、`md` 48px、`lg` 56px、`xl` 96px（配 88px 正圆液态玻璃球，首页与仪式确认标准档）。 |
| `fill` | `boolean` | `true` | 拖拽途中是否拉出实色填充带；`false` 保持无描边柔雾胶囊槽并仅折射轨道扫光文字。 |
| `mirror` | `boolean` | `false` | 开启后圆形玻璃滑块边缘会反射周围环境色彩。 |
| `onConfirm` | `() => unknown \| Promise<unknown>` | — | 滑块拖过确认阈值（或轻拂/键盘确认）时执行的回调。 |
| `label / pendingLabel / successLabel` | `ReactNode` | — | 静止扫光引导文案、异步等待文案与完成确认文案。 |
| `resetAfter` | `number` | `0` | 完成后自动弹回起点的延迟毫秒数。 |

## 无障碍与降级

滑块具备 `role="slider"` 与完整 `aria-valuenow` 进度播报；不方便拖拽的键盘用户可直接聚焦滑块后按 `Enter` 或 `ArrowRight` 完成确认。

Source: https://arise130315.github.io/bkdesign/docs/slide-to-confirm

---

# 卡片 (BkGlassCard)

> 显式按需用于色彩/渐变/画布背景的 WebGL2 径向折射焦点卡（`BkGlassCard`），以及默认走纯 CSS 白玻璃的工作区标准网格/模版卡（`.bk-card` / `BkCardFile`）。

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

- 悬浮在渐变海报、动态封面、画布网格之上的少数焦点信息卡（显式使用 `BkGlassCard`）。
- 工作区项目网格、技能库与模版画廊中的常规内容卡（`.bk-card` / `BkCardFile`，纯 CSS `bk-glass.css` 渲染，零 WebGL2 与 DOM 快照开销）。

**不适用场景**

- 平底纯色网格与长列表（项目页、技能库、设置页）不要批量挂载 WebGL2 `clear` 折射——纯色底无折射收益且徒增快照与显存成本，请直接使用纯 CSS `.bk-card` / `BkCardFile`。
- 平底纯白/纯黑页面上的大段设置表单请用 `.bk-panel`。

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

> 将一组相关操作收纳进同一块无分割线液态玻璃胶囊，统一覆盖顶栏动作组与画布底部浮动工具条（原 `.bk-dock` 已收敛至此），支持单图标正圆、嵌套分簇、悬停展字与整组菜单锚定。

```tsx
import { useState } from 'react'

import {
  BkGlassButtonGroup,
  BkGlassButtonGroupItem,
} from '@/bkdesign/components/BkGlassButtonGroup'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkButtonGroupBasicDemo() {
  const [tool, setTool] = useState<'cursor' | 'draw' | 'locate' | 'sliders'>('cursor')

  return (
    <GridBackdrop>
      <div className="flex flex-col items-center gap-5">
        {/* 顶栏动作分簇：单图标正圆 + 共享玻璃胶囊（无分割线，悬停展字） */}
        <BkGlassButtonGroup aria-label="顶栏操作组">
          <BkGlassButtonGroup>
            <BkIconBtn pill icon="arrow-left" aria-label="返回" tooltip="返回上一级" />
          </BkGlassButtonGroup>
          <BkGlassButtonGroup>
            <BkGlassButtonGroupItem icon={<Icon name="copy-16" size={16} />} reveal="复制">
              复制
            </BkGlassButtonGroupItem>
            <BkGlassButtonGroupItem icon={<Icon name="share" size={16} />} reveal="分享">
              分享
            </BkGlassButtonGroupItem>
            <BkGlassButtonGroupItem icon={<Icon name="export-html" size={16} />} reveal="导出">
              导出
            </BkGlassButtonGroupItem>
          </BkGlassButtonGroup>
        </BkGlassButtonGroup>

        {/* 画布底部浮动工具条（原 .bk-dock 统一收敛至 BkGlassButtonGroup，去竖线分组） */}
        <BkGlassButtonGroup aria-label="画布底部工具条">
          <BkGlassButtonGroup>
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="cursor"
              aria-label="点选元素"
              aria-pressed={tool === 'cursor'}
              tooltip="点选元素"
              onClick={() => setTool('cursor')}
            />
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="draw"
              aria-label="局部标注"
              aria-pressed={tool === 'draw'}
              tooltip="局部标注"
              onClick={() => setTool('draw')}
            />
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="locate"
              aria-label="居中画布"
              aria-pressed={tool === 'locate'}
              tooltip="居中画布"
              onClick={() => setTool('locate')}
            />
          </BkGlassButtonGroup>
          <BkGlassButtonGroup>
            <BkIconBtn
              size="md"
              variant="ghost"
              icon="sliders"
              aria-label="属性精修"
              aria-pressed={tool === 'sliders'}
              tooltip="滑块精修"
              onClick={() => setTool('sliders')}
            />
          </BkGlassButtonGroup>
        </BkGlassButtonGroup>
      </div>
    </GridBackdrop>
  )
}
```

**适用场景**

- 顶栏紧密关联的操作簇（如单圆钮 `[←]` + 共享胶囊 `[复制 分享 导出]`）。
- 画布/预览底部的浮动图标工具条（如 `[点选 标注 居中]` + `[精修]`，替代原独立 `.bk-dock` 实现统一维护）。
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
  BkIconBtn,
} from '@/bkdesign'

export function CanvasToolbar() {
  return (
    <BkGlassButtonGroup aria-label="画布工具组">
      <BkGlassButtonGroup>
        <BkIconBtn pill icon="arrow-left" aria-label="返回" tooltip="返回" />
      </BkGlassButtonGroup>
      <BkGlassButtonGroup>
        <BkGlassButtonGroupItem reveal="复制">复制</BkGlassButtonGroupItem>
        <BkGlassButtonGroupItem reveal="分享">分享</BkGlassButtonGroupItem>
      </BkGlassButtonGroup>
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

- 无需打断用户心流的操作成功反馈，请改用应用容器居中上方轻提示 `bkGlassToast`。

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

> 在共享 WebGL2 引擎同一帧驱动宽高变形（`pills`）或弹簧推开（`tiles`）的液态玻璃手风琴，展开全程邻项零滞后实时重测。

```tsx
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
```

**适用场景**

- 核心特性渐进式展开卡片（`variant="pills"`，配上下切换与 Esc 归还）或常见问题解答分块（`variant="tiles"`）。

**不适用场景**

- 智能体对话流里的单行执行过程折叠条，请使用专用的扫光步骤条 `StepBar`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/accordion.json
```

## 用法

```tsx
import {
  BkGlassAccordion,
  BkGlassAccordionClose,
  BkGlassAccordionContent,
  BkGlassAccordionItem,
  BkGlassAccordionList,
  BkGlassAccordionNext,
  BkGlassAccordionPrevious,
  BkGlassAccordionTrigger,
} from '@/bkdesign'

export function FeaturePills() {
  return (
    <BkGlassAccordion variant="pills">
      <BkGlassAccordionPrevious />
      <BkGlassAccordionNext />
      <BkGlassAccordionList>
        <BkGlassAccordionItem value="a">
          <BkGlassAccordionTrigger>边缘径向折射</BkGlassAccordionTrigger>
          <BkGlassAccordionContent>实时弯曲底层画面并提亮饱和度。</BkGlassAccordionContent>
        </BkGlassAccordionItem>
      </BkGlassAccordionList>
      <BkGlassAccordionClose />
    </BkGlassAccordion>
  )
}
```

## 进阶示例

### 弹簧分开瓦片 (variant="tiles")

```tsx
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
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `'pills' \| 'tiles'` | `'tiles'` | `pills` 独立胶囊宽高同步变形为 400px 卡片；`tiles` 叠合瓦片以弹簧推开 10px 并圆化相邻 18px 圆角。 |
| `bounce` | `boolean` | `true` | `tiles` 模式下高度弹簧是否带微弹过冲（`stiffness 300, damping 20`）；`false` 为临界阻尼平滑落位。 |
| `tempo` | `'default' \| 'quick'` | `'default'` | 动效节奏；打开右上角「疾速」开关可体验 300ms/250ms 紧凑开合。 |
| `items / children` | `BkGlassAccordionItem[] / ReactNode` | — | 既支持传入 `items` 声明式数组（配合 `showControls`），也支持复合子组件自由排布控制按钮位置。 |
| `multiple / collapsible` | `boolean` | `false / true` | 是否允许多项同时展开，以及是否允许收起当前唯一展开项。 |

## 无障碍与降级

`pills` 展开后自动将焦点移入卡片，按 `Escape` 或关闭钮时焦点精准回到原胶囊；上下步进按钮保持自身焦点以便连续按键巡航。

Source: https://arise130315.github.io/bkdesign/docs/accordion

---

# 轻提示 (BkGlassToaster)

> 默认显示在应用容器居中上方、统一采用单行紧凑布局与精简文案的全局轻提示，严格对齐 Blink 语义色系液态玻璃（默认清透液态玻璃、成功绿色系、信息/加载蓝色系、警告橙色系、错误红色系）。

```tsx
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
```

**适用场景**

- 复制完成、组件同步成功、授权即将到期、同步失败等单行短促状态反馈（文案精简不换行，句尾句号自动净化）。

**不适用场景**

- 不要塞入多行大段说明或「已接收，等待处理」等无实质信息的排队提示；复杂块级异常请用 `BkNotice`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/toast.json
```

## 用法

```tsx
import { bkGlassToast } from '@/bkdesign'

export function SaveAction() {
  return (
    <div className="flex gap-2">
      <button onClick={() => bkGlassToast.show('已复制到剪贴板')}>默认</button>
      <button onClick={() => bkGlassToast.success('发布成功')}>成功</button>
    </div>
  )
}
```

> **应用容器居中上方定位与五色语义液态玻璃：** `<BkGlassToaster />` 默认固定在应用视口居中上方（`position="top-center"`），嵌套在局部相对定位应用容器内时可传 `withinContainer`；所有提示条统一为单行 36px 液态玻璃横条（`default` 清透玻璃、`success` 绿色系、`info`/`loading` 蓝色系、`warning` 橙色系、`error` 红色系），且自动去除末尾中文句号。

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `bkGlassToast.show / success / info / warning / error / loading` | `(title: string) => string` | — | 在应用容器居中上方按语义色系弹出单行液态玻璃轻提示并返回唯一 `id`。 |
| `bkGlassToast.promise` | `(task: Promise<T>, messages) => Promise<T>` | — | 自动跟踪 Promise 从蓝色系 `loading` 原位平滑过渡至绿色系 `success` 或红色系 `error`。 |
| `position (BkGlassToaster)` | `'top-center' \| 'top-right' \| 'bottom-center' \| 'bottom-right'` | `'top-center'` | 在应用容器内的停靠方位，默认居中上方（`top-center`）。 |
| `withinContainer (BkGlassToaster)` | `boolean` | `false` | 设为 `true` 时以 `position: absolute` 锚定在最近相对定位的应用容器居中上方；默认固定在应用视口居中上方。 |
| `gather (BkGlassToaster)` | `boolean` | `true` | 新通知抵达时是否触发 `gatherPage` 页面轻倾与色散波纹。 |

## 无障碍与降级

错误通知采用 `role="alert"` 立即播报，其余采用 `role="status"` 礼貌播报；支持左右滑动或悬停点击右上角关闭钮移除。

Source: https://arise130315.github.io/bkdesign/docs/toast

---

# 日期滚轮 (BkGlassDateReel)

> 如圆柱滚筒般转动的 3D 日期与时间选择器：轻甩滑行并精准吸附整格，拖过尽头带橡皮筋回弹；支持纯日期、纯时间与日期时间三模式，完整支持键盘步进、数字直输与外部控制器联动。

```tsx
import { useId, useState, useSyncExternalStore } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassDateReel, createDateReelController } from '@/bkdesign/components/BkGlassDateReel'

const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`

const atDaysNine = (days: number) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(9, 0, 0, 0)
  return iso(d)
}

const inAnHour = () => {
  const d = new Date()
  d.setHours(d.getHours() + 1, Math.round(d.getMinutes() / 5) * 5, 0, 0)
  return iso(d)
}

const nextMondayOffset = () => (8 - new Date().getDay()) % 7 || 7

const onLang = (cb: () => void) => {
  if (typeof MutationObserver === 'undefined') return () => {}
  const mo = new MutationObserver(cb)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  return () => mo.disconnect()
}

export default function BkDateReelBasicDemo() {
  const labelId = useId()
  const [ctl] = useState(() => createDateReelController())
  const [initial] = useState(() => atDaysNine(1))
  const [value, setValue] = useState<string | null>(initial)
  const docLang = useSyncExternalStore(
    onLang,
    () => document.documentElement.lang || 'zh-CN',
    () => 'zh-CN',
  )
  const isEn = docLang.toLowerCase().startsWith('en')
  const when = value ? new Date(value) : null
  const formatted =
    when && !Number.isNaN(when.getTime())
      ? when.toLocaleString(isEn ? 'en-US' : 'zh-CN', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          hour: isEn ? 'numeric' : '2-digit',
          minute: '2-digit',
          hour12: isEn,
        })
      : ''

  return (
    <div className="flex min-h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-5">
      <span id={labelId} className="sr-only">
        {isEn ? 'Schedule time' : '定时发送时间'}
      </span>
      <BkGlassDateReel
        aria-labelledby={labelId}
        controller={ctl}
        defaultValue={initial}
        minuteStep={5}
        locale={isEn ? 'en-US' : 'zh-CN'}
        onValueChange={setValue}
      />
      <div className="flex flex-wrap justify-center gap-2">
        <BkGlassButton
          size="sm"
          material="tinted"
          style={{ background: '#f97316', color: '#ffffff' }}
          onClick={() => ctl.setValue(inAnHour())}
        >
          {isEn ? 'In an hour' : '一小时后'}
        </BkGlassButton>
        <BkGlassButton size="sm" material="clear" onClick={() => ctl.setValue(atDaysNine(1))}>
          {isEn ? 'Tomorrow, 9:00' : '明天 9:00'}
        </BkGlassButton>
        <BkGlassButton
          size="sm"
          material="tinted"
          style={{ background: '#9333ea', color: '#ffffff' }}
          onClick={() => ctl.setValue(atDaysNine(nextMondayOffset()))}
        >
          {isEn ? 'Monday, 9:00' : '下周一 9:00'}
        </BkGlassButton>
      </div>
      <p aria-live="polite" className="h-5 text-sm text-muted-foreground tabular-nums">
        {formatted}
      </p>
    </div>
  )
}
```

**适用场景**

- 近期定时任务与提醒排期（如 Blink 定时任务排程弹窗）、预约时段选择，以及配合 `mode="time"` 与 `minuteStep` 快速选整刻时间。
- 触控板与移动端手势操作，轻甩滚轮比逐位敲数字更顺手。

**不适用场景**

- 跨度几十年的出生年月日快速录入，直接用 `BkGlassInput` 键入更快。
- 需要直观对照星期几与整月格局的跨周排期，更适合日历网格视图。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/date-reel.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkGlassButton, BkGlassDateReel, createDateReelController } from '@/bkdesign'

export function SchedulePicker() {
  const [ctl] = useState(() => createDateReelController())
  const [value, setValue] = useState<string | null>('2026-12-13T09:00')

  return (
    <div className="flex flex-col items-center gap-4">
      <BkGlassDateReel
        controller={ctl}
        defaultValue="2026-12-13T09:00"
        minuteStep={5}
        onValueChange={setValue}
      />
      <BkGlassButton size="sm" onClick={() => ctl.setValue('2026-12-14T09:00')}>
        明天 9:00
      </BkGlassButton>
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `mode` | `'datetime' \| 'date' \| 'time'` | `'datetime'` | 展示列组合：日期+时间、纯日期或纯时间。 |
| `value / defaultValue / onValueChange` | `string \| null` | — | 受控或非受控 ISO 字符串（`"2026-12-13T09:00"` / `"2026-12-13"` / `"09:00"`），滚轮落定或键盘修改时触发回调。 |
| `min / max` | `string` | — | 最早与最晚有效 ISO 值；超出范围时中央高亮带文字变红（`data-invalid`），同时限定年份滚轮起止范围。 |
| `minuteStep` | `1 \| 5 \| 10 \| 15 \| 30` | `1` | 分钟滚轮的刻度步进，方向键与数字输入会自动对齐最近步进刻度。 |
| `hourCycle` | `12 \| 24` | — | 强制 12 小时或 24 小时制；缺省时自动跟随语言环境（中文默认 24h、英文默认 12h 带 AM/PM）。 |
| `locale` | `string` | — | 语言环境（控制列顺序、月份名称与时段文案），缺省跟随页面 `<html lang>`。 |
| `size` | `'md' \| 'sm'` | `'md'` | 滚筒尺寸档位：`md`（36px 行高，标准展示）与 `sm`（30px 行高，适合紧凑气泡弹窗）。 |
| `intro` | `boolean` | `true` | 首次进入视口时各列是否依次交错滚入亮相；气泡弹窗等即时场景建议传 `false`。 |
| `controller` | `DateReelController` | — | 由 `createDateReelController()` 创建的外部控制器，调用 `setValue()` 时各列按 70ms 交错平滑滚至目标值。 |
| `name / form / disabled / readOnly` | `Form props` | — | 支持隐藏表单字段同步提交 ISO 字符串与禁用/只读态。 |

## 无障碍与降级

每列独立提供 `role="spinbutton"`、`aria-valuenow` 与语义读屏值：`Tab` 切换列，`ArrowUp`/`ArrowDown` 与 `PageUp`/`PageDown`/`Home`/`End` 步进，支持直接键入数字（及 `a`/`p` 切换上下午）；开启 `prefers-reduced-motion` 时立即到位不做晃动。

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

# 分裂动作 (BkGlassSplitAction)

> 单颗入口按钮原地经 WebGL2 元球距离场拉丝分裂为多颗状态按钮、收起时反向回融的液态动作容器。

```tsx
import { useState } from 'react'

import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkGlassSplitAction } from '@/bkdesign/components/BkGlassSplitAction'
import { BkGlassSwap } from '@/bkdesign/lib/liquid-glass'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkSplitActionBasicDemo() {
  const [selecting, setSelecting] = useState(false)

  return (
    <GridBackdrop>
      <BkGlassSplitAction
        expanded={selecting}
        direction="left"
        aria-label="批量选择操作组"
        anchor={
          <BkGlassButton material="clear" size="lg" onClick={() => setSelecting((v) => !v)}>
            <BkGlassSwap>{selecting ? '取消' : '批量选择'}</BkGlassSwap>
          </BkGlassButton>
        }
      >
        <BkGlassButton material="clear" size="lg" onClick={() => setSelecting(false)}>
          归档 (3)
        </BkGlassButton>
        <BkGlassButton material="tinted" tone="danger" size="lg" onClick={() => setSelecting(false)}>
          删除所选
        </BkGlassButton>
      </BkGlassSplitAction>
    </GridBackdrop>
  )
}
```

**适用场景**

- 项目列表右上角「批量选择」原地分裂为「归档 + 删除所选 + 取消」，或行内二次确认。

**不适用场景**

- 主动作加右侧下拉菜单的触发组合，请直接使用 `BkGlassDropdownMenu` 或 `BkGlassButtonGroup` 组合。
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

## 无障碍与降级

收起卸载前自动锁定隐藏防止 1 帧残影，且卸载后不留隐藏可聚焦节点，键盘 Tab 顺序始终干净准确。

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

> 完全对齐 Blink 首页与对话流的多行富文本指令输入条（`.bk-composer.bk-glass--panel` + `BkPromptEditor`），含 `15px/28px` 两行呼吸正文、带图标 `@` 原子引用标签、左下 `32px` 附件与技能圆钮、模型选择与右下 `32px` 墨黑实心发送/转圈/停止圆钮。

```tsx
import { useEffect, useMemo, useState, type CSSProperties } from 'react'

import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { BkPromptEditor, type EditorPart } from '@/bkdesign/components/BkPromptEditor'
import { Icon } from '@/bkdesign/components/Icon'
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'

const ATOM = '@bkdesign '
const SKILL_ICON_SVG =
  '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.33 1.33 2.67 9.33h4.66l-.66 5.34 6.66-8H8.67l.66-5.34Z"/></svg>'

function parseParts(value: string): EditorPart[] {
  const idx = value.indexOf(ATOM)
  if (idx < 0) return [{ kind: 'text', text: value }]
  const out: EditorPart[] = []
  if (idx > 0) out.push({ kind: 'text', text: value.slice(0, idx) })
  out.push({
    kind: 'atom',
    token: ATOM,
    className: 'bk-ref-tag',
    html: `<span class="bk-ref-tag__chip"><span class="bk-ref-tag__icon">${SKILL_ICON_SVG}</span><span class="bk-ref-tag__label">@bkdesign 设计系统</span></span>`,
  })
  const rest = value.slice(idx + ATOM.length)
  if (rest) out.push({ kind: 'text', text: rest })
  return out
}

type SendPhase = 'idle' | 'sending' | 'running'

export default function BkPromptComposerBasicDemo() {
  const [text, setText] = useState('@bkdesign 帮我按液态玻璃规范生成组件预览面板')
  const [phase, setPhase] = useState<SendPhase>('idle')
  const parts = useMemo(() => parseParts(text), [text])
  const canSend = text.trim().length > 0

  useEffect(() => {
    if (phase !== 'sending') return
    const timer = window.setTimeout(() => setPhase('running'), 1100)
    return () => window.clearTimeout(timer)
  }, [phase])

  const handleSubmit = () => {
    if (phase === 'running') {
      setPhase('idle')
      bkGlassToast.show('已停止本次生成')
      return
    }
    if (!canSend || phase === 'sending') return
    setPhase('sending')
  }

  return (
    <div
      className="bk-composer bk-glass bk-glass--panel flex w-full max-w-[540px] flex-col gap-3 p-3"
      style={{ '--home-hero-prompt-line-height': '28px' } as CSSProperties}
    >
      <BkPromptEditor
        className="min-h-[56px] text-[15px] leading-[28px] text-foreground"
        ariaLabel="Blink 指令输入框"
        value={text}
        parts={parts}
        onChange={setText}
        placeholder="输入一句话交代任务，支持 @ 引用技能与文件…"
      />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BkIconBtn
            size="md"
            pill
            icon="plus-16"
            aria-label="添加附件"
            tooltip="添加本地文件或参考图"
            onClick={() => bkGlassToast.info('支持本地文件、截图与粘贴导入')}
          />
          <BkIconBtn
            size="md"
            pill
            icon="lightning"
            aria-label="调用技能"
            tooltip="插入 @bkdesign 原子引用"
            onClick={() => {
              if (!text.includes(ATOM)) setText(`${ATOM}${text}`)
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="bk-button bk-button--secondary inline-flex h-8 min-w-0 items-center gap-1.5 px-3 text-[12px]"
            onClick={() => bkGlassToast.show('当前模型：Blink 官方模型')}
          >
            <span>Blink Pro</span>
            <Icon name="chevron-down" size={12} />
          </button>

          <button
            type="button"
            className="bk-loading-circle-btn"
            disabled={phase === 'idle' && !canSend}
            aria-busy={phase === 'sending'}
            aria-label={phase === 'running' ? '停止生成' : phase === 'sending' ? '发送中' : '发送指令'}
            title={phase === 'running' ? '点击停止生成' : phase === 'sending' ? '正在发送…' : '发送指令'}
            onClick={handleSubmit}
          >
            {phase === 'sending' ? (
              <Icon name="spinner" size={16} />
            ) : phase === 'running' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
                <rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            ) : (
              <Icon name="hero-submit" size={16} />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
```

**适用场景**

- AI 智能体自然语言指令输入、支持 `@` 引用技能/文件/设计模版与剪贴板粘贴文件拦截。

**不适用场景**

- 普通单行表单字段（如用户名、搜索词），请用 `BkTextField` 或 `BkGlassInput`；附件缩略图瓦片见独立页「附件方瓦」。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/prompt-composer.json
```

## 用法

```tsx
import { useState } from 'react'
import { BkPromptEditor } from '@/bkdesign'

export function AgentComposer() {
  const [prompt, setPrompt] = useState('')
  return (
    <div className="bk-composer p-3">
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
| `onPasteFiles` | `(files: File[]) => boolean` | — | 拦截剪贴板粘贴图片或文件以便上层转为 `BkAttachmentTile`。 |
| `onCaretChange` | `(offset: number) => void` | — | 光标字符偏移实时回调，供 `@` 提及浮层精确计算查询前缀。 |

## 无障碍与降级

具备 `role="textbox"`、`aria-multiline="true"` 与占位符播报，原子标签在键盘退格与方向键移动时按单字符跨度无感越过。

Source: https://arise130315.github.io/bkdesign/docs/prompt-composer

---

# 附件方瓦 (BkAttachmentTile)

> 56×56 超椭圆文件与图片缩略图附件瓦片，内置扩展名角标、右上角独立移除圆钮与全局路径悬浮提示。

```tsx
import { useState } from 'react'

import { BkAttachmentTile } from '@/bkdesign/components/BkAttachmentTile'
import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'

const INITIAL_FILES = [
  { id: '1', kind: 'file' as const, label: 'md', name: 'AGENTS.md', path: '~/code/blink/AGENTS.md' },
  { id: '2', kind: 'file' as const, label: 'json', name: 'tokens.json', path: '~/code/bkdesign/tokens.json' },
  {
    id: '3',
    kind: 'image' as const,
    label: 'webp',
    name: 'skills-banner.webp',
    path: '~/code/bkdesign/public/page-banners/skills.webp',
    imageUrl: `${import.meta.env.BASE_URL}page-banners/skills.webp`,
  },
]

export default function BkAttachmentTileBasicDemo() {
  const [items, setItems] = useState(INITIAL_FILES)

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex min-h-[60px] flex-wrap items-center justify-center gap-3">
        {items.map((f) => (
          <BkAttachmentTile
            key={f.id}
            kind={f.kind}
            label={f.label}
            name={f.name}
            path={f.path}
            imageUrl={f.imageUrl}
            onRemove={() => setItems((prev) => prev.filter((x) => x.id !== f.id))}
          />
        ))}
      </div>
      {items.length < INITIAL_FILES.length ? (
        <BkGlassButton size="sm" onClick={() => setItems(INITIAL_FILES)}>
          恢复示例附件
        </BkGlassButton>
      ) : (
        <p className="text-caption text-muted-foreground">悬停瓦片查看完整路径提示，点击右上角移除</p>
      )}
    </div>
  )
}
```

**适用场景**

- 指令输入框上方待发送附件栏、消息气泡内的已上传文件或截图小瓦片。

**不适用场景**

- 项目画廊或模版库中需要展示标题与双行描述的大卡片，请使用 `BkCardFile`（见「卡片」）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/attachment-tile.json
```

## 用法

```tsx
import { BkAttachmentTile } from '@/bkdesign'

export function AttachmentRow() {
  return (
    <BkAttachmentTile
      kind="file"
      label="md"
      name="AGENTS.md"
      path="~/code/blink/AGENTS.md"
      onRemove={() => console.log('移除附件')}
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `kind` | `'image' \| 'file'` | — | 图片缩略图模式或普通文件扩展名模式。 |
| `label / name` | `string` | — | 文件扩展名短标签（如 `md`、`pdf`）与文件名。 |
| `path` | `string` | — | 悬停时由全局 `BkTooltipLayer` 展示的完整路径文本。 |
| `imageUrl` | `string \| null` | — | `kind="image"` 时的图片缩略图地址。 |
| `onRemove` | `() => void` | — | 传入后在瓦片右上角渲染独立可聚焦的移除按钮。 |

## 无障碍与降级

主体预览区与右上角移除钮分属独立可聚焦控件，移除钮自动携带多语言无障碍标签，读屏与纯键盘操作互不干扰。

Source: https://arise130315.github.io/bkdesign/docs/attachment-tile

---

# 点选项 (bk-choice)

> 智能体在对话流内向用户发起单选或多选拍板提问的无外描边点选项列表（`.bk-choice`）。

```tsx
import { useState } from 'react'

import { Icon } from '@/bkdesign/components/Icon'

const OPTIONS = [
  { id: 'zh', label: '简体中文优先 (默认)', desc: '根路径直接展示中文，页脚一键切换 English' },
  { id: 'sync', label: '主仓推送自动同步', desc: 'pre-push 钩子增量计算变更并自动追加更新日志' },
  { id: 'css', label: '全天候纯 CSS 降级兜底', desc: '无 WebGL2 或开启减弱透明度时保持 1:1 几何尺寸' },
]

export default function BkChoiceBasicDemo() {
  const [selected, setSelected] = useState('zh')

  return (
    <div className="w-full max-w-[420px]">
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
    </div>
  )
}
```

**适用场景**

- 智能体在对话流或引导流程中列出 2–5 个带一句话解释的方案供用户点选拍板。

**不适用场景**

- 设置表单中的普通布尔勾选请用 `BkCheckbox`；紧凑横向视图切换请用 `BkSegmentedControl`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/choice.json
```

## 用法

```tsx
<div className="bk-choice" role="radiogroup" aria-label="部署方式">
  <button type="button" role="radio" aria-checked="true" className="bk-choice__item">
    <span className="bk-choice__text">
      <span className="bk-choice__label">自动同步至 GitHub Pages</span>
      <span className="bk-choice__desc">每次推送主仓后自动增量构建</span>
    </span>
    <span className="bk-choice__check" aria-hidden>✓</span>
  </button>
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-choice` | `CSS BEM Container` | — | 垂直排布的点选项容器（搭配 `role="radiogroup"` 或 `role="group"`）。 |
| `.bk-choice__item` | `CSS BEM Row (aria-checked)` | — | 40px 最小高度点选行，样式直接绑定在 `aria-checked="true"` 真属性上。 |
| `.bk-choice__label / __desc` | `CSS BEM Elements` | — | 主选项标题与次级灰补充说明。 |
| `.bk-choice__check` | `CSS BEM Indicator` | — | 行尾选中态对勾圆指示器。 |

## 无障碍与降级

视觉选中态直接取自 `role="radio"` / `role="checkbox"` 的 `aria-checked` 真属性，从根源杜绝视觉态与读屏播报不一致。

Source: https://arise130315.github.io/bkdesign/docs/choice

---

# 表单字段组 (bk-field)

> 统一设置页与弹窗表单的纵排/横排双态字段编组（`.bk-field`），集中管理标题、必填星号、辅助提示与语义红报错。

```tsx
import { useState } from 'react'

import { BkSwitch } from '@/bkdesign/components/BkSwitch'
import { BkTextField } from '@/bkdesign/components/BkTextField'

export default function BkFieldBasicDemo() {
  const [repo, setRepo] = useState('arise130315/bkdesign')
  const [autoDeploy, setAutoDeploy] = useState(true)
  const hasSpace = repo.includes(' ')

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-5">
      <div className="bk-field">
        <label className="bk-field__label bk-field__label--required" htmlFor="bk-repo-field">
          开源仓库名称
        </label>
        <BkTextField id="bk-repo-field" value={repo} onChange={(e) => setRepo(e.target.value)} />
        {hasSpace ? (
          <span role="alert" className="bk-field__error">
            仓库路径不能包含空格
          </span>
        ) : (
          <span className="bk-field__hint">推送后由 GitHub Actions 自动构建静态站点</span>
        )}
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

- 设置面板、新建项目弹窗与连接器配置表单中的所有「标签 + 控件 + 说明/报错」编组。

**不适用场景**

- 不需要标题与辅助提示的独立搜索条或行内重命名框，直接渲染 `BkGlassSearch` 或 `BkTextField` 即可。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/field.json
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
| `.bk-field / .bk-field--row` | `CSS BEM` | — | 默认纵排（6px 间距）；叠 `--row` 切换为水平两端对齐开关行（12px 间距）。 |
| `.bk-field__label--required` | `CSS Modifier` | — | 自动追加语义错误色必填星号 ` *`。 |
| `.bk-field__hint` | `CSS Element` | — | 三级灰辅助说明文字。 |
| `.bk-field__error` | `CSS Element` | — | 语义红校验报错文字（配合 `role="alert"`）。 |

## 无障碍与降级

配合原生 `<label htmlFor>` 与错误行 `role="alert"`，让所有表单控件都具备明确的读屏名称与即时校验反馈。

Source: https://arise130315.github.io/bkdesign/docs/field

---

# 快捷键键帽 (bk-kbd)

> 用于菜单项、命令面板底栏与全局检索提示的 0.5px 细边微雕等宽快捷键键帽（`.bk-kbd`）。

```tsx
export default function BkKbdBasicDemo() {
  const shortcuts = [
    { label: '全局检索', keys: ['⌘', 'K'] },
    { label: '提交指令', keys: ['⌘', '↵'] },
    { label: '取消弹窗', keys: ['⌘', '.'] },
    { label: '切换网格', keys: ['⇧', 'G'] },
  ]

  return (
    <div className="grid w-full max-w-[380px] grid-cols-2 gap-3">
      {shortcuts.map((s) => (
        <div
          key={s.label}
          className="flex items-center justify-between rounded-xl border border-border bg-surface px-3.5 py-2.5 text-ui"
        >
          <span className="text-muted-foreground">{s.label}</span>
          <span className="inline-flex items-center gap-1">
            {s.keys.map((k) => (
              <kbd key={k} className="bk-kbd">
                {k}
              </kbd>
            ))}
          </span>
        </div>
      ))}
    </div>
  )
}
```

**适用场景**

- 快捷键列表、命令面板提示、按钮悬浮气泡或空态引导中的按键组合展示（如 `⌘` + `K`）。

**不适用场景**

- 普通代码标识符或命令行片段请用语义 `<code>`，不要套 `.bk-kbd` 键帽样式。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/kbd.json
```

## 用法

```tsx
<span className="inline-flex items-center gap-1">
  <kbd className="bk-kbd">⌘</kbd>
  <kbd className="bk-kbd">K</kbd>
</span>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-kbd` | `20px Keycap` | — | 标准 20px 高快捷键键帽。 |
| `.bk-kbd--sm` | `18px Compact Keycap` | — | 密集列表或行内小字旁的 18px 紧凑键帽。 |

## 无障碍与降级

始终使用 HTML 原生语义标签 `<kbd class="bk-kbd">`，让辅助技术准确识别其为键盘按键输入提示。

Source: https://arise130315.github.io/bkdesign/docs/kbd

---

# 悬浮提示 (BkTooltipLayer)

> 全站单例挂载、基于事件委托的视口防裁切悬浮提示层（`BkTooltipLayer` + `[data-tooltip]`）。

```tsx
import { BkGlassButton } from '@/bkdesign/components/BkGlassButton'
import { BkIconBtn } from '@/bkdesign/components/BkIconBtn'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkTooltipBasicDemo() {
  return (
    <GridBackdrop>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <BkGlassButton
          className="bk-tooltip"
          data-tooltip="上方弹出 · 贴近视口边缘时自动翻转防裁切"
          data-tooltip-placement="top"
        >
          上方提示
        </BkGlassButton>
        <BkGlassButton
          className="bk-tooltip"
          data-tooltip="下方弹出 · 支持鼠标悬停与键盘 Tab 聚焦"
          data-tooltip-placement="bottom"
        >
          下方提示
        </BkGlassButton>
        <BkIconBtn size="lg" pill icon="sparkles" aria-label="AI 辅助说明" tooltip="纯图标按钮内置防裁切悬浮提示" />
      </div>
    </GridBackdrop>
  )
}
```

**适用场景**

- 所有纯图标按钮（`BkIconBtn` 自动接入）、截断路径补充说明及快捷按钮的一句话短提示。

**不适用场景**

- 内含可点击按钮、输入框或多段图文的气泡浮层，请改用 `BkGlassPopover`（见「弹出框」）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/tooltip.json
```

## 用法

```tsx
// 根组件挂载一次 <BkTooltipLayer /> 后，任意元素声明 data-tooltip 即可：
<button
  type="button"
  className="bk-button bk-button--secondary bk-tooltip"
  data-tooltip="复制当前页面的 Markdown 规范"
  data-tooltip-placement="top"
>
  复制规范
</button>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `BkTooltipLayer` | `() => ReactPortal \| null` | — | 全局单例提示层组件，挂载在应用根部统一监听指针悬停与键盘聚焦。 |
| `data-tooltip` | `string` | — | 触发元素上声明的纯文本提示内容。 |
| `data-tooltip-placement` | `'top' \| 'bottom'` | `'top'` | 首选弹出方位，贴近视口上下边缘时自动翻转并做左右防溢出夹紧。 |

## 无障碍与降级

同时响应指针悬停与键盘 `:focus-visible`，按下 `Escape`、页面发生滚动或窗口失焦时立即收起，绝不残留遮挡界面。

Source: https://arise130315.github.io/bkdesign/docs/tooltip

---

# 浮动胶囊 (bk-floating-pill)

> 悬浮在长列表或画布边缘的圆角状态与快捷回跳胶囊（`.bk-floating-pill`），开启液态玻璃时自动升级为磨砂折射浮片。

```tsx
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'
import { Icon } from '@/bkdesign/components/Icon'
import { GridBackdrop } from '@/docs/stage-grid'

export default function BkFloatingPillBasicDemo() {
  return (
    <GridBackdrop>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="bk-floating-pill bk-floating-pill--interactive"
          onClick={() => bkGlassToast.show('已回到最新消息底部')}
        >
          <Icon name="arrow-down" size={14} />
          回到最新消息
        </button>
        <span className="bk-floating-pill bk-floating-pill--sm bk-floating-pill--warn">
          2 项组件待同步
        </span>
        <span className="bk-floating-pill bk-floating-pill--sm bk-floating-pill--error">
          离线预览中
        </span>
      </div>
    </GridBackdrop>
  )
}
```

**适用场景**

- 长对话流底部「回到最新消息 ↓」悬浮钮、画布角落实时同步/离线状态小胶囊。

**不适用场景**

- 常规页面主操作按钮请用 `BkGlassButton`；应用容器居中上方瞬态全局通知请用 `bkGlassToast`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/floating-pill.json
```

## 用法

```tsx
<button type="button" className="bk-floating-pill bk-floating-pill--interactive">
  回到最新消息 ↓
</button>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-floating-pill` | `CSS BEM Base` | — | 带浮起阴影与细描边的全圆角悬浮胶囊基类。 |
| `.bk-floating-pill--interactive` | `CSS Modifier` | — | 赋予悬停与按压反馈的可点击交互态。 |
| `.bk-floating-pill--sm` | `CSS Modifier` | — | 紧凑小号边缘状态胶囊。 |
| `.bk-floating-pill--warn / --error` | `CSS Modifier` | — | 橙色警示与红色异常语义态。 |

## 无障碍与降级

可点击胶囊采用原生 `<button>` 保留完整键盘焦点环；只读状态胶囊可配合 `role="status"` 播报状态变更。

Source: https://arise130315.github.io/bkdesign/docs/floating-pill

---

# 对话气泡 (bk-bubble)

> 智能体对话流中承接用户消息、紧凑追问与任务回执的平滑超椭圆消息气泡（`.bk-bubble`）。

```tsx
import { Icon } from '@/bkdesign/components/Icon'

export default function BkBubbleBasicDemo() {
  return (
    <div className="flex w-full max-w-[440px] flex-col items-end gap-2.5">
      <div className="bk-bubble">
        帮我把 Blink 的 bkdesign 设计系统做成实时同步的液态玻璃交互文档站
      </div>
      <div className="bk-bubble bk-bubble--compact">
        保持零第三方 UI 库依赖，所有颜色走语义令牌
      </div>
      <div className="bk-bubble bk-bubble--status">
        <Icon name="check-circle-16" size={16} />
        <span className="text-caption">已校验全部组件页面与双语注册表</span>
      </div>
    </div>
  )
}
```

**适用场景**

- 对话流右侧用户发送的自然语言消息、连续追问短句以及「已完成校验」等内联状态回执卡。

**不适用场景**

- 鼠标悬停才出现的控件说明请用 `BkTooltipLayer`（见「悬浮提示」）；可交互浮层面板请用 `BkGlassPopover`。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/bubble.json
```

## 用法

```tsx
<div className="bk-bubble">
  帮我按 BKDesign 规范检查当前页面的颜色令牌
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-bubble` | `CSS BEM Base` | — | 20px 平滑超椭圆圆角的标准用户对话气泡。 |
| `.bk-bubble--compact` | `CSS Modifier` | — | 16px 圆角、内距更紧凑的连续追问短气泡。 |
| `.bk-bubble--status` | `CSS Modifier` | — | 图标 + 单行说明的任务状态回执气泡。 |

## 无障碍与降级

遵循 `--bk-color-text-primary` 与气泡底色高对比度配对，长句自动折行不溢出，正文支持自由划选复制。

Source: https://arise130315.github.io/bkdesign/docs/bubble

---

# 提醒卡 (BkNotice)

> 承接面板与表单内块级异常、风险提醒与状态说明的通用卡片 `BkNotice`，以及单行轻量变体 `BkNoticeInline`。

```tsx
import { useState } from 'react'

import { BkNotice, BkNoticeInline } from '@/bkdesign/components/BkNotice'

export default function BkNoticeBasicDemo() {
  const [tone, setTone] = useState<'neutral' | 'warning' | 'error'>('warning')

  return (
    <div className="flex w-full max-w-[460px] flex-col gap-4">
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
      <BkNoticeInline tone="success">✓ 已连接 Blink 主仓 pre-push 实时同步管道</BkNoticeInline>
    </div>
  )
}
```

**适用场景**

- 设置页顶部授权异常提醒、连接器断连重试卡（`BkNotice`）与操作行旁的一句话连接状态（`BkNoticeInline`）。

**不适用场景**

- 几秒后可自动消失的操作成功反馈请用单行 `bkGlassToast`；列表无数据占位请用 `.bk-empty`（见「空状态」）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/notice.json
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
| `title / description` | `ReactNode` | — | 14px/22px 提示标题与 12px/20px 补充说明。 |
| `tone` | `'neutral' \| 'warning' \| 'error'` | `'neutral'` | 块级提醒卡语义色调（`BkNoticeInline` 额外支持 `success`）。 |
| `actions` | `ReactNode` | — | 右下角操作按钮插槽（组合 `.bk-button`）。 |
| `role` | `'status' \| 'alert'` | `'status'` | 无障碍播报级别：`alert` 自动绑定 `aria-live="assertive"`。 |

## 无障碍与降级

组件根据 `role` 自动输出 `aria-live="polite"` 或 `"assertive"`，操作区采用标准原生按钮保证键盘可达。

Source: https://arise130315.github.io/bkdesign/docs/notice

---

# 空状态 (bk-empty)

> 列表为空、检索无结果或侧栏暂无记录时的通用空状态骨架（`.bk-empty`），搭配透明底手绘主体插图与引导动作。

```tsx
import { bkGlassToast } from '@/bkdesign/components/BkGlassToaster'

export default function BkEmptyBasicDemo() {
  return (
    <div className="w-full max-w-[420px]">
      <div className="bk-empty rounded-2xl border border-border bg-surface">
        <img
          className="bk-empty__illustration"
          src={`${import.meta.env.BASE_URL}illustrations/empty-state/projects.png`}
          alt=""
        />
        <p className="bk-empty__title">暂无待处理的差异项</p>
        <p className="bk-empty__desc">Blink 主仓与 BKDesign 开源仓库处于完全对齐状态。</p>
        <div className="bk-empty__action">
          <button
            type="button"
            className="bk-button bk-button--secondary bk-button--sm"
            onClick={() => bkGlassToast.success('已完成组件库最新快照校验')}
          >
            立即检查更新
          </button>
        </div>
      </div>
    </div>
  )
}
```

**适用场景**

- 项目列表首次空白引导、搜索过滤零匹配提示、侧栏或弹窗内嵌列表暂无记录占位（`.bk-empty--sm`）。

**不适用场景**

- 接口报错或断网异常导致没拉到数据时，应使用带「重试」入口的 `BkNotice`（见「提醒卡」），不要伪装成空列表。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/empty.json
```

## 用法

```tsx
<div className="bk-empty">
  <img className="bk-empty__illustration" src="/illustrations/empty-state/projects.png" alt="" />
  <p className="bk-empty__title">还没有创建项目</p>
  <p className="bk-empty__desc">输入一句话交代任务，Blink 会在本机或云端帮你完成。</p>
  <div className="bk-empty__action">
    <button className="bk-button bk-button--primary bk-button--sm">新建项目</button>
  </div>
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-empty / .bk-empty--sm` | `CSS BEM Container` | — | 整页居中默认档与面板/侧栏内嵌紧凑档。 |
| `.bk-empty__illustration` | `CSS BEM Image` | — | 透明背景主体插图（自动在暗色主题下柔和适配亮度对比）。 |
| `.bk-empty__title / __desc / __action` | `CSS BEM Elements` | — | 主标题、辅助引导说明与底部单一行动按钮容器。 |

## 无障碍与降级

纯装饰空态插图统一设置 `alt=""`，避免屏幕阅读器朗读冗长图片文件名，把读屏焦点直接留给标题与行动按钮。

Source: https://arise130315.github.io/bkdesign/docs/empty

---

# 加载指示器 (BkLoading)

> Blink 完整加载体系：标志性双眼眨动加载器（`BkLoading`）、黑色圆环转圈加载器（`Spinner` / `CenteredLoader`）以及 32px 墨黑圆形转圈加载按钮（`.bk-loading-circle-btn`）。

```tsx
import { useState } from 'react'

import { BkLoading } from '@/bkdesign/components/BkLoading'
import { Icon } from '@/bkdesign/components/Icon'
import { Spinner } from '@/bkdesign/components/Loading'

type CircleBtnState = 'loading' | 'idle' | 'stop'

export default function BkLoadingBasicDemo() {
  const [btnState, setBtnState] = useState<CircleBtnState>('loading')

  const cycleBtn = () => {
    setBtnState((s) => (s === 'loading' ? 'stop' : s === 'stop' ? 'idle' : 'loading'))
  }

  return (
    <div className="flex w-full max-w-[560px] flex-col items-center gap-6">
      {/* 1. Blink 标志性双眼眨动加载 */}
      <div className="flex flex-wrap items-center justify-center gap-4">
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

      {/* 2. Blink 黑色转圈加载器与 32px 墨黑圆形加载按钮 */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
          <span className="bk-loading-spinner">
            <Spinner size={16} />
          </span>
          <span className="bk-loading-spinner">
            <Spinner size={24} />
          </span>
          <span className="text-caption text-muted-foreground">黑色转圈加载器 (Spinner)</span>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
          <button
            type="button"
            className="bk-loading-circle-btn"
            aria-busy={btnState === 'loading'}
            aria-label={btnState === 'loading' ? '加载中' : btnState === 'stop' ? '停止' : '发送'}
            title="点击切换：转圈加载 → 停止 → 待发送"
            onClick={cycleBtn}
          >
            {btnState === 'loading' ? (
              <Icon name="spinner" size={16} />
            ) : btnState === 'stop' ? (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden focusable="false">
                <rect x="3" y="3" width="10" height="10" rx="2" fill="currentColor" />
              </svg>
            ) : (
              <Icon name="hero-submit" size={16} />
            )}
          </button>
          <span className="text-caption text-muted-foreground">
            {btnState === 'loading'
              ? '黑色圆钮 · 转圈加载中（点击切换）'
              : btnState === 'stop'
                ? '黑色圆钮 · 运行可停止（点击切换）'
                : '黑色圆钮 · 待发送（点击切换）'}
          </span>
        </div>
      </div>
    </div>
  )
}
```

**适用场景**

- 工作区初始化、弹窗或卡片局部异步数据读取（白卡内传 `size="sm" tone="white"`）。
- 云端对话加载、技能运行环境准备弹窗与行内紧凑等待（`<Spinner size={16 | 24} />` 或 `<CenteredLoader variant="spinner" />`）。
- 指令发送中或运行态的 32px 墨黑圆钮转圈与停止切换（`.bk-loading-circle-btn` + `SendGlyph`）。

**不适用场景**

- 需要水滴融合微交互的普通提交按钮请用 `BkGlassActionButton`；智能体对话流的多步执行明细请用 `StepBar`（见「过程步骤条」）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/loading.json
```

## 用法

```tsx
import { BkLoading, Spinner, CenteredLoader } from '@/bkdesign'

export function Loaders() {
  return (
    <div className="flex items-center gap-6">
      <BkLoading label="正在读取配置…" size="sm" tone="white" />
      <span className="bk-loading-spinner">
        <Spinner size={24} />
      </span>
      <CenteredLoader variant="spinner" label="正在打开云端预览…" />
    </div>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label / size / tone (BkLoading)` | `string / 'sm' / 'white' \| 'dark'` | — | 双眼眨动加载器文案、34px/24px 尺寸档与浅灰/白卡/深色底对比预设。 |
| `size (Spinner)` | `number` | `14` | 黑色圆环转圈加载器的像素尺寸（常用 `14`、`16`、`18`、`24`），自动跟随主题主色翻转。 |
| `variant / delayMs (CenteredLoader)` | `'eyes' \| 'spinner' / number` | `'eyes' / 1000` | 延时显形防快请求闪烁的居中加载器，支持 `eyes` 双眼与 `spinner` 黑色转圈两档。 |
| `.bk-loading-circle-btn / SendGlyph` | `32px Circular Button` | — | Blink 标志性 32px 墨黑圆形发送/加载/停止按钮，发送中延时 0.6s 转为白色转圈。 |

## 无障碍与降级

加载器自带 `role="status"` 与 `aria-live="polite"`，圆钮在加载中标 `aria-busy="true"`；系统开启 `prefers-reduced-motion` 时旋转与眨眼动画自动停驻。

Source: https://arise130315.github.io/bkdesign/docs/loading

---

# 过程步骤条 (StepBar)

> 智能体对话流中展示工具调用、代码读写与构建进度的可折叠扫光步骤条 `StepBar`。

```tsx
import { useState } from 'react'

import { Icon } from '@/bkdesign/components/Icon'
import { StepBar } from '@/bkdesign/components/StepBar'

export default function BkStepBarBasicDemo() {
  const [open, setOpen] = useState(true)
  const [executing, setExecuting] = useState(true)

  return (
    <div className="w-full max-w-[460px] rounded-2xl border border-border bg-surface px-4 py-3.5">
      <div className="mb-2.5 flex items-center justify-between">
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
        label={executing ? '正在同步 Bk* 组件与语义样式表…' : '已完成 BKDesign 组件快照同步'}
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
  )
}
```

**适用场景**

- AI 智能体执行阶段的工具调用行、测试运行实时日志折叠块、同步流水线分步回执。

**不适用场景**

- 常规静态帮助文档或 FAQ 问答折叠列表，请使用液态玻璃手风琴 `BkGlassAccordion`（见「手风琴」）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/step-bar.json
```

## 用法

```tsx
import { useState } from 'react'
import { StepBar } from '@/bkdesign'

export function AgentStep() {
  const [open, setOpen] = useState(false)
  return (
    <StepBar label="运行样式令牌守卫" executing open={open} onToggle={() => setOpen(!open)}>
      <pre>✓ 0 hardcoded hex colors</pre>
    </StepBar>
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `label` | `string` | — | 单行步骤摘要标题。 |
| `icon` | `ReactNode` | — | 前置 16px 语义图标节点。 |
| `executing` | `boolean` | `false` | 为 `true` 时开启标题流光扫过动效。 |
| `open / onToggle` | `boolean / () => void` | — | 控制下方明细日志面板的展开与收起。 |

## 无障碍与降级

触发行采用原生 `<button aria-expanded>`，折叠态对明细区施加 `visibility: hidden` 防止隐藏链接或代码框抢走 Tab 焦点。

Source: https://arise130315.github.io/bkdesign/docs/step-bar

---

# 面板 (bk-panel / bk-section-head)

> 设置页、详情侧栏与内嵌代码块使用的非卡片结构化分组面板（`.bk-panel`）与标准分区标题行（`.bk-section-head`）。

```tsx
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
```

**适用场景**

- 设置分组容器（`.bk-panel`）、弹窗内次级信息块（`.bk-panel--inset`）、等宽命令块（`.bk-panel--code`）与分区头（`.bk-section-head`）。

**不适用场景**

- 叠加在彩色背景上的折射焦点卡请用 `BkGlassCard`；画布底部悬浮图标工具条统一使用 `BkGlassButtonGroup`（见「按钮组」）。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/panel.json
```

## 用法

```tsx
<div className="bk-panel">
  <div className="bk-panel__head">
    <h3 className="bk-panel__title">同步命令</h3>
  </div>
  <div className="bk-panel__body">
    <div className="bk-panel bk-panel--inset bk-panel--code">pnpm run sync:bkdesign</div>
  </div>
</div>
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `.bk-panel (--lg / --inset / --code)` | `CSS BEM Container` | — | 带 `__head`、`__body`、`__foot` 插槽的结构化面板，支持大圆角、内嵌浅底与等宽代码态。 |
| `.bk-section-head` | `CSS BEM Header` | — | 左「标题 + 说明」右「不折行动作组」的标准分区头布局。 |

## 无障碍与降级

保持语义 `<section>` 与标题层级（`h2`/`h3`），内嵌代码面板保留高对比度文本选区与键盘横向滚动可读性。

Source: https://arise130315.github.io/bkdesign/docs/panel

---

# 入口横幅 (EntryFeatureBanner)

> 技能库、外部连接器、定时自动化等一级功能入口页顶部的柔光玻璃主题横幅 `EntryFeatureBanner`。

```tsx
import { useState } from 'react'

import { EntryFeatureBanner } from '@/bkdesign/components/EntryFeatureBanner'

const KINDS = [
  {
    kind: 'skills' as const,
    title: '开源技能宿主',
    description: '声明能力契约与运行期真门，让有价值的技能在本地可预期跑通。',
    img: 'skills.webp',
  },
  {
    kind: 'connectors' as const,
    title: '外部应用连接器',
    description: '严格分离平台说明与第三方业务参数，统一遵循工作区权限档位。',
    img: 'connectors.webp',
  },
]

export default function BkFeatureBannerBasicDemo() {
  const [idx, setIdx] = useState(0)
  const item = KINDS[idx]!

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-4">
      <div className="w-full">
        <EntryFeatureBanner
          kind={item.kind}
          title={item.title}
          description={item.description}
          imageSrc={`${import.meta.env.BASE_URL}page-banners/${item.img}`}
        />
      </div>
      <button
        type="button"
        className="bk-button bk-button--secondary bk-button--sm"
        onClick={() => setIdx((i) => (i + 1) % KINDS.length)}
      >
        切换入口横幅主题
      </button>
    </div>
  )
}
```

**适用场景**

- 一级导航功能页（技能宿主、连接器目录、定时任务中心）顶部的能力定位与价值说明横幅。

**不适用场景**

- 需要用户处理风险或报错的系统通知，请改用 `BkNotice`（见「提醒卡」），不要做成装饰横幅。

## 安装

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/feature-banner.json
```

## 用法

```tsx
import { EntryFeatureBanner } from '@/bkdesign'

export function SkillsHero() {
  return (
    <EntryFeatureBanner
      kind="skills"
      title="开源技能宿主"
      description="声明能力契约与运行期真门，让有价值的技能在本地可预期跑通。"
      imageSrc="/page-banners/skills.webp"
    />
  )
}
```

## API 参考

| 属性 (Prop) | 类型 (Type) | 默认值 | 说明 |
| --- | --- | --- | --- |
| `kind` | `'skills' \| 'connectors' \| 'automations'` | — | 决定横幅柔光主题色相的功能域类型。 |
| `title / description` | `ReactNode` | — | 横幅左侧主标题与一句话价值说明。 |
| `imageSrc` | `string` | — | 右侧主题插图资源地址。 |
| `actions` | `ReactNode` | — | 可选的操作入口按钮插槽。 |

## 无障碍与降级

采用语义 `<section aria-label>` 包裹标题与说明，右侧纯装饰插图标记 `aria-hidden="true"` 不干扰读屏顺序。

Source: https://arise130315.github.io/bkdesign/docs/feature-banner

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
