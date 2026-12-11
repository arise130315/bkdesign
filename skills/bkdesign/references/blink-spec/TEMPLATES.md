# TEMPLATES.md — Blink 界面的版式底账

> 设计声明④:回答「搭页面 / 面板 / 弹窗骨架时,有哪些现成版式能套」。
> 版式 = 比单个组件大一级的**可复用骨架**:多个区域/组件按固定摆法组成的结构。
> 四步查法第一步查这里;线框图详单见 `策划稿汇总/bkdesign-版式盘点.html`(2026-08-26 快照,
> 反映收敛战役前的原始 46 条;本文件是活账本,2026-08-27 批1–批6 后合并为 41 条)。
> 状态:✅ 官方(有官方件/共享类承载,用例都走它) · 🟡 半成品(骨架约定存在但散落:
> 外壳官方内层自造、或平行类未回迁) · 🔴 各写各的(同一骨架多处独立实现,无共用承载)。
> 每条末尾的 ```wf 块是线框描述(看板据此绘图):@外框 · 每行一条横带 · | 分栏 ·
> :n 弹性比 · `*` 官方承载区(实线) · 无标 = 自造/散落区(虚线) · `+` 撑满高区。

<!-- bk-pattern-census: total=42 official=34 semi=7 adhoc=1 -->

> 上面这行是**版式计数账本**,与本文件的三态标题数一一对应(单测核对)。
> 收敛一个版式 = 改它的状态标 + 这行数字 + 对应「收敛」字段,三处一起动。

## 0. 判定标准

- 收录:同一骨架出现 ≥2 处,或已是官方外壳承载的结构;一次性布局不收
  (两个单例记录在文末备查)。
- 每条五个字段:**位置**(用户视角在界面哪里见到)、**承载**(骨架落在谁身上)、
  **用例**(真实文件)、**症结**(为什么不是 ✅)、**收敛**(归哪个批次、目标形态)。
- 收敛完成的判据:所有用例走同一承载,平行类的 CSS 删除(DOM 上旧类名可保留过渡)。
- **合并规则**(2026-08-27 拍板「就近原则」):收敛到同一官方承载的同类版式并成一条,
  原条目降为变体。本轮合并三组:表单型/遗留 modal/详情型/自造面板 → 内容弹窗三段式;
  垂直字段组 + 开关行 → 表单字段组;卡面悬浮操作层 → 并入封面卡当变体。

## A · 弹窗类(5)

遮罩底座、内容头与审批类族全部官方(审批类族按领域件入册)。

### ✅ 遮罩弹窗基座
全屏毛玻璃遮罩(z900)+ 居中面板(圆角16/投影/弹入)+ 右对齐 footer;全站弹窗共用底座。
- 位置: 所有弹窗的底层(设置、确认框、预览、看板……打开任何弹窗都在用它)
- 承载: `.bk-dialog-backdrop` / `.bk-dialog` / `.bk-dialog__footer` + 修饰 `--top`(顶挂)`--stretch`(纵向撑满)
- 用例: 47+ 个文件;SettingsDialog / SkillDetailsModal / McpClientSection / DesignBoardDialog 等
- 症结: 无(旧 `.row` 兼容层与自写高度封顶 2026-08-27 批1 一并清除,--stretch 现有预览/模版预览/看板三用例)
- 收敛: ✅ 维持(批1 清尾 2026-08-27)

```wf
@遮罩*
面板内容区*+
取消*|确认*
```

### ✅ 确认提示型弹窗
窄宽 400:标题 + 说明 +(可选)错误行 + 取消/确认;弹窗家族收敛最好的一支。
- 位置: 删除设计/替换文件/移除频道/卸载技能等所有「确认一下」的小弹窗
- 承载: `.bk-dialog-toast` 全家(`__title/__message/__error/__footer`)
- 用例: 12+ 处全走官方(DesignsTab / AppSidebar / TasksView / NewProjectPanel / ContextOverflowDialog / PermissionPill…)
- 症结: 无(内容类曾被表单弹窗借用,批1 已给表单弹窗立正名内容头,借用清零)
- 收敛: ✅ 维持

```wf
标题*
说明文字*
错误行(可选)*
取消*|确认*
```

### ✅ 内容弹窗三段式
官方壳 + 内容头(眉题/标题/副题 + 右上关闭)+ 主体 + footer;表单/详情/面板/遗留 modal 四支 2026-08-27 批1 收编合并为一条。
- 位置: MCP 配置、连接器令牌、对话压缩摘要、技能详情、导入设计风格、技能批量安装、微信配对、新建项目、自动化编辑、集成引导、插件详情、部署/导出、贴文本、画板文字等几乎所有内容弹窗
- 承载: `.bk-dialog` + `__kicker/__head/__head-titles/__title/__desc/__body` + `__footer`(批1 立);字段走 `.bk-field`,输入件走 `.bk-textfield`
- 用例: McpClientSection ×2 / ConnectorsBrowser / ChatPane / TemplateLibrary / SkillDetailsModal / LibraryFolderImportModal / SkillBatchSelectionDialog / ImChannelsView / NewProjectModal / AutomationEditModal / PluginScenarioDetail / FileViewer ×3 / PasteTextDialog / SketchEditor / SettingsDialog 欢迎页
- 症结: 无。原四条(表单型/遗留 .modal/详情型/自造面板)的三种拼法批1 统一:借 toast__* 改正名、.modal 头尾与 .row 兼容层退役、四家自造面板挂回官方壳;两处登记例外:营销介绍型弹窗(connector-enable,hero 图形态)与通用包装 MemoryDialog 只挂壳
- 收敛: ✅ 批1 完成(2026-08-27);变体:表单型 / 详情滚动型 / 面板承载型 / 标题输入型(自动化)

```wf
@官方壳*
眉题/标题/副题*:3|关闭钮*:1
主体(表单/详情/面板)*+
错误行(可选)*
底部按钮区*
```

### ✅ 审批授权弹窗
授权专用三段式:head(眉题+标题+说明)→ 滚动主体(能力/风险/域名)→ 拒绝/允许。
- 位置: 装技能/跑脚本/连 MCP 工具/网络域名授权时弹出的允许-拒绝弹窗
- 承载: skill-approval 共享类族(8 个弹窗结构高度一致,footer 并挂官方;错误行走官方 __error)
- 用例: SkillCapability / SkillNetwork / SkillSubprocess / ScriptExecution / McpTool / Preflight / Preparing / SupportCard
- 症结: 无。批8 评估结论:**不改名 bk-***(8 个弹窗 + 63 条规则 + 测试挂名,纯改名成本没有收益),
  改为按「官方领域类族」入册 COMPONENTS.md;遮罩与底部按钮本来就走官方件,head 是本域自己的档(带下分割线)
- 收敛: ✅ 批8 完成(2026-08-27):登记为官方领域类族

```wf
@官方遮罩*
眉题+标题+说明
能力/风险/域名清单+
提示与错误行*
拒绝*|允许*
```

### ✅ 全屏工作台弹窗
接近满屏:官方壳 + 内容头 → 页签/工具条 → 撑满内容舞台;批1 三家统一挂官方壳与 --stretch。
- 位置: 模版/设计预览大窗、BKDesign 看板
- 承载: `.bk-dialog` + 官方内容头 + `--stretch` 撑满;页签 BkTabWidget / BkSegmentedControl
- 用例: PreviewModal(保留 plate 舞台染底)/ TemplatePreviewModal / DesignBoardDialog;三家自写高度封顶已删
- 症结: 无(原三套壳类只剩尺寸与染色修饰)
- 收敛: ✅ 批1 完成(2026-08-27)

```wf
@遮罩*
标题+副题*:3|关闭钮*:1
页签/工具条*
内容舞台*+
```

## B · 状态反馈类(8)

「加载 / 空 / 错误 / 提醒」的固定摆法;批0+批5 后错误档全官方。

### ✅ 居中空态
纵向居中:图形 + 标题 + 说明 + 操作全可选,裸文本即一行式;--sm 紧凑档。
- 位置: 列表没内容、搜索无结果时的中央提示(设计列表、连接器、侧栏、文件区……)
- 承载: `.bk-empty`(纯 CSS 件)
- 用例: 18+ 个组件文件(ConnectorsBrowser / DesignsTab / FileWorkspace / AppSidebar / PreviewModal / QuickSwitcher…)
- 症结: 无(批0 清账:qs-empty 并入;empty-card 实为警示卡改走 BkNotice;编辑提示行重归类字段提示)
- 收敛: ✅ 批0 完成(2026-08-27)

```wf
图形(可选)*
标题(可选)*
说明或裸文本*
操作(可选)*
```

### ✅ 中央延时加载
双眼动画 + 状态文案,满 1 秒才显形;居中容器由使用方负责(分工契约执行干净)。
- 位置: 打开应用/切项目/列表首拉/PDF 逐页等「等一下」的时刻
- 承载: BkLoading + CenteredLoader + useDelayedLoadingVisible
- 用例: EntryShell / TasksView / PdfPagesPreview / SkillDetailsModal / StartupLoadingShell / DesignBoardDialog
- 症结: 无;各处 *-loading 类只摆位不重画,符合契约
- 收敛: 维持

云端项目/对话加载与预览准备使用 `CenteredLoader variant="spinner"`（2026-10-08 用户指定）：面板中央 24px 常规转圈、无可见文字，颜色走 icon-primary（浅色黑、暗色自动适配）；保留 1 秒延时及读屏标签。其他场景沿用双眼档。
HTML 预览的权限准备与源码读取共用同一个加载分支，阶段切换不卸载转圈、不重置延时；两项就绪后直接显示原预览，失败仍走原重试提示。
云端项目首帧复用分栏卡片：按项目已记住的预览开合及分栏宽度同步显示卡片背景，只占位、不提前挂载预览。整页联网/登录/加载错误复用 `.bk-empty` 标题/说明/按钮组，在内容区居中；局部资料提醒仍沿用提醒卡。

```wf
@居中容器(使用方)
双眼动画*
状态文案*
```

### ✅ 提醒卡
卡壳 + 标题/说明 + 右下操作区;tone 三档 neutral/error/warning(批5 扩);行内变体 BkNoticeInline。
- 位置: 对话失败/暂停提醒、连接器要重新授权、设置页各类提示
- 承载: BkNotice(tone)/ BkNoticeInline
- 用例: 16+ 个文件(ChatPane / AssistantMessage / ModelPanel / SettingsDialog / TasksView / HomeHero…)
- 症结: 无。授权表单卡(question-form--action)批8 登记**特型豁免**:那是 Blink 原生渲染的结构化产物(问卷/插件输入),宿主与生命周期都不同,不算界面提醒卡的用例
- 收敛: ✅ 维持(tone 档批5 落地)

```wf
@卡壳*
标题+说明*
空:2|操作区*:1
```

### ✅ 瞬态提示
fixed 深底浅字气泡,定时消失;带代码块时钉住 + 手动关。
- 位置: 复制成功/保存失败/记忆已更新这类几秒就消失的小气泡
- 承载: Toast(Toast.tsx / bk-toast.css)
- 用例: 12 个文件走官方(FileViewer ×7 / SettingsDialog / ConnectorsBrowser / TemplateLibrary / MemoryToast…)
- 症结: 无(MemoryToast 批0 换官方 Toast,SSE 订阅逻辑保留)
- 收敛: ✅ 批0 完成(2026-08-27)

```wf
@浮层(底部居中)*
消息行(+行动入口)*
详情/代码块(可选)*
```

### ✅ 菜单内空态一行字
菜单/选择器弹层里「没有结果/加载中」的单行灰字,与菜单项同内距。
- 位置: 各下拉菜单和选择器里搜不到东西时那行灰字
- 承载: `.bk-menu__empty`
- 用例: 11+ 个文件(ChatComposer / HomeHero / NewProjectPanel / AutomationEditModal…)
- 症结: 无(.qs-empty 批0 并入空态官方件)
- 收敛: ✅ 批0 完成(2026-08-27)

```wf
@菜单面板*
一行灰字*
```

### ✅ 红底错误条
块级错误:提醒卡 error 色调(error-light 底 + 半透明红描边)+ 错误文案 + 可选重试。
- 位置: 首页生成失败、自动化列表拉取失败、模版加载失败等页面内的红色错误块
- 承载: BkNotice tone="error"(批5 立;个别弹窗内纯文字行走 `__error` 线形)
- 用例: SettingsDialog 开发者区 / TasksView / HomeHero / NewProjectPanel(带重试)/ ManualEditPanel / FileViewer 检查面板 / LibraryFolderImportModal(线形)
- 症结: 无。原 ≥7 处 4 套配方 2026-08-27 批5 收编;顺手清出第 9 条漏网(design-system 导入表单的 install-error,并入字段错误行)
- 收敛: ✅ 批5 完成(2026-08-27)

```wf
@error 色调卡*
错误文案*
空:2|重试(可选)*:1
```

### ✅ 弹窗内错误一行字
弹窗底部/字段下的红色单行错误(role=alert);表单场景同配方走 `.bk-field__error`。
- 位置: 弹窗里提交失败/校验不过时按钮区上方那行红字
- 承载: `.bk-dialog-toast__error`(弹窗)/ `.bk-field__error`(表单字段,批3 立)
- 用例: McpClientSection / NewProjectPanel / ConnectorsBrowser / PermissionPill / TasksView / SkillUpdate + 收编:授权弹窗 ×5 / 二维码 / 技能库编辑 / 开发者索引 / 部署导出(deploy-error)
- 症结: 无(四套平行类批0 收编;授权弹窗实为 5 家含子进程,原盘点漏 1)
- 收敛: ✅ 批0 完成(2026-08-27)

```wf
红色一行 role=alert*
```

### ✅ 骨架屏占位加载
灰底 + 扫光动画的占位块;两种配方(通用灰扫 / 白光斜扫)都在官方件里。
- 位置: 卡片封面/摘要文字加载出来前的灰色闪光占位
- 承载: Skeleton 组件(Loading.tsx)+ `.skeleton-block` / `.skeleton-shimmer`(通用灰扫)
  + `.skeleton-sweep`(挂 `.is-active` 才转,白光斜扫,批8 立)+ 减弱动画守卫
- 用例: NewProjectPanel(Skeleton)/ RecentProjectsStrip 封面位 / plugins-home 媒体位与行占位(走 sweep)
- 症结: 无。两处白光斜扫参数本来就一样(只差 1.4/1.6 秒与 2% 透明度)已并;死组件 DesignCardSkeleton
  连同 CSS 删除;记忆画像的线条占位保留本域配方(线条令牌渐变,视觉语言不同)
- 收敛: ✅ 批8 完成(2026-08-27)

```wf
占位块(灰底)*+
扫光配方*
```

## C · 菜单与浮层类(6)

菜单外壳(批0)、选择器内容(批2)与行档(批7)已全官方;只剩宿主浮层的定位实现归批8。

### ✅ 标准下拉菜单
白底圆角阴影面板 + 「图标+单行文字(+勾)」菜单项 + 分组/分割线/空态。
- 位置: 输入条附件菜单、工作目录切换、侧栏底部菜单、文件历史下拉等所有下拉
- 承载: `.bk-menu` 全家 + useAdaptiveMenuLayout(纵向翻转/限高 + 横向纠偏)或 useAdaptiveMenuHorizontalFit
  (只横向,给顶栏这类翻不动的浮层);修饰 `--adaptive` / `--up`
- 规则: 容器变窄时先平移回裁切边界内,平移也放不下才压宽 —— 浮层不许被外层容器裁掉内容(2026-08-28 立)
- 用例: 16+ 个组件文件(ChatComposer / WorkingDirPill / AppSidebar / StgSelect / ManualEditPanel / FileViewer…)
- 症结: 无;一处命名偏差(StgSelect 选中态用 'selected' 非 is-selected)
- 收敛: 维持

```wf
@面板*
菜单项(图标+文字+勾)*
分组标题(可选)*
分割线*
空态一行*
```

### ✅ 右键菜单
onContextMenu 按坐标定位(放不下翻转),portal 到 body。
- 位置: 设计卡、自动化行、模版卡、侧栏项目行上点右键
- 承载: `.bk-menu--context` + 共用坐标算法
- 用例: DesignsTab / TasksView / TemplateLibrary / AppSidebar(4 处)
- 症结: 无(AppSidebar 批0 并入 --context、z 归 200 带)
- 收敛: ✅ 批0 完成(2026-08-27)

```wf
@面板(按坐标定位)*
菜单项*
菜单项*
```

### ✅ 搜索选择器面板
搜索框 + 分组 + 选项行(标题/副题/标记)+ 空态;批2 立官方内容类族,四家收编、两家登记特型。
- 位置: 对话输入条切设计风格、新建项目四个下拉、模型搜索下拉、项目页设计风格选择器
- 承载: `.bk-picker`(`__search/__list/__current/__swatches`,批2 立)+ 行/分组/空态复用 `.bk-menu__item/__text/__section/__empty` + 搜索件 `.bk-textfield`
- 用例: NewProjectPanel ×4 / SearchableModelSelect(3 处消费,z 归 1000 宿主带)
  / ManualEditPanel 变量浮层(TokenPickerList,2026-09-08 收编:壳 bk-menu、搜索 BkTextField、行 bk-menu__item + __meta + __check、解绑 bk-button)
- 症结: 无。两家登记**特型豁免**:首页底部选择器(英雄面定制:毛玻璃搜索/预览联动,壳与空态已官方)、快切 QuickSwitcher(命令面板形态:无框大字输入+光标行,空态已官方)
- 收敛: ✅ 批2 完成(2026-08-27):四家收编 + 两家特型登记

```wf
@浮层壳(随宿主)
搜索框*
分组标题*
选项行(标题/副题/标记)*+
空态一行*
```

### ✅ 提及选择浮层
输入框打 @ / 触发:区域标题 + 分类页签(BkTabWidget)+ 双行结果行 + 空态;批7 立行档后两家全官方。
- 位置: 对话输入条和首页输入卡里打 @ 或 / 唤出的模版/技能选择浮层
- 承载: 外壳 `.bk-menu--adaptive` + 区域标题 `.bk-menu__heading` + 页签夹层 `.bk-menu__tabs`
  + 行档 `.bk-menu__item--rich`(双行结果行,批7 立)+ `.bk-menu__text` / `.bk-menu__meta` + 空态 `.bk-menu__empty`
- 用例: ChatComposer(mention-* 保留作选择器锚点)/ HomeHero(home-hero__plugin-option 同)
- 症结: 无。一家登记**特型豁免**:AutomationEditModal 是弹窗内嵌的固定高结果面板(不是浮层菜单),
  行档更紧凑(40 行高 / 7-8 内距)+ 自造分类页签,强并会压掉面板可见行数
- 收敛: ✅ 批7 完成(2026-08-27):两家收编(行/标题/页签/面板内距四处平行类清零)+ 一家特型登记

```wf
@bk-menu 外壳*
区域标题*
分类页签条*
双行结果行*+
空态一行*
```

### ✅ 富菜单面板
bk-menu 外壳里的双行富菜单(图标/头像 + 主文本 + 副文本 + meta/勾)。
- 位置: 首页与对话输入条的模型切换菜单、插件详情页的分享菜单
- 承载: `.bk-menu__text`(官方双行行)+ 大行档 `.bk-menu__item--lg`(58 行高 / 28 图标 / 14·650 主文,批7 立)+ `.bk-menu__check`
- 用例: StgSelect(模范全官方)/ ModelSelectMenu(走 --lg)/ PluginShareMenu(单行,走基类行 + `__divider`)
- 症结: 无。AvatarMenu 死组件已删除(2026-08-27:组件 415 行 + shell/entry-layout 全部 avatar-* 平行样式
  + 11 处测试桩;e2e 视觉用例改从侧栏底部菜单进设置)
- 收敛: ✅ 批7 完成(2026-08-27)

```wf
@面板*
双行富行(图标+主文+副文)*
分组标题*
分割线*
```

### 🟡 弹窗宿主浮层
宿主弹窗 z900 时,内部浮层 portal 到 body、z=1000 压过宿主。
- 位置: 手动编辑面板里的菜单/取色器、设置弹窗里的模型搜索下拉
- 承载: 层级约定已成文(DESIGN.md §8,批8 落笔:宿主是遮罩弹窗就 portal 到 body 取 1000)
- 用例: ManualEditPanel(mei-menu / cc-color-popover,私有 hook)/ modelOptions / QuickSwitcher(qs-overlay)
- 症结: 定位实现仍散落三家,无共享 hook
- 收敛: 🟡 批8 评估:**约定成文(已完成)+ hook 抽取列独立项**——三家锚点行为不同
  (跟随画布滚动 / 贴宿主输入框 / 全屏居中),强抽只会把差异塞进参数里,是 JS 重构且无视觉收益

```wf
@宿主弹窗 z900*
浮层面板 portal z1000
锚点定位(散落写法)
```

## D · 页面骨架类(9)

单实例骨架都稳;分栏与对话窗格批8 登记完毕,剩查看器工具条(等设计拍板)与库列表页(独立项)。

### ✅ 应用壳(侧栏+内容区)
可折叠侧边栏(品牌/导航/项目列表/账户四段)+ 拖宽手柄 + 内容区。
- 位置: 整个应用最外层(左边的侧栏 + 右边所有内容)
- 承载: shell.css + sidebar.css 成套(App.tsx 唯一实例)
- 用例: 单实例;变体:收起态 / 拖宽 240–320 / desktop-web 两档 / RTL
- 症结: 无
- 收敛: 维持

```wf
侧栏*:1|手柄*:0|内容区*+:3
```

### ✅ 项目页左右分栏
三轨网格:对话槽 + 8px 拖拽手柄 + 工作区槽,两侧独立圆角卡。
- 位置: 打开任一项目后的主界面(左对话右预览)
- 承载: .split 成套(ProjectView)
- 用例: ProjectView 主实例;平行:DesignSystemFlow 的 ds-workspace 两栏(360px+1fr,无手柄)
- 症结: 无。批8 评估:ds-workspace 登记**不同职责**——它是固定 360+1fr 两栏、无拖拽手柄、
  不承载对话槽,与本版式(可拖三轨)不是同一骨架,强并会给它硬塞一个不存在的手柄
- 收敛: ✅ 批8 完成(2026-08-27):主实例官方 + 平行项登记

```wf
指令条(可选)*
对话卡*:2|手柄*:0|工作区卡*+:3
```

### ✅ 对话窗格三段式
标题动作头 + 滚动消息流(浮动跳底钮)+ 底部输入卡。
- 2026-10-03：标题头中央常驻56px圆形 `BkDynamicAvatar`，左右分别标题/操作，80px头部与消息区重叠、消息初始顶部留96px；三层4/8/16px渐变模糊向下淡出，随对话窗格宽度居中。
- 位置: 项目页左侧的对话窗格
- 承载: ChatPane 成套类(pane / chat-header / chat-log-wrap / composer)
- 用例: ChatPane 主实现;DesignSystemFlow 组件级复用;新的对话页(HomeView,2026-11-17)整页套用——顶栏用同一个 `ChatPaneHeader`、首发消息用同一个 `PendingFirstTurn`(都由 ChatPane.tsx 导出),输入卡外层用同款 `.composer` 定位外壳;平行:FileViewer 评论侧栏 comment-side-*
- 症结: 无。批8 评估:评论侧栏(comment-side-*)登记**特型豁免**——它只有「头 + 滚动流」两段,
  没有输入卡与跳底钮,宽度也是窄栏档;样式跨三个 CSS 文件属文件组织问题(搬运无收益),不作为版式症结
- 收敛: ✅ 批8 完成(2026-08-27):主实例官方 + 评论侧栏登记豁免

```wf
标题动作头*
消息滚动区*+
输入卡*
```

### 🟡 查看器版式(工具条+主体)
顶部工具条(左信息+右动作)+ 满铺滚动主体;13 个查看器同骨架。
- 位置: 项目页右侧看文件时的工具条和内容区(预览/代码/图片/表格……)
- 承载: viewer / viewer-toolbar / viewer-body 成套类(无组件封装)
- 用例: FileViewer 13 个查看器实例
- 症结: 工具条 JSX 每处手拼;viewer-tabs 是第三套页签实现(4 处,`.viewer-tab` 小号文字钮)
- 收敛: 🟡 批8 评估:**换件要设计侧先拍板**——官方两件观感都不同(BkSegmentedControl 是药丸滑块、
  BkTabWidget 是下划线),换过去等于改查看器工具条的观感,不是纯收敛;方案备好(推荐 BkSegmentedControl --sm),等拍板

```wf
信息区:2|页签+动作区:1
主体滚动区*+
```

### ✅ 工作区卡版式
顶栏(预览/代码/设计文件分段器 + portal 动作组)+ ws-body 主体。
- 位置: 项目页右侧整块工作区(顶部三段切换那条)
- 承载: FileWorkspace 唯一实现 + BkSegmentedControl;portal 槽让各查看器共用顶栏
- 用例: ProjectView 与 DesignSystemFlow 两宿主(组件复用)
- 症结: 无
- 收敛: 维持

```wf
分段器*:2|动作组 portal*:1
主体 ws-body*+
```

### ✅ 入口页滚动卡骨架
白卡滚动容器:sticky 右上控制条 + 居中版心;一套骨架承载 8 个视图。
- 位置: 首页/我的设计/全部模版等所有非项目页的白色大卡容器
- 承载: EntryShell + entry-main--scroll / __topbar / __inner(--home / --wide 两档)
- 用例: 8 视图:首页/设计/任务/消息/风格/模版/技能/连接器
- 症结: 无
- 收敛: 维持

```wf
@白卡滚动容器*
sticky 控制条(右上)*
版心内容*+
```

### 🟡 库列表页
吸顶头(标题+搜索 → 筛选页签行)+ 卡片网格;5 页共用,首行统一次行三写三样。
- 位置: 我的设计/设计风格/全部模版/技能库/连接器五个列表页
- 承载: entry-sticky-head / entry-section__head / bk-search-field + BkTabWidget(首行官方)
- 用例: DesignsTab / DesignSystemsTab / TemplateLibrary / ConnectorsBrowser(借模版库类名);TasksView 缺吸顶缺页签、ImChannelsView 自造头
- 症结: 页签行 wrapper 三套,网格类定义散落 4 个 CSS,跨页借类
- 收敛: 🟡 批8 评估:**列独立项**(5 个页面 + 4 个 CSS 文件的网格类,改动面大于一个批次;且 TasksView/ImChannelsView 要补吸顶与页签,属功能改动不是样式收敛)

```wf
标题*:2|搜索框*:1
筛选页签*:2|动作组:1
卡片网格+
```

### ✅ 首页版式(新的对话)
2026-11-17 起改为「对话窗格三段式」的一个状态:顶栏(正中动态IP头像 + 左标题「新的对话」)→ 消息区(空着时问候 + 三个任务推荐居中;发出当帧换成「你的消息 + 思考中」)→ 底部富输入卡 + 下方选项行。与项目对话同一副骨架、同一组尺寸,发出后交接给项目页时不换版。
- 位置: 打开应用的第一屏(侧栏「新的对话」)
- 承载: EntryShell 给 `.app` 白卡 → HomeView 套 split--chat-only / chat-pane;输入卡 HomeHero;问候与推荐 home/new-chat.css;推荐清单真源 components/starter-tasks.ts(与项目空对话「你可以试试」共用)
- 用例: 单实例;原吉祥物问候、推荐模版画廊、背景像素涟漪 2026-11-17 移除
- 症结: 输入卡内壳仍与 ChatComposer 两套平行(见「输入条」),这次只对齐了外层定位与卡内节奏
- 收敛: 维持

```wf
顶栏(头像居中)*
问候 + 三个任务推荐*+
富输入卡*
选项行
```

### ✅ 入口页插图横幅
页面标题下的左文右图介绍横幅:左侧一行价值主张 + 一行说明,右侧纸张颗粒单体插图;只负责视觉介绍,不承载按钮、状态或业务入口。
- 位置: 技能、连接器、自动化、IM 频道四个入口页的标题下方
- 承载:技能/连接器/自动化使用 `EntryFeatureBanner` + `.entry-feature-banner` 类族,无描边浅色底叠轻微纸张杂色;IM 频道不使用横幅,插图独立居中、说明置于插图下方。素材位于 `public/page-banners/`
- 用例: TemplateLibrary(skills) / ConnectorsBrowser / TasksView / ImChannelsView
- 症结: 无;四页共用组件、尺寸档、响应式与主题令牌,文案由 i18n 提供
- 收敛: ✅ 2026-09-19 新建即统一

```wf
@圆角横幅*
价值主张+简述*:3|单体插图*:1
```

## E · 表单类(6)

设置域官方类族 + 全站字段族(批3)双轨;分区标题行批8 升格官方件,分步弹窗与收合卡评估后维持。

### ✅ 设置分区卡片流
settings-section = 可选小节头 + 白卡(stg-card)+ 字段行流 + 卡底入口/操作行。
- 位置: 设置弹窗每个分区的白卡列表
- 承载: settings-section / stg-card / stg-item 类族(设置域官方)
- 用例: SettingsDialog 全部分区 / ModelPanel / MemorySection / ProjectLocationsSection / MemoryIndexEditor
- 症结: 无。批8 评估:**不升 bk-***——settings-section/stg-* 是设置域专属语汇(卡内字段行、
  卡底入口行),搬进通用层只会让通用清单多出一堆只有设置在用的类
- 收敛: ✅ 维持(批8 评估落笔 2026-08-27)

```wf
@settings-section*
小节头(可选)*
白卡:字段行流*+
卡底入口行*
```

### ✅ 设置字段行
左「标题+说明」文字组 + 右控件槽 + 行间内缩分割线。
- 位置: 设置弹窗里每一行「标题在左、控件在右」的条目
- 承载: stg-item(__text / --column / --actions / stg-secret 密钥行);开关控件批3 起全走 BkSwitch
- 用例: SettingsDialog 几十处 / ModelPanel / MemoryModelInline / MemoryIndexEditor
- 症结: 无
- 收敛: 维持

```wf
标题+说明*:3|控件槽*:2
行间分割线*
```

### ✅ 表单字段组
小标签 + 控件 + 提示/错误的字段编组;纵排与行式(含开关行)两档;垂直字段组 + 开关行 2026-08-27 批3 收编合并为一条。
- 位置: 新建项目面板、自动化时间设置、导入设计风格、插件输入表单、贴文本/画板弹窗、连接器凭据等所有表单
- 承载: `.bk-field`(/ `--row`)+ `__label(--required)/__hint/__error`(批3 立);控件走 BkTextField(`.bk-textfield`)/ StgSelect / **BkSwitch(开关全量收编,旧 toggle 三套 CSS 已删)**
- 用例: NewProjectPanel(15 标签+2 开关行)/ AutomationEditModal ×4 / DesignSystemImportForm ×4 / PluginInputsForm(6 输入件)/ SettingsDialog+FileViewer(.field ×6)/ 开关:SettingsDialog ×2 / MemorySection / McpClientSection / DesignSystemsTab
- 症结: 无。原五套字段类 + 三套开关实现收编;登记例外:自动化「大写小标签」染字、插件表单首页宿主网格覆写、文件件;开关行整行点击改为点开关本体(结构规范化)
- 收敛: ✅ 批3 完成(2026-08-27)

```wf
小标签*
输入件*
提示/错误(可选)*
```

### 🟡 分步弹窗
钉在输入框位置:标题+翻页器 / 滚动题体 / 跳过·下一步。
- 位置: 首次配模型向导(需求澄清问卷 2026-11-07 起改为聊天里点选,见 COMPONENTS.md `.bk-choice`,DiscoveryStepper 已删除)
- 承载: discovery-stepper / dstep-* 类族
- 用例: ModelSetupStepper;宿主 ChatPane 钉底槽位
- 症结: 外壳组件未抽(现只剩一家,不再有重复)
- 收敛: 🟡 批8 评估:**维持**;2026-11-07 需求澄清问卷移出后只剩 ModelSetupStepper 一家,原「两家 JSX 抄两遍」已不存在

```wf
标题*:2|翻页器*:1
题体(选项/Key)*+
空:1|跳过*:1|下一步*:1
```

### ✅ 分区标题行
小节标题 + hint 副说明 + 右侧动作区。
- 位置: 设置分区/记忆面板/插件详情/自动化页里每个小节的标题行
- 承载: `.bk-section-head`(批8 立,bk-section-head.css)+ `__actions`;
  对齐与间距走旋钮 `--bk-section-head-align` / `--bk-section-head-gap`
- 用例: 7 家 13 处——SettingsDialog(section-head / cli-section-head)/ MemorySection(含 memory-subsection-head ×2)
  / PluginMetaSections / SkillNetworkPermissions / SkillSecrets / TasksView ×2 / FileWorkspace / FileViewer ×3
- 症结: 无。原盘点记 5 套,实清出 7 套(另有 cli-section-head 与 live-artifact-refresh-section-header)。
  官方件**只管布局**:七家标题字号本来就不同档(设置 13/600、自动化页 15/700、插件详情 uppercase 眉题),
  排版与本行外边距留在各家
- 收敛: ✅ 批8 完成(2026-08-27)

```wf
标题+hint*:3|动作区*:1
```

### 🟡 供应商配置卡
可收合凭据卡:头行(标题+徽标/摘要/编辑)→ 字段行组 → 底部测试/清除/保存。
- 位置: 设置 → 模型与服务里的各家供应商卡片
- 承载: 零件官方(stg 族 + StgSelect + BkStatus + BkTextField);收合卡外壳手拼
- 用例: SettingsDialog(两卡组件共用收起头)/ ModelPanel(收起头另写)/ MemoryModelInline
- 症结: 「收合卡」这层没有统一外壳
- 收敛: 🟡 批8 评估:**列独立项**——零件已全官方,缺的是「可收合卡」这层壳(收起头 + 展开体 + 记忆展开态),属组件抽取而非样式收敛,且三家的收起头信息密度不同(徽标/摘要/编辑各有取舍)

```wf
卡头行(标题+徽标/编辑)
字段行组*+
测试结果:2|清除·测试*:1
```

## F · 卡片与集合类(8)

外壳/内层/悬浮层(批6)与 chip(批4)已官方;输入条外壳、文件行、区块头待收。

### ✅ 封面卡网格
封面 + 标题行 + 元信息行,auto-fill 网格;共享排版层批6 立官方,悬浮操作层并入本条为变体。
- 位置: 我的设计卡片、设计风格卡片、全部模版卡片、首页最近项目/推荐模版
- 承载: `.bk-card` 外壳 + `.bk-card-cover`(`__media/__body/__title/__meta`,`--bleed` 出血)+ BkCardFile;**悬浮操作层** `.bk-card__hover-actions` + `__action-chip`(宿主标 `.bk-card-hover-host`,批6 收编自 template-preview-chip)
- 用例: TemplateLibrary / HomeHero(BkCardFile)/ DesignsTab / DesignSystemsTab / RecentProjectsStrip;悬浮层:首页/模版库/设计风格共用官方胶囊
- 症结: 无。各家特性件保留(文件夹占位图形、iframe 缩放、色板脚注、状态圆点、封面比例 2:1 / 3:2 / 16:9 为产品拍板);DesignsTab 关闭/更多钮沿用宿主显形机制(登记变体)
- 收敛: ✅ 批6 完成(2026-08-27);变体:内嵌封面 / 出血封面 / 悬浮操作层

```wf
@卡壳 bk-card*
封面 __media*+
标题行*
元信息行*
```

### ✅ 图文操作行卡
左图标/logo + 中间标题+描述 + 右操作区的无封面条目卡;网格或整行摆放。
- 位置: 技能库卡片、连接器卡片、自动化任务行、消息通道行
- 承载: `.bk-card` 外壳 + `.bk-card-row`(`__icon/__copy/__title/__desc/__actions`,批6 立)
- 用例: ImChannelsView(整层)/ ConnectorsBrowser / TasksView(共享排版层,结构包装各家保留)
- 变体: 同刻提醒组卡(2026-10-02)——同一时刻的几条一次性纯提醒收成一张卡,卡头 = 时刻 + 条数 + 名字摘要、整行可点,展开后组内是精简行(只留名字与各自的操作钮);自动化页 `.automation-group` + `.automation-row--compact`,记忆「约定事项」同款 `.memory-reminder-group`;成组口径在 `components/reminderGroups.ts`
- 症结: 无;⚠ 技能库卡 2026-08-27 **用户拍板恢复原内层**(整卡主体为按钮 + 60px 图标列网格,行卡收编砸了排版;2026-09-19 缩略图由 54px 调至 60px)→ 登记特型豁免,壳仍 bk-card
- 收敛: ✅ 批6 完成(2026-08-27)

```wf
@卡壳 bk-card*
图标*:1|标题+描述*:3|操作区*:1
```

### ✅ 可移除 chip 横条
上下文/附件/引用 chip(图标+名称省略+移除钮)。
- 位置: 输入条上挂的技能/目录/评论引用、首页激活的示例标签、评论弹层成员标签
- 承载: `.bk-chip--removable` + `__label/__remove`(批4 立)
- 用例: ChatComposer ×2 / HomeHero / BoardComposerPopover(保留悬停显形节奏)
- 症结: 无(五套自造批4 收编;kind 染色与品牌染色保留为色彩修饰)
- 收敛: ✅ 批4 完成(2026-08-27)

```wf
chip:图标+名称+移除*|chip*|chip*
```

### 🟡 输入条(富输入卡)
圆角卡壳 + 附件/引用层 + 富文本层 + 底部工具行(左附件技能、右发送)。
- 位置: 首页大输入卡和项目页对话输入条
- 承载: 内核官方(BkPromptEditor + BkAttachmentTile + BkIconBtn --pill + chip--removable);外壳两套
- 用例: ChatComposer(composer-*)/ HomeHero(home-hero__input-*);互相跨名借类(composer 借 home-hero__submit)
- 症结: 外壳仍两家平行。跨名借用批8 已解开:发送钮原先「同名类在 chat.css 与 home-hero.css
  各定义一份、谁赢看引入顺序」,现对话条改用自己的 `.composer-send`,首页那份补齐原本靠叠加拿到的声明
- 收敛: 🟡 批8 完成一半:跨名借用解开(2026-08-27);抽 bk-composer 外壳列独立项(附件层/富文本层/工具行三层齐动,大工程)。2026-11-17:首页输入卡改为贴底,外层定位改用对话页同款 `.composer`,卡内节奏对齐(内距 12、正文与工具行隔 12、正文最低 56,两边静息高度同为 124);内壳合一仍是独立项

```wf
@卡壳(两套)
附件/引用层*
富文本层*+
附件·技能钮*:2|发送钮*:1
```

### ✅ 附件瓦片条
56×56 方形瓦片横条:缩略图或扩展名标签,hover 浮出移除钮。
- 位置: 输入条里贴图/贴文件后出现的方块缩略图条
- 承载: BkAttachmentTile + `.bk-attachment-tiles`
- 用例: HomeHero / ChatComposer / ChatPane(只读态)
- 症结: 无
- 收敛: 维持

```wf
瓦片 56×56*|瓦片*|瓦片*
```

### 🟡 文件条目行
图标 + 文件名 + 大小/时间 + 可选操作;四处形态不同,批8 评估结论是**不并**。
- 位置: 设计文件面板的文件表、对话里的交付文件卡、@文件浮层条目
- 承载: @文件行已走官方(`.bk-menu__item--rich`,批7);其余两处各按容器自持
- 用例: DesignFilesPanel(真 `<table>` 表格行,分割线得挂单元格伪元素)/ AssistantMessage(70px 圆角描边交付卡)
  / ChatComposer(@文件行,已官方)
- 症结: 无。批8 评估:**不立 bk-file-row**——三处分属表格行 / 卡片 / 菜单行三种容器,
  共用层只能共用到「图标+名称+副信息」这点文字排版,收益抵不上耦合;`.ds-file-row` / `.ds-file-group`
  死类已删(TSX 零使用)
- 收敛: 🟡 批8 评估完成(2026-08-27):不并,登记形态差异

```wf
图标:1|名称+副信息:4|时间/操作:2
```

### ✅ 消息内工具卡
对话流工具调用卡:统一卡壳 + 头行(图标+标题+meta),按工具类型换主体。
- 位置: 对话里智能体每一步操作(读文件/跑命令/搜索)的小卡片
- 承载: op-card 类族(12+ 变体)
- 用例: AssistantMessage 挂载 / ChatPane 置顶待办复用 /
  SubtaskBatchCard(2026-08-31 子任务卡:StepBar 外壳 + 每行一张 op-card,
  内层加 `.op-subtask-*` 三个类。它不是 tool_use 驱动的——子 run 的工具调用
  故意不发 tool_use 帧,所以套不进 ToolCard 的 (use, result) 入参)
- 症结: 无。批8 评估:**不改名**——op-card 是消息内操作卡的领域类族(12+ 变体 + 测试挂名),
  改名只动字符串不动结构。(2026-08-31 起渲染者不止 ToolCard 一家,见上方用例)
- 收敛: ✅ 维持(批8 评估落笔 2026-08-27)

```wf
@卡壳 op-card*
头行(图标+标题+meta)*
变体主体*+
```

### 🔴 首页横向卡片区块
区块标题 + 查看全部 + 卡片列;两处两套类,连查看全部钮都各写一份。
- 位置: 首页「最近项目」(当前隐藏)与「推荐模版」两个区块
- 承载: 无
- 用例: RecentProjectsStrip(当前隐藏);HomeHero 预设模版条已于 2026-11-17 随首页改「新的对话」移除
- 症结: 两处两套(推荐模版条移除后只剩一家且隐藏,恢复显示时再定)
- 收敛: 🔴 批8 评估:**挂条件**——两家里「最近项目条」当前整条隐藏,现在收敛等于改一个看不见的界面、无从目检;**恢复显示时一并立区块头小类族**(标题 + 查看全部 + 卡片列)

```wf
区块标题:3|查看全部:1
卡片列+
```

## 收敛战役分批

> 拍板 2026-08-26:半成品与各写各的**合理收敛并升格官方**。纪律:一批一验收,
> DOM 旧类名可保留过渡、平行 CSS 必删;强并会砸观感的登记**特型豁免**。

1. **✅ 批0 快赢收编(2026-08-27 完成)**:弹窗错误行四套平行类换官方 __error(授权弹窗实为 5 家含子进程);.qs-empty 并入空态官方件、.empty-card 改走 BkNotice、编辑提示行重归类批3;四个自造关闭钮换 BkIconBtn(修 tooltip 铁律,BkIconBtn 补 forwardRef);AppSidebar 右键并入 --context(z 归带);MemoryToast 换官方 Toast;AvatarMenu 幽灵类与内联分割线清理(并核出其为死组件)
2. **✅ 批1 弹窗内容头(2026-08-27 完成)**:立官方 `bk-dialog__kicker/__head/__head-titles/__title/__desc/__body` → 表单型/详情型/遗留 modal/自造面板/全屏工作台五支回迁并**合并为「内容弹窗三段式」一条**;.modal 头尾与 .row 兼容层退役;三家工作台统一挂官方壳 + --stretch
3. **✅ 批2 搜索选择器(2026-08-27 完成)**:立官方 `.bk-picker` 内容类族(行/分组/空态复用 bk-menu 件、搜索件走 bk-textfield,顺手清 3 个 !important)→ 四家收编(切换选择器/新建面板 ×4/模型搜索/项目页选择器,两处 z 归带);首页底部选择器与快切登记**特型豁免**
4. **✅ 批3 表单字段族(2026-08-27 完成)**:立官方 `.bk-field` 家族 → 五套字段类收编、输入件走 bk-textfield;开关全量换 BkSwitch(旧 toggle 三套 CSS 删除);**垂直字段组与开关行合并为「表单字段组」一条**;顺手收编第 9 条漏网红字(导入表单 install-error)
5. **✅ 批4 chip 可移除形态(2026-08-27 完成)**:bk-chip 补 `--removable`(`__label/__remove`)→ 五家收编;kind/品牌染色保留为色彩修饰;评论成员 chip 保留悬停显形节奏
6. **✅ 批5 错误反馈块(2026-08-27 完成)**:BkNotice 补 tone error/warning → 红底错误条七处收编(带重试的走 actions 槽);MCP 警示卡换 tone=warning
7. **✅ 批6 卡片内层(2026-08-27 完成)**:立 `.bk-card-cover`(含 --bleed)与 `.bk-card-row` → 封面卡三家、图文卡三家收编(特性件保留;技能库卡用户拍板恢复原排版,登记特型);悬浮操作层官方化(`bk-card-hover-host`(自带定位锚)+ `__hover-actions` + `__action-chip`)并**并入封面卡为变体**。返工记录:官方 `__media` 曾强加 flex 居中打翻 200% 缩放 iframe 缩略图、胶囊缺默认绝对定位、预设卡宿主类因双类字符串替换零命中——三处 2026-08-27 当日修复(居中还给各家、胶囊钉右上、宿主锚上契约)
8. ✅ **批7 菜单行回迁**(2026-08-27):立行档 `--rich` / `--lg` + `__meta` / `__heading` / `__tabs` / `.is-active`;富菜单两家回迁、提及浮层两家收编(一家特型登记)、AvatarMenu 死代码连样式与测试桩一并清除
9. ✅ **批8 评估与登记**(2026-08-27):16 条逐项过审,结果分四类——
   **升格/收敛(5)**:审批类族入册官方领域件、骨架屏立 `.skeleton-sweep` 档 + 删死组件、
   分区标题行立 `.bk-section-head`(清出 7 套平行,比原盘点多 2 套)、分栏与对话窗格的平行项登记后转 ✅;
   **顺手清掉的债(3)**:输入条跨名借用解开(同名类两文件各一份)、`.ds-file-row` 死类删除、
   弹窗内浮层层级约定写进 DESIGN.md §8;
   **评估后维持(5)**:设置分区卡片流不升 bk-*、op-card 不改名、分步弹窗等第三家、
   供应商收合卡与宿主浮层 hook 列独立项(都是组件抽取不是样式收敛);
   **登记不并 / 挂条件(3)**:文件条目行三种容器不并、查看器页签等设计拍板、首页横向区块等最近项目条恢复显示

## 单例布局(备查,不计入)

- **双栏设置弹窗**(SettingsDialog:左导航 + 右内容,窄屏折顶部横滚)——全仓单例,有成套类承载。
- **文件列表分页行**(DesignFilesPanel 顶底两摆)——全库单套;他处再需分页应升格通用件,而非再造。
- **侧栏项目悬停预览**(2026-09-17,ProjectPeek.tsx:悬停侧栏项目行,侧栏外侧浮出该项目的产物缩略图)——全仓单例,
  外壳走官方 `.bk-menu` + `--context`(菜单带 200),封面区 16:9 / 宽 224 / 圆角 8,载入前铺 `.skeleton-sweep`;
  封面挑法与「我的设计」卡同源(`project-cover.ts`),没有产物不浮出。他处再要悬停缩略图应复用本件,而非再造。
- **首启引导全窗口层**(2026-09-25,welcome/WelcomeFlow.tsx:欢迎 → 连接 → 配模型 → 了解你)——全仓单例,
  满窗浅渐变(青蓝 → 近白 → 暖桃,只用信息蓝 / 成功绿 / 警告浅色令牌调出)+ 居中内容区 + **所有步骤共用、位置固定的底部按钮区**
  (主按钮深色药丸在上、次按钮文字在下,换步只换文字);平台选择走 `.bk-menu__item`、
  等待态走 BkMascot `lookingAround`、勾选走 BkCheckbox。老用户入口是右下角 BkNotice 邀请卡。他处要做分步全屏引导应复用本件。
  **「连接」一步分三页**(2026-10-05,布局参考 Muse 首次授权):文件 / 应用 / 动手,一页只问一件事——
  页图标(48 方块)→ 问句标题 → 一张半透明白卡 `.welcome-flow__sheet` 逐行授权(`__row`:图标位 + 名称说明 + 状态药丸)→ 一行小字说明
  (被系统拒绝时这一行换成错误色并带「去设置」);右上角 `.welcome-flow__pager` 前后翻页,底部按钮下 `.welcome-flow__dots` 页点。
  行的状态仍是原来那套:连接 / 连接中 / 整理中 / 已连接 · N / 系统未允许 / 没有这个文件夹。演示页 `/dev/welcome-preview`(假数据)。
- **账号登录居中表单**(2026-10-04 立,10-05 按 Muse 登录两屏重排,account/AccountLogin.tsx)——账号域单例,两屏共用一个骨架:
  返回钮 + 头像(BkMascot 72)+ 标题(display 档)+ 一个输入 + 药丸主按钮,居中一列宽 320。
  第一屏 BkTextField lg(无标签,占位「邮箱地址」)+ 一行小字;第二屏 `BkCodeInput` 六格,**填满自动提交**,
  说明行第二行是重发倒计时 / 「重新发送」;错误走 BkNoticeInline,码被拒才把格子标红。
  **满窗呈现**:外壳直接用首启的 `.welcome-flow`(叠 `.account-layer`),Mac 从设置「账号与设备」的入口卡(`.account-intro`)
  或新建选「云服务」打开,盖在当前界面之上;浏览器里它就是整页。不作为通用引导的平行实现。
  「账号与设备」页与复制 / 注销确认沿用设置行 `stg-card` / `stg-item`,不另立卡片族;设备行前是 32 方块的类型图标位。
  演示页 `/dev/account-preview`(假数据)。

## 维护规则

- 新增一种骨架摆法 → 先查本清单;没有 → 按「新建通用件流程」立官方承载并登记进来,
  **不许再造平行版式**(与 CRAFT C1 同罪)。
- 收敛完成一条:改状态标 ✅ + 计数账本 + 「收敛」字段写完成日期;平行 CSS 删净才算完。
- 特型豁免要在「症结」里点名理由(强并砸观感/独立原型),并保证壳与状态件仍官方。
- 本文件是活账本;`策划稿汇总/bkdesign-版式盘点.html` 是 2026-08-26 的线框快照,不随批次更新。
