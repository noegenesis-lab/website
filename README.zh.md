# 认知创生实验室官方网站

[English](README.md) | 中文

**认知创生实验室（NoeGenesis Lab）**官方网站（[`github.com/noegenesis-lab`](https://github.com/noegenesis-lab)），隶属 [Noctisynth](https://github.com/noctisynth)。

> 「记忆、逻辑和算力是构成认知的基本零件。如果我们能学会操纵它们，我们就能解密并掌控智能。」

## 内容概览

本站为基于 Astro 构建的中英双语（`en` / `zh`）静态网站，涵盖：

- **01 / 记忆** — 两个各自独立、尚未发表的研究项目：`Exponential Neural Memory ODE`（`enmODE`）与 `Self-Evolving Memory ODE`（`SeMODE`）。论文发布前仅展示各自解决的问题与研究方向。
- **02 / 逻辑** — 开源项目 [`noegenesis-lab/harness`](https://github.com/noegenesis-lab/harness)，面向智能体的注意力反转、脚本门控裁决与跨宿主多轮委派框架。
- **03 / 算力** — 向上游项目 [`RustingStudio/RustingStrata`](https://github.com/RustingStudio/RustingStrata) 贡献的 Apple Silicon Metal 后端（[PR #537](https://github.com/RustingStudio/RustingStrata/pull/537)）及统一内存混合专家执行能力。
- **公理与演进** — 三条方法公理与三阶段演进路线图。

视觉风格采用哑光曜石黑单色（`#08080a` / `#eceae4`）、`0px` 直角网格与单一淡示波青强调色（`#7cc6d4`），搭配全视口三维径向势垒背景画布与首屏可交互相空间图。

## 本地开发

需要 **Node.js `>= 22.23.4`**（已通过 [`mise.toml`](mise.toml) 配置）与 **pnpm**。

```bash
pnpm install
pnpm dev
```

打开 `http://localhost:4321/`（英文）或 `http://localhost:4321/zh/`（中文）。

## 常用脚本

完整脚本定义见 [`package.json`](package.json)：

```bash
pnpm lint          # Biome lint 检查
pnpm format        # Biome 自动格式化
pnpm format:check  # 检查格式但不写入
pnpm typecheck     # 使用 tsrs 进行类型检查
pnpm check:astro   # Astro 模板诊断
pnpm test          # 纯数学模块单元测试（node --test）
pnpm check         # 依次运行 Biome、tsrs、astro check 与单元测试
pnpm build         # 构建静态产物至 dist/
pnpm preview       # 本地预览生产构建结果
```

## 许可与归属

本站内容与品牌标识归属认知创生实验室（NoeGenesis Lab）。上游开源项目与第三方评测基准均已在页面内标注来源与测试条件。
