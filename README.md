# dsh-claim-verify

**Deterministic, byte-level claim verification against source text — checking verbatim spans, numbers, labelled values, polarity, and hedging.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

[简体中文](README-zh.md)

![dsh-claim-verify real tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-claim-verify-tool-card-2026-12-13.png)

<!-- automd:npm-downloads -->
> npm 累计下载量：**308**（2026-12-21 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-21:2026-12-21/dsh-claim-verify)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## Overview

`dsh-claim-verify` checks whether a cited source passage actually supports a written claim without relying on probabilistic LLM guessing. Every verdict is deterministic and recomputable from the source text alone.

When a claim paraphrases without matching exact literals or spans, it is marked `insufficient` rather than `supported`; when numbers, labelled statistics, negation polarity, or causal strength contradict the source, it returns `disproven` or `contradicted` with exact spans.

## Quick Start

Install into your DeepSeek Harness profile:

```bash
dsh plugin --profile <name> add dsh-claim-verify
```

Use `claim_check` to verify a claim against a source excerpt, `claim_bind` to link existing `dsh-doc-anchor` or `dsh-cite-verify` REP evidence, and `claim_report` to export Markdown and SARIF 2.1.0 diagnostics — for example, ask in chat: *"Use `claim_check` to verify whether the claim 'effect size was d = 0.80' matches the source quote 'the observed effect was d = 0.45'."*

> **Deterministic verdict note**: Paraphrased claims without matching verbatim spans or literals intentionally return `insufficient` rather than `supported` — this is conservative by design, not a parser error.

## Core Capabilities

- **Verbatim Span Check**: Verifies that every quoted span in the claim appears verbatim in the source after whitespace and Unicode normalization.
- **Numeric Literal Check**: Confirms that every number in the claim appears in the source with formatting tolerance (for example, `2.50` matches `2.5`).
- **Labelled-Value Contradiction Detection**: Detects mismatched labelled quantities (such as `d = 0.80` in the claim vs. `d = 0.45` in the source) and flags the claim as `disproven` with both values shown.
- **Negation Polarity Check**: Flags affirmative claims extracted from negated source sentences (for example, `"not significant"`) as `contradicted`.
- **Hedging & Causal Strength Check**: Flags associational or hedged findings (`"may be associated"`, `"preliminary"`) restated as causal proof (`"proves"`, `"demonstrates"`) as `contradicted`.

## How It Works

![dsh-claim-verify deterministic verification flow](docs/assets/dsh-claim-verify-flow-v5-light.svg)

1. `claim_check` runs five deterministic checks (verbatim spans, numbers, labelled values, polarity, and hedging strength) on the claim and source text.
2. `claim_bind` binds the check result to REP v1 evidence IDs produced by `dsh-doc-anchor` or `dsh-cite-verify` when `dsh-research-core` is mounted.
3. `claim_report` summarizes all checked claims into a readable Markdown table and a machine-readable SARIF 2.1.0 report.

## Commands, Tools & UI

| Tool | Purpose |
| --- | --- |
| `claim_check` | Deterministically checks verbatim spans, numbers, labelled values, negation polarity, and hedging strength |
| `claim_bind` | Binds claim verification results to existing `doc_anchor` or `cite_verify` REP v1 evidence items |
| `claim_report` | Exports structured Markdown and SARIF 2.1.0 claim-verification reports |

## Configuration

Tool parameter schemas, normalization thresholds, and REP integration options are documented in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Offline & deterministic**: Runs purely locally with zero network requests and zero LLM calls.
- **Strict evidence bar**: Semantic paraphrases without matching verbatim spans or literals are intentionally reported as `insufficient`, never upgraded to `supported`.
- **Scope**: Checks fidelity between a claim and its provided source passage; it does not verify whether the underlying source itself is scientifically valid.

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1` · Node.js `^22.19.0 || >=24.9.0` · OS: Windows / macOS / Linux · License: Apache-2.0
<!-- automd:compat -->

## Extensions & Advanced Usage

- **End-to-end evidence chain**: Run `dsh-doc-anchor` to extract anchored spans from local papers, `dsh-cite-verify` to verify bibliographic metadata, and `claim_bind` + `claim_report` to produce an auditable SARIF gate for manuscript review.

## FAQ

**Why did a reasonable summary return `insufficient`?**
`claim_check` is intentionally deterministic and byte-level. A paraphrase that omits verbatim spans or exact values cannot be proven mechanically, so it is flagged `insufficient` for human review.

**Can `claim_check` run without `dsh-research-core`?**
Yes. `claim_check` works standalone; mounting `dsh-research-core` enables REP v1 evidence binding and sealing.

## Ecosystem & Interoperability

`dsh-claim-verify` is included in `dsh-research-pack` and integrates natively with `dsh-doc-anchor`, `dsh-cite-verify`, and `dsh-research-core`. See all 99 plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm test
pnpm build
```

Licensed under the [Apache-2.0 License](LICENSE). Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->
