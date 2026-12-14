# COMPONENTS.md — bk 组件体系:清单、选型、新建

> 设计声明②:回答「这次该用哪个件、怎么用、没有怎么办」。
> 规格里的数值都对应 DESIGN.md 档位;与代码不一致时以代码为准并回改本文。

## 0. 双轨制:`.bk-*` CSS 类 与 `Bk*` React 组件

**两轨并存是有意设计,不是历史包袱。** 判据一条:

> **需要行为,才做 React 组件;纯视觉,就是 CSS 类。**

- `Bk*` React 组件 = 自带行为或强制约束:`BkIconBtn`(类型层强制 aria-label
  + 自动挂 tooltip)、`BkSwitch`(受控状态 + role)、`BkSegmentedControl`
  (滑块动画 + 窄屏观察器)、`BkTabWidget`(滚动淡出测量)、`BkTooltip`
  (全局测量定位层)。
- `.bk-*` CSS 类 = 纯视觉样式,原生元素直接挂类:`.bk-button`、`.bk-chip`、
  `.bk-card`、`.bk-menu`。零运行时成本,任何标记结构都能用。
- **命名一一对应**:React 组件名 = 类名的驼峰(BkIconBtn ↔ `.bk-icon-btn`)。
  一个件永远只有一个名字的两种拼法。
- 不必把 CSS 类都包成组件:`.bk-button` 包一层 `BkButton` 换不来任何强制收益
  (拦不住别人写 `.my-btn`,真正的门在守卫检查),徒增一层间接。
  **升格时机只有一个:这个件长出了行为**(如按钮未来要内置 loading 态)。

## 1. 尺寸档命名(2026-08-25 拍板:同名必同高)

全局高度阶梯与修饰词**一一对应**,跨组件同名同高;组件不必四档全有:

| 修饰词 | 高度 | 现状对齐情况 |
|---|---|---|
| `--xs` | 24px | `.bk-button--xs` ✅ |
| `--sm` | 28px | `.bk-button--sm` ✅ · `BkSegmentedControl--sm` ✅ |
| `--md`(默认可省) | 32px | `.bk-button` 基类 ✅ · `BkTextField md` ✅ |
| `--lg` | 40px | `.bk-button--lg` ✅ · `BkIconBtn--lg` ✅ · `BkTextField lg` ✅ |

✅ **迁移完成**(2026-08-25):`BkIconBtn` 已改名 xs=24 / sm=28(默认)/
md=32 / lg=40——32 个元素 + 类名全量改,改名不改高,类型检查与测试全绿。
`BkTextField lg` 原是档外孤值 36px,2026-10-06 拍板**并到 40**(同名同高;不另立修饰词,
36 不在高度阶梯里)。受影响的五处(登录邮箱框、粘贴文本、模型配置两个输入、草图命名、
设计重命名)都随之高 4px。

## 2. 选型指引(四组易混)

### 提示与反馈:三选一

| 场景 | 用 |
|---|---|
| 操作结果回执,自动消失 | `.bk-toast`(Toast.tsx;`placement-top` / 带 code 时钉住;2026-08-18 起只有一种外观,原 tone-success 已下掉) |
| 需要用户当场决定的模态确认 | `.bk-dialog-toast`(bk-dialog.css 的确认形态) |
| 页内驻留的异常/提醒说明卡 | `BkNotice`(标题 title 档 600 + 说明 compact 档 400,操作区右对齐) |
| 只报一个语义状态(成功/失败/警告/中性) | `BkStatus`(全圆角小标签,功能色 *-light 底) |

### 切换与导航:三选一

| 场景 | 用 |
|---|---|
| 互斥视图切换(少量选项,滑块) | `BkSegmentedControl`(`--pill` / `--sm` 28) |
| 内容筛选标签条(可多可滚动,下划线) | `BkTabWidget`(base 13 / `--lg` 14,`--flush` 去上下留白,两侧淡出提示可横滑) |
| 流程步骤指示 | `StepBar` |

### 动作触发:三选一

| 场景 | 用 |
|---|---|
| 带文案的动作 | `.bk-button`(变体 `--primary` 深底 / `--danger` / `--warning` / `--secondary` 控件填充底无描边 / `--ghost` / `--text` 纯文本强调 / `--menu`;形状 `--pill`;min-width 64、`--xs` 档 52、`--text` 归零;置灰 = 40% 透明) |
| 纯图标动作 | `BkIconBtn`(ghost 默认免修饰类 / `--outline` 实底;**aria-label 必填**,tooltip 自动) |
| 主动作 + 换选项(如「交给值班长」+ 换 AI 工具) | `BkSplitButton`(两半都是 `.bk-button`;箭头必带悬浮提示;菜单内容用 `.bk-menu__item` 拼) |
| 标签形态的轻量动作 | `.bk-chip--action`(`--compact` 20 高紧凑档) |

### 输入:按内容形态选

| 场景 | 用 |
|---|---|
| 单行文本 | `BkTextField`(圆角 control-md 12 / lg 14;焦点走中性令牌;标题型字段传 `strong`) |
| 多行文本 | `<textarea class="bk-textfield bk-textfield--multiline">` |
| 富文本指令(带内联引用标签) | `BkPromptEditor`(contenteditable;引用渲染为 `.bk-ref-tag`) |
| 搜索 | `.bk-search` / `.bk-search-box` |
| 一次性验证码(短信 / 邮箱) | `BkCodeInput`(一排方格每格一位;填满触发 `onComplete`) |

