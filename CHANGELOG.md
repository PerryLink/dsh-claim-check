# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.25] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.24] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.23] - 2026-12-22

- Repository and branding renamed from `PerryLink/dsh-claim-check` / `dsh-claim-check` to `dsh-claim-verify`; the npm package remains `dsh-claim-verify`. README links, image assets and repository metadata now use the new name.

## [0.1.22] - 2026-12-21

- Package renamed from `@perrylink/dsh-claim-check` to bare `dsh-claim-verify`; peer dependency moved to `dsh-research-core`. The old scoped name is deprecated; repository name and tool IDs are unchanged.

## [0.1.21] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.1.20] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.1.19] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies aligned to the 0.3 line.

## [0.1.18] - 2026-12-15
## [0.1.17] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-claim-check-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `claim_check` output (constructed synthetic source paragraph and claims (mirrors the plugin's own test fixture S1)). Because this repository ships no `samples/quickstart`, the fixture input is the smallest legal input constructed from the tool schema/README and is flagged `input_constructed: true` in the spec. `capture.json` (new) and `screenshots.json` record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256. README version lines synced to 0.1.17. Generated banner/flow/demo images stay in docs/assets. No code/API change.

## [0.1.16] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.15] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.14] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.13] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.12] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.11] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.1.10] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.1.9] - 2026-11-22


## [0.1.8] - 2026-11-22


## [0.1.7] - 2026-11-22


## [0.1.6] - 2026-11-22


## [0.1.5] - 2026-11-22


## [0.1.4] - 2026-11-22


## [0.1.3] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

### Added

- Held-out claim-support benchmark: 50 new cases in
  `dsh-research-bench/data/claims-heldout` (seven synthetic source paragraphs,
  new topics, wording and numbers), frozen on 2026-11-08 at
  `sha256:016eaa67ba12ec1b3022e68dbc627b414c43733551fdd457b70dd1907e81d470`
  before the first evaluation run. `pnpm run bench:claims-holdout` verifies the
  freeze hash and writes `bench/results-claims-holdout.{json,md}`.
- README (English and Chinese) now reports the held-out set separately from the
  regression baseline, with an explicit independence caveat and the two failing
  categories (negation cue `failed to`; hedge cue `seems tied to`).

### Notes

- Held-out result: verdict accuracy 0.96 (48/50), over-claim rate 0.0571
  (2/35), false-alarm rate on supported claims 0.00. No runtime code changed.

## [0.1.2] - 2026-11-08

### Added

- Frozen 50-case held-out claim set and `pnpm run bench:claims-holdout`. The held-out run scores 48/50; the two misses (`failed to` negation, `seems tied to` hedge) are kept as evidence and are not tuned away. The held-out set is a same-author time split, not a blind estimate.

## [0.1.1] - 2026-11-08

### Changed

- Release-engineering refresh: CHANGELOG accuracy, package metadata and authors; no runtime changes.

## [0.1.0] - 2026-11-08

- Packaging: published as `@perrylink/dsh-claim-check`; npm rejects the
  unscoped name as too similar to the existing `dsh-claimcheck` package.

### Fixed

- Re-running the same claim check no longer fails with `STORE_ERROR`: evidence
  identity includes the claim and its anchors, and timestamps come from the
  immutable snapshot, so an unchanged check dedupes.
- `locateQuote` mapped the normalized match back by searching for the first
  token, which could point at an earlier sentence (and feed the wrong sentence
  to the polarity/strength checks) when a token repeated. Offsets now come from
  an exact or whitespace-flexible raw match that slices back to the quote.
- Possessives (`authors' findings`) were parsed as single-quoted spans and
  produced false "quote absent" failures; single-quote delimiters must now be
  word-separated.
- `claim_bind` built its locator against `snapshotIds[0]` even when the text
  came from a later snapshot (e.g. the extracted text of a PDF-backed
  doc_anchor evidence); it now records the snapshot it actually read.
- `package.json#author` said `dsh-statcheck contributors` on the claim-check
  package.

First release: byte-level claim support checking.

### Added

- `claim_check`: verbatim span check, number matching, labelled-value
  contradiction (`d = 0.80` vs `d = 0.45`), negation polarity and hedging
  strength checks with exact character locators.
- `claim_bind`: the same checks against a textual snapshot already stored by
  another research plugin.
- `claim_report`: Markdown + SARIF 2.1.0.
- REP v1 integration: source snapshot, claim registration, verdict and checks
  are written through the core store and sealed into a record.
- 25 tests; benchmark on `dsh-research-bench` claims v0.1.0 (50 cases): verdict
  accuracy 1.00, over-claim rate 0.00, false-alarm rate on supported claims 0.00.

### Notes

- Paraphrases are `insufficient` by design; v0.1 does not do semantics.
- Benchmark numbers are a regression baseline: cases and rules were developed
  together, and the polarity rule was narrowed during development. A held-out
  set is required before any release accuracy claim.
