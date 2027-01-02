<div align="center">

# dsh-finclose-workbench

**面向 DSH 0.4.x 的唯讀財務月結編排工作台與預設外掛**

DSH 0.4.x · v0.1.6 · Skill + Preset · 零配置

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench`（Cordis ID：`perrylink-finclose-workbench`）面向財務月結複核場景，向 DSH 註冊 `finance-close` 技能、`/fin-close` 指令與 `Finance close` 預設（`id: finclose`），將已安裝的確定性財務外掛編排為「範圍鎖定 → 資料匯入 → 三表勾稽 / 銀行對帳 / AP 三單 / 發票查重 → 例外彙總 → 底稿與證據留痕」唯讀流程，缺項明確標註「未執行」。

## 核心能力

- **月結範圍鎖定**：核對前鎖定主體、幣別、會計期間、容差與輸入檔案清單。
- **跨外掛確定性編排**：依序調度 `fin_statement_check`、`bankrec_match`、`ap_match`、`invoice_dedup` 等前置工具，缺項自動標註「未執行」而不以模型心算替代。
- **例外與未達集中歸集**：統一彙總差異項、未達項、未執行項與缺失材料，保留證據路徑與雜湊供人工複核。
- **非破壞式底稿交付**：安裝 `dsh-deliverables` 時可匯出 XLSX / Word / PDF，未安裝時輸出可複核 Markdown 摘要，絕不覆蓋原始單據。

## 入口一覽

| 類型 | 名稱 | 說明 |
| --- | --- | --- |
| Skill | `finance-close` | 編排月結範圍、匯入、多工具確定性核對、例外彙總與底稿交付。 |
| Command | `/fin-close` | 啟動指定期間的財務月結核對流程（如 `/fin-close 2026-11`）。 |
| Preset | `Finance close`（`id: finclose`） | 組合宿主既有財務外掛並注入嚴格唯讀角色約束。 |

## 安裝

環境需求：DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`，Node.js `^24.22.3 || >=26.13.1`（純 ESM，零執行期依賴）。

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

可按需搭配 `dsh-finops-suite`、`dsh-fin-statement`、`dsh-fin-sources`、`dsh-deliverables`，或以內建合成範例 `samples/three-statement.json` 驗證流程。

## 配置說明

本外掛採用零配置設計，不定義 Schemastery `Config` 設定項或獨立儲存目錄。預設組合與前置套件清單見 [docs/configuration.md](docs/configuration.md)。

## 安全與隱私邊界

- **嚴格唯讀邊界**：不記帳、不過帳、不自動付款、不報稅、不寫回 ERP 或銀行系統，所有例外由財務人員逐條確認。
- **非審計與合規背書**：不出具審計意見、鑑證或稅務結論。
- **零憑證與零外聯**：不接觸密碼、OTP、UKey、驗證碼或 API key；本包自身零外聯、零遙測，原始明細不進入日誌或截圖。

## 文件與授權

- 簡體中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Brief: [docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡與擷取規劃：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 詳細設定與家族生態：[docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- 授權條款：Apache-2.0，見 [LICENSE](LICENSE)
