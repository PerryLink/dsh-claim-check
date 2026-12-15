<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-tool-card-2026-12-13.png" width="100%" alt="dsh-claim-check real tool-result card: the claim_check call expanded in the DeepSeek Harness Web UI, showing its input arguments and the tool's real output">

<sub>Real tool-result card: `claim_check` returns `disproven` — the quoted span is located verbatim at characters 24–77, but `0.80` is absent from the source's four numeric literals, and the labelled value `d = 0.80` contradicts the source's `d = 0.45`; the same turn also made real `claim_bind` (verified) and `claim_report` (Markdown + SARIF) calls.</sub>

# dsh-claim-check

Current version `0.1.18`.

**Does the source actually support the claim as written?**

*Byte-level, deterministic, recomputable: verbatim spans, numbers, labelled values, negation and hedging. A paraphrase is reported as `insufficient` — never as "supported".*

[简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]()

</div>

---

## What it does

- **Verbatim span check** — every quoted span in the claim must occur in the source (whitespace/Unicode normalized).
- **Number check** — every numeric literal in the claim must occur in the source, with formatting tolerance (`2.50` = `2.5`).
- **Labelled-value check** — when the claim says `d = 0.80` and the source says `d = 0.45`, the claim is `disproven` with both values shown. This is what turns "a number is missing" into a real contradiction.
- **Polarity check** — an affirmative claim built on a fragment of a negated sentence ("**not** significant") is `contradicted`.
- **Strength check** — a hedged/associational sentence ("may be associated", "preliminary") sold as causal ("proves", "demonstrates") is `contradicted`.
- **REP integration** — source snapshot + claim + verdict + checks become a valid record; `claim_bind` checks against evidence already stored by `doc_anchor` / `cite_verify`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-flow-v5-light.svg" width="100%" alt="dsh-claim-check structure: a claim and its source text go through verbatim span location, number matching, labelled-value comparison and polarity/strength checks, producing checks[] and a derived verdict that is sealed into a REP v1 evidence, claim and verdict record">
</picture>

*Structure: extract → compare → record; `checks[]` and `verdict` are the two outputs, and a paraphrase with no verbatim span is `insufficient` rather than "supported". The token labels inside the diagram are the real tool and check names, so the same picture serves all five languages.*

## What it does not do

- **No semantics.** A paraphrase with no verbatim span is `insufficient`, not "supported". This is a deliberate limit, not a bug.
- **No data re-analysis.** It does not check whether the underlying statistic is right — that is `dsh-statcheck`.
- **No PDF reading.** Extract text first (`dsh-doc-anchor`).
- **No misconduct claims.** A verdict is about the text, never about the authors.
- **No model call.** Every finding is recomputable from the two strings.

## Verdict semantics

| Verdict | Meaning |
|---|---|
| `verified` | a verbatim span was located **and** the numbers agree (and no polarity/strength contradiction) |
| `disproven` | the quoted span is absent, or a labelled value contradicts the source |
| `contradicted` | the cited sentence's negation or hedging was flipped |
| `insufficient` | no verbatim span (paraphrase), or a number is missing, or the source says nothing |
| `unverified` | reserved by REP v1 for a claim with no checkable content; v0.1 reports such a paraphrase as `insufficient` |

`insufficient` never means false, and never means "clean".

## Tools

### `claim_check`

`{ claim, text? | path?, quote?, persist? }` → `{ ok, verdict, checks[], quotes[], labels[], evidenceId?, claimId?, recordPath? }`.

### `claim_bind`

`{ claim, evidenceId, quote?, persist? }` — reads the evidence's textual snapshot from the REP store and writes the claim + verdict there.

### `claim_report`

`{ claim, verdict, checks }` → `{ ok, markdown, sarif }`. Failed/warning checks become SARIF results.

### Error codes

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `EVIDENCE_UNKNOWN` · `STORE_ERROR`

## Compatibility & install

