# CRAFT.md — 开发态手艺规矩

> 设计声明③:与品牌无关、换套配色也成立的界面写法禁令。
> 每条标注检查状态:🛡 守卫可查(guard / 样式单测)· 📄 仅文档(靠评审)。
> 注意区分:仓库根的 `craft/` 目录是给**在线 Agent 生成产物**用的,与本文无关。

## 一、组件复用

| # | 规矩 | 为什么 | 状态 |
|---|---|---|---|
| C1 | 禁第三方 UI 组件库(antd / MUI / shadcn / Tailwind 等) | 双体系必然漂移;bk 是唯一组件真源 | 📄(依赖清单一查即知) |
| C2 | 不为同类交互造平行件;UI 一律组合 bk 通用件,**连组件内部子元素也是**(菜单项用 `bk-menu__item`,搜索用 `bk-search-box`) | `.icon-btn` 与 `.bk-icon-btn` 并存(50% 圆 vs 8px 方)就是不查清单的后果 | 📄 |
| C3 | 业务 CSS 不覆写 `.bk-*` 件的几何(宽高/圆角/内距/字号);要新档位去改组件本体并更新清单 | 覆写散在业务文件里,组件升级时全部漏改 | 🛡 可建检查 |
| C4 | 不给裸元素选择器定视觉样式(`button { background: … }` 这类) | `primitives.css` 的 `button.primary` 品牌紫与 `.bk-button--primary` 近黑同名反色,四个通用件被迫写覆盖注释 | 📄(存量待清理) |
| C5 | 自写裸 `<button>` 当整卡 / 拉伸点击区时,同时写 `.父 button.子:hover { background: none; }` 压掉全局悬停底色(多一层父类,特异性才压得过);能用 `.bk-card` / `.bk-button` / `BkIconBtn` 就用它们(自带悬停规则) | `primitives.css` 的 `button:hover:not(:disabled)` 给所有裸按钮铺灰底,和卡片自己的悬停反馈(浮起、标题变色)打架;单测和静态截图都看不出,只有真悬停才现形(2026-11-11 研发指挥中心工位表卡片,本人验收指出) | 📄(目检时要真悬停) |

## 二、令牌与主题

| # | 规矩 | 为什么 | 状态 |
|---|---|---|---|
| T1 | 颜色只走 `--bk-color-*` 语义层;禁硬编码色值;不用色阶 `gray-*`/`white`/`black`(哪怕值相等) | 语义层才随暗色翻转;色阶直连 = 暗色下错色 | 🛡 报告棘轮已接线(基线 268,2026-08-26 归并批 288→268;`rgb(var())` 合规用法不计入);清零后翻硬门 |
| T2 | 遗留令牌层(`--text/--bg/--accent/--border/--purple` 与 `--radius-*`)只读不新增 | 双轨并存必然漂移;`--radius-sm`=8px 不是直觉的 4px,已造成 25 处错误兜底 | 📄 |
| T3 | 裸 RGB 通道令牌(色阶与 success/error/warning/info)必须包 `rgb()`/`rgba()` | 漏包 = 无效 CSS **静默忽略**,界面不显示且无报错;2026-07-21 全仓清过 467 处 | 🛡 可建检查 |
| T4 | 组件内不写 `[data-theme]` 特判(除非语义必需) | 主题该由令牌层整层解决,特判散在组件里改主题时全漏 | 📄 |
| T5 | 聚焦态只用中性 `--bk-color-line-focus` / `--bk-color-state-focus`,不用品牌/功能色 | 功能色留给按钮本体、选中态、状态标签、校验反馈 | 🛡 已有样式单测(focus-color.test.ts) |
| T6 | `var()` 引用的令牌必须真实定义;兜底值必须与定义一致 | `--radius-md` 悬空 4 处、兜底 8px/10px 互相打架;`--font-mono` 幽灵名 14 处 | 🛡 可建检查(修完即绿) |
| T7 | 自定义属性(`--*`)里不写 `light-dark()`;主题分值用显式选择器:基础规则放浅色值,暗色写在 `[data-theme="dark"] …` 与 `@media (prefers-color-scheme: dark) { html:not([data-theme]) … }` 两处(同 `blink-color-tokens.css`) | Next 的 CSS 管线(lightningcss)把它改写成 `var(--lightningcss-light,A)var(--lightningcss-dark,B)`,只在祖先声明了 `color-scheme` 时成立;跟随系统的浅色里 `color-scheme` 为 `normal`,两段兜底同时生效、值作废(2026-09-25 试打包实测 BkLoading 白底档眼睛丢色) | 🛡 已有样式单测(BkLoading.test.tsx 断言 bk-loading.css 无 light-dark) |

