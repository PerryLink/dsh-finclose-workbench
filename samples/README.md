# Finance close samples

这些是**合成样例**，不是客户数据，也不代表审计验证。

- `three-statement.json`：三表勾稽通过的基线样例。
- `three-statement-imbalanced.json`：故意把负债合计改成 510 的不平衡样例，用于失败路径。
- `out/three-statement-workpaper.md`：用真实 `dsh-fin-statement` CLI 对基线样例生成的工作底稿（clean）。
- `demo.html`：一个静态演示页；不是 DSH 运行截图。

## 最小验收

可在 Web 的 preset 列表选择 **Finance close**（本包提供的 workbench preset），它基于 Standard 并带财务月结角色约束；也可继续用 Standard + `/fin-close`。

1. 安装前置包（见包 README）和工作台包。
2. 在真实 DSH 中用 **Standard** 预设新开会话，输入 `/fin-close 2026-11`（或直接说“用 finance-close 技能处理 2026-11 月结”），上传或指定上述样例。
3. 期望：先确认主体/期间/来源；调用 `fin_statement_check`；对不平衡样例返回 non-clean 的 `BS_LIABILITIES_TOTAL`/`BS_BALANCE` finding；缺工具时说“未运行”，不编造。
4. 只读检查：确认没有记账/过账/付款/报税/写回动作，也没有凭证草稿。
5. 若安装 `dsh-deliverables`，确认 `fin-deliver` 生成 XLSX/Word/PDF；原始输入未被覆盖。

## 自动化

在仓库根运行 `node scripts/e2e.mjs`。它需要已安装 `dsh` CLI、可访问 npm registry，并在临时 `DSH_HOME` 中安装前置包 + 本包；它最后会调用 `dsh-fin-statement` 的本地 CLI 跑通过/失败样例。这个脚本验证的是**安装链 + 确定性工具**，不是模型驱动技能本身。
