<div align="center">

# dsh-finclose-workbench

**面向 DSH 0.4.x 的只读财务月结编排工作台与预设插件**

DSH 0.4.x · v0.1.6 · Skill + Preset · 零配置

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-finclose-workbench`（Cordis ID：`perrylink-finclose-workbench`）面向财务月结复核场景，向 DSH 注册 `finance-close` 技能、`/fin-close` 命令与 `Finance close` 预设（`id: finclose`），按「范围锁定 → 数据导入 → 三表勾稽 / 银行对账 / AP 三单 / 发票查重 → 例外汇总 → 底稿与证据留痕」编排已安装的确定性财务插件，缺项明确标注「未运行」，绝不用模型心算替代核对。

## 核心能力

- **月结范围锁定**：在核对前锁定主体、币种、会计期间、容差与输入文件清单。
- **跨插件确定性编排**：依次调度 `fin_statement_check`、`bankrec_match`、`ap_match`、`invoice_dedup` 等宿主已安装前置工具；未安装对应插件的步骤自动标注「未运行」。
- **例外与未达集中归集**：统一汇总差异项、未达项、未运行项与缺失材料，并保留证据路径与哈希供财务人员人工复核。
- **非破坏式底稿交付**：安装 `dsh-deliverables` 时可通过 `fin-deliver` 导出 XLSX / Word / PDF，未安装时输出可复核的 Markdown 总结，绝不覆盖原始单据。

## 入口一览

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Skill | `finance-close` | 编排月结范围、导入、多工具确定性核对、例外汇总与底稿交付。 |
| Command | `/fin-close` | 启动指定期间的财务月结核对流程（如 `/fin-close 2026-11`）。 |
| Preset | `Finance close`（`id: finclose`） | 组合宿主既有财务插件并注入严格只读角色约束。 |

## 安装

环境要求：DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`，Node.js `^24.22.3 || >=26.13.1`（纯 ESM，零运行时依赖）。

```bash
dsh plugin --profile <name> add dsh-finclose-workbench
```

可按需搭配 `dsh-finops-suite`、`dsh-fin-statement`、`dsh-fin-sources`、`dsh-deliverables`，并可结合仓库自带合成样例 `samples/three-statement.json` 与 `samples/three-statement-imbalanced.json` 验证正常勾稽与不平衡检出。

## 配置说明

本插件采用零配置设计，不定义 Schemastery `Config` 配置项或独立存储目录。`cordis.patch.yml` 预设组合与前置包说明详见 [docs/configuration.md](docs/configuration.md)。

## 安全与隐私边界

- **严格只读边界**：不记账、不过账、不自动付款、不报税、不写回 ERP 或银行系统，不生成凭证草稿；所有例外由财务人员逐条确认，AI 不签字也不作最终判断。
- **非审计与合规背书**：不出具审计意见、鉴证或税务结论，不承诺月结完成或审计通过。
- **零凭据与零外联**：不接触密码、OTP、UKey、验证码或 API key；本包自身零外联、零遥测，原始单据明细不进入模型、日志或截图。

## 文档与许可证

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Brief: [docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与采集规划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 详细配置与家族生态：[docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- 许可证：Apache-2.0，见 [LICENSE](LICENSE)
