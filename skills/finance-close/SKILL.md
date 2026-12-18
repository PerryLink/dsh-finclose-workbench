---
name: finance-close
description: 财务月结工作台：用现有财务工具完成三表勾稽、银行/总账对账、AP 三单和发票检查，并把例外与证据整理成可复核的月结包。
whenToUse: 用户要做月结、关账、银行对账、三单匹配、发票核对，或需要一份月结底稿/例外清单时。
---

# 财务月结工作台

## 定位

这是工作流 skill，不是新的计算引擎。它只调用已安装的财务工具，把一次月结的范围、检查、例外和证据串起来。

前置包（安装后才有对应工具）：

- `dsh-finops-suite`：`dsh-einvoice`、`dsh-bankrec`、`dsh-ap-three-way`、`dsh-travel-recon`
- `dsh-fin-statement`：三表勾稽
- `dsh-fin-sources`：输入来源与 CUA SOP 边界
- `dsh-deliverables`：`fin-deliver` 交付

## 硬规则

- 只读输入；**不记账、不过账、不自动付款、不报税、不写回 ERP/银行**。
- 不生成凭证草稿，不出审计意见、鉴证或税务结论。
- 原始流水、发票和明细不进入模型/日志/截图；只传必要的脱敏摘要、字段映射或工具参数。
- 没有安装的工具必须写成“未运行”，不能用模型算术替代确定性检查。
- 每个数字、例外和结论都要能追溯到来源文件、工具输出或证据哈希。
- 作者/财务人员负责最终复核；AI 只整理和标注。

## 步骤

1. **锁范围**：确认主体、币种、期间和容差（如未给，先问，不猜）。列出本次输入清单和缺失材料。
2. **盘点工具**：确认上述工具是否可用；缺失时明确“未运行/无法完成”，不要伪造结果。
3. **导入来源**：按 `finance-sources` skill 的只读边界导入。常见工具：
   - 发票：`invoice_ingest`、`invoice_parse`、`invoice_dedup`
   - 银行/总账：`bankrec_ingest`、`bankrec_ingest_camt`、`bankrec_ingest_camt054`、`bankrec_ingest_mt940`
   - AP 三单：`ap_import`、`ap_import_invoice_xml`、`ap_duplicate_check`
   - 三表：把三表 JSON（或确定性转换后的 XLSX/CSV）交给 `fin_statement_check`
   - 可选：`travel_ingest`、`invoice_review_queue`、`invoice_archive`
4. **运行确定性检查**：
   - `fin_statement_check`：三表勾稽、现金流衔接、留存收益滚动
   - `bankrec_match` / `bankrec_reconcile_camt`：银行-GL 匹配与余额核对
   - `ap_duplicate_check` → `ap_match`（或 `ap_tolerance_match`）：三单匹配与例外
   - `invoice_dedup`：发票去重
   - 可选：`travel_match`、`travel_policy_check`
5. **收集结果**：用 `bankrec_export`、`ap_export`、`invoice_archive` 等现有导出工具生成底稿；记录每个工具的版本/路径/manifest。把例外、未达、未运行项和缺失项列成清单。
6. **交付**：若 `dsh-deliverables` 已安装，调用 `fin-deliver` skill 生成 XLSX/Word/PDF；否则在回答中给出 Markdown 总结，并保留原始工具输出路径。
7. **签核**：列出需要财务人员逐条确认的例外和未决项，不替用户签字。

## 输出要求

- 范围：主体/币种/期间/容差。
- 运行表：工具、是否运行、输入、输出路径/哈希、结论。
- 例外：类型、来源、金额、原因、待人工判断。
- 缺口：缺失数据、未安装工具、未检查项。
- 证据：文件/哈希/工具输出/manifest。
- 声明：不构成审计、鉴证或税务意见；所有结论需人工复核。
