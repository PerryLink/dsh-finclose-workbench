# dsh-finclose-workbench

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md)

Month-end finance close workbench (skill-only + preset) for DeepSeek Harness (DSH). Registers the `finance-close` skill, `/fin-close` command, and `Finance close` preset to orchestrate installed finance plugins into a standardized read-only close review workflow.

## Overview

`dsh-finclose-workbench` orchestrates existing finance plugins installed in your DSH host into a repeatable read-only month-end close workflow: **scope lock → intake → three-statement tie-out / bank reconciliation / AP three-way match / invoice checks → exception summary → workpaper & evidence**. It adds no new tools, storage, network endpoints, or model calls, and explicitly marks missing steps as "not run" instead of falling back to LLM arithmetic.

## Quick Start

1. Install the workbench and prerequisite finance plugins:

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-fin-statement
dsh plugin --profile <name> add dsh-fin-sources
dsh plugin --profile <name> add dsh-deliverables
```

2. Launch `dsh web` or `dsh tui` and select the **Finance close** preset (or stay on **Standard** and invoke `/fin-close`).

3. Start a close run in chat:

```text
/fin-close 2026-11
```

> **Before you start**: Both this workbench and optional `dsh-deliverables` are **skill-only plugins (CLI-installed; showing `not-bundle` in Desktop GUI is expected)** and register zero tools of their own. Any step missing its prerequisite finance plugin is explicitly reported as "not run".

Test with bundled synthetic fixtures `samples/three-statement.json` and `samples/three-statement-imbalanced.json` (which triggers `BS_LIABILITIES_TOTAL` / `BS_BALANCE` findings).

## Core Capabilities

- **Scope Locking**: Confirms legal entity, currency, accounting period, tolerance, and input inventory before running checks.
- **Deterministic Suite Orchestration**: Invokes installed tools (`fin_statement_check`, `bankrec_match`, `ap_match`, `invoice_dedup`) across tie-out, bank/GL matching, AP three-way matching, and invoice deduplication.
- **Exception & Gap Consolidation**: Aggregates exceptions, unreconciled items, "not run" steps, and missing documents alongside evidence paths and hashes for human review.
- **Optional Deliverable Generation**: Calls `fin-deliver` (when `dsh-deliverables` is installed) to output XLSX, Word, or PDF workpapers; otherwise produces a reviewable Markdown summary without overwriting source files.

## How It Works

The plugin registers the `finance-close` skill, `/fin-close` command, and `preset-finclose` (`id: finclose`, displayed as **Finance close**) in `cordis.patch.yml`, composing already-installed host plugins under read-only role instructions. All deterministic calculations run inside the prerequisite plugins.

## Commands, Tools & UI

This plugin registers 1 skill, 1 command, and 1 agent preset, with no new tools or Web UI:

| Type | Name | Description |
| --- | --- | --- |
| Skill | `finance-close` | Orchestrates month-end close scope, checks, exception rollups, and deliverables |
| Command | `/fin-close` | Starts the finance close workflow (e.g. `/fin-close 2026-11`) |
| Preset | `Finance close` (`id: finclose`) | Bundles existing finance plugins with read-only close instructions |

See [docs/configuration.md](docs/configuration.md) for prerequisite packages and sample fixtures.

## Configuration

No Schemastery config keys or standalone storage directories are defined. See [docs/configuration.md](docs/configuration.md) for preset composition and companion packages.

## Security Boundaries, Permissions & Known Limitations

- **Strict Read-Only Workflow**: Never posts journal entries, approves vouchers, executes payments, files taxes, writes back to ERP/bank systems, or drafts accounting entries; every exception requires human accountant sign-off.
- **No Audit or Compliance Attestation**: Does not issue audit opinions, assurance reports, or tax conclusions, and does not guarantee close completion or regulatory compliance.
- **Credential & Data Isolation**: Never accesses passwords, OTPs, UKeys, CAPTCHAs, or API keys; zero network calls and zero telemetry; raw statements and line items stay out of model context, logs, and screenshots.
- **Verification Scope**: Unit tests verify skill loading, frontmatter boundaries, and command registration; `samples/` contains synthetic fixtures only and has not been validated in a live enterprise close.

## Compatibility

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-alpha.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **726** (2026-12-19 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-finclose-workbench); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

Pure ESM with zero runtime dependencies.

## Extensions & Advanced Usage

- **End-to-End Smoke Verification**: Run `npm run e2e` (`node scripts/e2e.mjs`) when local `dsh` CLI and `dsh-fin-statement` are available.
- **Modular Adoption**: Install only the subset of companion plugins you need (e.g. `dsh-fin-statement` alone); omitted stages are transparently reported as "not run".

## FAQ

**If a prerequisite plugin is missing, will the workbench calculate numbers with the LLM?**
No. The `finance-close` skill explicitly marks that stage as "not run" rather than substituting LLM arithmetic.

**Does the `Finance close` preset modify my original spreadsheets or invoices?**
No. All inputs remain read-only and untouched; formatted workpapers are emitted as new files.

**Can I use it under the Standard preset?**
Yes. You can invoke `/fin-close` or reference the `finance-close` skill directly in the Standard preset.

## Ecosystem & Interoperability

`dsh-finclose-workbench` is the close-orchestration layer of the PerryLink DSH finance suite, pairing with `dsh-finops-suite`, `dsh-fin-statement`, `dsh-fin-sources`, and `dsh-deliverables`. See [docs/family.md](docs/family.md) for the full catalog.

## Development & License

```bash
npm test
# or
node --test test/*.test.mjs
```

Released under the [Apache-2.0](LICENSE) license. Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->
