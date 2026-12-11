# DESIGN.md — Blink 界面的品牌与令牌档位

> 设计声明①:回答「任何一个样式值该取什么」。
> 管辖 `apps/web` 界面(含 markdown 渲染与结构化产物);不管在线 Agent 生成的单文件 HTML。
> 状态标记:✅ 已生效 · 🔲 拟定(档位已拍板,引用迁移分批进行)

## 0. 真源关系

| 文件 | 地位 |
|---|---|
| `apps/web/src/styles/blink-color-tokens.css` | **颜色唯一真源**(源文档:`策划稿汇总/color-token.md`) |
| `apps/web/src/styles/bk-scale-tokens.css` | **尺度唯一真源**(字号/行高/间距/圆角/动效/层级) |
| `apps/web/src/styles/tokens.css` | **遗留层,只读不新增**。`--text/--bg/--accent/--border/--purple` 家族与 `--radius-*` 逐批退役;`--bk-shadow-*` 与 `--sans/--mono` 是活令牌,后续迁入尺度真源 |

<!-- bk-token-census: color=81 type-size=7 type-line=7 space=8 radius=10 motion-duration=2 motion-ease=2 font-stack=2 -->

> 上面这行注释是**令牌族计数账本**,守卫每次推送按真源文件实数核对。
> 新增/删除令牌 = 改尺子,必须连同对应档位表、这行数字一起改——只改数字
> 不改档位表是作弊,守卫红灯的正确修法永远是「补文档」而不是「凑数」。

## 1. 品牌身份 ✅(2026-08-25 拍板)

- **界面强调色 = brand 紫 `#6C5AFB`**(`--bk-color-brand-normal`)。
- 遗留 `--accent` 橙 `#c96442` 家族定性为**退役色**,新代码禁用;存量按
  `apps/web/COLOR-TOKEN-AUDIT.md` 的批次清理。
- 功能色只出现在:按钮本体、选中态、状态标签、校验反馈。聚焦态一律走中性
  `--bk-color-line-focus` / `--bk-color-state-focus`,不用品牌色。

## 2. 颜色 ✅

81 个 `--bk-color-*` 令牌,两层结构(完整清点,逐个数过):

**通道层 42 个**(存裸 RGB 三元组,必须配 `rgb()`/`rgba()` 使用):
- 色阶:brand 1-10、gray 1-10
- 公共深色 public ×4(normal/hover/pressed/light)
- **功能色 ×16**:error / warning / success / info 各 4 档(normal/hover/pressed/light)
- 常量:white / black

**语义层 39 个**(已包好 rgb,直接用):
- 品牌 ×7:brand-normal/hover/pressed/light、state-pressed-brand、text-brand、icon-brand
- 文字 ×4:text-primary/secondary/tertiary/white
- 图标 ×4:icon-primary/secondary/tertiary/white
- 交互状态 ×5:state-normal/hover/pressed；按住说话专用 state-recording（浅蓝扩散，引用 info-hover）/state-recording-touch（深蓝触点，引用 info-pressed），亮暗同值，配白色文字与声纹（2026-10-23 本人真机反馈外层蓝色调浅、扩散柔化，与深蓝触点分层）
- 背景 ×9:background-middle(卡)/plate(页)/base/group(明度序 middle>plate>group>base;2026-09-25 plate 改为 `#F5F7F9` = hsl(210 25% 97%)、暗色 `rgb(26,28,30)`、雅致 `rgb(247,243,235)` 后,浅色下 plate 与 group 基本齐平、略暗一点);另有流程画布专用五档(2026-09-12 用户定色,**全部亮暗同值的固定值**——选了哪档地面就是哪档):地面 mist 浅灰 / paper 纯白 / mid 中灰 / ink 深黑,以及深色地面上悬浮件底色 chrome-dark(比地面浅一档,配 .bk-dock--dark / .bk-menu--dark)
- 线条与焦点 ×8:line-medium/regular/light/public/brand、line-focus(=text-primary 别名)、state-focus(=state-hover 别名);另有流程画布专用的 line-ground #B5B5B5(**亮暗同值的固定值**:深色地面上的连线要同时压在深地面与画板里的浅色页面截图上,反白反黑都会在其中一边消失,取两边都读得出的中灰)
- 遮罩 ×2:mask-heavy/regular

注意:**功能色只有通道形态,没有语义包装**(不存在 text-error 之类)——组件
直接 `rgb(var(--bk-color-error-normal))` 使用,这正是「必须包 rgb()」规则的
主要适用面。暗色为四族功能色的 `-light` 档单独定义了深色微染变体(浅底在
暗色下会出近白亮块)。