| | |
|---|---|
| DeepSeek Harness | `dsh-v0.3.0-rc.1` (verified 2026-12-12); `engines.dsh`: `>=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0`; DSH peer package ranges are in `package.json`. |
| Node | `^22.19.0 \|\| >=24.9.0` (tested `24.22.1`), ESM only |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 || ~4.2.0-alpha.4`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 || ~3.20.0-alpha.4` |
| Runtime dependencies | **zero** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core @perrylink/dsh-claim-check
dsh --profile <name> --dump-config | grep @perrylink/dsh-claim-check
```

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `enabled` | `true` | `false` mounts nothing |
| `root` | `.claim-check` | store + records root |
| `workspaceRoot` | `process.cwd()` | source paths must resolve inside it |
| `maxChars` | `2000000` | source-character cap (fails, never truncates) |
| `persist` | `true` | store evidence + claim + record |

## Evaluation

The README hero is now a **real tool-result-card screenshot**, `docs/assets/dsh-claim-check-tool-card-2026-12-13.png`: the tool's genuine output was turned by `make-session.mjs` into a host-validated v4 session fixture, rendered by the DSH v0.3.0-rc.1 Web UI in an isolated `DSH_HOME`, and captured with Playwright (2026-12-13; this repository ships no `samples/quickstart`, so the input is the smallest legal input constructed from the tool schema and README and the spec flags it `input_constructed: true`; capture pipeline: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md)). The generated older hero, flow and demo images stay in `docs/assets/` for external links.

![dsh-claim-check benchmark: the real stdout over the frozen 50-case claims regression baseline — verdict accuracy 1, over-claim rate 0, false-alarm rate on supported claims 0](https://raw.githubusercontent.com/PerryLink/dsh-claim-check/main/docs/assets/dsh-claim-check-demo.gif)

*Illustrative mockup — frames rendered from the real command output; not a screenshot.*

*Animated: `node bench/run-claims.mjs` over the frozen `dsh-research-bench` claims v0.1.0 set (sibling bench checkout supplied via `BENCH_DIR`; no network, no model call; re-run 2026-11-21). These are regression-baseline numbers, not an unbiased estimate — the held-out section below reports 0.96.*

### Regression baseline — `dsh-research-bench` claims v0.1.0 (50 cases)

```sh
pnpm run bench:claims
```

| metric | value |
|---|---:|
| verdict accuracy | **1.00** |
| verified precision / recall | **1.00 / 1.00** |
| insufficient precision / recall | **1.00 / 1.00** |
| contradicted precision / recall | **1.00 / 1.00** |
| disproven precision / recall | **1.00 / 1.00** |
| over-claim rate (unsupported called verified) | **0.00** |
| false-alarm rate on supported claims | **0.00** |

Raw per-case predictions: [`bench/results-claims.json`](bench/results-claims.json).

**Validity caveat (read this before quoting the numbers).** The 50 cases and the
detector rules were written together from the same rubric, and the polarity rule
was narrowed after one supported case failed during development. These numbers
are a **regression baseline, not an unbiased estimate** of real-manuscript
accuracy. The held-out set below is the next step; it is a same-author temporal
hold-out, not a fully blind external audit.

### Held-out set — `dsh-research-bench` claims-heldout v0.1.0 (50 cases, frozen 2026-11-08)

```sh
pnpm run bench:claims-holdout
```

The 50 cases live in the sibling `dsh-research-bench` working tree at
`data/claims-heldout/` (seven synthetic sources, four sentences each) and were
frozen before the first evaluation run. `SUMMARY.json` records
`heldOut: true`, `frozenAt: "2026-11-08"` and
`sha256:016eaa67ba12ec1b3022e68dbc627b414c43733551fdd457b70dd1907e81d470`.
The runner re-hashes `cases.jsonl` on every run and refuses to score if the
frozen hash no longer matches; no label was changed after the freeze.

| metric | regression baseline | held-out |
|---|---:|---:|
| verdict accuracy | 1.00 | **0.96** (48/50) |
| verified precision / recall | 1.00 / 1.00 | **0.88 / 1.00** |
| insufficient precision / recall | 1.00 / 1.00 | **1.00 / 1.00** |
| contradicted precision / recall | 1.00 / 1.00 | **1.00 / 0.83** |
| disproven precision / recall | 1.00 / 1.00 | **1.00 / 1.00** |
| over-claim rate (unsupported called verified) | 0.00 | **0.06** (2/35) |
| false-alarm rate on supported claims | 0.00 | **0.00** |

Per-category accuracy: supported 15/15, paraphrase 10/10, number-wrong 8/8,
negated 6/7, quote-mined 4/5, insufficient 5/5.

Raw per-case predictions: [`bench/results-claims-holdout.json`](bench/results-claims-holdout.json);
markdown: [`bench/results-claims-holdout.md`](bench/results-claims-holdout.md).

**The two misses are over-claims, and both are cue-list coverage gaps.** Quote
location, number matching and labelled-value contradiction were perfect on this
set; the errors are semantic cues the lexical lists do not know:

1. `claim-0034` (negated; expected `contradicted`, predicted `verified`). The
   source says "The coating failed to improve rate capability..." and the claim
   quotes only "improve rate capability at 4.2 V". "Failed to" is a semantic
   negation, but the v0.1 negation cues are `not` / `no` / `never` / ... and do
   not include it, so the polarity check never runs. Candidate fix: add
   `fail(?:ed|s)? to`, `unable to` and `declined to` to the cue list, with
   regression tests.
2. `claim-0045` (quote-mined; expected `contradicted`, predicted `verified`).
   The source says "Cooling seems tied to canopy density..." and the claim says
   that "proves" a causal effect. "Seems tied to" is associational/hedged, but
   the v0.1 hedge cues do not include it, so the strength check never runs.
   Candidate fix: add `seem(?:s|ed)?`, `appear(?:s|ed)?`, `tied to`, `linked
   to`, `tentative` and `exploratory` to the hedge cues, with tests.

These are exactly the cases a regression baseline cannot expose: the same author
wrote the baseline cases alongside the cue lists.

**Independence (honest).** The held-out set is **not a fully blind external
audit**. It was written by the same rubric author as the regression baseline,
from `rubric/CLAIMS.md`, and it follows the same construction conventions
(explicit double-quoted spans, one quoted span per claim, synthetic English
paragraphs). What is independent is the content: seven new topics, new
sentences, new numbers, and no source paragraph or claim reused from
`data/claims`; the labels were fixed and hashed before the first evaluation
run, and no label was changed afterwards. It is a temporal hold-out and a test
of cue-list coverage, not an unbiased estimate of real-manuscript accuracy: the
set is synthetic and small (5–15 cases per category). The dataset stays in the
sibling bench working tree for now; this repository commits the runner and the
frozen results, not the cases.

### Tests

**26 tests** across three files: evaluator (quote extraction incl. possessives, exact quote offsets when the first token repeats, sentence location, verified / paraphrase / absent quote / labelled-value contradiction / negation flip / hedged overclaim / null-result accuracy / interval quotes / missing number / absent content), runtime/tools (REP record validity, re-check without an evidence conflict, persist=false, path escape, bind to stored evidence and to its text snapshot rather than the first snapshot; schemas, renderers, failure branch, package contract), mount (the enabled/disabled mount contract).

## Known limitations (v0.1)

- Indirect quotation, citation markers and table lookups are not parsed.
- Hedging detection is lexical (a fixed cue list), so a causal claim that avoids those verbs may pass.
- A quoted *interval* or sample size does not carry direction, so polarity is only checked for directional fragments.
- Non-English claims are supported structurally but the cue lists are English-only.
- The held-out run found two concrete cue gaps: `failed to` (semantic negation) and `seems tied to` (hedge); both are tracked in the held-out section above.

## License

Apache-2.0. No third-party runtime code.

## Family & thanks

<details>
<summary>Expand all plugins</summary>

| Plugin | Status |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 FROZEN — see the repo README |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 RETIRED — see the repo README |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 FROZEN — see the repo README |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 FROZEN — see the repo README |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 FROZEN — see the repo README |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 FROZEN — see the repo README |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 FROZEN — see the repo README |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 FROZEN — see the repo README |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 FROZEN — see the repo README |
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
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 FROZEN — see the repo README |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 FROZEN — see the repo README |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 RETIRED — see the repo README |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 RETIRED — see the repo README |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
