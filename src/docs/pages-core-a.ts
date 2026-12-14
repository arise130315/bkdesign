import { bi, componentBlocks, type DocPage } from './types'

export const CORE_PAGES_A: DocPage[] = [
  {
    slug: 'button',
    group: 'components',
    title: bi('按钮', 'Button'),
    name: 'BkGlassButton / BkIconBtn',
    verb: bi('按压 · Press', 'Press'),
    description: bi(
      '在指针下微膨并实时折射底纹的清透/染色液态玻璃按钮（`BkGlassButton`）、圆形纯图标按钮（`BkIconBtn` + 200+ 内置 `Icon`）与工作区 `.bk-button` 按钮体系。',
      'Clear and tinted Liquid Glass buttons (`BkGlassButton`), circular icon-only buttons (`BkIconBtn` + 200+ `Icon` glyphs) and `.bk-button` workspace buttons.',
    ),
    signature: bi(
      '指针悬停时玻璃体微膨并亮起 1.24× 跟随流光，按住拖离呈橡胶回弹；纯图标钮入组自动消隐内层透镜。',
      'Swells under the pointer with 1.24× cursor-following rim light and rubber-band snapback; icon buttons suppress nested lenses inside groups.',
    ),
    hero: 'bk-button-clear',
    blocks: componentBlocks({
      item: 'button',
      use: [
        bi('需要承载真实光学焦点的主行动点、悬浮播放钮、带前置/后置图标按钮（`BkGlassButton`）。', 'Primary focal actions, floating media controls and leading/trailing icon buttons (`BkGlassButton`).'),
        bi('纯图标快捷按钮（`BkIconBtn`，内置防裁切悬浮提示，独立为圆形液态玻璃、入组自动去嵌套）、分类筛选切换条（`BkGlassButton` 切 `clear` ↔ `tinted`）及常规工作区 `.bk-button`。', 'Icon-only triggers (`BkIconBtn` with built-in tooltip), category filter toggles (`BkGlassButton` `clear` ↔ `tinted`) and standard workspace `.bk-button` actions.'),
      ],
      avoid: [
        bi('需要等待异步请求并以内联水滴合并反馈结果时，请改用 `BkGlassActionButton`。', 'Async tasks that need droplet-merge loading and completion states—use `BkGlassActionButton`.'),
        bi('多个紧密关联的工具按钮并排时，请放进 `BkGlassButtonGroup` 共享同一块玻璃体。', 'Adjacent related toolbar actions—group them inside `BkGlassButtonGroup` instead.'),
      ],
      usage: `import { BkGlassButton, BkIconBtn } from '@/bkdesign'

export function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <BkGlassButton material="tinted" tone="brand" size="lg">
        保存更改
      </BkGlassButton>
      <BkIconBtn size="lg" pill icon="plus" aria-label="新建项目" tooltip="新建项目" />
    </div>
  )
}`,
      extraDemos: [
        {
          id: 'bk-button-props',
          title: bi('每个属性，并排摆放', 'Every prop, side by side'),
        },
        {
          id: 'bk-button-variants',
          title: bi('工作区 .bk-button 语义按钮体系', 'Workspace .bk-button semantic variants'),
        },
      ],
      props: [
        { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: bi('`clear` 折射背后的页面底纹；`tinted` 融合品牌色、危险色或按钮自身背景色。', '`clear` refracts the backdrop; `tinted` blends brand, danger or custom background pigment into the glass.') },
        { name: 'tone', type: "'default' | 'brand' | 'danger'", default: "'default'", description: bi('染色语义色调，配合 `material="tinted"` 强化主操作或高危警示。', 'Semantic pigment tone when `material="tinted"`.') },
        { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: bi('四档尺寸：`sm`、`md`、`lg`、`xl`。', 'Four size tiers: `sm`, `md`, `lg` and `xl`.') },
        { name: 'tint', type: 'number', description: bi('清透玻璃染色浓度（`0` 完全清澈透底 ～ `1` 完全遮盖底纹）。', 'Clear glass tint opacity from `0` (pure glass) to `1` (opaque).') },
        { name: 'icon / iconPosition', type: "ReactNode / 'start' | 'end'", default: "undefined / 'end'", description: bi('前置或后置图标节点，切换时自动附带 `BkGlassSwap` 柔化过渡。', 'Leading or trailing icon wrapped in `BkGlassSwap` for smooth state transitions.') },
        { name: 'pull', type: 'boolean', default: 'true', description: bi('按住拖离时是否跟随指针产生橡胶拉伸回弹；`false` 保持原位不动。', 'Rubber-band pointer pull when held and dragged (`false` keeps the button in place).') },
        { name: 'icon / tooltip / pill (BkIconBtn)', type: 'IconName / string / boolean', description: bi('纯图标按钮 `BkIconBtn` 必填 `aria-label` 与悬浮提示，支持 200+ 内置 `Icon` 矢量图标与 `pill` 正圆胶囊形态。', 'Icon-only `BkIconBtn` props with 200+ built-in `Icon` glyphs, viewport-clamped tooltip and circular `pill` mode.') },
      ],
      a11y: bi(
        '`BkGlassButton` 与 `BkIconBtn` 底层均为原生 `<button>`：`BkIconBtn` 在类型层强制要求 `aria-label` 并自动把提示交给全局防裁切 `BkTooltipLayer`；开启 `prefers-reduced-motion` 或 `data-bk-glass="off"` 时自动停用微膨弹簧。',
        'Both `BkGlassButton` and `BkIconBtn` render native `<button>` elements (`BkIconBtn` enforces `aria-label` + viewport-clamped tooltip); springs pause automatically under `prefers-reduced-motion` or `data-bk-glass="off"`.',
      ),
    }),
  },
  {
    slug: 'action-button',
    group: 'components',
    title: bi('操作按钮', 'Action Button'),
    name: 'BkGlassActionButton',
    verb: bi('融合 · Merge', 'Merge'),
    description: bi(
      '末端悬浮独立箭头水滴的异步操作按钮：点击瞬间水滴融进主按钮并切换等待、完成与失败态。',
      'An async action button with a detached arrow droplet that melts into the main capsule on press to report pending, success and error states.',
    ),
    signature: bi(
      '右侧箭头作为独立液态水滴伴随；按下时经元球距离场拉丝融回主体。',
      'Its trailing arrow floats as a separate glass droplet and coalesces into the body when pressed.',
    ),
    hero: 'bk-action-button-basic',
    blocks: componentBlocks({
      item: 'action-button',
      use: [
        bi('提交发布、同步配置、发送邀请等需要明确展示「执行中 → 已完成」闭环的异步操作。', 'Deployments, config syncs or invites that need inline pending-to-complete feedback.'),
        bi('配合 `sweep` 属性在异步任务成功时直接掀起整页色散波浪转场。', 'Pairing with `sweep` so completion turns the whole screen behind a color wave.'),
      ],
      avoid: [
        bi('瞬时完成的普通跳转或开关切换，使用常规 `BkGlassButton` 更轻巧。', 'Instant synchronous clicks or navigation links—use `BkGlassButton` instead.'),
        bi('不可逆的高危破坏性操作（如删库、清空线上环境），建议改用 `BkGlassSlideToConfirm`。', 'Irreversible destructive actions where accidental clicks are costly—use `BkGlassSlideToConfirm`.'),
      ],
      usage: `import { BkGlassActionButton } from '@/bkdesign'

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
}`,
      props: [
        { name: 'onAction', type: '() => unknown | Promise<unknown>', description: bi('点击触发的异步或同步回调；返回 Promise 时自动进入 `pending` 并在 resolve/reject 后切至结果态。', 'Callback invoked on press; returning a Promise drives `pending`, `success` and `error` automatically.') },
        { name: 'pendingLabel', type: 'ReactNode', default: "'处理中…'", description: bi('水滴融入主体期间显示的等待文案。', 'Label shown while the Promise is in flight.') },
        { name: 'successLabel', type: 'ReactNode', default: "'已完成'", description: bi('异步调用成功后的确认文案。', 'Label shown when `onAction` resolves.') },
        { name: 'errorLabel', type: 'ReactNode', default: "'重试'", description: bi('异步调用抛出异常时的错误提示文案。', 'Label shown when `onAction` rejects.') },
        { name: 'resetAfter', type: 'number', default: '0', description: bi('成功后自动重置回初始水滴分离态的毫秒数（`0` 表示保持完成态）。', 'Milliseconds before resetting back to idle (`0` keeps the completed state).') },
        { name: 'sweep', type: 'boolean | SweepOptions', description: bi('成功瞬间是否从按钮位置发起 `sweepPage` 整页色浪转场。', 'Triggers a `sweepPage` color wave originating from the button upon success.') },
      ],
      a11y: bi(
        '执行期间自动设置 `aria-busy="true"` 并锁定重入点击，状态文案通过无障碍实时区域播报，无需额外浮层即可让读屏用户知晓任务进展。',
        'Sets `aria-busy="true"` while running, prevents duplicate submissions and announces state transitions cleanly to assistive technologies.',
      ),
    }),
  },
  {
    slug: 'tabs',
    group: 'components',
    title: bi('标签页', 'Tabs'),
    name: 'BkSegmentedControl',
    verb: bi('滑行 · Travel', 'Travel'),
    description: bi(
      '选中态化作清澈放大透镜在选项间膨胀滑行的分段控制器，搭配 `BkTabWidget` 底部细线计数筛选条。',
      'A segmented control whose active selection travels between options as a magnifying glass lens, paired with `BkTabWidget` underline filter tabs.',
    ),
    signature: bi(
      '点击或按住拖选时，选中滑块浮起放大（+12% 宽 / +35% 高）并实时折射途经的文字与图标。',
      'The active thumb lifts into a magnifying lens (+12% W / +35% H) that refracts labels as it glides across segments.',
    ),
    hero: 'bk-tabs-basic',
    blocks: componentBlocks({
      item: 'tabs',
      use: [
        bi('2–5 个互斥视图、终端预览档位或属性面板模式切换（`BkSegmentedControl`）。', 'Switching between 2–5 mutually exclusive views, device modes or inspector panels (`BkSegmentedControl`).'),
        bi('带实时数量徽标的列表分类筛选（如「全部 34 / 液态玻璃 22」，使用 `BkTabWidget`）。', 'Category filter bars with item counts and overflow edge-fades (`BkTabWidget`).'),
      ],
      avoid: [
        bi('超过 6 个选项的下拉枚举选择，请改用 `BkGlassSelect`。', 'Choosing one value out of 6+ options—use `BkGlassSelect` instead.'),
        bi('触发一次性命令而非切换当前视图的操作组，请改用 `BkGlassButtonGroup`。', 'Triggering one-shot commands rather than switching active state—use `BkGlassButtonGroup`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      extraDemos: [
        {
          id: 'bk-tabs-icons',
          title: bi('图文混排与纯图标分段', 'Icon + label and icon-only segments'),
        },
      ],
      props: [
        { name: 'value', type: 'string', description: bi('当前选中项的稳定标识（受控属性）。', 'Currently selected option value (controlled).') },
        { name: 'options', type: 'BkSegmentedControlOption[]', description: bi('分段列表，每项支持 `value`、`label`、`icon`、`disabled` 与 `title`。', 'Segment definitions supporting `value`, `label`, `icon`, `disabled` and `title`.') },
        { name: 'onChange', type: '(value: string) => void', description: bi('点击、键盘方向键或指针拖拽落定新分段时触发。', 'Called when click, arrow keys or pointer drag selects a new segment.') },
        { name: 'ariaLabel', type: 'string', description: bi('必填分组无障碍名称。', 'Required accessible group label.') },
        { name: 'items (BkTabWidget)', type: 'BkTabWidgetItem[]', description: bi('下划线标签条数据项，支持可选 `count` 计数徽标与横向溢出渐隐。', 'Underline tab items with optional `count` badges and automatic scroll edge-fades.') },
      ],
      a11y: bi(
        '遵循 WAI-ARIA 单选分段与选项卡键盘约定：支持左右方向键循环焦点、纯图标段自动回退 `title` 作为读屏标签，横向窄容器下自动压缩防截断。',
        'Supports Left/Right arrow navigation, uses `title` as accessible name for icon-only segments, and falls back to a smooth CSS pill when WebGL2 is off.',
      ),
    }),
  },
  {
    slug: 'badge',
    group: 'components',
    title: bi('徽章与标签', 'Badge & Tag'),
    name: 'BkGlassBadge',
    verb: bi('流动 · Flow', 'Flow'),
    description: bi(
      '统一归类的标识与标签家族：流光折射透镜徽章（`BkGlassBadge`）、六色语义状态标签（`BkStatus`）、静态/可移除信息标签（`.bk-chip`）及富文本内联引用标签（`.bk-ref-tag`）。',
      'Unified badges and tags: curved-lens `BkGlassBadge`, 6-tone `BkStatus`, static/removable `.bk-chip` labels and inline `.bk-ref-tag` mentions.',
    ),
    signature: bi(
      '流光徽章文字沿玻璃弧面折射流动；语义状态、版本标签、可移除上下文标签与 `@` 引用胶囊在一套令牌体系下视觉齐平。',
      'Flowing curved-lens badges paired with semantic status tags, static/removable chips and brand-tinted `@` reference pills.',
    ),
    hero: 'bk-badge-basic',
    blocks: componentBlocks({
      item: 'badge',
      use: [
        bi('版本发布头条、Hero 顶部新特性公告条（`BkGlassBadge`）。', 'Release callouts and hero announcement pills (`BkGlassBadge`).'),
        bi('列表中明确汇报「已通过 / 待验收 / 校验失败 / 数量标记」等语义事实（`BkStatus`）。', 'Reporting factual status (`success`, `info`, `warning`, `error`, `brand`, `neutral`) via `BkStatus`.'),
        bi('只读版本号/能力标记（`.bk-chip--static` / `--compact`）、可移除上下文标签（`.bk-chip--removable`）与指令流 `@技能` 引用胶囊（`.bk-ref-tag`）。', 'Static version/capability tags (`.bk-chip--static`), removable context tags and inline `@` mention pills (`.bk-ref-tag`).'),
      ],
      avoid: [
        bi('可点击切换分类的筛选条，请直接使用按钮家族（`BkGlassButton` 切换 `clear` ↔ `tinted`），避免与按钮重复造件。', 'Clickable category filter bars—use `BkGlassButton` (`clear` ↔ `tinted`) instead.'),
        bi('整段多行异常说明与操作入口，请改用块级提醒卡 `BkNotice`。', 'Multi-line warnings or error blocks with action buttons—use `BkNotice`.'),
      ],
      usage: `import { BkGlassBadge, BkStatus } from '@/bkdesign'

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
}`,
      props: [
        { name: 'children (BkGlassBadge)', type: 'string', description: bi('`BkGlassBadge` 内循环流淌的纯文本内容（同时输出隐藏读屏节点避免重复朗读）。', 'Text string flowing inside `BkGlassBadge` (mirrored once for screen readers).') },
        { name: 'speed (BkGlassBadge)', type: 'number', default: '0.4', description: bi('静止态每秒滚动循环速率；指针悬停时自动平滑加速。', 'Idle cycles per second; smoothly accelerates while hovered.') },
        { name: 'tone / dot (BkStatus)', type: "'success' | 'info' | 'warning' | 'error' | 'brand' | 'neutral'", description: bi('`BkStatus` 的六档标准语义状态色与可选前缀语义圆点。', 'Six semantic status tones and optional leading dot on `BkStatus`.') },
        { name: '.bk-chip--static / --compact / --removable', type: 'CSS BEM Class', description: bi('24px 只读标签、20px 超椭圆紧凑标签与带移除钮的上下文标签。', '24px static tag, 20px compact superellipse tag and removable context tag.') },
        { name: '.bk-ref-tag', type: 'CSS BEM Class', description: bi('24px 高、8px 圆角的品牌浅蓝内联引用胶囊，供指令框与对话气泡复用。', '24px brand-tinted inline mention pill shared by composer and chat bubbles.') },
      ],
      a11y: bi(
        '`BkGlassBadge` 将动画画布设为 `aria-hidden` 并提供单一静态 `.bk-sr-only` 文本；可移除标签的关闭按钮具备清晰 `aria-label` 与键盘焦点环，系统开启 `prefers-reduced-motion` 时跑马灯自动定格。',
        'Exposes a single static `.bk-sr-only` label for `BkGlassBadge`, accessible close buttons on removable tags and automatic pause under `prefers-reduced-motion`.',
      ),
    }),
  },
  {
    slug: 'slide-to-confirm',
    group: 'components',
    title: bi('滑动确认', 'Slide to Confirm'),
    name: 'BkGlassSlideToConfirm',
    verb: bi('拖拽 · Drag', 'Drag'),
    description: bi(
      '将清透液态玻璃滑块拖至轨道尽头才触发执行的防误触确认条，支持页面随拖拽倾侧与色浪衔接。',
      'A deliberate confirmation track whose clear glass thumb must be dragged to the end, supporting page-lean feedback and sweep transitions.',
    ),
    signature: bi(
      '拖动滑块跨越 86% 行程阈值才提交，配合 `pullPage` 让整张页面随手势轻倾蓄力。',
      'Requires an intentional 86% drag travel while `pullPage` leans the surrounding screen toward the thumb.',
    ),
    hero: 'bk-slide-confirm-basic',
    blocks: componentBlocks({
      item: 'slide-to-confirm',
      use: [
        bi('生产环境部署、正式发版、不可逆删除或首屏沉浸式进入仪式（如本站首页「滑动开始探索」）。', 'Production deploys, irreversible deletions or ceremonial entry triggers (like this site’s hero).'),
      ],
      avoid: [
        bi('高频日常保存或表单提交——频繁拖拽会增加操作负担，请用 `BkGlassButton` 或 `BkGlassActionButton`。', 'Routine saves or frequent form submits where dragging adds friction—use `BkGlassButton`.'),
      ],
      usage: `import { BkGlassSlideToConfirm } from '@/bkdesign'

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
}`,
      props: [
        { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: bi('轨道尺寸：`sm` 40px、`md` 48px、`lg` 56px、`xl` 96px（配 88px 正圆液态玻璃球，首页与仪式确认标准档）。', 'Track height tier: `sm` 40px, `md` 48px, `lg` 56px, `xl` 96px (88px Blink Liquid Glass orb).') },
        { name: 'fill', type: 'boolean', default: 'true', description: bi('拖拽途中是否拉出实色填充带；`false` 保持无描边柔雾胶囊槽并仅折射轨道扫光文字。', 'Draws a colored progress fill behind the thumb (`false` keeps the bare matte capsule track).') },
        { name: 'mirror', type: 'boolean', default: 'false', description: bi('开启后圆形玻璃滑块边缘会反射周围环境色彩。', 'Allows the circular Liquid Glass thumb rim to mirror surrounding colors.') },
        { name: 'onConfirm', type: '() => unknown | Promise<unknown>', description: bi('滑块拖过确认阈值（或轻拂/键盘确认）时执行的回调。', 'Executed once the thumb crosses the threshold, flicks past velocity or confirms via keyboard.') },
        { name: 'label / pendingLabel / successLabel', type: 'ReactNode', description: bi('静止扫光引导文案、异步等待文案与完成确认文案。', 'Shimmering idle prompt, pending copy and completion copy.') },
        { name: 'resetAfter', type: 'number', default: '0', description: bi('完成后自动弹回起点的延迟毫秒数。', 'Auto-reset delay in ms (`0` stays confirmed).') },
      ],
      a11y: bi(
        '滑块具备 `role="slider"` 与完整 `aria-valuenow` 进度播报；不方便拖拽的键盘用户可直接聚焦滑块后按 `Enter` 或 `ArrowRight` 完成确认。',
        'Exposes `role="slider"` with `aria-valuenow` and full keyboard confirmation via `Enter` or `ArrowRight` without requiring pointer drag.',
      ),
    }),
  },
  {
    slug: 'card',
    group: 'components',
    title: bi('卡片', 'Card'),
    name: 'BkGlassCard',
    verb: bi('承载 · Hold', 'Hold'),
    description: bi(
      '显式按需用于色彩/渐变/画布背景的 WebGL2 径向折射焦点卡（`BkGlassCard`），以及默认走纯 CSS 白玻璃的工作区标准网格/模版卡（`.bk-card` / `BkCardFile`）。',
      'An opt-in WebGL2 focal card (`BkGlassCard`) for colorful backdrops, paired with Blink’s pure-CSS white-glass workspace grid card (`.bk-card` / `BkCardFile`).',
    ),
    signature: bi(
      '常规列表卡（`.bk-card` / `BkCardFile`）走纯 CSS 零 WebGL2 负载；仅彩色背景上的焦点卡显式使用 `BkGlassCard` 享 6.5% 径向折射与 3px 柔雾磨砂。',
      'Standard list/grid cards (`.bk-card` / `BkCardFile`) stay pure CSS with 0 WebGL2 cost; opt into `BkGlassCard` only on colorful art for a 6.5% radial rim and 3px frost.',
    ),
    hero: 'bk-card-basic',
    blocks: componentBlocks({
      item: 'card',
      use: [
        bi('悬浮在渐变海报、动态封面、画布网格之上的少数焦点信息卡（显式使用 `BkGlassCard`）。', 'A few focal callout cards resting over gradients, cover art or interactive canvases (opt-in `BkGlassCard`).'),
        bi('工作区项目网格、技能库与模版画廊中的常规内容卡（`.bk-card` / `BkCardFile`，纯 CSS `bk-glass.css` 渲染，零 WebGL2 与 DOM 快照开销）。', 'Workspace project grids, skill libraries and template galleries (`.bk-card` / `BkCardFile`, pure CSS `bk-glass.css`, zero WebGL2 or DOM snapshot cost).'),
      ],
      avoid: [
        bi('平底纯色网格与长列表（项目页、技能库、设置页）不要批量挂载 WebGL2 `clear` 折射——纯色底无折射收益且徒增快照与显存成本，请直接使用纯 CSS `.bk-card` / `BkCardFile`。', 'Do not bulk-attach WebGL2 `clear` refraction to flat-ground grids or lists (projects, skills, settings)—use pure CSS `.bk-card` / `BkCardFile` instead.'),
        bi('平底纯白/纯黑页面上的大段设置表单请用 `.bk-panel`。', 'Plain flat-background settings sections—use `.bk-panel` rather than wrapping long forms in glass.'),
      ],
      usage: `import { BkGlassCard } from '@/bkdesign'

export function FeatureCard() {
  return (
    <BkGlassCard className="max-w-xs p-5">
      <h3 className="font-semibold">液态折射焦点卡</h3>
      <p className="mt-1 text-sm opacity-80">边缘实时折射背景色彩，中心保持清晰对比度。</p>
    </BkGlassCard>
  )
}`,
      props: [
        { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: bi('卡片光学材质档位。', 'Optical material mode.') },
        { name: 'tint', type: 'number', default: '0.85 (浅) / 0.62 (深)', description: bi('卡片核心区的明暗底色染色不透明度。', 'Core surface tint opacity (auto-adapts to light and dark themes).') },
        { name: 'blur', type: 'number', default: '3', description: bi('高斯柔化像素半径。', 'Backdrop blur radius in CSS pixels.') },
        { name: 'live', type: 'boolean', default: 'false', description: bi('卡片背后存在持续自发动画或视频时设为 `true` 以连续刷新快照。', 'Set `true` when animated canvas or video plays continuously behind the card.') },
        { name: 'preview / title / description (BkCardFile)', type: 'ReactNode', description: bi('`BkCardFile` 的三段标准插槽，内置 `active` 与 `pending` 视觉态。', 'Standard slots on `BkCardFile` with built-in `active` and `pending` states.') },
      ],
      a11y: bi(
        '`BkGlassCard` 保持纯净语义容器且静止时零 GPU 消耗；`BkCardFile` 采用原生 `<button>` 承载整卡点击，键盘焦点与悬停态严格对齐。',
        '`BkGlassCard` sleeps at 0 RAF when stationary; `BkCardFile` renders a semantic `<button>` with keyboard focus ring and single-tab-stop ergonomics.',
      ),
    }),
  },
  {
    slug: 'slider',
    group: 'components',
    title: bi('滑块', 'Slider'),
    name: 'BkSlider',
    verb: bi('滑动 · Slide', 'Slide'),
    description: bi(
      '按住瞬间从白色磨砂药丸膨胀为清澈球面折射透镜的连续数值滑块，随拖拽速度自然拉伸回弹。',
      'A range slider whose frosted pill swells into a wide spherical magnifying lens while held, stretching with pointer velocity.',
    ),
    signature: bi(
      '静止时是温润磨砂药丸；按住拖动立即化作透明球面玻璃透镜，实时放大折射下方刻度轨道。',
      'Rests as a calm frosted pill and opens into a clear refractive lens that bends the track beneath it while dragged.',
    ),
    hero: 'bk-slider-basic',
    blocks: componentBlocks({
      item: 'slider',
      use: [
        bi('圆角半径、折射率、音量、缩放比例、不透明度等需要边拖边看即时视觉反馈的连续参数精修。', 'Live visual tuning such as border radius, refraction, volume, zoom or opacity.'),
      ],
      avoid: [
        bi('只有 2–4 个固定档位的离散选择，请改用 `BkSegmentedControl`。', 'Discrete 2–4 step choices—use `BkSegmentedControl` instead.'),
        bi('需要精确输入如 `1920` 像素数的表单项，应搭配数字输入框而非仅给滑块。', 'Exact numeric entry like `1920` without an accompanying text input.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'value / defaultValue', type: 'number', default: '50', description: bi('受控或非受控当前数值。', 'Controlled or uncontrolled numeric value.') },
        { name: 'onChange', type: '(value: number) => void', description: bi('拖拽或键盘方向键改变数值时实时回调。', 'Fires continuously as pointer drag or arrow keys update the value.') },
        { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: bi('数值区间下限、上限与步进精度。', 'Minimum, maximum and step increment.') },
        { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: bi('轨道粗细与透镜比例（轨道高 8 / 12 / 18 / 26px）。', 'Track thickness and lens scale (`sm` 8px up to `xl` 26px track).') },
        { name: 'label / showValue', type: 'string / boolean', default: 'undefined / true', description: bi('顶部字段标题与右侧等宽实时数值读数。', 'Optional header label and tabular numeric readout.') },
        { name: 'startIcon / endIcon', type: 'ReactNode', description: bi('轨道两端辅助语义图标（如最小/最大亮度）。', 'Optional icons flanking the track.') },
        { name: 'color', type: 'string', description: bi('自定义已填充轨道十六进制色（默认跟随 `--bk-color-public-normal`）。', 'Custom active track hex color (defaults to `--bk-color-public-normal`).') },
      ],
      a11y: bi(
        '内部同步隐藏原生 `<input type="range">` 表单控件，完整支持方向键、`Home`/`End`、`PageUp`/`PageDown` 微调；无 WebGL2 时直接显示原生样式化滑块。',
        'Backed by a synchronized native `<input type="range">` supporting arrow keys, `Home`/`End` and form submission, with automatic CSS range fallback.',
      ),
    }),
  },
  {
    slug: 'switch',
    group: 'components',
    title: bi('开关', 'Switch'),
    name: 'BkSwitch',
    verb: bi('拨动 · Flip', 'Flip'),
    description: bi(
      '拨动或按住横滑时滑块膨胀 1.55× 化作清澈折射透镜跨越轨道的双态即时开关。',
      'An immediate on/off switch whose knob swells 1.55× into a clear refractive lens as it crosses the track.',
    ),
    signature: bi(
      '支持点击、按住拖拽与快速轻拂（flick）三种手势，跨越轨道瞬间折射出底色交界线。',
      'Responds to tap, drag and flick gestures while refracting the active/inactive track boundary through its lens.',
    ),
    hero: 'bk-switch-basic',
    blocks: componentBlocks({
      item: 'switch',
      use: [
        bi('拨动后立即生效、无需再点「保存」的系统开关（如开启液态玻璃、自动同步、深色跟随）。', 'Settings that take effect immediately without a separate Save button.'),
        bi('高风险权限开关（如「允许完全访问」）可传 `tone="danger"` 以警示红着色。', 'High-privilege toggles using `tone="danger"` (e.g. “Allow full connector access”).'),
      ],
      avoid: [
        bi('需要在表单提交时才一并生效的多选协议勾选，请改用 `BkCheckbox`。', 'Form-submitted multi-select options or terms acceptance—use `BkCheckbox`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'checked', type: 'boolean', description: bi('当前开关状态（受控必填）。', 'Current boolean state (controlled).') },
        { name: 'onChange', type: '(next: boolean) => void', description: bi('点击或轻拂切换状态时触发。', 'Invoked with the next boolean state.') },
        { name: 'aria-label', type: 'string', description: bi('类型层强制必填的无障碍名称（开关本身无内嵌文字）。', 'Required accessible label enforced by TypeScript.') },
        { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'sm'", description: bi('三档尺寸：`sm` 20px（紧凑行内）、`md` 28px、`lg` 36px。', 'Three heights: `sm` 20px, `md` 28px and `lg` 36px.') },
        { name: 'tone', type: "'brand' | 'danger'", default: "'brand'", description: bi('开启态语义色：`brand` 走主题强调色，`danger` 走警示红。', 'Active track tone: `brand` or high-risk `danger`.') },
        { name: 'color', type: 'string', description: bi('可选自定义开启态十六进制色（如疾速模式橙 `#ff9500`）。', 'Optional custom hex color overriding `tone`.') },
      ],
      a11y: bi(
        '采用原生 `<button role="switch" aria-checked={checked}>`，类型系统强制要求 `aria-label`，支持空格与回车切换，关闭玻璃时回退为高对比度实心开关。',
        'Renders `<button role="switch" aria-checked>` with compile-time required `aria-label`, Space/Enter toggling and crisp CSS fallback.',
      ),
    }),
  },
  {
    slug: 'checkbox',
    group: 'components',
    title: bi('复选框', 'Checkbox'),
    name: 'BkCheckbox',
    verb: bi('勾选 · Tick', 'Tick'),
    description: bi(
      '覆有一层 1.2× 外探清澈玻璃透镜盖的复选框，按下微膨并在透镜下方动态绘出勾选笔画。',
      'A checkbox capped by a 1.2× overhanging clear glass lens that swells on press while drawing the check stroke beneath.',
    ),
    signature: bi(
      '清澈玻璃盖略微外探于色块边缘，勾选瞬间放大折射底色填充与白色对勾动画。',
      'Its clear glass cap overhangs the fill box slightly, bending the rising color and animated checkmark underneath.',
    ),
    hero: 'bk-checkbox-basic',
    blocks: componentBlocks({
      item: 'checkbox',
      use: [
        bi('表单多选清单、批量条目勾选、导出项配置与圆形待办事项（`shape="circle"`）。', 'Multi-select lists, batch table selections, export options and circular todo items (`shape="circle"`).'),
      ],
      avoid: [
        bi('拨动即刻改变全局系统状态的独立开关，请改用 `BkSwitch`。', 'Instant live system toggles—use `BkSwitch` instead.'),
        bi('聊天流内带整行说明文字的单选/多选题卡，请改用 `.bk-choice`。', 'Full-width conversational option rows with descriptions—use `.bk-choice`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'checked / defaultChecked', type: 'boolean', description: bi('受控或非受控勾选状态，完整透传原生 `<input type="checkbox">` 属性。', 'Controlled or uncontrolled checked state; forwards all native checkbox props.') },
        { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'sm'", description: bi('方盒尺寸档位：`sm` 16px、`md` 22px、`lg` 28px。', 'Box edge size: `sm` 16px, `md` 22px, `lg` 28px.') },
        { name: 'shape', type: "'square' | 'circle'", default: "'square'", description: bi('超椭圆圆角方框（默认）或正圆勾选框。', 'Superellipse rounded square or circular todo style.') },
        { name: 'color', type: 'string', description: bi('自定义选中填充色十六进制值。', 'Optional custom checked fill hex color.') },
      ],
      a11y: bi(
        '原生 `<input type="checkbox">` 透明覆盖在视觉画布上方，因此 `<label>` 关联、表单 `FormData` 提交、空格勾选与屏幕阅读器播报均为 100% 浏览器原生行为。',
        'A real `<input type="checkbox">` sits directly over the visual layer, preserving native `<label>` clicking, `FormData`, Space key and screen-reader semantics.',
      ),
    }),
  },
  {
    slug: 'select',
    group: 'components',
    title: bi('选择', 'Select'),
    name: 'BkGlassSelect',
    verb: bi('拉伸 · Stretch', 'Stretch'),
    description: bi(
      '展开时下拉面板从触发按钮拉出液态玻璃颈部、断开后弹性落位并等宽对齐的选择器。',
      'A select control whose option list stretches out of its trigger on a liquid glass neck before snapping cleanly into place.',
    ),
    signature: bi(
      '列表与按钮在展开和收起途中经元球颈部相连拉伸，断开瞬间产生自然液滴回弹。',
      'Connects trigger and listbox with a stretching metaball neck during open and reverse-close animations.',
    ),
    hero: 'bk-select-basic',
    tempo: true,
    blocks: componentBlocks({
      item: 'select',
      use: [
        bi('从 5 个以上互斥枚举值中选出当前项（如模型切换、材质预设、同步分支）。', 'Picking one value from 5+ mutually exclusive options (model picker, preset tier, branch).'),
      ],
      avoid: [
        bi('仅有 2–4 个高频切换项且空间充裕时，`BkSegmentedControl` 一眼可见、少点一次。', '2–4 high-frequency options where `BkSegmentedControl` shows every choice upfront.'),
        bi('触发动作命令而非选择表单值时，请改用 `BkGlassDropdownMenu`。', 'Action menus that run commands rather than selecting a value—use `BkGlassDropdownMenu`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'value / defaultValue', type: 'string', description: bi('受控或非受控当前选中值。', 'Controlled or uncontrolled selected value.') },
        { name: 'options', type: 'BkGlassSelectOption[]', description: bi('选项列表：`{ value, label, disabled? }`。', 'Array of `{ value, label, disabled? }` options.') },
        { name: 'onChange', type: '(value: string) => void', description: bi('选定新选项时回调并自动收起浮层。', 'Called when an option is chosen.') },
        { name: 'placeholder', type: 'string', default: "'请选择'", description: bi('未匹配任何值时的占位文本。', 'Placeholder text when no value matches.') },
        { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: bi('动效节奏；标题栏右侧打开「疾速」开关可体验 250ms 快速开合。', 'Spring tempo (`quick` shortens open/close to 250ms/200ms).') },
      ],
      a11y: bi(
        '支持 `ArrowDown` / `ArrowUp` 高亮巡航、`Enter` / `Space` 选定、`Escape` 收起并将焦点归还触发按钮；浮层通过 Portal 渲染至顶层，不受父级 `overflow: hidden` 裁切。',
        'Supports Up/Down arrow navigation, Enter/Space selection, Escape dismissal with focus restoration and portal rendering free from parent clipping.',
      ),
    }),
  },
  {
    slug: 'button-group',
    group: 'components',
    title: bi('按钮组', 'Button Group'),
    name: 'BkGlassButtonGroup',
    verb: bi('共享 · Share', 'Share'),
    description: bi(
      '将一组相关操作收纳进同一块无分割线液态玻璃胶囊，统一覆盖顶栏动作组与画布底部浮动工具条（原 `.bk-dock` 已收敛至此），支持单图标正圆、嵌套分簇、悬停展字与整组菜单锚定。',
      'Groups related actions into one divider-free Liquid Glass capsule—covering both top toolbars and floating canvas docks—with 1:1 circular single-icon clusters, nested groups, hover reveal and menu anchoring.',
    ),
    signature: bi(
      '单图标按钮组保持 1:1 正圆，多按钮组去分割线共享整块微膨玻璃，不同功能簇通过嵌套 8px 间距自然分开。',
      '1:1 circular single-icon clusters and divider-free multi-action capsules that swell as one body and separate distinct tool clusters with an 8px gap.',
    ),
    hero: 'bk-button-group-basic',
    tempo: true,
    blocks: componentBlocks({
      item: 'button-group',
      use: [
        bi('顶栏紧密关联的操作簇（如单圆钮 `[←]` + 共享胶囊 `[复制 分享 导出]`）。', 'Related toolbar clusters such as circular `[←]` + shared `[Copy Share Export]`.'),
        bi('画布/预览底部的浮动图标工具条（如 `[点选 标注 居中]` + `[精修]`，替代原独立 `.bk-dock` 实现统一维护）。', 'Floating bottom canvas/editor toolbars (converging legacy `.bk-dock` into one unified component).'),
        bi('与 `BkGlassDropdownMenu` 组合，让下拉菜单直接从整组按钮胶囊下方液态融合长出。', 'Anchoring a `BkGlassDropdownMenu` so the menu swells out of the entire button group.'),
      ],
      avoid: [
        bi('表示当前激活视图的互斥切换器，请改用带滑行透镜的 `BkSegmentedControl`。', 'Mutually exclusive view switchers—use `BkSegmentedControl` instead.'),
      ],
      usage: `import {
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
}`,
      notes: [
        bi(
          '**零嵌套玻璃自动协同：** 将 `BkIconBtn` 放入 `BkGlassButtonGroup` 内部时，`BkIconBtn` 会通过 `useInGlassButtonGroup()` 自动关闭自身独立玻璃层，确保整组只由外层绘制单一通透胶囊。',
          '**Automatic nesting suppression:** `BkIconBtn` detects `BkGlassButtonGroup` via `useInGlassButtonGroup()` and drops its own lens so glass is never double-stacked.',
        ),
      ],
      props: [
        { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: bi('水平横排或垂直叠放工具条。', 'Horizontal row or vertical stack.') },
        { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: bi('整组统一高度档位。', 'Shared height tier across items.') },
        { name: 'material', type: "'clear' | 'tinted'", default: "'clear'", description: bi('共享胶囊的玻璃材质。', 'Shared capsule glass material.') },
        { name: 'reveal (Item)', type: 'string', description: bi('在 `BkGlassButtonGroupItem` 上传入后，默认只显图标，悬停或键盘 `:focus-visible` 时平滑展开文字。', 'On `BkGlassButtonGroupItem`, reveals the text label smoothly on hover or `:focus-visible`.') },
        { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: bi('作为下拉弹层锚点时的开合节奏。', 'Popup tempo when anchoring a menu.') },
      ],
      a11y: bi(
        '根节点具备 `role="toolbar"` 与 `aria-orientation`；使用 `reveal` 隐藏常态文字时自动将 `reveal` 字符串设为按钮 `aria-label`，读屏器始终可读。',
        'Exposes `role="toolbar"` and `aria-orientation`, automatically assigning `reveal` strings to `aria-label` so collapsed icon items remain screen-reader accessible.',
      ),
    }),
  },
]