主题入口:暗色三个(`[data-theme="dark"]`、`.dark`、系统跟随
`prefers-color-scheme`),雅致 `data-appearance="elegant"` 覆写 18 个声明
(灰阶 10 + 背景 4 + 公共深色 4;2026-08-26 实数核对。原第 19 个特例
`--home-bg-dot` 是首页点阵涟漪的 WebGL 取色,2026-11-17 首页改「新的对话」时随涟漪一并删除),
**品牌紫与功能色不覆写**。

**去边框感(2026-09-25 用户拍板)**:卡片、按钮、搜索框、输入框、标签、菜单、
底部工具条、输入条这些件**常规与悬停态都不出外描边**,分层只靠「plate 页底 × 白卡」
的底色差和投影;描边宽度保留(透明),只在**键盘聚焦**与**语义状态**(错误红框、
实时产物品牌框、选中态)时换色出现。控件的底色走旋钮 `--bk-control-fill`
(缺省 background-middle 白;白底面 `.bk-card` / `.bk-dialog` / `.bk-menu` /
`.bk-composer` / 白色 `.pane` / `.dstep-card` 设成 background-plate 浅灰,
plate 底的对话栏再翻回白),避免白叠白看不见。新做白底容器要一并设这个旋钮。

使用规则(全文唯一需要背的三条):

1. 只用语义层(`text-*` / `background-*` / `line-*` / `icon-*` / `state-*`),
   不用色阶 `gray-*` / `white` / `black`——哪怕值恰好相等。
2. 色阶与状态色是**裸 RGB 通道**(如 `13, 13, 13`),用作颜色必须包
   `rgb(var(--x))` / `rgba(var(--x), a)`,漏包 = 无效样式静默失效。
3. 禁止硬编码色值。Figma 标注的灰阶映射到最近语义令牌。

## 3. 排版 🔲(档位已拍板)

**全局基准:`body { font-size: 13px; line-height: 1.5 }`**(2026-08-25 拍板,
从 13.5px 归整——13.5 这个半像素基准是全站约 275 处半像素字号的扩散源头)。

七档字号,**字号与行高成对取用**,不许只取字号:

| 档 | 令牌(成对) | 值 | 用途 |
|---|---|---|---|
| micro | `--bk-type-micro-size` / `-line` | 10px / 14px | 极小徽标、代码行号 |
| caption | `--bk-type-caption-size` / `-line` | 11px / 16px | 辅助说明、时间戳、tooltip |
| compact | `--bk-type-compact-size` / `-line` | 12px / 20px | 密集正文、标签、次级按钮(行高 20 为 2026-08-25 拍板) |
| body | `--bk-type-body-size` / `-line` | 13px / 20px | 默认正文(= 全局基准) |
| title | `--bk-type-title-size` / `-line` | 14px / 22px | 标题、强调正文 |
| heading | `--bk-type-heading-size` / `-line` | 16px / 24px | 弹窗标题、区块标题 |
| display | `--bk-type-display-size` / `-line` | 20px / 28px | 页面大标题 |

> 令牌只有带 `-size` / `-line` 后缀的成对形态;写 `var(--bk-type-body)` 这种
> 无后缀名会静默失效。

- 半像素字号(10.5 / 11.5 / 12.5 / 13.5)一律就近归整,**永久禁止新增**
  (✅ 2026-08-25 已清零 279 处并上守卫硬门;归档口径:10.5/11.5→11、
  12.5/12.8/13.5→13、9.5→10、8.5→8,向密度峰值档收拢)。
- 首页 hero 的超大字(≥28px / clamp)不进阶梯,单独写并注明「hero 破格」。
- 字重四档:400 / 500 / 600 / 700。可变字重中间值(650/680/720…)归入最近档。
- 字体栈:正文 `var(--sans)`、等宽 `var(--mono)`。禁止手写字体栈;
  `--font-mono` 是从未定义过的幽灵名,见到即改 `--mono`。
- 组件内控件文字(按钮/输入框)行高由控件高度决定,只取档位的字号与字重。
- ⚠ 口径差待拍板:全局 `line-height: 1.5`(13px 下 = 19.5px)与 body 档的 20px
  差 0.5px。本轮未动全局行高;排版令牌迁移批次统一时二选一。

## 4. 间距 🔲(2026-08-25 拍板:8 档)

**Blink 是 2px 栅格**(实测 6/10/14px 合计约 700 处,是真实档不是噪音)。