## 3. 组件清单

规格详情以各 CSS 文件头注释为准;此处只记「是什么 + 关键档位 + 文件」。

### 基础控件

`BkDynamicAvatar` / `.bk-dynamic-avatar`：`components/BkDynamicAvatar.tsx` + `styles/bk-dynamic-avatar.css`；动态IP头像，默认56px正圆，尺寸旋钮 `--bk-dynamic-avatar-size`，四段已批准浅蓝动画放大裁切；受控 idle/thinking/working，空闲24秒张望+6秒挥手，思考/敲键盘各至少显示1秒且只追踪最新状态，不排队补播错过的动作；440毫秒渐隐交接，解码后再换帧，后台与减弱动画暂停并显示静帧。状态解析在 `runtime/mascot-state.ts`，仅消费当前运行的结构化事件。不同于 `BkMascot` 的小图精灵动画。

| 件 | 文件 | 要点 |
|---|---|---|
| `.bk-button` | styles/bk-button.css | 7 变体 × 4 尺寸档，全尺寸统一圆角胶囊(`--bk-radius-pill`,2026-12-11 本人拍板,`--pill` 保留兼容别名);`--text` 纯文本强调(无底无描边、brand 色、min-width 0、横内距 6,2026-08-29 关于Blink 检查更新引入);字号:lg=title 档,基类=body 档,sm/xs=compact 档;所有带下拉菜单的变体在 `aria-expanded="true"` 展开及悬停期间统一保持 `state-pressed`(强调变体走各自 `*-pressed`)选中态 |
| `BkIconBtn` | components/BkIconBtn.tsx + styles/bk-icon-btn.css | 圆形液态玻璃纯图标钮(全尺寸正圆胶囊 `--bk-radius-pill`;2026-12-11 对齐 macOS 液态玻璃规范:独立 `sm`/`md`/`lg` 单图标按钮默认 `hairline` clear 液态玻璃 + `icon-primary` 深图标，同输入条 +/⚡;置于 `BkGlassButtonGroup` 内时自动共享父级玻璃胶囊、不嵌套第二层玻璃;`xs` 内嵌微钮与显式 `variant="ghost"` 保持轻浅透明);图标 16(lg 18);`--outline` 保留兼容;所有档用 aria-expanded 表达面板展开，展开及悬停保持 state-pressed 选中底（2026-10-19）；不传 icon 时收 children 自定义图形;forwardRef 透传 ref(2026-08-27 批0) |
| `BkSplitButton` | components/BkSplitButton.tsx + styles/bk-split-button.css | 分裂按钮(2026-11-13):主动作 + 箭头开 `.bk-menu`;两半都是 `.bk-button`(变体 / 尺寸档照旧);外圆角旋钮 `--bk-split-button-radius`(默认胶囊 `--bk-radius-pill`,2026-12-11 统一),内侧两角归零,1px 缝隙露底色分隔;主按钮可放头像 + 文案(间距 8);禁用只禁主动作,箭头仍能开菜单看原因;菜单走 `useAdaptiveMenuLayout` |
| `BkSwitch` | components/BkSwitch.tsx + styles/bk-switch.css | 轨 34×20 滑块 14;开启态 public 深底;`tone="danger"` 高危开关 |
| `BkCheckbox` | components/BkCheckbox.tsx + styles/bk-checkbox.css | 16×16;选中 public 深底;`shape="circle"` 圆形档（想法详情），默认方形 |
| `.bk-choice` | styles/bk-choice.css | 聊天里的点选选项(2026-11-07,对标 Muse 聊天内提问;用于 QuestionForm.tsx):竖排选项行 lg 40 高 / 圆角 control-lg 14 / 内距同 BkTextField lg,常规与悬停无外描边、控件填充底;选中 `aria-checked="true"` 出 line-public 深色描边 + 行尾 18 对勾圆(同 BkCheckbox 选中配色);`__text/__label/__desc`(说明 compact 档)、`__bar` 决策栏(多选 / 多题 / 填空时放「确定」,按钮走 `.bk-button`)、`__hint`;锁定 = `disabled`,选中行保持、其余转三级文字 |
| `.bk-kbd` | styles/bk-kbd.css | 键盘快捷键键帽(2026-12-02 升格):高 20px(紧凑档 `--sm` 高 18px),等宽字体 + 细边微雕键帽;并组收录命令面板 `.qs-footer kbd`;开启毛玻璃时叠轻透细高光 |
| `.bk-chip` | styles/chip.css | action / static(action 控件填充底、无外描边,悬停换 state 底,2026-09-25);`--compact` 20 高 12 字号;`--removable` 可移除引用(`__label/__remove`,2026-08-27 批4) |

### 输入与编辑

