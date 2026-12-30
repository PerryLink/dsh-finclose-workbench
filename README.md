# dsh-finclose-workbench

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[English](README-en.md)

面向 DeepSeek Harness（DSH）的财务月结工作台（skill-only + 既有插件预设），注册 `finance-close` 技能、`/fin-close` 命令与 `Finance close` 预设，将已安装的财务工具串联为标准化的只读月结核对流程。


### 装完后第一句试试

> 在 Finance close 或 Standard 预设下发送 `/fin-close 2026-11` 启动月结核对流程。

## 简介

`dsh-finclose-workbench` 面向月度结账复核场景，将宿主中已安装的财务插件编排为「范围锁定 → 数据导入 → 三表勾稽 / 银行对账 / AP 三单 / 发票检查 → 例外与未达汇总 → 底稿与证据留痕」的端到端只读流程。本包自身不新增工具、独立存储、网络请求或模型调用，缺少前置工具时明确报告「未运行」，不会用模型心算替代确定性工具。

## 快速上手

1. 安装本工作台及前置财务插件：

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
dsh plugin --profile <name> add dsh-finops-suite
dsh plugin --profile <name> add dsh-fin-statement
dsh plugin --profile <name> add dsh-fin-sources
dsh plugin --profile <name> add dsh-deliverables
```

2. 启动 `dsh web` 或 `dsh tui`，在预设中选择 **Finance close**（或继续在 **Standard** 预设下使用 `/fin-close`）。

3. 在会话中输入：

```text
/fin-close 2026-11
```

> **使用前注意**：本工作台及可选交付包 `dsh-deliverables` 均为**纯技能插件（CLI 安装，Desktop GUI 列表显示 `not-bundle` 属正常现象）**，自身不注册工具；未安装对应前置财务插件的步骤会自动标注“未运行”，不会用模型心算替代核对。

可结合仓库自带的合成样例 `samples/three-statement.json` 与 `samples/three-statement-imbalanced.json` 验证正常勾稽与不平衡检出（如 `BS_LIABILITIES_TOTAL` / `BS_BALANCE`）。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **月结范围锁定**：在核对前明确主体、币种、会计期间、容差与输入文件清单。
- **跨插件确定性编排**：依次调度 `fin_statement_check`、`bankrec_match`、`ap_match`、`invoice_dedup` 等前置工具完成三表勾稽、银行/总账对账、AP 三单匹配与发票查重。
- **例外与缺口集中汇总**：统一归集异常项、未达项、未运行项与缺失材料，并保留证据路径与哈希以便人工复核。
- **可选格式化底稿交付**：安装 `dsh-deliverables` 时通过 `fin-deliver` 导出 XLSX / Word / PDF；未安装时输出可复核的 Markdown 总结，不覆盖原始输入文件。

## 工作原理

插件向 DSH 注册 `finance-close` skill、`/fin-close` 命令，并在 `cordis.patch.yml` 中声明 `preset-finclose`（`id: finclose`，界面预设名 `Finance close`），通过宿主既有 agent preset 机制组合已安装的财务插件并注入只读角色约束。实际计算与核对完全由前置确定性插件执行。

## 命令、工具与界面

插件注册 1 个技能、1 个命令与 1 个预设，不新增工具或自定义 Web UI：

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `finance-close` | 编排月结范围、导入、多工具核对、例外汇总与底稿交付 |
| Command | `/fin-close` | 启动财务月结核对流程（如 `/fin-close 2026-11`） |
| Preset | `Finance close`（`id: finclose`） | 组合宿主既有财务插件与只读角色约束 |

前置依赖与样例说明见 [docs/configuration.md](docs/configuration.md)。

## 配置

本插件不定义 Schemastery `Config` 配置项或独立存储目录。`cordis.patch.yml` 预设组合与前置包列表见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **严格只读边界**：不记账、不过账、不自动付款、不报税、不写回 ERP 或银行系统，不生成会计凭证草稿；所有例外由财务人员逐条确认，AI 不签字也不作最终判断。
- **非审计与合规背书**：不出具审计意见、鉴证或税务结论，不承诺月结完成、审计通过或税务合规。
- **凭据与数据保护**：不接触密码、OTP、UKey、验证码或 API key；本包自身零外联、零遥测，原始单据与明细不进入模型、日志或截图。
- **验证边界**：仓库测试覆盖 skill 加载、frontmatter 边界与命令注册；`samples/` 均为合成样例，未在真实企业月结现场验证。

## 兼容性

<!-- automd:compat -->
Node `^24.22.3 || >=26.13.1` · DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**726**（2026-12-19 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-12-19:2026-12-21/dsh-finclose-workbench)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

纯 ESM 实现，零运行时第三方依赖。

## 扩展与进阶

- **端到端安装链冒烟**：在本机具备 `dsh` CLI 与 `dsh-fin-statement` 时，可运行 `npm run e2e`（`node scripts/e2e.mjs`）验证完整安装链与确定性工具调用。
- **按需裁剪前置包**：若某期仅做三表勾稽，可仅安装 `dsh-fin-statement`，其余环节会自动标注「未运行」。

## FAQ

**缺少某个前置财务插件时，工作台会用大模型代替算账吗？**
不会。`finance-close` 技能会明确将该步骤标注为「未运行」，绝不用模型算术替代确定性工具。

**`Finance close` 预设会修改我的原始 Excel 或发票文件吗？**
不会。所有核对均为只读输入，原始文件保持可编辑且不被覆盖；如需生成交付底稿，会另行输出新文件。

**可以在 Standard 预设下直接使用吗？**
可以。即使不切换到 `Finance close` 预设，也能在 Standard 预设中通过 `/fin-close` 或直接调用 `finance-close` 技能启动流程。

## 生态与互操作

`dsh-finclose-workbench` 是 PerryLink DSH 财务矩阵的月结编排层，与 `dsh-finops-suite`、`dsh-fin-statement`、`dsh-fin-sources`、`dsh-deliverables` 配套使用。完整插件清单见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
npm test
# 或
node --test test/*.test.mjs
```

基于 [Apache-2.0](LICENSE) 许可证发布。本插件为社区作品，与 DeepSeek 官方无关。

<!-- automd:footer -->
<!-- /automd:footer -->
