import { bi, componentBlocks, type DocPage } from './types'

export const BK_EXCLUSIVE_PAGES: DocPage[] = [
  {
    slug: 'split-action',
    group: 'components',
    title: bi('分裂动作', 'Split Action'),
    name: 'BkGlassSplitAction',
    verb: bi('分裂 · Split', 'Split'),
    description: bi(
      '单颗入口按钮原地经 WebGL2 元球距离场拉丝分裂为多颗状态按钮、收起时反向回融的液态动作容器。',
      'A 1-to-many metaball liquid droplet split and coalesce container driven by shared WebGL2 distance fields.',
    ),
    signature: bi(
      '运动期间共享距离场邻接软度提升至 `0.48 × h`，纯 GPU `translate3d` 驱动水滴拉丝分离与无幻影回融。',
      'Boosts shared WebGL2 cohesion softness to `0.48 × h` while moving so child buttons stretch, snap apart and coalesce back at 120fps.',
    ),
    hero: 'bk-split-action-basic',
    blocks: componentBlocks({
      item: 'split-action',
      use: [
        bi('项目列表右上角「批量选择」原地分裂为「归档 + 删除所选 + 取消」，或行内二次确认。', 'Toolbar “Batch Select” splitting into “Archive + Delete + Cancel” in place.'),
      ],
      avoid: [
        bi('主动作加右侧下拉目标箭头的常驻合体按钮，请使用独立的 `BkSplitButton`（见「分裂按钮」）。', 'Primary action paired with a target-picker chevron—use `BkSplitButton` instead.'),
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
        { name: 'anchor', type: 'ReactNode', description: bi('始终留在原锚位的按钮（如「选择」原地切换为「取消」）。', 'Anchor button that remains pinned in place.') },
        { name: 'children', type: 'ReactNode', description: bi('展开时从锚钮本体分裂长出的 1–3 颗子操作按钮。', '1–3 child buttons that bud out of the anchor when `expanded` is true.') },
        { name: 'direction', type: "'left' | 'right'", default: "'left'", description: bi('子按钮向锚钮左侧（适合右上角工具栏）或右侧分裂长出。', 'Direction buds emerge relative to the anchor.') },
      ],
      a11y: bi(
        '收起卸载前自动锁定隐藏防止 1 帧残影，且卸载后不留隐藏可聚焦节点，键盘 Tab 顺序始终干净准确。',
        'Unmounts hidden buds cleanly after coalescing so keyboard Tab order never lands on invisible buttons.',
      ),
    }),
  },
  {
    slug: 'split-button',
    group: 'components',
    title: bi('分裂按钮', 'Split Button'),
    name: 'BkSplitButton',
    verb: bi('分流 · Branch', 'Branch'),
    description: bi(
      '左侧高频主动作与右侧下拉目标切换箭头合为一体的双区按钮组件。',
      'A dual-zone button pairing a high-frequency primary action on the left with a target-switching menu chevron on the right.',
    ),
    signature: bi(
      '主动作禁用时右侧箭头仍可独立点开切换目标，按 `Escape` 只收起下拉菜单而不误关外层弹窗。',
      'Keeps the target chevron operable even when the primary action is disabled, and scopes `Escape` cleanly to its menu.',
    ),
    hero: 'bk-split-button-basic',
    blocks: componentBlocks({
      item: 'split-button',
      use: [
        bi('具备默认发布/导出目标，同时允许点右侧箭头切换「线上正式版 / 测试版 / 本地预览」的主行动按钮。', 'Deploy, export or send buttons with a default target and a secondary target-picker menu.'),
      ],
      avoid: [
        bi('无默认主动作、每次点击都必须先展开菜单挑选时，请直接用 `BkGlassDropdownMenu`。', 'Menus without a default primary click action—use `BkGlassDropdownMenu` instead.'),
      ],
      usage: `import { BkSplitButton } from '@/bkdesign'

export function PublishSplit() {
  return (
    <BkSplitButton
      variant="primary"
      menuLabel="切换发布环境"
      onClick={() => console.log('发布')}
      renderMenu={(close) => (
        <div className="bk-menu" role="menu">
          <button className="bk-menu__item" onClick={close}>线上正式版</button>
        </div>
      )}
    >
      发布至线上
    </BkSplitButton>
  )
}`,
      props: [
        { name: 'variant', type: "'primary' | 'secondary'", default: "'primary'", description: bi('整颗分裂按钮的语义层级档位。', 'Visual prominence tier of the split button.') },
        { name: 'onClick', type: '() => void', description: bi('点击左侧主操作区触发的回调。', 'Invoked when the primary left zone is clicked.') },
        { name: 'menuLabel', type: 'string', description: bi('右侧下拉箭头按钮的无障碍读屏名称。', 'Accessible label for the trailing menu trigger button.') },
        { name: 'renderMenu', type: '(close: () => void) => ReactNode', description: bi('自适应定位浮层菜单渲染函数。', 'Render function for the adaptive dropdown menu.') },
      ],
      a11y: bi(
        '左右两区分别为两个独立原生 `<button>`，右侧触发钮自动维护 `aria-haspopup="menu"` 与 `aria-expanded` 状态。',
        'Renders two distinct native `<button>` elements with `aria-haspopup="menu"` and `aria-expanded` on the chevron.',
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
      'Blink 首页与对话流共用的多行富文本指令输入框（`.bk-composer` + `BkPromptEditor`），原生支持 `@` 原子引用标签与填空槽位。',
      'Blink’s rich multi-line prompt composer (`.bk-composer` + `BkPromptEditor`) with CJK IME-safe `@` atomic reference pills and template slots.',
    ),
    signature: bi(
      '以纯文本 `value` 为唯一真源命令式维护 DOM：中文输入法合成零打断，`@模版` / `@技能` 作为整体原子删除与划选。',
      'Uses plain-text `value` as single source of truth with imperative DOM updates so CJK IME composition never breaks and `@` pills act as atomic tokens.',
    ),
    hero: 'bk-prompt-composer-basic',
    blocks: componentBlocks({
      item: 'prompt-composer',
      use: [
        bi('AI 智能体自然语言指令输入、支持 `@` 引用技能/文件/设计模版与剪贴板粘贴文件拦截。', 'AI agent prompt bars supporting `@` skill/file references and clipboard paste interception.'),
      ],
      avoid: [
        bi('普通单行表单字段（如用户名、搜索词），请用 `BkTextField` 或 `BkGlassInput`；附件缩略图瓦片见独立页「附件方瓦」。', 'Standard single-line form fields—use `BkTextField` or `BkGlassInput`; see Attachment Tile for 56×56 file thumbs.'),
      ],
      usage: `import { useState } from 'react'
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
}`,
      props: [
        { name: 'value / onChange', type: 'string / (value: string) => void', description: bi('纯文本序列化真源与变更回调。', 'Plain-text serialized prompt string and change handler.') },
        { name: 'parts', type: 'EditorPart[]', description: bi('由 `value` 解析出的渲染分段：支持 `text` 普通文本、`atom` 不可拆原子引用标签与 `slot` 高亮填空槽位。', 'Parsed segments (`text`, non-breaking `atom` pills and editable `slot` highlights).') },
        { name: 'onPasteFiles', type: '(files: File[]) => boolean', description: bi('拦截剪贴板粘贴图片或文件以便上层转为 `BkAttachmentTile`。', 'Intercepts pasted clipboard files/screenshots.') },
        { name: 'onCaretChange', type: '(offset: number) => void', description: bi('光标字符偏移实时回调，供 `@` 提及浮层精确计算查询前缀。', 'Reports character caret offset for `@` mention popovers.') },
      ],
      a11y: bi(
        '具备 `role="textbox"`、`aria-multiline="true"` 与占位符播报，原子标签在键盘退格与方向键移动时按单字符跨度无感越过。',
        'Exposes `role="textbox"` with `aria-multiline="true"` and atomic keyboard cursor traversal across `@` pills.',
      ),
    }),
  },
  {
    slug: 'attachment-tile',
    group: 'components',
    title: bi('附件方瓦', 'Attachment Tile'),
    name: 'BkAttachmentTile',
    verb: bi('挂载 · Attach', 'Attach'),
    description: bi(
      '56×56 超椭圆文件与图片缩略图附件瓦片，内置扩展名角标、右上角独立移除圆钮与全局路径悬浮提示。',
      'A 56×56 superellipse file and image attachment thumbnail tile with extension badge, remove button and full-path tooltip.',
    ),
    signature: bi(
      '图片走等比裁切封面、文档走扩展名语义排版，悬停通过全局 `BkTooltipLayer` 展示不被输入框裁切的完整文件路径。',
      'Renders cropped image previews or extension badges with viewport-clamped full-path tooltips and independent remove controls.',
    ),
    hero: 'bk-attachment-tile-basic',
    blocks: componentBlocks({
      item: 'attachment-tile',
      use: [
        bi('指令输入框上方待发送附件栏、消息气泡内的已上传文件或截图小瓦片。', 'Pending attachment strips in prompt composers and compact file/image tiles inside chat messages.'),
      ],
      avoid: [
        bi('项目画廊或模版库中需要展示标题与双行描述的大卡片，请使用 `BkCardFile`（见「卡片」）。', 'Gallery cards needing multi-line titles and summaries—use `BkCardFile` instead.'),
      ],
      usage: `import { BkAttachmentTile } from '@/bkdesign'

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
}`,
      props: [
        { name: 'kind', type: "'image' | 'file'", description: bi('图片缩略图模式或普通文件扩展名模式。', 'Image thumbnail mode or file extension badge mode.') },
        { name: 'label / name', type: 'string', description: bi('文件扩展名短标签（如 `md`、`pdf`）与文件名。', 'Short file extension badge and file basename.') },
        { name: 'path', type: 'string', description: bi('悬停时由全局 `BkTooltipLayer` 展示的完整路径文本。', 'Full path displayed in the global tooltip on hover.') },
        { name: 'imageUrl', type: 'string | null', description: bi('`kind="image"` 时的图片缩略图地址。', 'Thumbnail image URL when `kind="image"`.') },
        { name: 'onRemove', type: '() => void', description: bi('传入后在瓦片右上角渲染独立可聚焦的移除按钮。', 'Renders a focusable top-right remove button when provided.') },
      ],
      a11y: bi(
        '主体预览区与右上角移除钮分属独立可聚焦控件，移除钮自动携带多语言无障碍标签，读屏与纯键盘操作互不干扰。',
        'Separates preview and remove actions into distinct focusable controls with localized accessible labels.',
      ),
    }),
  },
  {
    slug: 'choice',
    group: 'components',
    title: bi('点选项', 'Choice'),
    name: 'bk-choice',
    verb: bi('拍板 · Choose', 'Choose'),
    description: bi(
      '智能体在对话流内向用户发起单选或多选拍板提问的无外描边点选项列表（`.bk-choice`）。',
      'In-chat borderless single- or multi-select option rows (`.bk-choice`) for agent clarification and decision cards.',
    ),
    signature: bi(
      '常态去边框感融入面板，选中瞬间点亮深色描边与行尾对勾圆，开启液态玻璃时自动升级为可交互折射项。',
      'Stays borderless at rest, highlights with a crisp stroke and trailing check circle when `aria-checked="true"`.',
    ),
    hero: 'bk-choice-basic',
    blocks: componentBlocks({
      item: 'choice',
      use: [
        bi('智能体在对话流或引导流程中列出 2–5 个带一句话解释的方案供用户点选拍板。', '2–5 conversational decision options with supporting descriptions.'),
      ],
      avoid: [
        bi('设置表单中的普通布尔勾选请用 `BkCheckbox`；紧凑横向视图切换请用 `BkSegmentedControl`。', 'Standard boolean form checkboxes (`BkCheckbox`) or compact toolbar switches (`BkSegmentedControl`).'),
      ],
      usage: `<div className="bk-choice" role="radiogroup" aria-label="部署方式">
  <button type="button" role="radio" aria-checked="true" className="bk-choice__item">
    <span className="bk-choice__text">
      <span className="bk-choice__label">自动同步至 GitHub Pages</span>
      <span className="bk-choice__desc">每次推送主仓后自动增量构建</span>
    </span>
    <span className="bk-choice__check" aria-hidden>✓</span>
  </button>
</div>`,
      props: [
        { name: '.bk-choice', type: 'CSS BEM Container', description: bi('垂直排布的点选项容器（搭配 `role="radiogroup"` 或 `role="group"`）。', 'Vertical stack container for choice rows.') },
        { name: '.bk-choice__item', type: 'CSS BEM Row (aria-checked)', description: bi('40px 最小高度点选行，样式直接绑定在 `aria-checked="true"` 真属性上。', '40px min-height option row styled directly off `aria-checked="true"`.') },
        { name: '.bk-choice__label / __desc', type: 'CSS BEM Elements', description: bi('主选项标题与次级灰补充说明。', 'Primary option title and secondary description line.') },
        { name: '.bk-choice__check', type: 'CSS BEM Indicator', description: bi('行尾选中态对勾圆指示器。', 'Trailing circular checkmark badge.') },
      ],
      a11y: bi(
        '视觉选中态直接取自 `role="radio"` / `role="checkbox"` 的 `aria-checked` 真属性，从根源杜绝视觉态与读屏播报不一致。',
        'Binds visual selection directly to `aria-checked` and `disabled` so screen-reader and visual states never diverge.',
      ),
    }),
  },
  {
    slug: 'field',
    group: 'components',
    title: bi('表单字段组', 'Form Field'),
    name: 'bk-field',
    verb: bi('编组 · Field', 'Field'),
    description: bi(
      '统一设置页与弹窗表单的纵排/横排双态字段编组（`.bk-field`），集中管理标题、必填星号、辅助提示与语义红报错。',
      'Vertical and horizontal form field layout groups (`.bk-field`) unifying labels, required markers, hints and validation errors.',
    ),
    signature: bi(
      '默认纵排承载输入框（6px 紧凑间距），叠 `--row` 即刻切换为「左标题说明 + 右开关/下拉」两端对齐行。',
      'Stacks label + input + hint vertically by default, or aligns label-left / control-right via `.bk-field--row`.',
    ),
    hero: 'bk-field-basic',
    blocks: componentBlocks({
      item: 'field',
      use: [
        bi('设置面板、新建项目弹窗与连接器配置表单中的所有「标签 + 控件 + 说明/报错」编组。', 'Every label + control + hint/error group across settings panels and modal forms.'),
      ],
      avoid: [
        bi('不需要标题与辅助提示的独立搜索条或行内重命名框，直接渲染 `BkGlassSearch` 或 `BkTextField` 即可。', 'Standalone search bars or inline rename inputs without external labels.'),
      ],
      usage: `<div className="bk-field bk-field--row">
  <div className="bk-field__text">
    <span className="bk-field__label">自动同步更新日志</span>
    <span className="bk-field__hint">每次推送主仓后自动更新组件站</span>
  </div>
  <BkSwitch size="md" aria-label="自动同步更新日志" checked={on} onChange={setOn} />
</div>`,
      props: [
        { name: '.bk-field / .bk-field--row', type: 'CSS BEM', description: bi('默认纵排（6px 间距）；叠 `--row` 切换为水平两端对齐开关行（12px 间距）。', 'Vertical field stack by default; `--row` switches to a horizontal label + control row.') },
        { name: '.bk-field__label--required', type: 'CSS Modifier', description: bi('自动追加语义错误色必填星号 ` *`。', 'Appends a semantic error-colored required asterisk.') },
        { name: '.bk-field__hint', type: 'CSS Element', description: bi('三级灰辅助说明文字。', 'Tertiary muted helper text.') },
        { name: '.bk-field__error', type: 'CSS Element', description: bi('语义红校验报错文字（配合 `role="alert"`）。', 'Semantic red validation error message.') },
      ],
      a11y: bi(
        '配合原生 `<label htmlFor>` 与错误行 `role="alert"`，让所有表单控件都具备明确的读屏名称与即时校验反馈。',
        'Pairs with native `<label htmlFor>` and `role="alert"` error lines for accessible form validation.',
      ),
    }),
  },
  {
    slug: 'chip',
    group: 'components',
    title: bi('筛选药丸', 'Filter Chip'),
    name: 'bk-chip / bk-ref-tag',
    verb: bi('筛选 · Filter', 'Filter'),
    description: bi(
      '模版库与技能画廊顶部的可交互分类筛选药丸（`.bk-chip`）及富文本内联品牌色引用胶囊（`.bk-ref-tag`）。',
      'Interactive category filter pills (`.bk-chip`) and inline brand-tinted `@` reference capsules (`.bk-ref-tag`).',
    ),
    signature: bi(
      '32px 无描边药丸在选中时高对比度反色高亮，暗色主题悬停经过特异性加固绝不发生对比度丢失。',
      '32px borderless filter pills invert cleanly when active, with protected dark-mode hover contrast.',
    ),
    hero: 'bk-chip-basic',
    blocks: componentBlocks({
      item: 'chip',
      use: [
        bi('画廊/列表顶部分类筛选条（`.bk-chip--action`）、卡片只读分类小标签（`.bk-chip--static`）与正文 `@` 引用胶囊（`.bk-ref-tag`）。', 'Gallery filter bars (`.bk-chip--action`), static category tags (`.bk-chip--static`) and `@` mention pills (`.bk-ref-tag`).'),
      ],
      avoid: [
        bi('表达「成功 / 警告 / 报错」等运行状态请用 `BkStatus`（见「徽章」）；键盘快捷键请用 `.bk-kbd`（见「快捷键键帽」）。', 'Health/status indicators (`BkStatus`) or keyboard shortcut hints (`.bk-kbd`).'),
      ],
      usage: `<button type="button" aria-selected="true" className="bk-chip bk-chip--action is-active">
  液态玻璃
</button>`,
      props: [
        { name: '.bk-chip--action', type: '32px Interactive Pill', description: bi('可点击筛选药丸，配合 `aria-selected="true"` 或 `.is-active` 高亮当前分类。', '32px interactive filter pill with high-contrast active state.') },
        { name: '.bk-chip--static / --compact', type: '24px / 20px Tag', description: bi('只读分类展示标签与紧凑超椭圆小标签。', 'Read-only metadata tag in 24px default or 20px compact height.') },
        { name: '.bk-ref-tag', type: '24px Inline Capsule', description: bi('内联品牌色引用胶囊，明暗主题下自动通过 `color-mix` 保持可读对比度。', '24px inline brand-tinted reference capsule.') },
      ],
      a11y: bi(
        '可交互筛选药丸使用原生 `<button aria-selected>`，完整支持键盘 Tab 巡航与空格/回车切换分类。',
        'Interactive filter pills use native `<button aria-selected>` elements with full keyboard activation.',
      ),
    }),
  },
  {
    slug: 'kbd',
    group: 'components',
    title: bi('快捷键键帽', 'Keyboard Keycap'),
    name: 'bk-kbd',
    verb: bi('速达 · Shortcut', 'Shortcut'),
    description: bi(
      '用于菜单项、命令面板底栏与全局检索提示的 0.5px 细边微雕等宽快捷键键帽（`.bk-kbd`）。',
      'Sculpted 0.5px-hairline monospace keyboard shortcut keycaps (`.bk-kbd`) for menus, footers and command palettes.',
    ),
    signature: bi(
      '采用超椭圆圆角与等宽字体对齐，提供标准 20px 与紧凑 18px（`--sm`）两档高度，不抢正文视觉重心。',
      'Monospace superellipse keycap in 20px default and 18px `--sm` tiers that sits quietly beside menu labels.',
    ),
    hero: 'bk-kbd-basic',
    blocks: componentBlocks({
      item: 'kbd',
      use: [
        bi('快捷键列表、命令面板提示、按钮悬浮气泡或空态引导中的按键组合展示（如 `⌘` + `K`）。', 'Displaying keyboard combinations like `⌘` `K` in menus, command bars and onboarding hints.'),
      ],
      avoid: [
        bi('普通代码标识符或命令行片段请用语义 `<code>`，不要套 `.bk-kbd` 键帽样式。', 'Inline code identifiers or shell flags—use `<code>` instead.'),
      ],
      usage: `<span className="inline-flex items-center gap-1">
  <kbd className="bk-kbd">⌘</kbd>
  <kbd className="bk-kbd">K</kbd>
</span>`,
      props: [
        { name: '.bk-kbd', type: '20px Keycap', description: bi('标准 20px 高快捷键键帽。', 'Standard 20px height shortcut keycap.') },
        { name: '.bk-kbd--sm', type: '18px Compact Keycap', description: bi('密集列表或行内小字旁的 18px 紧凑键帽。', 'Compact 18px keycap for dense rows.') },
      ],
      a11y: bi(
        '始终使用 HTML 原生语义标签 `<kbd class="bk-kbd">`，让辅助技术准确识别其为键盘按键输入提示。',
        'Uses the semantic HTML `<kbd>` element so assistive technologies announce keyboard input hints accurately.',
      ),
    }),
  },
  {
    slug: 'tooltip',
    group: 'components',
    title: bi('悬浮提示', 'Tooltip'),
    name: 'BkTooltipLayer',
    verb: bi('提示 · Hint', 'Hint'),
    description: bi(
      '全站单例挂载、基于事件委托的视口防裁切悬浮提示层（`BkTooltipLayer` + `[data-tooltip]`）。',
      'A single-mount, event-delegated global tooltip layer (`BkTooltipLayer` + `[data-tooltip]`) with automatic viewport collision clamping.',
    ),
    signature: bi(
      '应用根部只挂一个 `<BkTooltipLayer />`：任何滚动容器或贴边图标按钮的气泡都绝不被父级 `overflow: hidden` 切半。',
      'Mount `<BkTooltipLayer />` once at the root so `[data-tooltip]` on any control renders crisp and viewport-clamped without overflow clipping.',
    ),
    hero: 'bk-tooltip-basic',
    blocks: componentBlocks({
      item: 'tooltip',
      use: [
        bi('所有纯图标按钮（`BkIconBtn` 自动接入）、截断路径补充说明及快捷按钮的一句话短提示。', 'Icon-only buttons (`BkIconBtn` wires this automatically), truncated paths and concise control hints.'),
      ],
      avoid: [
        bi('内含可点击按钮、输入框或多段图文的气泡浮层，请改用 `BkGlassPopover`（见「弹出框」）。', 'Interactive popups containing buttons, links or inputs—use `BkGlassPopover` instead.'),
      ],
      usage: `// 根组件挂载一次 <BkTooltipLayer /> 后，任意元素声明 data-tooltip 即可：
<button
  type="button"
  className="bk-button bk-button--secondary bk-tooltip"
  data-tooltip="复制当前页面的 Markdown 规范"
  data-tooltip-placement="top"
>
  复制规范
</button>`,
      props: [
        { name: 'BkTooltipLayer', type: '() => ReactPortal | null', description: bi('全局单例提示层组件，挂载在应用根部统一监听指针悬停与键盘聚焦。', 'Global singleton layer mounted once at the application root.') },
        { name: 'data-tooltip', type: 'string', description: bi('触发元素上声明的纯文本提示内容。', 'Plain-text tooltip copy declared on any trigger element.') },
        { name: 'data-tooltip-placement', type: "'top' | 'bottom'", default: "'top'", description: bi('首选弹出方位，贴近视口上下边缘时自动翻转并做左右防溢出夹紧。', 'Preferred side with automatic viewport flip and horizontal edge clamping.') },
      ],
      a11y: bi(
        '同时响应指针悬停与键盘 `:focus-visible`，按下 `Escape`、页面发生滚动或窗口失焦时立即收起，绝不残留遮挡界面。',
        'Activates on both pointer hover and keyboard `:focus-visible`, dismissing immediately on `Escape`, scroll or blur.',
      ),
    }),
  },
  {
    slug: 'floating-pill',
    group: 'components',
    title: bi('浮动胶囊', 'Floating Pill'),
    name: 'bk-floating-pill',
    verb: bi('悬浮 · Float', 'Float'),
    description: bi(
      '悬浮在长列表或画布边缘的圆角状态与快捷回跳胶囊（`.bk-floating-pill`），开启液态玻璃时自动升级为磨砂折射浮片。',
      'Rounded status and jump-to-latest pills floating over canvases or scroll views (`.bk-floating-pill`), upgraded automatically by `BkGlassBridge`.',
    ),
    signature: bi(
      '兼顾只读边缘状态提示（`--sm` / `--warn` / `--error`）与可点击悬浮动作（`--interactive`，如「回到最新消息」）。',
      'Supports both compact edge status indicators (`--sm`, `--warn`, `--error`) and clickable floating triggers (`--interactive`).',
    ),
    hero: 'bk-floating-pill-basic',
    blocks: componentBlocks({
      item: 'floating-pill',
      use: [
        bi('长对话流底部「回到最新消息 ↓」悬浮钮、画布角落实时同步/离线状态小胶囊。', '“Jump to latest ↓” scroll pills and corner sync/offline canvas status capsules.'),
      ],
      avoid: [
        bi('常规页面主操作按钮请用 `BkGlassButton`；应用容器居中上方瞬态全局通知请用 `bkGlassToast`。', 'Primary page buttons (`BkGlassButton`) or transient top-center notifications (`bkGlassToast`).'),
      ],
      usage: `<button type="button" className="bk-floating-pill bk-floating-pill--interactive">
  回到最新消息 ↓
</button>`,
      props: [
        { name: '.bk-floating-pill', type: 'CSS BEM Base', description: bi('带浮起阴影与细描边的全圆角悬浮胶囊基类。', 'Rounded floating pill base with elevation shadow.') },
        { name: '.bk-floating-pill--interactive', type: 'CSS Modifier', description: bi('赋予悬停与按压反馈的可点击交互态。', 'Adds pointer hover and active press states for `<button>` pills.') },
        { name: '.bk-floating-pill--sm', type: 'CSS Modifier', description: bi('紧凑小号边缘状态胶囊。', 'Compact small size tier.') },
        { name: '.bk-floating-pill--warn / --error', type: 'CSS Modifier', description: bi('橙色警示与红色异常语义态。', 'Warning and error semantic tint modifiers.') },
      ],
      a11y: bi(
        '可点击胶囊采用原生 `<button>` 保留完整键盘焦点环；只读状态胶囊可配合 `role="status"` 播报状态变更。',
        'Interactive pills use native `<button>` elements with focus-visible rings; read-only pills pair cleanly with `role="status"`.',
      ),
    }),
  },
  {
    slug: 'bubble',
    group: 'components',
    title: bi('对话气泡', 'Chat Bubble'),
    name: 'bk-bubble',
    verb: bi('交谈 · Converse', 'Converse'),
    description: bi(
      '智能体对话流中承接用户消息、紧凑追问与任务回执的平滑超椭圆消息气泡（`.bk-bubble`）。',
      'Smooth superellipse chat message, compact follow-up and status receipt bubbles (`.bk-bubble`) for conversational streams.',
    ),
    signature: bi(
      '提供 20px 标准消息气泡、16px 行内追问气泡（`--compact`）与带状态图标的回执气泡（`--status`）三档层级。',
      'Three conversational tiers: 20px standard message bubble, 16px `--compact` follow-up and `--status` receipt card.',
    ),
    hero: 'bk-bubble-basic',
    blocks: componentBlocks({
      item: 'bubble',
      use: [
        bi('对话流右侧用户发送的自然语言消息、连续追问短句以及「已完成校验」等内联状态回执卡。', 'User prompt bubbles, short follow-up turns and inline completion receipt bubbles in chat streams.'),
      ],
      avoid: [
        bi('鼠标悬停才出现的控件说明请用 `BkTooltipLayer`（见「悬浮提示」）；可交互浮层面板请用 `BkGlassPopover`。', 'Hover control tooltips (`BkTooltipLayer`) or interactive floating panels (`BkGlassPopover`).'),
      ],
      usage: `<div className="bk-bubble">
  帮我按 BKDesign 规范检查当前页面的颜色令牌
</div>`,
      props: [
        { name: '.bk-bubble', type: 'CSS BEM Base', description: bi('20px 平滑超椭圆圆角的标准用户对话气泡。', '20px superellipse standard user message bubble.') },
        { name: '.bk-bubble--compact', type: 'CSS Modifier', description: bi('16px 圆角、内距更紧凑的连续追问短气泡。', '16px compact follow-up message bubble.') },
        { name: '.bk-bubble--status', type: 'CSS Modifier', description: bi('图标 + 单行说明的任务状态回执气泡。', 'Icon + single-line status receipt bubble.') },
      ],
      a11y: bi(
        '遵循 `--bk-color-text-primary` 与气泡底色高对比度配对，长句自动折行不溢出，正文支持自由划选复制。',
        'Maintains high text-to-surface token contrast across light, dark and elegant themes with clean word wrapping and text selection.',
      ),
    }),
  },
  {
    slug: 'notice',
    group: 'components',
    title: bi('提醒卡', 'Notice'),
    name: 'BkNotice',
    verb: bi('告知 · Inform', 'Inform'),
    description: bi(
      '承接面板与表单内块级异常、风险提醒与状态说明的通用卡片 `BkNotice`，以及单行轻量变体 `BkNoticeInline`。',
      'Block-level status, warning and error callout cards (`BkNotice`) plus single-line inline status feedback (`BkNoticeInline`).',
    ),
    signature: bi(
      '将散落各处的红黄提示条收口为统一「标题 + 说明 + 右下操作区」骨架，暗色主题自动调和微染底色与描边。',
      'Standardizes ad-hoc warning and error banners into one token-driven title + description + bottom-right action card.',
    ),
    hero: 'bk-notice-basic',
    blocks: componentBlocks({
      item: 'notice',
      use: [
        bi('设置页顶部授权异常提醒、连接器断连重试卡（`BkNotice`）与操作行旁的一句话连接状态（`BkNoticeInline`）。', 'Persistent panel warnings/errors with retry buttons (`BkNotice`) and inline status lines (`BkNoticeInline`).'),
      ],
      avoid: [
        bi('几秒后可自动消失的操作成功反馈请用单行 `bkGlassToast`；列表无数据占位请用 `.bk-empty`（见「空状态」）。', 'Auto-dismissing transient feedback (`bkGlassToast`) or empty list placeholders (`.bk-empty`).'),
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
        { name: 'title / description', type: 'ReactNode', description: bi('14px/22px 提示标题与 12px/20px 补充说明。', '14px/22px notice heading and 12px/20px supporting description.') },
        { name: 'tone', type: "'neutral' | 'warning' | 'error'", default: "'neutral'", description: bi('块级提醒卡语义色调（`BkNoticeInline` 额外支持 `success`）。', 'Semantic card tone (`BkNoticeInline` also supports `success`).') },
        { name: 'actions', type: 'ReactNode', description: bi('右下角操作按钮插槽（组合 `.bk-button`）。', 'Bottom-right action button slot.') },
        { name: 'role', type: "'status' | 'alert'", default: "'status'", description: bi('无障碍播报级别：`alert` 自动绑定 `aria-live="assertive"`。', 'ARIA live region politeness (`alert` switches to assertive).') },
      ],
      a11y: bi(
        '组件根据 `role` 自动输出 `aria-live="polite"` 或 `"assertive"`，操作区采用标准原生按钮保证键盘可达。',
        'Automatically wires `aria-live` from `role` while keeping trailing action buttons in natural tab order.',
      ),
    }),
  },
  {
    slug: 'empty',
    group: 'components',
    title: bi('空状态', 'Empty State'),
    name: 'bk-empty',
    verb: bi('留白 · Await', 'Await'),
    description: bi(
      '列表为空、检索无结果或侧栏暂无记录时的通用空状态骨架（`.bk-empty`），搭配透明底手绘主体插图与引导动作。',
      'Canonical empty-state container (`.bk-empty`) pairing transparent hand-drawn illustrations with concise guidance and next-step actions.',
    ),
    signature: bi(
      '收敛全站 52+ 处零散空态为「透明插图 + 标题 + 摘要 + 单一行动点」标准层次，提供整页默认档与侧栏 `--sm` 紧凑档。',
      'Consolidates 52+ empty views into a clean illustration + title + description + action hierarchy across default and `--sm` tiers.',
    ),
    hero: 'bk-empty-basic',
    blocks: componentBlocks({
      item: 'empty',
      use: [
        bi('项目列表首次空白引导、搜索过滤零匹配提示、侧栏或弹窗内嵌列表暂无记录占位（`.bk-empty--sm`）。', 'First-run empty project lists, zero-result search states and compact sidebar placeholders (`.bk-empty--sm`).'),
      ],
      avoid: [
        bi('接口报错或断网异常导致没拉到数据时，应使用带「重试」入口的 `BkNotice`（见「提醒卡」），不要伪装成空列表。', 'API or network failures—surface an actionable `BkNotice` with Retry instead of disguising errors as empty data.'),
      ],
      usage: `<div className="bk-empty">
  <img className="bk-empty__illustration" src="/illustrations/empty-state/projects.png" alt="" />
  <p className="bk-empty__title">还没有创建项目</p>
  <p className="bk-empty__desc">输入一句话交代任务，Blink 会在本机或云端帮你完成。</p>
  <div className="bk-empty__action">
    <button className="bk-button bk-button--primary bk-button--sm">新建项目</button>
  </div>
</div>`,
      props: [
        { name: '.bk-empty / .bk-empty--sm', type: 'CSS BEM Container', description: bi('整页居中默认档与面板/侧栏内嵌紧凑档。', 'Full-pane default empty state and compact `--sm` panel variant.') },
        { name: '.bk-empty__illustration', type: 'CSS BEM Image', description: bi('透明背景主体插图（自动在暗色主题下柔和适配亮度对比）。', 'Transparent PNG/WebP illustration slot.') },
        { name: '.bk-empty__title / __desc / __action', type: 'CSS BEM Elements', description: bi('主标题、辅助引导说明与底部单一行动按钮容器。', 'Heading, supporting copy and optional CTA wrapper.') },
      ],
      a11y: bi(
        '纯装饰空态插图统一设置 `alt=""`，避免屏幕阅读器朗读冗长图片文件名，把读屏焦点直接留给标题与行动按钮。',
        'Decorative empty-state illustrations carry `alt=""` so screen readers announce the title and action cleanly.',
      ),
    }),
  },
  {
    slug: 'loading',
    group: 'components',
    title: bi('加载指示器', 'Loading'),
    name: 'BkLoading',
    verb: bi('等待 · Blink', 'Blink'),
    description: bi(
      'Blink 标志性的双眼眨动加载指示器 `BkLoading`，按所在承载面底色提供浅灰底、白卡底与深色底三档瞳孔对比。',
      'Blink’s signature blinking-eyes loading indicator (`BkLoading`) calibrated across gray, white-card and dark surface tones.',
    ),
    signature: bi(
      '34px 整页档与 24px 局部 `sm` 档同名对齐，白卡上传 `tone="white"` 自动补浅灰眼白轮廓防止融底。',
      'Offers 34px page-level and 24px `sm` panel sizes, with `tone="white"` and `tone="dark"` eye-contrast presets.',
    ),
    hero: 'bk-loading-basic',
    blocks: componentBlocks({
      item: 'loading',
      use: [
        bi('工作区初始化、弹窗或卡片局部异步数据读取（白卡内传 `size="sm" tone="white"`）。', 'Workspace startup and panel/card data loading (`size="sm" tone="white"` on white cards).'),
      ],
      avoid: [
        bi('按钮点击后的提交等待请用 `BkGlassActionButton`；智能体对话流的多步执行明细请用 `StepBar`（见「过程步骤条」）。', 'Button-scoped async submits (`BkGlassActionButton`) or multi-step AI tool logs (`StepBar`).'),
      ],
      usage: `import { BkLoading } from '@/bkdesign'

export function PanelLoader() {
  return <BkLoading label="正在读取配置…" size="sm" tone="white" />
}`,
      props: [
        { name: 'label', type: 'string', description: bi('双眼图标右侧可选的简短状态文案。', 'Optional concise status label beside the blinking eyes.') },
        { name: 'size', type: "'sm' | undefined", description: bi('默认 34px（整页/大区域）；`sm` 24px（卡片、侧栏局部加载）。', '34px default or 24px `sm` for bounded containers.') },
        { name: 'tone', type: "'white' | 'dark' | undefined", description: bi('承载面底色适配：白底卡片传 `white`，深色画布传 `dark`。', 'Surface contrast preset (`white` on white cards, `dark` on dark surfaces).') },
      ],
      a11y: bi(
        '根节点自带 `role="status"` 与 `aria-live="polite"`；系统开启 `prefers-reduced-motion` 时眨眼动画自动放缓停驻。',
        'Exposes `role="status"` with `aria-live="polite"` and respects `prefers-reduced-motion`.',
      ),
    }),
  },
  {
    slug: 'step-bar',
    group: 'components',
    title: bi('过程步骤条', 'Step Bar'),
    name: 'StepBar',
    verb: bi('推进 · Step', 'Step'),
    description: bi(
      '智能体对话流中展示工具调用、代码读写与构建进度的可折叠扫光步骤条 `StepBar`。',
      'A collapsible shimmer-swept process row (`StepBar`) displaying live tool calls, file edits and verification logs in assistant streams.',
    ),
    signature: bi(
      '执行中标题叠加平铺流光扫过且绝不吃字，收起态自动将隐藏明细移出键盘 Tab 序并支持 `Escape` 一键折叠。',
      'Sweeps a seamless tiled shimmer across active labels while excluding collapsed log details from keyboard tab order.',
    ),
    hero: 'bk-step-bar-basic',
    blocks: componentBlocks({
      item: 'step-bar',
      use: [
        bi('AI 智能体执行阶段的工具调用行、测试运行实时日志折叠块、同步流水线分步回执。', 'AI agent tool-execution rows, collapsible build/test output logs and pipeline step indicators.'),
      ],
      avoid: [
        bi('常规静态帮助文档或 FAQ 问答折叠列表，请使用液态玻璃手风琴 `BkGlassAccordion`（见「手风琴」）。', 'Static FAQ or documentation disclosure lists—use `BkGlassAccordion` instead.'),
      ],
      usage: `import { useState } from 'react'
import { StepBar } from '@/bkdesign'

export function AgentStep() {
  const [open, setOpen] = useState(false)
  return (
    <StepBar label="运行样式令牌守卫" executing open={open} onToggle={() => setOpen(!open)}>
      <pre>✓ 0 hardcoded hex colors</pre>
    </StepBar>
  )
}`,
      props: [
        { name: 'label', type: 'string', description: bi('单行步骤摘要标题。', 'Single-line step summary label.') },
        { name: 'icon', type: 'ReactNode', description: bi('前置 16px 语义图标节点。', 'Leading 16px semantic icon.') },
        { name: 'executing', type: 'boolean', default: 'false', description: bi('为 `true` 时开启标题流光扫过动效。', 'Enables the active shimmer sweep animation across `label`.') },
        { name: 'open / onToggle', type: 'boolean / () => void', description: bi('控制下方明细日志面板的展开与收起。', 'Controlled expand/collapse state and toggle callback.') },
      ],
      a11y: bi(
        '触发行采用原生 `<button aria-expanded>`，折叠态对明细区施加 `visibility: hidden` 防止隐藏链接或代码框抢走 Tab 焦点。',
        'Uses `<button aria-expanded>` and applies `visibility: hidden` when collapsed so hidden nodes never trap keyboard focus.',
      ),
    }),
  },
  {
    slug: 'panel',
    group: 'components',
    title: bi('面板', 'Panel'),
    name: 'bk-panel / bk-section-head',
    verb: bi('分区 · Section', 'Section'),
    description: bi(
      '设置页、详情侧栏与内嵌代码块使用的非卡片结构化分组面板（`.bk-panel`）与标准分区标题行（`.bk-section-head`）。',
      'Structured non-card grouping containers (`.bk-panel`) and standard left-title / right-action section headers (`.bk-section-head`).',
    ),
    signature: bi(
      '`.bk-panel` 自动将内部嵌套控件的 `--bk-control-fill` 切换为反衬底色，无需为面板里的按钮或输入框手写第二套深浅样式。',
      'Automatically flips nested `--bk-control-fill` contrast so controls inside a panel remain effortlessly legible.',
    ),
    hero: 'bk-panel-basic',
    blocks: componentBlocks({
      item: 'panel',
      use: [
        bi('设置分组容器（`.bk-panel`）、弹窗内次级信息块（`.bk-panel--inset`）、等宽命令块（`.bk-panel--code`）与分区头（`.bk-section-head`）。', 'Settings groups (`.bk-panel`), inset sub-blocks (`--inset`), command snippets (`--code`) and section headers (`.bk-section-head`).'),
      ],
      avoid: [
        bi('叠加在彩色背景上的折射焦点卡请用 `BkGlassCard`；画布底部悬浮图标坞请用 `.bk-dock`（见「浮动工具坞」）。', 'Refractive focal cards (`BkGlassCard`) or floating canvas icon toolbars (`.bk-dock`).'),
      ],
      usage: `<div className="bk-panel">
  <div className="bk-panel__head">
    <h3 className="bk-panel__title">同步命令</h3>
  </div>
  <div className="bk-panel__body">
    <div className="bk-panel bk-panel--inset bk-panel--code">pnpm run sync:bkdesign</div>
  </div>
</div>`,
      props: [
        { name: '.bk-panel (--lg / --inset / --code)', type: 'CSS BEM Container', description: bi('带 `__head`、`__body`、`__foot` 插槽的结构化面板，支持大圆角、内嵌浅底与等宽代码态。', 'Structured container with `__head`, `__body`, `__foot` slots and `--lg`, `--inset`, `--code` modifiers.') },
        { name: '.bk-section-head', type: 'CSS BEM Header', description: bi('左「标题 + 说明」右「不折行动作组」的标准分区头布局。', 'Left title/copy + right non-wrapping actions row.') },
      ],
      a11y: bi(
        '保持语义 `<section>` 与标题层级（`h2`/`h3`），内嵌代码面板保留高对比度文本选区与键盘横向滚动可读性。',
        'Preserves semantic `<section>` and heading hierarchy while maintaining AA/AAA nested control contrast.',
      ),
    }),
  },
  {
    slug: 'dock',
    group: 'components',
    title: bi('浮动工具坞', 'Floating Dock'),
    name: 'bk-dock',
    verb: bi('驻留 · Dock', 'Dock'),
    description: bi(
      '悬浮在网页可视化精修或流程画布底部的同心超椭圆图标工具坞（`.bk-dock`），开启液态玻璃时自动具备实时折射底纹能力。',
      'A concentric-superellipse floating icon toolbar (`.bk-dock`) anchored over visual editing canvases and upgraded by `BkGlassBridge`.',
    ),
    signature: bi(
      '严格遵循同心圆角公式（外高 40px = 4px 内距 + 32px `BkIconBtn`，外圆角 16px = 4px + 内圆角 12px），支持深色地面专用档 `--dark`。',
      'Follows concentric geometry (40px height = 4px padding + 32px `BkIconBtn`, 16px outer radius = 4 + 12) with a `--dark` canvas preset.',
    ),
    hero: 'bk-dock-basic',
    blocks: componentBlocks({
      item: 'dock',
      use: [
        bi('画布底部居中工具切换条（点选 / 绘制 / 居中 / 属性滑块精修）与全屏预览悬浮控制条。', 'Centered bottom canvas toolbars (Select / Draw / Fit / Inspector) and fullscreen preview controls.'),
      ],
      avoid: [
        bi('常规顶栏内的紧凑按钮簇请用 `BkGlassButtonGroup`（见「按钮组」）。', 'Standard inline header button clusters—use `BkGlassButtonGroup` instead.'),
      ],
      usage: `<div className="bk-dock" role="toolbar" aria-label="画布工具">
  <BkIconBtn size="md" variant="ghost" icon="cursor" aria-label="点选" tooltip="点选" aria-pressed="true" />
  <span className="bk-dock__divider" aria-hidden />
  <BkIconBtn size="md" variant="ghost" icon="sliders" aria-label="精修" tooltip="精修" />
</div>`,
      props: [
        { name: '.bk-dock', type: '40px Floating Toolbar', description: bi('容纳 `size="md" variant="ghost"` 图标按钮的毛玻璃浮动工具坞。', '40px floating toolbar housing `md` ghost `BkIconBtn` items.') },
        { name: '.bk-dock--dark', type: 'CSS Modifier', description: bi('压在深黑或网格画布地面上的固定深色悬浮档。', 'Fixed dark-chrome variant for dark canvas grounds.') },
        { name: '.bk-dock__divider', type: 'CSS Element', description: bi('工具分组之间的 1px 柔和竖向分隔线。', 'Subtle 1px vertical group divider inside the dock.') },
      ],
      a11y: bi(
        '外层声明 `role="toolbar"` 与 `aria-label`，内部每颗 `BkIconBtn` 均带 `aria-pressed` 激活态与全局防裁切悬浮提示。',
        'Pairs `role="toolbar"` with `aria-pressed` states and viewport-clamped tooltips on every tool icon.',
      ),
    }),
  },
  {
    slug: 'feature-banner',
    group: 'components',
    title: bi('入口横幅', 'Feature Banner'),
    name: 'EntryFeatureBanner',
    verb: bi('导览 · Introduce', 'Introduce'),
    description: bi(
      '技能库、外部连接器、定时自动化等一级功能入口页顶部的柔光玻璃主题横幅 `EntryFeatureBanner`。',
      'Top-level feature introduction banner (`EntryFeatureBanner`) with semantic hue-tinted backdrop and side illustration for primary workspace pages.',
    ),
    signature: bi(
      '按功能域（`skills` / `connectors` / `automations`）通过 `--bk-glass-hue` 注入柔和主题光晕，右侧插图在窄屏下自动优雅收起。',
      'Tints its surface subtly via `--bk-glass-hue` per feature domain while collapsing decorative artwork cleanly on narrow viewports.',
    ),
    hero: 'bk-feature-banner-basic',
    blocks: componentBlocks({
      item: 'feature-banner',
      use: [
        bi('一级导航功能页（技能宿主、连接器目录、定时任务中心）顶部的能力定位与价值说明横幅。', 'Hero introduction banners at the top of primary workspace destinations (Skills, Connectors, Automations).'),
      ],
      avoid: [
        bi('需要用户处理风险或报错的系统通知，请改用 `BkNotice`（见「提醒卡」），不要做成装饰横幅。', 'Actionable warnings or error alerts—use `BkNotice` instead of a decorative feature banner.'),
      ],
      usage: `import { EntryFeatureBanner } from '@/bkdesign'

export function SkillsHero() {
  return (
    <EntryFeatureBanner
      kind="skills"
      title="开源技能宿主"
      description="声明能力契约与运行期真门，让有价值的技能在本地可预期跑通。"
      imageSrc="/page-banners/skills.webp"
    />
  )
}`,
      props: [
        { name: 'kind', type: "'skills' | 'connectors' | 'automations'", description: bi('决定横幅柔光主题色相的功能域类型。', 'Feature domain controlling the banner’s `--bk-glass-hue` accent.') },
        { name: 'title / description', type: 'ReactNode', description: bi('横幅左侧主标题与一句话价值说明。', 'Primary banner heading and concise value proposition.') },
        { name: 'imageSrc', type: 'string', description: bi('右侧主题插图资源地址。', 'Illustration asset URL displayed on the trailing side.') },
        { name: 'actions', type: 'ReactNode', description: bi('可选的操作入口按钮插槽。', 'Optional action slot.') },
      ],
      a11y: bi(
        '采用语义 `<section aria-label>` 包裹标题与说明，右侧纯装饰插图标记 `aria-hidden="true"` 不干扰读屏顺序。',
        'Renders `<section aria-label>` with `aria-hidden="true"` on decorative artwork.',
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
      'Mount `<BkGlassBridge />` once at the root to upgrade `.bk-*` CSS surfaces to WebGL2 refraction—and flip `data-bk-glass="off"` anytime for zero-GPU CSS.',
    ),
    hero: 'bk-glass-tokens-basic',
    blocks: componentBlocks({
      item: 'glass-tokens',
      use: [
        bi('在应用根组件挂载 `<BkGlassBridge />` 并提供「设置 → 外观 → 液态玻璃质感」用户开关（`useBkGlassEnabled`）。', 'Root mounting of `<BkGlassBridge />` and wiring an Appearance → Liquid Glass user preference toggle.'),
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
        '当用户关闭液态玻璃开关、设备不支持 WebGL2 或处于自动化测试环境时，`html[data-bk-glass="off"]` 让全部组件保持 1:1 几何尺寸与高对比度纯 CSS 令牌外观。',
        'Setting `html[data-bk-glass="off"]` or running without WebGL2 preserves 1:1 geometry and AA/AAA semantic token contrast across every component.',
      ),
    }),
  },
]
