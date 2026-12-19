# 三表勾稽工作底稿

- 主体：示例制造有限公司（合成）
- 币种：CNY
- 期间：2026-11（共 1 期）
- 容差：1
- 结论：**clean**（errors 0，warnings 0；共执行 14 项检查，全部通过）

> 声明：本工作底稿仅算术勾稽，不是审计意见/税务结论。

## 各期报表数据

### 期间 2026-11

| 报表 | 项目 | 字段 | 金额 |
| --- | --- | --- | ---: |
| 资产负债表 | 货币资金 | balanceSheet.assets.cash | 100 |
| 资产负债表 | 流动资产合计 | balanceSheet.assets.current | 300 |
| 资产负债表 | 非流动资产合计 | balanceSheet.assets.nonCurrent | 700 |
| 资产负债表 | 资产总计 | balanceSheet.assets.total | 1,000 |
| 资产负债表 | 流动负债合计 | balanceSheet.liabilities.current | 200 |
| 资产负债表 | 非流动负债合计 | balanceSheet.liabilities.nonCurrent | 300 |
| 资产负债表 | 负债合计 | balanceSheet.liabilities.total | 500 |
| 资产负债表 | 股本（实收资本） | balanceSheet.equity.shareCapital | 300 |
| 资产负债表 | 留存收益 | balanceSheet.equity.retainedEarnings | 200 |
| 资产负债表 | 其他权益 | balanceSheet.equity.other | 0 |
| 资产负债表 | 所有者权益合计 | balanceSheet.equity.total | 500 |
| 利润表 | 营业收入 | incomeStatement.revenue | 1,000 |
| 利润表 | 营业成本 | incomeStatement.cost | 600 |
| 利润表 | 营业费用 | incomeStatement.operatingExpenses | 200 |
| 利润表 | 营业利润 | incomeStatement.operatingProfit | 200 |
| 利润表 | 营业外收支净额 | incomeStatement.nonOperatingNet | 0 |
| 利润表 | 利润总额 | incomeStatement.profitBeforeTax | 200 |
| 利润表 | 所得税费用 | incomeStatement.incomeTax | 50 |
| 利润表 | 净利润 | incomeStatement.netProfit | 150 |
| 现金流量表 | 经营活动现金流量净额 | cashFlow.operating | 150 |
| 现金流量表 | 投资活动现金流量净额 | cashFlow.investing | -50 |
| 现金流量表 | 筹资活动现金流量净额 | cashFlow.financing | 0 |
| 现金流量表 | 现金净增加额 | cashFlow.netIncrease | 100 |
| 现金流量表 | 期初现金余额 | cashFlow.beginningCash | 0 |
| 现金流量表 | 期末现金余额 | cashFlow.endingCash | 100 |

## 留存收益滚动表（equityRollforward → 最后一期 2026-11）

| 项目 | 字段 | 金额 |
| --- | --- | ---: |
| 期初留存收益 | equityRollforward.beginningRetainedEarnings | 50 |
| 净利润 | equityRollforward.netProfit | 150 |
| 股利分配 | equityRollforward.dividends | 0 |
| 其他计提/调整 | equityRollforward.otherAppropriations | 0 |
| 期末留存收益 | equityRollforward.endingRetainedEarnings | 200 |

> 注：dividends 与 otherAppropriations 在滚动等式中作为减项；负值表示冲回或增加。

## 失败项

未发现勾稽差异（共执行 14 项检查，0 error、0 warning）。

## 声明与局限

- 本工作底稿仅算术勾稽，不是审计意见/税务结论；不执行审计、审阅或税务鉴证程序。
- 数据完全来自调用方输入；未执行函证、监盘、凭证抽查等程序，未验证输入的真实性与完整性。
- 不做货币换算；不同币种的数据不可直接相加或比较。
- 不做会计准则（如 IFRS / 中国企业会计准则）解释、科目重分类、合并抵销或披露完整性判断。
- 未检查项：期初留存收益与上一期期末留存收益的衔接、现金流量表补充资料（MVP 范围外）。
