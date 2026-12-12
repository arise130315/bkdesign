import { bi, type Release } from './types'

export const CURATED_RELEASES: Release[] = [
  {
    version: '1.7.0',
    date: '2026-12-11',
    title: bi(
      'BKDesign 正式开源：22 类 WebGL2 液态玻璃交互动词与 12 类 Blink 工作区通用组件全量集结，接入主仓 pre-push 实时同步管道。',
      'BKDesign open-source release: 22 WebGL2 Liquid Glass verbs and 12 Blink workspace primitives, wired to Blink’s live pre-push sync pipeline.',
    ),
    changes: [
      {
        kind: 'new',
        page: 'split-action',
        also: ['split-button'],
        text: bi(
          '新增 `BkGlassSplitAction` 1 按钮 ↔ 多按钮液态元球拉丝分裂与反向回融容器，并独立拆分 `BkSplitButton` 双区分裂按钮页。',
          'Added `BkGlassSplitAction` metaball 1-to-many liquid droplet split and coalesce container alongside standalone `BkSplitButton`.',
        ),
      },
      {
        kind: 'new',
        page: 'carousel',
        text: bi(
          '开放 `BkGlassCarousel` 径向折射轮播，结合 `BkGlassCard` 焦点卡与圆形清透导航钮。',
          'Shipped `BkGlassCarousel` combining radial-refractive `BkGlassCard` slides with circular clear-glass navigation controls.',
        ),
      },
      {
        kind: 'improved',
        page: 'button',
        text: bi(
          '`BkIconBtn` 独立单图标按钮升级为 `hairline` 圆形液态玻璃材质并归并入「按钮」页并排展示，放入 `BkGlassButtonGroup` 时自动抑制嵌套玻璃。',
          'Merged circular `hairline` Liquid Glass `BkIconBtn` into Button props showcase while automatically suppressing nested glass inside `BkGlassButtonGroup`.',
        ),
      },
      {
        kind: 'new',
        page: 'glass-tokens',
        text: bi(
          '发布 `BkGlassBridge` 全站材质桥接器与 81 色 `--bk-color-*` 语义令牌矩阵，支持一键切换纯 CSS 降级态。',
          'Published `BkGlassBridge` global material bridge and the 81-color `--bk-color-*` semantic token matrix with live CSS fallback toggle.',
        ),
      },
      {
        kind: 'improved',
        page: 'tabs',
        text: bi(
          '`BkSegmentedControl` 滑行透镜升级自然宽度几何测量，避免外扩 WebGL2 画布干扰紧凑模式判断。',
          '`BkSegmentedControl` traveling lens now measures natural option geometry without outer WebGL2 canvas bleed.',
        ),
      },
      {
        kind: 'improved',
        page: 'slider',
        text: bi(
          '`BkSlider` 球面折射滑块对齐 iOS 26 月牙高光与速度拉伸系数，无 WebGL2 时自动回退原生 range。',
          'Tuned `BkSlider` spherical lens crescent rim highlights and velocity stretch with automatic native range fallback.',
        ),
      },
      {
        kind: 'improved',
        page: 'button-group',
        text: bi(
          '`BkGlassButtonGroup` 支持嵌套分簇排布、`reveal` 悬停展字以及作为下拉菜单整组液态锚点。',
          '`BkGlassButtonGroup` now supports nested clusters, `reveal` icon-to-label expansion and full-group popup anchoring.',
        ),
      },
      {
        kind: 'improved',
        page: 'dropdown-menu',
        also: ['menu', 'popover', 'select'],
        text: bi(
          '全部浮层菜单统一为 6px 间距实时背景采样与 `useBkGlassPopupPresence` 反向收回动画。',
          'Unified all glass popup menus around 6px live-backdrop sampling and `useBkGlassPopupPresence` reverse-close springs.',
        ),
      },
    ],
  },
  {
    version: '1.6.1',
    date: '2026-12-10',
    title: bi(
      '精修 iOS 26 光学参数与 1.24× 指针跟随流光，打磨居中上方叠放通知手势。',
      'Refined iOS 26 optical presets, 1.24× pointer-following shimmer and stacked toast gestures.',
    ),
    changes: [
      {
        kind: 'improved',
        page: 'button',
        also: ['action-button'],
        text: bi(
          '`BkGlassButton` 与 `BkGlassActionButton` 接入指针跟随边缘流光与拖拽过界橡胶回弹。',
          'Added cursor-following rim shimmer and rubber-band drag snapback to `BkGlassButton` and `BkGlassActionButton`.',
        ),
      },
      {
        kind: 'improved',
        page: 'toast',
        text: bi(
          '`BkGlassToaster` 支持应用容器居中上方多卡叠放、点击展开头部「收起 / 清空」栏、横向滑走关闭与句末全角句号自动净化。',
          '`BkGlassToaster` adds top-center card piling, expandable “Show less / Clear” header, swipe-to-dismiss and full-stop cleanup.',
        ),
      },
      {
        kind: 'fixed',
        page: 'input',
        text: bi(
          '修复 `BkGlassInput` 清除水滴钮在快速清空时的融合回弹时序，并校准 Lué 200ms 校验轻抖曲线。',
          'Fixed `BkGlassInput` clear-droplet coalesce timing on rapid clear and calibrated the 200ms Lué validation shake.',
        ),
      },
    ],
  },
  {
    version: '1.6.0',
    date: '2026-12-09',
    title: bi(
      '引入整页色浪转场、汇聚涟漪、滚轮日期选择器、磨砂搜索水滴链与浮升对话框。',
      'Introduced full-page distortion wave sweeps, gather ripples, date reels, budding search droplets and rising dialogs.',
    ),
    changes: [
      {
        kind: 'new',
        page: 'sweep',
        text: bi(
          '新增 `sweepPage` 整页色散波浪转场与 `gatherPage` 局部汇聚涟漪，基于 View Transitions API 与实时 DOM 快照。',
          'Added `sweepPage` distortion-wave page turns and `gatherPage` chromatic ripples powered by View Transitions and DOM snapshots.',
        ),
      },
      {
        kind: 'new',
        page: 'date-reel',
        text: bi(
          '新增 `BkGlassDateReel` 三列惯性日期滚轮，中央横贯清透放大玻璃条并自动处理大小月与闰年天数。',
          'Added `BkGlassDateReel` 3-column inertial wheel picker with a central magnifying glass band and leap-year handling.',
        ),
      },
      {
        kind: 'new',
        page: 'search',
        text: bi(
          '新增 `BkGlassSearch`，聚焦或输入时从末端链式萌发出 `BUD` 独立玻璃水滴按钮并展开磨砂结果面板。',
          'Added `BkGlassSearch` with `BUD` droplet actions budding off the field end and a keyboard-navigable frosted results pane.',
        ),
      },
      {
        kind: 'new',
        page: 'dialog',
        also: ['accordion'],
        text: bi(
          '新增 `BkGlassDialog`（含 `alert` 强制表态模式）与 `BkGlassAccordion`（`pills` / `tiles` 双形态手风琴）。',
          'Added `BkGlassDialog` (with `alert` confirmation mode) and `BkGlassAccordion` (`pills` and `tiles` variants).',
        ),
      },
    ],
  },
  {
    version: '1.5.0',
    date: '2026-11-18',
    title: bi(
      '补齐工作区富文本指令编辑器、动态三维毛绒 IP 头像与对话流步骤条。',
      'Shipped the rich prompt composer, 3D plush Dynamic IP Avatar and assistant StepBar.',
    ),
    changes: [
      {
        kind: 'new',
        page: 'prompt-composer',
        also: ['attachment-tile'],
        text: bi(
          '`BkPromptEditor` 支持中文输入法零打断合成、`@` 原子引用标签与 `BkAttachmentTile` 56×56 附件方瓦。',
          '`BkPromptEditor` brings IME-safe contenteditable composition, atomic `@` reference pills and 56×56 `BkAttachmentTile` thumbs.',
        ),
      },
      {
        kind: 'new',
        page: 'dynamic-avatar',
        text: bi(
          '上线 `BkDynamicAvatar` 四段无缝解码切换三维动态头像与 `BkMascot` 随机眨眼呼吸吉祥物。',
          'Added `BkDynamicAvatar` 4-clip frame-accurate 3D mascot avatar alongside the breathing, blinking `BkMascot`.',
        ),
      },
      {
        kind: 'new',
        page: 'loading',
        also: ['step-bar', 'tooltip', 'floating-pill', 'bubble'],
        text: bi(
          '统一 `BkLoading` 双眼眨动加载件、`StepBar` 扫光折叠步骤条、`BkTooltipLayer` 全局提示层与 `.bk-bubble` / `.bk-floating-pill` 对话胶囊。',
          'Unified `BkLoading` blinking-eyes indicator, `StepBar` shimmer collapsible row, `BkTooltipLayer`, `.bk-bubble` and `.bk-floating-pill`.',
        ),
      },
    ],
  },
  {
    version: '1.2.0',
    date: '2026-10-15',
    title: bi(
      '收敛表单字段组、聊天内点选项、空态透明插图与底部浮动工具坞。',
      'Consolidated form fields, in-chat choice rows, transparent empty-state illustrations and floating docks.',
    ),
    changes: [
      {
        kind: 'new',
        page: 'choice',
        also: ['field', 'code-input'],
        text: bi(
          '新增 `.bk-choice` 无描边点选项、`.bk-field` 纵横双态字段组与 `BkCodeInput` 六位验证码输入件。',
          'Added `.bk-choice` borderless radio/multi-select rows, `.bk-field` vertical/row field groups and 6-digit `BkCodeInput`.',
        ),
      },
      {
        kind: 'improved',
        page: 'empty',
        also: ['notice', 'panel', 'dock', 'feature-banner', 'chip', 'kbd'],
        text: bi(
          '收敛 52+ 处零散空态为 `.bk-empty` 三档透明插图规范，并发布 `BkNotice`、`.bk-panel`、`.bk-dock`、`EntryFeatureBanner`、`.bk-chip` 与 `.bk-kbd` 微雕键帽。',
          'Unified 52+ ad-hoc empty states into `.bk-empty` alongside `BkNotice`, `.bk-panel`, `.bk-dock`, `EntryFeatureBanner`, `.bk-chip` and `.bk-kbd` keycaps.',
        ),
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-09-01',
    title: bi(
      '奠定 BKDesign 第一版：单一 WebGL2 光学内核、基础玻璃控件集与 `--bk-color-*` 语义令牌体系。',
      'Initial BKDesign foundation: shared WebGL2 optical engine, core glass controls and `--bk-color-*` semantic tokens.',
    ),
    changes: [
      {
        kind: 'new',
        page: 'button',
        also: ['action-button', 'tabs', 'badge', 'slide-to-confirm', 'card'],
        text: bi(
          '首批上线按钮、异步水滴操作按钮、滑行透镜标签页、流光徽章、滑动确认条与径向折射卡片。',
          'Launched Button, merging Action Button, traveling-lens Tabs, flowing Badge, Slide to Confirm and Glass Card.',
        ),
      },
      {
        kind: 'new',
        page: 'switch',
        also: ['checkbox', 'slider'],
        text: bi(
          '上线共享 WebGL2 控件渲染器驱动的 `BkSwitch`、`BkCheckbox` 与 `BkSlider`。',
          'Shipped `BkSwitch`, `BkCheckbox` and `BkSlider` powered by the shared WebGL2 controls renderer.',
        ),
      },
    ],
  },
]
