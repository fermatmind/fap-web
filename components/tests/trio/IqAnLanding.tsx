import {targets} from "../decision/targets";
import {iqLayout} from "../master/catalog";
import labels from "@/content/tests/iq-master/layout.zh.json";
import {MasterSection as Section,MasterQuestions,MasterFinish,CoreMasterOpening} from "../master/CoreMasterShell";
import Link from "next/link";
import type { ReactNode } from "react";
import { globalHistoryAtlasPath } from "@/lib/entertainment/global-history/config";
import { LibraryBig, Shapes, ChartSpline, Timer, Award, Microscope, ArrowRight, BadgeCheck, ClipboardList, BookOpenText, Check, ChartNoAxesColumnIncreasing, Puzzle } from "lucide-react";
import { iqAnNavigation, localizedIqAnScoreExplanations, iqAnText, localizedIqAnFaq, type IqAnLocale, type IqAnText } from "@/lib/iq/landingAnPreview";
import { iqFiveReferenceRows } from "@/lib/iq/landingFivePreview";
import { iqGuideSources } from "@/lib/tests/iqLandingGuide";
import { buildIqMixed52Example } from "@/lib/iq/resultPreviewSamples";
import { buildIqResultPresentation } from "@/lib/iq/presentation";
import { IqDistribution } from "./IqReadingCharts";
import { IqClassicTests } from "./IqClassicTests";
import { IqReportPairs } from "./IqReportPairs";
import { IqCareerChart } from "./IqCareerChart";
import { IqAbilityMap } from "./IqAbilityMap";
import { IqTaskProfile } from "./IqTaskProfile";
import { IqAccuracyExample } from "./IqAccuracyExample";
import { IqPracticePattern } from "./IqPracticePattern";
import { IqInlineStart } from "./IqInlineStart";
import { IqLandingReading } from "./IqLandingReading";
import { IqSampleFigure } from "../flagship/sections/IqSampleFigure";
import styles from "./iq-an-landing.module.css";

const scoreShares = (t: IqAnText) => [
  [t("130 及以上", "130 and above", "130 以上"), 2.3],
  [t("115 至低于 130", "115 to under 130", "115 至未滿 130"), 13.6],
  [t("85 至低于 115", "85 to under 115", "85 至未滿 115"), 68.3],
  [t("70 至低于 85", "70 to under 85", "70 至未滿 85"), 13.6],
  [t("低于 70", "Below 70", "未滿 70"), 2.3],
] as const;
const historyTimeline = (t: IqAnText) => [
  ["1905", t("比奈与西蒙", "Binet and Simon", "比奈與西蒙"), t("发表用于评估儿童认知表现的早期量表。", "Published an early scale for assessing children’s cognitive performance.", "發表早期量表，評估兒童的認知表現。")],
  ["1912", t("威廉·施特恩", "William Stern", "威廉・史登"), t("提出用心理年龄与实际年龄的比值表达表现。", "Proposed expressing performance as the ratio of mental to chronological age.", "提出以心理年齡與實足年齡的比值表示表現。")],
  ["1916", t("刘易斯·推孟", "Lewis Terman", "路易斯・特曼"), t("修订并出版斯坦福—比奈量表。", "Published the Stanford–Binet revision.", "修訂並出版史丹佛－比奈量表。")],
  ["1938", t("约翰·瑞文", "John Raven", "約翰・瑞文"), t("出版瑞文渐进矩阵，用图形题考查抽象推理。", "Published the Progressive Matrices, using figures to assess abstract reasoning.", "出版瑞文氏圖形推理測驗，以圖形題評量抽象推理。")],
  ["1939", t("大卫·韦克斯勒", "David Wechsler", "大衛・魏克斯勒"), t("发布韦克斯勒—贝尔维尤成人智力量表。", "Published the Wechsler–Bellevue Intelligence Scale for adults.", "發表供成人使用的魏氏－貝爾維尤智力量表。")],
  [t("当代", "Today", "現今"), t("多维认知评估", "Multidomain assessment", "多面向認知評估"), t("综合测验可同时报告总分和不同能力分项。", "Broad batteries can report an overall score and separate domain scores.", "綜合量表可同時提供總分與各能力分項。")],
] as const;
const getSample = (locale: IqAnLocale) => buildIqResultPresentation({ locale: locale === "en" ? "en" : "zh", reportData: buildIqMixed52Example(), resultData: null, locked: false });

