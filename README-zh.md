<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-tool-card-2026-12-13.png" width="100%" alt="dsh-claim-check 真实工具结果卡片：DeepSeek Harness Web UI 中 claim_check 工具调用展开后的输入参数与真实输出">

<sub>真实工具结果卡片：`claim_check` 判定 `disproven` —— 引用句在源文第 24–77 字符处逐字命中，但 4 个数字中 `0.80` 不在源文，且标注值 `d = 0.80` 与源文的 `d = 0.45` 矛盾；同一轮还真实调用了 `claim_bind`（verified）与 `claim_report`（Markdown + SARIF）。</sub>

# dsh-claim-check

当前版本 `0.1.18`。

**来源原文是否真的支持这条断言？**

*逐字节、确定性、可复算：逐字片段、数字、带标签的数值、否定与限定。转述按 `insufficient` 处理，绝不报“支持”。*

[English](README.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## 它做什么

- **逐字片段检查** —— 断言中的每一段引用都必须出现在原文中（空白与 Unicode 已规范化）。
- **数字检查** —— 断言中的每个数字字面量都必须出现在原文中，并容忍格式差异（`2.50` = `2.5`）。
- **带标签的数值检查** —— 当断言写 `d = 0.80`、原文写 `d = 0.45` 时，断言被判为 `disproven`，并同时显示两个值。正是这一步把“少了一个数字”变成真正的矛盾。
- **极性检查** —— 拿否定句（“**not** significant”）的片段拼出的肯定断言，会被判为 `contradicted`。
- **强度检查** —— 把带限定或仅表相关性的句子（“may be associated”“preliminary”）说成因果结论（“proves”“demonstrates”），会被判为 `contradicted`。
- **REP 集成** —— 原文快照 + 断言 + 判定 + 各项检查会组成一条合法记录；`claim_bind` 可对照 `doc_anchor` / `cite_verify` 已经存储的证据做检查。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-light.svg" width="100%" alt="dsh-claim-check 结构图：断言与来源原文经逐字片段定位、数字比对、带标签数值比对与否定/限定检查，产出 checks[] 与由检查推导的 verdict，并封存为一条 REP v1 证据、声明与判定记录">
</picture>

*结构：抽取 → 比对 → 记录；`checks[]` 与 `verdict` 是两条输出，没有逐字片段的转述记为 `insufficient` 而不是“支持”。图内只有工具名与检查名，五语共用同一张结构图。*

## 它不做什么

- **不做语义判断。** 没有逐字片段的转述判为 `insufficient`，而不是“支持”。这是有意设定的边界，不是缺陷。
- **不重做数据分析。** 它不检查底层统计量是否正确 —— 那属于 `dsh-statcheck`。
- **不读 PDF。** 请先抽取文本（`dsh-doc-anchor`）。
- **不指控学术不端。** 判定只针对文本，绝不针对作者。
- **不调用模型。** 每一项发现都能由两个字符串重新算出。

## 判定语义

| 判定 | 含义 |
|---|---|
| `verified` | 找到了逐字片段，**且**数字一致（并且没有极性/强度矛盾） |
| `disproven` | 引用片段不存在，或某个带标签的数值与原文矛盾 |
| `contradicted` | 被引句子的否定或限定被翻转了 |
| `insufficient` | 没有逐字片段（属于转述），或缺少数字，或原文没有相关内容 |
| `unverified` | REP v1 为没有任何可核查内容的断言保留；v0.1 把这类转述报告为 `insufficient` |

`insufficient` 从不表示“假”，也从不表示“干净”。

## 工具

### `claim_check`

`{ claim, text? | path?, quote?, persist? }` → `{ ok, verdict, checks[], quotes[], labels[], evidenceId?, claimId?, recordPath? }`。

### `claim_bind`

`{ claim, evidenceId, quote?, persist? }` —— 从 REP 存储中读取证据的文本快照，并把断言与判定写入该存储。

### `claim_report`

`{ claim, verdict, checks }` → `{ ok, markdown, sarif }`。失败/警告级检查会转成 SARIF 结果。

### 错误码

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `EVIDENCE_UNKNOWN` · `STORE_ERROR`

## 兼容性与安装

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1`（最近核验 2026-12-12）；`engines.dsh`：`>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`；DSH peer 包范围见 `package.json`。 |
| Node | `^22.19.0 \|\| >=24.9.0`（实测 `24.22.1`），仅 ESM |
| Peer 依赖 | `@perrylink/dsh-research-core ^0.1.0`、`@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`、`@deepseek-ai/dsh-tools`、`@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| 运行时依赖 | **零** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core @perrylink/dsh-claim-check
dsh --profile <name> --dump-config | grep @perrylink/dsh-claim-check
```

## 配置

| 键 | 默认值 | 含义 |
|---|---|---|
| `enabled` | `true` | `false` 时不挂载任何内容 |
| `root` | `.claim-check` | 存储与记录的根目录 |
| `workspaceRoot` | `process.cwd()` | 来源路径必须解析到该目录内 |
| `maxChars` | `2000000` | 原文字符数上限（超限即失败，绝不截断） |
| `persist` | `true` | 存储证据、断言与记录 |

## 评测

README 的 hero 已换成**真实工具结果截图** `docs/assets/dsh-claim-check-tool-card-2026-12-13.png`：工具的真实输出经 `make-session.mjs` 构造成宿主编校验通过的 v4 会话 fixture，再由隔离 `DSH_HOME` 中的 DSH v0.3.0-rc.1 Web UI 渲染并用 Playwright 截图（2026-12-13；本仓无 `samples/quickstart`，输入是按工具 schema/README 构造的最小合法输入，spec 中标注 `input_constructed: true`；采集管线见 [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)）。程序生成的旧 hero、流程图与演示图保留在 `docs/assets/` 供外链使用。

![dsh-claim-check 基准评测：50 条冻结断言回归基线上的真实 stdout —— 判定准确率 1，过度断言率 0，支持类误报率 0](https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-demo.gif)

*示意渲染（Illustrative mockup）：由真实命令输出渲染的示意帧，不是真实截图。*

*动图是 `node bench/run-claims.mjs` 在 `dsh-research-bench` claims v0.1.0 冻结用例集上的真实 stdout（同仓 bench 目录经 `BENCH_DIR` 指定；不联网、无模型调用；2026-11-21 复跑）。这些是回归基线数字，不是无偏估计 —— 下文 held-out 一节报告 0.96。*

### 回归基线 —— `dsh-research-bench` claims v0.1.0（50 个用例）

```sh
pnpm run bench:claims
```

| 指标 | 值 |
|---|---:|
| 判定准确率 | **1.00** |
| verified 精确率 / 召回率 | **1.00 / 1.00** |
| insufficient 精确率 / 召回率 | **1.00 / 1.00** |
| contradicted 精确率 / 召回率 | **1.00 / 1.00** |
| disproven 精确率 / 召回率 | **1.00 / 1.00** |
| 过度声称率（把不受支持的断言判为 verified） | **0.00** |
| 对受支持断言的误报率 | **0.00** |

逐用例原始预测：[`bench/results-claims.json`](bench/results-claims.json)。

**有效性说明（引用这些数字前请先读）。** 这 50 个用例与检测规则是按照同一份评分标准一起写出的，而且在开发过程中有一个原本受支持的用例失败后，极性规则被收窄了。因此这些数字是**回归基线，而不是对真实稿件准确率的无偏估计**。下面的留出集是下一步；它是由同一作者编写的时间留出集，而不是完全盲测。

### 留出集（held-out）—— `dsh-research-bench` claims-heldout v0.1.0（50 个用例，2026-11-08 冻结）

```sh
pnpm run bench:claims-holdout
```

这 50 个用例位于同级 `dsh-research-bench` 工作树的 `data/claims-heldout/`（7 段合成原文，每段 4 句），并在第一次评测运行之前冻结。`SUMMARY.json` 记录 `heldOut: true`、`frozenAt: "2026-11-08"` 与 `sha256:016eaa67ba12ec1b3022e68dbc627b414c43733551fdd457b70dd1907e81d470`。运行器每次都会重新计算 `cases.jsonl` 的哈希；若与冻结哈希不一致就拒绝评分。冻结之后没有改过任何标签。

| 指标 | 回归基线 | 留出集 |
|---|---:|---:|
| 判定准确率 | 1.00 | **0.96**（48/50） |
| verified 精确率 / 召回率 | 1.00 / 1.00 | **0.88 / 1.00** |
| insufficient 精确率 / 召回率 | 1.00 / 1.00 | **1.00 / 1.00** |
| contradicted 精确率 / 召回率 | 1.00 / 1.00 | **1.00 / 0.83** |
| disproven 精确率 / 召回率 | 1.00 / 1.00 | **1.00 / 1.00** |
| 过度声称率（把不受支持的断言判为 verified） | 0.00 | **0.06**（2/35） |
| 对受支持断言的误报率 | 0.00 | **0.00** |

逐类准确率：supported 15/15、paraphrase 10/10、number-wrong 8/8、negated 6/7、quote-mined 4/5、insufficient 5/5。

逐用例原始预测：[`bench/results-claims-holdout.json`](bench/results-claims-holdout.json)；markdown：[`bench/results-claims-holdout.md`](bench/results-claims-holdout.md)。

**两处错误都是过度声称，而且都是线索词表覆盖不足。** 本留出集上的引用定位、数字匹配与带标签数值矛盾全部正确；错误来自词法线索表不认识的语义线索：

1. `claim-0034`（negated；期望 `contradicted`，实际 `verified`）。原文说 "The coating failed to improve rate capability..."，断言只引用了 "improve rate capability at 4.2 V"。"Failed to" 是语义否定，但 v0.1 的否定线索是 `not` / `no` / `never` / ...，不包含它，因此极性检查没有触发。候选修复：把 `fail(?:ed|s)? to`、`unable to`、`declined to` 加入线索表，并补回归测试。
2. `claim-0045`（quote-mined；期望 `contradicted`，实际 `verified`）。原文说 "Cooling seems tied to canopy density..."，断言把这种关联说成 "proves" 的因果结论。"Seems tied to" 是带限定/关联性的说法，但 v0.1 的限定线索不包含它，因此强度检查没有触发。候选修复：把 `seem(?:s|ed)?`、`appear(?:s|ed)?`、`tied to`、`linked to`、`tentative`、`exploratory` 加入限定线索，并补测试。

这正是回归基线无法暴露的问题：基线用例和线索词表是同一作者一起写的。

**独立性说明（如实）。** 留出集**不是完全盲测**。它由与回归基线同一位评分标准作者按照 `rubric/CLAIMS.md` 编写，并沿用同样的构造约定（显式双引号片段、每条断言一个引用片段、合成英文段落）。独立的是内容：7 个新主题、新句子、新数字，且没有复用 `data/claims` 的任何 source 段落或 claim；标签在第一次评测运行前就已固定并写入哈希，冻结后未再改动。它是时间上的留出集、是对线索词表覆盖度的检验，而不是对真实稿件准确率的无偏估计：该集合是合成的，且每类样本很小（5–15 条）。数据集目前留在同级 bench 工作树中；本仓库提交运行器和冻结后的结果，不提交这些用例。

### 测试

**26 个测试**，分布在三个文件：evaluator（含所有格的引号抽取、首个 token 重复时的精确引用偏移、句子定位、verified / 转述 / 引文缺失 / 带标签数值矛盾 / 否定翻转 / 带限定词的过度声称 / 零结果准确性 / 区间引用 / 数字缺失 / 内容缺失）、runtime/tools（REP 记录合法性、重复核查不产生证据冲突、persist=false、路径逃逸、绑定已存证据及其文本快照而非第一个快照；schema、渲染器、失败分支、包契约）、mount（enabled/disabled 挂载契约）。

## 已知限制（v0.1）

- 不解析间接引用、引文标记与表格查找。
- 限定词检测是词法式的（使用固定的线索词表），因此刻意避开这些动词的因果断言可能通过检查。
- 被引用的*区间*或样本量不携带方向信息，因此只对带方向性的片段做极性检查。
- 非英文断言在结构上可用，但线索词表只有英文。
- 留出集运行发现了两处具体的线索缺口：`failed to`（语义否定）与 `seems tied to`（限定/关联）；均记录在上面的留出集小节中。

## 许可

Apache-2.0。运行时不含第三方代码。

## 家族与致谢

<details>
<summary>展开全部插件</summary>

| 插件 | 状态 |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 已退役 — 见仓库 README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 已冻结 — 见仓库 README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 已退役 — 见仓库 README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 已退役 — 见仓库 README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
