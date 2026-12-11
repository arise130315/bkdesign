# BKDesign — Blink Design System & Liquid Glass UI

> **折射页面的液态玻璃 · Blink 开源设计系统与 WebGL2 React 组件库**  
> Live Docs & Interactive Showcase: **[https://arise130315.github.io/bkdesign/](https://arise130315.github.io/bkdesign/)**

BKDesign 是源自 Blink 的开源设计系统与 React 19 组件库，将 **22 类 WebGL2 液态玻璃物理交互动词**、**12 类工作区高频生产级通用件** 与 **81 色 `--bk-color-*` 语义颜色令牌** 融为一体。

- **单一共享 WebGL2 光学引擎**：iOS 26 月牙双高光、1.24× 光标跟随流光、6px 实时背景采样与元球距离场水滴分裂（`COHESION`）；静止时帧循环完全休眠（**0 RAF**）。
- **零黑盒依赖，源码完全归你**：通过 `shadcn` 兼容注册表一键复制完整组件闭包，或直接拷贝 `src/bkdesign/`。
- **无损纯 CSS 降级**：在无 WebGL2、`prefers-reduced-motion` 或开启 `html[data-bk-glass="off"]` 时自动回退为 1:1 同尺寸语义令牌界面，零布局抖动。
- **与 Blink 主仓实时同步**：由 Blink 主仓 `scripts/sync-bkdesign.ts` 与 `pre-push` 钩子驱动，组件与样式更新自动计算差异、追加双语更新日志并推送部署。

---

## 快速安装 / Quick Start

使用 `shadcn` CLI 一键拉取整套组件库（或把 `bkdesign.json` 替换为任意单组件名，如 `button.json`、`slider.json`、`split-action.json`）：

```bash
pnpm dlx shadcn@4.24.1 add https://arise130315.github.io/bkdesign/r/bkdesign.json
```

在应用入口挂载样式令牌与全局桥接器：

```tsx
import '@/bkdesign/styles/index.css'
import {
  BkGlassBridge,
  BkGlassButton,
  BkGlassToaster,
  BkSegmentedControl,
  BkTooltipLayer,
} from '@/bkdesign'

export function App() {
  return (
    <>
      <BkGlassBridge />
      <BkGlassToaster />
      <BkTooltipLayer />
      <BkGlassButton material="tinted" tone="brand">
        保存更改
      </BkGlassButton>
    </>
  )
}
```

## AI 编程智能体支持 / For AI Agents

```bash
npx skills add arise130315/bkdesign
```

- 索引摘要：[`https://arise130315.github.io/bkdesign/llms.txt`](https://arise130315.github.io/bkdesign/llms.txt)
- 全量单文件规范：[`https://arise130315.github.io/bkdesign/llms-full.txt`](https://arise130315.github.io/bkdesign/llms-full.txt)
- 任意页面直出 Markdown：在文档路径后加 `.md`（如 `/docs/button.md`、`/en/docs/button.md`、`/changelog.md`）

## 本地开发 / Local Development

```bash
pnpm install
pnpm dev        # 生成注册表 + Markdown 并启动本地热更新预览
pnpm typecheck  # 全量 TypeScript 严格类型校验
pnpm build      # 构建生产静态包 + 多路由静态 HTML
```

## 开源许可 / License

MIT © BlinkWork
