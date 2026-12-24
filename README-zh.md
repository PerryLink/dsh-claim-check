# dsh-claim-verify

**基于确定性字节级规则核对学术论断与原文证据的一致性——逐项校验原文引述、数值、带标签统计量、否定极性与因果强度。**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[English](README.md)

![dsh-claim-verify 在 DeepSeek Harness Web UI 中的真实工具结果卡片](docs/assets/dsh-claim-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**308**（2026-12-21 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-21:2026-12-21/dsh-claim-verify)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 简介

`dsh-claim-verify` 在不依赖大模型概率猜测的前提下，以确定性、可复算的方式检查论文论断是否真正得到所引原文的支撑。

当论断仅为意译而缺乏精确原文片段或数值对应时，工具会如实判定为 `insufficient` 而非“已支持”；当数值、带标签参数、否定极性或因果措辞与原文冲突时，则直接返回 `disproven` 或 `contradicted` 并给出精确位置。

## 快速上手

在 DeepSeek Harness 配置中安装该插件：

```bash
dsh plugin --profile <name> add dsh-claim-verify
```

使用 `claim_check` 核对论断与原文片段，使用 `claim_bind` 绑定 `dsh-doc-anchor` 或 `dsh-cite-verify` 生成的 REP 证据，并使用 `claim_report` 导出 Markdown 与 SARIF 2.1.0 报告。

## 核心能力

- **原文片段逐字校验**：在空白与 Unicode 归一化后，验证论断中所有引号片段是否在原文中逐字出现。
- **数值字面量校验**：核查论断中的每个数值是否存在于原文（支持 `2.50` 与 `2.5` 等格式等价）。
- **带标签数值矛盾识别**：当论断写作 `d = 0.80` 而原文为 `d = 0.45` 时，直接判定为 `disproven` 并并列展示两处数值。
- **否定极性校验**：识别从否定句（如 `"not significant"`）中截取片段改写为肯定结论的情况，判定为 `contradicted`。
- **措辞与因果强度校验**：识别将谨慎/相关性表述（如 `"may be associated"`、`"preliminary"`）夸大为因果证明（`"proves"`、`"demonstrates"`）的情况，判定为 `contradicted`。

## 工作原理

![dsh-claim-verify 确定性核验流程图](docs/assets/dsh-claim-verify-flow-v5-light.svg)

1. `claim_check` 对输入论断与原文并行执行五类确定性检查（原文片段、数值、带标签数值、否定极性与因果强度）。
2. 当宿主挂载 `dsh-research-core` 时，`claim_bind` 将核验结论绑定至 `dsh-doc-anchor` 或 `dsh-cite-verify` 产出的 REP v1 证据 ID。
3. `claim_report` 汇总所有论断核验结果，生成人类可读的 Markdown 表格与机器可读的 SARIF 2.1.0 报告。

## 命令、工具与界面

| 工具名 | 用途 |
| --- | --- |
| `claim_check` | 确定性检查原文片段、数值、带标签统计量、否定极性与因果措辞强度 |
| `claim_bind` | 将论断核验结果绑定至 `doc_anchor` 或 `cite_verify` 产出的 REP v1 证据项 |
| `claim_report` | 导出结构化 Markdown 与 SARIF 2.1.0 论断核验报告 |

## 配置

全部工具参数 Schema、归一化阈值与 REP 集成选项请参阅 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯离线、确定性执行**：完全在本地运行，不发起网络请求，不调用任何外部模型。
- **严格证据门槛**：未包含精确原文片段或数值的意译会刻意标记为 `insufficient`，绝不放宽为 `supported`。
- **核验边界**：仅检验“论断与所提供原文是否一致”，不对原始文献本身的科学真伪作判断。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1` · Node.js `^22.19.0 || >=24.9.0` · 系统：Windows / macOS / Linux · 许可证：Apache-2.0
<!-- automd:compat -->

## 扩展与进阶

- **构建完整证据链**：结合 `dsh-doc-anchor` 提取本地论文锚点、`dsh-cite-verify` 核验引文元数据，再通过 `claim_bind` + `claim_report` 生成可用于投稿前门禁检查的 SARIF 报告。

## FAQ

**为什么一段看似合理的概括被标成了 `insufficient`？**
`claim_check` 采用严格的字节级确定性校验。缺乏原文逐字片段或精确数值对应的意译无法由机器自动证明，因此标记为 `insufficient` 交由人工复核。

**不安装 `dsh-research-core` 可以单独运行吗？**
可以。`claim_check` 支持独立运行；挂载 `dsh-research-core` 后可解锁 REP v1 证据绑定与封存能力。

## 生态与互操作

`dsh-claim-verify` 已内置于 `dsh-research-pack` 合集包，与 `dsh-doc-anchor`、`dsh-cite-verify` 及 `dsh-research-core` 原生协作。完整 99 个插件目录请参阅 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm test
pnpm build
```

基于 [Apache-2.0 许可证](LICENSE) 开源。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
