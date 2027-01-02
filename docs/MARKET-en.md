# dsh-finclose-workbench Market Brief (English)

## One-Line Positioning

A read-only month-end finance close workbench (skill + `Finance close` preset) for DSH 0.4.x that orchestrates three-statement tie-out, bank/GL reconciliation, AP three-way matching, and invoice checks.

## Problems Solved

- **Fragmented Month-End Checklists**: Registers the `finance-close` skill, `/fin-close` command, and `Finance close` preset (`id: finclose`) to run a repeatable pipeline: scope locking → intake → deterministic checks → exception summary → workpaper output.
- **No LLM Mental-Math Substitutions**: Delegates arithmetic strictly to installed deterministic tools (`fin_statement_check`, `bankrec_match`, `ap_match`, `invoice_dedup`) and explicitly marks missing steps as "not run".
- **Non-Destructive Deliverable Handoff**: Exports XLSX / Word / PDF via `dsh-deliverables` when installed, or outputs a reviewable Markdown summary without modifying original files.

## Key Entry Points

- **Skill**: `finance-close` — orchestrates period scoping, intake, deterministic reconciliation, exception rollups, and workpaper handoff.
- **Command**: `/fin-close` — starts a period-scoped close review (e.g., `/fin-close 2026-11`).
- **Preset**: `Finance close` (`id: finclose`) — injects read-only role boundaries and combines installed host finance plugins.

## Security & Compliance Boundaries

- **Strictly Read-Only**: No journal posting, payments, tax filings, ERP/bank writebacks, or draft entries; human sign-off is required for every exception.
- **No Audit Endorsement**: Does not issue audit, assurance, or tax opinions; zero outbound calls, zero telemetry, and zero credential handling.
