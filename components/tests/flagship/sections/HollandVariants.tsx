import { HollandDecisionTw, HollandDecisionEn } from "../../master/HollandDecision";
import enEntry from "@/content/tests/iq-master/opening.en.json";
import {ReportGuide,SampleLink} from "../../master/ReportGuide";
import { DimensionExplorer } from "../../master/DimensionExplorer";
import matrix from "../../master/dimensions.module.css";
import { hollandRoles, flatExampleScores, iarExampleScores } from "@/content/tests/flagship/holland/examples";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import type { FlagshipPrimaryCta } from "@/content/tests/flagship/schema";
import { FlagshipPrimaryLink } from "../FlagshipHero";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { getLocalizedLanding } from "@/lib/tests/localized-landings";
import { hollandDimensions, hollandPoint, hollandReportSamples, hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";
import { HollandFlagshipHexagon } from "@/components/tests/HollandFlagshipInteraction";
import { HollandRoleStories } from "./HollandRoleStories";
import { HollandScoringMethod } from "./HollandScoringMethod";
import {
  HollandAccuracy, HollandLifeStages, HollandOutcomes,
  HollandScience, HollandTakingFlow, HollandCareerChoices,
} from "./HollandEditorialSections";
import iq from "@/components/tests/trio/iq-an-landing.module.css";
import styles from "@/components/tests/holland-flagship.module.css";

function getJobExamples(locale: HollandLocale) {
  const text = hollandChapterText[locale].chapters.getJobExamples;
    return [
    [text.traceAFaultInAPower, text.useAPublishedCircuitDiagramTo, text.inATypicalWeekHowMuch],
    [text.compareTwoDatasetsToExplainA, text.usePublicDataToCompareTwo, text.howMuchTimeDoesTheTeam],
    [text.designAnExhibitionLayoutAndRevise, text.makeTwoEventPostersAskSomeone, text.howMuchOfTheJobIs],
    [text.helpAStudentIdentifyCoursesThat, text.useAPublicCourseCatalogTo, text.howManyAdvisingSessionsDoYou],
    [text.explainWhatTwoInsurancePlansCover, text.inventABudgetAndASet, text.doesTheRoleFocusOnFinding],
    [text.reviewALoanApplicationAndList, text.createAMissingDocumentChecklistFrom, text.whatRulesGuideTheCheckAnd],
  ] as const;
}

function hollandLabels(locale: HollandLocale) {
  return locale === "zh"
    ? hollandDimensions.map(([, label]) => label)
    : getLocalizedLanding(locale, "holland").cards.map(([, label]) => label);
}

const radarOutline = (scores: readonly number[]) =>
  scores.map((score, index) => hollandPoint(index, score * .76).join(",")).join(" ");

function getHollandCodeExamples(locale: HollandLocale) {
  const text = hollandChapterText[locale].chapters.getHollandCodeExamples;
    return [
    {
      key: "distinct", title: text.distinctPeaks, result: "IAS", source: text.illustrativeResult,
      scores: hollandReportSamples[0].dimensions.map(({ score }) => score),
      signal: text.label23PointsSeparateRanks3And,
      read: text.iAAndSStandOut,
      next: text.findAPatternInAPublic,
      href: `/${locale}/career/jobs/data-scientists`, link: text.seeWhatDataScientistsDo,
    },
    {
      key: "tie", title: text.tiedTopScores, result: "IAR", source: text.publicSampleReport,
      scores: iarExampleScores,
      signal: text.iAndABothScore75,
      read: text.theReportBreaksTiesInR,
      next: text.researchOneProblemAndSketchA,
      href: `/${locale}/reports/samples/holland`, link: text.openTheFullIarSampleReport,
    },
    {
      key: "flat", title: text.aFlatProfile, result: text.sixCloseScores, source: text.illustrativeResult2,
      scores: hollandDimensions.map(([code]) => flatExampleScores[code]),
      signal: text.label125PointsFromHighestTo,
      read: text.allSixScoresLieBetween52,
      next: text.spend30MinutesOnEachOf,
      href: `/${locale}/career/interest-worksheet#my-worksheet`, link: text.recordBothTrialsInTheWorksheet,
    },
  ] as const;
}

export function HollandCloseScores({locale}: {locale:HollandLocale}) {
  if(locale==="zh-TW") return <HollandDecisionTw/>;
  if(locale==="en") return <HollandDecisionEn/>;
  const text = hollandChapterText[locale].chapters.HollandCodeComparison;
  return (
    <aside className={styles.zhCodeNote} aria-labelledby="holland-close-scores-heading">
      <h3 id="holland-close-scores-heading">{text.whatIfTheScoresAreClose}</h3>
      <p><strong>{text.checkNeighboringRanks}</strong>{text.whereTheReportConditionsAreMet}</p>
      <p><strong>{text.checkTheShapeOfTheFull}</strong>{text.ifThePopulationStandardDeviationAcross}</p>
    </aside>
  );
}

function HollandCodeComparison({ guide, locale }: { guide: string; locale: HollandLocale }) {
  const text = hollandChapterText[locale].chapters.HollandCodeComparison;
  const t = hollandText(locale);
  const labels = hollandLabels(locale);
  const guideLink = <Link className={styles.zhInlineLink} href={guide} prefetch={false}>
    {text.yourThreeLetterHollandCode}
  </Link>;
  const [distinct,tie,flat]=getHollandCodeExamples(locale);
  function examplePanel(example:typeof tie|typeof flat|typeof distinct){
    return <figure data-holland-code-example={example.key}>
      <figcaption>{example.source} · {example.result}<span>{locale==="en"?"Interest scores":locale==="zh-TW"?"六型興趣分數":"六维兴趣分"} · 0–100</span></figcaption>
      <div className={styles.zhCodeChart}>
        <div className={styles.zhCodeAxis} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
        <dl aria-label={t(`${example.title}的六维兴趣分`, `Six interest scores: ${example.title}`, `${example.title}的六型興趣分數`)}>
          {hollandDimensions.map(([letter], index) => <div key={letter} data-letter={letter}>
            <dt><b>{letter}</b>{labels[index]}</dt>
            <dd><span aria-hidden="true"><i style={{ width: `${example.scores[index]}%` }} /></span><strong>{example.scores[index]}</strong></dd>
          </div>)}
        </dl>
      </div>
      <div className={iq.pairNote}><strong>{example.signal}</strong><p>{example.read}</p><p>{example.next}</p></div>
    </figure>;
  }
  if(locale==="en")return <ReportGuide locale={locale} summary={[
    ["Free results","Which interests come first?","I 75","A 75",<>Investigative and Artistic tie for first place. Try both on the same problem. Would you rather trace the cause or sketch a solution? <a href="#faq-riasec-calculation">See how the scores are calculated</a>.</>],
    ["Holland Code","What does the third letter tell me?","IAR","R 70",<>{guideLink} includes Realistic in third place, five points behind the leaders. Look one place further. Social scores 57.5, leaving a gap of 12.5 points between third and fourth.</>]
  ]} title="Which interests should I explore together?" hint="Start with the public sample, then try two simulated results. The six interests stay in the same order so you can compare them row by row." scale="0–100 per interest" pairs={[
    {label:"Sample report · IAR",question:"If both score 75, why does I come before A?",custom:examplePanel(tie)},
    {label:"Example · IAS",question:"What can I try when three interests stand out?",custom:examplePanel(distinct)},
    {label:"Example · Flat profile",question:"What if all six scores are close?",custom:examplePanel(flat)}
  ]} end={["How close is close?",<>When two adjacent scores in the top three differ by less than five points, eligible reports flag them to read together. If the population standard deviation across all six scores is below 10, start with the suggested activities. Neither rule estimates measurement error. Browse <Link href="/en/career/tests#career-interest-pilot-links" prefetch={false}>careers by Holland Code</Link>, see what <Link href={distinct.href} prefetch={false}>data scientists</Link> do and record two trials in the <Link href={flat.href} prefetch={false}>worksheet</Link>.</>]}
    sample={<SampleLink href={tie.href}>Open the full IAR sample report</SampleLink>}/>;
  if(locale==="zh-TW")return <ReportGuide locale={locale} summary={[
    ["免費測驗結果","哪兩型的分數最高？","I 75","A 75",<>研究型和藝術型並列第一。可以拿同一個問題來試，看看自己比較喜歡查資料找原因，還是畫圖提出解法。<a href="#faq-riasec-calculation">興趣分數怎麼算？</a></>],
    ["三字何倫碼","第三個字母代表什麼？","IAR","R 70",<>實作型比前兩型低 5 分，排在第三。要{guideLink}，還可以對照第四名的社會型 S。這份範例中，S 是 57.5 分，比 R 低 12.5 分。</>]
  ]} title="分數接近時，哪些興趣可以一起探索？" hint="先看公開報告範例，再切換到兩份模擬結果。六型的排列順序相同，方便逐項比較。" scale="每型 0～100 分" pairs={[
    {label:"公開範例 · IAR",question:"同樣是 75 分，為什麼 I 排在 A 前面？",custom:examplePanel(tie)},
    {label:"模擬結果 · IAS",question:"前三型明顯較高，可以試做什麼？",custom:examplePanel(distinct)},
    {label:"模擬結果 · 六型接近",question:"六型分數差不多，從哪裡開始？",custom:examplePanel(flat)}
  ]} end={["分數只差一點，怎麼判斷？",<>前三名中，名次相鄰的兩型相差不到 5 分時，符合提示條件的報告會建議一起看。六型分數的母體標準差小於 10 時，報告會先列出探索方向。這兩項規則都無法估計測量誤差。可以按<Link href="/zh-TW/career/tests#career-interest-pilot-links" prefetch={false}>何倫碼找職涯方向</Link>，看看<Link href={distinct.href} prefetch={false}>資料科學家</Link>平常做哪些事，再用<Link href={flat.href} prefetch={false}>工作表</Link>記錄兩次試做的心得。</>]}
    sample={<SampleLink href={tie.href}>開啟完整 IAR 報告範例</SampleLink>}/>;
  return <ReportGuide summary={[
    ["免费结果","哪两项排在最前？","I 75","A 75",<>这份答卷对研究和艺术的兴趣一样高。两项都可以先试，看看自己更愿意查证原因，还是画出解决方案。<a href="#faq-riasec-calculation">分数怎么算？</a></>],
    ["三字代码","第三个字母怎么读？","IAR","R 70",<>现实型排第三，比前两项低 5 分。读{guideLink}时，别漏看排在第四的社会型 S。它得了 57.5 分，比 R 少 12.5 分。</>]
  ]} title="分数接近时，要把哪些兴趣一起看？" hint="先看固定样张，再切换两份模拟结果。六行顺序保持不变。" scale="六维各 0–100 分" pairs={[
    {label:"固定样张 · IAR",question:"同为 75 分，为什么先写 I？",custom:examplePanel(tie)},
    {label:"模拟结果 · IAS",question:"前三项明显突出，怎样选一次试做？",custom:examplePanel(distinct)},
    {label:"模拟结果 · 六项接近",question:"没有明显高峰，先看什么？",custom:examplePanel(flat)}
  ]} end={[<span key="close" id="holland-close-scores-heading">只差几分，要一起看吗？</span>,<>在符合提示条件的报告中，前三名内相邻两项相差小于 5 分时，报告会提示一起读。六维总体标准差小于 10 时，先看方向示例。两条规则都不能估计测量误差。可按<Link href="/zh/career/tests#career-interest-pilot-links" prefetch={false}>兴趣代码</Link>查找任务，看看<Link href={distinct.href} prefetch={false}>数据科学家</Link>每天做什么，再用<Link href={flat.href} prefetch={false}>工作表</Link>记录两次尝试。</>]}
    sample={<SampleLink href={tie.href}>打开完整 IAR 报告样张</SampleLink>}/>;
}

import twEntry from "@/content/tests/iq-master/opening.zh-TW.json";
import opening from "@/content/tests/iq-master/opening.zh.json";
import layout from "../../master/opening.module.css";
import {HistoryLine,ConceptPair} from "../../master/ConceptFigures";
import {ReadingNote,Value} from "../../master/Opening";

function HollandResultOverview({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].chapters.HollandResultOverview;
  const labels = hollandLabels(locale);
  const figure = (
    <figure className={`${iq.instrument} ${styles.slotInstrument} ${styles.zhResultFigure}`}>
      <figcaption><h3>{text.howDoTheSixInterestsCompare}</h3><p>{text.publicIarSampleReport0100}</p></figcaption>
      <svg viewBox="0 0 220 220" aria-hidden="true" className={styles.zhSampleRadar}>
        {[100, 75, 50, 25].map(score => <polygon key={score} points={radarOutline(iarExampleScores.map(() => score))} />)}
        {hollandDimensions.map(([code], index) => {
          const [x, y] = hollandPoint(index, 76);
          const [lx, ly] = hollandPoint(index, 96);
          return <g key={code}><line x1="110" y1="110" x2={x} y2={y} /><text x={lx} y={ly} textAnchor="middle" dominantBaseline="central">{code}</text></g>;
        })}
        <polygon className={styles.zhRadarProfile} points={radarOutline(iarExampleScores)} />
        {iarExampleScores.map((score, index) => {
          const [x, y] = hollandPoint(index, score * .76);
          return <circle key={hollandDimensions[index][0]} data-letter={locale==="zh"?hollandDimensions[index][0]:undefined} cx={x} cy={y} r="3.5" />;
        })}
      </svg>
      <dl className={iq.bands}>{hollandDimensions.map(([code], index) => <div className={iq.band} key={code} data-letter={code}>
        <dt>{code} · {labels[index]}</dt>
        <dd><span className={iq.bandTrack} aria-hidden><span style={{ width: `${iarExampleScores[index]}%` }} /></span><strong>{iarExampleScores[index]}</strong></dd>
      </div>)}</dl>
      <p className={styles.zhFigureNote}>{text.iAndATieAt75}</p>
    </figure>
  );
  const entry = locale === "zh" ? opening : locale === "zh-TW" ? twEntry : enEntry;
  return <Value copy={entry.holland}>{figure}</Value>;
}

function getHollandHistory(locale: HollandLocale) {
  const text = hollandChapterText[locale].chapters.getHollandHistory;
    return [
    ["1959", text.theoryOfVocationalChoice, text.aSharedVocabularyForDiscussingPeople, text.journalArticleRecord, "#holland-reference-1959"],
    ["1969", text.theHexagonEntersTheResearch, text.distanceOnTheHexagonRepresentsHow, text.actResearchReport, "https://www.act.org/content/dam/act/unsecured/documents/ACT_RR29.pdf"],
    ["1973", text.theTheoryInBookForm, text.hollandSBookSetsOutThe, text.authorSRetrospective, "https://garfield.library.upenn.edu/classics1980/A1980JR23200001.pdf"],
    ["1985", text.thirdEditionOfTheSds, text.revisedInstructionsAndItemsAndAn, text.sdsPublisher, "https://self-directed-search.com/about-john-holland/"],
    ["1999", text.oNetInterestProfiler, text.workActivityQuestionsAssessAllSix, text.oNetDevelopmentReport, "https://www.onetcenter.org/reports/IP.html"],
    [text.thisPage, text.fermatmindS60QuestionTest, text.rateEachActivityAccordingToHow, text.seeFermatmindSScoringMethod, "#holland-method"],
  ] as const;
}

function InterestDistance({adjacent, labels}: {adjacent:boolean; labels?:string[]}) {
  const points = [[120,24],[201,71],[201,165],[120,212],[39,165],[39,71]];
  const endpoints = adjacent ? [1,2] : [0,3];
  return <svg viewBox="0 0 240 236" width="100%" style={{maxWidth:"16rem",marginInline:"auto",display:"block"}} role="img"
    aria-label={labels?.[0] ?? (adjacent ? "研究型和艺术型相邻，沿六边形走一条边" : "现实型与社会型相对，沿六边形走三条边")}>
    <polygon points={points.join(" ")} fill="#edf6f1" stroke="#96b9af" strokeWidth="2"/>
    <polyline points={points.slice(endpoints[0],endpoints[1]+1).join(" ")} fill="none" stroke="#a45714" strokeWidth="5"/>
    {points.map(([x,y],i)=><g key={x+"-"+y}>
      <circle cx={x} cy={y} r="18" fill={endpoints.includes(i)?"#145f4d":"#fff"} stroke="#145f4d"/>
      <text x={x} y={y+6} textAnchor="middle" fontWeight="700" fontSize="18" fill={endpoints.includes(i)?"white":"#145f4d"}>{"RIASEC"[i]}</text>
    </g>)}
    <text x="120" y="124" textAnchor="middle" fontSize="18" fill="#86430c">{labels?.[1] ?? (adjacent?"相邻 · 1 条边":"相对 · 3 条边")}</text>
  </svg>;
}

function HollandConcept() {
  const history = getHollandHistory("zh");
  const text = hollandChapterText.zh.chapters.HollandHistory;
  return <div className={layout.definition}>
    <p>{text.aHollandCodeTestAsksWhich}</p>
    <div className={layout.topic}>
      <h3>{text.whyDidHollandStudyPeopleAnd}</h3>
      <p>{text.hollandUsedTheSameCategoriesTo}</p>
      <p>假如你喜欢查明设备为什么停机，只问“想不想做维修员”，很容易错过实验室里分析故障的工作。霍兰德在 1959 年提出职业选择理论。把一个人喜欢的事和岗位常做的事用同一套词描述，就能跨过职位名称，找到活动相似的工作。后来的自我导向搜索量表（SDS）和 O*NET 兴趣量表都沿用了六类兴趣，但提问方式和计分各有不同。</p>
    </div>
    <div role="region" tabIndex={0} aria-labelledby="holland-timeline-caption" aria-describedby="holland-timeline-description">
    <HistoryLine label={text.fromVocationalChoiceTheoryToThe} events={history.map(([year,title,detail])=>[year,title,detail] as const)}>
      <span id="holland-timeline-caption">理论与量表沿革</span>
      <span id="holland-timeline-description">{text.fromVocationalChoiceTheoryToThe}</span>
      {history.map(([year,,,source,href])=><a key={year} href={href}>{year} · {source}</a>)}
    </HistoryLine>
    </div>
    <div className={layout.topic}>
      <h3>为什么把六种兴趣画成六边形？</h3>
      <p>把六个字母写成一排，排在末尾的常规型 C 和开头的现实型 R 看起来离得最远。把首尾接起来，二者就成了邻居。比如管理一间工具房，既要维护工具，也要按编号登记领用记录。</p>
      <p>在<a href="#holland-fit">霍兰德的六边形模型</a>里，沿边走的最短路程表示两类兴趣在理论上有多接近。相邻的兴趣通常更相似。相对的两类活动差异较大，一个人仍然可能都喜欢。用一次校园气象站活动，就能看清这两种组合。</p>
    </div>
    <div data-holland-history-scope>
      <ConceptPair label="校园气象站里的两组兴趣" caption={<><a href={history[1][4]}>六边形研究报告</a><a href="#holland-method">费马 60 题计分方法</a></>}>
        <article><h4>研究型 I 和艺术型 A</h4><p>查明哪几天异常升温，再画一张图，让同学一眼看出气温变化。</p><InterestDistance adjacent/><footer>分析数据和设计表达可以用在同一张图上。</footer></article>
        <article><h4 id="holland-score-scale-heading">现实型 R 和社会型 S</h4><p>动手安装雨量筒，再带新同学读数，听他们解释怎样记录降雨量。</p><InterestDistance adjacent={false}/><footer>可以分别问自己，愿意反复安装，还是反复教人？</footer></article>
      </ConceptPair>
    </div>
    <ReadingNote lines={["六边形上隔几条边，和报告里差几分有什么关系？","把社会型从 50 分改成 75 分，图上 R 和 S 仍然相隔三条边。字母的位置由模型规定，分数才随作答变化。75 分表示这次对这类活动的喜好程度，不能据此推断超过了 75% 的人。"]}/>
    <div className={layout.topic}>
      <h3>为什么同一个霍兰德代码可以对应不同专业？</h3>
      <p>三字代码只保留排在前面的三类兴趣。费马的<Link href="/zh/reports/samples/holland" prefetch={false}>公开样张</Link>里，研究型 I 和艺术型 A 同为 75 分，现实型 R 为 70 分。写成 IAR 后，字母顺序看不出前两项<a href="#faq-riasec-code">其实并列</a>，也看不出第三项只差 5 分。</p>
      <p>假如你在工业设计和视觉传达之间犹豫，可以从两门课里各找一份作业。都要改善借还台的排队问题，一份要求做托盘模型，观察物品会在哪里卡住，另一份要求改指示牌，记录同学还会不会走错。对照<a href="#holland-careers">六类工作任务</a>，哪一份你愿意反复修改？再查课程需要的制图技能和入学要求，这些条件要另外核实。</p>
    </div>
  </div>;
}

const twConcept = {
  background:"假如你喜歡查出設備為什麼停機，只問「想不想當維修人員」，可能就錯過了在實驗室分析故障的工作。霍蘭德在 1959 年提出職業選擇理論。把你喜歡做的事和職務內容放在一起看，就能在不同職稱下找到相似的工作。後來的自我導向探索量表（SDS）和 O*NET 興趣量表都採用六型架構，題目和計分方式各有不同。",
  timeline:"理論與量表的發展",
  question:"為什麼把六型興趣畫成六邊形？",
  example:"把 RIASEC 寫成一排，最後的事務型 C 和最前面的實作型 R 看起來離得最遠。把頭尾接起來，兩者就成了鄰居。想像你在管理工具室，既要保養工具，也得按編號登記借還紀錄。",
  model:<>在<a href="#holland-fit">霍蘭德的六邊形模型</a>中，沿著外框走最短的路徑，經過的邊越少，代表兩型興趣在理論上越相近。位置相對的兩型差異較大，你仍可能兩種活動都喜歡。以校園氣象站為例，看看這兩組興趣怎麼搭配。</>,
  label:"校園氣象站裡的兩組興趣",
  sources:["六邊形模型研究報告","費馬 60 題計分方式"],
  cases:[
    {title:"研究型 I 和藝術型 A",intro:"找出哪幾天氣溫異常升高，再畫一張圖，讓同學一眼看出變化。",labels:["研究型和藝術型相鄰，沿六邊形走一條邊","相鄰 · 1 條邊"],result:"同一張圖用到了資料分析和視覺設計。"},
    {title:"實作型 R 和社會型 S",intro:"動手安裝雨量計，再教新同學讀取刻度，請他們說說看要怎麼記錄雨量。",labels:["實作型和社會型相對，沿六邊形走三條邊","相對 · 3 條邊"],result:"你比較願意反覆安裝設備，還是一次次教人使用？"}
  ],
  note:["六邊形上的距離和報告裡的分差有什麼關係？","假設社會型從 50 分變成 75 分，圖上的 R 和 S 仍相隔三條邊。字母的位置由模型決定，分數才會隨作答改變。75 分反映你這次填答時有多喜歡這類活動，無法推算你比多少人更喜歡它。"],
  title:"為什麼同一組何倫碼可以對應不同科系？",
  scores:<>何倫碼只列出分數最高的三型興趣。在費馬的<Link href="/zh-TW/reports/samples/holland" prefetch={false}>報告範例</Link>裡，研究型 I 和藝術型 A 都是 75 分，實作型 R 是 70 分。只看 IAR，看不出前兩項<a href="#faq-riasec-code">其實並列</a>，第三項也只差 5 分。</>,
  choice:<>如果你在工業設計和視覺傳達設計之間猶豫，可以各找一份課堂作業來比較。同樣要縮短借還器材的排隊時間，一份要做托盤模型，觀察器材在哪裡卡住，另一份要改指示牌，看看同學還會不會排錯隊。對照<a href="#holland-careers">六類工作任務</a>，你更想反覆修改哪一份？再查各系的製圖要求和入學條件。</>
};

const enConcept = {
  background:"If you like finding out why machines stop working, a question about becoming a mechanic might miss your interest in investigating failures in a lab. In 1959, John Holland proposed a theory of vocational choice. Describing people and jobs in terms of activities makes it easier to find similar work under different job titles. The Self-Directed Search (SDS) and O*NET Interest Profiler both use the six interest areas, but their questions and scoring differ.",
  timeline:"How the model and its measures developed",
  question:"Why are the six RIASEC interests arranged in a hexagon?",
  example:"Write RIASEC in a straight line and Conventional (C) looks as far from Realistic (R) as possible. Join the ends and they become neighbors. Think of running a tool library. You maintain the tools and log each loan by inventory number.",
  model:<>In <a href="#holland-fit">Holland’s hexagon</a>, count the fewest sides you need to travel between two letters. A shorter path suggests more similar interests. You can still enjoy activities on opposite sides of the hexagon. A school weather station offers examples of both pairings.</>,
  label:"Two pairs of interests at a school weather station",
  sources:["Research on the hexagonal model","How FermatMind scores 60 questions"],
  cases:[
    {title:"Investigative (I) and Artistic (A)",intro:"Identify unusually hot days, then design a chart that helps classmates spot the change at a glance.",labels:["I and A are one side apart on the hexagon.","1 side"],result:"One chart combines data analysis and visual design."},
    {title:"Realistic (R) and Social (S)",intro:"Install a rain gauge, then show new students how to read it. Ask them to explain how they’ll record rainfall.",labels:["R and S are opposite each other, three sides apart.","3 sides"],result:"Which would you want to do again, installing equipment or teaching someone to use it?"}
  ],
  note:["Does distance on the hexagon tell you how far apart your scores are?","Suppose your Social score rises from 50 to 75. R and S stay three sides apart. The model fixes their positions, while your answers determine your scores. A score of 75 describes how much you liked those activities. It doesn’t put you in the 75th percentile or measure your skill."],
  title:"Why can the same Holland Code point to different majors?",
  scores:<>Your code lists your three highest interests. In the <Link href="/en/reports/samples/holland" prefetch={false}>sample report</Link>, Investigative and Artistic each score 75, with Realistic at 70. The letters IAR alone don’t show that <a href="#faq-riasec-code">the first two are tied</a> or that the third is only five points behind.</>,
  choice:<>Choosing between industrial design and visual communication? Compare two assignments aimed at shortening the line at an equipment desk. For one, build a model tray and watch where items get stuck. For the other, redesign the signs and see whether people still join the wrong line. Use the <a href="#holland-careers">six kinds of work activities</a> to decide which project you’d enjoy revising. Check drawing skills and admission requirements separately.</>
};

function LocalizedHollandConcept({locale}: {locale:"zh-TW"|"en"}) {
  const d=locale==="en" ? enConcept : twConcept;
  const history=getHollandHistory(locale);
  const text=hollandChapterText[locale].chapters.HollandHistory;
  return <div className={layout.definition}>
    <p>{text.aHollandCodeTestAsksWhich}</p>
    <div className={layout.topic}>
      <h3>{text.whyDidHollandStudyPeopleAnd}</h3>
      <p>{text.hollandUsedTheSameCategoriesTo}</p>
      <p>{d.background}</p>
    </div>
    <div role="region" tabIndex={0} aria-labelledby="holland-timeline-caption" aria-describedby="holland-timeline-caption-scroll-hint">
      <HistoryLine label={text.fromVocationalChoiceTheoryToThe} events={history.map(([year,title,detail])=>[year,title,detail] as const)}>
        <span id="holland-timeline-caption">{d.timeline}</span>
        <span id="holland-timeline-caption-scroll-hint">{text.fromVocationalChoiceTheoryToThe}</span>
        {history.map(([year,,,source,href])=><a key={year} href={href}>{year} · {source}</a>)}
      </HistoryLine>
    </div>
    <div className={layout.topic}><h3>{d.question}</h3><p>{d.example}</p><p>{d.model}</p></div>
    <div data-holland-history-scope>
      <ConceptPair label={d.label} caption={<><a href={history[1][4]}>{d.sources[0]}</a><a href="#holland-method">{d.sources[1]}</a></>}>
        {d.cases.map((item,i)=><article key={item.title}>
          <h4 id={i===1?"holland-score-scale-heading":undefined}>{item.title}</h4><p>{item.intro}</p>
          <InterestDistance adjacent={i===0} labels={item.labels}/><footer>{item.result}</footer>
        </article>)}
      </ConceptPair>
    </div>
    <ReadingNote lines={d.note}/>
    <div className={layout.topic}><h3>{d.title}</h3><p>{d.scores}</p><p>{d.choice}</p></div>
  </div>;
}

function HollandHistory({ locale }: { locale: HollandLocale }) {
  if (locale === "zh") return <HollandConcept/>;
  return <LocalizedHollandConcept locale={locale}/>;
}

const twTasks = {
  intro:"把何倫碼的六個字母換成動作，就能看出一份工作裡哪些部分最吸引你。以製作展覽海報為例，查證展品年代會用到研究型興趣，安排圖文位置則會用到藝術型興趣。選一個字母，再挑一項任務試做。",
  caption:"IAR 虛構報告範例 · 六類職業興趣（0–100 分）",
  titles:["操作工具，找出故障","查證資料，釐清原因","安排版面，傳達訊息","陪人釐清選擇","說明方案，促成決定","核對紀錄，補齊資料"],
  prompt:"可以問從業人員：",
  trial:"試做：",
  example:<>
    <h3 id="holland-careers-takeaway">研究型和藝術型都是 75 分，先試哪一種？</h3>
    <p><strong>做一張海報，就能試到兩種工作。</strong>找一份博物館公開的入館人次統計，搭配開館時間，看看週末人次較多，是因為開館時間較長，還是平均每小時來的人比較多。再用兩種圖表呈現結果，請同學說說第一眼看出了什麼。</p>
    <p>如果多給你半小時，你想找另一個月的資料驗證，還是改畫一張更容易看懂的圖？把想繼續做的步驟記在<Link prefetch={false} href="/zh-TW/career/interest-worksheet#my-worksheet">職涯探索工作表</Link>上，再問問從業人員，這個步驟平常占多少工時。</p>
    <details><summary>範例中的事務型是 0 分，還能做資料分析嗎？</summary>
      <p><Link prefetch={false} href="/zh-TW/reports/samples/holland">這份虛構答卷</Link>對整理和核對資料的喜好落在<a href="#holland-method">計分範圍</a>的最低點。想知道自己能不能核對正確，可以先找出表格裡重複的紀錄。做完再想，你願意每天花多少時間做這件事？</p>
    </details>
  </>,
};

const enTasks:typeof twTasks = {
  intro:"One job can draw on several interests. When you make an exhibition poster, checking dates for the objects on display draws on Investigative interests. Choosing how to arrange images and text draws on Artistic interests. Select a letter to explore a task, then try a small version of it.",
  caption:"Fictional IAR report · Six career interests on a scale of 0 to 100",
  titles:["Work with tools and equipment","Look for evidence","Communicate through design","Guide a decision","Make a case for a choice","Check records for gaps"],
  prompt:"Ask someone in the role: ",
  trial:"Try it: ",
  example:<>
    <h3 id="holland-careers-takeaway">Investigative and Artistic both score 75. Which should you try first?</h3>
    <p><strong>Try both in a single project.</strong> Make a poster using a museum’s published visitor counts and opening hours. If attendance is higher on weekends, does the museum stay open longer or do more people visit per hour? Chart your findings two ways and ask a friend what they notice first in each version.</p>
    <p>With another half hour, would you check a second month of data or redesign the chart to make it clearer? Record the step you’d like to repeat in your <Link prefetch={false} href="/en/career/interest-worksheet#my-worksheet">career exploration worksheet</Link>. Ask someone in the job how much time they actually spend on that task.</p>
    <details><summary>Can you work in data analysis with a Conventional score of zero?</summary>
      <p>Yes. In the <Link prefetch={false} href="/en/reports/samples/holland">sample report</Link>, zero is the bottom of the <a href="#holland-method">interest scale</a> for tasks like organizing and checking records. To see how accurately you can do the work, try finding duplicate entries in a spreadsheet. Then consider how much time you’d want to spend doing that every day.</p>
    </details>
  </>,
};

export function hollandSections({ locale, primaryCta, brand }: {
  locale: HollandLocale; primaryCta: FlagshipPrimaryCta; brand: string;
}) {
  const text = hollandChapterText[locale].chapters.hollandSections;
  const t = hollandText(locale);
  const profile = getLocalizedLanding(locale === "zh" ? "en" : locale, "holland");
  const root = `/${locale}`;
  const guide = locale === "en" ? "/en/articles/what-is-riasec-holland-code-career-interest-test" : `${root}/articles/riasec-holland-career-interest-test-explained`;
  const name = brand;
  const jobExamples = getJobExamples(locale);
  const tasks = locale==="zh-TW"?twTasks:enTasks;
  const table = [
    [name, text.whichWorkActivitiesDoIEnjoy, text.label60ItemsAbout8Min, text.findAShortlistToExplore, null],
    ["O*NET Interest Profiler", text.whichUSOccupationsCouldI, text.label30ItemMiniIp60Item, text.useUSOccupationalResources, "https://www.onetcenter.org/IP.html"],
    [text.fermatmindCareer94, text.whatWorkStyleAndConditionsMatter, text.label94Items1215Min, text.weighTradeOffsBetweenOptions, `${root}${CAREER_ASSESSMENT_LANDING_PATH}`],
    ["MBTI", text.howDoIPreferToTake, text.label93Or144Items, text.understandPreferencesAndCollaboration, `${root}/tests/mbti-personality-test-16-personality-types`],
  ] as const;
  const tableHeaders = [
    text.assessment, text.whatItHelpsYouAnswer,
    text.itemsAndTiming, text.usefulWhenYouWantTo,
  ];
  return {
      resultShowcase: <HollandResultOverview locale={locale} />,
      structure: <HollandHistory locale={locale} />,
      comparisonCards: <HollandCodeComparison guide={guide} locale={locale} />,
      showcaseGrid: <HollandRoleStories locale={locale} />,
      scoring: <HollandScoringMethod locale={locale} />,
      stageComparison: <HollandLifeStages locale={locale} />,
      toolsCompare: <HollandCareerChoices locale={locale} start={<FlagshipPrimaryLink cta={primaryCta} className="" />}>
      <div className={styles.zhCareerToolWrap}><HollandScrollRegion labelId="holland-tool-table-caption" locale={locale} kind="table"><table className={`${iq.reference} ${styles.table}`}>
        <caption id="holland-tool-table-caption">{text.fourAssessmentsPurposeLengthAndUses}</caption><thead><tr>{tableHeaders.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{table.map(([heading, question, items, use, link]) => <tr key={heading} data-current={!link || undefined}>
          <th scope="row">{link ? <Link href={link} prefetch={false}>{heading} <ArrowUpRight size={14} aria-hidden /></Link> : heading}</th>
          {[question, items, use].map(value => <td key={value}>{value}</td>)}
        </tr>)}</tbody></table></HollandScrollRegion></div>
      </HollandCareerChoices>,
      steps: <HollandTakingFlow locale={locale} action={<FlagshipPrimaryLink cta={primaryCta} />} />,
      evidenceBoundary: <HollandAccuracy locale={locale} action={<FlagshipPrimaryLink cta={primaryCta}/>} />,
      dimensionSpectrum: locale==="zh" ? <div className={matrix.body}>
        <p>把霍兰德报告里的六个字母换成动作，就能看出同一份工作里，哪些环节更吸引你。比如做一张展览海报，查证展品年代用到研究型兴趣，安排图文位置用到艺术型兴趣。选一个字母，看看对应的工作任务，再挑一件小事试做。</p>
        <DimensionExplorer caption="IAR 虚构样张 · 六类职业兴趣（0–100 分）" initial={1}
          items={hollandDimensions.map(([code,name,title],i)=>{
            const [slug,role]=hollandRoles[i];
            const [example,trial,question]=jobExamples[i];
            return {code,label:code+" · "+name,score:iarExampleScores[i],title,
              text:"试做时，"+trial,example:role+"："+example,
              role:{name:role,href:root+"/career/jobs/"+slug,question}};
          })}/>
        <h3 id="holland-careers-takeaway">研究型和艺术型同为 75 分，先试哪一种？</h3>
        <p><strong>可以把两种兴趣放进同一件作品里试。</strong>用一份公开的博物馆客流记录做海报。先检查周末客流高，是因为开放时间长，还是每小时来的人多。再把结论画成两版图，请同学说说他们一眼读出了什么。</p>
        <p>如果再给你半小时，你会找另一个月的数据验证结论，还是换一种画法让人更容易看懂？把你想继续做的那一步记在<Link prefetch={false} href="/zh/career/interest-worksheet#my-worksheet">职业探索工作表</Link>里，再核对岗位上有多少时间能用来做这件事。</p>
        <details><summary>样张里常规型得了 0 分，还能做数据分析吗？</summary>
          <p><Link prefetch={false} href="/zh/reports/samples/holland">这份虚构答卷</Link>对整理、核对类任务的喜欢程度落在<a href="#holland-method">计分范围</a>的下限。能否把数据核对准确，要看实际操作。可以先试着找出表里的重复记录，再判断自己愿不愿意每天花时间做这一步。</p>
        </details>
      </div> : <div className={matrix.body} data-interest-scores>
        <p>{tasks.intro}</p>
        <p>{text.theCareerProfilesBelowUseU}</p>
        <DimensionExplorer unit={locale==="en"?"":" 分"} caption={tasks.caption} prompt={tasks.prompt} initial={1}
          items={hollandDimensions.map(([code],i)=>{
            const [slug,zh,en,tw]=hollandRoles[i];
            const role=t(zh,en,tw);
            const [activity,trial,question]=jobExamples[i];
            return {code,label:code+" · "+profile.cards[i][1],score:iarExampleScores[i],title:tasks.titles[i],
              text:tasks.trial+trial,example:role+(locale==="en"?": ":"：")+activity,
              role:{name:role,href:root+"/career/jobs/"+slug,question}};
          })}/>
        {tasks.example}
      </div>,
      framework: <HollandScience locale={locale} hexagon={<HollandFlagshipHexagon locale={locale} />} />,
      actionPlan: <HollandOutcomes locale={locale}>
      <div className={`${iq.equations} ${styles.slotResearch}`}>{[
        ["Hoff et al. · 2020","ρ = 0.19",text.interestFitAndOverallJobSatisfaction,
          text.across105StudiesAnd39602,
          "https://doi.org/10.1016/j.jvb.2020.103503"],
        ["Nye et al. · 2012",text.label60Studies,text.vocationalInterestsPerformanceAndPersistence,
          text.inWorkAndEducationInterestsWere,
          "https://pubmed.ncbi.nlm.nih.gov/26168474/"],
      ].map(([source, number, heading, body, link]) => <article key={source} className={styles.evidence}>
        <p className={styles.overline}>{source}</p><strong>{number}</strong><h3>{heading}</h3><p>{body}</p><a href={link}>{text.readTheStudy} <ArrowUpRight size={15} aria-hidden /></a>
      </article>)}</div>
      <p className={styles.note}>{text.theseStudiesCoverTheInstrumentsAnd}</p>
      </HollandOutcomes>,
  };
}