```
--bk-space-2: 2px    --bk-space-4: 4px    --bk-space-6: 6px    --bk-space-8: 8px
--bk-space-10: 10px  --bk-space-12: 12px  --bk-space-16: 16px  --bk-space-24: 24px
```

- 命名带数值,取用零歧义(不设 sm/md 语义名——间距的语义由用在哪表达)。
- 1 / 3 / 5 / 7 / 9 / 18px 等奇数与非档值,迁移时就近归档,新代码禁用。
  **派生值豁免**(2026-08-26 拍板归档时明确):几何推导出来的值不进归档——
  分段控制器的嵌套配方(外圈圆角 − 内距 = 内圈圆角,3/7 由此而来)、
  输入框补偿 0.6px 描边凑高度的内距(3/5/7/11)、搜索容器给图标留位的 28、
  标签条/引用标签的 1px 光学对齐。它们改法是改配方,不是改成档位数。
  控件行高同理(§3:由控件高度决定,不取行高档)。
- **>32px 的页面级留白不发令牌**:必须是 8 的倍数(40/48/56/64),
  且只出现在页面级容器上。

## 5. 圆角 ✅(9 档 + pill + 用途别名;2026-11-24 本人定 B 方案)

```
数值档: --bk-radius-4 / 6 / 8 / 10 / 12 / 14 / 16 / 20 / 24 / pill(999px)
控件:   --bk-radius-control-xs 8(24 高) · -sm 10(28 高) · -md 12(32 高) · -lg 14(40 高)
容器:   --bk-radius-surface-sm 12(轻提示、缩略图瓦片) · -md 16(底部工具条)
        · -lg 20(卡片、菜单、提醒卡、弹窗) · -xl 24(指令输入条)
```

**四条规则**(对照页 `策划稿汇总/圆角体系-现状与B方案对照-20261124.html`):

1. **控件圆角 = 高度 ÷ 3,向上取偶数**:24→8、28→10、32→12、40→14。
   输入框、菜单项、选项行、验证码格、引用标签、悬浮提示按自身高度取 `control-*`；**所有按钮组件（`.bk-button` / `.bk-icon-btn` / `.bk-split-button`）与分段控制器（`BkSegmentedControl`）自 2026-12-11 起统一收敛为圆角胶囊 `--bk-radius-pill`**（正方形图标按钮为正圆）。
2. **容器按面积取 `surface-*`**,不看高度。
3. **嵌套同心:内圆角 = 外圆角 − 内距**,写成 `calc(var(--bk-radius-…) - 内距)`,
   不另取档(菜单 20 − 内距 8 = 菜单项 12;卡片 20 − 内距 12 = 封面 8;
   分段 12 − 内距 3 = 滑块 9;工具条 16 = 内距 4 + 按钮 12)。派生值豁免档位表。

4. **所有圆角都画成平滑圆角**(2026-11-24 本人定,照 `策划稿汇总/笔记demo-平滑圆角-方案对比-20261124.html`,
   对齐 Figma「平滑 60%」/ iOS):上面的数都是**设计值**;实际画时半径 ×1.6、`corner-shape: superellipse(K)` 收角,
   45° 处与设计值的圆弧同一点。控件放不下 1.6 倍时封顶到半高、K 自动减小(每档已算好:
   xs 画 12 / K 1.67 · sm 14 / 1.56 · md 16 / 1.48 · lg 20 / 1.6;容器 ×1.6 / K 1.78)。
   只在支持 corner-shape 的内核开启(`@supports`),Safari / Firefox 退回设计值的普通圆角。
   胶囊、正圆、0、小于 4px 的不处理。

```
写法: border-radius: var(--bk-round-control-md);  corner-shape: var(--bk-corner-control-md);
      border-radius: var(--bk-round-surface-lg);  corner-shape: var(--bk-corner);
派生: border-radius: calc((var(--bk-radius-surface-lg) - 12px) * var(--bk-smooth));  corner-shape: var(--bk-corner);
继承: border-radius: inherit;  corner-shape: inherit;
```

- **组件只引用用途别名**(画用 `--bk-round-*`,算派生用设计值 `--bk-radius-control-*` / `--bk-radius-surface-*`),
  不直接写数值档;想整体更圆 / 更方只改 `bk-scale-tokens.css` 的别名指向,所有实例跟着变。
- 固定尺寸、放不下 1.6 倍的件可在组件里按 demo 公式给局部倍数与曲线(如工具条 40 高:画 20 / K 1.38,
  变量名须含 `--bk-smooth` / `--bk-corner`)。推送前检查会拦:直接写的 px、999px、旧令牌、
  直接用设计值不平滑、用了平滑半径却没配 corner-shape。
