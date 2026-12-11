import { bi, componentBlocks, type DocPage } from './types'

export const BK_EXCLUSIVE_PAGES: DocPage[] = [
  {
    slug: 'icon-button',
    group: 'components',
    title: bi('图标按钮', 'Icon Button'),
    name: 'BkIconBtn',
    verb: bi('轻触 · Tap', 'Tap'),
    description: bi(
      'Blink 全站统一的纯图标按钮与 200+ 内置矢量图标集（`Icon`），独立使用时默认采用圆形清透液态玻璃，入组自动去嵌套。',
      'Blink’s canonical icon-only button and 200+ glyph `Icon` set—rendering circular `hairline` Liquid Glass standalone and zero-nested ghost inside groups.',
    ),
    signature: bi(
      '类型层强制必填 `aria-label`，自动接管全局防裁切 `.bk-tooltip` 气泡，入 `BkGlassButtonGroup` 自动消隐第二层玻璃。',
      'Compile-time required `aria-label`, built-in viewport-clamped `.bk-tooltip`, and automatic double-glass suppression inside button groups.',
    ),
    hero: 'bk-icon-button-basic',
    blocks: componentBlocks({
      item: 'icon-button',
      use: [
        bi('顶栏收起侧栏、指令框左侧 `+` 添加附件 / `⚡` 调用技能、浮动工具条（`.bk-dock`）与卡片右上角快捷动作。', 'Sidebar toggles, composer `+` / `⚡` round actions, `.bk-dock` tools and card hover actions.'),
      ],
      avoid: [
        bi('空间足够放下 2–4 个字且图标含义不够直白的主操作，优先使用带文字的 `BkGlassButton`。', 'Primary actions where space permits a clear text label—use `BkGlassButton`.'),
      ],
      usage: `import { BkIconBtn } from '@/bkdesign'

export function ComposerActions() {
  return (
    <div className="flex items-center gap-2">
      <BkIconBtn size="sm" pill icon="plus" aria-label="添加附件" tooltip="添加附件" />
      <BkIconBtn size="sm" pill icon="lightning" aria-label="调用技能" tooltip="调用技能" />
    </div>
  )
}`,
      props: [
        { name: 'icon', type: 'IconName', description: bi('内置 `Icon` 矢量集名称（200+ 线性语义图标，自动跟随 `currentColor`）。', 'Glyph name from Blink’s 200+ built-in `Icon` set.') },
        { name: 'aria-label', type: 'string', description: bi('必填无障碍读屏名称。', 'Required accessible button name.') },
        { name: 'tooltip', type: 'string', description: bi('悬停与键盘聚焦时由全局 `BkTooltipLayer` 展示的提示文字（省略时回退 `title` 且不产生原生双气泡）。', 'Tooltip text rendered by global `BkTooltipLayer` without native browser double-tooltips.') },
        { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'sm'", description: bi('同名同高四档边长：`xs` 24px、`sm` 28px、`md` 32px、`lg` 40px。', 'Edge size: `xs` 24px, `sm` 28px, `md` 32px, `lg` 40px.') },
        { name: 'variant', type: "'hairline' | 'outline' | 'ghost'", default: "'hairline' (sm+)", description: bi('独立按钮默认 `hairline` 液态玻璃；`xs` 或按钮组内自动走轻量透明 `ghost`。', 'Defaults to `hairline` glass standalone, or `ghost` for `xs` and inside `BkGlassButtonGroup`.') },
        { name: 'pill', type: 'boolean', default: 'false', description: bi('将超椭圆方钮切换为正圆胶囊（输入条圆钮规范）。', 'Renders a full circle instead of a superellipse square.') },
      ],
      a11y: bi(
        '纯图标按钮必配悬浮提示与 `aria-label` 是 BKDesign 的硬门禁；组件自动把原生 `title` 转为防裁切 `.bk-tooltip` 并保留 `aria-pressed` / `aria-expanded` 状态反馈。',
        'Enforces BKDesign’s mandatory tooltip + `aria-label` rule on icon-only controls while supporting `aria-pressed` and `aria-expanded`.',
      ),
    }),
  },
  {
    slug: 'split-action',
    group: 'components',
    title: bi('分裂操作', 'Split Action'),
    name: 'BkGlassSplitAction',
    verb: bi('分裂 · Split', 'Split'),
    description: bi(
      '单颗入口按钮原地经 WebGL2 元球距离场拉丝分裂为多颗状态按钮、收起时反向回融的容器，以及主动作+下拉合体钮 `BkSplitButton`。',
      'A 1-to-many metaball liquid droplet split/coalesce container (`BkGlassSplitAction`) paired with Blink’s primary-plus-chevron `BkSplitButton`.',
    ),
    signature: bi(
      '运动期间共享距离场邻接软度提升至 `0.48 × h`，纯 GPU `translate3d` 驱动水滴拉丝分离与无幻影回融。',
      'Boosts shared WebGL2 cohesion softness to `0.48 × h` while moving so child buttons stretch, snap apart and coalesce back at 120fps.',
    ),
    hero: 'bk-split-action-basic',
    blocks: componentBlocks({
      item: 'split-action',
      use: [
        bi('项目列表右上角「批量选择」原地分裂为「删除所选 + 取消」，或行内二次确认（`BkGlassSplitAction`）。', 'Toolbar “Select” splitting into “Delete selected + Cancel” in place (`BkGlassSplitAction`).'),
        bi('具备一个高频默认主动作、右侧箭头可切换目标环境的双区分裂按钮（`BkSplitButton`）。', 'Primary action paired with a target-picker chevron sharing one glass capsule (`BkSplitButton`).'),
      ],
      avoid: [
        bi('静态常驻的普通并排按钮组，请直接用 `BkGlassButtonGroup`。', 'Always-visible static button rows—use `BkGlassButtonGroup`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'expanded', type: 'boolean', description: bi('`false` 为单钮收起态，`true` 为水滴拉丝分裂展开态。', '`false` keeps a single anchor button; `true` splits child buds outward.') },
        { name: 'anchor', type: 'ReactNode', description: bi('始终留在原锚位的按钮（如「选择」原地切换为「取消」）。', 'Anchor button that remains pinned (e.g. “Select” toggling to “Cancel”).') },
        { name: 'children', type: 'ReactNode', description: bi('展开时从锚钮本体分裂长出的 1–3 颗子操作按钮。', '1–3 child buttons that bud out of the anchor when `expanded` is true.') },
        { name: 'direction', type: "'left' | 'right'", default: "'left'", description: bi('子按钮向锚钮左侧（适合右上角工具栏）或右侧分裂长出。', 'Direction buds emerge relative to the anchor.') },
        { name: 'menuLabel / renderMenu (BkSplitButton)', type: 'string / (close) => ReactNode', description: bi('`BkSplitButton` 右侧下拉箭头的无障碍提示与自适应菜单渲染器。', 'Accessible label and adaptive menu renderer for `BkSplitButton`.') },
      ],
      a11y: bi(
        '收起卸载前自动锁定隐藏防止 1 帧残影且不留隐藏可聚焦节点；`BkSplitButton` 主动作禁用时右侧箭头仍可点开切换可用选项，且按 `Esc` 只收菜单不误关外层弹窗。',
        'Unmounts hidden buds cleanly so tab order never hits invisible buttons; `BkSplitButton` captures `Escape` before outer dialogs.',
      ),
    }),
  },
  {
    slug: 'code-input',
    group: 'components',
    title: bi('验证码输入', 'Code Input'),
    name: 'BkCodeInput',
    verb: bi('填入 · Verify', 'Verify'),
    description: bi(
      '逐位自动进格、支持整串粘贴与系统短信自动填充、全角数字自动转半角的一次性数字验证码输入组件。',
      'A multi-cell numeric OTP input with auto-advance, full-string paste, full-width digit normalization and instant `onComplete` trigger.',
    ),
    signature: bi(
      '对外暴露单一连续数字串无空洞：点后面空格自动落回首个待填格，填满末位当场触发 `onComplete`。',
      'Maintains a contiguous digit string with no holes, snapping focus to the first empty cell and firing `onComplete` on the final digit.',
    ),
    hero: 'bk-code-input-basic',
    blocks: componentBlocks({
      item: 'code-input',
      use: [
        bi('邮箱登录六位验证码、双重身份认证（2FA）、设备配对短码输入。', '6-digit email sign-in codes, 2FA verification and device pairing codes.'),
      ],
      avoid: [
        bi('普通密码或带字母符号的邀请码，请改用 `BkGlassInput`。', 'Alphanumeric passwords or invite tokens—use `BkGlassInput`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'value / onChange', type: 'string / (value: string) => void', description: bi('当前连续数字串与变更回调。', 'Contiguous digit string and change callback.') },
        { name: 'onComplete', type: '(value: string) => void', description: bi('用户亲手填满最后一位时触发（外部重置不误触）。', 'Fires immediately when user input fills the final digit.') },
        { name: 'length', type: 'number', default: '6', description: bi('验证码位数。', 'Number of digit cells.') },
        { name: 'invalid', type: 'boolean', default: 'false', description: bi('校验失败时整组方格切换语义错误描边。', 'Applies semantic error border across all cells.') },
        { name: 'ariaLabel', type: 'string', description: bi('整组验证码输入框的读屏名称。', 'Accessible group label.') },
      ],
      a11y: bi(
        '外层 `role="group"` 搭配每格独立数字 `inputMode="numeric"`、`autocomplete="one-time-code"` 与第 N 位读屏标签，支持退格回删与左右方向键巡航。',
        'Sets `inputMode="numeric"` and `autoComplete="one-time-code"` with per-digit screen-reader labels, Backspace rewind and Left/Right arrow navigation.',
      ),
    }),
  },
  {
    slug: 'prompt-composer',
    group: 'components',
    title: bi('指令编辑器', 'Prompt Composer'),
    name: 'BkPromptEditor',
    verb: bi('交代 · Compose', 'Compose'),
    description: bi(
      'Blink 首页与对话流共用的富文本指令输入框（`.bk-composer` + `BkPromptEditor`）与 56×56 附件方瓦 `BkAttachmentTile`。',
      'Blink’s rich prompt composer (`.bk-composer` + `BkPromptEditor`) with IME-safe `@` atomic reference pills and 56×56 `BkAttachmentTile` thumbs.',
    ),
    signature: bi(
      '以纯文本 `value` 为唯一真源命令式维护 DOM：中文输入法合成零打断，`@模版` / `@技能` 作为整体原子删除与划选。',
      'Uses plain-text `value` as single source of truth with imperative DOM updates so CJK IME composition never breaks and `@` pills act as atomic tokens.',
    ),
    hero: 'bk-prompt-composer-basic',
    blocks: componentBlocks({
      item: 'prompt-composer',
      use: [
        bi('AI 智能体自然语言指令输入、支持 `@` 引用技能/文件/设计模版、粘贴截图与挂载本地附件瓦片。', 'AI agent prompt bars supporting `@` skill/file references, image paste and attachment tiles.'),
      ],
      avoid: [
        bi('普通单行表单字段（如用户名、搜索词），请用 `BkTextField` 或 `BkGlassInput`。', 'Standard single-line form fields—use `BkTextField` or `BkGlassInput`.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'value / onChange', type: 'string / (value: string) => void', description: bi('纯文本序列化真源与变更回调。', 'Plain-text serialized prompt string and change handler.') },
        { name: 'parts', type: 'EditorPart[]', description: bi('由 `value` 解析出的渲染分段：支持 `text` 普通文本、`atom` 不可拆原子引用标签与 `slot` 高亮填空槽位。', 'Parsed segments (`text`, non-breaking `atom` pills and editable `slot` highlights).') },
        { name: 'onPasteFiles', type: '(files: File[]) => boolean', description: bi('拦截剪贴板粘贴图片或文件直接转为 `BkAttachmentTile`。', 'Intercepts pasted clipboard files/screenshots.') },
        { name: 'onCaretChange', type: '(offset: number) => void', description: bi('光标字符偏移实时回调，供 `@` 提及浮层精确计算查询前缀。', 'Reports character caret offset for `@` mention popovers.') },
        { name: 'kind / label / path (BkAttachmentTile)', type: "'image' | 'file' / string / string", description: bi('56×56 附件方瓦的缩略图/扩展名形态与全局 `.bk-tooltip` 路径提示。', '56×56 attachment tile mode, extension badge and full-path tooltip.') },
      ],
      a11y: bi(
        '具备 `role="textbox"`、`aria-multiline="true"` 与占位符播报；附件方瓦关闭钮与主体预览钮独立可聚焦，悬停通过全局 `BkTooltipLayer` 展示完整路径。',
        'Exposes `role="textbox"` with `aria-multiline="true"`, independent focusable remove buttons on attachment tiles and full-path tooltips.',
      ),
    }),
  },
  {
    slug: 'choice-field',
    group: 'components',
    title: bi('点选项与字段组', 'Choice & Field'),
    name: 'bk-choice / bk-field',
    verb: bi('编排 · Arrange', 'Arrange'),
    description: bi(
      '对话内提问的无外描边点选项（`.bk-choice`）与统一五个设置域的纵横双态表单字段编组（`.bk-field`）。',
      'In-chat borderless option rows (`.bk-choice`) and vertical/horizontal form field groups (`.bk-field`) unified across Blink settings.',
    ),
    signature: bi(
      '`.bk-choice` 常态去边框感、选中亮深色描边与行尾对勾圆；`.bk-field` 一套类族统管必填星号、辅助提示与红字报错。',
      '`.bk-choice` stays borderless at rest and highlights with a trailing check circle when selected; `.bk-field` standardizes labels, hints and alerts.',
    ),
    hero: 'bk-choice-field-basic',
    blocks: componentBlocks({
      item: 'choice-field',
      use: [
        bi('智能体在对话流内向用户发起 2–5 个带说明的方案拍板题（`.bk-choice`）。', 'In-chat multiple-choice decision cards presented by an agent (`.bk-choice`).'),
        bi('设置面板与弹窗中「标题 + 输入框 + 说明/报错」纵排（`.bk-field`）或「左文案 + 右开关」横排（`.bk-field--row`）。', 'Vertical form fields (`.bk-field`) and label-left / switch-right rows (`.bk-field--row`).'),
      ],
      avoid: [
        bi('紧凑工具栏里的横向分段切换，请用 `BkSegmentedControl`。', 'Compact horizontal toolbar mode switches—use `BkSegmentedControl`.'),
      ],
      usage: `<div className="bk-field bk-field--row">
  <div className="bk-field__text">
    <span className="bk-field__label">自动同步更新日志</span>
    <span className="bk-field__hint">每次推送主仓后自动更新组件站</span>
  </div>
  <BkSwitch size="md" aria-label="自动同步更新日志" checked={on} onChange={setOn} />
</div>`,
      props: [
        { name: '.bk-choice / .bk-choice__item', type: 'CSS BEM (aria-checked)', description: bi('40px 最小高度点选行，`aria-checked="true"` 激活深描边并配合 `.bk-choice__check` 显示对勾圆。', '40px min-height option row styled directly off `aria-checked="true"`.') },
        { name: '.bk-field / .bk-field--row', type: 'CSS BEM', description: bi('默认纵排（6px 间距）；叠 `--row` 切换为两端对齐开关行（12px 间距）。', 'Vertical field stack by default; `--row` switches to a horizontal label + control row.') },
        { name: '.bk-field__label--required', type: 'CSS Modifier', description: bi('自动追加语义错误色必填星号 ` *`。', 'Appends a semantic error-colored required asterisk.') },
        { name: '.bk-field__hint / .bk-field__error', type: 'CSS Element', description: bi('三级灰辅助说明行与语义红字段报错行（配合 `role="alert"`）。', 'Tertiary hint caption and semantic red error line.') },
      ],
      a11y: bi(
        '样式直接绑定在 `role="radio"` / `role="checkbox"` 与 `aria-checked` 真属性上而非私有状态类，已回答锁定态（`disabled`）仍保持已选项清晰可读。',
        'Styles bind directly to `aria-checked` and `disabled` so visual selection can never drift from screen-reader state.',
      ),
    }),
  },
  {
    slug: 'chip-kbd',
    group: 'components',
    title: bi('筛选药丸与键帽', 'Chip & Kbd'),
    name: 'bk-chip / bk-ref-tag / bk-kbd',
    verb: bi('标记 · Tag', 'Tag'),
    description: bi(
      '可交互分类筛选药丸（`.bk-chip`）、富文本内联引用胶囊（`.bk-ref-tag`）与微雕等宽快捷键键帽（`.bk-kbd`）。',
      'Interactive filter pills (`.bk-chip`), inline atomic `@` reference tags (`.bk-ref-tag`) and sculpted monospace shortcut keycaps (`.bk-kbd`).',
    ),
    signature: bi(
      '严格区分职责：分类筛选走 `.bk-chip--action`，正文内联引用走 `.bk-ref-tag`，快捷键提示走 `.bk-kbd`（好坏状态走 `BkStatus`）。',
      'Clean separation of duties: `.bk-chip` for filters, `.bk-ref-tag` for inline mentions, `.bk-kbd` for shortcuts and `BkStatus` for health states.',
    ),
    hero: 'bk-chip-kbd-basic',
    blocks: componentBlocks({
      item: 'chip-kbd',
      use: [
        bi('模版画廊/技能库顶部的分类筛选药丸条（`.bk-chip--action`）与只读分类标签（`.bk-chip--static`）。', 'Template/skill gallery filter bars (`.bk-chip--action`) and static category tags (`.bk-chip--static`).'),
        bi('菜单、命令面板底栏与新手提示中的键盘快捷键展示（`<kbd class="bk-kbd">⌘K</kbd>`）。', 'Keyboard shortcut hints in menus, footers and command palettes (`.bk-kbd`).'),
      ],
      avoid: [
        bi('表达「成功 / 警告 / 报错」等运行状态时，禁止使用 `.bk-chip`，请统一用 `BkStatus`。', 'Reporting pass/warn/error status—always use `BkStatus`, never `.bk-chip`.'),
      ],
      usage: `<div className="flex items-center gap-2">
  <button type="button" aria-selected="true" className="bk-chip bk-chip--action is-active">
    全部模版
  </button>
  <kbd className="bk-kbd">⌘</kbd>
  <kbd className="bk-kbd">K</kbd>
</div>`,
      props: [
        { name: '.bk-chip--action', type: '32px Interactive Pill', description: bi('32px 高无描边可点击筛选药丸，`aria-selected="true"` 或 `.is-active` 时反色高亮（浅底深字/暗色深底亮字）。', '32px interactive filter pill with high-contrast active inversion.') },
        { name: '.bk-chip--static / --compact', type: '24px / 20px Tag', description: bi('只读分类展示标签与紧凑超椭圆小标签。', 'Read-only metadata tag in 24px default or 20px compact height.') },
        { name: '.bk-ref-tag', type: 'Inline Reference Capsule', description: bi('24px 内联蓝底品牌色引用胶囊，在浅色与深色主题下自动按 `color-mix` 调和对比度。', '24px inline brand-tinted reference pill adapting automatically across light and dark modes.') },
        { name: '.bk-kbd / .bk-kbd--sm', type: '20px / 18px Keycap', description: bi('0.5px 细边超椭圆快捷键键帽，支持标准 20px 与紧凑 18px 两档。', '0.5px hairline superellipse keycap in 20px and 18px sizes.') },
      ],
      a11y: bi(
        '筛选药丸使用原生 `<button aria-selected>`，暗色主题下激活态悬停经过特异性加固不会发生「深字落深底」对比度丢失；快捷键采用语义 `<kbd>` 标签。',
        'Uses semantic `<button aria-selected>` with dark-mode hover contrast protection and native `<kbd>` elements.',
      ),
    }),
  },
  {
    slug: 'tooltip-pill',
    group: 'components',
    title: bi('悬浮提示与气泡', 'Tooltip & Bubble'),
    name: 'BkTooltipLayer',
    verb: bi('提示 · Hint', 'Hint'),
    description: bi(
      '全局单例视口防裁切悬浮提示层（`BkTooltipLayer`）、边缘浮动状态胶囊（`.bk-floating-pill`）与对话消息气泡（`.bk-bubble`）。',
      'Global viewport-clamped tooltip layer (`BkTooltipLayer`), floating edge status pills (`.bk-floating-pill`) and chat message bubbles (`.bk-bubble`).',
    ),
    signature: bi(
      '全站只挂一个 `<BkTooltipLayer />` 委托监听 `[data-tooltip]`：任意滚动容器或贴边按钮的气泡都绝不被 `overflow: hidden` 切半。',
      'A single `<BkTooltipLayer />` delegates `[data-tooltip]` events document-wide, clamping tooltips inside the viewport with zero parent overflow clipping.',
    ),
    hero: 'bk-tooltip-pill-basic',
    blocks: componentBlocks({
      item: 'tooltip-pill',
      use: [
        bi('为任意元素加上 `className="bk-tooltip" data-tooltip="说明"` 即可接入全局防裁切悬浮气泡。', 'Adding `className="bk-tooltip" data-tooltip="..."` to any control for instant viewport-safe tooltips.'),
        bi('画布边缘浮动状态条（`.bk-floating-pill`）与用户聊天消息/附件状态气泡（`.bk-bubble`）。', 'Floating canvas status pills (`.bk-floating-pill`) and user chat bubbles (`.bk-bubble`).'),
      ],
      avoid: [
        bi('内含可点击按钮或长段说明的浮层，请改用 `BkGlassPopover`（Tooltip 仅承载简短纯文本提示）。', 'Interactive buttons or multi-paragraph content inside a hover popup—use `BkGlassPopover`.'),
      ],
      usage: `// 应用根部挂载一次 <BkTooltipLayer /> 后，任意节点直接声明属性即可：
<button
  type="button"
  className="bk-floating-pill bk-floating-pill--interactive bk-tooltip"
  data-tooltip="点击回到最新消息底部"
  data-tooltip-placement="top"
>
  回到底部 ↓
</button>`,
      props: [
        { name: 'data-tooltip', type: 'string', description: bi('悬浮或键盘 `:focus-visible` 时显示的气泡文字。', 'Tooltip text shown on pointer hover or keyboard `:focus-visible`.') },
        { name: 'data-tooltip-placement', type: "'top' | 'bottom'", default: "'top'", description: bi('首选弹出方位；顶/底空间不足时自动翻转并距视口边缘保留安全留白。', 'Preferred placement with automatic viewport flip and edge clamping.') },
        { name: '.bk-floating-pill (--sm / --interactive / --warn / --error)', type: 'CSS BEM', description: bi('浮在内容上方的全圆角阴影胶囊，液态玻璃开启时自动升级为磨砂浮片。', 'Floating rounded status/action pill upgraded automatically by `BkGlassBridge`.') },
        { name: '.bk-bubble (--compact / --status)', type: 'CSS BEM', description: bi('20px 平滑超椭圆对话气泡、16px 行内插话气泡与右下小角状态气泡。', '20px superellipse chat bubble, compact follow-up bubble and status card bubble.') },
      ],
      a11y: bi(
        '`BkTooltipLayer` 同时响应鼠标悬停与键盘 `:focus-visible`，按下 `Escape`、页面滚动或窗口失焦时立即收起，不遮挡后续操作。',
        'Triggers on both pointer hover and keyboard `:focus-visible`, dismissing immediately on `Escape`, scroll or window blur.',
      ),
    }),
  },
  {
    slug: 'notice-empty',
    group: 'components',
    title: bi('提醒卡与空态', 'Notice & Empty'),
    name: 'BkNotice',
    verb: bi('告知 · Inform', 'Inform'),
    description: bi(
      '承接块级异常与状态说明的 `BkNotice`（含单行 `BkNoticeInline`），搭配三档透明手绘插图空态 `.bk-empty`。',
      'Block-level status and error cards (`BkNotice` & `BkNoticeInline`) paired with transparent hand-drawn empty states (`.bk-empty`).',
    ),
    signature: bi(
      '将散落各处的红黄提示条与 52+ 处各写各的空态统一收口为两套标准骨架，暗色主题自动调和底色与描边。',
      'Consolidates ad-hoc warning banners and 52+ empty views into two canonical token-driven structures.',
    ),
    hero: 'bk-notice-empty-basic',
    blocks: componentBlocks({
      item: 'notice-empty',
      use: [
        bi('设置页顶部授权异常提醒、连接器断连重试卡（`BkNotice`）与表单底部一句话连接状态（`BkNoticeInline`）。', 'Inline error/warning callouts with retry actions (`BkNotice`) and one-line status feedback (`BkNoticeInline`).'),
        bi('列表为空、搜索无结果或侧栏暂无记录时的引导空态（`.bk-empty` + 透明主体插图）。', 'Empty lists, zero-match searches and sidebar placeholders (`.bk-empty`).'),
      ],
      avoid: [
        bi('几秒后可自动消失的轻量保存成功反馈，请用 `bkGlassToast` 而非在页面里常驻一块 `BkNotice`。', 'Transient save confirmations that should auto-dismiss—use `bkGlassToast`.'),
      ],
      usage: `import { BkNotice } from '@/bkdesign'

export function AuthWarning() {
  return (
    <BkNotice
      tone="warning"
      title="连接器授权即将过期"
      description="重新连接后将继续保留既有工作区配置。"
      actions={<button className="bk-button bk-button--secondary bk-button--sm">重新授权</button>}
    />
  )
}`,
      props: [
        { name: 'title / description', type: 'ReactNode', description: bi('`BkNotice` 的 14px 标题与 12px 补充说明。', '14px notice heading and 12px supporting copy.') },
        { name: 'tone', type: "'neutral' | 'warning' | 'error'", default: "'neutral'", description: bi('块级提醒卡语义色调（行内版 `BkNoticeInline` 额外支持 `success`）。', 'Semantic tone (`BkNoticeInline` also supports `success`).') },
        { name: 'actions', type: 'ReactNode', description: bi('右下角操作按钮插槽（组合 `.bk-button`）。', 'Bottom-right action slot.') },
        { name: 'role', type: "'status' | 'alert'", default: "'status'", description: bi('无障碍播报级别：`alert` 设为 `aria-live="assertive"`。', 'ARIA live politeness (`alert` switches to assertive).') },
        { name: '.bk-empty / .bk-empty--sm', type: 'CSS BEM', description: bi('通用空态容器，内含 `__illustration`（128px/紧凑档更小）、`__title`、`__desc` 与 `__action`。', 'Empty-state layout with `__illustration`, `__title`, `__desc` and `__action`.') },
      ],
      a11y: bi(
        '`BkNotice` 自动根据 `role` 绑定 `aria-live` 实时播报；`.bk-empty__illustration` 纯装饰插图统一设 `alt=""` 避免读屏器念出无意义文件名。',
        'Wires `aria-live` automatically from `role`, while decorative `.bk-empty__illustration` images carry `alt=""`.',
      ),
    }),
  },
  {
    slug: 'loading-step',
    group: 'components',
    title: bi('双眼加载与步骤条', 'Loading & StepBar'),
    name: 'BkLoading / StepBar',
    verb: bi('执行 · Progress', 'Progress'),
    description: bi(
      'Blink 标志性的双眼眨动加载指示器 `BkLoading` 与智能体对话流可折叠扫光过程步骤条 `StepBar`。',
      'Blink’s signature blinking-eyes loading indicator (`BkLoading`) and the shimmer-swept collapsible assistant process row (`StepBar`).',
    ),
    signature: bi(
      '`BkLoading` 按所在底色提供浅灰底、白卡底与深色底三档瞳孔对比；`StepBar` 运行时标题带平铺流光扫过且绝不吃字。',
      '`BkLoading` adapts eye-white/pupil contrast to gray, white or dark surfaces; `StepBar` sweeps a tiled shimmer across live labels.',
    ),
    hero: 'bk-loading-step-basic',
    blocks: componentBlocks({
      item: 'loading-step',
      use: [
        bi('工作区启动、面板局部内容异步读取（`BkLoading`，面板内传 `size="sm" tone="white"`）。', 'Full-page or panel-level loading states (`BkLoading`, using `size="sm" tone="white"` on white cards).'),
        bi('AI 智能体执行工具调用、读写代码或同步组件库时的可展开过程折叠行（`StepBar`）。', 'Collapsible tool-call, file-read and build progress rows in assistant streams (`StepBar`).'),
      ],
      avoid: [
        bi('按钮自身点击后的短暂等待，请直接用 `BkGlassActionButton` 的内联等待态，不要整块替换为 `BkLoading`。', 'Button-scoped async submits—use `BkGlassActionButton` inline pending state instead.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'label (BkLoading)', type: 'string', description: bi('双眼图标右侧的加载状态短文案。', 'Status label next to the animated eyes.') },
        { name: 'size (BkLoading)', type: "'sm' | undefined", description: bi('默认双眼 34px（整页居中）；`sm` 24px（卡片/侧栏局部加载）。', '34px default eyes or 24px `sm` for bounded panels.') },
        { name: 'tone (BkLoading)', type: "'white' | 'dark' | undefined", description: bi('所在底色适配：白卡/弹窗上传 `white`（浅灰眼白防融底），深色底上传 `dark`。', 'Surface contrast preset: `white` on white cards, `dark` on dark surfaces.') },
        { name: 'executing (StepBar)', type: 'boolean', default: 'false', description: bi('开启执行中流光扫字动效。', 'Enables the live shimmer sweep across the step label.') },
        { name: 'open / onToggle (StepBar)', type: 'boolean / () => void', description: bi('控制下方明细面板平滑展开与折叠（收起时自动移出 Tab 焦点序）。', 'Controls smooth grid-row collapse with `visibility: hidden` focus exclusion when closed.') },
      ],
      a11y: bi(
        '`BkLoading` 具备 `role="status" aria-live="polite"`；`StepBar` 折叠态通过 `visibility: hidden` 将内部隐藏明细移出键盘 Tab 顺序，展开态支持按 `Escape` 一键收起。',
        '`BkLoading` announces via `role="status"`; `StepBar` removes collapsed panel children from tab order and collapses on `Escape`.',
      ),
    }),
  },
  {
    slug: 'panel-dock',
    group: 'components',
    title: bi('面板与浮动工具坞', 'Panel & Dock'),
    name: 'bk-panel / bk-dock / EntryFeatureBanner',
    verb: bi('承载 · Frame', 'Frame'),
    description: bi(
      '非卡片结构化分组面板（`.bk-panel`）、分区标题行（`.bk-section-head`）、画布底部浮动工具坞（`.bk-dock`）与入口视觉横幅 `EntryFeatureBanner`。',
      'Structured grouping panels (`.bk-panel`), section headers (`.bk-section-head`), floating canvas docks (`.bk-dock`) and `EntryFeatureBanner`.',
    ),
    signature: bi(
      '`.bk-panel` 自动把子控件 `--bk-control-fill` 切为反衬底色；`.bk-dock` 按同心超椭圆公式（`16 = 4 + 12`）收纳底部图标工具。',
      '`.bk-panel` automatically shifts nested `--bk-control-fill` contrast; `.bk-dock` applies concentric superellipse geometry (`16 = 4 + 12`).',
    ),
    hero: 'bk-panel-dock-basic',
    blocks: componentBlocks({
      item: 'panel-dock',
      use: [
        bi('设置分组卡、命令代码块（`.bk-panel--code`）、弹窗内嵌次级信息块（`.bk-panel--inset`）。', 'Settings groups, monospace command blocks (`.bk-panel--code`) and inset sub-panels (`.bk-panel--inset`).'),
        bi('网页可视化精修或流程画布底部的居中浮动工具条（`.bk-dock` / 深色画布 `.bk-dock--dark`）及一级入口页顶部介绍横幅（`EntryFeatureBanner`）。', 'Bottom floating canvas toolbars (`.bk-dock` / `.bk-dock--dark`) and top-level page banners (`EntryFeatureBanner`).'),
      ],
      avoid: [
        bi('盖在彩色海报上的光学焦点卡请用 `BkGlassCard`；可整卡点击打开的文件项请用 `BkCardFile`。', 'Colorful focal cards (`BkGlassCard`) or clickable file tiles (`BkCardFile`).'),
      ],
      usage: `<div className="bk-panel">
  <div className="bk-panel__head">
    <h3 className="bk-panel__title">同步命令</h3>
  </div>
  <div className="bk-panel__body">
    <div className="bk-panel bk-panel--inset bk-panel--code">pnpm sync:bkdesign</div>
  </div>
</div>`,
      props: [
        { name: '.bk-panel (--lg / --inset / --code)', type: 'CSS BEM', description: bi('带 `__head`、`__body`、`__foot` 插槽的结构化面板，自动管理嵌套控件反衬填充色。', 'Structured container with `__head`, `__body`, `__foot` slots and automatic nested control contrast.') },
        { name: '.bk-section-head', type: 'CSS BEM', description: bi('左「标题+说明」右「不折行动作组」的标准分区头布局。', 'Left copy + right non-wrapping actions header row.') },
        { name: '.bk-dock / .bk-dock--dark', type: 'CSS BEM', description: bi('40px 高（4px 内距 + 32px `BkIconBtn`）毛玻璃浮动工具坞，含 `__divider` 竖线。', '40px floating toolbar housing `md` icon buttons and `__divider` separators.') },
        { name: 'kind / title / description / imageSrc (EntryFeatureBanner)', type: 'EntryFeatureBannerProps', description: bi('技能、连接器、自动化等一级入口页顶部带插图的柔光横幅。', 'Top-level feature introduction banner with illustration.') },
      ],
      a11y: bi(
        '`EntryFeatureBanner` 使用语义 `<section aria-label>` 且右侧插图标记 `aria-hidden="true"`；`.bk-dock` 配合 `role="toolbar"` 与 `BkIconBtn` 的 `aria-pressed` 清晰表达当前激活工具。',
        '`EntryFeatureBanner` exposes `<section aria-label>` with decorative `aria-hidden` art; `.bk-dock` pairs with `role="toolbar"` and `aria-pressed` tool states.',
      ),
    }),
  },
  {
    slug: 'dynamic-avatar',
    group: 'components',
    title: bi('动态 IP 头像', 'Dynamic IP Avatar'),
    name: 'BkDynamicAvatar / BkMascot',
    verb: bi('陪伴 · Companion', 'Companion'),
    description: bi(
      'Blink 三维毛绒吉祥物动态头像 `BkDynamicAvatar`（待机眨眼挥手 / 深度思考 / 编码执行四段无缝解码切换）与轻量矢量吉祥物 `BkMascot`。',
      'Blink’s 3D plush animated mascot avatar (`BkDynamicAvatar` across idle/wave/thinking/typing clips) and lightweight vector `BkMascot`.',
    ),
    signature: bi(
      '在下一段视频完成首帧解码后才执行 440ms 交叉淡入并保证任务态至少驻留 1 秒，彻底杜绝切态黑帧或闪跳。',
      'Waits for decoded video readiness before a 440ms cross-fade and enforces a 1s minimum task hold so transitions never flash blank.',
    ),
    hero: 'bk-dynamic-avatar-basic',
    blocks: componentBlocks({
      item: 'dynamic-avatar',
      use: [
        bi('智能体对话流头像、任务思考/编码状态拟人化陪伴反馈（`BkDynamicAvatar`）。', 'Assistant chat avatars and live thinking/coding companion presence (`BkDynamicAvatar`).'),
        bi('首页问候区呼吸眨眼标识、输入框聚焦低头注视与读取屏幕时左右张望（`BkMascot`）。', 'Home greeting mark that looks down toward focused prompts or looks around while inspecting (`BkMascot`).'),
      ],
      avoid: [
        bi('普通面板或列表局部数据加载指示，请用更克制的 `BkLoading` 双眼指示器。', 'Routine data-fetching spinners inside cards or tables—use `BkLoading` instead.'),
      ],
      usage: `import { BkDynamicAvatar, BkMascot } from '@/bkdesign'

export function AssistantHeader({ running }: { running: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="size-14">
        <BkDynamicAvatar mode={running ? 'working' : 'idle'} />
      </div>
      <BkMascot lookingDown={running} />
    </div>
  )
}`,
      props: [
        { name: 'mode (BkDynamicAvatar)', type: "'idle' | 'thinking' | 'working'", description: bi('驱动三维毛绒头像在日常眨眼/周期挥手、思考与敲键盘四支短片间平滑切换。', 'Drives smooth cross-fades across `look`, `wave`, `thinking` and `typing` clips.') },
        { name: 'lookingDown (BkMascot)', type: 'boolean', default: 'false', description: bi('首页指令框聚焦时面部与视线微向下移注视输入区。', 'Tilts eyes downward when the prompt composer below is focused.') },
        { name: 'lookingAround (BkMascot)', type: 'boolean', default: 'false', description: bi('左右张望且眨眼更勤，表达智能体正在观察上下文。', 'Looks left and right with livelier blinking while scanning context.') },
      ],
      a11y: bi(
        '标签页切到后台（`document.hidden`）或系统开启 `prefers-reduced-motion: reduce` 时，`BkDynamicAvatar` 自动暂停全部 `<video>` 解码并静帧回落到高清 `.webp` 海报图，零后台电量消耗。',
        'Automatically pauses all `<video>` decoding when the tab is hidden or under `prefers-reduced-motion`, falling back cleanly to static `.webp` posters.',
      ),
    }),
  },
  {
    slug: 'glass-tokens',
    group: 'components',
    title: bi('材质桥接与语义令牌', 'Glass Bridge & Tokens'),
    name: 'BkGlassBridge',
    verb: bi('赋面 · Materialize', 'Materialize'),
    description: bi(
      '把全站 CSS 类名组件自动接入共享 WebGL2 光学引擎的 `<BkGlassBridge />`，以及 81 色 `--bk-color-*` 语义令牌与圆角阶梯。',
      '`<BkGlassBridge />` automatic DOM-to-WebGL2 material bridge, 81 `--bk-color-*` semantic tokens, superellipse radii and one-switch CSS fallback.',
    ),
    signature: bi(
      '应用根部挂载一次 `<BkGlassBridge />`，既有的 `.bk-button`、`.bk-dock`、`.bk-menu` 等纯 CSS 组件即刻获得真实边缘折射，且可一键无损关停。',
      'Mount `<BkGlassBridge />` once at the root to upgrade `.bk-*` CSS surfaces to WebGL2 refraction—and flip `setBkGlassEnabled(false)` anytime for zero-GPU CSS.',
    ),
    hero: 'bk-glass-tokens-basic',
    blocks: componentBlocks({
      item: 'glass-tokens',
      use: [
        bi('在应用根组件挂载 `<BkGlassBridge />` 并提供「设置 → 外观 → 液态玻璃质感」用户开关（`useBkGlassEnabled` / `setBkGlassEnabled`）。', 'Root mounting of `<BkGlassBridge />` and wiring an Appearance → Liquid Glass user preference toggle.'),
        bi('查阅与校验 `--bk-color-text-*`、`background-*`、`line-*`、`state-*` 语义令牌及 `--bk-round-*` 圆角阶梯。', 'Referencing `--bk-color-*` semantic color tokens and `--bk-round-*` superellipse tiers.'),
      ],
      avoid: [
        bi('严禁在业务样式里写 `#fff`、`rgba(...)` 硬编码色值或自造未登记的色阶变量。', 'Hardcoding `#hex` / `rgba()` values or inventing ad-hoc color scales in feature CSS.'),
      ],
      usage: `import { BkGlassBridge, useBkGlassEnabled } from '@/bkdesign'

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
}`,
      props: [
        { name: 'BkGlassBridge', type: '() => null', description: bi('全局无 UI 桥接组件：通过 `MutationObserver` 自动为匹配 `.bk-*` 选择器的表面挂载共享 WebGL2 折射画布。', 'Headless root bridge attaching shared WebGL2 refraction canvases to matching `.bk-*` surfaces.') },
        { name: 'useBkGlassEnabled()', type: '() => boolean', description: bi('订阅当前全站液态玻璃开关与系统透明度无障碍偏好的 React Hook。', 'React hook subscribing to `html[data-bk-glass="off"]` and OS reduced-transparency.') },
        { name: 'html[data-bk-glass="off"]', type: 'HTML Attribute', description: bi('在 `<html>` 上切换该属性即可实时启停全站 WebGL2 玻璃折射并切回纯 CSS 令牌外观。', 'Toggle on `<html>` to switch all surfaces between WebGL2 refraction and zero-GPU CSS.') },
        { name: '--bk-color-*', type: '81 CSS Custom Properties', description: bi('覆盖文字（`text-*`）、图标（`icon-*`）、背景（`background-*`）、线条（`line-*`）与语义状态（`success/warning/error/info`）。', '81 semantic CSS variables across text, icon, background, line and status roles.') },
      ],
      a11y: bi(
        '当用户关闭液态玻璃开关、设备不支持 WebGL2 或处于自动化测试环境时，`html[data-bk-glass="off"]` 让全部 34 类组件保持 1:1 几何尺寸与高对比度纯 CSS 令牌外观。',
        'Setting `html[data-bk-glass="off"]` or running without WebGL2 preserves 1:1 geometry and AA/AAA semantic token contrast across all 34 components.',
      ),
    }),
  },
]