// Matches the published v1.1 report sample in the scoring release.
const scoringSample = { version: "iq52-irt-v1.1", score: 110, interval: "100–119" } as const;
const diagramSource = "https://www.personality-project.org/revelle/publications/condon.icar.14.pdf";
function AgeRatioChart({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
  return (
    <svg className={styles.ageRatio} viewBox="0 0 600 238" role="img" aria-label={t("心理年龄 12 岁，实际年龄 10 岁，二者之比为 12 除以 10", "A mental age of 12 divided by an actual age of 10 gives a ratio of 1.2", "心理年齡 12 歲，實際年齡 10 歲，二者之比為 12 除以 10")}>
      <defs>
        <linearGradient id="iq-age-bar">
          <stop stopColor="#245aff" /><stop offset="1" stopColor="#8252eb" />
        </linearGradient>
      </defs>
      {[t("实际年龄", "Actual age", "實際年齡"), t("心理年龄", "Mental age", "心理年齡")].map((label, i) => (
        <g key={label} transform={`translate(24 ${50 + i * 110})`}>
          <text fill="#465573">{label}</text>
          <text x={440 + i * 88} textAnchor="end" fill={i ? "#244de1" : "#465573"} fontWeight="650">{i ? 12 : 10} {t("岁", "years", "歲")}</text>
          <rect y="19" width="528" height="16" rx="8" fill="#e8edfa" />
          <rect y="19" width={440 + i * 88} height="16" rx="8" fill={i ? "url(#iq-age-bar)" : "#8da9fa"} />
        </g>
      ))}
    </svg>
  );
}

export function IqAnLanding({ takeHref, locale }: { takeHref: string | null; locale: IqAnLocale }) {
  const t = iqAnText(locale);
  const samplePath = `/${locale}/reports/samples/iq52`;
  const navigation = iqAnNavigation(locale);
  const headings = Object.fromEntries(navigation.map(({ id, question }) => [id, question]));
  const privacyPath = `/${locale}/privacy`;
  const score = scoringSample.score;
  const destination = takeHref ? `${takeHref}${takeHref.includes("?") ? "&" : "?"}skin=iq-an` : null;
  const renderStart = (label = t("免费开始测试", "Start the free 52-question test", "免費開始 52 題")) => destination ? <a className={styles.cta} href="#take-the-test">{label} {<ArrowRight size={19} strokeWidth={2.2} aria-hidden />}</a> : null;
  const history = <IqLandingReading part="history" locale={locale}
      historyNavigation=<IqTopics locale={locale} />
      historyIntro={<p className={styles.sectionQuestion}>{headings["iq-historical-estimates"]}</p>}
      historyNarrative={<>
        <p>{t("牛顿和达·芬奇没有参加过现代智商测试。根据凯瑟琳·考克斯 1926 年对传记资料的研究，", "Newton and Leonardo da Vinci never took modern IQ tests. In her 1926 study of biographical records, Catharine Cox ", "牛頓和達文西都沒做過現代智力測驗。1926 年，凱瑟琳·考克斯與研究團隊根據傳記資料推估，")}<strong>{t("牛顿的智商估值为 190，达·芬奇为 180。", "estimated Newton’s IQ at 190 and Leonardo’s at 180.", "牛頓的智商估計值為 190，達文西為 180。")}</strong></p>
        <p>{t("下列 8 位人物均采用考克斯纳入 17 至 26 岁经历后的修正估值。这些数字无法与现代 IQ 测验成绩直接比较。点击人物可查看两阶段估值和史料出处。", "Cox studied two periods of each person’s life. The eight figures below are her corrected estimates for ages 17 to 26. You can’t compare them directly with modern IQ test scores. Select a portrait to see the estimate for childhood alongside it and explore the sources.", "考克斯把成長經歷分成兩個階段。下方 8 位名人的數字採用 17 至 26 歲這段期間的修正估計值，無法和現代 IQ 測驗成績直接比較。點選頭像，就能對照 17 歲以前的估計值，並查閱史料來源。")}</p>
      </>} />;
  const start = renderStart();
  const opening=iqLayout[locale];
  return <div className={styles.page} data-iq-an-preview={locale} data-iq-master={locale==="zh"?"iq":undefined}>
    <CoreMasterOpening product="iq" locale={locale} headerId="choose-version"
      actions={<>{renderStart(opening.iqStart)}<Link href={samplePath}>{opening.iqSample} <ArrowRight size={17} aria-hidden /></Link></>}
      sample={<IqSampleFigure locale={locale} score={score}/>}
      start={<section className={styles.starter} id="take-the-test" aria-label={opening.iqArea}>
        {destination?<IqInlineStart takeHref={destination} locale={locale} editorial />:<p role="status">{opening.iqUnavailable}</p>}
      </section>} nav={navigation}/>
    <Section id="why-take" question={headings["why-take"]} title={t("智商测试能告诉你什么？", "What can an IQ test tell you?", "智力測驗能告訴你什麼？")}>
      <div className={styles.split}>
        <div className={styles.whyCopy}>
          {<>
            <p>{t("智商测试用一个", "An", "智力測驗用一個")} <strong>{t("IQ 分数", "IQ score", "IQ 分數")}</strong>{t("概括你在多项认知任务中的整体表现。费马根据你在 52 道题上的作答估算这个分数。图中的曲线展示了 IQ 分数的理论分布，可以帮你看出自己的分数离平均值 100 有多远。", " summarizes performance across several cognitive tasks. FermatMind estimates yours from your answers to 52 questions. The curve shows a theoretical distribution centered on 100. FermatMind has yet to establish norms for each age group.", "呈現你在多項認知任務中的整體表現。費馬依據你這 52 題的作答估算 IQ 參考分。圖中的曲線以 100 為平均數，呈現理論上的分數分布。費馬目前尚未建立同齡常模。")}</p>
            <p>{t("即使 IQ 分数相同，两个人解决问题的方式也可能很不同。一个人擅长在脑海中旋转图形，另一个人更容易从一串数字中发现规律。把", "Two people with the same score may solve problems differently. One might rotate shapes with ease while the other spots number patterns. Compare ", "即使 IQ 分數相同，兩個人解決問題的方式也可能很不同。一個人擅長在腦海中旋轉圖形，另一個人則一眼就能看出數列的規律。把")}<strong>{t("八类任务的表现", "all eight task types", "八類任務的表現")}</strong>{t("放在一起看，你就能找出这次测试中自己最拿手的题型。", " to see where you did best on this test.", "放在一起看，你就能找出這次測驗中自己最拿手的題型。")}</p>
            <ul className={styles.checks}>
              <li><Check size={17} aria-hidden /><span><strong>{t("免费查看本次成绩。", "Get your basic results free. ", "免費查看本次成績。")}</strong>{t("无需注册，完成 52 道题后即可免费查看答对题数和整卷正确率。", "Complete all 52 questions without an account to see how many you got right and your overall accuracy. ", "免註冊，答完 52 題就能看到自己答對幾題，以及整份測驗的答對率。")}<a href="#how-it-works">{t("查看测试流程", "How it works", "查看測驗流程")}</a></span></li>
              <li><Check size={17} aria-hidden /><span><strong>{t("了解自己的 IQ 处在哪个分数段。", "Read your estimated IQ score. ", "看懂 IQ 參考分。")}</strong>{t("完整报告提供 IQ 分数和估算区间。对照", "The paid report gives you an estimate and a range. Find the sample score of 110 on the ", "付費完整報告會列出參考分和估算區間。以報告範例的 110 分來說，對照")}<a href="#iq-score-ranges">{t("分数区间表", "IQ range chart", "分數區間表")}</a>{t("，你可以看到自己的得分与平均水平相差多少。", " and you’ll see it sits 10 points above the theoretical mean.", "，就能看出這個分數比理論平均數高 10 分。")}</span></li>
              <li><Check size={17} aria-hidden /><span><strong>{t("发现自己的推理强项。", "Spot your reasoning strengths. ", "發現自己的推理強項。")}</strong>{t("完整报告按题型列出答对题数和正确率。对比", "The full report breaks down correct answers and accuracy by task. Compare ", "完整報告會列出各題型的答對題數與答對率。比較")}<a href="#why-us">{t("八类任务的分项结果", "results across all eight categories", "八類任務的分項結果")}</a>{t("，看看你在图形、数字和语言推理中哪一项表现更突出。", " to see which visual, numerical or verbal problems you solved most accurately.", "，看看你在圖形、數字和語文推理中哪一項表現更突出。")}</span></li>
              <li><Check size={17} aria-hidden /><span><strong>{t("找到下一步的练习方向。", "Choose what to practice. ", "找到下一步的練習方向。")}</strong>{t("如果图形规律题答得好，空间题却常出错，下次可以专门练习在脑海中旋转或翻转图形。", "If you spot patterns easily but struggle with spatial tasks, picture a shape turned a quarter turn. Rotate the paper to check your prediction. ", "如果你很會找圖形規律，卻常答錯視覺空間題，可以先想像圖形轉了 90 度會是什麼樣子，再動手轉動紙張核對。")}<a href={samplePath}>{t("查看完整报告样张", "Explore the sample report", "查看完整報告範例")} </a></span></li>
            </ul>
          </>}
        </div>
        <div className={`${styles.instrument} ${styles.whyInstrument}`}>
          <h3 className={styles.instrumentHeading}>{t("IQ 分数通常落在哪个区间？", "Where do IQ scores usually fall?", "IQ 分數通常落在哪裡？")}</h3>
          <IqDistribution locale={locale} mode="bands" />
          <dl className={styles.bands} aria-label={t("各分数区间的理论占比", "Theoretical share in each score band", "各分數帶在理論分布中所占的比例")}>
            {scoreShares(t).map(([label, share]) => <div className={styles.band} data-middle={share === 68.3 || undefined} key={label}>
              <dt>{label}</dt>
              <dd>
                <span className={styles.bandTrack} aria-hidden="true"><span style={{ width: `${share}%` }} /></span>
                <strong>{share.toFixed(1)}%</strong>
              </dd>
            </div>)}
          </dl>
        </div>
      </div>
    </Section>

    {/* 02 · 旗舰 Skill chapters.md。先定义任务与参照，交代历史需求和智商名称的由来，再用时间轴定位出处。 */}
    <Section id="what-is-an-iq-test" question={headings["what-is-an-iq-test"]} title={t("什么是 IQ 测试？", "What is an IQ test?", "什麼是 IQ 智力測驗？")}
      lead={t("IQ 是 Intelligence Quotient 的缩写，中文称为智商。标准化智力测验通过找出图形规律、解释词语之间的联系、倒序复述数字等任务，评估推理和工作记忆等能力。把你的表现与同龄人的常模比较，就能看出你在这些任务上的整体表现处于什么水平。", "IQ stands for intelligence quotient. An IQ test measures skills such as reasoning and working memory. You might explain how two words are alike, complete a visual pattern or repeat a string of digits backward. Standardized tests use consistent instructions and scoring rules so you can compare your performance with a reference group, usually people your age.", "IQ 是 Intelligence Quotient 的縮寫，中文稱為智力商數，簡稱智商。智力測驗可能請你說出兩個詞的共通點、找出圖形規律，或把聽到的數字倒著唸，用來評估推理、工作記憶等能力。標準化測驗採用一致的施測與計分方式，再對照同齡常模，看看你在這些任務上的表現。")}>
      <div className={styles.iqBasics}>
        <h3 id="iq-history-title">{t("智力测验简史：从 1905 年的比奈–西蒙量表到现代智力测验", "A brief history of IQ tests, from Binet and Simon in 1905 to today", "智力測驗簡史，從比奈與西蒙的量表到現代智力測驗")}</h3>
        <p>{t("20 世纪初，法国教育工作者面临一个实际问题：怎样找出在课堂上需要额外帮助的孩子？1905 年，阿尔弗雷德·比奈和西奥多·西蒙发表了一套由易到难的任务。孩子们要比较两条线的长短、复述听到的数字，还要解释熟悉的词语。通过观察孩子在哪一步遇到困难，教师可以更有针对性地提供帮助。", "In early 20th-century France, teachers faced a practical question. Which children needed extra help in class? In 1905, Alfred Binet and Théodore Simon published a series of increasingly difficult tasks. Children compared the lengths of two lines, repeated digits and explained familiar words. Seeing where a child began to struggle gave teachers a starting point for offering support.", "20 世紀初，法國的老師遇到一個難題。怎麼看出哪些孩子在課堂上需要額外協助？1905 年，比奈與西蒙發表了一套由淺入深的測驗，請孩子比較兩條線的長短、複誦聽到的數字，還要解釋熟悉的詞語。觀察孩子從哪一步開始遇到困難，老師就有了安排教學的線索。")}</p>
        <p>{t("后来的修订版把任务按年龄分组。一个 10 岁的孩子如果表现得像典型的 12 岁儿童，当时就会说他的“心理年龄”是 12 岁。1912 年，威廉·施特恩提出用心理年龄除以实际年龄，“智商”中的“商”由此而来。1916 年，刘易斯·推孟在斯坦福–比奈量表中采用了这一思路，将比值乘以 100，例子里的孩子便得到 120 分。", "Later versions grouped tasks by age. A 10-year-old who performed like a typical 12-year-old was said to have a mental age of 12. In 1912, William Stern proposed dividing mental age by chronological age. The result of that division gave IQ its “quotient.” In 1916, Lewis Terman used this ratio in the Stanford–Binet scale and multiplied it by 100. For this child, the IQ would be (12 ÷ 10) × 100 = 120.", "後來的修訂版依年齡將題目分組。假設一名 10 歲孩子的表現相當於一般 12 歲兒童，當時就稱他的「心理年齡」為 12 歲。1912 年，史登提出用心理年齡除以實足年齡，這就是「智商」裡的「商」。1916 年，特曼在史丹佛－比奈量表中將這個比值乘以 100。以上例來說，孩子的智商就是（12 ÷ 10）× 100＝120。")}</p>
        <figure className={styles.historyFigure} aria-labelledby="iq-history-title">
          <ol className={styles.timeline}>
            {historyTimeline(t).map(([year, title, detail]) => (
              <li key={year}>
                <strong>{year}</strong>
                <div><span>{title}</span><p>{detail}</p></div>
              </li>
            ))}
          </ol>
          <figcaption>
            <a href="https://www.yorku.ca/pclassic/Binet/binet1.htm">{t("比奈与西蒙 1905 年论文", "Binet and Simon’s 1905 paper", "比奈與西蒙的 1905 年論文")}</a>
            <a href={iqGuideSources.history}>{t("智力评估发展史", "History of intelligence assessment", "智力評估發展史")}</a>
            <a href="https://wellcomecollection.org/works/u6sn2h26">{t("瑞文渐进矩阵出版档案", "Raven’s Progressive Matrices publication archive", "瑞文氏圖形推理出版檔案")}</a>
          </figcaption>
        </figure>

        {/* 从成人计分难题引出同龄参照。年龄条说明比值，分布图说明位置，图后再辨析量尺和本站边界。 */}
        <h3 id="iq-score-methods-title">{t("韦氏智力量表为什么把平均分定为 100？", "Why is the average IQ score 100 on Wechsler tests?", "為什麼魏氏智力測驗的平均分數是 100？")}</h3>
        <p>{t("把这套算法用在成人身上，问题就出现了。一个人从 20 岁到 40 岁，实际年龄翻了一倍，推理能力却不会随之翻倍。要让比率智商保持不变，他的“心理年龄”也得翻倍。", "The ratio breaks down in adulthood. Between ages 20 and 40, your age doubles. To keep the same IQ under the old formula, your mental age would have to double too, even though reasoning skills don’t grow at that rate.", "這套算法用在成人身上會遇到問題。從 20 歲到 40 歲，實足年齡增加一倍。要維持相同的比率智商，心理年齡也得跟著加倍，但推理能力並不會隨年齡等比例成長。")}</p>
        <p>{t("1939 年，大卫·韦克斯勒推出了面向成人的韦克斯勒–贝尔维尤量表。今天的韦氏智力测验采用离差智商，先看你的表现与同龄人平均水平相差多远，再把差距换算成分数。把平均分设为 100，各年龄组就有了共同的参照点。无论 20 岁还是 40 岁，得到 100 分都表示表现处于相应年龄组的平均水平。", "In 1939, David Wechsler introduced the Wechsler–Bellevue scale for adults. Modern Wechsler tests use deviation IQ. They measure how far your performance falls above or below the average for your age group and convert that difference into a standard score. Setting the mean at 100 gives each age group the same reference point. At both 20 and 40, a score of 100 means you performed at the average for your age.", "1939 年，魏克斯勒推出供成人使用的魏氏－貝爾維尤量表。現今的魏氏智力測驗採用離差智商，先比較你和同齡者平均表現的差距，再換算成標準分數。把平均分數訂為 100，各年齡層就有共同的比較基準。無論是 20 歲或 40 歲，得到 100 分都代表表現落在同齡者的平均水準。")}</p>
        <figure className={styles.scoreMethods} aria-labelledby="iq-score-methods-title">
          <div className={styles.methodGrid}>
            <article className={styles.ratioMethod}>
              <h4>
                {(
                  <><span>{t("比率智商", "Ratio IQ", "比率智商")}</span>{t("相当于几岁孩子的表现？", "What age does this performance resemble?", "相當於幾歲孩子的表現？")}</>
                )}
              </h4>
              {(
                <>
                  <p>{t("一个 10 岁的孩子，测验表现相当于典型的 12 岁儿童。", "A 10-year-old performs like a typical 12-year-old.", "一個 10 歲的孩子，測驗表現相當於典型的 12 歲兒童。")}</p>
                  <AgeRatioChart locale={locale} />
                  <div className={styles.calculation}>
                    <div>{t("IQ = 心理年龄 ÷ 实际年龄 × 100", "IQ = mental age ÷ actual age × 100", "IQ = 心理年齡 ÷ 實際年齡 × 100")}<span>12 ÷ 10 × 100</span></div>
                    <strong>120</strong>
                  </div>
                </>
              )}
            </article>
            <article className={styles.deviationMethod}>
              <h4>
                {(
                  <><span>{t("离差智商", "Deviation IQ", "離差智商")}</span>{t("和同龄人相比表现如何？", "How does the score compare with peers?", "和同齡者相比表現如何？")}</>
                )}
              </h4>
              {(
                <>
                  <p>{t("另一位受测者的成绩比同龄人平均分高出一个标准差。", "A different person scores one standard deviation above the mean for their age.", "另一位受測者的成績比同齡者平均分高出一個標準差。")}</p>
                  <IqDistribution locale={locale} mode="deviation" />
                  <div className={styles.calculation}>
                    <div>{t("IQ = 平均分 + 标准差 × z", "IQ = mean + standard deviation × z", "IQ = 平均分 + 標準差 × z")}<span>100 + 15 × 1</span></div>
                    <strong>115</strong>
                  </div>
                </>
              )}
            </article>
          </div>
          <figcaption>
            <a href="https://pubmed.ncbi.nlm.nih.gov/11992219/">{t("韦克斯勒量表发展史", "History of the Wechsler scales", "魏氏智力量表發展史")}</a>
            <a href="https://dictionary.apa.org/deviation-iq">{t("美国心理学会词典 · 离差智商", "APA Dictionary · Deviation IQ", "美國心理學會詞典・離差智商")}</a>
          </figcaption>
        </figure>
        {(
          <>
            {/* Explain the scale before interpreting a score. Keep age norms separate from the IQ52 estimate. */}
            <aside className={styles.scaleNote} aria-labelledby="iq-scale-note">
              <h4 id="iq-scale-note">{t("不同智力测验的标准差都一样吗？", "Do all IQ tests use the same standard deviation?", "不同智力測驗的標準差都一樣嗎？")}</h4>
              <p>{t("韦氏智力量表的总分标准差为 15，另一些量尺采用 16。假设平均分都是 100，同样高出平均值两个标准差，在前一种量尺上是", "Wechsler full-scale scores use a standard deviation of 15. Some scales use 16. If both scales have a mean of 100, a score two standard deviations above the mean is", "魏氏智力量表的總分標準差為 15，另一些量尺採用 16。假設平均分都是 100，同樣高出平均數兩個標準差，在前一種量尺上是")} <strong>{t("130 分", "130", "130 分")}</strong>{t("，在后一种量尺上就是", " on the first scale and", "，在後一種量尺上就是")} <strong>{t("132 分", "132", "132 分")}</strong>{t("。比较两份报告时，先核对测验版本、量尺和常模。", " on the second. Check the test edition, scale and norm group before comparing reports. ", "。比較兩份報告時，先核對測驗版本、量尺和常模。")}<a href="https://www.mensa.org/getting-your-iq-tested-faqs/">{t("查看门萨对不同量尺的说明", "How Mensa compares scales", "查看門薩對不同量尺的說明")}</a></p>
            </aside>
            <h3>{t("智商（IQ）这个数字究竟代表什么？", "What does an IQ score actually mean?", "智商（IQ）這個數字究竟代表什麼？")}</h3>
            <p>{t("IQ 120 分，意味着比 100 分的人聪明 20% 吗？不能这样算。标准化测验的分数反映你在参照群体中的相对位置。每次测量都有误差，报告中的置信区间能帮助你判断分数估计有多精确。想知道这个分数涵盖哪些能力，还要看测验用了哪些任务。例如，", "Does an IQ of 120 mean someone is 20% smarter than someone scoring 100? No. IQ indicates relative standing in a norm group. Every measurement has some uncertainty. A confidence interval shows how precise the estimate is. What the score covers depends on the tasks used. For example, ", "IQ 120 分，意味著比 100 分的人聰明 20% 嗎？不能這樣算。標準化測驗的分數反映你在參照群體中的相對位置。每次測量都有誤差，報告中的信賴區間能幫助你判斷分數估計有多精確。想知道這個分數涵蓋哪些能力，還要看測驗用了哪些任務。例如，")}<a href="#classic-iq-tests">{t("韦氏智力测验和瑞文推理测验", "Wechsler tests and Raven’s matrices", "魏氏智力測驗和瑞文氏圖形推理測驗")}</a>{t("都包含图形推理，但韦氏量表还会考查语言理解、工作记忆等能力。", " both involve visual reasoning. Wechsler tests also cover skills such as verbal comprehension and working memory.", "都包含圖形推理，但魏氏量表還會考查語文理解、工作記憶等能力。")}</p>
            <p>{t("费马根据这 52 道题的作答情况", "FermatMind uses your responses to all 52 questions to ", "費馬根據這 52 道題的作答情況")}<a href="#iq52-scoring-formulas">{t("估算 IQ 参考分", "estimate your IQ score", "估算 IQ 參考分")}</a>{t("，目前尚无公开的同龄人常模。这个分数概括了你在本次测试中的表现，不能用来推算你超过了多少同龄人。", ". Without published age norms, this score describes your performance here and cannot establish your rank among peers.", "，目前尚無公開的同齡常模。這個分數概括了你在本次測驗中的表現，不能用來推算你超過了多少同齡者。")}</p>
          </>
        )}
      </div>
    </Section>

    <IqLandingReading locale={locale} scoreExplanations={localizedIqAnScoreExplanations(locale)}
      scoreIntro={<p className={styles.sectionQuestion}>{headings["iq-score-ranges"]}</p>}
      part="score" />
    {(
      <Section id="classic-iq-tests" question={headings["classic-iq-tests"]} title={t("韦氏智力测试和瑞文推理测验有什么区别？", "Wechsler vs. Raven’s matrices: What’s the difference?", "魏氏智力測驗和瑞文氏圖形推理測驗有什麼不同？")}
        lead={t("瑞文推理测验主要看你能否从图形中找出规律。韦氏智力量表还会分别评估言语理解、工作记忆和加工速度等能力。如果想比较同一种能力在言语和非言语任务中的表现，还可以了解斯坦福－比奈智力量表。", "Raven’s matrices focus on finding patterns in images. Wechsler tests also assess verbal comprehension, working memory and processing speed. Stanford–Binet pairs verbal and nonverbal tasks within the same areas of ability.", "瑞文氏圖形推理測驗主要看你能否從圖形中找出規律。魏氏智力量表還會分別評估語文理解、工作記憶和處理速度等能力。想知道同一項能力在語文題和非語文題上有什麼差異，可以參考史丹佛－比奈智力量表。")}>
        <IqClassicTests locale={locale} start={destination && <a href="#take-the-test">{t("免费开始费马 52 题测试", "Start the free 52-question test", "免費開始費馬 52 題測驗")} <ArrowRight size={17} aria-hidden /></a>} />
      </Section>
    )}

    <Section id="how-iq-is-scaled" question={headings["how-iq-is-scaled"]} title={t("IQ 分数如何计算？", "How are IQ scores calculated?", "IQ 分數怎麼算？")} lead={t("正式量表先按手册计原始分，再用相应常模换算。费马的设计参考分采用自己的题本模型。", "Standardized IQ tests use scoring rules from the test manual to calculate raw scores, then convert them using the appropriate norms. FermatMind uses its own model to estimate a reference score from your answers to 52 questions.", "標準化智力測驗會先依手冊計算原始分數，再用適用的常模換算。費馬則用自己的 52 題計分模型估算 IQ 參考分數。")} tone="warm">
      <article className={styles.scoringMethod} id="iq52-scoring-formulas" aria-labelledby="iq52-scoring-title">
        <h3 id="iq52-scoring-title">{t("费马 52 题参考分是怎么算的？", "How does FermatMind score the 52-question IQ test?", "費馬 52 題參考分數怎麼算？")}</h3>
        <p>{t("免费结果按答对题数统计正确率。完整报告用逐题三参数项目反应理论（3PL-IRT）估算参考分。两人都答对 34 题时，答对的是哪些题，仍会影响参考分。", "Your free results show how many questions you answered correctly and your percentage correct. The full report uses a three-parameter logistic model from item response theory (3PL-IRT). Two people who both get 34 questions right can have different reference scores because the model accounts for which questions they got right.", "免費結果會列出答對題數和答對率。完整報告採用試題反應理論的三參數模型（3PL-IRT），依每一題的作答情形估算參考分數。兩個人都答對 34 題，答對的題目不同，參考分數也可能不同。")}</p>
        <dl>
          <div><dt>{t("单题答对概率", "Chance of a correct answer on one item", "單題答對機率")}</dt><dd><code>Pⱼ(θ) = cⱼ + (1 − cⱼ) / [1 + exp(−aⱼ × (θ − bⱼ))]</code></dd></div>
          <div><dt>{t("参考分", "Reference score", "參考分數")} </dt><dd><code>100 + 15 × θ̂</code></dd></div>
          <div><dt>{t("95% 模型估算区间", "95% model interval", "95% 模型估計區間")}</dt><dd><code>(100 + 15 × θ̂) ± 1.96 × 15 × SE</code></dd></div>
        </dl>
        <p>{t("a 是区分度，b 是五档预设难度，c 是 1 ÷ 该题选项数。模型用 81 个格点的贝叶斯 EAP 估计 θ̂（能力估计值），SE 是后验标准差，区间两端各自取整。作答耗时仅用于作答有效性判断。", "Here, a measures how well an item distinguishes between ability levels, b is one of five preset difficulty levels, and c equals 1 divided by the number of answer choices. The model estimates ability (θ̂) by taking a weighted average across 81 grid points, the expected a posteriori (EAP) estimate. SE is the posterior standard deviation. Each end of the interval is rounded separately. Response time is used only to check validity.", "a 是試題區辨度，b 是五級預設難度，c 是 1 ÷ 該題選項數。模型用 81 個格點計算後驗平均數（EAP），得到能力估計值 θ̂。SE 是後驗標準差，區間上下限分別四捨五入到整數。作答時間只用來檢查作答是否有效。")}</p>
        <p><strong>{scoringSample.version}</strong> · {t("目前使用预设参数，尚无人群常模。", "This model uses preset parameters and has no population norms. If responses are flagged as invalid, the report shows neither a reference score nor an interval.", "目前採用預設參數，尚未建立母群體常模。若作答判定為無效，報告不會顯示參考分數和估計區間。")} <Link href={samplePath}>{t("查看完整报告样张", "View the full sample report", "查看完整報告範例")} </Link></p>
      </article>
      <div className={styles.instrument}><IqDistribution locale={locale} mode="scale" /><p>{t("正态模型里，约 68%、95%、99.7% 的分数分别在均值两侧 1、2、3 个标准差内。", "In a normal model, about 68%, 95% and 99.7% lie within one, two and three standard deviations of the mean.", "在常態模型中，約 68%、95% 與 99.7% 的分數分別落在平均數上下 1、2、3 個標準差內。")}</p></div>
      <IqScaleExample locale={locale} />
    </Section>

    {history}

    <Section id="average-iq-by-age" question={headings["average-iq-by-age"]} title={t("各年龄段的平均 IQ 是多少？", "What is the average IQ at different ages?", "不同年齡層的平均 IQ 是多少？")} lead={t("在采用同龄常模、平均分设为 100 的智力测验中，儿童、成年人和老年人的常模平均分都是 100。不同年龄的人，成绩分别与各自的同龄人比较。", "The average IQ is typically 100 at every age, from childhood through older adulthood. Tests that use age norms compare your performance with that of people your own age and scale the scores so that each group has the same average.", "在採用同齡常模、平均分數設為 100 的智力測驗中，兒童、成人和高齡者各組的平均 IQ 都是 100。這是因為每個人的成績都跟同年齡層的人比較。")}>
      <IqAgeGuide locale={locale} />
    </Section>

    <Section id="mensa" question={headings["mensa"]} title={t("门萨智商测试的入会标准是什么？", "What IQ do you need to join Mensa?", "加入門薩需要多少 IQ？")} lead={t("加入门萨（Mensa），需要在门萨认可、按规定施测并受监督的智力测验中达到第 98 百分位或以上，也就是人群前 2%。以美国门萨为例，韦氏成人智力量表第四版（WAIS-IV）的全量表智商达到 130 分就满足这项分数要求。换一种测验，合格分数可能不同。", "Mensa requires the 98th percentile or higher (top 2%) on an approved, supervised test. American Mensa accepts a WAIS-IV full-scale IQ of 130. Cutoffs vary by test.", "加入門薩（Mensa）需在認可且受監督的智力測驗中達到百分等級 98 以上，也就是前 2%。以美國門薩為例，魏氏成人智力量表第四版（WAIS-IV）的全量表智商須達 130。不同測驗的門檻可能不同。")}>
      <MensaGuide locale={locale} />
    </Section>

    <Section id="how-it-works" question={headings["how-it-works"]} title={t("智商测试怎么做？需要多长时间？", "How does the IQ test work and how long does it take?", "線上智力測驗怎麼做？需要多久？")} lead={t("费马智商测试共 52 题，涵盖图形规律、空间想象、逻辑推理和工作记忆等。无需注册，建议预留约 30 分钟，全卷不限时。", "Allow about 30 minutes for 52 questions on visual patterns, spatial reasoning, logic, working memory and more. No sign-up or overall time limit.", "52 題涵蓋圖形規律、空間想像、邏輯推理與工作記憶等。免註冊，建議預留約 30 分鐘，整份測驗不限時。")} tone="dark">
      <IqJourney locale={locale} samplePath={samplePath} start={renderStart(t("免费开始智商测试", "Start the free IQ test", "免費開始智力測驗"))} />
    </Section>

    {<>
      <IqAccuracy locale={locale} samplePath={samplePath} question={headings["online-accuracy"]} start={start} />
      <IqReasons locale={locale} samplePath={samplePath} question={headings["why-us"]} />
    </>}

    <IqScience locale={locale} question={headings["science-frameworks"]} />

    {<>
      <IqCareer locale={locale} question={headings["career-success"]} />
      <IqExperience locale={locale} question={headings.testimonials} samplePath={samplePath} />
    </>}

    <Section id="faq" question={headings["faq"]} title={t("费马智商测试常见问题", "FermatMind IQ test FAQ", "費馬智力測驗常見問題")}>
      <MasterQuestions items={localizedIqAnFaq(locale).map(({id,q,a,related_links})=>({
        id:'iq-faq-'+id,q,a,links:<>
          {related_links?.map(link=><Link key={link.href} href={link.href}>{link.label}<ArrowRight size={16} aria-hidden /></Link>)}
          {id==="privacy"&&<div className={styles.faqPrivacy}><Link href={privacyPath}>{t("查看隐私政策", "Read the Privacy Policy", "閱讀隱私政策")}</Link></div>}
        </>
      }))}/>
      {start&&<MasterFinish title={t("你的 IQ 处在哪个分数段？", "Where does your IQ score fall?", "你的 IQ 落在哪個區間？")} subtitle={t("通过 52 道原创题，探索你的空间想象、逻辑推理和工作记忆。选购完整报告，可查看 IQ 分数、估算区间和各项表现。", "Explore spatial reasoning, logic and working memory with 52 original questions. The optional paid report includes your IQ score, estimated range and performance by task.", "透過 52 道原創題，探索你的空間想像、邏輯推理和工作記憶。選購完整報告，可查看 IQ 分數、估計區間和各項表現。")}
        action={renderStart(t("免费开始智商测试", "Start the free IQ test", "免費開始智力測驗"))}
        facts={[t("免注册", "No sign-up", "免註冊"), t("约 30 分钟", "About 30 minutes", "約 30 分鐘"), t("免费基础报告", "Free basic report", "免費基礎報告")]}/>}
    </Section>
  </div>;
}


// Keep the worked example beside the matching row. Shares describe the theoretical
// scale only. The IQ52 attempt and its scoring model never enter this illustration.
function IqScaleExample({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
  return <div className={styles.scaleExample}>
    <div className={styles.scaleWalk}>
      <h3>{t("IQ 115 分是怎么算出来的？", "How do age norms give an IQ score of 115?", "有同齡常模時，IQ 115 分怎麼算？")}</h3>
      <ol>
        <li><strong>{t("先确定和谁比较", "Identify the comparison group", "先確定和誰比較")}</strong><p>{t("以同龄人常模为例，先查这份测验中同年龄组的成绩分布。", "For age-based norms, look up how people your age performed on the same test.", "以同齡常模為例，先查這份測驗中同年齡組的成績分布。")}</p></li>
        <li><strong>{t("看成绩离平均值有多远", "Measure the distance from average", "與平均數相差多少？")}</strong><p>{t("假设成绩高出平均值一个标准差，标准分就是", "One standard deviation above the mean gives ", "高於平均數一個標準差時，標準分數為")} <b>z = +1</b>{t("。", ".", "。")}</p></li>
        <li><strong>{t("换算成 IQ 分数", "Convert to IQ", "換算成 IQ 分數")}</strong><p>{t("在均值为 100、标准差为 15 的量尺上，", "With a mean of 100 and a standard deviation of 15, ", "在平均數為 100、標準差為 15 的量尺上，")}<b>IQ = 100 + 15 × z</b>{t("。", ".", "。")}</p></li>
      </ol>
      <div className={styles.scaleEquation}>100 + 15 × 1 = <strong>115</strong></div>
    </div>
    <div className={styles.scaleRead}>
      <table>
        <caption>{t("IQ 分数与百分位对照", "IQ scores and percentiles", "IQ 分數與百分等級對照")}</caption>
        <thead><tr><th scope="col">IQ</th><th scope="col">{t("百分位", "Percentile", "百分等級")}</th><th scope="col">{t("低于该分数", "Below", "低於該分數")}</th><th scope="col">{t("达到或更高", "At or above", "達到或更高")}</th></tr></thead>
        <tbody>{iqFiveReferenceRows.map(([score, p, tail]) =>
          <tr key={score} data-example={score === 115 || undefined}>
            <th scope="row">{score}</th>
            <td>{p}</td>
            <td><span className={styles.scaleTrack} aria-hidden="true"><span style={{width:p+"%"}} /></span><span className={styles.scaleValue}>{p}%</span></td>
            <td>{tail}%</td>
          </tr>
        )}</tbody>
      </table>
      <p>{t("按理论正态分布计算，约", "In a normal distribution, about ", "按理論常態分布計算，約")} <strong>84.1%</strong> {t("的分数低于 115，约", " of scores fall below 115 and ", "的分數低於 115，約")} <strong>15.9%</strong> {t("达到或超过 115。", " reach 115 or higher.", "達到或超過 115。")}</p>
    </div>
  </div>;
}

// These are group comparisons for specific tasks. Do not join them into an
// individual IQ trajectory or treat the ages as scoring cutoffs for IQ52.
function IqAgeGuide({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
  return <div className={styles.ageGuide}>
    <figure className={styles.ageMeans}>
      <figcaption>{t("各年龄的平均 IQ", "Average IQ by age", "各年齡的平均 IQ")} <span>{t("同龄常模示意", "Age norms illustrated", "同齡常模示意")}</span></figcaption>
      <dl>
        {[10, 15, 25, 45, 60, 75].map(age => (
          <div key={age}><dt>{age} {t("岁", "years", "歲")}</dt><dd>100</dd></div>
        ))}
      </dl>
      <p>{t("10 岁和 60 岁的人都得 100 分，说明两人都处在各自同龄人的平均水平，答对的题数却可能不同。图中六个年龄仅用于说明计分规则，未使用费马用户或人口调查数据。费马 IQ 测试中的年龄为选填信息，不参与参考分计算。", "A 10-year-old and a 60-year-old can both score 100 even if they answer different numbers of questions correctly. Each scored at the average for their age. The six examples illustrate how age norms work. They use no survey data or FermatMind results. On the FermatMind IQ test, entering your age is optional and has no effect on your estimated score.", "一名 10 歲的孩子和一名 60 歲的成人都拿到 100 分，代表兩人都達到各自年齡層的平均水準，答對的題數卻可能不同。圖中的六個年齡用來示範計分方式，沒有使用費馬的作答紀錄或人口調查資料。做費馬 IQ 測驗時，年齡可以不填，也不影響 IQ 參考分數。")}</p>
      <footer>
        <a href="https://www.pearsonassessments.com/content/dam/school/global/clinical/us/assets/wisc-v/wisc-v-interpretive-report.pdf#page=3">{t("儿童 · WISC-V 报告示例（第 3 页）", "Children · WISC-V sample report (p. 3)", "兒童 · WISC-V 報告範例（第 3 頁）")}</a>
        <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13303744/">{t("成人 · WAIS-IV 年龄校正方法", "Adults · WAIS-IV age adjustment", "成人 · WAIS-IV 年齡校正方法")}</a>
      </footer>
    </figure>
    <div className={styles.ageCases}>
      <article>
        <h3>{t("孩子进步了，为什么 IQ 没变？", "Why might a child improve but get the same IQ score?", "孩子進步了，為什麼 IQ 沒變？")}</h3>
        <p>{t("假设一个孩子 8 岁时能记住一串数字，10 岁时能记住更长的一串。如果同龄孩子也有相近的进步，他在同龄人中的位置就可能保持稳定。读儿童智力报告时，可以把原始成绩和同龄标准分分开看。", "At 10, a child can remember a longer string of digits than they could at 8. If classmates of the same age made similar gains, the child’s standing among peers may have stayed the same. Compare the raw scores on the two reports, then check the age-adjusted scores.", "孩子到了 10 歲，能記住比 8 歲時更長的一串數字。如果同齡孩子也進步了這麼多，他在同齡孩子中的相對位置就可能沒變。看兒童智力測驗報告時，可以分別比較兩次的原始分數和依年齡換算的標準分數。")}</p>
      </article>
      <article>
        <h3>{t("年龄越大，智商就越低吗？", "Does IQ decline with age?", "年齡越大，智商就越低嗎？")}</h3>
        <p>{t("不能从年龄直接推算 IQ。比如，60 岁的人在限时任务上可能比 25 岁的人慢，却能更准确地解释生僻词。即使两人总分相同，处理信息的速度和积累的知识也可能很不一样。", "Age alone can’t tell you someone’s IQ. A 60-year-old might take longer than a 25-year-old on timed tasks yet define words more precisely. Equal overall scores can reflect different mixes of speed and knowledge.", "光看年齡無法推算 IQ。舉例來說，60 歲的人做限時測驗時，速度可能比 25 歲的人慢，卻能更準確地解釋少見的詞彙。即使兩人總分相同，處理訊息的速度和累積的知識也可能相差很大。")}</p>
      </article>
    </div>
    <div id="iq-age-peaks" className={styles.ageResearch}>
      <div>
        <h3>{t("人的智力在几岁达到巅峰？", "At what age does intelligence peak?", "人的智力在幾歲達到巔峰？")}</h3>
        <p><strong>{t("不同认知能力达到高峰的时间并不一致。", "Different skills peak at different ages. ", "不同認知能力達到高峰的時間並不一致。")}</strong>{t("在 ", "In a ", "在 ")}<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4441622/">{t("2015 年发表的研究", "2015 study", "2015 年發表的研究")}</a>{t("中，Hartshorne 和 Germine 分析了 48,537 名在线参与者的数据，并结合标准化智力与记忆测验的常模，比较了不同年龄的人在各项任务中的表现。仅看词汇知识，两组数据中表现最好的年龄就相差约 20 岁。", ", Hartshorne and Germine compared performance across age groups using data from 48,537 online participants and norms from standardized intelligence and memory tests. On vocabulary alone, the age at which scores peaked differed by about 20 years between the two samples.", "中，Hartshorne 和 Germine 分析了 48,537 名線上參與者的資料，並結合標準化智力與記憶測驗的常模，比較了不同年齡的人在各項任務中的表現。光是詞彙知識，兩組資料中表現最佳的年齡就相差約 20 歲。")}</p>
        <p>{t("从陌生的图形中推断变化规律，主要用到流体智力（Gf）。解释一个成语的含义，则更多依靠长期积累的知识，也就是晶体智力（Gc）。", "Inferring a rule from unfamiliar shapes draws on fluid intelligence (Gf). Explaining what it means to “break the ice” draws more on knowledge you’ve accumulated over time, or crystallized intelligence (Gc).", "從沒看過的圖形中找出變化規律，主要靠流體智力（Gf）。要解釋「畫蛇添足」的意思，則比較仰賴長期累積的知識，也就是結晶智力（Gc）。")}</p>
      </div>
      <figure>
        <figcaption>{t("不同任务在什么年龄表现较好？", "At what ages did people perform best?", "不同任務在什麼年齡表現較好？")}</figcaption>
        <dl>
          <div><dt>{t("信息加工速度", "Processing speed", "訊息處理速度")}</dt><dd>{t("约 18–19 岁达到高峰", "Around 18–19", "約 18–19 歲達到高峰")}</dd></div>
          <div><dt>{t("短时记忆", "Short-term memory", "短期記憶")}</dt><dd>{t("约 25–35 岁相对稳定", "Steady from about 25 to 35", "約 25–35 歲相對穩定")}</dd></div>
          <div><dt>{t("词汇知识 · 韦氏常模", "Vocabulary · Wechsler norms", "詞彙知識 · 魏氏常模")}</dt><dd>{t("接近 50 岁达到高峰", "Near 50", "接近 50 歲達到高峰")}</dd></div>
          <div><dt>{t("词汇知识 · 在线样本", "Vocabulary · online sample", "詞彙知識 · 線上樣本")}</dt><dd>{t("约 70 岁达到高峰", "Around 70", "約 70 歲達到高峰")}</dd></div>
        </dl>
        <p>{t("这些年龄描述研究样本的群体趋势，不能预测个人的 IQ 会在几岁达到最高点。", "These group trends cannot predict when your own IQ will peak.", "這些年齡反映各組受試者的整體趨勢，無法預測你的 IQ 會在幾歲達到高峰。")}</p>
        <p><a href="https://news.mit.edu/2015/brain-peaks-at-different-ages-0306">{t("麻省理工学院（MIT）研究解读", "MIT’s summary of the research", "麻省理工學院（MIT）研究解讀")}</a></p>
      </figure>
    </div>
  </div>;
}

function MensaGuide({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
const membershipExamples = [
  { name: "Mensa International", short: "Mensa", percentile: 98, share: "2%", score: "130.8", detail: t("门萨的门槛相当于每 50 人中约有 1 人。各地分会按测验版本审核成绩。", "About 1 in 50 people meet this threshold. Chapters check which test and edition you took.", "門薩的門檻相當於每 50 人中約有 1 人。各地分會按測驗版本審查成績。"), href: "https://www.mensa.org/getting-your-iq-tested-faqs/" },
  { name: "Intertel", short: "Intertel", percentile: 99, share: "1%", score: "134.9", detail: t("每 100 人中约有 1 人达到这个位置。达到门槛的人数约为门萨的一半。", "About 1 in 100 reach this level, half as many as at Mensa’s threshold.", "每 100 人中約有 1 人達到這個位置。達到門檻的人數約為門薩的一半。"), href: "https://www.intertel-iq.org/join-us" },
  { name: "Triple Nine Society", short: "Triple Nine", percentile: 99.9, share: "0.1%", score: "146.4", detail: t("每 1,000 人中约有 1 人达到这个位置。申请人须成年，并提供合格的成绩证明。", "About 1 in 1,000 reach this level. Applicants must be adults and provide accepted test results.", "每 1,000 人中約有 1 人達到這個位置。申請人須成年，並提供合格的成績證明。"), href: "https://www.triplenine.org/WhatisTNS/Constitution.aspx" },
];

const testRoutes = [
  { name: t("费马在线智商测试", "FermatMind online IQ test", "費馬線上智力測驗"), label: t("费马自测", "Self-test", "費馬自測"), goal: t("了解推理表现", "Explore your reasoning", "了解推理表現"), icon: Puzzle },
  { name: t("美国门萨入会测验", "American Mensa admission test", "美國門薩入會測驗"), label: t("美国门萨", "US Mensa", "美國門薩"), goal: t("申请门萨会员", "Join Mensa", "申請門薩會員"), icon: BadgeCheck },
  { name: t("心理师专业评估", "Assessment by a psychologist", "心理師專業評估"), label: t("专业评估", "Assessment", "專業評估"), goal: t("获取正式评估报告", "Get a formal report", "取得正式評估報告"), icon: ClipboardList },
];
const routeDetails = [
  [t("能拿到 IQ 分数吗？", "Will I get an IQ score?", "能拿到 IQ 分數嗎？"), t("完整报告提供 IQ 参考分和估算区间，可按次选购", "The full report, available for a one-time fee, gives an IQ estimate and a range", "完整報告提供 IQ 參考分和估計區間，可單次購買"), t("只通知是否达到入会标准，不提供 IQ 分数或百分位", "You learn whether you qualify, without an IQ score or percentile", "只通知是否達到入會標準，不提供 IQ 分數或百分等級"), t("若做完整智力测验，可请心理师解释总分和分项成绩", "Ask the psychologist to explain overall and individual scores after a full assessment", "若做完整智力測驗，可請心理師解釋總分和分項分數")],
  [t("能看出强弱项吗？", "Will I see strengths and weaknesses?", "能看出強弱項嗎？"), t("完整报告可对照图形规律、空间想象等题型的表现", "Compare patterns, mental rotation and other tasks in the full report", "完整報告可對照圖形規律、空間想像等題型的表現"), t("不提供个人能力分析", "No individual skills analysis", "不提供個人能力分析"), t("可结合常模和测量误差，解释各项能力的差异", "Interpret differences using norms and measurement error", "可結合常模和測量誤差，解釋各項能力的差異")],
  [t("结果怎么用？", "What can I use it for?", "結果怎麼用？"), t("找出值得复盘的题型，不能用作入会证明", "Choose tasks to review. Not accepted for admission", "找出值得回顧的題型，不能用作入會證明"), t("达到标准后可申请入会", "Apply for membership if you qualify", "達到標準後可申請入會"), t("按评估目的讨论学习支持或其他建议", "Discuss learning support or other recommendations", "按評估目的討論學習支援或其他建議")],
  [t("谁可以参加？", "Who can take it?", "誰可以參加？"), t("主要供成人自测", "Designed for adult self-assessment", "主要供成人自測"), t("通常须满 14 岁，需出示带照片和出生日期的身份证明", "Generally age 14+ with photo ID showing date of birth", "通常須滿 14 歲，需出示帶照片和出生日期的身分證明"), t("儿童和成人可按年龄选择适用量表", "Age-appropriate tests for children and adults", "兒童和成人可按年齡選擇適用量表")],
  [t("怎么开始？", "How do I start?", "怎麼開始？"), t("免注册，直接在本页作答", "Begin here without signing up", "免註冊，直接在本頁作答"), t("预约当地分会场次或指定考试中心", "Book a local session or testing center", "預約當地分會場次或指定考試中心"), t("先向接收报告的机构确认要求，再预约心理师", "Check the recipient’s requirements before booking", "先向接收報告的機構確認要求，再預約心理師")],
  [t("需要多久？", "How long does it take?", "需要多久？"), t("52 题，建议预留 30 分钟，全卷不限时", "52 questions, about 30 minutes, no overall time limit", "52 題，建議預留 30 分鐘，整份測驗不限時"), t("约 1–2 小时", "About 1–2 hours", "約 1–2 小時"), t("视访谈和测验项目而定，可能分次完成", "Interviews and testing may take several visits", "視晤談和測驗項目而定，可能分次完成")],
  [t("何时出结果？", "When do I get results?", "何時出結果？"), t("交卷后免费查看答对题数和正确率", "See your number and percentage of correct answers for free when you finish", "交卷後免費查看答對題數和答對率"), t("选择单独预约的考场，通常几天内收到通知", "Usually within days for private testing", "選擇單獨預約的考場，通常幾天內收到通知"), t("预约时确认反馈时间和书面报告出具日期", "Confirm feedback and written report dates when booking", "預約時確認回饋時間和書面報告出具日期")],
  [t("可以重测吗？", "Can I retake it?", "可以重測嗎？"), t("可以，熟悉题目可能影响成绩", "Yes, but familiarity can affect scores", "可以，熟悉題目可能影響成績"), t("至少间隔 8 周，且须有可用的测验版本", "At least eight weeks apart, subject to available test versions", "至少間隔 8 週，且須有可用的測驗版本"), t("由心理师根据量表和上次测验时间判断", "Depends on the test and time since your last assessment", "由心理師根據量表和上次測驗時間判斷")],
];


  return <div className={styles.mensaGuide}>
    <div className={styles.thresholdGrid}>
      {membershipExamples.map(({ name, percentile, score, detail, href }) => (
        <article key={name}>
          <strong>{locale === "zh-TW" && <small>百分等級 </small>}{percentile}{locale !== "zh-TW" && <small>{locale === "en" ? "th percentile" : " 百分位"}</small>}</strong>
          <h3><a href={href}>{name} ↗</a></h3>
          <p>{detail}</p>
          <span>{t("标准差 15 ≈", "SD 15 ≈ ", "標準差 15 ≈ ")} {score} {t("分", "", "分")} {percentile === 98 && t(" · 标准差 16 ≈ 132.9 分", " · SD 16 ≈ 132.9", " · 標準差 16 ≈ 132.9 分")}</span>
        </article>
      ))}
    </div>
    <p>{t("1946 年，罗兰·贝里尔和兰斯洛特·韦尔在", "In 1946, Roland Berrill and Lancelot Ware ", "1946 年，羅蘭·貝里爾和蘭斯洛特·韋爾在")}<a href="https://www.us.mensa.org/learn/about/mensas-history/">{t("英国牛津创立门萨", "founded Mensa in Oxford, England", "英國牛津創立門薩")}</a>{t("。加入门萨没有学历或职业门槛。不同智力测验给同一水平标出的分数可能不同，所以门萨用成绩在参照人群中的位置来界定资格。", ". Membership has no education or occupation requirement. Different tests assign different scores to the same relative standing, so Mensa uses percentiles.", "。加入門薩沒有學歷或職業門檻。不同智力測驗給相同水準標出的分數可能不同，所以門薩用成績在常模團體中的位置來界定資格。")}</p>
    <div>
      <h3>{t("门萨要求的第 98 百分位，换算成 IQ 是多少？", "What IQ score is the 98th percentile for Mensa?", "門薩要求的百分等級 98，換算成 IQ 是多少？")}</h3>
      <p>{t("第 98 百分位意味着约 98% 的参照人群得分更低，和答对 98% 的题是两回事。在均值为 100 的正态模型中，这个位置比均值高约 2.054 个标准差。标准差为 15 时约为", "At the 98th percentile, roughly 98% of the reference group score lower. That differs from getting 98% of questions right. On a normal scale centered at 100, this is about 2.054 standard deviations above average. With an SD of 15 that gives ", "百分等級 98 代表你的分數高於常模團體中約 98% 的人。答對率則是你答對的題數占總題數的比例。在平均數為 100 的常態模型中，這個位置比平均數高約 2.054 個標準差。標準差為 15 時約為")} <b>{t("130.8 分", "130.8", "130.8 分")}</b>{t("，换成 16 时约为", ", or with an SD of 16, ", "，換成 16 時約為")} <b>{t("132.9 分", "132.9", "132.9 分")}</b>{t("。", ".", "。")}</p>
      <p>{t("为什么", "Why does ", "為什麼")}<a href="https://www.us.mensa.org/join/testscores/qualifying-test-scores/">{t("美国门萨的成绩表", "American Mensa’s score table", "美國門薩的成績表")}</a>{t("写的是 130 分？上面的数字是理论换算，申请时要查具体量表的合格线。WAIS-IV 看全量表智商（FSIQ），即使工作记忆指数达到 135 分，全量表智商只有 125 分，也未达到 130 分的要求。", " list 130? The calculations above are theoretical. Applications follow the published cutoff for each test. For WAIS-IV, a working memory index of 135 with a full-scale IQ of 125 falls short of the required FSIQ of 130.", "寫的是 130 分？上面的數字是理論換算，申請時要查該版本的入會門檻。WAIS-IV 看全量表智商（FSIQ），即使工作記憶指數達到 135 分，全量表智商只有 125 分，也未達到 130 分的要求。")}</p>
    </div>
    <figure className={styles.mensaPeople}>
      <figcaption>{t("每 1,000 人中，有多少人达标？", "How many people in 1,000 reach each cutoff?", "每 1,000 人中，有多少人達標？")}</figcaption>
      <dl>
        {membershipExamples.map(({ short, percentile, share, score }) => {
          const count = Math.round((100 - percentile) * 10);
          return <div key={short}>
            <dt>{short}<small>{t("第 ", "P", "百分等級 ")} {percentile} {t("百分位 · 前", " · top ", " · 前")} {share}</small></dt>
            <dd>
              <svg aria-hidden="true" viewBox="0 0 476 32" fill="currentColor">
                {Array.from({ length: 20 }, (_, index) => (
                  <path key={index} data-lit={index < count} transform={`translate(${index * 24} 0)`}
                    d="M10 0a5 5 0 1 1 0 10 5 5 0 1 1 0-10ZM1 21v-3q0-6 6-6h6q6 0 6 6v3a2 2 0 0 1-4 0v-3h-.5v12a2 2 0 0 1-4 0v-7h-1v7a2 2 0 0 1-4 0V18H5v3a2 2 0 0 1-4 0Z" />
                ))}
              </svg>
              <span><b>{count}</b> {t("人", count === 1 ? " person" : " people", "人")}<small>IQ ≈ {score}</small></span>
            </dd>
          </div>;
        })}
      </dl>
      <p>{t("每个彩色人形代表 1 人。图中只展示分数最高的 20 人，三行按同一组人比较，人数不能相加。IQ 按均值 100、标准差 15 的正态模型估算。", "Each colored icon represents one person. Only the top 20 are shown. The person in the top 0.1% also belongs to the top 1% and the top 2%, so don’t add the rows together. IQ estimates assume a normal distribution with mean 100 and SD 15.", "每個彩色人形代表 1 人。圖中只展示分數最高的 20 人，三列都以同一千人為例，符合較高門檻的人也算在前一列裡，因此人數不能相加。IQ 按平均數 100、標準差 15 的常態模型估算。")}</p>
    </figure>
    <p>{t("想知道自己的分数落在哪里？在", "Move the marker on the ", "想知道自己的分數落在哪裡？在")}<a href="#iq-score-ranges">{t("IQ 分数分布图", "IQ distribution chart", "IQ 分數分布圖")}</a>{t("上移动标记，查看理论百分位和区间占比。比较不同报告前，先核对", " to see the estimated percentile for a score and the percentage of people in each score range. Before comparing reports, check the ", "上移動標記，查看理論百分等級和區間佔比。比較不同報告前，先核對")}<a href="#iq-scale-note">{t("量表的标准差", "standard deviation", "量表的標準差")}</a>{t("。费马的", ". FermatMind’s ", "。費馬的")}<a href="#iq52-scoring-formulas">{t("参考分", "estimated score", "參考分")} </a>{t("也用 100 和 15 换算，但尚无公开人群常模，不能据此推断实际排名。还可以了解", " uses a mean of 100 and a standard deviation of 15. Without published population norms it cannot establish your rank. Learn ", "也用 100 和 15 換算，但尚無公開母群體常模，不能據此推斷實際排名。還可以了解")}<a href="#online-accuracy">{t("测量误差如何影响结果", "how measurement error affects results", "測量誤差如何影響結果")}</a>{t("。", ".", "。")}</p>
    <div id="iq-test-comparison" className={styles.routeChoice}>
      <h3 id="iq-test-comparison-title">{t("在线智商测试、门萨入会测验和心理师评估，怎么选？", "Online IQ test, Mensa test or professional assessment?", "線上智力測驗、門薩入會測驗和心理師評估，該怎麼選？")}</h3>
      <p>{t("先看你打算把结果用在哪里。想了解自己的推理表现，可以在线自测。", "Choose based on what you need. Try a self-test to explore reasoning skills. ", "先看你打算把結果用在哪裡。想了解自己的推理表現，可以線上自測。")}<b>{t("美国门萨的入会测验只告诉你是否达标。", "American Mensa’s test tells you whether you qualify. ", "美國門薩的入會測驗只告訴你是否達標。")}</b>{t("如果学校要求提交智力评估报告，预约前先问清楚学校接受哪些", "If a school requires a formal report, first ask which ", "如果學校要求提交智力評估報告，預約前先問清楚學校接受哪些")}<a href="#classic-iq-tests">{t("智力量表和版本", "tests and editions it accepts", "智力量表和版本")}</a>{t("。", ".", "。")}</p>
      <table className={styles.routeTable} aria-labelledby="iq-test-comparison-title">
        <thead><tr><th scope="col">{t("你的目标", "Your goal", "你的目標")}</th>{testRoutes.map(({ name, goal, icon: Icon }) =>
          <th scope="col" key={name}><Icon size={23} strokeWidth={1.7} aria-hidden /><strong>{goal}</strong><span>{name}</span></th>
        )}</tr></thead>
        <tbody>{routeDetails.map(([label, ...cells]) => <tr key={label}>
          <th scope="row">{label}</th>
          {cells.map((cell, i) => <td key={testRoutes[i].name} data-label={testRoutes[i].label}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
      <p className={styles.routeNote}>{t("美国门萨的", "For US applicants, see American Mensa’s ", "美國門薩的")}<a href="https://www.us.mensa.org/join/testing/">{t("测验安排", "testing arrangements", "測驗安排")}</a>{t("与", " and ", "與")}<a href="https://www.rochester.us.mensa.org/join-mensa.php/">{t("罗切斯特分会的年龄要求", "Rochester Mensa’s age requirements", "羅切斯特分會的年齡要求")}</a>{t("仅供参考。其他地区请查当地分会规定。", ". Outside the US, check with your national Mensa organization.", "僅供參考。其他地區請查當地分會規定。")}</p>
    </div>
    <div className={styles.mensaDecision}>
      <h3>{t("网上测出 IQ 130 分，能用来申请门萨吗？", "Can I join Mensa with an online IQ score of 130?", "線上測出 IQ 130，可以申請加入門薩嗎？")}</h3>
      <p><b>{t("费马的在线自测成绩不能作为入会证明。", "FermatMind results cannot serve as proof for admission. ", "費馬的線上自測成績不能作為入會證明。")}</b>{t("即使分数相同，自行答题也缺少正式测验的身份核验和监考环节。", "Self-testing lacks identity checks and supervision, even if the score matches. ", "即使分數相同，自行作答時也沒有監考人員核對身分、監督作答。")}<a href="https://www.mensa.org/getting-your-iq-tested-faqs/">{t("国际门萨", "Mensa International", "國際門薩")}</a>{t("也明确说明，官网的 IQ Challenge 仅供练习。", " also describes its online IQ Challenge as practice only.", "也明確說明，官網的 IQ Challenge 僅供練習。")}</p>
      <p>{t("如果已有受监督的正式测验报告，可先向当地分会确认是否接受该版本，再按要求", "If you’ve already taken a supervised test, ask your local chapter whether it accepts that edition and how to ", "如果已有受監督的正式測驗報告，可先向當地分會確認是否接受該版本，再按要求")}<a href="https://www.us.mensa.org/join/testscores/qualifyingscorefaq/">{t("提交成绩证明", "submit evidence", "提交成績證明")}</a>{t("。没有符合要求的报告，可以直接预约分会的入会测验。", ". Otherwise, book an admission test with your chapter.", "。沒有符合要求的報告，可以直接預約分會的入會測驗。")}</p>
    </div>
  </div>;
}

function IqTopics({ locale }: { locale: IqAnLocale }) {
  const t = iqAnText(locale);
  const atlas = globalHistoryAtlasPath(locale, "cox-1926");
  const byField = (field: string) => `${atlas}?field=${encodeURIComponent(field)}#atlas-rows`;
  const topics = [
    [LibraryBig, t("历史名人智商图鉴", "Historical IQ estimates", "歷史名人智商圖鑑"), t("查阅 301 位历史人物的两阶段估值，了解考克斯如何根据传记资料估算智商。", "Compare estimates for childhood and youth across 301 profiles and see how Cox used biographies to estimate IQ.", "查閱 301 位歷史人物的兩階段估值，了解考克斯如何根據傳記資料估算智商。"), [
      [t("全部 301 人", "All 301 profiles", "全部 301 人"), atlas], [t("研究方法", "Research methods", "研究方法"), atlas + "#atlas-method"],
    ]],
    [Shapes, t("按领域查找名人", "Browse by field", "按領域查詢名人"), t("想找牛顿以外的科学家，或看看哪些作家和艺术家也收录在这项研究里？", "Explore scientists beyond Newton or look up writers and artists in Cox’s study.", "想找牛頓以外的科學家，或看看哪些作家和藝術家也收錄在這項研究裡？"), [
      [t("科学技术", "Science and technology", "科學技術"), byField(t("科学技术", "Science & technology", "科學技術"))], [t("文学", "Literature", "文學"), byField(t("文学", "Literature", "文學"))], [t("艺术设计", "Art and design", "藝術設計"), byField(t("艺术设计", "Arts & design", "藝術設計"))],
    ]],
    [ChartSpline, t("IQ 分数与百分位", "IQ scores and percentiles", "IQ 分數與百分等級"), t("在分布图上选一个分数，查看理论百分位，再比较不同量表的分数差异。", "Pick a score to see its theoretical percentile and compare scales.", "在分布圖上選一個分數，查看理論百分等級，再比較不同量表的分數差異。"), [
      [t("IQ 分布图", "IQ distribution", "IQ 分布圖"), "#iq-score-ranges"], [t("标准差与换算", "Score conversion", "標準差與換算"), "#iq-scale-note"],
    ]],
    [Timer, t("智商与年龄", "IQ and age", "智商與年齡"), t("为什么各年龄组的平均 IQ 都能是 100？记忆力和词汇能力会同时达到高峰吗？", "Why can every age group average 100? Do memory and vocabulary peak together?", "為什麼各年齡組的平均 IQ 都能是 100？記憶力和詞彙能力會同時達到高峰嗎？"), [
      [t("各年龄段平均 IQ", "Average IQ by age", "各年齡層的平均 IQ"), "#average-iq-by-age"], [t("认知高峰", "Cognitive peaks", "認知高峰"), "#iq-age-peaks"],
    ]],
    [Award, t("高智商与门萨", "High IQ and Mensa", "高智商與門薩"), t("了解门萨所说的前 2% 意味着什么，以及申请入会时哪些成绩可以作为证明。", "What does it mean to score in the top 2%? See which test results Mensa accepts.", "了解門薩所說的前 2% 意味著什麼，以及申請入會時哪些成績可以作為證明。"), [
      [t("门萨入会标准", "Mensa requirements", "門薩入會標準"), "#mensa"], [t("测验对比", "Compare tests", "比較不同測驗"), "#iq-test-comparison"],
    ]],
    [Microscope, t("智商测试的科学依据", "The science behind IQ tests", "智力測驗的科學依據"), t("比较韦氏和瑞文测验考察的能力，了解怎样判断在线智商测试的可靠性。", "Compare Wechsler and Raven’s tasks and learn how to evaluate online results.", "比較魏氏和瑞文氏測驗各自評量哪些能力，了解如何判斷線上智力測驗是否可靠。"), [
      [t("经典智力量表", "Classic tests", "經典智力量表"), "#classic-iq-tests"], [t("在线测试准吗", "Test accuracy", "線上測驗準嗎"), "#online-accuracy"],
    ]],
  ] as const;
  return <nav className={styles.iqTopics} id="iq-topics" aria-labelledby="iq-topics-title">
    <h3 id="iq-topics-title">{t("名人智商图鉴与 IQ 专题", "Famous people’s IQs and related topics", "名人智商圖鑑與 IQ 專題")}</h3>
    <ul>{topics.map(([Icon, title, description, links]) => <li key={title}>
      <h4><Icon size={21} aria-hidden />{title}</h4>
      <p>{description}</p>
      <div>{links.map(([label, href]) => href.startsWith("#")
        ? <a key={href} href={href}>{label}</a>
        : <Link key={href} href={href} prefetch={false}>{label}</Link>)}</div>
    </li>)}</ul>
  </nav>;
}

function IqJourney({ locale, samplePath, start }: { locale: IqAnLocale; samplePath: string; start: ReactNode }) {
  const t = iqAnText(locale);
  const sample = getSample(locale);
  const sampleAccuracy = sample.percentCorrect?.toFixed(1);
  return <>
    <ol className={styles.iqJourney}>
      <li>
        <h3><span>1</span>{t("观察规律，选择答案", "Find the rule and choose an answer", "觀察規律，選擇答案")}</h3>
        <p>{t("做图形题时，先看哪些地方变了，再看每一步是否遵循同一条规律。遇到记忆题，请留意短暂显示的材料。", "Notice what changes between shapes. Does the same rule explain every step? On memory items, watch for prompts that appear only briefly.", "做圖形題時，先找出哪些地方變了，再看每一步是否都符合相同的規律。做記憶題時，請留意畫面上短暫出現的資訊。")}</p>
        <IqPracticePattern locale={locale} />
        <small>{t("本页开答区的前 3 题计入成绩，答完后保留答案，从第 4 题继续。", "The first three test questions at the top of this page count toward your result. Your answers carry over to the full test, starting at question four.", "頁首作答區的前 3 題會計入成績。系統會保留答案，讓你從第 4 題繼續。")}</small>
      </li>
      <li>
        <h3><span>2</span>{t("了解 IQ 参考分怎么算", "How your IQ score is estimated", "了解 IQ 參考分怎麼算")}</h3>
        <p>{t("正确率只看答对了多少题。模型还会考虑你答对了哪些题，以及每道题的预设难度等因素。因此，答对题数相同，参考分也可能不同。", "Your percentage is the share of questions you got right. The model also considers which ones you answered correctly and their preset difficulty. Two people with the same number correct can get different IQ estimates.", "答對率是答對題數除以總題數。模型還會考慮你答對了哪些題，以及每道題的預設難度等因素。因此，答對題數相同，參考分也可能不同。")}</p>
        <div className={styles.scoreExample}>
          <strong>{t("同一份答卷，两种读法", "Two ways to read the same answers", "同一份答卷，兩種讀法")}</strong>
          <div>{t("答对", "Correct answers: ", "答對")} {sample.correct} / {sample.total} {t("题", " questions", "題")} <ArrowRight aria-hidden size={16}/><b>{sampleAccuracy}%</b></div>
          <div>{t("逐题作答记录", "Item responses", "逐題作答紀錄")} <ArrowRight aria-hidden size={16}/><b>IQ {scoringSample.score}</b></div>
          <small>{t("交卷后免费查看答对题数和正确率。IQ 参考分由模型单独估算。", "See how many you got right and your percentage score for free. The model uses individual responses to estimate IQ.", "交卷後免費查看答對題數和答對率。IQ 參考分由模型單獨估算。")}</small>
        </div>
        <a href="#iq52-scoring-formulas">{t("查看 IQ 计分原理", "See the scoring method", "查看 IQ 計分原理")} <ArrowRight aria-hidden size={16}/></a>
      </li>
      <li>
        <h3><span>3</span>{t("对照报告，看看各题型表现", "Compare results by task", "對照報告，看看各題型表現")}</h3>
        <p>{t("先看 IQ 参考分和估算区间，再对照每类题的题量。样张里，视觉空间题答对得更少，但在这类题里答对的比例反而更高。", "Read the IQ estimate alongside its interval. Then compare the fraction correct for each task. In this sample, 6 out of 8 on spatial reasoning is a higher success rate than 10 out of 14 on visual patterns.", "先看 IQ 參考分和估計區間，再看各題型的總題數。範例中，視覺空間題只有 8 題，圖形規律題有 14 題。前者雖然答對的題數較少，答對率卻比較高。")}</p>
        <div className={styles.reportExample}>
          <strong>{t("报告样张 · IQ 参考分", "Sample report · Estimated IQ", "報告範例 · IQ 參考分")} {scoringSample.score}</strong>
          <small>{t("95% 模型估算区间为", "95% model interval: ", "95% 模型估計區間為")} {scoringSample.interval}</small>
          {sample.dimensions.filter(d => d.code === "VSPR" || d.code === "VSI").map(d =>
            <div key={d.code}>{d.code === "VSPR" ? t("图形规律", "Visual patterns", "圖形規律") : t("视觉空间", "Spatial reasoning", "視覺空間")}
              <i aria-hidden><i style={{width:`${d.percentCorrect}%`}} /></i>
              <b>{d.correct}/{d.total}</b></div>)}
          <small>{t("含 IQ 参考分和题型明细的完整报告可按次选购。", "The full report with estimated IQ and task details is an optional one-time purchase.", "含 IQ 參考分和題型明細的完整報告可單次購買。")}</small>
        </div>
        <Link href={samplePath}>{t("查看完整报告样张", "Explore the sample report", "查看完整報告範例")} <ArrowRight aria-hidden size={16}/></Link>
      </li>
    </ol>
    {start && <div className={styles.journeyEnd}>{start}
      <div>{[t("52 道原创题", "52 original questions", "52 道原創題"),t("约 30 分钟", "About 30 minutes", "約 30 分鐘"),t("无需注册", "No account needed", "無需註冊")].map(item => <span key={item}><Check size={15} aria-hidden/>{item}</span>)}</div>
    </div>}
  </>;
}

function IqAccuracy({ locale, question, start, samplePath }: { locale: IqAnLocale; question: string; start: ReactNode; samplePath: string }) {
  const t = iqAnText(locale);
  const sample = getSample(locale);
  const interval = sample.irt?.interval;
  const score = Number(sample.irt?.label);
  const x = (value: number) => 24 + (value - 90) * 9;
  const rows = sample.dimensions.flatMap(({code, correct, total}) =>
    (code === "VSPR" || code === "WMR") && correct !== null && total && correct < total
      ? [{name: code === "VSPR" ? t("图形规律", "Visual patterns", "圖形規律") : t("工作记忆", "Working memory", "工作記憶"), correct, total}] : []);
  return <Section id="online-accuracy" question={question} title={t("在线 IQ 测试准吗？", "Are online IQ tests accurate?", "線上 IQ 測驗準嗎？")}
    lead={t("在线智商测试能反映你这次做推理题的表现。要判断一个分数有多准，还要看题目如何校准、用谁作比较，以及测量误差有多大。费马 52 题使用预设参数估算 IQ 参考分，目前没有公开的同龄人常模，不能据此判断你超过了多少同龄人。", "An online test can show how you handled specific reasoning tasks. Precision depends on item calibration, the comparison group and measurement error. FermatMind uses preset parameters for its 52 items and has no published age norms, so it cannot tell you how many peers you outscored.", "線上智力測驗能反映你這次解推理題的表現。要判斷一個分數有多準，還要看題目如何校準、用誰作比較，以及測量誤差有多大。費馬 52 題使用預設參數估算 IQ 參考分，目前沒有公開的同齡常模，不能據此判斷你超過了多少同齡者。")}>
    <div className={styles.accuracyGuide}>
      {interval && Number.isFinite(score) && <div className={styles.accuracyPair}>
        <div>
          <h3>{t("网上测出 IQ", "How precise is an online IQ score of ", "網路上測出 IQ")} {score}{t("，误差有多大？", "?", "，誤差有多大？")}</h3>
          <p>{t("以", "In the ", "在")}{locale==="zh-TW"?"":" "}<a href={samplePath}>{t("费马公开报告样张", "FermatMind sample report", "費馬公開報告範例")}</a>{t("为例，", ", ", "中，")}{score} {t("是这份答卷的参考分，", " is the estimated score and the ", "是這份答卷的參考分，")}<strong>{t("95% 模型估算区间为", "95% model interval is ", "95% 模型估計區間為")} {interval.join("–")}{t(" 分", "", " 分")}</strong>{t("。模型根据每道题的作答情况估算分数和区间，换一份答卷，区间也可能变宽或变窄。", ". The model uses individual responses, so a different response pattern can produce a wider or narrower interval.", "。模型根據每道題的作答情況估算分數和區間，換一份答卷，區間也可能變寬或變窄。")}</p>
          <p>{t("这里的 95% 描述模型估算的不确定性。它既不代表测试有 95% 的准确率，也不保证下次得分落在这段范围内。", "The 95% describes uncertainty in the model estimate. It neither means the test is 95% accurate nor guarantees your next score will fall inside the interval.", "這裡的 95% 描述模型估算的不確定性。它既不代表測驗有 95% 的準確率，也不保證下次得分落在這段範圍內。")}</p>
          <a href="#iq52-scoring-formulas">{t("查看参考分和区间的计算方法", "How the estimate and interval are calculated", "查看參考分和區間的計算方法")}</a>
        </div>
        <figure className={styles.precisionBand}>
          <strong>{t("费马 52 题报告样张", "FermatMind · 52-question sample", "費馬 52 題報告範例")}</strong>
          <svg viewBox="0 0 408 166" role="img" aria-label={t(`参考分 ${score}，95% 模型估算区间 ${interval[0]} 至 ${interval[1]} 分`, `Estimated IQ ${score}, 95% model interval ${interval[0]} to ${interval[1]}`, `參考分 ${score}，95% 模型估算區間 ${interval[0]} 至 ${interval[1]} 分`)}>
            <defs><linearGradient id="iqPrecision"><stop stopColor="#245aff"/><stop offset="1" stopColor="#7546e6"/></linearGradient></defs>
            <rect x="24" y="83" width="360" height="10" rx="5" fill="#e0e6fa"/>
            <rect x={x(interval[0])} y="83" width={x(interval[1])-x(interval[0])} height="10" fill="url(#iqPrecision)"/>
            {[90,...interval,130].map(v=><g key={v}>
              <path d={`M${x(v)} 77v22`} stroke={interval.includes(v) ? "#364ee0" : "#a8b3cf"} strokeWidth="2"/>
              <text x={x(v)} y="125" fill={interval.includes(v) ? "#243aa7" : "#63708e"}>{v}</text>
            </g>)}
            <text x={x(score)} y="48" fontSize="42" fontWeight="750" fill="#1d44d7">{score}</text>
            <path d={`M${x(score)} 58V88`} stroke="#2649de" strokeWidth="2"/>
            <circle cx={x(score)} cy="88" r="12" fill="#2957ff" opacity=".18"/>
            <circle cx={x(score)} cy="88" r="7" fill="#2957ff" stroke="white" strokeWidth="3"/>
            <text x="204" y="158" fill="#414e71">{t("95% 模型估算区间", "95% model interval", "95% 模型估計區間")}</text>
          </svg>
          <figcaption>{t("圆点标出参考分，蓝紫色带标出这份答卷的估算区间。两端分别取整。", "The dot marks the estimate. The shaded band shows the interval for these answers. Both endpoints are rounded to whole numbers.", "圓點標出參考分，藍紫色帶標出這份答卷的估計區間。兩端的分數都以整數顯示。")}</figcaption>
        </figure>
      </div>}
      <div className={styles.accuracyPair}>
        <div>
          <h3>{t("正确率更高，代表这项能力更强吗？", "Does higher accuracy mean a stronger skill?", "答對率更高，代表這項能力更強嗎？")}</h3>
          <p>{t("样张里，图形规律答对 10/14 题，正确率约 71.4%。工作记忆答对 3/4 题，正确率为 75%。只看比例，工作记忆略高。", "The sample shows 10/14 on patterns (71.4%) and 3/4 on working memory (75%). Memory looks slightly higher.", "範例裡，圖形規律答對 10/14 題，答對率約 71.4%。工作記憶答對 3/4 題，答對率為 75%。只看比例，工作記憶略高。")}</p>
          <p><strong>{t("一道题就能让这两项的顺序互换。", "One answer can reverse the order. ", "一道題就能讓這兩項的順序互換。")}</strong> {t("如果只多答对一道图形规律题，正确率就会升到 78.6%。工作记忆只有 4 题，多答对一道就增加 25 个百分点。", "One more correct pattern would raise accuracy to 78.6%. With just four memory questions, one answer changes accuracy by 25 percentage points.", "如果只多答對一道圖形規律題，答對率就會升到 78.6%。工作記憶只有 4 題，多答對一道就增加 25 個百分點。")}</p>
          <p>{t("各组题量和难度不同。读分项时，先看答对几题、总共几题，再回想卡在哪一步。单凭这次的比例差，无法确定哪项能力更强。", "The groups differ in size and difficulty. Check how many questions you answered correctly out of the total in each group, then look at where you got stuck. These percentages alone can’t tell you which skill is stronger.", "各組題量和難度不同。讀分項時，先看答對幾題、總共幾題，再回想卡在哪一步。單憑這次的比例差，無法確定哪項能力更強。")}</p>
        </div>
        {rows.length === 2 && <IqAccuracyExample locale={locale} rows={rows} />}
      </div>
      <div className={styles.accuracyEvidence}>
        <h3>{t("怎么判断一套在线智商测试是否可靠？", "How do you know if an IQ test is trustworthy?", "怎麼判斷一套線上智力測驗是否可靠？")}</h3>
        <p><a href={iqGuideSources.online}>{t("Germine 等人（2012）", "Germine et al. (2012)", "Germine 等人（2012）")}</a>{t("比较了多项认知和知觉任务，发现网络样本与传统招募或实验室样本在平均表现、分数离散程度和内部信度上没有系统性差异。这项研究说明线上测量有可行性，具体到费马 52 题，仍要单独检验。", " found no systematic differences in average scores, score variability or internal reliability between online and conventional samples on the cognitive and perceptual tasks they studied. FermatMind’s 52 questions still need separate validation.", "比較了多項認知和知覺任務，發現網路樣本與傳統招募或實驗室樣本在平均表現、分數離散程度和內部信度上沒有系統性差異。這些結果支持在線上進行這類測量。費馬 52 題的信度和效度仍需另外檢驗。")}</p>
        <dl>
          <div><dt>{t("信度", "Reliability", "信度")}</dt><dd><strong>{t("换个时间测，结果还稳定吗？", "Would scores hold up over time?", "換個時間測，結果還穩定嗎？")}</strong>{t("内部一致性看同组题的表现是否相关。重测信度看同一批人隔一段时间再测，两次得分有多一致。用相同答案算出相同分数，只能说明计分规则一致。", " Internal consistency looks at how closely responses to related questions track one another. Test–retest reliability asks whether the same people get consistent scores when they take the test again under similar conditions. Scoring the same answers twice only checks the scoring procedure.", "內部一致性看同組題的表現是否相關。重測信度看同一批人隔一段時間再測，兩次得分有多一致。用相同答案算出相同分數，只能說明計分規則一致。")}</dd></div>
          <div><dt>{t("效度", "Validity", "效度")}</dt><dd><strong>{t("分数能支持什么判断？", "What conclusions does the evidence support?", "能根據分數做哪些判斷？")}</strong>{t("要判断图形题能否反映推理能力，可以看它与其他推理测验的关系。若要用来预测工作表现，还需要岗位和实际绩效方面的证据。", " To see whether a pattern task measures reasoning, compare scores with results on established reasoning tests. Predicting job performance would require evidence linking those scores to actual performance in that role.", "要判斷圖形題能否反映推理能力，可以看它與其他推理測驗的關係。若要用來預測工作表現，還得研究分數和特定職務的實際績效有什麼關係。")}</dd></div>
          <div><dt>{t("常模", "Norms", "常模")}</dt><dd><strong>{t("报告里和你比较的是谁？", "Who are you compared with?", "報告裡和你比較的是誰？")}</strong>{t("先查参照人群的年龄、样本来源和测验版本。把量尺均值设为 100，并不能说明有代表性的人群实际测出了这个平均分。", " Check the ages of the people in the reference group, how they were recruited and which test edition they took. Choosing a mean of 100 does not establish representative norms.", "先查常模樣本的年齡、來源和測驗版本。即使量尺的平均數設為 100，也要看樣本能否代表你想比較的那群人。")}</dd></div>
        </dl>
        <p>{t("费马公开了", "FermatMind publishes its ", "費馬公開了")}<a href="#iq52-scoring-formulas">{t("计分方法", "scoring method", "計分方法")}</a>{t("和", " and a ", "和")}<a href={samplePath}>{t("报告样张", "sample report", "報告範例")}</a>{t("。仅凭这两项资料，无法给出本题本的重测信度，也无法判断它与韦氏量表的分数有多接近。可参阅", ". These materials alone cannot establish test–retest reliability or show how closely scores agree with Wechsler results. See the ", "。僅憑這兩項資料，無法得知這套題目的重測信度，也無法判斷它與魏氏量表的分數有多接近。可參閱")}<a href={iqGuideSources.standards}>{t("《教育和心理测验标准》", "Standards for Educational and Psychological Testing", "《教育和心理測驗標準》")}</a>{t("。", ".", "。")}</p>
      </div>
      <div className={styles.accuracyRepeat}>
        <h3>{t("第二次 IQ 测试高了 5 分，说明智商提高了吗？", "Does a five-point gain mean my IQ improved?", "重測 IQ 多了 5 分，代表智力提高了嗎？")}</h3>
        <p><strong>{t("只凭 5 分的差距无法判断。", "Five points alone can’t tell you. ", "只憑 5 分的差距無法判斷。")}</strong> {t("比如第一次测出 110，第二次测出 115，第一次报告里的估算区间只描述那次作答。要判断两次变化有多可靠，还需要了解该测验的重测误差。", "If you scored 110 and then 115, the first interval describes only the first attempt. You would need evidence on retest error to judge the change.", "例如第一次測出 110，第二次測出 115，第一次報告裡的估計區間只描述那次作答。要判斷兩次變化有多可靠，還需要了解該測驗的重測誤差。")}</p>
        <div>
          <div><h4>{t("两次都做了相同的题？", "Did you repeat the same items?", "兩次做的是同一套題目嗎？")}</h4><p><a href="https://pubmed.ncbi.nlm.nih.gov/17371085/">{t("Hausknecht 等人汇总了 50 项研究", "Hausknecht and colleagues reviewed 50 studies", "Hausknecht 等人彙整了 50 項研究")}</a>{t("，发现重复使用同一套题时，练习效应更明显。试着换一道陌生题，看自己能否独立找出规律。", " and found larger practice effects when items were reused. Try applying the rule to an unfamiliar question.", "，發現重複使用同一套題時，練習效應更明顯。試著換一道陌生題，看自己能否獨立找出規律。")}</p></div>
          <div><h4>{t("两次作答条件一样吗？", "Were conditions similar?", "兩次作答條件一樣嗎？")}</h4><p>{t("全卷不限时，但记忆材料只短暂显示。如果第一次被通知打断，第二次在安静环境中完成，分数差异可能与干扰有关。比较前先核对设备、休息状态和作答环境。", "There’s no overall timer, but memory prompts disappear quickly. A notification during the first attempt may have interrupted recall. Before comparing scores, consider your device, how rested you were and whether you had a quiet place to work both times.", "整份測驗不限時，但記憶材料只短暫顯示。如果第一次被通知打斷，第二次在安靜環境中完成，分數差異可能與干擾有關。比較前先核對裝置、休息狀態和作答環境。")}</p></div>
        </div>
      </div>
      <aside><div><strong>{t("什么时候需要正式智力评估？", "When should I get a formal assessment?", "什麼時候需要正式智力評估？")}</strong>
        <p>{t("想了解解题表现，可以先在线自测。需要向学校或机构提交报告时，先确认对方认可的量表和施测方式。专业人员还能观察解题过程、结合个人情况解释结果。费马自测不能用于临床诊断、教育安置或招聘筛选。", "An online self-test can help you explore how you solve problems. If a school or agency requires documentation, ask which tests and providers it accepts. A qualified examiner can observe how you approach tasks and interpret the results in context. FermatMind’s self-test can’t be used for clinical diagnosis, educational placement or hiring decisions.", "想了解解題表現，可以先線上自測。需要向學校或機構提交報告時，先確認對方認可的量表和施測方式。專業人員還能觀察解題過程、結合個人情況解釋結果。費馬自測不能用於臨床診斷、教育安置或徵才篩選。")}</p>
        <a href="#iq-test-comparison">{t("比较在线自测、门萨测验和专业评估", "Compare online tests, Mensa and professional assessment", "比較線上自測、門薩測驗和專業評估")}</a></div>{start}</aside>
    </div>
  </Section>;
}

function IqScience({ locale, question }: { locale: IqAnLocale; question: string }) {
  const t = iqAnText(locale);
  return <Section id="science-frameworks" question={question} title={t("智力测验建立在哪些理论与方法上？", "What is the science behind IQ tests?", "智力測驗如何評估認知能力？")} tone="warm"
    lead={t("智力测验通过多种任务观察一个人怎样推理、处理空间信息和运用知识。研究者用因素分析比较大量受测者的成绩，找出哪些任务的得分经常一起变化。CHC 理论把这些联系分成几个层次，解释了为什么两个人的 IQ 总分相同，擅长的任务却可能不同。", "IQ tests use different tasks to assess how you reason, picture objects in space and draw on what you know. Researchers compare scores across many people using a method called factor analysis. It reveals which tasks tend to go together. The CHC model helps explain why two people with the same IQ score can have different strengths.", "智力測驗讓你做不同類型的題目，觀察你如何推理、處理空間資訊和運用知識。研究人員蒐集許多人的作答結果，再用因素分析找出哪些題型的得分彼此相關。CHC 理論將這些關聯分成幾個層次，說明為什麼兩個人的 IQ 總分相同，擅長的題型卻可能不同。")}>
    <div className={styles.scienceGuide}>
      <div className={styles.scienceIntro}>
        <div>
          <h3>{t("同样是看图，为什么有人擅长找规律，却不擅长转图形？", "Why can I spot patterns but struggle to rotate shapes?", "同樣是看圖，為什麼有人擅長找規律，卻很難想像圖形旋轉後的樣子？")}</h3>
          <p>{t("找出一组图形按什么规则变化，主要用到", "Discovering how a pattern changes draws heavily on ", "從一組圖形歸納出變化規則，主要用到")}<strong>{t("流体推理", "fluid reasoning", "流體推理")}</strong>{t("。判断一个物体旋转后是什么样子，更多依靠", ". Picturing an object after a rotation draws more on ", "。在腦中想像物體旋轉後的樣子，則較仰賴")}<strong>{t("视觉加工", "visual processing", "視覺處理")}</strong>{t("。两道题的材料很像，解题时要做的事却不同。", ". Similar pictures can demand different mental operations.", "。兩道題的材料很像，解題時要做的事卻不同。")}</p>
          <p>{t("在卡特尔–霍恩–卡罗尔（CHC）理论常见的三层模型中，归纳推理等具体能力叫作窄能力。相关的窄能力可以归为一类广域能力。不同广域能力之间的共同成分，可以用一般因素", "One common version of the Cattell–Horn–Carroll (CHC) model has three levels. A narrow ability like induction helps you infer a rule from examples. It belongs to a broader ability called fluid reasoning. What the broad abilities have in common is called the general factor, ", "在卡特爾–霍恩–卡羅爾（CHC）理論常見的三層模型中，歸納推理這類具體的能力稱為「窄能力」。彼此相關的窄能力可歸納為一項「廣域能力」，例如流體推理。不同廣域能力之間的共同成分，可以用一般因素")} <i>g</i>{t(" 概括。", ".", " 概括。")}</p>
          <p>{t("一道矩阵题可能同时用到观察、记忆和推理。要了解某项能力，需要综合多道题的表现。", "Solving a single matrix puzzle can involve noticing details, remembering a pattern and reasoning about it. That’s why researchers look at performance across several questions to assess a skill.", "一道矩陣題可能同時用到觀察、記憶和推理。要了解某項能力，需要綜合多道題的表現。")}</p>
          <a href="https://www.rch.org.au/uploadedFiles/Main/Content/ccch/CCCH-PDP-2015-Sewell-Poulakis-Symeonidis.pdf#page=35">{t("查看 CHC 层级图（第 35–36 页）", "Explore the CHC hierarchy (pp. 35–36)", "查看 CHC 層級圖（第 35–36 頁）")}</a>
        </div>
        <IqAbilityMap locale={locale} />
      </div>
      <div className={styles.sciencePair}>
        <article>
          <h3>{t("瑞文矩阵为什么用图形测推理？", "Why do Raven’s matrices use pictures?", "瑞文氏矩陣測驗為什麼用圖形測推理？")}</h3>
          <p>{t("瑞文渐进矩阵测验让你从备选图形中补上缺失的一格。比如，横向看数量，纵向看方向，能同时满足两个条件的图形才合适。", "You pick the missing piece of a grid. For example, the number of shapes might change across each row while their direction changes down each column. Only one option fits both rules.", "瑞文氏圖形推理測驗讓你從選項中挑出最適合填入空格的圖形。例如，從左到右看數量，從上到下看方向，答案要同時符合這兩個規則。")}</p>
          <p>{t("用图形作答可以减少对词汇的依赖。即使不需要读长句，是否熟悉矩阵的排列方式也可能影响表现。", "Pictures reduce vocabulary demands. Familiarity with the format and understanding the instructions can still matter.", "用圖形作答可以減少對詞彙的依賴。即使不需要讀長句，是否熟悉矩陣的排列方式也可能影響表現。")}</p>
          <a href="#classic-iq-tests">{t("比较瑞文与韦氏智力测验", "Compare Raven’s and Wechsler tests", "比較瑞文氏與魏氏智力測驗")}</a>
        </article>
        <article>
          <h3>{t("开放认知题库 ICAR 怎样检验题目？", "How did ICAR researchers validate their open item bank?", "研究人員如何驗證開放認知題庫 ICAR 的題目？")}</h3>
          <p>{t("Condon 和 Revelle 在 2014 年的研究中考察了四类任务，包括字母与数字序列、语言推理、矩阵推理和三维旋转。", "In 2014, Condon and Revelle studied letter and number series, verbal reasoning, matrices and three-dimensional rotation.", "Condon 和 Revelle 在 2014 年的研究中檢驗了四類題目，包括字母與數字序列、語文推理、矩陣推理和三維旋轉。")}</p>
          <p>{t("研究者把参与者在这些任务上的成绩与其他能力测验的结果作比较。公开题目和方法，方便其他团队用新样本复核这些关系。", "The researchers compared scores on these tasks with scores on other ability tests. By sharing their questions and methods, they made it possible for other teams to check whether the same relationships hold in different groups.", "研究團隊比較了參與者在這些題目和其他能力測驗上的表現。題目與研究方法公開後，其他團隊就能找不同的受測者，檢驗能否觀察到相似的關聯。")}</p>
          <a href={diagramSource}>{t("阅读 ICAR 初始验证研究（PDF）", "Read the initial ICAR study (PDF)", "閱讀 ICAR 初始驗證研究（PDF）")}</a>
        </article>
      </div>
      <div>
        <h3>{t("智商测试的分数能说明什么？", "What can IQ test results tell us?", "智力測驗的分數能說明什麼？")}</h3>
        <div className={styles.scienceStudies}>
          <article>
            <h4>{t("智力测验与学校成绩有多大关联？", "How closely is intelligence related to grades?", "智力測驗與學校成績有多大關聯？")}</h4>
            <strong>ρ = 0.54</strong><span>{t("校正后的相关系数", "Corrected correlation", "校正後的相關係數")}</span>
            <p>{t("Roth 等人汇总了 240 个独立样本，共 105,185 人。总体上，智力测验得分较高的学生，学校成绩也倾向于较高。关联强度随学科和年级而变，不能用这个系数预测某个学生能考几分。", "Roth and colleagues combined 240 independent samples with 105,185 participants. Students who scored higher on intelligence tests tended to get better grades. The link varied by subject and grade level. The correlation alone can’t tell you what one student will score on an exam.", "Roth 等人彙整了 240 個獨立樣本，共 105,185 人。整體而言，智力測驗分數較高的學生，在校成績通常也較好。關聯強度隨學科和年級而變，不能用這個係數預測某個學生能考幾分。")}</p>
            <a href="https://orbilu.uni.lu/handle/10993/38494">{t("Roth 等（2015）· 学校成绩元分析", "Roth et al. (2015) · School grades meta-analysis", "Roth 等（2015）· 學校成績後設分析")}</a>
          </article>
          <article>
            <h4>{t("为什么读 IQ 报告要看常模年份？", "Why check the date of the norms?", "為什麼讀 IQ 報告要看常模年份？")}</h4>
            <strong>{t("2.93 分", "2.93 points", "2.93 分")}</strong><span>{t("常模相隔十年时的平均分差", "Average gap for norms set 10 years apart", "常模相隔十年時的平均分差")}</span>
            <p>{t("Trahan 等人分析了斯坦福–比奈和韦氏测验的 53 组比较，共 3,951 人。用较早的常模换算，分数平均偏高。这种群体差异称为弗林效应，不能据此给个人成绩每十年加减固定分数。", "Trahan and colleagues analyzed 53 comparisons involving 3,951 people who took versions of the Stanford–Binet or Wechsler tests dating from 1972 onward. Scores averaged higher when researchers used older reference groups. This pattern is known as the Flynn effect. It doesn’t tell you how many points to add to or subtract from an individual score.", "Trahan 等人分析了 1972 年以來史丹佛–比奈和魏氏智力測驗的 53 組比較資料，涵蓋 3,951 人。用較早的常模換算，平均分數較高。這種群體差異稱為弗林效應，不能用來推算個人每十年會進步幾分。")}</p>
            <a href="https://pubmed.ncbi.nlm.nih.gov/24979188/">{t("Trahan 等（2014）· 弗林效应元分析", "Trahan et al. (2014) · Flynn effect meta-analysis", "Trahan 等（2014）· 弗林效應後設分析")}</a>
          </article>
        </div>
      </div>
      <aside>
        <h3>{t("费马的八类题型和 CHC 能力一一对应吗？", "Do FermatMind’s tasks map directly to CHC abilities?", "費馬的八類題型和 CHC 能力一一對應嗎？")}</h3>
        <p>{t("不能直接对应。费马按 52 道原创题的任务类型汇总", "No. The report groups the 52 original questions by ", "無法一一對應。費馬依照 52 道原創題的作答結果，整理出")}<a href="#why-us">{t("八类题型表现", "eight task types", "八類題型表現")}</a>{t("，再用", " and uses an ", "，再用")}<a href="#iq52-scoring-formulas">{t("逐题计分模型", "item response model", "逐題計分模型")}</a>{t("估算 IQ 参考分。例如，公开样张中 8 道视觉空间题答对了 6 道，正确率是 75%，无法据此判断视觉加工能力在同龄人中排第几。", " to estimate an IQ reference score. In the sample report, the test taker answered 6 of 8 spatial questions correctly. That 75% is the share they got right. It doesn’t tell you how their visual processing compares with that of others their age.", "估算 IQ 參考分。例如，公開範例中 8 道視覺空間題答對了 6 道，答對率是 75%，無法據此判斷視覺處理能力在同齡者中排第幾。")}</p>
      </aside>
    </div>
  </Section>;
}

function IqReasons({ locale, question, samplePath }: { locale: IqAnLocale; question: string; samplePath: string }) {
  const t = iqAnText(locale);
  const sample = getSample(locale);
  const sampleAccuracy = sample.percentCorrect?.toFixed(1);
  return <Section id="why-us" question={question} title={t("为什么选择费马智商测试？", "Why choose the FermatMind IQ test?", "為什麼選擇費馬智力測驗？")} tone="warm"
    lead={t("费马智商测试用 52 道原创题，帮你了解自己在八类任务中的表现。免注册开答，交卷后免费查看答对题数和正确率。按次选购的完整报告还提供 IQ 参考分、估算区间和题型明细。", "Answer 52 original questions across eight task types without signing up. You can see how many you got right and the percentage correct for free. The optional full report is a one-time purchase and includes your IQ estimate, the model’s estimated range and results by task type.", "費馬智力測驗用 52 道原創題，幫你了解自己在八類任務中的表現。免註冊即可開始作答，交卷後免費查看答對題數和答對率。單次購買的完整報告還提供 IQ 參考分、估計區間和題型明細。")}>
    <div className={styles.reasonLayout}>
      <div>
        <article>
          <Puzzle size={23} aria-hidden/>
          <div><h3>{t("这套智力测试除了找图形规律，还考什么？", "How does a matrix reasoning test differ from a rotation task?", "圖形邏輯測驗之外，還有哪些推理任務？")}</h3>
            <p>{t("42 道核心题涵盖图形规律、视觉空间、数字规律、逻辑推理和语言推理。另有 10 道题考察工作记忆、规划和注意力。", "42 core questions cover visual patterns, spatial reasoning, number series, logic and verbal reasoning. Ten more explore working memory, planning and attention.", "42 道核心題涵蓋圖形規律、視覺空間、數字規律、邏輯推理和語文推理。另外 10 題測的是工作記憶、規劃和注意力。")}</p>
            <p>{t("同样是看图，你可能很快就能发现图案的变化规律，却需要多花一点时间想象物体旋转后的样子。报告会分开列出这两类题的表现。", "Pattern recognition helps you spot a rule across a grid. Spatial reasoning helps you picture a shape after a turn.", "同樣是看圖，你可能很快就能發現圖案的變化規律，卻需要多花一點時間想像物體旋轉後的樣子。報告會分開列出這兩類題的表現。")}</p>
            <a href="#science-frameworks">{t("了解这些任务背后的测量方法", "Explore the science behind these tasks", "了解這些任務背後的測量方法")}</a>
          </div>
        </article>
        <article>
          <ChartNoAxesColumnIncreasing size={23} aria-hidden/>
          <div><h3>{t("IQ 参考分是怎么得出的？", "How is my IQ estimated?", "IQ 參考分是怎麼得出的？")}</h3>
            <p>{t("公开样张答对", "The sample shows ", "公開範例答對")} {sample.correct}/{sample.total} {t("题，正确率为", " correct, or ", "題，答對率為")} {sampleAccuracy}{t("%。费马用逐题作答记录和预设题目参数估算出 IQ 参考分", "%. Using the response pattern and preset item parameters, the model estimates an IQ of ", "%。費馬用逐題作答紀錄和預設題目參數估算出 IQ 參考分")} {sample.irt?.label}{t("，95% 模型估算区间为", " with a 95% model interval of ", "，95% 模型估計區間為")} {sample.irt?.interval?.join("–")}{t("。", ".", "。")}</p>
            <p>{t("你可以对照报告核查计算方法。费马目前没有公开的人群常模，不能把参考分换算成实际同龄人排名。", "Check the calculation against the report. FermatMind has no published population norms, so you can’t infer your actual rank.", "你可以對照報告確認計算方法。費馬目前沒有公開的母群體常模，不能把參考分換算成實際同齡排名。")}</p>
            <a href="#iq52-scoring-formulas">{t("查看计分公式和参数说明", "See formulas and parameters", "查看計分公式和參數說明")}</a>
          </div>
        </article>
        <article>
          <BookOpenText size={23} aria-hidden/>
          <div><h3>{t("看完分数，下一步怎么练？", "What should I practice next?", "看完分數，下一步怎麼練？")}</h3>
            <p>{t("样张中，视觉空间的正确率是 75%，数字规律是 62.5%。看起来差了 12.5 个百分点，但两组各有 8 题，实际只差一道。", "In the sample, the test taker got 75% of the spatial questions right and 62.5% of the number series questions. Each group had eight questions, so the gap of 12.5 percentage points comes down to one correct answer.", "範例中，視覺空間的答對率是 75%，數字規律是 62.5%。兩項答對率相差 12.5 個百分點。兩組各有 8 題，換算下來，視覺空間只多答對 1 題。")}</p>
            <p>{t("先回想解题时卡在哪一步。比如，能看出数列在递增，却猜不到下一项，可以试着比较每一步增加了多少。", "Recall where you got stuck. If you saw a series increasing but couldn’t predict the next number, write out the gaps between neighboring terms.", "先回想解題時卡在哪一步。比如，能看出數列在遞增，卻猜不到下一項，可以試著比較每一步增加了多少。")}</p>
            <a href="#online-accuracy">{t("怎么看题量和分差？", "How much difference can one item make?", "怎麼看題量和分差？")}</a>
          </div>
        </article>
      </div>
      <IqTaskProfile locale={locale} rows={sample.dimensions} />
    </div>
    <div className={styles.reasonFoot}>
      <p><strong>{t("想先看看完整报告？", "Want to see the full report first?", "想先看看完整報告？")}</strong> {t("样张展示同一份答卷的参考分、估算区间和八类题型表现，免费查看。", "See how one sample set of answers translates into an IQ estimate, a model interval and results for all eight task types. The sample is free to view.", "範例展示同一份答卷的參考分、估計區間和八類題型表現，免費查看。")}</p>
      <Link href={samplePath}>{t("查看 52 题报告样张", "View the 52-question sample report", "查看 52 題報告範例")} <ArrowRight size={18} aria-hidden/></Link>
    </div>
  </Section>;
}

function IqCareer({ locale, question }: { locale: IqAnLocale; question: string }) {
  const t = iqAnText(locale);
  return <Section id="career-success" question={question} title={t("智商能预测工作表现和职业成功吗？", "Does IQ predict job performance and career success?", "智商能預測工作表現和職涯發展嗎？")}
    lead={t("有一定的预测作用。研究发现，认知能力测验得分较高的人，平均工作表现也较好。但要判断一个人能否胜任某个岗位、将来能挣多少钱，单看 IQ 分数远远不够。", "To some extent. People with higher cognitive test scores tend to perform better at work on average. An individual score alone can’t tell you whether someone will excel in a particular role or what they will earn.", "有一定的預測力。研究發現，認知能力測驗分數較高的人，平均工作表現也較好。至於你能不能勝任某份工作、未來的薪資有多少，光看 IQ 分數還無法判斷。")}>
    <div className={styles.careerGuide}>
      <div>
        <h3>{t("为什么 IQ 和工作表现的相关系数从 0.51 变成了 0.22？", "Why did the correlation with job performance change from 0.51 to 0.22?", "為什麼 IQ 和工作表現的相關係數從 0.51 變成了 0.22？")}</h3>
        <p>{t("研究者换了样本，也调整了统计方法。比如，公司只录用笔试成绩靠前的人，入职后能追踪到的就只有这部分人的绩效。怎样估计筛选对结果的影响，会改变算出的相关系数。三个年份代表论文发表时间，不能据此判断智力在工作中越来越不重要。", "The studies used different samples and statistical adjustments. If an employer hires only high scorers, researchers can track performance only within that narrower group. How they adjust for selection affects the estimate. The dates mark publication years. They don’t show that cognitive ability has become less important at work.", "各研究採用的樣本和統計方法不同。舉例來說，公司只錄取筆試高分的應徵者，之後也只能追蹤這群人的工作表現。研究者如何校正篩選造成的影響，會改變估計的相關係數。圖上的年份是論文發表時間，無法據此推論智力對工作的影響逐年減弱。")}</p>
        <p className={styles.careerHint}>{t("选择图中的年份或结果，查看研究如何得出这个数字。", "Choose a year or outcome to explore the evidence.", "選擇圖中的年份或結果，查看研究如何得出這個數字。")}</p>
        <div className={styles.careerGrid}>
          <IqCareerChart locale={locale} kind="performance" />
          <IqCareerChart locale={locale} kind="outcomes" />
        </div>
        <p className={styles.careerNote}>{t("相关系数的范围是 −1 到 1。两图只展示 0 到 0.60 的正相关区间。0.22 不代表有 22% 的成功机会。两图的样本和衡量标准不同，不能因为 0.23 略高于 0.22，就断定收入比绩效更容易预测。", "Correlations range from −1 to 1. Both charts zoom in on positive values from 0 to 0.60. A correlation of 0.22 does not mean a 22% chance of success. The studies used different samples and outcomes, so comparing 0.23 with 0.22 cannot tell you whether income is easier to predict than job performance.", "相關係數的範圍是 −1 到 1。兩圖只展示 0 到 0.60 的正相關區間。0.22 不代表有 22% 的成功機會。兩圖的樣本和衡量標準不同，不能因為 0.23 略高於 0.22，就斷定收入比績效更容易預測。")}</p>
      </div>
      <div className={styles.careerGrid}>
        <article>
          <h3>{t("智商高，收入就一定高吗？", "Does a high IQ guarantee a high income?", "智商高，收入就一定高嗎？")}</h3>
          <p>{t("不一定。图中采用了 Strenze 综述里的一组长期追踪数据。参与者接受智力测验时平均不到 19 岁，研究者记录职业和收入时，他们平均已超过 29 岁。早期智力与教育程度的相关系数为 0.56，与收入的相关系数只有 0.23。", "No. In one set of longitudinal results reviewed by Strenze, participants averaged under 19 at testing and over 29 when careers and income were recorded. Intelligence correlated 0.56 with education and 0.23 with income.", "不一定。圖中採用了 Strenze 後設分析中的一組長期追蹤資料。參與者接受智力測驗時平均不到 19 歲，研究者記錄職業和收入時，他們平均已超過 29 歲。早期智力與教育程度的相關係數為 0.56，與收入的相關係數只有 0.23。")}</p>
          <p>{t("例如，两位销售都能看懂报表，收入还会受客户资源和提成规则影响。如果你更看重晋升机会或工作满意度，这三个数字都不能直接回答你的问题。", "Two salespeople might read reports equally well yet earn different commissions because of their accounts or pay plans. These figures also say little about promotions or satisfaction.", "兩位業務人員都能看懂報表，分到的客戶和獎金制度卻可能讓收入相差很大。若你在意的是升遷機會或工作滿意度，這三個數字都無法直接回答你的問題。")}{locale==="en"&&<> To explore how you notice and manage your emotions when a customer pushes back, try the <Link href={`/en/tests/${targets.iq}`}>emotional intelligence test</Link>.</>}{locale==="zh-TW"&&<>想了解客戶提出質疑時，自己怎麼察覺和調節情緒，可以做<Link href={`/zh-TW/tests/${targets.iq}`}>情商測驗（EQ）</Link>。</>}{locale==="zh"&&<>{labels.eqContext}<Link href={`/zh/tests/${targets.iq}`}>{labels.eqLink}</Link>。</>}</p>
        </article>
        <article>
          <h3>{t("招聘能力测验和在线 IQ 测试有什么区别？", "How do hiring assessments differ from online IQ tests?", "企業招募用的能力測驗和線上 IQ 測驗差在哪裡？")}</h3>
          <p>{t("以", "On", "以")} <a href="https://www.criteriacorp.com/candidates/ccat-prep">{t("Criteria 的 CCAT", "Criteria’s CCAT", "Criteria 的 CCAT")}</a>{t(" 为例，考生要在 15 分钟内尽量完成 50 道题。准备这类考试时，除了会解题，还要练习判断何时跳过难题。", ", for example, candidates try to complete 50 questions in 15 minutes. Practicing when to skip a difficult item can help with pacing.", " 為例，考生要在 15 分鐘內盡可能答完 50 題。準備這類測驗時，除了練習解題，也要學會判斷何時該先跳過難題。")}</p>
          <p>{t("费马智商测试共 52 题，全卷不限时。你可以对照", "FermatMind’s 52 questions have no overall time limit. Review your ", "費馬智力測驗共 52 題，整份測驗不限時。你可以對照")}<a href="#why-us">{t("八类题型表现", "eight task types", "八類題型表現")}</a>{t("挑选练习方向。费马参考分无法换算为招聘测验分数，上述研究也没有验证费马对个人绩效的预测能力。", " to choose what to practice. You cannot convert your estimate to a hiring score. These studies did not test FermatMind’s ability to predict job performance.", "挑選練習方向。費馬參考分無法換算為招募測驗的分數，上述研究也沒有驗證費馬對個人工作表現的預測能力。")}</p>
        </article>
      </div>
      <div className={styles.careerAction}>
        <div>
          <h3>{t("用 10 分钟试做一项工作任务", "Try a 10-minute work sample", "用 10 分鐘試做一項工作任務")}</h3>
          <p>{t("假设你要向店长解释，为什么进店的人多了，订单反而少了。上周有 100 人进店，20 人下单。本周有 150 人进店，18 人下单。", "Your store manager wants to know why foot traffic rose but fewer people bought something. Last week, 20 of 100 visitors made a purchase. This week, 18 of 150 did.", "假設你要向店長解釋，為什麼來店的人多了，訂單反而少了。上週有 100 人來店，20 人下單。本週有 150 人來店，18 人下單。")}</p>
          <ol>
            <li><strong>{t("算一算", "Calculate", "算一算")}</strong>{t("比较两周下单人数占进店人数的比例。", "Compare the share of visitors who bought something each week.", "比較兩週下單人數佔來店人數的比例。")}</li>
            <li><strong>{t("写两句话", "Write two sentences", "寫兩句話")}</strong>{t("第一句说清变化，第二句提出一个值得核查的原因。", "State what changed, then suggest one possible cause to check.", "第一句說清變化，第二句提出一個值得確認的原因。")}</li>
            <li><strong>{t("请人复述", "Ask someone to summarize", "請人複述")}</strong>{t("让同事读一遍，看他能否分清已知事实和你的猜测。", "Ask a colleague to read your explanation. Can they tell which part is a fact and which is a hypothesis?", "讓同事讀一遍，看他能否分清已知事實和你的猜測。")}</li>
          </ol>
          <details>
            <summary>{t("查看示范回答和复核方法", "See a sample answer and check your reasoning", "查看示範回答和檢查方法")}</summary>
            <p>{t("“本周进店人数多了 50 人，下单率却从 20% 降到 12%，下单人数少了 2 人。可以先查热门商品有没有缺货，再对照两周的库存记录。”", "“We had 50 more visitors, but conversion fell from 20% to 12%, leaving us with two fewer buyers. Let’s compare inventory records for both weeks to see if popular products sold out.”", "「本週來店人數多了 50 人，購買率卻從 20% 降到 12%，下單人數少了 2 人。可以先查熱門商品有沒有缺貨，再對照兩週的庫存紀錄。」")}</p>
            <p>{t("下单率下降了 8 个百分点。仅凭客流和订单数量还无法确认缺货。复盘时，看看自己卡在计算比例、提出假设，还是向别人解释结果。", "Conversion fell by eight percentage points. Traffic and orders alone cannot confirm a stockout. Did you find it harder to calculate the change, form a hypothesis or explain it?", "購買率下降了 8 個百分點。只看來客數和訂單數還無法確定是否缺貨。回顧時，看看自己卡在計算比例、提出假設，還是向別人解釋結果。")}</p>
          </details>
        </div>
        <aside>
          <h3>{t("按求职目标选择练习", "Practice for your target role", "依求職目標選擇練習")}</h3>
          <p>{t("以下为费马原创练习，时长为估计值。备考指定测验时，请以官方样题和时限为准。", "The times below are estimates for FermatMind’s own exercises. If you’re preparing for a particular hiring test, check the provider’s sample questions and time limits.", "以下為費馬原創練習，時間為預估值。準備特定測驗時，請以官方範例題和時間限制為準。")}</p>
        <ul className={styles.iqPracticeLinks}>
          {[
            ["aptitude-test",t("综合能力倾向", "General aptitude", "綜合能力傾向"),t("30 题 · 约 15 分钟", "30 questions · ~15 min", "30 題 · 約 15 分鐘")],
            ["abstract-reasoning",t("抽象推理", "Abstract reasoning", "抽象推理"),t("24 题 · 约 16 分钟", "24 questions · ~16 min", "24 題 · 約 16 分鐘")],
            ["logical-reasoning",t("逻辑与演绎推理", "Logical and deductive reasoning", "邏輯與演繹推理"),t("24 题 · 约 12 分钟", "24 questions · ~12 min", "24 題 · 約 12 分鐘")],
            ["problem-solving-critical-thinking",t("问题解决与批判性思维", "Problem solving and critical thinking", "問題解決與批判性思維"),t("30 题 · 约 15 分钟", "30 questions · ~15 min", "30 題 · 約 15 分鐘")],
            ["situational-judgement",t("情境判断", "Situational judgment", "情境判斷"),t("25 题 · 约 15 分钟", "25 questions · ~15 min", "25 題 · 約 15 分鐘")],
          ].map(([slug,label,time]) => <li key={slug}><Link prefetch={false} href={`/${locale}/tests/explore/${slug}`}>{label}</Link><span>{time}</span></li>)}
        </ul>
        <p>{t("想判断自己是否喜欢一类工作，可以做", "To explore what kinds of work you might enjoy, try the ", "想判斷自己是否喜歡一類工作，可以做")}<Link href={`/${locale}/tests/holland-career-interest-test-riasec`}>{t("霍兰德职业兴趣测试", "Holland career interest test", "何倫職業興趣測驗（RIASEC）")}</Link>{t("，再找一项实际任务试做。", " and then sample a real task.", "，再找一項實際任務試做。")}</p>
        </aside>
      </div>
    </div>
  </Section>;
}

function IqExperience({ locale, question, samplePath }: { locale: IqAnLocale; question: string; samplePath: string }) {
  const t = iqAnText(locale);
  const sample = getSample(locale);
  const sampleAccuracy = sample.percentCorrect?.toFixed(1);
  return <Section id="testimonials" question={question} title={t("做完费马智商测试，能从报告里看出什么？", "What does your FermatMind IQ test report show?", "做完費馬智力測驗，從報告能看出什麼？")} tone="warm"
    lead={t("交卷后，你可以免费查看答对题数和正确率。按次选购完整报告，还能看到模型估算的 IQ 分数、估算区间和八类题型的表现。下面用同一份公开样张，看看这些数字分别能告诉你什么。", "Your free results show how many questions you got right and your overall accuracy. The full report, available for a one-time payment, adds an estimated IQ score, a range for that estimate and results for eight types of tasks. Here’s how to read one sample report.", "交卷後，你可以免費查看答對題數和答對率。單次購買完整報告，還能看到模型估算的 IQ 分數、估計區間和八類題型的表現。下面用同一份公開範例，看看這些數字分別能告訴你什麼。")}>
    <div className={styles.reportGuide}>
      <div className={styles.reportSummary}>
        <article>
          <h3>{t("免费结果", "Free results", "免費結果")}<span>{t("这次答得怎么样？", "How did I do?", "這次答得怎麼樣？")}</span></h3>
          <div><strong>{sample.correct}<small> / {sample.total} {t("题", " questions", "題")} </small></strong><strong>{sampleAccuracy}%</strong></div>
          <p>{t("每答对一道题计 1 分。样张中答对", "Each correct answer earns one point. In this sample, ", "每答對一題得 1 分。範例中答對")} {sample.correct} {t("道，除以总题数", " correct answers out of ", "題，除以總題數")} {sample.total}{t("，得到整卷正确率。这个百分比表示答对了多少题，不能用来判断超过了多少人。", " questions give an accuracy of 65.4%. That percentage describes the share you got right. It doesn’t tell you how you rank among other people.", "，得到整份測驗的答對率。這個百分比只表示答對的題目占多少，無法推算你贏過多少人。")}</p>
        </article>
        <article>
          <h3>{t("完整报告", "Full report", "完整報告")}<span>{t("IQ 分数怎么看？", "How do I read my IQ score?", "IQ 分數怎麼看？")}</span></h3>
          <div><strong>IQ {sample.irt?.label}</strong><strong>{sample.irt?.interval?.join("–")}<small> {t("估算区间", " estimated range", "估計區間")}</small></strong></div>
          <p>{t("模型根据每道题的作答情况估算出", "The model uses the pattern of answers to estimate an IQ of ", "模型根據每道題的作答情況估算出")} {sample.irt?.label}{t(" 分，旁边的 95% 模型估算区间反映估计的不确定性。即使两个人都答对", ". The 95% interval shows how much uncertainty surrounds that estimate. Two people who get ", " 分。旁邊的 95% 模型估計區間提醒你，這個估計值有不確定性。即使兩個人都答對")} {sample.correct} {t("道题，答对的题目不同，", " questions right may solve different items and receive ", "題，如果答對的題目不同，")}<a href="#iq52-scoring-formulas">{t("估算分数也可能不同", "different estimated scores", "估算分數也可能不同")}</a>{t("。", ".", "。")}</p>
        </article>
      </div>
      <IqReportPairs locale={locale} rows={sample.dimensions} />
      <div className={styles.reportEnd}>
        <div><h3>{t("下次再测，怎样比较两份报告？", "How should I compare two reports?", "下次再測，怎樣比較兩份報告？")}</h3>
          <p>{t("先核对题本和计分版本，再看", "Check the test and scoring versions first. Then compare the ", "先核對題本和計分版本，再看")}<a href="#why-us">{t("八类题型明细", "results for all eight task types", "八類題型明細")}</a>{t("。如果提高的恰好是记得答案的那几题，可以换一道陌生题，试试还能不能说出解题规律。", ". If the gains came from remembering answers, try applying the same rule to a question you haven’t seen before. ", "。如果多答對的剛好都是還記得答案的題目，換一題沒看過的試試，看看自己能不能說出解題規則。")}<a href="#online-accuracy">{t("了解复测分数为什么会变化", "Why retest scores change", "了解重測分數為什麼會變化")}</a></p>
        </div>
        <Link href={samplePath}>{t("查看 52 题完整报告样张", "Open the full 52-question sample report", "查看 52 題完整報告範例")} <ArrowRight size={17} aria-hidden/></Link>
      </div>
    </div>
  </Section>;
}
