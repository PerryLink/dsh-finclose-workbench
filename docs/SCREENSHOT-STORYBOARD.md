# dsh-finclose-workbench 截图分镜与采集规划

> 约定：本仓库仅在 `docs/SCREENSHOT-STORYBOARD.md` 中规划真实 1440×900 脱敏截图方案；在真实 PNG 落盘前，不在 11 语 README 中嵌入占位 `<img>`。

## 采集目录与分辨率

- 临时采集目录：`C:\dshcap\dsh-finclose-workbench\`
- 统一分辨率：`1440×900`（PNG，使用仓库自带合成样例 `samples/three-statement.json` 与 `samples/three-statement-imbalanced.json`）

## 分镜清单

| 编号 | 文件名建议 | 场景与画面焦点 | 脱敏要求 |
| --- | --- | --- | --- |
| Shot 1 | `01-preset-and-command.png` | DSH 界面切换至 `Finance close` 预设并发送 `/fin-close 2026-11`，展示月结范围锁定与前置插件状态表 | 使用虚构主体与合成期间数据 |
| Shot 2 | `02-imbalanced-exception-rollup.png` | 跑通合成不平衡三表样例，展示 `BS_LIABILITIES_TOTAL` / `BS_BALANCE` 异常归集与未安装环节「未运行」标注 | 无真实公司名、账户或本机绝对路径 |
| Shot 3 | `03-markdown-workpaper-summary.png` | 最终月结复核底稿与证据哈希清单，展示人工签核确认提示与只读免责声明 | 隐藏本机用户名与环境信息 |
