import { landingPortraits } from "@/content/tests/iq-master/entries/media";
import { iqAnText } from "@/lib/iq/landingAnPreview";
import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  globalHistoryAtlasPath,
  globalHistoryResultPath,
} from "@/lib/entertainment/global-history/config";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import { getCoxEstimate } from "@/lib/entertainment/global-history/result-v2";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { iqGuideSources } from "@/lib/tests/iqLandingGuide";
import { IqScoreExplorer } from "./IqScoreExplorer";
import styles from "./trio-landing.module.css";

export const iqResultHeading = {
  zh: "智商测试能告诉你什么？",
  "zh-TW": "智商測驗能告訴你什麼？",
  en: "What can an IQ test tell you?",
} as const;

const scoreNotes = {
  zh: {
    title: "IQ 分数区间怎么看？",
    intro: "正式智力测验使用适用的常模解释成绩。以平均值 100、标准差 15 的常见 IQ 量尺为例，正态模型下，约 68% 的分数位于 85 至 115，约 95% 位于 70 至 130。",
    ranges: [
      ["130 及以上", "至少高于均值两个标准差，位于模型的高分尾部。"],
      ["120–129", "比均值高约 1.3 至不到 2 个标准差。"],
      ["110–119", "高于均值，包含高出约一个标准差的 115 分。"],
      ["90–109", "覆盖量尺的中心 100，模型中约一半的分数落在这一段。"],
      ["80–89", "低于均值，包含低约一个标准差的 85 分。"],
      ["低于 80", "位于模型低分一侧。单项分数和置信区间会影响正式报告的解释。"],
    ],
    limit: "下列百分比是理论分布中各区间的占比。解读正式报告时，先看采用的常模和分数的置信区间。费马 52 题版的答对题数与正确率无法换算到这张表。",
    source: "查阅教科书中的 IQ 量尺示例",
  },
  "zh-TW": {
    title: "IQ 分數區間怎麼看？",
    intro: "正式智力測驗會用適用的常模解釋成績。以平均數 100、標準差 15 的常見 IQ 量尺為例，在常態模型下，約 68% 的分數落在 85 至 115，約 95% 落在 70 至 130。",
    ranges: [
      ["130 及以上", "至少高於平均數兩個標準差，位於模型的高分尾端。"],
      ["120–129", "比平均數高約 1.3 至不到 2 個標準差。"],
      ["110–119", "高於平均數，包含高出約一個標準差的 115 分。"],
      ["90–109", "涵蓋量尺的中心 100，模型中約一半的分數落在這段。"],
      ["80–89", "低於平均數，包含低約一個標準差的 85 分。"],
      ["低於 80", "位於模型低分的一側。單項分數及信賴區間會影響正式報告的解讀。"],
    ],
    limit: "下列百分比是理論分布中各區間的占比。閱讀正式報告時，先看採用的常模與分數的信賴區間。費馬 52 題版的答對題數與答對率無法換算到這張表。",
    source: "查閱教科書中的 IQ 量尺範例",
  },
  en: {
    title: "What do IQ score ranges mean?",
    intro: "A standardized IQ test interprets scores against a reference group. On a common IQ scale with a mean of 100 and a standard deviation of 15, a normal model places about 68% of scores between 85 and 115 and about 95% between 70 and 130.",
    ranges: [
      ["130 or above", "At least two standard deviations above the mean, in the upper tail."],
      ["120–129", "About 1.3 to just under two standard deviations above the mean."],
      ["110–119", "Above the mean, including 115, one standard deviation above it."],
      ["90–109", "Includes the center at 100. About half the modeled scores fall in this band."],
      ["80–89", "Below the mean, including 85, one standard deviation below it."],
      ["Below 80", "On the lower side of the model. Subtest results and the confidence interval matter when interpreting a formal report."],
    ],
    limit: "The percentages below show each band’s share of the theoretical distribution. For an actual report, check the test’s reference group and the score’s confidence interval. FermatMind’s 52-question count and accuracy cannot be converted using this table.",
    source: "See the textbook example of the IQ scale",
  },
} as const;

