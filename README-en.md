# dsh-finclose-workbench

A **finance month-end close workbench** (skill-only plugin) for DeepSeek Harness. It registers one `finance-close` skill, the `/fin-close` command, and a `Finance close` preset built from existing host plugins. The skill chains installed finance tools into a read-only workflow: scope → import → three-statement tie-out / bank reconciliation / AP three-way matching / invoice checks → exceptions → workpapers and evidence. It adds no tools, storage, network access or model calls.

> **Unofficial plugin**: community-maintained, not affiliated with or endorsed by DeepSeek; not reviewed, certified or security-audited by DeepSeek.
> 中文: [README.md](README.md)

Last verified: 2026-12-19 · DeepSeek Harness `0.3.0-rc.4` (`dsh --version`) · Node `v24.22.3`.

## Install (npm)

Version 0.1.2 is available on npm:

```sh
dsh plugin --profile <name> add dsh-finclose-workbench@0.1.2
```

Alternatively, download `dsh-finclose-workbench-0.1.2.tgz` from the [latest Release](https://github.com/PerryLink/dsh-finclose-workbench/releases/latest) and install it offline:

```sh
dsh plugin --profile <name> add ./dsh-finclose-workbench-0.1.2.tgz
```

Prerequisite packages (they provide the tools):

```sh
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-fin-statement
dsh plugin --profile <name> add dsh-fin-sources
dsh plugin --profile <name> add dsh-deliverables
```

If a prerequisite is not yet on npm, install it from its README via GitHub Release or a pinned commit. When a tool is missing, the skill explicitly reports “not run” instead of substituting model arithmetic.

## 3–5 minute quick start

1. Install this package and the prerequisites above.
2. Start the profile (for example `dsh web`), choose the **Finance close** preset if the host lists it, or stay on **Standard** and use `/fin-close`.
3. Type `/fin-close 2026-11` or ask the assistant to use the finance-close skill for the November 2026 close, then provide `samples/three-statement.json` or `samples/three-statement-imbalanced.json`.
4. Expected behavior: confirm entity, currency, period, tolerances and input list first; call existing tools such as `fin_statement_check`, `bankrec_match`, `ap_match` and `invoice_dedup`; the unbalanced sample must produce explicit `BS_LIABILITIES_TOTAL`/`BS_BALANCE` findings; missing tools are reported as “not run”.
5. Read-only boundary: no journal entries, posting, payments, tax filing or write-back to ERP/bank, and no journal-entry drafts; finance staff confirm every exception.
6. With `dsh-deliverables` installed, `fin-deliver` can produce XLSX/Word/PDF; source inputs stay editable and are not overwritten.

The `Finance close` preset only composes existing host plugins and appends a persona constraint through the host's agent-preset mechanism (`cordis.patch.yml` entry `preset-finclose`, `id: finclose`). This package implements no UI and adds no tools. See [samples/README.md](samples/README.md) for synthetic samples and acceptance steps.

## What it does

- Locks entity, currency, period, tolerances and input inventory.
- Calls existing tools for three-statement tie-out, bank/GL matching, AP three-way matching, invoice deduplication and archiving.
- Summarizes exceptions, outstanding items, unrun checks and missing material.
- Produces XLSX/Word/PDF through `fin-deliver` from `dsh-deliverables`, or a reviewable Markdown summary when it is absent.
- Keeps evidence paths/hashes for human review.

## Security, permissions and data

- **Skill-only plus an existing-plugin preset**: runtime code only loads this package's skill and registers commands; the preset composes existing host plugins, defines no new tools or storage, and has no external endpoint.
- **Permissions**: read-only inputs; no journal entries, posting, automatic payments, tax filing or write-back to ERP/bank. Actual tool permissions come from the prerequisite packages and the DSH permission model.
- **Credentials**: never reads, stores or transmits passwords, OTPs, UKeys, verification codes or API keys.
- **Data**: the package itself sends no data out; raw statements, invoices and line items do not go to the model, logs or screenshots, only necessary fields, redacted summaries or tool parameters. Host web/fs tools reused by the preset remain governed by DSH and profile permissions.
- **Telemetry**: none. No analytics, crash reporting or external endpoints.

## Boundaries

- Read-only inputs; no accounting, posting, automatic payment, tax filing or ERP/bank write-back.
- No journal-entry drafts, audit opinions, assurance or tax conclusions.
- No raw documents/line items to the model, logs or screenshots.
- All exceptions are confirmed one by one by finance staff; the AI does not sign or make the final decision.
- No promise that the close completes, an audit passes or tax compliance holds.

## Compatibility and verification

- `engines.node`: `^22.19.0 || >=24.0.0`; `engines.dsh`: covers `0.2.x` through `<0.4.0-0`. Verified with DeepSeek Harness `0.3.0-rc.4` and Node `v24.22.3`; as of 2026-12-19 `0.3.0` final had not been released, so no claim is made for `0.3.0` final.
- 2026-12-19: `npm test` **11/11 passed** (skill loading, frontmatter edges, command registration/fallback, package metadata).
- 2026-12-19: installed this package's tarball into a temporary `DSH_HOME` profile and confirmed its plugin row in `--dump-config`; all five workbench packages install this way.
- Not run against a real month-end close; `samples/` is synthetic and does not represent an audit. The bundled `scripts/e2e.mjs` can smoke-test the install chain and deterministic tools (it needs the local `dsh` CLI, network access and `dsh-fin-statement`).

## License

Apache-2.0
