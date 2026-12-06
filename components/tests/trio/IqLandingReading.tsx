import Image from "next/image";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  globalHistoryAtlasPath,
  globalHistoryPortraitPath,
  globalHistoryResultPath,
} from "@/lib/entertainment/global-history/config";
import { findHistoryPerson } from "@/lib/entertainment/global-history/people";
import { getCoxEstimate } from "@/lib/entertainment/global-history/result-v2";
import type { DisplayLocale } from "@/lib/i18n/locales";
import { iqGuideSources } from "@/lib/tests/iqLandingGuide";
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

export function IqLandingReading({ locale, scoreIntro, scoreExplanations, historyIntro, historyNarrative }: {
  locale: DisplayLocale;
  scoreIntro?: ReactNode;
  scoreExplanations?: Readonly<Record<string, string>>;
  historyIntro?: ReactNode;
  historyNarrative?: ReactNode;
}) {
  const score = scoreNotes[locale];
  const history = historyNotes[locale];

  return <>
    <section className={styles.insight} id="iq-score-ranges" aria-labelledby="iq-score-ranges-heading">
      <div className={`${styles.wrap} ${styles.section}`}>
        {scoreIntro}
        <h2 id="iq-score-ranges-heading">{score.title}</h2>
        <p className={styles.lead}>{score.intro}</p>
        <p className={styles.lead}>{score.limit}</p>
        <dl className={styles.iqScoreBands}>
          {score.ranges.map(([range, meaning], index) => <div key={range} data-central-band={index === 3 || undefined}>
            <dt>{range}</dt>
            <dd className={styles.iqBandShare}>{scoreShares[index]}</dd>
            <dd className={styles.iqBandMeaning}>{scoreExplanations?.[range] ?? meaning}</dd>
          </div>)}
        </dl>
        <a className={styles.detailLink} href={iqGuideSources.scale}>{score.source}</a>
      </div>
    </section>
    <section className={`${styles.wrap} ${styles.section}`} id="iq-historical-estimates" aria-labelledby="iq-historical-estimates-heading" data-paired-estimates={Boolean(historyNarrative) || undefined}>
      {historyIntro}
      <h2 id="iq-historical-estimates-heading">{history.title}</h2>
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
                <Image src={globalHistoryPortraitPath(id)} alt="" width={96} height={96} sizes="(max-width: 740px) 72px, 96px" />
              </div>
              <h3 id={headingId}>{name}</h3>
              {historyNarrative ? <p id={`${headingId}-estimate`} data-estimate-pair>
                <strong>{estimate.childhood_corrected}～{estimate.youth_corrected}</strong>
                <span>{locale === "en" ? "Cox’s two corrected estimates" : locale === "zh-TW" ? "考克斯兩階段修正估值" : "考克斯两阶段修正估值"}</span>
              </p> : <dl className={styles.iqEstimateRows}>
                <div><dt>{history.early}</dt><dd>{estimate.childhood_corrected}</dd></div>
                <div><dt>{history.later}</dt><dd>{estimate.youth_corrected}</dd></div>
              </dl>}
            </Link>
          </article>;
        })}
      </div>
      <Link className={styles.detailLink} href={globalHistoryAtlasPath(locale, "cox-1926")} prefetch={false}>{history.atlas}</Link>
    </section>
  </>;
}