| 件 | 文件 | 要点 |
|---|---|---|
| `BkTextField` | components/BkTextField.tsx + styles/bk-textfield.css | md 32 / lg 40;display 40 高、20/28 标题字、居中，用于个人资料行内编辑；`--multiline` 叠类;`--card` 圆角 surface-lg 20、夹在卡片列表里时叠用(11-12);常规态无外描边、控件填充底,聚焦出中性描边(2026-09-25) |
| `BkPromptEditor` | components/BkPromptEditor.tsx + styles/bk-prompt-editor.css | 富文本指令编辑器;字号行高由使用方类提供 |
| `BkCodeInput` | components/BkCodeInput.tsx + styles/bk-code-input.css | 一次性验证码输入(2026-10-05,账号登录引入):一排方格每格一位,40×40(lg 高度档)/ 圆角 control-lg 14 / 格距 8 / heading 档字号 600;对外是连续数字串,整串粘贴与系统自动填充铺满各格、全角转半角、退格回前一格;`onComplete` 用于填满自动提交;`invalid` 描边换错误色。别拿六个 BkTextField 拼 |
| `.bk-ref-tag` | styles/bk-ref-tag.css | 正文内联引用标签;info 浅蓝底 + brand 图标字;圆角 control-xs 8;超 14 字符 JS 截断 |
| `.bk-search` / `.bk-search-box` | styles/search.css | 胶囊搜索框两形态（全胶囊圆角 `--bk-radius-pill`）；WebGL2 开启时 `.bk-search-field` / `.bk-search-box` 挂载交互式液态玻璃（悬停与聚焦光学微膨、跟手高光、聚焦微光脉冲，禁用拖拽拉扯与正文缩放保输入/选字/清除钮零干扰），关闭回退纯 CSS 胶囊白玻璃 |
| `BkAttachmentTile` | components/BkAttachmentTile.tsx + styles/bk-attachment-tile.css | 56×56 附件瓦;圆角 surface-sm 12;hover 浮出关闭钮 + tooltip 显路径 |

| `.bk-field` | styles/bk-field.css | 表单字段组(2026-08-27 批3):纵排 / `--row` 行式;`__label(--required)/__hint/__error`;控件本体走官方件 |
| `.bk-picker` | styles/bk-picker.css | 搜索选择器内容(2026-08-27 批2):`__search/__list/__current/__swatches`;行/分组/空态复用 bk-menu 件;壳随宿主 |
| `.bk-section-head` | styles/bk-section-head.css | 分区标题行(2026-08-27 批8):左标题+说明 / 右动作,两端对齐;`__actions` 动作组;只管布局,排版留各场景;旋钮 `--bk-section-head-align` / `--bk-section-head-gap`(别覆写属性本身) |
| `.skill-approval` 族 | styles/skill-approval.css | **官方领域类族**(2026-08-27 批8 入册):授权弹窗专用三段式,`__head/__body-shell/__body/__scroll-indicator/__capabilities/__capability/__risk--low\|medium\|high`;壳走 `.bk-dialog` + `.bk-dialog-backdrop`,底部按钮走 `.bk-button`;8 个授权弹窗共用 |
| `.skeleton-*` | styles/viewer/composio.css | 占位加载:`Skeleton` 组件 + `.skeleton-block`/`.skeleton-shimmer`(通用灰扫)、`.skeleton-sweep`+`.is-active`(白光斜扫,封面/媒体位,2026-08-27 批8);减弱动画已守 |

### 导航与切换

| 件 | 文件 | 要点 |
|---|---|---|
| `BkSegmentedControl` | components/BkSegmentedControl.tsx + styles/bk-segmentedcontrol.css | 全圆角胶囊分段控制器(`--bk-radius-pill`,2026-12-11 统一覆盖默认 32 与 `--sm` 28,`--pill` 保留兼容别名);滑块 200ms / 液态玻璃 `<BkGlassLens>` 胶囊滑行折射;纯图标/纯文字/图标+文字;`data-compact` 窄屏收缩 |
| `BkTabWidget` | components/BkTabWidget.tsx + styles/bk-tabwidget.css | 下划线筛选条;计数徽标 micro 档 700;`flush` 开关去上下留白 |
| `StepBar` | components/StepBar.tsx | 步骤条 |
| `MentionPicker` | components/MentionPicker.tsx(无自带 CSS) | 提及浮层:@ 引用模版 / 「/」调用技能那张面板,首页与项目页共用;壳与行全部由 `.bk-menu` 出,差异(键盘选中 / 选中时机 / 结果区包层)走 props |
| `.bk-menu` | styles/menu.css | 下拉/弹出菜单;`__item/__icon/__label/__divider/__section/__text/__empty`(空态一行字)/`__check`/`__meta`(行尾次要信息)/`__heading`(面板区域标题 14·500)/`__tabs`(页签夹层);`__section--regular` 为灰色正文小标题(13·400/20行高,对齐位置/权限入口);行档(2026-08-27 批7):`__item--rich` 双行结果行(13·650 主文 + 11 副文)· `__item--lg` 大行(58 高/28 图标/14·650);状态 `.is-selected` / `.is-active`(键盘高亮) |

> **浮层不许被容器裁切**(2026-08-28 立):任何贴边弹出的 `.bk-menu` 都要挂 `--adaptive` 并接一个自适应 hook ——
> 能上下翻转的用 `useAdaptiveMenuLayout`(纵向翻转/限高 + 横向),不能翻转的(顶栏浮层,上面没地方)用
> `useAdaptiveMenuHorizontalFit`。规则:**先按裁切祖先算边界(8px 安全区)→ 探出就平移回来 → 平移也放不下才压宽**。
> 位移与压宽是运行期几何,走行内样式下发(必须压过场景自己的 min-width),不走令牌。

### 反馈与状态

