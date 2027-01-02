<div align="center">

# dsh-finclose-workbench

**DSH 0.4.x 向け読取専用月次決算オーケストレーション・ワークベンチ＆プリセットプラグイン**

DSH 0.4.x · v0.1.6 · Skill + Preset · 設定不要

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench`（Cordis ID：`perrylink-finclose-workbench`）は、月次決算レビュー向けの読取専用ワークベンチです。`finance-close` スキル、`/fin-close` コマンド、`Finance close` プリセット（`id: finclose`）を登録し、導入済みの決定論的財務プラグインを一気通貫で連携します。前提ツール不足時は LLM 暗算を行わず明確に「未実行」と表示します。

## 主な機能

- **決算スコープ固定**：照合開始前に対象法人・通貨・会計期間・許容誤差・入力ファイル一覧を確定します。
- **決定論的プラグイン連携**：`fin_statement_check`・`bankrec_match`・`ap_match`・`invoice_dedup` を順次呼び出し、未導入ステップは「未実行」と明示します。
- **例外・未達の一元集約**：差異・未達項目・未実行・不足資料を証拠パスとハッシュ付きでまとめ、人手レビューを支援します。
- **非破壊的な調書出力**：`dsh-deliverables` 導入時は XLSX / Word / PDF、未導入時は Markdown 要約を別ファイルとして出力し、原本を上書きしません。

## エントリポイント

| 種別 | 名称 | 説明 |
| --- | --- | --- |
| Skill | `finance-close` | スコープ固定、取込、決定論的照合、例外集約、調書出力を統括します。 |
| Command | `/fin-close` | 対象期間の月次決算照合を開始します（例：`/fin-close 2026-11`）。 |
| Preset | `Finance close`（`id: finclose`） | ホスト導入済み財務プラグインと読取専用ロール制約を組み合わせます。 |

## インストール

動作要件：DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`（純 ESM、ランタイム依存なし）。

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

必要に応じて `dsh-finops-suite`、`dsh-fin-statement`、`dsh-fin-sources`、`dsh-deliverables` と併用でき、同梱の `samples/three-statement.json` 等で検証できます。

## 設定

本プラグインは設定不要（ゼロコンフィグ）で、Schemastery `Config` 項目や独自ストレージはありません。プリセット構成と前提パッケージは [docs/configuration.md](docs/configuration.md) を参照してください。

## セキュリティとプライバシー

- **厳格な読取専用境界**：仕訳起票・転記・支払・税務申告・ERP/銀行書戻しを行わず、すべての例外は担当者が確認します。
- **監査・税務意見の非提供**：監査意見・保証・税務結論を発行しません。
- **認証情報非接触・外部通信なし**：パスワード・OTP・UKey・API キーを扱わず、本パッケージ自体は外部通信・テレメトリを行いません。

## ドキュメントとライセンス

- 中国語マーケット概要：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英語マーケット概要：[docs/MARKET-en.md](docs/MARKET-en.md)
- スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 設定詳細・エコシステム：[docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- ライセンス：Apache-2.0（[LICENSE](LICENSE) 参照）