// Continuous normal model. Cut points 80, 90, 110, 120, 130. Round only after subtracting CDFs.
// 03 分数区间与结果解读（旗舰落地页 Skill → chapters.md）。
// 02 已解释量尺。先给读图条件，再查分，最后用 110 分区分模型百分位与同龄人排名。
// 答案、限制、样张和计分入口常显，只有复算与来源折叠。各段按连续边界独立舍入。
// 此处与 ranges 同为降序，先配对再整体反转，避免卡片和曲线的升序索引错位。
const scoreShares = ["2.3%", "6.8%", "16.1%", "49.5%", "16.1%", "9.1%"] as const;

const historyNotes = {
  zh: {
    title: "历史名人的 IQ 数字从哪里来？",
    intro: "凯瑟琳·考克斯在 1926 年根据传记回溯估算历史人物的智力。她先看截至 17 岁的资料，再加入 17 至 26 岁的资料另作估算。下面是同一人物在原表中的两阶段修正估值，无法视为实测 IQ。",
    early: "截至 17 岁资料",
    later: "加入 17–26 岁资料",
    atlas: "查看 301 位人物及原表出处",
  },
  "zh-TW": {
    title: "歷史名人的 IQ 數字從哪裡來？",
    intro: "凱瑟琳·考克斯在 1926 年根據傳記回溯估算歷史人物的智力。她先看截至 17 歲的資料，再加入 17 至 26 歲的資料另作估算。下方列出同一人物在原表中的兩階段修正估值，無法視為實測 IQ。",
    early: "截至 17 歲資料",
    later: "加入 17–26 歲資料",
    atlas: "查看 301 位人物與原表出處",
  },
  en: {
    title: "Where do famous people’s IQ estimates come from?",
    intro: "In 1926, Catherine Cox used biographies to estimate the intelligence of historical figures. She first used records through age 17 and then added evidence from ages 17 to 26. The cards show her corrected estimates for the two stages. The figures did not take a modern IQ test for the study.",
    early: "Through age 17",
    later: "Adds ages 17–26",
    atlas: "Explore all 301 figures and the original tables",
  },
} as const;

const figures = [
  { id: "isaac-newton", traditionalName: "艾薩克·牛頓" },
  { id: "leonardo-da-vinci", traditionalName: "李奧納多·達文西" },
  { id: "wolfgang-amadeus-mozart", traditionalName: "莫札特" },
  { id: "galileo-galilei", traditionalName: "伽利略" },
  { id: "charles-darwin", traditionalName: "查爾斯·達爾文" },
  { id: "benjamin-franklin", traditionalName: "班傑明·富蘭克林" },
  { id: "ludwig-van-beethoven", traditionalName: "路德維希·范·貝多芬" },
  { id: "rene-descartes", traditionalName: "勒內·笛卡兒" },
] as const;