| 件 | 文件 | 要点 |
|---|---|---|
| `.bk-empty` | styles/bk-empty.css | 通用空态:`__icon/__title/__desc/__action`,`--sm` 紧凑档、`--heading` 16/24 标题档;裸文本=说明文案;默认标题 title 档 500 / 说明 body 档 |
| `BkNotice` | components/BkNotice.tsx + styles/bk-notice.css | 提醒卡;圆角 surface-lg 20;无外描边,底色随所在面反衬(页面上白、白色面里浅灰,卡内按钮翻回白,2026-09-25);status/alert 播报;tone 三档 neutral/error/warning(2026-08-27 批5,块级错误/警示收编) |
| `BkStatus` | components/BkStatus.tsx + styles/bk-status.css | 语义状态标签;error/success/warning/info 四档 + neutral 灰档 + brand 品牌档(不报好坏的强调标记,如计数「3 条」,2026-10-02);min-height 20/24;传 `onClick` 渲染成按钮,只给「标签本身是开关」或「打开标签所指的内容」(如看板「需求原文」,2026-11-12),必带 `tooltip`,灰档悬停文字转主色 |
| `.bk-toast` | components/Toast.tsx + styles/bk-toast.css | 瞬态提示;毛玻璃中档底 + 正文色(2026-11-18 起,原深底浅字),保留 md 浮起投影;底距旋钮 `--bk-toast-bottom`(默认 24,底部有浮动工具条的场景抬到工具条上方,2026-09-14);文案不带句号——组件渲染前统一处理(句末删、句中换逗号,日文换顿号,代码块不动,2026-09-17);区别于模态的 `.bk-dialog-toast` |
| `.bk-dialog` / `.bk-dialog-toast` | styles/bk-dialog.css | 弹窗外壳 + 确认形态;遮罩 z=900;布局修饰 `--top` / `--stretch`;内容头类族 `__kicker/__head/__head-titles/__title/__desc/__body`(2026-08-27 批1) |
| `BkLoading` | components/BkLoading.tsx + styles/bk-loading.css | 双眼动画 + 状态文案;`size="sm"`;颜色档 `tone="white"`(白底卡片/弹窗/菜单上;暗色主题仍是默认档的白眼白黑瞳孔)/ `tone="dark"`(深色底),按所在底色选(Figma 675:22580,2026-09-13;白底与近白 plate 底上一律 white,默认档只剩启动页浅灰底,2026-09-14);延时显形走 `useDelayedLoadingVisible()` |
| `.bk-tooltip` + `BkTooltip` | styles/bk-tooltip.css + components/BkTooltip.tsx | 类 + `data-tooltip` 标记;全局层 JS 测量定位,视口避让不贴边裁剪 |
| `.bk-floating-pill` | styles/bk-floating-pill.css | 浮动状态/操作胶囊(2026-12-02 升格):全圆角小浮层,供主聊顶栏状态条、构建提示胶囊、卡片悬停操作浮片等复用;`--sm` 紧凑 / `--interactive` 可点击 / `--warn` / `--error`;玻璃开走浮层磨砂,关走实体胶囊 |
| `.bk-bubble` | styles/bk-bubble.css | 对话消息气泡(2026-12-02 升格):统一聊天区用户消息气泡(`--compact` 运行中插话 / `--status` 右下小角状态卡);玻璃开叠轻透边缘与顶高光(零模糊),关回归原生平面灰气泡 |

### 容器与结构