## 三、CSS 属性语义

| # | 规矩 | 为什么 | 状态 |
|---|---|---|---|
| S1 | 描边用 `border`(或 outline),`box-shadow` 只用于投影与焦点环 | 属性语义:设计师读 CSS 时描边就该在描边属性上 | 📄(焦点环合法用法多,正则分不净) |
| S2 | `backdrop-filter` 不加 `-webkit-` 前缀 | Chromium 应用不需要,前缀只污染调试面板 | 🛡 可建检查(零假阳性) |
| S3 | 禁 `!important`(限 `styles/**/*.css`;往生成产物注样式的 `.ts` 不在此列) | 出现即说明层叠已打架,该修结构不该加权重 | 🛡 可建检查 |
| S4 | 内联 `style` 不做主题样式(颜色/背景/描边/投影);只放行运行时几何(transform、动态宽高) | 内联主题样式绕开令牌层,暗色必错 | 🛡 可建检查 |
| S5 | `transition` 点名属性,禁 `transition: all` | all 把 layout 属性也捎上,动效不可控 | 📄(现状 0 违规,守住) |
| S6 | 卡片 / 控件常规与悬停态不出外描边(`border` 留宽度、颜色透明),只在键盘聚焦与语义状态出现;白底容器设 `--bk-control-fill: var(--bk-color-background-plate)` | 2026-09-25 去边框感:分层靠底色差与投影;白叠白要靠浅灰填充才看得见 | 📄 |

## 四、命名

| # | 规矩 | 为什么 | 状态 |
|---|---|---|---|
| N1 | BEM 风格;类名合理简短(`bk-icon-btn` 而非 `bk-button-icon`) | 用户拍板的长期规矩 | 📄 |
| N2 | 默认形态免修饰类(ghost 是 BkIconBtn 默认,不输出 `--ghost`) | 少一个类少一分噪音 | 📄 |
| N3 | 尺寸修饰词全局同名同高:xs=24 / sm=28 / md=32(默认可省)/ lg=40 | 2026-08-25 拍板;`BkIconBtn --sm`=24 曾与 `.bk-button--sm`=28 同名不同高 | 📄(迁移后可建对账检查) |
| N4 | React 组件名 = 类名驼峰,一一对应(BkIconBtn ↔ `.bk-icon-btn`) | 一个件一个名字 | 📄 |

## 五、可达性

| # | 规矩 | 为什么 | 状态 |
|---|---|---|---|
| A1 | 纯图标按钮必带 aria-label + `.bk-tooltip` 悬浮提示(BkIconBtn 自动;手写图标钮也必须) | 无文案的钮,读屏与新用户都靠这两样 | 🛡 部分(BkIconBtn 类型层强制) |
| A2 | 可折叠浮层三件套:`aria-expanded`、Escape 关闭、折叠态不可聚焦 | 沿用 `.accordion-collapsible` / StepBar 模式 | 📄 |
| A3 | 新增动效必须配 `prefers-reduced-motion` 处理(现有 26 处样板) | 前庭障碍用户的硬需求 | 📄 |

## 六、图标与资源

| # | 规矩 | 为什么 | 状态 |
|---|---|---|---|
| I1 | 图标一律内联 SVG 进 `Icon.tsx`,描边/填充映射 `currentColor`,16/24 栅格 | currentColor 才随语义色与暗色走 | 📄 |
| I2 | 新图标从 Figma 导出路径;跳过 `visible:false` / 透明度 0 的图层 | 隐藏层不是遗漏,别当缺失去补 | 📄 |

## 附:守卫接线现状(2026-08-25 已通电)

- ✅ `pnpm guard` 已挂进 `regression-corpus.yml`,每次 blink-custom 推送必跑。
- ✅ 首批三条界面硬门已上线且全绿:S2(禁 webkit 前缀)、T6(bk 令牌必须
  有定义,定义可在任意 CSS 选择器或 TS 字符串里)、半像素字号/行高禁令
  (锁死 DESIGN.md §3 的归档成果)。
- 🔲 S3(禁 !important)未上门:存量 38 处,清完再上——上一个必红的门
  等于没有门。
- ✅ 硬编码色检查(T1)以报告棘轮方式接线:每次推送打印实数,基线 268
  (2026-08-25 修正口径 837→288:`rgb(var(--bk-color-*))` 是拍板的通道令牌
  用法不算硬编码;2026-08-26 归并批 288→268:死遮罩 rgba 色与橙光环随删);
  清零后翻硬门。
- 单件规格类规矩(尺寸档、变体配色、焦点环几何)不进 guard,
  钉进 `apps/web/tests/styles/` 一件一测(已有 20 个样板)。