export function IqLandingReading({ part, locale, scoreIntro, scoreExplanations, historyIntro, historyNarrative, historyNavigation }: {
  locale: DisplayLocale;
  part?: "score" | "history";
  scoreIntro?: ReactNode;
  scoreExplanations?: Readonly<Record<string, string>>;
  historyIntro?: ReactNode;
  historyNarrative?: ReactNode;
  historyNavigation?: ReactNode;
}) {
  const t = iqAnText(locale);
  const score = scoreNotes[locale];
  const showGuide = Boolean(scoreExplanations);
  const history = historyNotes[locale];

  return <>
    {part !== "history" && <section className={styles.insight} id="iq-score-ranges" aria-labelledby="iq-score-ranges-heading">
      <div className={`${styles.wrap} ${styles.section}`}>
        {scoreIntro}
        <h2 id="iq-score-ranges-heading">{score.title}</h2>
        {showGuide ? (
          <>
            <p className={styles.lead}>{t("以平均分 100、标准差 15 的正态模型为例，约 68% 的 IQ 分数在 85–115 之间，约 95% 在 70–130 之间。图中显示有多少分数低于所选分数，卡片列出每个区间的占比。两者都按理论分布计算，不能当作费马用户的实际排名。", "In a normal distribution with a mean of 100 and a standard deviation of 15, about 68% of IQ scores fall between 85 and 115, and 95% between 70 and 130. The chart shows the percentage below your selected score. Each card shows the percentage within a range. Both percentages come from the model. They can’t tell you how you rank among FermatMind users.", "以平均分 100、標準差 15 的常態模型為例，約 68% 的 IQ 分數在 85–115 之間，約 95% 在 70–130 之間。圖中顯示有多少分數低於所選分數，卡片列出每個區間的佔比。兩者都按理論分布計算，不能當作費馬使用者的實際排名。")}</p>
            <IqScoreExplorer locale={locale} bands={score.ranges.map(([label, fallback], index) => ({
              label, share: scoreShares[index], meaning: scoreExplanations?.[label] ?? fallback,
            })).reverse()} />
          </>
        ) : (
          <>
            <p className={styles.lead}>{score.intro}</p>
            <p className={styles.lead}>{score.limit}</p>
          </>
        )}
        {!showGuide && <dl className={styles.iqScoreBands}>
          {score.ranges.map(([range, meaning], index) => <div key={range} data-central-band={index === 3 || undefined}>
            <dt>{range}</dt>
            <dd className={styles.iqBandShare}>
              {scoreShares[index]}
            </dd>
            <dd className={styles.iqBandMeaning}>{scoreExplanations?.[range] ?? meaning}</dd>
          </div>)}
        </dl>}
        {showGuide ? (
          <div data-score-reading="">
            <h3>{t("IQ 110 分，代表超过了 75% 的同龄人吗？", "Does an IQ of 110 put me at the 75th percentile for my age?", "IQ 110 分就代表在同齡人中約為 PR 75 嗎？")}</h3>
            <p><strong>{t("单看 110 分，还不能确定同龄人排名。", "You need a comparison group to answer that. ", "單看 110 分，還無法確定你在同齡人中的百分等級。")}</strong>{t("在平均分为 100、标准差为 15 的正态模型中，IQ 110 分约在第 75 百分位。想知道自己与同龄人相比表现如何，可以在正式测验报告中查找对应年龄组的「百分位」（PR）。", "In the model above, about 74.8% of scores fall below 110. To see how you compare with people your age, look for a percentile rank (PR) based on your age group in a standardized test report.", "在平均分為 100、標準差為 15 的常態模型中，IQ 110 分大約落在第 75 百分位。想知道自己與同齡者相比表現如何，可以在正式測驗報告中查詢對應年齡組的「百分等級」（PR）。")}</p>
            <p><Link href={`/${locale}/reports/samples/iq52`}>{t("费马报告样张", "The sample report", "費馬報告範例")}</Link>{t("中的 110 分来自", " shows 110 based on our ", "中的 110 分來自 ")}<a href="#iq52-scoring-formulas">{t("52 题计分模型", "52-item model", "52 題計分模型")}</a>{t("。费马目前没有公开的同龄人常模。读这份报告时，可以对照各题型的答对题数和总题数，看看自己在哪类任务上表现更好。", ". FermatMind has no published age norms. To find your stronger areas, compare the number you got right with the total for each type of task.", "。費馬目前沒有公開的同齡常模。讀這份報告時，可以對照各題型的答對題數和總題數，看看自己在哪類任務上表現更好。")}</p>
            <details>
              <summary>{t("百分位和区间占比怎么算？查看计算方法与来源", "How percentiles and band shares are calculated", "百分等級和區間佔比怎麼算？查看計算方法與來源")}</summary>
              <p>{t("以 110 分为例，曲线下方 110 分左侧的面积约占 74.8%，而从 110 分到不足 120 分的面积约占 16.1%。前者告诉你有多少分数低于 110，后者告诉你有多少分数落在 110–119 这一段。", "About 74.8% of the area under the curve lies below 110. About 16.1% lies from 110 up to 120. One is cumulative, the other covers just the 110–119 band.", "以 110 分為例，曲線下方 110 分左側的面積約佔 74.8%，而從 110 分到不足 120 分的面積約佔 16.1%。前者告訴你有多少分數低於 110，後者告訴你有多少分數落在 110–119 這一段。")}</p>
              <p>{t("图中按整数标注区间，按连续分布计算面积。两端的占比也包含图外的分数。各段分别四舍五入，合计可能略高于或低于 100%。", "Labels use whole scores. Areas use the continuous distribution and include both tails beyond the plot. Rounding can make the total differ slightly from 100%.", "圖中按整數標註區間，按連續分布計算面積。兩端的佔比也包含圖外的分數。各段分別四捨五入，合計可能略高於或低於 100%。")}</p>
              <p>{t("年龄常模、百分位与置信区间见", "For age norms, percentile ranks and confidence intervals see ", "年齡常模、百分等級與信賴區間見")}<a href="https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/wisc-v/wisc-v-interpretive-report.pdf#page=3">{t("培生 WISC-V 报告示例（第 3 页）", "Pearson’s WISC-V sample report (p. 3)", "培生 WISC-V 報告範例（第 3 頁）")}</a>{t("。区间占比由费马按", ". FermatMind calculates band shares using ", "。區間佔比由費馬按")}<a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda3671.htm">{t("美国国家标准与技术研究院（NIST）的正态分布计算方法", "NIST’s normal distribution method", "美國國家標準與技術研究院（NIST）的常態分布計算方法")}</a>{t("推算。", ".", "推算。")}</p>
            </details>
          </div>
        ) : <a className={styles.detailLink} href={iqGuideSources.scale}>{score.source}</a>}
      </div>
    </section>}
    {part !== "score" && <section className={`${styles.wrap} ${styles.section}`} id="iq-historical-estimates" aria-labelledby="iq-historical-estimates-heading" data-paired-estimates={Boolean(historyNarrative) || undefined}>
      {historyIntro}
      <h2 id="iq-historical-estimates-heading">{historyNarrative ? t("历史名人的智商有多高？", "What were the estimated IQs of famous people?", "歷史名人的智商有多高？") : history.title}</h2>
      {historyNarrative ?? <p className={styles.lead}>{history.intro}</p>}
      <div className={styles.iqFigureGrid}>
        {figures.map(({ id, traditionalName }) => {
          const person = findHistoryPerson(id);
          const estimate = getCoxEstimate(id);
          if (!person || !estimate) return null;
          const name = locale === "zh-TW" ? traditionalName : person.name[locale];
          const headingId = `iq-history-${id}`;
          return <article key={id} className={styles.iqFigureCard}>
            <Link href={globalHistoryResultPath(locale, id)} prefetch={false} aria-labelledby={headingId} aria-describedby={historyNarrative ? `${headingId}-estimate` : undefined}>
              <div className={styles.iqFigurePortrait}>
                <Image src={landingPortraits.history.src(id)} alt={landingPortraits.history.alt} width={96} height={96} sizes="(max-width: 740px) 72px, 96px" />
              </div>
              <h3 id={headingId}>{name}</h3>
              {historyNarrative ? <p id={`${headingId}-estimate`} data-cox-estimate>
                <strong>IQ {estimate.youth_corrected}</strong>
                <span>{t("历史估值", "Historical estimate", "歷史估值")}</span>
              </p> : <dl className={styles.iqEstimateRows}>
                <div><dt>{history.early}</dt><dd>{estimate.childhood_corrected}</dd></div>
                <div><dt>{history.later}</dt><dd>{estimate.youth_corrected}</dd></div>
              </dl>}
            </Link>
          </article>;
        })}
      </div>
      {historyNavigation ?? <Link className={styles.detailLink} href={globalHistoryAtlasPath(locale, "cox-1926")} prefetch={false}>{history.atlas}</Link>}
    </section>}
  </>;
}
