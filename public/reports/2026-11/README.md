# 2026 年 11 月费马测试公开汇总数据 | November 2026 FermatMind aggregate data

**数据包版本 / Dataset version** — `fermatmind-nov-2026-v2`

[CSV 汇总数据 / Download CSV](./fermatmind-2026-11-public-data.csv) · [中文研究稿](https://fermatmind.com/zh/articles/career-interests-and-depth-november-2026) · [English report](https://fermatmind.com/en/articles/career-interests-and-depth-november-2026)

## 口径 | Scope

北京时间 UTC+8。11 月 1–30 日完整自然月，历史对照为 10 月 1–31 日。成功作答按同一尝试、同一个有效结果计算日计一次。时段统计使用该队列的提交时间。月度记录允许同一人多次贡献。范围为费马平台自愿访问，自选题本及入口供给会影响结果。在 `form_volume` 的同测评长短题本比较中，只有 MBTI 93/144 两版都覆盖 11 月全部 30 天。RIASEC 140、BIG5 120、ENNEAGRAM 144、IQ_RAVEN 40 仅覆盖月内部分日期。不同覆盖期的记录占比不能用来判断用户题本偏好。四分位使用最近秩，时长保留 30 秒至 120 分钟。各量尺均值按题本分别保留。

Dates use Beijing time (UTC+8). November includes all 30 days, and the October comparison includes all 31. Each qualified attempt contributes at most one record per valid-result date. Rhythm statistics instead use the cohort’s submission time. A person may contribute multiple records. The dataset reflects voluntary platform use and the availability of different forms. In the `form_volume` series, MBTI 93/144 is the only short/long pair with successful records on all 30 days for both forms. RIASEC 140, BIG5 120, ENNEAGRAM 144 and IQ_RAVEN 40 had records on only some days. These shares do not measure visitor preferences across forms with different coverage. Duration quartiles use the nearest rank and include durations from 30 seconds through 120 minutes. Scale means are form-specific.

## 字段字典 | Fields

| Column | 中文 | English |
|---|---|---|
| dataset_version | 汇总快照版本 | Frozen aggregate version |
| period | 北京时间业务月份 | Beijing-time calendar month |
| series | 分析系列 | Metric family |
| assessment | 测评或组合代码 | Assessment or assessment-group code |
| form_items | 题目数；空白代表跨题本或不适用 | Item count; blank when pooled or not applicable |
| group | 分组标签；时段为左闭右开 | Group label; time windows are start-inclusive and end-exclusive, e.g., [22:00, 02:00) |
| statistic | 条数、占比、日均、均值或分位 | Count, share, daily average, mean or quantile |
| value | 依 unit 定义的数值 | Numeric value interpreted with unit |
| unit | 条数、百分比、时长毫秒或原有量尺 | Records, percent, milliseconds or form scale points |
| group_records | 支撑该行的成功作答日记录数 | Successful attempt-day records contributing to the row |
| reference_records | 比例的分母，或给子样本提供上下文的母组记录数 | Share denominator or parent count for context |

测评代码 / Assessment codes — RIASEC = 霍兰德职业兴趣 / career interests · MBTI = MBTI 风格 / MBTI-style · ENNEAGRAM = 九型 / Enneagram · IQ_RAVEN = 原创矩阵推理产品族 / matrix reasoning family · BIG5_OCEAN = 大五 / Big Five · EQ_60 = 情绪能力自评 / emotional skills self-report. SELF_EXPLORATION = MBTI、九型、大五与 EQ。ALL_SIX = 上述六测 / all six assessments.

RIASEC 的字母依次为 R 现实、I 研究、A 艺术、S 社会、E 企业、C 常规。EQ 维度为 SA 自我觉察、ER 情绪调节、EM 共情、RM 关系管理，按应答范围换算至 0–100。大五 O/C/E/A/N 分别为开放性、尽责性、外向性、宜人性和神经质，采用 1–5 题内均分。

RIASEC letters expand to Realistic, Investigative, Artistic, Social, Enterprising and Conventional. EQ uses SA self-awareness, ER emotion regulation, EM empathy and RM relationship management, transformed to the 0–100 range of possible responses. O/C/E/A/N denote Openness, Conscientiousness, Extraversion, Agreeableness and Neuroticism on the 1–5 response scale.

九型人格的 `T1–T9` 表示第 1 至第 9 型第一主型候选，合并两个题本的记录。所有百分点差都以未舍入的比例相减，再对差值舍入。

In the Enneagram series, `T1–T9` denote the leading type candidates numbered 1 through 9, pooled across the two forms. Percentage-point differences are calculated from unrounded shares, then rounded for display.

每行支撑数至少 10，零记录题本已移除。相同分组可能同时出现条数与占比行，不应累加。较少见的三字母代码合并为 Other。EQ 60 四维均值来自同一组 311 条平台自评记录。每维 15 题，按该维应答范围换算至 0–100。最高与最低的差以原始均值计算，再取两位小数。小时为整点起算，日均按该类日期真实天数计算。

Every row has at least 10 contributing records. Forms with zero records are excluded. Counts and shares for a group can appear on separate rows and should not be added. Holland codes outside the top ten are pooled into Other. All four EQ 60 means use the same 311 self-report records. Each 15-item dimension is rescaled to 0–100. The gap is calculated before rounding the means. Hourly bins start at the stated hour. Daily averages use the calendar-day count in the named day class.

## 新增分析系列 | Added series

| Series | 中文定义 | English definition |
|---|---|---|
| `assessment_duration` | 其余五项测评的全题本合并样本，仅提供合格耗时 `retained` 的 P25、中位数及 P75（毫秒）。分母为该项成功记录总量。 | P25, median, and P75 in milliseconds among retained eligible durations pooled across forms of the other five assessments. Reference counts are all successful records for that assessment. |
| `holland_hexagon_consistency` | 按前两字母划分最短距离 1／2／3，并分别统计前三位是否含 R+S、A+C、I+E。条数及占比均用 9,795 条作分母。 | Classifies the first two letters by shortest distance (1, 2, or 3) and separately counts top-three co-occurrence for R+S, A+C, and I+E. All shares use 9,795 records. |
| `enneagram_triad` | 105／144 两版的首位候选重分，分别按霍尼社交组及三中心归类。每种分组各以 816 条为分母。 | Regroups the pooled first candidates on the 105- and 144-item forms by Hornevian stance and by center. Both partitions use 816 records. |
| `submission_day_window` | 北京时间提交日期分工作日和周末，再分 09:00–18:00、18:00–22:00、22:00–次日 02:00、02:00–09:00。占比分母为同测评组同类日期的总量。 | Crosses weekday or weekend with four Beijing-time submission windows. Each share uses the same assessment group and day class as its denominator. |

霍兰德按 R–I–A–S–E–C 环序计算较短边数。距离 1 为相邻，2 为隔一维，3 为正对角。前三位共现独立于前二距离分组。对应 `group` 为 `adjacent_distance_1`、`alternate_distance_2`、`opposite_distance_3` 和 `top3_contains_...`。公开表保留前十单列与合并尾部，不能从合并尾部重建报告中的完整分布熵。

For the Holland hexagon, distance is the shortest number of edges along R–I–A–S–E–C. Distance 1 is adjacent, 2 has one intervening vertex, and 3 is opposite. Top-three co-occurrence is a separate calculation. The public dataset pools the tail of the three-letter distribution; that tail bucket cannot reproduce the report’s full-frequency entropy calculation.

霍尼社交组为 `withdrawn_4_5_9`（退缩／内省）、`compliant_1_2_6`（依从／合作）和 `assertive_3_7_8`（进取／主导）。中心分组为 `head_5_6_7`（头脑）、`heart_2_3_4`（情感）和 `gut_8_9_1`（本能）。实际组名分别加 `hornevian_` 与 `center_`；两种分法各自合计，同一批记录不应重复相加。

The Hornevian groups are 4/5/9 (withdrawn), 1/2/6 (compliant), and 3/7/8 (assertive). Centers are 5/6/7 (head), 2/3/4 (heart), and 8/9/1 (body). Their keys begin with `hornevian_` and `center_`, respectively. Treat each partition as a separate view of the same records.

日类采用周一至周五及周六至周日。深夜合并 22、23、00、01 四个小时，午夜后仍按各记录自身的北京时间日期归类。原有 `mbti_duration` 对两种 MBTI 风格题本分别报告，新耗时系列仅提供保留样本的分位。

Weekdays are Monday through Friday. Late night combines the hours beginning at 22:00, 23:00, 00:00, and 01:00; after midnight the submission retains its own Beijing calendar date. The existing `mbti_duration` series keeps results separate by form. The new duration series contains only retained-sample quantiles.

## 署名和再利用 | Attribution and reuse

公开汇总数据采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 许可。转载或派生分析请保留作者、数据包名称、版本和许可，并标示所作修改。

The public aggregate dataset is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the creator, dataset, version and license, and note any changes.

> 费马测试编辑部。《费马测试 2026 年 11 月公开测评汇总》，fermatmind-nov-2026-v2，fermatmind.com，CC BY 4.0。

> FermatMind Editorial. *FermatMind Public Assessment Records, November 2026*, fermatmind-nov-2026-v2. fermatmind.com. CC BY 4.0.

## Freeze and version / 冻结与版本

**冻结、来源与版本。** 本报告使用2026年12月2日14:20–14:25（北京时间）取得的安全聚合，公开数据包为 `fermatmind-nov-2026-v2`，统计来源版本为 `access_test_statistics.v1`；2026年12月3日只读复核六测总量与各测评条数均未变。完整30个自然日不代表已取得独立的迟到数据最终水位，回补终结状态仍为未知。资格标记通过不等于所有QA、机器人或异常作答均已识别排除；完整心理测量作答质量筛查的覆盖仍为未知，逐条记录的完整计分版本归属亦未核实。本文保留11月当时题本和计分版本的历史记录；12月3日MBTI两题本计分极性及原创矩阵30题的一题答案键已修正，历史结果未在本报告重算。本文不发布MBTI类型分布，也不以11月成绩推断修复版的表现。所有题本构成、耗时和其他量尺统计仅解释本期冻结队列。

**Freeze, provenance and version boundary.** The safe aggregates were extracted on 2 December 2026, 14:20–14:25 Beijing time. The public dataset is `fermatmind-nov-2026-v2`; the statistics source version is `access_test_statistics.v1`. A read-only check on 3 December confirmed unchanged totals for all six assessments. All 30 calendar days are represented, but an independent final watermark for late-arriving data remains unknown. Passing the recorded eligibility flag does not establish that every QA, bot or anomalous response was removed. Complete psychometric response-quality screening coverage and exact per-record scoring-version attribution remain unknown. These are historical November records under the forms and scoring then in use. On 3 December, scoring polarity for both MBTI-style forms and one answer key in the original 30-item matrix form were corrected. Historical results have not been recalculated for this report. No MBTI type distribution is published, and November scores do not describe performance under the corrected release. Form shares, durations and other scale summaries apply only to this frozen cohort.