- 全圆给:所有按钮组件(`.bk-button` / `.bk-icon-btn` / `.bk-split-button`)、分段控制器(`BkSegmentedControl`)、头像与圆点(`50%`)、状态标签、开关。
  `999px` 裸值禁止新增。
- 命名带数值(遗留层的教训:`--radius-sm` 实际是 8px 而非直觉的 4px,曾造成 25 处按 6px 写兜底、
  实际渲染 8px 的真实事故)。
- 遗留映射:`--radius-sm`→radius-8 · `--radius`→radius-12 · `--radius-lg`→radius-16
  · `--radius-pill`→radius-pill · `--radius-md`(曾悬空未定义)→radius-8。业务样式里的遗留与裸值按上面三条
  规则逐批换成用途别名(推送前检查只拦新增)。
- 历史:2026-08-26 曾定「控件 ≈ 高度÷4」(xs 6 / md 8 / lg 10);2026-11-24 改为 B 方案(高度÷3,更柔和,配毛玻璃)。
- 手机端圆角目前各自写死,与此表不同源,暂不纳入。

## 6. 阴影 ✅

现有四档收编,取用即可:`--bk-shadow-xs / -sm / -md / -lg`
(现居 `tokens.css:47-50`,后续迁入尺度真源,名字不变)。

## 7. 动效 🔲(2 档时长 + 2 条曲线)

```
--bk-motion-fast: 120ms   状态反馈:底色、描边、透明度、颜色(实测 84% 已在此档)
--bk-motion-slow: 220ms   位移与浮层:菜单/弹窗进出、滑块、折叠展开
```

- 缓动只留两条:`ease`(默认)与 `cubic-bezier(0.23, 1, 0.32, 1)`(入场减速,
  用于浮层出现、滑块归位)。其余曲线不再新增。
- `transition` 必须点名属性,禁 `transition: all`。
- 140 / 150 / 160ms 存量归 fast;180–280ms 存量归 slow。
- `prefers-reduced-motion` 处理沿用现状(styles 目录 CSS 内 26 处;组件模块
  CSS 与 TS 内另有),新增动效必须配对处理。

## 8. 层级 🔲(语义带,不发令牌)

| 带 | 值域 | 住户 |
|---|---|---|
| 元素内部 | 0–9 | 卡片内叠层、伪元素 |
| 局部浮起 | 10–50 | sticky 头、局部覆盖层 |
| 壳层 | 60–100 | 顶栏、侧栏 |
| 菜单浮层 | 200–300 | `.bk-menu`、下拉、popover |
| 遮罩弹窗 | 900–1100 | `.bk-dialog-backdrop`(900)、全屏遮罩类弹窗、`.bk-toast`(1000) |
| 顶层 | 2000–3000 | tooltip 气泡、拖拽幽灵 |

✅ 2026-08-26 归位完成:`.bk-dialog-backdrop` 100→900(自造遮罩并入或删除,
详见 COMPONENTS.md §4 清账),`.bk-menu--context` 120→200。带内例外登记:
弹窗内 portal 到 body 的浮层(手动编辑面板菜单/取色器)取 1000 压过宿主弹窗;
隐私横幅取 1100(带顶,故意浮在一切弹窗上)。**新代码禁止在 200–899 带里
新增遮罩。**

**弹窗内浮层约定**(2026-08-27 批8 定):浮层的层级看**宿主**——宿主是普通页面时
留在菜单带(200–300);宿主是遮罩弹窗(900)时,浮层必须 portal 到 body 并取 1000,
否则会被宿主的堆叠上下文裁掉。定位实现目前三家各写(手动编辑面板私有 hook /
模型下拉 / 快切命令面板),**抽公共 hook 列为独立项**:三家的锚点行为不同
(跟随画布滚动 / 贴宿主输入框 / 全屏居中),强抽只会把差异塞进参数里。

## 9. 暗色与主题

- 颜色、阴影随主题翻转(令牌层已处理,组件零成本)。
- 尺寸类令牌(字号/间距/圆角/动效)**不随主题变**。
- 组件内不写 `[data-theme]` 特判(除非语义必需)。

## 附:迁移纪律

- 令牌落地 ≠ 一次性全仓替换。每批迁移限定文件范围,改完在「客户端测试」
  目检 + 暗色过目,再进下一批。
- 「动不得清单」:CSS 内带「拍板」注释的值(4 处)与 20 个样式单测钉住的值,
  不进任何批量收敛;要改需新拍板。
