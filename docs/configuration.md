# Configuration / 配置说明

`dsh-claim-verify` 通过 `cordis.patch.yml` 注册三个确定性断言核对工具，无需额外 profile 配置项。

## 1. 工具列表

| 工具 | 说明 |
|---|---|
| `claim_check` | 逐字节核对逐字引文片段、数字字面量、带标签数值（如 `d = 0.80` vs `d = 0.45`）、否定极性与限定强度 |
| `claim_bind` | 绑定并核对已由 `doc_anchor` 或 `cite_verify` 存入 REP 证据库中的原文快照 |
| `claim_report` | 导出 Markdown 结论报告与 SARIF 2.1.0 结构化诊断结果 |

## 2. 结论语义

- `verified` / `supported`：逐字片段与数值、极性全部通过；
- `insufficient`：缺少逐字支撑（如纯转述）；
- `disproven` / `contradicted`：带标签数值冲突、否定极性反转或把推测性表述夸大为因果结论。
