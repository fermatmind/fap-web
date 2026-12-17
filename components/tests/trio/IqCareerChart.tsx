"use client";

import { iqAnText, type IqAnLocale } from "@/lib/iq/landingAnPreview";
import { useState } from "react";
import styles from "./iq-an-landing.module.css";


export function IqCareerChart({ locale, kind }: { locale: IqAnLocale; kind: "performance" | "outcomes" }) {
  const t = iqAnText(locale);
const studies = {
  performance: {
    title: t("认知能力与工作绩效", "Cognitive ability and job performance", "認知能力與工作績效"),
    context: t("三项研究对总体工作表现的校正相关估计", "Corrected correlations for overall job performance in three studies", "三項研究對總體工作表現的校正相關估計"),
    source: t("Sackett 等（2024）· 三项估计的比较", "Sackett et al. (2024) · Comparing estimates", "Sackett 等（2024）· 三項估計的比較"),
    href: "https://pubmed.ncbi.nlm.nih.gov/38059952/",
    rows: [
      { name: t("1998 年", "1998", "1998 年"), value: 0.51, title: t("Schmidt 与 Hunter 的早期估计", "Schmidt and Hunter’s early estimate", "Schmidt 與 Hunter 的早期估計"), text: t("研究者通常只能看到被录用者的绩效。如果入职者的测验分数相近，观察到的关联就可能偏低。早期汇总对此作了较大幅度的校正。", "Researchers typically see performance only for people hired. Similar scores among hires can weaken the observed relationship. Early reviews made substantial corrections for this restriction.", "研究者通常只能看到被錄用者的績效。如果獲錄取的人測驗分數相近，觀察到的關聯就可能偏低。早期彙整對此作了較大幅度的校正。") },
      { name: t("2022 年", "2022", "2022 年"), value: 0.31, title: t("Sackett 等重新检查校正方法", "Sackett and colleagues revisit the adjustment", "Sackett 等重新檢查校正方法"), text: t("研究者重新分析了以往汇总的 20 世纪数据，发现部分研究对录用筛选影响的校正幅度过大。调整方法后，估计值降至 0.31。", "Reanalyzing 20th-century data, researchers found that some corrections for selection were too large. Revising them brought the estimate to 0.31.", "研究者重新分析了以往彙整的 20 世紀資料，發現部分研究對錄用篩選影響的校正幅度過大。調整方法後，估計值降至 0.31。") },
      { name: t("2024 年", "2024", "2024 年"), value: 0.22, title: t("Sackett 等汇总了 21 世纪的研究", "Sackett and colleagues review 21st-century studies", "Sackett 等彙整了 21 世紀的研究"), text: t("153 个样本共 40,740 人，平均观察相关为 0.16。考虑绩效评分的测量误差，并对预测研究中的人员筛选影响作校正后，平均相关为 0.22。", "Across 153 samples and 40,740 people, the mean observed correlation was 0.16. Adjusting for performance rating error and selection in predictive studies raised it to 0.22.", "153 個樣本共 40,740 人，平均觀察相關為 0.16。考慮績效評分的測量誤差，並對預測研究中的人員篩選影響作校正後，平均相關為 0.22。") },
    ],
  },
  outcomes: {
    title: t("智力与长期职业发展", "Intelligence and career outcomes", "智力與長期職業發展"),
    context: t("同一项纵向研究综述中，三种结果与智力的校正相关", "Corrected correlations for three outcomes in one longitudinal review", "同一份長期追蹤研究的後設分析中，三種結果與智力的校正相關"),
    source: t("Strenze（2007）· 纵向研究元分析，表 1", "Strenze (2007) · Longitudinal meta-analysis, Table 1", "Strenze（2007）· 縱向研究後設分析，表 1"),
    href: "https://doi.org/10.1016/j.intell.2006.09.004",
    rows: [
      { name: t("教育程度", "Education", "教育程度"), value: 0.56, title: t("教育程度指后来接受了多少教育", "How much education did people complete?", "教育程度指後來接受了多少教育"), text: t("研究追踪的是受教育年限或达到的学历层次。0.56 描述早期智力测验成绩与后来教育程度的关联，不能用来推算某次考试的分数。", "Studies tracked years of education or qualifications earned. The 0.56 correlation links earlier intelligence scores to later education. It cannot predict an exam grade.", "研究追蹤的是受教育年限或達到的學歷。0.56 描述早期智力測驗成績與後來教育程度的關聯，不能用來推算某次考試的分數。") },
      { name: t("职业地位", "Job status", "職業地位"), value: 0.45, title: t("职业地位与个人绩效是两个问题", "Occupational status differs from performance", "職業地位與個人工作表現是兩個問題"), text: t("研究按职业类别对应的社会地位来比较。即使两个人从事同一种职业，在各自团队里的工作质量和晋升经历也可能大不相同。", "Studies compared the social standing of occupations. Two people in the same occupation can have very different work quality and promotion histories.", "研究按職業類別對應的社會地位來比較。即使兩個人從事同一種職業，在各自團隊裡的工作品質和晉升經歷也可能大不相同。") },
      { name: t("收入", "Income", "收入"), value: 0.23, title: t("收入与智力的关联有多大？", "How closely is IQ linked to income?", "收入與智力的關聯有多大？"), text: t("在这组研究中，早期智力测验成绩与后来收入的关联弱于与教育程度的关联。即使知道两个人的 IQ 相差 10 分，也无法据此算出两人的工资差额。", "Earlier intelligence scores were less closely associated with earnings than with education. A ten-point IQ gap cannot tell you the difference between two salaries.", "在這組研究中，早期智力測驗成績與後來收入的關聯弱於與教育程度的關聯。即使知道兩個人的 IQ 相差 10 分，也無法據此算出兩人的薪資差距。") },
    ],
  },
} as const;

  const [selected, setSelected] = useState(2);
  const study = studies[kind];
  const current = study.rows[selected];
  const id = "iq-career-" + kind;
  return (
    <figure className={styles.careerChart} aria-labelledby={id}>
      <figcaption id={id}><strong>{study.title}</strong><span>{study.context}</span></figcaption>
      <div role="group" aria-label={study.title}>
        {study.rows.map(({ name, value }, index) => (
          <button type="button" key={name} aria-pressed={index === selected} aria-controls={id + "-detail"}
            aria-label={name + t("，校正相关系数 ", ", corrected correlation ", "，校正相關係數 ") + value.toFixed(2)} onClick={() => setSelected(index)}>
            <span>{name}</span>
            <i aria-hidden="true"><i style={{ width: (value / 0.6) * 100 + "%" }} /></i>
            {" "}<b>{value.toFixed(2)}</b>
          </button>
        ))}
        <div className={styles.careerTicks} aria-hidden="true">
          <div>{["0.00", "0.20", "0.40", "0.60"].map(tick => <span key={tick}>{tick}</span>)}</div>
        </div>
      </div>
      <div id={id + "-detail"} aria-live="polite" aria-atomic="true">
        <strong>{current.title}</strong>
        <p>{current.text}</p>
      </div>
      <a href={study.href}>{study.source}</a>
    </figure>
  );
}