| 件 | 文件 | 要点 |
|---|---|---|
| `.bk-card` / `.bk-card-file` + `BkCardFile` | styles/card.css + components/BkCardFile.tsx | 卡片外壳(2026-09-25 起常规 / 悬停无外描边,键盘聚焦才出 line-medium;卡内控件走浅灰填充);文件/模版卡 = 预览区 132 高 + 单行标题 + 两行描述 |
| `.bk-card-cover` / `.bk-card-row` | styles/card.css | 封面卡共享内层(`__media/__body/__title/__meta`,`--bleed` 出血)与图文操作行卡(`__icon/__copy/__title/__desc/__actions`);2026-08-27 批6;`.bk-card-row--title` 标题走 title 档 14/22(2026-11-17,新的对话页任务推荐卡) |
| `.bk-card__hover-actions` | styles/card.css | 卡面悬浮操作层:宿主标 `.bk-card-hover-host`,hover/键盘聚焦显形;`__action-chip` 毛玻璃胶囊(收编自 template-preview-chip) |
| `EntryFeatureBanner` | components/EntryFeatureBanner.tsx + styles/home/entry-feature-banner.css | 入口页纯视觉介绍横幅:144 高左文右图;技能/连接器/自动化共用;表面是带色相的毛玻璃(`.bk-glass--hue`,11-19)、外描边照材质(11-19 曾关掉,11-23 本人恢复),叠轻微纸张杂色,色相按各自插图主色给,右侧纸张颗粒单体插图用 160 档留出呼吸;不承载业务动作。IM 频道不用横幅,走页面内无投影的中央独立插图 |
| `.bk-dock` | styles/bk-dock.css | 底部浮动工具条外壳(编辑模式 `.manual-edit-toolbar` 与流程画布 `.flow-canvas__zoom` 两套合一,2026-09-09):4 内距(11-24 改,同心:16 = 4 + 按钮 12)/ 6 间距 / surface-md 16 圆角 / 0.6 透明描边(2026-09-25 去边框感,`--dark` 档仍是白色半透明描边) / 底色 / 描边 / 模糊走毛玻璃中档(2026-11-18 起,原 background-middle + 模糊 10)/ md 投影;钮走 BkIconBtn `--md`(32 / 图标 16),图标本色 icon-primary;子件 `__divider` 1×20 竖分隔线。**只管外壳与钮配色**——定位(居中 / 底距 / 层级)留各场景 |
| `.bk-composer` | styles/bk-composer.css + components/ComposerAttachMenu.tsx | 指令输入条外壳(首页与项目页共用,2026-08-29 合并):0.6 透明描边 / surface-xl 24 圆角 / background-middle / md 投影 / 只在聚焦时出 line-medium 描边(2026-09-25 去边框感);`.bk-composer-attach(__panel)` 附件钮与下拉;发送钮图标走 `components/SendGlyph.tsx`(两页共用:箭头 / 发送中满 0.6s 换转圈;钮本身沿用置灰的 `:disabled` 态,加载只体现在图标上,2026-09-01)。**只管卡面观感**——定位、宽度、内距、底栏排法留各场景 |
| `.bk-panel` | styles/bk-panel.css | 轻量结构化面板(2026-12-02 升格):统一设置分组卡、命令/代码块(`--code`)、步骤进度面板与嵌套内嵌区(`--inset`),`--lg` 与卡片同圆角 20,配 `__head/__title/__body/__foot` 插槽;玻璃开走薄片玻璃(零模糊),关保清晰实体底 |
| `.bk-glass` | styles/bk-glass.css | 全局毛玻璃材质体系(2026-11-18 WPS 白玻璃基底 + 2026-12-02 吸收 Solid Glass 全覆盖、模糊预算与统一交互逻辑 + 2026-12-11 全面移除下凹槽毛玻璃;卡 `d76fad` / `c93844` / `45bda2` / `d74116`):**只管表面质感、绝不碰几何**,排在 `index.css` 最末,受全局开关 `html[data-bk-glass="off"]`(设置 ▸ 通用「毛玻璃质感」,默认开启)与 `prefers-reduced-transparency` 统一控制,绝不给侧栏加额外分割线。收敛为**三大材质族(共 6 档,全站唯一模糊值 `blur(4px)`)**:① **白玻璃主系(小 / 中 / 大三档)**:小档 `.bk-glass`(白 80% + 0.5 描边 10% + WPS 六层内高光,无投影、零模糊:列表卡/设置卡/面板/提醒卡/代码块/产物卡,以及就近归入的静态小件如标签/状态/气泡/键帽/瓦片,保留各自语义底色;静置需模糊显式加 `--blur`)、中档 `--card`/`--control`(叠 2% 极淡落影、零模糊:封面卡/快捷卡/MCP 框/次级与下拉按钮/轮廓与细边图标钮/输入条模型药丸 `.home-hero__model-trigger`/首页底部选项胶囊/内联切换胶囊/滑块,以及**全站所有搜索框与输入框** `.bk-search`/`.bk-search-box`/`.bk-textfield`/`.stg-input`/`.stg-textarea`/验证码格/重命名/指令输入框等;点选行与未选可点标签保留 1px 边宽与轻内高光)、大档 `--panel`(合并主面板与全站浮层,兼容别名 `--popover`:60%→80% 竖向渐变 + 12% 强描边 + `padding-box` + `blur(4px)`,仅按锚定/浮层分轻/中/大外投影;弹窗壳 `.bk-dialog` 沿用 12% 边 + 94% 近实底 + `lg` 投影、不做双重模糊);② **彩色玻璃(两档,零模糊)**:`--hue`(72% 白底+8%→22% 斜渐变+减半内高光,页头横幅与错误/警告提醒卡)与 `--vivid`(0.5px 细边 + 20% 上下柔光,无厚重落影,12-02 卡 `5148d4` 定):统一覆盖实色彩卡(`::after` 叠层:记忆深绿卡与 SOUL/IDENTITY/USER 人设档案卡)与**全站所有强调按钮及实色控件**(主按钮/危险按钮/警告按钮/发送钮/导出主钮/开启开关/选中药丸,兼容别名 `--ink`/`--ink-vivid`;暗色下中性主色翻浅白时伴生旋钮自动提亮);③ **统一选中态(One State)**与**统一下拉展开态**:以左侧栏顶部导航激活态为全站菜单唯一基准——菜单悬停(`:hover`)统一为安静平面 `state-hover`,选中/激活(`.is-active`/`.active`/`:focus-visible`)统一为浅灰玻璃胶囊(`--bk-glass-state-fill: var(--bk-color-state-hover)` + 1px 顶亮缘 + 0.5px 细边 + 极淡落影),按下(`:active`)加深至 `state-pressed` 并收平落影;全站所有带下拉菜单的按钮展开(`aria-expanded="true"` / `.is-open`)及悬停期间统一进入清晰的 `state-pressed` 选中态(白玻璃按钮在玻璃底上叠 `state-pressed` 并收平外落影、保留 0.5px 边与六层内高光;幽灵/轻浅按钮叠 `state-pressed` + 细边顶光)。**统一交互逻辑**:白玻璃交互件悬停叠 `state-hover`,展开与按下叠 `state-pressed` 并收平外落影(「贴地」反馈);彩色玻璃强调按钮悬停提亮 20%→28% 上下柔光、按下收柔至 12%;卡片悬停投影加深到 `md` 不上浮、按下收平;搜索/输入控件悬停边线由 10% 提亮至 12%、聚焦复用指令框 `.bk-composer:focus-within` 的 `0.5px` `--bk-color-line-medium` 描边并保留完整白玻璃中档质感;关闭开关后同时收口全站 16 处零散 `backdrop-filter`,GPU 模糊图层严格归零并恢复各宿主实体底色 |
| `BkMascot` | components/BkMascot.tsx + styles/bk-mascot.css | 吉祥物标识:呼吸浮动 + 随机眨眼 + `lookingDown` 看向输入区 + `lookingAround` 左右张望(首启引导等待态,2026-09-25);尺寸走旋钮 `--bk-mascot-size`(默认 56 / 关于页 72),精灵图与眼皮偏移等比换算(2026-08-30 首页与关于页收编);2026-11-17 起首页(新的对话)不再用它,问候位改由对话顶栏正中的 `BkDynamicAvatar` 承担 |
| `.bk-scrollbar` | styles/scrollbar.css | 6px 细条通用滚动条;滚动容器必挂 |
| `Icon.tsx` | components/Icon.tsx | 图标集;内联 SVG、currentColor、16/24 栅格 |

