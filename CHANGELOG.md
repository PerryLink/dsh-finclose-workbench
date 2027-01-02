# Changelog

## [Unreleased]

## 0.1.7 - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## 0.1.6 - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## 0.1.5 — 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## 0.1.4 — 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## 0.1.3 — 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## 0.1.2 — 2026-12-19

- Docs: replace the stale “npm 首版尚未发布” text with the npm install path for 0.1.2 and keep the GitHub Release tarball as the alternative.
- Docs: add `README-en.md`; add a 3–5 minute quick start plus explicit unofficial-plugin, security, permission, data and no-telemetry statements; refresh the verification stamp to 2026-12-19 (DSH `0.3.0-rc.4`).
- Tests: expand from 4 to 11 tests (frontmatter CRLF/quotes/error edges, temp-dir skill loading, provider/version metadata, command fallback, package metadata).
- Packaging: add `README-en.md` to `files`; update the e2e fixture pins for `dsh-fin-sources`/`dsh-deliverables` to 0.1.2; version 0.1.2. No runtime, preset or skill-content change.

## 0.1.1 — 2026-12-18

- Compatibility: declare DeepSeek Harness `0.3.0-rc.4` support in `engines.dsh` (append `>=0.3.0-0 <0.4.0-0`; existing clauses kept), add the README verification stamp (`dsh-v0.3.0-rc.4` / 2026-12-18) and record the 2026-12-18 verification run. No runtime or skill-content change.
- Bump the GitHub Release tarball names in the README to 0.1.1.

## 0.1.0

- First skill-only finance close workbench package.
- Registers `finance-close`; no tools, storage, network or model calls.
- Orchestrates the existing finance suite, fin-statement, fin-sources and deliverables skills.
