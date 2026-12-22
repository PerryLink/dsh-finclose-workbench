# dsh-finclose-workbench 配置与参考

## 插件配置项

本插件为 skill-only + 预设组合包，不定义 Schemastery `Config` 配置项，不新增独立工具或存储目录。`cordis.patch.yml` 注册 `dsh-finclose-workbench` 与 `preset-finclose`（`id: finclose`，界面显示为 `Finance close` 预设），仅复用宿主中已安装的既有财务插件并追加只读角色约束。

## 注册组件

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `finance-close` | 编排「范围确认 → 数据导入 → 三表勾稽 / 银行对账 / AP 三单 / 发票检查 → 例外汇总 → 底稿与证据」月结流程 |
| Command | `/fin-close` | 启动月结工作台流程（例如 `/fin-close 2026-11`） |
| Preset | `Finance close`（`id: finclose`） | 在 `cordis.patch.yml` 中通过 `preset-finclose` 组合宿主既有财务插件与只读角色约束 |

## 前置依赖插件

| 插件 | 提供能力 |
| --- | --- |
| `dsh-finops-suite` | 电子发票（`dsh-einvoice`）、银行对账（`dsh-bankrec`）、AP 三单（`dsh-ap-three-way`）、差旅对账（`dsh-travel-recon`） |
| `dsh-fin-statement` | 三表算术勾稽工具 `fin_statement_check` |
| `dsh-fin-sources` | 只读数据源接入与 CUA SOP 边界 |
| `dsh-deliverables` | 可选交付层，通过 `fin-deliver` 输出 XLSX / Word / PDF（未安装时输出 Markdown 汇总） |

## 样例与端到端脚本

- `samples/three-statement.json`：平衡三表合成样例。
- `samples/three-statement-imbalanced.json`：不平衡三表合成样例（预期检出 `BS_LIABILITIES_TOTAL` / `BS_BALANCE`）。
- `scripts/e2e.mjs`：安装链与确定性工具冒烟脚本（需本机 `dsh` CLI 与 `dsh-fin-statement`）。