### Liquid Glass 液态玻璃组件族（2026-12-10，纯 WebGL2 共享引擎 · iOS 26 推荐精修定稿）

完整复刻 `bilalgursen/liquid-glass` 的纯 WebGL2 共享渲染引擎（`apps/web/src/lib/liquid-glass/`，常驻 1 个主共享 WebGL2 上下文 + 1 个控件共享 WebGL2 上下文，`gather`/`sweep` 首次触发时按需各建 1 个独立上下文，静止时零 RAF 空转，受 `html[data-bk-glass="off"]` 与 `prefers-reduced-transparency` 全局控制；遵循官网各组件与布局规范：中性按钮/图标钮/浮层走 `clear` 折射，彩色实底强调按钮走 `tinted` 取自身语义底色，常规卡片与输入条保留 `bk-glass.css` 清晰白玻璃底板，工作台大弹窗保留可读底板）。

**全站统一光学定稿（单一真源 `presets.ts` `IOS26_REFINED_TUNE` + `engine.ts` + `controls/glass/`）**：100% 保留厚果冻折射与弹簧物理（`tint 0.60` / 控件 `blur 0` / `bevel 1.0` / `hover 1.04` / `press 1.08` / `PULL` / `GLOW` / `COHESION`），统一校准四项质感：① 柔和宽扩散环境投影（`shadow 0.24` / `shadowSoftness 1.45` / `shadowOffset 0.42`）；② 亮暗双主题最外缘 360° 深色渐变细描边（`#000000` 左右圆弧清晰收口、上下平滑淡出，暗色不翻白圈，黑曜石墨底 `#24262b`）；③ 凌厉顶/底月牙高光（`iosSpec 0.90` / `specWidth 1.10` / `specSpread 0.65`）与纯净通透内腔（`inner 0.03` / `reflection 0.02`，实色强调钮保 `0.16/0.18` 珠宝感）；④ **方案 1 悬停流光跟随**：静止安静无噪点，悬停时高光提亮至 `1.24×` 随光标沿边缘滑行，浅色纯白底上光标处外描边亮白开启、两侧同步微敛加深形成清透流光。

