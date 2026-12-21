# dsh-finclose-workbench

DeepSeek Harness 的**财务月结工作台**（skill-only 插件）。它只注册一个 `finance-close` skill、`/fin-close` 命令，以及一个基于宿主既有插件的 `Finance close` 预设，把已安装的财务工具串成“范围 → 导入 → 三表勾稽 / 银行对账 / AP 三单 / 发票检查 → 例外 → 底稿与证据”的只读流程；不新增工具、存储、网络或模型调用。

> **非官方声明**：社区插件，与 DeepSeek 官方无关，未经官方审核、认证或安全审计。
> English: [README-en.md](README-en.md)

最近一次核验：2026-12-19 · DeepSeek Harness `0.3.0-rc.4`（`dsh --version`）· Node `v24.22.3`。

## 安装（npm）

0.1.3 起可从 npm 安装：

```sh
dsh plugin --profile <name> add dsh-finclose-workbench@0.1.3
```

也可以下载 [最新 Release](https://github.com/PerryLink/dsh-finclose-workbench/releases/latest) 的 `dsh-finclose-workbench-0.1.2.tgz` 后离线安装：

```sh
dsh plugin --profile <name> add ./dsh-finclose-workbench-0.1.2.tgz
```

前置包（工具由它们提供）：

```sh
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-fin-statement
dsh plugin --profile <name> add dsh-fin-sources
dsh plugin --profile <name> add dsh-deliverables
```

若某个前置包尚未发布到 npm，按其 README 的 GitHub Release/固定 commit 方式安装。没有安装对应工具时，skill 会明确报告“未运行”，不会用模型算术替代。

## 3–5 分钟快速开始

1. 安装本包和上面的前置包。
2. 启动 profile（例如 `dsh web`），在预设列表选择 **Finance close**（如果宿主显示该预设），或继续用 **Standard** + `/fin-close`。
3. 输入 `/fin-close 2026-11`，或直接说“用 finance-close 技能处理 2026-11 月结”，然后提供 `samples/three-statement.json` 或 `samples/three-statement-imbalanced.json`。
4. 期望行为：先确认主体、币种、期间、容差和输入清单；调用 `fin_statement_check`、`bankrec_match`、`ap_match`、`invoice_dedup` 等已有工具；不平衡样例应给出明确的 `BS_LIABILITIES_TOTAL`/`BS_BALANCE` finding；缺工具时写“未运行”。
5. 只读边界：不记账、不过账、不付款、不报税、不写回 ERP/银行，不生成凭证草稿；例外由财务人员逐条确认。
6. 如果安装了 `dsh-deliverables`，`fin-deliver` 可生成 XLSX/Word/PDF；原始输入保持可编辑、不被覆盖。

`Finance close` 预设只是在宿主已支持的 agent preset 机制里组合既有插件并追加角色约束（`cordis.patch.yml` 的 `preset-finclose`，`id: finclose`），本包不实现 UI，也不新增工具。更多合成样例与验收步骤见 [samples/README.md](samples/README.md)。

## 它做什么

- 锁定主体、币种、期间、容差和输入清单。
- 调用现有工具完成三表勾稽、银行/总账匹配、AP 三单、发票去重与归档。
- 汇总例外、未达、未运行项和缺失材料。
- 通过 `dsh-deliverables` 的 `fin-deliver` 生成 XLSX/Word/PDF；未安装时给出可复核的 Markdown 总结。
- 保留证据路径/哈希，供人工复核。

## 安全、权限与数据

- **skill-only + 既有插件预设**：运行时代码只加载本包 skill、注册命令；预设只组合宿主已有插件，不定义新工具或存储，也没有外部端点。
- **权限**：只读输入；不记账、不过账、不自动付款、不报税、不写回 ERP/银行；实际工具权限由前置包和 DSH 权限模型决定。
- **凭据**：不读取、保存或传递密码、OTP、UKey、验证码、API key。
- **数据**：本包自身不向外发送数据；原始流水、发票和明细不进入模型、日志或截图，只传必要字段、脱敏摘要或工具参数。预设中复用的宿主 web/fs 等工具受 DSH 与 profile 权限控制。
- **遥测**：无。没有统计、分析、崩溃上报或外部端点。

## 边界

- 只读输入；不记账、不过账、不自动付款、不报税、不写回 ERP/银行。
- 不生成凭证草稿，不出审计意见、鉴证或税务结论。
- 不把原始单据/明细发给模型、日志或截图。
- 所有例外由财务人员逐条确认；AI 不签字、不替用户做最终判断。
- 不承诺月结完成、审计通过或税务合规。

## 兼容性与验证

- `engines.node`：`^22.19.0 || >=24.0.0`；`engines.dsh`：覆盖 `0.2.x` 到 `<0.4.0-0`。本机使用 DeepSeek Harness `0.3.0-rc.4`、Node `v24.22.3` 核验；截至 2026-12-19 未发布 `0.3.0` 正式版，因此不声称已验证 `0.3.0` final。
- 2026-12-19：`npm test` **11/11 通过**（skill 加载、frontmatter 边界、命令注册与回退、包元数据）。
- 2026-12-19：在临时 `DSH_HOME` 中安装本包 tarball 并核对 `--dump-config` 插件行；五个 workbench 包均可安装。
- 未在真实财务月结现场运行；`samples/` 是合成样例，不代表审计验证。仓库自带 `scripts/e2e.mjs` 可用于安装链与确定性工具冒烟（需要本机 `dsh` CLI、网络和 `dsh-fin-statement`）。

## License

Apache-2.0
