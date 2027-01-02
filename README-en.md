<div align="center">

# dsh-finclose-workbench

**Read-Only Month-End Finance Close Workbench & Agent Preset Plugin for DSH 0.4.x**

DSH 0.4.x · v0.1.6 · Skill + Preset · Zero-Config

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench` (Cordis ID: `perrylink-finclose-workbench`) orchestrates read-only month-end finance close reviews in DSH. It registers the `finance-close` skill, `/fin-close` command, and `Finance close` preset (`id: finclose`) to chain installed deterministic plugins from scope locking through reconciliation, exception consolidation, and workpaper handoff—marking missing prerequisites as "not run" without LLM mental math.

## Core Capabilities

- **Close Scope Locking**: Locks entity, currency, accounting period, tolerance, and input file list before running checks.
- **Deterministic Multi-Plugin Orchestration**: Delegates to installed host tools (`fin_statement_check`, `bankrec_match`, `ap_match`, `invoice_dedup`) and explicitly reports missing steps as "not run".
- **Centralized Exception Rollup**: Consolidates variances, reconciling items, skipped steps, and missing documents with evidence paths and hashes for human review.
- **Non-Destructive Workpaper Delivery**: Exports XLSX / Word / PDF via `dsh-deliverables` (`fin-deliver`) when installed, or outputs a reviewable Markdown summary without altering original files.

## Entry Points

| Type | Name | Description |
| --- | --- | --- |
| Skill | `finance-close` | Orchestrates close scoping, intake, deterministic reconciliation, exception rollups, and workpaper handoff. |
| Command | `/fin-close` | Starts a period-scoped close workflow (e.g., `/fin-close 2026-11`). |
| Preset | `Finance close` (`id: finclose`) | Combines installed host finance plugins with strict read-only role boundaries. |

## Installation

Requirements: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (pure ESM, zero runtime dependencies).

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

Pair optionally with `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources`, and `dsh-deliverables`, or test clean vs. imbalanced checks using `samples/three-statement.json` and `samples/three-statement-imbalanced.json`.

## Configuration

This plugin is zero-config with no Schemastery `Config` keys or standalone storage directory. See [docs/configuration.md](docs/configuration.md) for the `cordis.patch.yml` preset composition and companion packages.

## Security & Privacy

- **Strictly Read-Only Boundary**: No journal posting, payments, tax filings, ERP/bank writebacks, or draft entries; human sign-off is required for every exception.
- **No Audit or Compliance Endorsement**: Does not issue audit, assurance, or tax opinions or guarantee close completion.
- **Zero Credentials & Zero Network**: Never handles passwords, OTPs, UKeys, CAPTCHAs, or API keys; adds no outbound calls or telemetry, and keeps raw document details out of logs and screenshots.

## Documentation & License

- Chinese Market Brief: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Brief: [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Configuration & Ecosystem: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- License: Apache-2.0, see [LICENSE](LICENSE)