| 件 | 文件 | 要点 |
|---|---|---|
| `BkGlassBridge` | components/BkGlassBridge.tsx + styles/bk-liquid-glass.css | 根级 DOM 桥接器（挂于 `App.tsx`）：自动为浮层工具条（`.bk-dock`）、紧凑与中小型弹窗（`.bk-dialog-toast` / `.skill-approval` / `.connector-enable-dialog` / `.deploy-modal`；走高对比 `DIALOG_OPTICS` 84%/80% 染色 + 14px 磨砂并跳过弹窗黑遮罩防止底层与亮色误染）、全站 `.bk-menu` / 浮层、中性 `clear` 按钮、胶囊搜索框（`.bk-search-box` / `.bk-search-field`，支持悬停与聚焦液态玻璃光学微膨和跟手高光，禁拉扯/禁正文缩放保输入零干扰）与彩色 `tinted` 强调按钮挂载共享 WebGL2 玻璃；**全站常规内容卡片与输入容器（`.bk-card` / `BkCardFile` / `.bk-choice__item` / `.agent-card` / `.memory-profile-card` / `.stg-card` / `.produced-file` / `.bk-panel` / `.bk-composer`）统一保持纯 CSS `bk-glass.css` 白玻璃 / 实彩玻璃（零 WebGL2 画布、零 DOM 快照）**，仅彩色/渐变背景上的重点展示卡按需显式使用 `<BkGlassCard />`；关闭开关彻底卸载 |
| `BkGlassButton` | components/BkGlassButton.tsx + styles/bk-liquid-glass.css | **Press** 动词：清澈/染色液态玻璃按钮，悬浮果冻微膨、光标跟随高光、按压光晕、橡胶拉扯 `PULL`、近邻融并 `COHESION`、`BkGlassSwap` 文案浮现 |
| `BkGlassActionButton` | components/BkGlassActionButton.tsx + styles/bk-liquid-glass.css | **Merge** 动词：待机箭头独立水滴分裂，点击融合加载并绘勾脉冲；可选 `sweep` 触发整页色浪转场（`sweepPage`） |
| `BkGlassSplitAction` | components/BkGlassSplitAction.tsx + styles/bk-liquid-glass.css | **Split / Coalesce** 动词：1 按钮 ↔ 2–3 个成组操作按钮的液态水滴分裂与合拢（如全部项目「选择」↔「删除」+「取消」）；复用共享 WebGL2 `COHESION` 元球距离场，运动期自动拉出液态颈部桥梁、断开回弹并在收起时回融合一，落定后恢复常规间距与 0 RAF 休眠 |
| `BkGlassBadge` | components/BkGlassBadge.tsx + styles/bk-liquid-glass.css | **Flow** 动词：文字绘制在 WebGL2 玻璃透镜底层随边缘弧度折射流动，悬停加速，无 WebGL2 退回静态/CSS 徽章 |
| `BkGlassCard` | components/BkGlassCard.tsx + styles/bk-liquid-glass.css | **Hold** 动词：可选焦点展示卡，6.5% 视口径向折射 + 1.5× 饱和度 + 3px 磨砂（`CARD_OPTICS`），适合彩色背景上的重点卡片展示 |
| `BkSlider` | components/BkSlider.tsx + styles/bk-liquid-glass.css | **Slide** 动词：WebGL2 球面折射透镜滑块，拖动膨胀、速度形变拉伸与边缘色散，已接入 `FileViewer` 属性调节与 `SketchEditor` 笔刷滑块，关闭玻璃回落原生 `<input type="range">` |
| `BkGlassSlideToConfirm` | components/BkGlassSlideToConfirm.tsx + styles/bk-liquid-glass.css | **Drag** 动词：滑动确认液态玻璃条，支持 `pullPage` 页面倾斜、确认后 `sweepPage` 转场与键盘可达性 |
| `BkGlassButtonGroup` | components/BkGlassButtonGroup.tsx + styles/bk-liquid-glass.css | **Share** 动词：多控件共享单块连续液态玻璃透镜（悬停/按下任一可用子钮整体响应微膨与光晕），支持直接包裹 `BkIconBtn`（自动抑制嵌套玻璃，外高 32 / 内距 2px / 同心 28 圆钮、组间 8px 间距，对齐 macOS 顶栏分组）、嵌套分簇、子项 `reveal` 图标↔文字展开与放入 `BkGlassDropdownMenu` 整组融合长出菜单 |
| `BkGlassInput` | components/BkGlassInput.tsx + styles/bk-liquid-glass.css | **Type** 动词：`INPUT_OPTICS` 磨砂玻璃输入框，键入后右侧清除钮分裂为独立水滴，校验不通过触发 Lué 曲线轻抖与胶囊错误提示 |
| `BkGlassSearch` | components/BkGlassSearch.tsx + styles/bk-liquid-glass.css | **Find** 动词：磨砂搜索框 + 聚焦萌发链式水滴（`BUD`）+ 磨砂折射结果列表与键盘导航 |
| `BkGlassSelect` | components/BkGlassSelect.tsx + styles/bk-liquid-glass.css | **Stretch** 动词：基于 `useBkGlassPopup({ opening: 'stretch' })` + `useBkGlassPopupPresence` + `useBkGlassPortalPosition` 顶层传送门定位（绝不被卡片/滚动区裁切）的液态颈部拉伸断开与反向收回下拉选择器 |
| `BkGlassPopover` | components/BkGlassPopover.tsx + styles/bk-liquid-glass.css | **Unfold** 动词：基于 `useBkGlassPopup({ opening: 'morph' })` + 顶层传送门定位的按钮原位变形展开气泡与文案逐字归位 |
| `BkGlassMenu` | components/BkGlassMenu.tsx + styles/bk-liquid-glass.css | **Grow / Open** 动词：原地流向生长菜单 `BkGlassMenu`（`opening="grow"`）与黏连下拉菜单 `BkGlassDropdownMenu`（`opening="stretch"` / `over`），统一走 `useBkGlassPortalPosition` 顶层传送门定位，支持勾选、快捷键、危险项、分组与包裹 `BkGlassButtonGroup` |
| `BkGlassDialog` | components/BkGlassDialog.tsx + styles/bk-liquid-glass.css | **Rise** 动词：`DIALOG_OPTICS` 高对比 84%/80% 染色 + 14px 磨砂浮升玻璃弹窗与警示弹窗（`alert`），兄弟节点遮罩带 `data-glass-skip` 折射真实底层页面，支持 `Esc` / `⌘.` 与稳定焦点还原 |
| `BkGlassAccordion` | components/BkGlassAccordion.tsx + styles/bk-liquid-glass.css | **Part** 动词：`pills` 胶囊展开卡片与 `tiles` 弹性分开瓦片手风琴，展开联动 `followGlass` |
| `BkGlassDateReel` | components/BkGlassDateReel.tsx + lib/liquid-glass/date-reel-model.ts + styles/bk-liquid-glass.css | **Spin** 动词：3D 圆柱滚筒日期时间选择器（`mode="datetime"\|"date"\|"time"`、`20°/行` 弧面透视、惯性甩动吸附、月/日/时/分无限循环、橡皮筋越界回弹、交错入场、外部控制器与键盘/数字输入无障碍；已接入定时任务排程弹窗 `AutomationEditModal`） |
| `BkGlassToaster` | components/BkGlassToaster.tsx + styles/bk-liquid-glass.css | **Arrive** 动词：应用容器居中上方（默认 `top-center`，`z-index: 2147483000`，支持 `withinContainer` 容器内锚定）单行五色语义液态玻璃通知栈 + 到达时 `gatherPage` 页面倾入与色散波纹（`haze: 40`）+ 多条堆叠（点击展开带渐进模糊与「收起 / 清空」变形玻璃钮）+ 滑动关闭与模糊散开退场 + `bkGlassToast` 命令式入口 |

