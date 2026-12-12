import { bi, componentBlocks, type DocPage } from './types'

export const CORE_PAGES_B: DocPage[] = [
  {
    slug: 'dropdown-menu',
    group: 'components',
    title: bi('下拉菜单', 'Dropdown Menu'),
    name: 'BkGlassDropdownMenu',
    verb: bi('开启 · Open', 'Open'),
    description: bi(
      '从触发按钮或整组 `BkGlassButtonGroup` 液态拉伸展开的命令菜单，支持分组标题、勾选态、快捷键与危险项。',
      'An action menu that stretches out of its trigger—or out of an entire `BkGlassButtonGroup`—with sections, checkboxes, shortcuts and danger items.',
    ),
    signature: bi(
      '菜单在 6px 间距下实时采样背景并经液态颈部拉伸展开，收起时沿原轨迹逆向融回触发器。',
      'Stretches from its anchor across a 6px live-sampled gap and reverses cleanly back into the trigger on close.',
    ),
    hero: 'bk-dropdown-menu-basic',
    tempo: true,
    blocks: componentBlocks({
      item: 'dropdown-menu',
      use: [
        bi('收纳次级动作、视图开关（`checked`）、带快捷键提示的操作列表或分裂动作组菜单。', 'Secondary actions, checkable view toggles, shortcut menus and split button dropdowns.'),
      ],
      avoid: [
        bi('表单字段取值选择请用 `BkGlassSelect`；内嵌输入框或说明段落的自由面板请用 `BkGlassPopover`。', 'Form value selection (`BkGlassSelect`) or arbitrary interactive content (`BkGlassPopover`).'),
      ],
      usage: `import { BkGlassDropdownMenu } from '@/bkdesign'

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
}`,
      props: [
        { name: 'trigger', type: 'ReactNode', description: bi('默认液态玻璃触发按钮文案或图标。', 'Label or node inside the default glass trigger button.') },
        { name: 'renderTrigger', type: '(ctx: { open: boolean; toggle: () => void }) => ReactNode', description: bi('自定义触发器（如包裹 `BkGlassButtonGroup` 使菜单从整组玻璃长出）。', 'Custom trigger renderer (e.g. wrapping a `BkGlassButtonGroup`).') },
        { name: 'items', type: 'BkGlassMenuItemDef[]', description: bi('菜单项数组：支持 `label`、`icon`、`shortcut`、`checked`、`danger`、`separator` 与 `sectionLabel`。', 'Menu items supporting `label`, `icon`, `shortcut`, `checked`, `danger`, `separator` and `sectionLabel`.') },
        { name: 'align / side', type: "'start' | 'end' / 'bottom' | 'top'", default: "'start' / 'bottom'", description: bi('水平对齐边与首选展开方向（视口空间不足时自动翻转）。', 'Alignment and preferred side with automatic viewport collision flip.') },
        { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: bi('开合弹簧时序档位。', 'Spring timing preset.') },
      ],
      a11y: bi(
        '具备 `aria-haspopup="menu"`、`aria-expanded`、`role="menu"` 与 `menuitem` / `menuitemcheckbox` 语义；按 `Escape` 或点击外部立即收起并将焦点归还触发钮。',
        'Implements `aria-haspopup="menu"`, `menuitem` / `menuitemcheckbox` roles, outside-click dismissal and Escape focus return.',
      ),
    }),
  },
  {
    slug: 'popover',
    group: 'components',
    title: bi('弹出框', 'Popover'),
    name: 'BkGlassPopover',
    verb: bi('展开 · Unfold', 'Unfold'),
    description: bi(
      '触发按钮自身原地变形舒展为磨砂玻璃卡片的气泡浮层，收起时按钮标题逐字浮现归位。',
      'A compact frosted surface that its trigger button unfolds directly into, spelling its label back into place as it closes.',
    ),
    signature: bi(
      '不额外弹出第二块分离气泡——按钮自身即面板，经 `opening="morph"` 原位舒展与收拢。',
      'Rather than spawning a separate box, the button itself morphs into the frosted panel and folds back on close.',
    ),
    hero: 'bk-popover-basic',
    tempo: true,
    blocks: componentBlocks({
      item: 'popover',
      use: [
        bi('轻量参数微调面板、光学/令牌解释卡片、行内快捷分享框或两步轻量确认。', 'Compact inspector panels, contextual explanations, quick share cards or lightweight inline forms.'),
      ],
      avoid: [
        bi('纯命令列表请用 `BkGlassDropdownMenu` 或 `BkGlassMenu`；必须阻断页面背景的强确认请用 `BkGlassDialog`。', 'Command lists (`BkGlassMenu`) or blocking modal confirmations (`BkGlassDialog`).'),
      ],
      usage: `import { BkGlassPopover } from '@/bkdesign'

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
}`,
      props: [
        { name: 'trigger', type: 'ReactNode', description: bi('触发按钮内容；变形收起时自动应用 `spellLabel` 逐字归位动效。', 'Trigger label animated with `spellLabel` on fold-back.') },
        { name: 'children', type: 'ReactNode | ((close: () => void) => ReactNode)', description: bi('气泡面板内容，可接收 `close` 回调主动收起。', 'Panel content or render function receiving `close()`.') },
        { name: 'open / onOpenChange', type: 'boolean / (open: boolean) => void', description: bi('可选受控展开态。', 'Optional controlled open state.') },
        { name: 'side / align', type: "'bottom' | 'top' / 'start' | 'end'", default: "'bottom' / 'start'", description: bi('展开方位与边缘对齐。', 'Preferred side and edge alignment.') },
        { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: bi('展开与折叠速度档位。', 'Morph spring speed preset.') },
      ],
      a11y: bi(
        '触发器绑定 `aria-haspopup="dialog"` 与 `aria-expanded`，支持 `Escape` 键一键收起并恢复触发按钮焦点。',
        'Binds `aria-haspopup="dialog"` and `aria-expanded`, closing cleanly on `Escape` while restoring trigger focus.',
      ),
    }),
  },
  {
    slug: 'menu',
    group: 'components',
    title: bi('菜单', 'Menu'),
    name: 'BkGlassMenu',
    verb: bi('生长 · Grow', 'Grow'),
    description: bi(
      '玻璃体沿指定方向原地流向生长的上下文动作菜单，同时涵盖工作区 `.bk-menu` 双行图文富菜单规范。',
      'A directional menu whose glass body grows seamlessly from its trigger, paired with `.bk-menu` rich two-line workspace menus.',
    ),
    signature: bi(
      '`opening="grow"` 让菜单沿起点平滑流淌生长，列表项随玻璃前沿依序渐次浮现。',
      'With `opening="grow"`, the menu flows outward from its origin while items stagger into view behind the glass front.',
    ),
    hero: 'bk-menu-basic',
    tempo: true,
    blocks: componentBlocks({
      item: 'menu',
      use: [
        bi('新建入口（`+` 号菜单）、切换工作区上下文、支持 `over="center" | "edge"` 覆于按钮之上的原位菜单。', 'Creation (`+`) menus, context menus and `over="center" | "edge"` overlay menus.'),
      ],
      avoid: [
        bi('单选枚举表单控件请用 `BkGlassSelect`。', 'Single-value form inputs—use `BkGlassSelect`.'),
      ],
      usage: `import { BkGlassMenu } from '@/bkdesign'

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
}`,
      props: [
        { name: 'opening', type: "'grow' | 'stretch' | 'morph'", default: "'grow'", description: bi('三种液态开合动力学：流向生长（`grow`）、颈部拉伸（`stretch`）或自身变形（`morph`）。', 'Liquid opening physics: `grow`, `stretch` or `morph`.') },
        { name: 'over', type: "'center' | 'edge'", description: bi('使展开后的菜单直接覆于触发按钮正中或对齐边缘。', 'Positions the opened menu directly over the trigger center or edge.') },
        { name: 'from', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: bi('玻璃生长起始方向。', 'Origin direction of the glass growth.') },
        { name: 'items', type: 'BkGlassMenuItemDef[]', description: bi('菜单项、分隔线与分组标题定义。', 'Menu items, separators and section labels.') },
      ],
      a11y: bi(
        '与 `BkGlassDropdownMenu` 共用完整无障碍键盘与焦点管理内核，`prefers-reduced-motion` 下自动切换为瞬时淡入淡出。',
        'Shares full keyboard, ARIA role and focus-restoration semantics with instant fade fallback under `prefers-reduced-motion`.',
      ),
    }),
  },
  {
    slug: 'search',
    group: 'components',
    title: bi('搜索', 'Search'),
    name: 'BkGlassSearch',
    verb: bi('寻觅 · Find', 'Find'),
    description: bi(
      '聚焦或键入时从末端链式萌发出独立水滴操作钮（BUD）并向下展开磨砂结果面板的液态玻璃搜索框。',
      'A frosted search bar that buds auxiliary droplet buttons off its trailing end on focus and expands into a keyboard-navigable results pane.',
    ),
    signature: bi(
      '激活瞬间右侧依次分裂出清除与筛选水滴钮，失焦清空后水滴重新融回搜索框主体。',
      'Trailing clear and action buttons pinch off as separate glass droplets when active and melt back in at rest.',
    ),
    hero: 'bk-search-basic',
    blocks: componentBlocks({
      item: 'search',
      use: [
        bi('命令面板、组件/技能检索、带实时候选建议与附加筛选水滴钮的全局搜索入口。', 'Command palettes, component/skill finders and global search bars with live suggestions.'),
      ],
      avoid: [
        bi('无需下拉建议面板的普通表单文本录入，请改用 `BkGlassInput` 或 `BkTextField`。', 'Plain text fields without a live suggestion list—use `BkGlassInput` or `BkTextField`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'value / defaultValue', type: 'string', description: bi('受控或非受控搜索词。', 'Controlled or uncontrolled query string.') },
        { name: 'onValueChange', type: '(value: string) => void', description: bi('输入或点击清除水滴时触发。', 'Called whenever the query changes or is cleared.') },
        { name: 'items', type: 'BkGlassSearchItem[]', default: '[]', description: bi('候选结果列表 `{ id, label, meta? }`。', 'Result items `{ id, label, meta? }` shown in the frosted dropdown pane.') },
        { name: 'onSelect', type: '(item: BkGlassSearchItem) => void', description: bi('回车或点击某条结果时回调。', 'Called on Enter or click selection of a result item.') },
        { name: 'actions', type: 'BkGlassSearchAction[]', default: '[]', description: bi('搜索激活时从末端萌发出的附加玻璃水滴操作钮。', 'Extra droplet action buttons budding off the trailing edge when focused.') },
      ],
      a11y: bi(
        '输入框关联 `role="combobox"` 与结果列表 `aria-activedescendant`，完整支持上下方向键巡航、`Enter` 选定与 `Escape` 收起。',
        'Implements combobox keyboard ergonomics with Up/Down highlight navigation, Enter selection and Escape dismissal.',
      ),
    }),
  },
  {
    slug: 'input',
    group: 'components',
    title: bi('输入框', 'Input'),
    name: 'BkGlassInput',
    verb: bi('键入 · Type', 'Type'),
    description: bi(
      '有内容时末端裂出独立清除水滴、校验失败时触发 Lué 曲线轻抖与胶囊错误条的磨砂输入框，搭配工作区 `BkTextField`。',
      'A frosted text input whose clear button pinches off as a droplet while non-empty and shakes on validation error, paired with `BkTextField`.',
    ),
    signature: bi(
      '输入首字瞬间清除钮从框体末端捏合分离成水滴；`invalid` 态触发 200ms 水平轻抖并浮出错误胶囊。',
      'Pinches off a clear droplet while text is present; `invalid` triggers a 200ms Lué horizontal shake and a rising error pill.',
    ),
    hero: 'bk-input-basic',
    blocks: componentBlocks({
      item: 'input',
      use: [
        bi('登录、命名、链接粘贴、带即时格式校验反馈的独立焦点输入（`BkGlassInput`）。', 'Focused inputs with live validation feedback (`BkGlassInput`).'),
        bi('高密度设置页、弹窗表单与对话顶栏行内重命名（使用 `BkTextField` 的 `md` / `lg` / `display` 三档）。', 'Dense settings forms and inline title editing via `BkTextField` (`md`, `lg`, `display`).'),
      ],
      avoid: [
        bi('支持 `@` 原子引用标签与粘贴图片的多行富文本指令框，请用 `BkPromptEditor`。', 'Multi-line rich prompt editing with `@` atomic references—use `BkPromptEditor`.'),
        bi('固定位数的数字验证码，请用 `BkCodeInput`。', 'Fixed-digit verification codes—use `BkCodeInput`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: bi('输入框高度：`sm` 32px、`md` 40px、`lg` 48px。', 'Height tier: `sm` 32px, `md` 40px, `lg` 48px.') },
        { name: 'clearable', type: 'boolean', default: 'true', description: bi('非空时是否从右侧分离出清除水滴按钮。', 'Pinches off a trailing clear droplet button when non-empty.') },
        { name: 'invalid', type: 'boolean', default: 'false', description: bi('校验未通过时触发水平弹性轻抖并标记 `aria-invalid="true"`。', 'Triggers horizontal shake and sets `aria-invalid="true"`.') },
        { name: 'errorMessage', type: 'ReactNode', description: bi('输入框下方浮现的磨砂胶囊错误提示（`BkGlassInputError`）。', 'Error pill message rendered below the input.') },
        { name: 'start / end', type: 'ReactNode', description: bi('框内前缀图标或后缀装饰节点。', 'Leading or trailing inline slot inside the field.') },
        { name: 'size (BkTextField)', type: "'md' | 'lg' | 'display'", default: "'md'", description: bi('工作区标准单行框尺码，`display` 用于 20px 字号行内标题编辑。', 'Workspace single-line input size (`display` for 20px inline title editing).') },
      ],
      a11y: bi(
        '错误消息自动通过 `aria-describedby` 与 `role="alert"` 绑定到输入框；开启系统减弱动态时自动跳过水平抖动，仅保留清晰的语义错误提示。',
        'Links `errorMessage` via `role="alert"` and `aria-invalid`, automatically skipping the shake animation when `prefers-reduced-motion` is active.',
      ),
    }),
  },
  {
    slug: 'dialog',
    group: 'components',
    title: bi('对话框', 'Dialog'),
    name: 'BkGlassDialog',
    verb: bi('浮升 · Rise', 'Rise'),
    description: bi(
      '背景柔化压暗、采用 10.25px 浮层磨砂与径向折射边缘浮升而起的模态对话框与强制表态警示框。',
      'A modal pane of 10.25px frosted glass that rises over a dimmed backdrop as a standard dialog or explicit `alert` confirmation.',
    ),
    signature: bi(
      '遵循 Apple HIG 弹窗比例与 `DIALOG_OPTICS`（60% 染色 + 10.25px 磨砂 + 发丝高光），支持 `⌘.` 与 `Esc` 快捷取消。',
      'Calibrated to `DIALOG_OPTICS` (60% tint + 10.25px blur + hairline rim), supporting both `Escape` and `⌘.` cancellation.',
    ),
    hero: 'bk-dialog-basic',
    blocks: componentBlocks({
      item: 'dialog',
      use: [
        bi('需要用户暂停当前上下文做出明确决定的确认框、授权审批或关键配置弹窗。', 'Focused confirmations, permission approvals or critical settings requiring explicit user attention.'),
        bi('破坏性操作传 `alert` 开启窄幅警示模式（点击背景遮罩不误关）。', 'Destructive confirmations with `alert={true}` so backdrop clicks cannot dismiss accidentally.'),
      ],
      avoid: [
        bi('无需打断用户心流的操作成功反馈，请改用应用容器居中上方轻提示 `bkGlassToast`。', 'Non-blocking status feedback—use top-center `bkGlassToast` instead.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'open / onOpenChange', type: 'boolean / (open: boolean) => void', description: bi('受控开关状态与关闭回调。', 'Controlled visibility state and change handler.') },
        { name: 'title / description', type: 'ReactNode', description: bi('弹窗主标题与辅助说明段落，自动关联 `aria-labelledby` 与 `aria-describedby`。', 'Dialog title and description wired to `aria-labelledby` and `aria-describedby`.') },
        { name: 'actions', type: 'BkGlassDialogAction[]', description: bi('底部操作按钮列表，支持 `quiet`、`solid` 与 `destructive` 三种语义样式。', 'Footer action buttons (`quiet`, `solid`, `destructive`).') },
        { name: 'alert', type: 'boolean', default: 'false', description: bi('设为 `true` 时切换为 `role="alertdialog"` 窄版警示框，禁用遮罩点击关闭。', 'Switches to `role="alertdialog"` and disables backdrop-click dismissal.') },
      ],
      a11y: bi(
        '打开时自动将焦点移入首个可交互控件，按 `Escape` 或 macOS 习惯快捷键 `⌘.` 关闭并将焦点精准归还给打开弹窗前的触发元素。',
        'Moves focus inside on mount, supports `Escape` and macOS `⌘.` shortcuts, and restores focus to the opener on unmount.',
      ),
    }),
  },
  {
    slug: 'accordion',
    group: 'components',
    title: bi('手风琴', 'Accordion'),
    name: 'BkGlassAccordion',
    verb: bi('分开 · Part', 'Part'),
    description: bi(
      '在共享 WebGL2 引擎同一帧驱动宽高变形（`pills`）或弹簧推开（`tiles`）的液态玻璃手风琴，展开全程邻项零滞后实时重测。',
      'Engine-frame-synchronized Liquid Glass pills that grow smoothly into cards (`pills`) or stacked tiles that spring apart (`tiles`).',
    ),
    signature: bi(
      '`pills` 胶囊宽高在 450ms 贝塞尔曲线内同步舒展并支持上下无闭合步进；`tiles` 以弹簧物理推开 10px 并圆化相邻边角。',
      '`pills` morph width and height together on the engine frame with Prev/Next stepping; `tiles` part on a `300/20` spring with dynamic neighbor corners.',
    ),
    hero: 'bk-accordion-basic',
    tempo: true,
    blocks: componentBlocks({
      item: 'accordion',
      use: [
        bi('核心特性渐进式展开卡片（`variant="pills"`，配上下切换与 Esc 归还）或常见问题解答分块（`variant="tiles"`）。', 'Feature disclosure cards (`variant="pills"` with Prev/Next controls) or bouncy FAQ blocks (`variant="tiles"`).'),
      ],
      avoid: [
        bi('智能体对话流里的单行执行过程折叠条，请使用专用的扫光步骤条 `StepBar`。', 'Single-line AI execution process rows in chat streams—use `StepBar` instead.'),
      ],
      usage: `import {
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
}`,
      extraDemos: [
        {
          id: 'bk-accordion-tiles',
          title: bi('弹簧分开瓦片 (variant="tiles")', 'Spring-parting tiles (variant="tiles")'),
        },
      ],
      props: [
        { name: 'variant', type: "'pills' | 'tiles'", default: "'tiles'", description: bi('`pills` 独立胶囊宽高同步变形为 400px 卡片；`tiles` 叠合瓦片以弹簧推开 10px 并圆化相邻 18px 圆角。', '`pills` morphs compact pills into cards; `tiles` parts stacked tiles with a spring and rounds facing corners.') },
        { name: 'bounce', type: 'boolean', default: 'true', description: bi('`tiles` 模式下高度弹簧是否带微弹过冲（`stiffness 300, damping 20`）；`false` 为临界阻尼平滑落位。', 'Enables subtle 11% spring overshoot on `tiles` (`false` settles critically damped).') },
        { name: 'tempo', type: "'default' | 'quick'", default: "'default'", description: bi('动效节奏；打开右上角「疾速」开关可体验 300ms/250ms 紧凑开合。', 'Timing preset (`quick` shortens morph & spring durations to ≤300ms).') },
        { name: 'items / children', type: 'BkGlassAccordionItem[] / ReactNode', description: bi('既支持传入 `items` 声明式数组（配合 `showControls`），也支持复合子组件自由排布控制按钮位置。', 'Supports declarative `items` (with `showControls`) or compound subcomponents.') },
        { name: 'multiple / collapsible', type: 'boolean', default: 'false / true', description: bi('是否允许多项同时展开，以及是否允许收起当前唯一展开项。', 'Multi-open support and whether the open item can be collapsed.') },
      ],
      a11y: bi(
        '`pills` 展开后自动将焦点移入卡片，按 `Escape` 或关闭钮时焦点精准回到原胶囊；上下步进按钮保持自身焦点以便连续按键巡航。',
        'Focus follows an opened `pills` card and returns to its trigger on `Escape` or Close, while Prev/Next buttons retain focus for continuous stepping.',
      ),
    }),
  },
  {
    slug: 'toast',
    group: 'components',
    title: bi('轻提示', 'Toast'),
    name: 'BkGlassToaster',
    verb: bi('抵达 · Arrive', 'Arrive'),
    description: bi(
      '默认显示在应用容器居中上方、统一采用单行紧凑布局与精简文案的全局轻提示，严格对齐 Blink 语义色系液态玻璃（默认清透液态玻璃、成功绿色系、信息/加载蓝色系、警告橙色系、错误红色系）。',
      'Top-center single-line concise notifications rendered in Blink semantic-tinted Liquid Glass (clear default, green success, blue info/loading, amber warning, rose error).',
    ),
    signature: bi(
      '默认停靠在应用容器居中上方（top-center），36px 单行横条自适应文案宽度，抵达时带动页面局部汇聚涟漪，多条通知自动叠放并支持展开「收起 / 清空」与横滑关闭。',
      'Anchored at the top-center of the application container by default: compact 36px content-hugging single-line bars with `gatherPage` arrival ripple, depth stacking, expandable queue and swipe dismissal.',
    ),
    hero: 'bk-toast-basic',
    blocks: componentBlocks({
      item: 'toast',
      use: [
        bi('复制完成、组件同步成功、授权即将到期、同步失败等单行短促状态反馈（文案精简不换行，句尾句号自动净化）。', 'Single-line concise feedback for copy, sync success, expiring auth or errors with automatic trailing full-stop cleanup.'),
      ],
      avoid: [
        bi('不要塞入多行大段说明或「已接收，等待处理」等无实质信息的排队提示；复杂块级异常请用 `BkNotice`。', 'Multi-line paragraphs or noisy “queued” chatter—keep toast copy single-line and use `BkNotice` for block callouts.'),
      ],
      usage: `import { bkGlassToast } from '@/bkdesign'

export function SaveAction() {
  return (
    <div className="flex gap-2">
      <button onClick={() => bkGlassToast.show('已复制到剪贴板')}>默认</button>
      <button onClick={() => bkGlassToast.success('发布成功')}>成功</button>
    </div>
  )
}`,
      notes: [
        bi(
          '**应用容器居中上方定位与五色语义液态玻璃：** `<BkGlassToaster />` 默认固定在应用视口居中上方（`position="top-center"`），嵌套在局部相对定位应用容器内时可传 `withinContainer`；所有提示条统一为单行 36px 液态玻璃横条（`default` 清透玻璃、`success` 绿色系、`info`/`loading` 蓝色系、`warning` 橙色系、`error` 红色系），且自动去除末尾中文句号。',
          '**Top-center container placement & semantic Liquid Glass:** `<BkGlassToaster />` anchors at the top-center of the application container by default (`position="top-center"`, or scoped via `withinContainer`), rendering every toast as a 36px single-line semantic Liquid Glass capsule.',
        ),
      ],
      props: [
        { name: 'bkGlassToast.show / success / info / warning / error / loading', type: '(title: string) => string', description: bi('在应用容器居中上方按语义色系弹出单行液态玻璃轻提示并返回唯一 `id`。', 'Pushes a top-center single-line semantic Liquid Glass toast and returns its `id`.') },
        { name: 'bkGlassToast.promise', type: '(task: Promise<T>, messages) => Promise<T>', description: bi('自动跟踪 Promise 从蓝色系 `loading` 原位平滑过渡至绿色系 `success` 或红色系 `error`。', 'Transitions a toast in-place from `loading` to `success` or `error`.') },
        { name: 'position (BkGlassToaster)', type: "'top-center' | 'top-right' | 'bottom-center' | 'bottom-right'", default: "'top-center'", description: bi('在应用容器内的停靠方位，默认居中上方（`top-center`）。', 'Anchor position inside the application container; defaults to `top-center`.') },
        { name: 'withinContainer (BkGlassToaster)', type: 'boolean', default: 'false', description: bi('设为 `true` 时以 `position: absolute` 锚定在最近相对定位的应用容器居中上方；默认固定在应用视口居中上方。', 'When `true`, anchors with `position: absolute` inside the nearest positioned application container.') },
        { name: 'gather (BkGlassToaster)', type: 'boolean', default: 'true', description: bi('新通知抵达时是否触发 `gatherPage` 页面轻倾与色散波纹。', 'Plays the `gatherPage` page lean and ripple when a toast lands.') },
      ],
      a11y: bi(
        '错误通知采用 `role="alert"` 立即播报，其余采用 `role="status"` 礼貌播报；支持左右滑动或悬停点击右上角关闭钮移除。',
        'Uses `role="alert"` for errors and `role="status"` for routine updates, supporting swipe dismissal and keyboard-focusable close controls.',
      ),
    }),
  },
  {
    slug: 'date-reel',
    group: 'components',
    title: bi('日期滚轮', 'Date Reel'),
    name: 'BkGlassDateReel',
    verb: bi('旋转 · Spin', 'Spin'),
    description: bi(
      '如圆柱滚筒般转动的 3D 日期与时间选择器：轻甩滑行并精准吸附整格，拖过尽头带橡皮筋回弹；支持纯日期、纯时间与日期时间三模式，完整支持键盘步进、数字直输与外部控制器联动。',
      'A 3D cylindrical drum picker for date and time. Flick to glide and snap onto an entry, drag past bounds for rubber-band stretch, and control via keyboard, typing, or an external controller.',
    ),
    signature: bi(
      '每行绕圆柱旋转 20° 并随透视渐窄渐隐（cos^1.5）；月/日/时/分首尾无限循环，年份与上下午到端橡皮筋回弹；中央一条克制的扁平高亮带叠加锐利文字层，零第三方 UI 库依赖。',
      '20° per row cylindrical perspective with cos^1.5 falloff, cyclic month/day/hour/minute wheels, rubber-band bounded year & AM/PM, a quiet flat band with a crisp overlay window, and zero third-party UI dependencies.',
    ),
    hero: 'bk-date-reel-basic',
    blocks: componentBlocks({
      item: 'date-reel',
      use: [
        bi('近期定时任务与提醒排期（如 Blink 定时任务排程弹窗）、预约时段选择，以及配合 `mode="time"` 与 `minuteStep` 快速选整刻时间。', 'Near-term scheduled tasks, reminders (used in Blink AutomationEditModal), and time-only pickers with `mode="time"` and `minuteStep`.'),
        bi('触控板与移动端手势操作，轻甩滚轮比逐位敲数字更顺手。', 'Trackpad and touch screens where flicking a wheel is quicker than typing digits.'),
      ],
      avoid: [
        bi('跨度几十年的出生年月日快速录入，直接用 `BkGlassInput` 键入更快。', 'Far-off dates like birthdays where typing directly is faster.'),
        bi('需要直观对照星期几与整月格局的跨周排期，更适合日历网格视图。', 'Choosing a date by its position in a month grid—a calendar shows that better.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'mode', type: "'datetime' | 'date' | 'time'", default: "'datetime'", description: bi('展示列组合：日期+时间、纯日期或纯时间。', 'Which wheels to show: date & time, date only, or time only.') },
        { name: 'value / defaultValue / onValueChange', type: 'string | null', description: bi('受控或非受控 ISO 字符串（`"2026-12-13T09:00"` / `"2026-12-13"` / `"09:00"`），滚轮落定或键盘修改时触发回调。', 'Controlled or uncontrolled ISO value (`YYYY-MM-DDTHH:mm`, `YYYY-MM-DD`, or `HH:mm`); `onValueChange` fires when a wheel lands or on key input.') },
        { name: 'min / max', type: 'string', description: bi('最早与最晚有效 ISO 值；超出范围时中央高亮带文字变红（`data-invalid`），同时限定年份滚轮起止范围。', 'Earliest and latest valid ISO values; out-of-range values tint the active band text red and bound the year reel.') },
        { name: 'minuteStep', type: '1 | 5 | 10 | 15 | 30', default: '1', description: bi('分钟滚轮的刻度步进，方向键与数字输入会自动对齐最近步进刻度。', 'Minute wheel interval; arrow keys and typed digits snap to the nearest step.') },
        { name: 'hourCycle', type: '12 | 24', description: bi('强制 12 小时或 24 小时制；缺省时自动跟随语言环境（中文默认 24h、英文默认 12h 带 AM/PM）。', 'Force 12-hour or 24-hour clock; defaults to the active locale.') },
        { name: 'locale', type: 'string', description: bi('语言环境（控制列顺序、月份名称与时段文案），缺省跟随页面 `<html lang>`。', 'BCP-47 locale controlling wheel order, month labels, and dayPeriod.') },
        { name: 'size', type: "'md' | 'sm'", default: "'md'", description: bi('滚筒尺寸档位：`md`（36px 行高，标准展示）与 `sm`（30px 行高，适合紧凑气泡弹窗）。', 'Drum density: `md` (36px row) or `sm` (30px compact popover row).') },
        { name: 'intro', type: 'boolean', default: 'true', description: bi('首次进入视口时各列是否依次交错滚入亮相；气泡弹窗等即时场景建议传 `false`。', 'Play staggered wheel entrance on first viewport intersection; pass `false` inside quick popovers.') },
        { name: 'controller', type: 'DateReelController', description: bi('由 `createDateReelController()` 创建的外部控制器，调用 `setValue()` 时各列按 70ms 交错平滑滚至目标值。', 'External controller from `createDateReelController()`; `setValue()` rolls every changed wheel in staggered sequence.') },
        { name: 'name / form / disabled / readOnly', type: 'Form props', description: bi('支持隐藏表单字段同步提交 ISO 字符串与禁用/只读态。', 'Optional hidden input form submission plus disabled and readOnly states.') },
      ],
      a11y: bi(
        '每列独立提供 `role="spinbutton"`、`aria-valuenow` 与语义读屏值：`Tab` 切换列，`ArrowUp`/`ArrowDown` 与 `PageUp`/`PageDown`/`Home`/`End` 步进，支持直接键入数字（及 `a`/`p` 切换上下午）；开启 `prefers-reduced-motion` 时立即到位不做晃动。',
        'Each wheel exposes `role="spinbutton"` with `aria-valuenow` and `aria-valuetext`. Tab moves across wheels; arrows, PageUp/PageDown, Home/End, and direct digit typing adjust values; `prefers-reduced-motion` snaps immediately.',
      ),
    }),
  },
  {
    slug: 'sweep',
    group: 'components',
    title: bi('色浪转场', 'Page Sweep'),
    name: 'sweepPage',
    verb: bi('翻页 · Turn', 'Turn'),
    description: bi(
      '以一道折射弯曲并柔化旧画面的绚丽色浪横扫整屏完成重大转场，同源提供 `gatherPage` 局部汇聚涟漪。',
      'Turns the entire screen behind a chromatic distortion wave that bends and blurs the outgoing view, paired with `gatherPage` ripples.',
    ),
    signature: bi(
      '等待期间页面向波浪来处蓄力轻倾，就绪瞬间色散波峰横跨全屏，波浪身后直接揭开新页面。',
      'Leans the viewport toward the origin while `work` runs, then sweeps a Gaussian distortion wave across the screen to reveal the new state.',
    ),
    hero: 'bk-sweep-basic',
    blocks: componentBlocks({
      item: 'sweep',
      use: [
        bi('整站只有一两处的标志性仪式时刻：首次引导完成进入工作区、首页滑动开启文档站、重大版本切换。', 'One or two signature moments in an app: onboarding completion, hero entry or major workspace switch.'),
      ],
      avoid: [
        bi('常规菜单路由切换或普通按钮点击——它是高光时刻，不是每次导航都要播放的习惯动作。', 'Routine sidebar links or everyday clicks—reserve it for rare ceremonial transitions.'),
      ],
      usage: `import { sweepFrom, sweepPage } from '@/bkdesign'

export function enterWorkspace(buttonEl: HTMLElement, navigate: () => void) {
  const work = new Promise((r) => setTimeout(r, 420))
  const started = sweepPage({
    ...sweepFrom(buttonEl),
    colors: ['#5b3dff', '#6c5afb', '#3291ff', '#7ce7ff'],
    work,
    change: navigate,
  })
  if (!started) navigate()
}`,
      props: [
        { name: 'work', type: 'Promise<unknown>', description: bi('新视图准备数据或路由加载的异步任务；等待期间页面保持蓄力轻倾。', 'Promise awaited while the page leans in toward the wave origin.') },
        { name: 'change', type: '() => void', description: bi('波峰遮蔽旧画面时同步执行的视图切换回调（由 View Transitions API 衔接新旧快照）。', 'State update or route navigation executed behind the passing crest.') },
        { name: 'colors', type: 'readonly [string, string, string, string] | null', description: bi('自定义四阶波浪色板（从尾迹深色到波峰亮色）。', 'Custom 4-stop wave palette from deep wake to bright crest.') },
        { name: 'from', type: "'top' | 'bottom' | 'left' | 'right' | { x: number; y: number }", description: bi('波浪发起边缘或由 `sweepFrom(element)` 计算出的触发器屏幕坐标。', 'Screen edge or `{ x, y }` point returned by `sweepFrom(element)`.') },
        { name: 'gatherPage({ x, y })', type: '(point: { x: number; y: number }) => (() => void) | undefined', description: bi('不翻页的局部汇聚涟漪（轻提示抵达同款光学波纹）。', 'Standalone non-navigating chromatic gather-and-ripple around a viewport point.') },
      ],
      a11y: bi(
        '转场进行中用户只要按下任意按键、点击或滚动滚轮，转场会立即干净结束并把交互透传给新页面；开启 `prefers-reduced-motion` 时 `sweepPage` 直接返回 `false` 跳过动画。',
        'Any keypress, click or scroll aborts the transition immediately so the user is never blocked; returns `false` cleanly under `prefers-reduced-motion`.',
      ),
    }),
  },
  {
    slug: 'carousel',
    group: 'components',
    title: bi('轮播', 'Carousel'),
    name: 'BkGlassCarousel',
    verb: bi('浏览 · Browse', 'Browse'),
    description: bi(
      '将多张径向折射 `BkGlassCard` 组合成支持触控滑动吸附、圆点进度跳转与圆形清透玻璃导航钮的焦点轮播。',
      'A horizontal snap carousel of refractive `BkGlassCard` slides stepped with circular Liquid Glass buttons and pill indicators.',
    ),
    signature: bi(
      '滑动途中每张玻璃卡片的边缘实时折射下方渐变底纹，搭配 `BkIconBtn` 清透圆钮精准步进。',
      'Each slide refracts its backdrop as it glides across the track, paired with circular `BkIconBtn` steppers.',
    ),
    hero: 'bk-carousel-basic',
    blocks: componentBlocks({
      item: 'carousel',
      use: [
        bi('新功能亮点导览、设计风格母版画廊预览、3–6 张并列焦点卡片的紧凑横向浏览。', 'Feature tours, design template showcases and 3–6 focal cards in bounded vertical space.'),
      ],
      avoid: [
        bi('用户需要同时一眼对比全部参数的表格或核心操作入口，平铺网格优于隐藏在后续轮播页中。', 'Critical actions or comparison specs that users need to scan all at once.'),
      ],
      usage: `import { BkGlassCarousel } from '@/components/BkGlassCarousel'

export function Highlights() {
  return (
    <BkGlassCarousel
      slides={[
        { id: '1', title: '真实边缘折射', description: '实时采样底层 DOM 像素。' },
        { id: '2', title: '81 色语义令牌', description: '明暗主题零硬编码自动切换。' },
      ]}
    />
  )
}`,
      props: [
        { name: 'slides', type: 'BkGlassCarouselSlide[]', description: bi('轮播页数据：`{ id, eyebrow?, title, description?, accent? }`。', 'Slide items `{ id, eyebrow?, title, description?, accent? }`.') },
        { name: 'defaultIndex', type: 'number', default: '0', description: bi('初始停靠的幻灯片索引。', 'Initial active slide index.') },
        { name: 'onIndexChange', type: '(index: number) => void', description: bi('切换至新幻灯片时触发。', 'Callback fired when the active slide index changes.') },
      ],
      a11y: bi(
        '外层声明 `role="region"` 与 `aria-roledescription="carousel"`，上下张圆形图标按钮与底部圆点均具备明确无障碍名称与 `aria-current` 状态。',
        'Declares `role="region"` with `aria-roledescription="carousel"`, labeled previous/next `BkIconBtn` controls and `aria-current` pagination dots.',
      ),
    }),
  },
]
