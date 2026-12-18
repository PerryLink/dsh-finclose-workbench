# dsh-finclose-workbench

DeepSeek Harness 的**财务月结工作台**（skill-only 插件）。它只注册一个 `finance-close` skill，把已安装的财务工具串成“范围 → 导入 → 三表勾稽 / 银行对账 / AP 三单 / 发票检查 → 例外 → 底稿与证据”的只读流程；不新增工具、存储、网络或模型调用。

> 社区插件，与 DeepSeek 官方无关。

最近一次核验：DeepSeek Harness `dsh-v0.3.0-rc.4`（2026-12-18）。

## 安装（GitHub Release，当前可用）

从 [最新 Release](https://github.com/PerryLink/dsh-finclose-workbench/releases/latest) 下载 `dsh-finclose-workbench-0.1.1.tgz`，然后：

```sh
dsh plugin --profile <name> add ./dsh-finclose-workbench-0.1.1.tgz
```

当前 npm 首版尚未发布；GitHub Release 提供可安装 tarball。前置包若也未在 npm，请按各自 README 的 GitHub Release/固定 commit 方式安装。

## 安装与前置

```sh
dsh plugin add dsh-finops-suite
dsh plugin add dsh-fin-statement
dsh plugin add dsh-fin-sources
dsh plugin add dsh-deliverables
dsh plugin add dsh-finclose-workbench
```

`dsh-fin-statement` 当前若尚未发布到 npm，按其 README 的固定 GitHub commit 方式安装。没有安装对应工具时，skill 会明确报告“未运行”，不会用模型算术替代。

## 它做什么

- 锁定主体、币种、期间、容差和输入清单。
- 调用现有工具完成三表勾稽、银行/总账匹配、AP 三单、发票去重与归档。
- 汇总例外、未达、未运行项和缺失材料。
- 通过 `dsh-deliverables` 的 `fin-deliver` 生成 XLSX/Word/PDF；未安装时给出可复核的 Markdown 总结。
- 保留证据路径/哈希，供人工复核。

## 边界

- 只读输入；不记账、不过账、不自动付款、不报税、不写回 ERP/银行。
- 不生成凭证草稿，不出审计意见、鉴证或税务结论。
- 不把原始单据/明细发给模型、日志或截图。
- 所有例外由财务人员逐条确认；AI 不签字、不替用户做最终判断。
- 不承诺月结完成、审计通过或税务合规。

## 验证

```sh
npm test
```

2026-12-18：本机 Node `v24.22.3` 下 `npm test` **3/3 通过**；`engines.dsh` 已追加 `>=0.3.0-0 <0.4.0-0`，semver 实测接受 `0.3.0-rc.4`、拒绝 `0.4.0-0`。本包为 skill-only（无宿主运行时/无工具/无存储），未在真实 DSH profile 中验证安装/激活。

## License

Apache-2.0