> 注：Blink 既有业务通用件已按就近原则全面原生升级并统一走同一 WebGL2 引擎——`BkSwitch`（**Flip** 1.55× 折射透镜）、`BkCheckbox`（**Tick** 外探 1.2× 玻璃盖）、`BkSegmentedControl`（**Travel** `<BkGlassLens />` 滑行透镜）、`BkIconBtn`（outline/hairline 走 **clear** 液态玻璃并支持 `glassPopup` 锚点）、`StgSelect` / `DesignsTab` 项目卡 `⋯` 菜单 / `TemplateLibrary` 技能卡 `⋯` 菜单 / `ComposerAttachMenu` / `ModelSelectMenu` / `BkSplitButton`（全量接入 `useBkGlassPopup` **Stretch** 黏连液态颈部融合展开与反向收回，设置与卡片下拉统一走 `useBkGlassPortalPosition` 顶层传送门防遮挡）、`DesignsTab` 批量「选择」↔「删除 / 取消」（接入 `BkGlassSplitAction` **Split / Coalesce** 液态水滴分裂合拢）、`Toast`（WebGL2 就绪时直连全局 `BkGlassToaster` 享页面倾入波纹与堆叠展开）、`SettingsDialog` 外观主题切换接入 `sweepPage`（**Turn**）；全部零破坏兼容且受全局开关控制。

## 4. 模块组件(业务复合件)— 普查四卡清账(2026-08-26 迁移完成)

四张迁移卡(2026-08-25 普查)已于 2026-08-26 一次性清完,处置账按卡列后:

### ✅ ① 空态 → `.bk-empty` 已落地

54 块按形态分流:21 块迁 `.bk-empty`(含 `--sm`,§3 已入册)、12 块菜单空态收编进新子件 `.bk-menu__empty`、11 块死 CSS 删除、10 块不迁(占位机制/引导区/表单提示各有正主;点名保留:`.newproj-connectors-empty` 整块可点引导卡、`.qs-empty` 命令面板私有、`.empty-card` 尚有两处 alert 用途)。

### ✅ ② `.icon-btn` 并入 `BkIconBtn` 已完成

7 个活使用点全并入;**新增 `--pill` 档**(拍板保圆:输入条/评论条 4 颗正圆、跳底钮、演示退出钮);死覆盖规则删净,`plugin-inputs.css` 整文件(死 `.settings-skills` 族)删除;30/26 就近归 28/32。

### ✅ ③ 自造按钮三类处置 已完成

活类并入:`.bk-button` 约 20 处、`BkIconBtn` 约 10 处、`BkSegmentedControl` 2 组(单选/多选、CLI/BYOK)、`.bk-chip--action --compact` 2 处;8 个死类删除;**primitives 第三套(primary/primary-ghost/ghost/subtle/icon-btn)整段删除**,`is-success-flash` 升格为 `.bk-button` 官方瞬时态。修正口径:裸 `button{}` 基础视觉**保留**(散装按钮兜底,整清列后续批);`viewer-action` 家族自带视觉不依赖第三套,不在本批。点名不迁:`.df-breadcrumb-btn`(面包屑=文本链语义)、`.cc-token-btn`(16px 微钮无对应档)、`.agent-card-test-btn`(贴边形态,组合 --ghost + 结构覆写,C3 登记例外)。

### ✅ ④ 全屏遮罩统一 已完成

实数 12 个(卡面 7 是旧账):8 个换 `.bk-dialog-backdrop` 壳(新增 `--top` / `--stretch` 布局修饰),2 个死 CSS 删(连带桌面壳选择器清单),演示层/命令面板保留自有形态只归位层级;**`.bk-dialog-backdrop` 100→900 落带**,连带修 3 处反压(记忆弹窗内联 110 删、手动编辑浮层 260→1000、隐私横幅 110→1100)、`.bk-menu--context` 120→200 归菜单带。

> 后续批次(未开):裸 `button{}` 基础视觉整清(C4 存量)、`ghost-link` 链接类、
> `.seg-control` 裸子钮、`viewer-action` 家族评估。
> 纪律不变:业务里遇到复合模式一律组合基础件现搭,不新造 `.xxx-btn` 类。

## 5. 新建通用件流程

1. **先证明没有**:查 §2 选型表 + §3 清单;能用现有件组合的不新建。
2. 若 Figma 有稿,按稿取规格;规格值必须落在 DESIGN.md 档位上,档外值先拍板。
3. 交付四件套:`components/Bk〈件名〉.tsx`(有行为时)或纯 CSS、
   `styles/bk-〈件名〉.css`(BEM,头注释写清规格与 Figma 节点号)、
   本文 §3 加一行、`apps/web/tests/styles/` 一件一测钉住关键规格。
   (§3 那一行不是可选项——守卫的名录对账门会核对,漏了推送红灯。)
4. 命名要短(bk-icon-btn 而非 bk-button-icon);默认形态免修饰类。

### 空状态插图（2026-10-15）

`.bk-empty__illustration` 使用透明手绘主体，整页128px、`--sidebar`96px、`--sm`或紧凑空态64px；来源`apps/web/public/illustrations/empty-state/*.png`，手机通过`apps/ios/tools/gen-assets.ts`原样同步，禁止两端各自画图或给插图加底板。纯文字菜单空提示和加载动画保持原有形态。
