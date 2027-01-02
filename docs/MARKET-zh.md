# dsh-finclose-workbench 市场介绍（中文）

## 一句话定位

面向 DSH 0.4.x 的财务月结工作台（skill-only + `Finance close` 预设），把三表勾稽、银行/总账对账、AP 三单匹配与发票查重编排为标准化只读月结流程。

## 核心痛点与解决方式

- **月结工具分散、步骤易遗漏**：注册 `finance-close` 技能、`/fin-close` 命令与 `Finance close` 预设（`id: finclose`），按「范围锁定 → 数据导入 → 确定性工具核对 → 例外汇总 → 底稿交付」串联执行。
- **杜绝大模型心算替代算账**：依次调用宿主已安装的 `fin_statement_check`、`bankrec_match`、`ap_match`、`invoice_dedup` 等确定性工具；缺少前置插件时明确标注「未运行」。
- **交付与原始单据解耦**：安装 `dsh-deliverables` 时通过 `fin-deliver` 导出 XLSX / Word / PDF，未安装时输出可复核 Markdown 汇总，绝不覆盖原始输入文件。

## 关键入口

- **Skill**：`finance-close` — 编排月结范围、导入、多工具核对、例外汇总与底稿交付。
- **Command**：`/fin-close` — 一键启动指定会计期间的月结核对（如 `/fin-close 2026-11`）。
- **Preset**：`Finance close`（`id: finclose`）— 注入严格只读角色约束并组合宿主既有财务插件。

## 安全与合规边界

- **严格只读**：不记账、不过账、不自动付款、不报税、不写回 ERP/银行系统，不生成凭证草稿，所有例外由财务人员逐条确认。
- **非审计背书**：不出具审计意见、鉴证或税务结论；本包自身零外联、零遥测、零凭据接触。
