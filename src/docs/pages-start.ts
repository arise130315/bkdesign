import { REPO_URL, SITE_ORIGIN } from '../site/i18n'
import { bi, h, type DocPage } from './types'

export const START_PAGES: DocPage[] = [
  {
    slug: 'introduction',
    group: 'start',
    title: bi('简介', 'Introduction'),
    description: bi(
      'Blink 的 WebGL2 液态玻璃与语义令牌 React 组件库。复制源码即可获得与演示完全一致的效果。',
      'Glass & semantic-token React components from Blink. Copy the files and get the exact demo look.',
    ),
    blocks: [
      {
        type: 'p',
        text: bi(
          'BKDesign 是 Blink 开源的设计系统与 React 组件库，将 22 类 WebGL2 液态玻璃物理交互与 12 类工作区通用组件、81 色 `--bk-color-*` 语义令牌合为一体。它不绑定笨重的黑盒运行时——每一份源码与样式表都与 Blink 主仓实时同步，复制进项目即完全归您掌控。',
          'BKDesign is Blink’s open-source design system and React component suite, uniting 22 WebGL2 Liquid Glass physical interactions with 12 workspace primitives and 81 `--bk-color-*` semantic tokens. Every component syncs directly from Blink’s production codebase so you own the exact source.',
        ),
      },
      { type: 'index' },
      h('工作原理', 'How it works'),
      {
        type: 'list',
        items: [
          bi(
            '**单一共享引擎。** 全页所有液态玻璃表面共用同一个零第三方图形库依赖的 WebGL2 上下文（仅滑块、开关与复选框采用独立的轻量控件渲染器），配合 iOS 26 月牙双高光与 1.24× 悬停光标流光。',
            '**One shared engine.** A single dependency-free WebGL2 context draws every glass surface on the page (with a dedicated control canvas for Slider, Switch and Checkbox), featuring iOS 26 crescent rim highlights and 1.24× cursor shimmer.',
          ),
          bi(
            '**真实 DOM 之上。** 玻璃只是垫在原生按钮、输入框与菜单背后的光学画布，您的路由、表单校验、样式令牌与无障碍焦点树照常工作。',
            '**Your own DOM.** The glass is a canvas behind your native buttons, inputs and menus, so any router, form validation, token stylesheet and focus tree keeps working.',
          ),
          bi(
            '**静止零开销。** 帧渲染循环只在弹簧运动或指针交互期间运行；一切落定后立刻完全休眠（0 RAF）。',
            '**Free at rest.** The render loop runs only while a spring moves or a pointer interacts, and stops completely (0 RAF) at rest.',
          ),
        ],
      },
      h('浏览器支持', 'Browser support'),
      {
        type: 'p',
        text: bi(
          '液态玻璃折射需要现代桌面与移动浏览器均已普及的 WebGL2。在无 WebGL2 环境、首帧尚未就绪、或用户开启 `html[data-bk-glass="off"]` 时，每个组件都会无缝保持同尺寸、同圆角阶梯的纯 CSS 令牌外观——绝不出现空白方框。开启系统 `prefers-reduced-motion` 时，弹簧与流动徽章自动静止。',
          'Liquid Glass uses WebGL2, supported by modern desktop and mobile browsers. Without WebGL2, before the first frame, or when `html[data-bk-glass="off"]` is set, every component keeps its crisp CSS token appearance with zero layout shift. Under `prefers-reduced-motion`, springs settle immediately and flowing badges stand still.',
        ),
      },
      h('一条规则', 'The one rule'),
      {
        type: 'p',
        text: bi(
          '原样复用光学内核与 `--bk-color-*` 语义令牌。质感源自精确标定的折射率、超椭圆曲率与阻尼弹簧常数；定制外观请通过组件属性、类名与语义令牌完成，不要硬编码色值或手改着色器魔法数。',
          'Keep the engine constants and `--bk-color-*` semantic tokens verbatim. The look lives in calibrated refraction curves, superellipse radii and spring damping—customize through props, class names and semantic tokens rather than hardcoded hex values.',
        ),
      },
    ],
  },
  {
    slug: 'installation',
    group: 'start',
    title: bi('安装', 'Installation'),
    description: bi(
      '使用 shadcn CLI 一键拉取单个或全套组件，或直接将源码目录复制进工程。',
      'Add individual components or the entire suite via the shadcn CLI, or copy the source folder directly.',
    ),
    blocks: [
      h('环境要求', 'Requirements'),
      {
        type: 'list',
        items: [
          bi('React 19（Vite、Next.js 15+、Remix、React Router 等）', 'React 19 (Vite, Next.js 15+, Remix, React Router…)'),
          bi('现代 CSS 支持（推荐引入 `src/bkdesign/styles/index.css` 语义令牌层）', 'Modern CSS (import `src/bkdesign/styles/index.css` for the semantic token cascade)'),
          bi('指向源码目录的 `@/` 路径别名（shadcn 默认约定）', 'An `@/` import alias pointing at your `src/` folder (the shadcn default)'),
        ],
      },
      h('使用 CLI 安装', 'With the CLI'),
      {
        type: 'p',
        text: bi(
          '每个组件页都提供各自独立的安装命令；下面这条汇总命令会一次性安装整套 `bkdesign` 组件与光学引擎：',
          'Every component page has its own install command; this aggregate command installs the complete `bkdesign` suite and WebGL2 engine at once:',
        ),
      },
      { type: 'install', item: 'bkdesign' },
      h('手动复制源码', 'By hand'),
      {
        type: 'p',
        text: bi(
          '将仓库中的 `src/bkdesign/` 目录整体复制到您的工程中，并在入口样式表顶部引入 `styles/index.css`，在应用根部挂载全局桥接器与浮层宿主：',
          'Copy `src/bkdesign/` from the repository into your project, import `styles/index.css` in your entry stylesheet, and mount the global bridge and overlay hosts once at your app root:',
        ),
      },
      {
        type: 'code',
        title: 'App.tsx',
        code: `import '@/bkdesign/styles/index.css'
import {
  BkGlassBridge,
  BkGlassButton,
  BkGlassToaster,
  BkTooltipLayer,
} from '@/bkdesign'

export function App() {
  return (
    <>
      <BkGlassBridge />
      <BkGlassToaster />
      <BkTooltipLayer />
      <BkGlassButton material="tinted" tone="brand">
        立即开始
      </BkGlassButton>
    </>
  )
}`,
      },
      h('深色模式与语义令牌', 'Dark mode & semantic tokens'),
      {
        type: 'p',
        text: bi(
          'BKDesign 的全部颜色均取自 `blink-color-tokens.css` 中的 `--bk-color-*` 语义令牌，自动跟随 `<html data-theme="dark">` 或 `.dark` 类切换浅色与深色表面。液态玻璃引擎会实时读取最近不透明祖先的背景色与元素自身配色，确保清透玻璃在明暗底色上都清晰可读。',
          'All BKDesign colors resolve through `--bk-color-*` semantic tokens in `blink-color-tokens.css`, automatically following `<html data-theme="dark">` or `.dark`. The WebGL2 glass engine samples the nearest opaque surface and element tint in real time so labels stay legible across light and dark themes.',
        ),
      },
    ],
  },
  {
    slug: 'glass-tokens',
    group: 'start',
    title: bi('设计令牌与材质桥接', 'Tokens & Glass Bridge'),
    description: bi(
      'BKDesign 的基础设计令牌（81 色 `--bk-color-*` 语义色板、超椭圆 `--bk-round-*` 圆角阶梯）以及将全站 CSS 类名自动接入共享 WebGL2 光学引擎的 `<BkGlassBridge />`。',
      'Design foundations—81 `--bk-color-*` semantic tokens, `--bk-round-*` superellipse tiers, and the headless `<BkGlassBridge />` WebGL2 bridge.',
    ),
    hero: 'bk-glass-tokens-basic',
    blocks: [
      h('全局挂载材质桥接', 'Root material bridge'),
      {
        type: 'p',
        text: bi(
          '在应用根部挂载一次无 UI 的 `<BkGlassBridge />`，既有的 `.bk-button`、`.bk-menu`、`.bk-search-box` / `.bk-search-field` 胶囊搜索框、`.bk-dock` 与紧凑弹窗即可自动获得实时 WebGL2 边缘折射与光标流光；需要关闭 GPU 玻璃时，在 `<html>` 上切换 `data-bk-glass="off"` 即可瞬时回落为等尺寸高对比纯 CSS 令牌外观。',
          'Mount the headless `<BkGlassBridge />` once at your app root so `.bk-button`, `.bk-menu`, capsule `.bk-search-box` / `.bk-search-field` search bars, `.bk-dock` and compact dialogs receive live WebGL2 edge refraction; toggle `data-bk-glass="off"` on `<html>` anytime to fall back to identical-geometry pure CSS tokens.',
        ),
      },
      h('三层材质边界（收敛定稿）', 'Three-tier material boundary'),
      {
        type: 'list',
        items: [
          bi(
            '**WebGL2 自动桥接层（控件与浮层）：** 仅覆盖真正悬浮于内容之上或承载高频微交互的控件——`.bk-dock` 浮动工具条、紧凑/中型弹窗（`.bk-dialog-toast` / `.skill-approval` / `.connector-enable-dialog` / `.deploy-modal`）、`.bk-menu` / 浮层面板、中性 `clear` 与实彩 `tinted` 按钮、`.bk-search-box` / `.bk-search-field` 胶囊搜索框（支持悬停/聚焦液态玻璃微胀与光标流光，关闭拖拽形变与文字缩放以保障输入与选字清晰；以及显式使用 `BkGlass*` / `BkSwitch` / `BkCheckbox` / `BkSlider` / `BkSegmentedControl` 的组件）。',
            '**Auto-bridged WebGL2 layer (controls & overlays):** Strictly limited to floating surfaces and interactive controls—`.bk-dock`, compact/medium dialogs (`.bk-dialog-toast`, `.skill-approval`, `.connector-enable-dialog`, `.deploy-modal`), `.bk-menu` / overlay panes, neutral `clear` and solid `tinted` buttons, capsule `.bk-search-box` / `.bk-search-field` search pills (with hover/focus optical swell and cursor-tracking specular shimmer while keeping `pull=false` and `scaleHost=false` for crisp typing and selection), plus explicit `BkGlass*` / `BkSwitch` / `BkCheckbox` / `BkSlider` / `BkSegmentedControl` primitives.',
          ),
          bi(
            '**纯 CSS 白玻璃 / 实彩玻璃层（常规卡片与容器，0 WebGL2）：** 项目/技能/模版大网格与列表卡（`.bk-card` / `BkCardFile`）、对话点选项（`.bk-choice__item`）、设置与 CLI 卡片（`.agent-card` / `.stg-card`）、实彩档案卡（`.memory-profile-card` `.bk-glass--vivid`）、结构面板（`.bk-panel`）与指令输入条（`.bk-composer`）统一由 `bk-glass.css` 渲染，零 DOM 快照、零离屏纹理开销，滚动稳 60fps 且绝不出现快照污染。',
            '**Pure CSS glass layer (regular cards & containers, 0 WebGL2):** Multi-card grids and list rows (`.bk-card` / `BkCardFile`), choice rows (`.bk-choice__item`), settings/CLI cards (`.agent-card` / `.stg-card`), vivid profile cards (`.memory-profile-card` `.bk-glass--vivid`), panels (`.bk-panel`) and prompt composers (`.bk-composer`) render purely through `bk-glass.css`—zero DOM snapshots, zero offscreen WebGL textures, locked 60fps scrolling and zero stale-backdrop artifacts.',
          ),
          bi(
            '**显式按需焦点折射（`<BkGlassCard />`）：** 仅当卡片明确叠加在色彩渐变、封面插图或动态画布之上时，显式使用 `<BkGlassCard />` 开启 6.5% 径向折射与 3px 柔雾磨砂；严禁通过全局选择器批量把平底列表卡挂进 WebGL2。',
            '**Opt-in focal refraction (`<BkGlassCard />`):** Use `<BkGlassCard />` explicitly only for focal cards over colorful gradients, artwork or motion—never bulk-attach flat-ground list cards to the global WebGL2 bridge.',
          ),
        ],
      },
      {
        type: 'note',
        text: bi(
          'iOS 26 原生光学精修校准（方案 A）：全站 WebGL2 玻璃统一采用 0.55px（Retina 1 物理像素）轻幅度深浅渐变深色外发丝（outlineAlpha 0.18 / 0.17、outlineFlatMin 0.62，暗色 0.56，悬停柔浅不断线）；浅色下边缘 1px 满亮纯白沿 6–10px 幂指数慢柔衰减并配合 2.2% 净透微体量，暗色收敛为 0.62px 凌厉细亮刃（零白雾）；外投影启用贴边微弱柔扩散环境影（shadowFlush: true、shadow 0.28 / 搜索框 0.20、shadowSoftness 1.60、环绕底噪 0.15）。',
          'iOS 26 native optical calibration (Plan A): every WebGL2 glass surface shares a refined 0.55px (1 Retina physical px) gentle-gradient dark hairline (`outlineAlpha 0.18 / 0.17`, `outlineFlatMin 0.62`, dark `0.56`, unbroken on hover), dual-mode specular lighting (light mode 1px bright pure-white lip smoothly feathering across 6–10px over a spotless 2.2% sculpted interior; dark mode razor-thin 0.62px obsidian blade with zero white fog), and a whisper-soft flush diffused drop shadow (`shadowFlush: true`, `shadow 0.28 / 0.20`, `shadowSoftness 1.60`, `shadowFloor 0.15`).',
        ),
      },
      {
        type: 'note',
        text: bi(
          '遮罩隔离与失效保障：`dom-snapshot.ts` 的 `shouldSkipOverlayForHost` 自动跳过层级位于宿主之上的 `.bk-dialog-backdrop` / `.bk-glass-dialog-stage`，防止弹窗暗遮罩染灰底层玻璃；同时 `hasPinnedBackdropChanged` 在固定浮层卸载或移开时立即失效缓存重拍。',
          'Modal scrim isolation: `shouldSkipOverlayForHost` skips `.bk-dialog-backdrop` / `.bk-glass-dialog-stage` layers above a glass host so modal dim scrims never stain underlying controls, while `hasPinnedBackdropChanged` immediately invalidates cached snapshots when a pinned overlay unmounts.',
        ),
      },
      {
        type: 'code',
        title: 'src/App.tsx',
        code: `import { BkGlassBridge, BkSwitch, useBkGlassEnabled } from '@/bkdesign'

export function AppearanceSetting() {
  const glass = useBkGlassEnabled()
  const toggle = (next: boolean) => {
    if (next) document.documentElement.removeAttribute('data-bk-glass')
    else document.documentElement.setAttribute('data-bk-glass', 'off')
  }
  return (
    <>
      <BkGlassBridge />
      <BkSwitch aria-label="液态玻璃质感" checked={glass} onChange={toggle} />
    </>
  )
}`,
      },
      h('核心令牌与 API', 'Core tokens & API'),
      {
        type: 'props',
        rows: [
          { name: 'BkGlassBridge', type: '() => null', description: bi('全局无 UI 桥接器：仅对按钮、搜索框、浮动工具条、弹出菜单与紧凑弹窗挂载共享 WebGL2 折射画布；常规 `.bk-card` / `.bk-choice__item` / `.bk-composer` 保持纯 CSS 渲染。', 'Headless root bridge attaching shared WebGL2 refraction only to buttons, search boxes, docks, menus and compact dialogs; regular cards and containers stay pure CSS.') },
          { name: 'useBkGlassEnabled()', type: '() => boolean', description: bi('订阅全站液态玻璃开关与系统降低透明度无障碍偏好的 React Hook。', 'React hook subscribing to `html[data-bk-glass="off"]` and OS reduced-transparency.') },
          { name: 'html[data-bk-glass="off"]', type: 'HTML Attribute', description: bi('切换该属性即可实时启停全站 WebGL2 玻璃折射与 CSS 白玻璃，全部组件严格保持 1:1 像素尺寸与语义对比度。', 'Toggles WebGL2 refraction and CSS glass globally while preserving exact 1:1 geometry and token contrast.') },
          { name: '--bk-color-* / --bk-round-*', type: 'CSS Custom Properties', description: bi('81 色语义颜色令牌（`text-*`、`icon-*`、`background-*`、`line-*`、`state-*`、`success/warning/error/info`）与平滑超椭圆圆角阶梯。', '81 semantic color tokens and superellipse radius tokens; hardcoded `#hex` values are forbidden.') },
        ],
      },
    ],
  },
  {
    slug: 'layout',
    group: 'start',
    title: bi('构建屏幕', 'Building a screen'),
    description: bi(
      '把液态玻璃与工作区通用件组合成整屏界面的五条版式纪律：材质分层、同名同高、零嵌套玻璃与交付前自查。',
      'Five layout rules for composing full screens: material hierarchy, matching heights, zero nested glass and pre-ship checks.',
    ),
    blocks: [
      h('三套玻璃材质家族', 'Three glass families'),
      {
        type: 'list',
        items: [
          bi(
            '**导航与控件层（Clear / Tinted）：** 用于顶栏胶囊、分段控制器、主次按钮、圆形图标钮与按钮组工具条（`BkGlassButtonGroup`），突出边缘折射与光标跟随高光。',
            '**Controls & navigation (Clear / Tinted):** For pill navbars, segmented controls, buttons, icon buttons and `BkGlassButtonGroup` toolbars, emphasizing rim refraction and cursor shimmer.',
          ),
          bi(
            '**浮层面板层（Pane 10.25px 磨砂）：** 用于下拉菜单、气泡面板、搜索结果、对话框与居中上方轻提示，压暗或柔化底层干扰，保证多行正文阅读对比度。',
            '**Overlay panes (10.25px frosted Pane):** For dropdowns, popovers, search results, dialogs and toasts—softening busy backdrops so multi-line copy stays effortless to read.',
          ),
          bi(
            '**焦点卡片层（Card 6.5% 径向折射）vs 常规内容卡（纯 CSS）：** `<BkGlassCard />` 仅显式用于盖在色彩渐变、封面插图或流动背景上的焦点卡；平底网格与列表卡（`.bk-card` / `BkCardFile` / `.bk-choice__item`）统一走纯 CSS `bk-glass.css`（0 WebGL2、0 DOM 快照），不要把平底长列表包进清透玻璃里。',
            '**Focal cards (6.5% radial Card) vs. regular cards (pure CSS):** Reserve `<BkGlassCard />` explicitly for focal cards over colorful art, gradients or motion; standard grid/list cards (`.bk-card`, `BkCardFile`, `.bk-choice__item`) always render via pure CSS `bk-glass.css` (0 WebGL2, 0 DOM snapshots).',
          ),
        ],
      },
      h('同名同高与圆角阶梯', 'Height & superellipse ladder'),
      {
        type: 'p',
        text: bi(
          '同一水平工具行内的控件必须使用同一尺寸档位：`xs`（24px）、`sm`（28px）、`md`（32px）或 `lg`（40px）。外层面板与内嵌按钮遵循同心圆角公式（外圆角 = 内圆角 + 内距），并统一走 `--bk-round-*` 平滑超椭圆阶梯。',
          'Controls sharing a horizontal row must share one size tier: `xs` (24px), `sm` (28px), `md` (32px) or `lg` (40px). Outer containers and inner controls follow concentric radii (`outer = inner + padding`) via `--bk-round-*` superellipse tokens.',
        ),
      },
      h('零嵌套玻璃铁律', 'Never nest glass inside glass'),
      {
        type: 'p',
        text: bi(
          '玻璃之上不再叠第二层独立 WebGL2 玻璃透镜。例如将 `BkIconBtn` 放入 `BkGlassButtonGroup` 时，子按钮会自动通过上下文切换为无独立玻璃层的 `ghost` 形态，由外层按钮组统一提供共享折射胶囊。',
          'Never stack a second WebGL2 lens inside an existing glass surface. When `BkIconBtn` is placed inside `BkGlassButtonGroup`, it automatically detects the group context and drops its own glass layer so the entire group refracts as one cohesive capsule.',
        ),
      },
      h('交付前视觉五问自查', 'Five-question pre-ship check'),
      {
        type: 'list',
        items: [
          bi('**职责单一吗？** 同类交互只用名录里唯一的标准组件，不手搓平行按钮或私造开关。', '**Single responsibility?** Use the canonical component from the catalog—never hand-roll parallel buttons or switches.'),
          bi('**全部走语义令牌了吗？** 文字、图标、背景、描边与状态色一律走 `--bk-color-*`，零硬编码十六进制色值。', '**100% semantic tokens?** Text, icons, surfaces, borders and states all use `--bk-color-*` with zero hardcoded hex colors.'),
          bi('**同排等高对齐了吗？** 搜索框、按钮组、标签与图标钮在同一行内保持同一高度档位。', '**Row height aligned?** Search inputs, button groups, badges and icon buttons on one row match in height.'),
          bi('**纯图标配齐提示了吗？** 所有纯图标按钮必填 `aria-label` 与 `tooltip`，悬停即出全局防裁切气泡。', '**Icon tooltips present?** Every icon-only button carries both `aria-label` and `tooltip`.'),
          bi('**暗色与降级都验过了吗？** 切换暗色主题与 `data-bk-glass="off"` 后，层次、对比度与焦点环依然清晰。', '**Dark mode & fallback verified?** Flip dark theme and `data-bk-glass="off"` to confirm contrast and focus rings hold up.'),
        ],
      },
    ],
  },
  {
    slug: 'ai',
    group: 'start',
    title: bi('用于人工智能代理', 'For AI agents'),
    description: bi(
      '供 Claude Code、Codex、Cursor 与 Antigravity 直接读取的技能包、llms.txt 与单页 Markdown 规范。',
      'Installable agent skill, llms.txt index and per-page Markdown generated from the same source of truth.',
    ),
    blocks: [
      h('安装智能体技能包', 'Install the agent skill'),
      {
        type: 'p',
        text: bi(
          '一行命令把 BKDesign 的四步查法、组件选型表、版式纪律与光学契约装进您的编程智能体：',
          'Install BKDesign’s component selection rules, token discipline and Liquid Glass patterns into your coding agent with one command:',
        ),
      },
      {
        type: 'code',
        title: 'terminal',
        code: `npx skills add arise130315/bkdesign`,
      },
      h('llms.txt 与全量文档流', 'llms.txt & full context'),
      {
        type: 'list',
        items: [
          bi(
            `索引清单：\`${SITE_ORIGIN}/llms.txt\` —— 按顺序列出全部指南与组件文档标题、一句话摘要与 Markdown 直链。`,
            `Index: \`${SITE_ORIGIN}/llms.txt\` — lists every guide and component page with one-line summaries and Markdown links.`,
          ),
          bi(
            `全量单文件：\`${SITE_ORIGIN}/llms-full.txt\` —— 一次性包含所有指南与组件的完整演示源码、适用场景与 API 属性表。`,
            `Full dump: \`${SITE_ORIGIN}/llms-full.txt\` — every guide, live demo source, Use-it-for matrix and API table in one plain-text file.`,
          ),
        ],
      },
      h('单页 Markdown 与注册表 JSON', 'Per-page Markdown & registry JSON'),
      {
        type: 'p',
        text: bi(
          `站内任意文档路径在末尾加上 \`.md\` 即可获取纯文本 Markdown（例如 \`${SITE_ORIGIN}/docs/button.md\` 或英文版 \`${SITE_ORIGIN}/en/docs/button.md\`），也可以直接点击每页标题下方的「复制页面」按钮。所有组件的源码闭包均发布在 \`${SITE_ORIGIN}/r/<slug>.json\`（汇总清单位于 \`${SITE_ORIGIN}/r/registry.json\`）。`,
          `Append \`.md\` to any documentation URL (for example \`${SITE_ORIGIN}/docs/button.md\` or \`${SITE_ORIGIN}/en/docs/button.md\`), or click “Copy page” under any page title. Every component’s full source closure is served at \`${SITE_ORIGIN}/r/<slug>.json\` (index at \`${SITE_ORIGIN}/r/registry.json\`).`,
        ),
      },
      h('与 Blink 主仓实时双向对齐', 'Live sync with Blink'),
      {
        type: 'p',
        text: bi(
          `BKDesign 由 Blink 主仓的 \`scripts/sync-bkdesign.ts\` 与 \`pre-push\` 钩子驱动：每当 Blink 更新任意 \`Bk*.tsx\` 组件或 \`bk-*.css\` 样式令牌并推送时，同步引擎会自动计算文件哈希差异、生成双语更新日志、刷新注册表并推送到 \`${REPO_URL}\`，由 GitHub Actions 自动发布最新交互站点。`,
          `BKDesign is driven by Blink’s \`scripts/sync-bkdesign.ts\` and \`pre-push\` git hook: whenever any \`Bk*.tsx\` component or \`bk-*.css\` token sheet changes on push, the sync engine computes SHA-256 diffs, appends bilingual changelog entries, rebuilds the registry and pushes to \`${REPO_URL}\` for automatic GitHub Pages deployment.`,
        ),
      },
    ],
  },
]
