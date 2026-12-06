import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, BookOpenText, Check, ChartNoAxesColumnIncreasing, Puzzle } from "lucide-react";
import { iqAnMetadataCopy, iqAnNavigation, localizedIqAnScoreExplanations, iqAnTechnicalCopy, iqAnText, localizedIqAnFaq, type IqAnLocale, type IqAnText } from "@/lib/iq/landingAnPreview";
import { iqFiveReferenceRows, iqFivePreviewLinks } from "@/lib/iq/landingFivePreview";
import { iqGuideSources, iqSocieties } from "@/lib/tests/iqLandingGuide";
import { buildIqMixed52Example } from "@/lib/iq/resultPreviewSamples";
import { buildIqResultPresentation } from "@/lib/iq/presentation";
import { IqInlineStart } from "./IqInlineStart";
import { IqLandingReading } from "./IqLandingReading";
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
const sample = buildIqResultPresentation({ locale: "zh", reportData: buildIqMixed52Example(), resultData: null, locked: false });
const sampleAccuracy = sample.percentCorrect?.toFixed(1);
// Matches the published v1.1 report sample in the scoring release.
const scoringSample = { version: "iq52-irt-v1.1", score: 110, interval: "100–119" } as const;
const chartPoints = Array.from({ length: 97 }, (_, i) => {
  const z = (i - 48) / 16;
  return [26 + i * 5, 169 - 135 * Math.exp(-(z * z) / 2)];
});
const curve = chartPoints.map(([x,y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const diagramSource = "https://www.personality-project.org/revelle/publications/condon.icar.14.pdf";
const revisedValidity = "https://pubmed.ncbi.nlm.nih.gov/34968080/";
const originalValidity = "https://doi.org/10.1037/0033-2909.124.2.262";

function Bell({ t, compact = false, tails = false }: { t: IqAnText; compact?: boolean; tails?: boolean }) {
  const labels = tails ? [[429,"98"],[454,"99"],[510,"99.9"]] as const : [];
  return <figure className={styles.bell}>
    {compact && <p className={styles.bellScale} aria-hidden="true">{t("均值 100 · 标准差 15", "Mean 100 · SD 15", "平均數 100・標準差 15")}</p>}
    <svg viewBox="0 0 532 215" role="img" aria-label={tails ? t("理论正态分布与三个协会的百分位位置示意", "Theoretical normal curve with percentile markers for three societies", "理論常態分佈與三個高智商組織的百分等級門檻") : t("均值 100、标准差 15 的理论正态分布", "Theoretical normal distribution with mean 100 and standard deviation 15", "平均數 100、標準差 15 的理論常態分佈")}>
      {[26,106,186,266,346,426,506].map((x,i) => <g key={x}>
        <line x1={x} y1="24" x2={x} y2="169" className={styles.gridline} />
        <text x={x} y="195" textAnchor="middle">{55+i*15}</text>
      </g>)}
      <path d={curve + " L506 170 L26 170 Z"} className={styles.area} />
      <path d={curve} className={styles.curve} />
      <path d="M26 169H506" className={styles.axis} />
      {tails ? labels.map(([x,p],i) => <g key={p}><line x1={x} x2={x} y1={25+i*27} y2="168" className={styles.marker}/><text x={x-5} y={20+i*27} textAnchor="end">{p} {t("百分位", " percentile", " 百分等級")}</text></g>)
        : <g className={compact ? styles.cursor : undefined}><circle cx="266" cy="34" r="9" className={styles.dot} /><line x1="266" x2="266" y1="44" y2="166" className={styles.marker} /></g>}
    </svg>
    {!compact && <figcaption>{tails ? t("十分靠近的尾部区域，对应不同百分位门槛。", "These percentile thresholds are close together in the upper tail.", "三個百分等級門檻都位於分佈的高分尾端。") : t("理论量尺 · 均值 100 · 标准差 15", "Theoretical scale · mean 100 · SD 15", "理論量尺・平均數 100・標準差 15")}</figcaption>}
  </figure>;
}

function Section({ id, question, title, lead, tone, children }: {
  id: string; question: string; title: string; lead?: string; tone?: "warm" | "dark"; children: ReactNode;
}) {
  return <section id={id} className={styles.section} data-tone={tone} aria-labelledby={`${id}-heading`}>
    <div className={styles.wrap}>
      <div className={styles.heading}><span>{question}</span><h2 id={`${id}-heading`}>{title}</h2>{lead && <p>{lead}</p>}</div>
      {children}
    </div>
  </section>;
}

const comparisonRows = (t: IqAnText) => [
  [t("主要用途", "Purpose", "主要用途"), t("练习、复盘本次推理", "Practise and review this attempt", "練習推理、回顧本次作答"), t("判断是否符合入会条件", "Check eligibility for membership", "確認是否符合入會資格"), t("回答具体评估问题", "Answer a specific assessment question", "釐清具體的評估問題")],
  [t("施测方式", "Administration", "施測方式"), t("在浏览器自行作答", "Take it in your browser", "自行在瀏覽器作答"), t("参加认可且受监督的测验", "Take an accepted, supervised test", "參加認可且受監督的測驗"), t("合资格人员个别施测", "Individual assessment by a qualified practitioner", "由合格專業人員個別施測")],
  [t("时长安排", "Time", "所需時間"), t("约 30 分钟，全卷不限时", "Allow about 30 minutes, with no overall time limit", "建議預留約 30 分鐘，全卷不限時"), t("按当地分会规定", "Set by the local chapter", "依當地分會規定"), t("按选用量表及评估范围", "Depends on the instruments and scope", "依量表與評估範圍而定")],
  [t("免费可见", "What is free", "免費可看內容"), t("答对题数和正确率", "Number correct and accuracy", "答對題數與答對率"), t("由当地分会说明", "Ask the local chapter", "請洽當地分會"), t("由评估机构说明", "Ask the assessment provider", "請洽評估機構")],
  [t("成绩解释", "How to read the score", "如何解讀成績"), t("读取本次答题及各题型表现", "Review performance by question type", "回顧本次作答與各題型表現"), t("按认可量尺核对资格", "Check qualifying scores for the accepted scale", "依認可量尺核對門檻"), t("结合常模、误差与观察", "Consider norms, measurement error and observations", "綜合常模、測量誤差與觀察結果")],
  [t("入会用途", "Membership use", "入會用途"), t("仅作线上练习", "Online practice", "線上推理練習"), t("可用于门萨资格判定", "Can establish Mensa eligibility", "可用於判定門薩入會資格"), t("仅在成绩获分会认可时适用", "Applies if the chapter accepts the result", "須由分會認可該成績")],
  [t("临床用途", "Clinical use", "臨床用途"), t("用于推理练习与复盘", "Reasoning practice and review", "推理練習與作答回顧"), t("服务于入会评估", "Membership assessment", "入會評估"), t("可按具体问题进行专业评估", "Can address specific professional assessment needs", "可依具體需求進行專業評估")],
  [t("如何开始", "How to start", "如何開始"), t("免注册直接作答", "Start without an account", "免註冊即可開始作答"), t("查当地分会的报名方式", "Check how to apply with the local chapter", "向當地分會查詢報名方式"), t("预约并说明评估问题", "Book an appointment and explain the concern", "預約並說明希望釐清的問題")],
];

export function IqAnLanding({ takeHref, locale }: { takeHref: string | null; locale: IqAnLocale }) {
  const t = iqAnText(locale);
  const samplePath = `/${locale}/reports/samples/iq52`;
  const navigation = iqAnNavigation(locale);
  const headings = Object.fromEntries(navigation.map(({ id, question }) => [id, question]));
  const technical = iqAnTechnicalCopy(locale);
  const metadata = iqAnMetadataCopy(locale);
  const privacyPath = `/${locale}/privacy`;
  const score = scoringSample.score;
  const scoreZ = (score - 100) / 15;
  const markerX = 26 + (score - 55) * 480 / 90;
  const markerY = 169 - 135 * Math.exp(-(scoreZ ** 2) / 2);
  const destination = takeHref ? `${takeHref}${takeHref.includes("?") ? "&" : "?"}skin=iq-an` : null;
  const start = destination ? <a className={styles.cta} href="#take-the-test">{t("免费开始 52 题", "Start the free 52-question test", "免費開始 52 題")} <ArrowDown size={18} aria-hidden /></a> : null;
  return <div className={styles.page} data-iq-an-preview={locale}>
    <header className={styles.hero} id="choose-version">
      <div className={styles.wrap}>
        <nav aria-label={t("面包屑", "Breadcrumb", "目前位置")}><Link href={`/${locale}`}>{t("首页", "Home", "首頁")}</Link><span>/</span><Link href={`/${locale}/tests`}>{t("测试", "Tests", "測驗")}</Link><span>/</span><span aria-current="page">{t("智商测试", "IQ Test", "智力測驗")}</span></nav>
        <div className={styles.heroGrid}>
          <div>
            <h1>{t("免费在线", "Free Online", "免費線上")}<span>{t("智商测试（IQ）", "IQ Test", "智力測驗（IQ）")}</span></h1>
            <p className={styles.heroIntro}>{metadata.summary}</p>
            {start}
            <div className={styles.trust}><span><Check size={15} />{t("免注册", "No account required", "免註冊")}</span><span><Check size={15} />{t("全卷不限时", "No overall time limit", "全卷不限時")}</span><span><Check size={15} />{t("免费基础结果", "Free basic results", "免費查看基本結果")}</span></div>
          </div>
          <aside className={styles.reportReference} id="scored-report-example" aria-label={t("结果报告预览", "Sample report preview", "測驗報告預覽")}>
            <Link href={samplePath}>
              <div className={styles.heroReportCard}>
                <header><strong>{t("你的 IQ 分数", "Your IQ Score", "你的 IQ 分數")}</strong></header>
                <strong className={styles.heroReportScore}>{score}</strong>
                <svg viewBox="0 20 532 175" aria-hidden="true" focusable="false">
                  <path d={curve + " L506 169 L26 169 Z"} className={styles.area} />
                  <path d={curve} className={styles.curve} />
                  <path d="M26 169H506" className={styles.axis} />
                  <line x1={markerX} x2={markerX} y1={markerY} y2="169" className={styles.heroScoreMarker} />
                  <circle cx={markerX} cy={markerY} r="6" className={styles.dot} />
                  {[70, 85, 100, 115, 130].map(value => (
                    <text key={value} x={26 + (value - 55) * 480 / 90} y="191" textAnchor="middle">{value}</text>
                  ))}
                </svg>
              </div>
              <span>{t("查看 52 题报告样张", "View the 52-question sample report", "查看 52 題報告範例")} <ArrowRight size={16} aria-hidden /></span>
            </Link>
          </aside>
        </div>
      </div>
    </header>

    <section className={styles.starter} id="take-the-test" aria-label={t("首页作答区", "Questions on this page", "網頁作答區")}>
      {destination ? <>
        <IqInlineStart takeHref={destination} locale={locale} editorial />
        <a className={styles.starterFallback} href={destination}>{t("打开专注答题页", "Open the dedicated test page", "開啟專心作答頁")}</a>
      </> : <p role="status">{t("作答入口暂不可用。", "The test is temporarily unavailable.", "目前無法開始作答。")}</p>}
    </section>

    <nav className={styles.toc} aria-label={t("本页导览", "On this page", "本頁導覽")}>
      <strong>{t("本页导览", "On this page", "本頁導覽")} <span>{t("14 个章节", "14 sections", "14 個章節")}</span></strong>
      <ol>{navigation.map(({id,label}) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
    </nav>

    <Section id="why-take" question={headings["why-take"]} title={t("智商测试能告诉你什么？", "What can an IQ test tell you?", "智力測驗能告訴你什麼？")}>
      <div className={styles.split}>
        <div className={styles.whyCopy}>
          <p className={styles.whyLead}>{t("线上推理任务能帮助你回看一次作答。标准化智力测验则会把表现与适用常模比较，两种结果各有自己的读法。", "Online reasoning tasks help you review one attempt. A standardized intelligence test compares performance against applicable norms. Each result calls for its own interpretation.", "線上推理題能幫你回顧這次作答。標準化智力測驗則會把表現和適用的常模比較，兩種結果有各自的解讀方式。")}</p>
          <p>{t("费马 52 题包含五组核心推理题与三组补充任务。交卷后先看答对题数和正确率。比如样张答对 34 题，正确率约为 65.4%，这个百分比表示做对的题目占比。", "FermatMind’s 52 questions include five core reasoning groups and three supplementary task groups. Start with the number correct and accuracy. In the sample, 34 correct answers give about 65.4% accuracy. That is the share of questions answered correctly. ", "費馬 52 題包含五組核心推理題與三組補充作業。交卷後可先看答對題數與答對率。範例答對 34 題，答對率約為 65.4%，也就是答對題目所占的比例。")}<a href="#how-iq-is-scaled">{t("百分位", "A percentile rank", "百分等級")}</a>{t("则需要指定参照分布，表示分数在其中的位置。", " requires a reference distribution and describes where the score falls within it.", "則需要指定參照分佈，才能說明分數在其中的位置。")}</p>
          <p>{t("分题型回看时，先把正确率和题量放在一起读。比如 4 题中答对 2 题和 8 题中答对 4 题都是 50%，但前者多答对一题，比例就会变化 25 个百分点。", "Read accuracy alongside the number of questions. Two correct out of four and four out of eight both give 50%, but one extra correct answer in the first group changes its accuracy by 25 percentage points.", "分題型回顧時，請把答對率和題數一起看。答對 2／4 題和 4／8 題都是 50%，但在四題的那一組，多答對一題就會增加 25 個百分點。")}</p>
          <ul className={styles.checks}>
            <li><Check size={16} aria-hidden /><span><strong>{t("先读总成绩。", "Start with your overall result. ", "先看整體結果。")}</strong>{t("用答对题数和正确率回顾这一次作答。", "Use number correct and accuracy to review this attempt.", "用答對題數和答對率回顧這次表現。")}</span></li>
            <li><Check size={16} aria-hidden /><span><strong>{t("再看具体题型。", "Then look at individual question types. ", "再看各題型。")}</strong>{t("把答对题数和题量一起读，找出想复盘的题组。", "Read the number correct alongside the total to choose what to review.", "一起看答對題數與總題數，再挑出想回顧的題型。")}</span></li>
            <li><Check size={16} aria-hidden /><span><strong>{t("尝试一种解题策略。", "Try a specific strategy. ", "試試一種具體的解題方法。")}</strong>{t("例如复盘图形题时，先验证旋转，再检查是否存在镜像。", "For a visual task, test rotation first and then check for reflection.", "例如回顧圖形題時，先試旋轉，再檢查是否有鏡射。")}</span></li>
            <li><Check size={16} aria-hidden /><span><a href={samplePath}>{t("查看 52 题报告样张", "View the 52-question sample report", "查看 52 題報告範例")}</a>{t("，了解分项结果与设计参考分怎么读。", " to see how to read the breakdown and the reference score.", "，看看如何解讀分項結果及參考分數。")}</span></li>
          </ul>
        </div>
        <div className={`${styles.instrument} ${styles.whyInstrument}`}>
          <h3 className={styles.instrumentHeading}>{t("IQ 分数通常落在哪个区间？", "Where do IQ scores usually fall?", "IQ 分數通常落在哪裡？")}</h3>
          <Bell t={t} compact />
          <dl className={styles.bands} aria-label={t("各分数区间的理论占比", "Theoretical share in each score band", "各分數帶在理論分佈中所占的比例")}>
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

    <Section id="what-is-an-iq-test" question={headings["what-is-an-iq-test"]} title={t("什么是 IQ 测试？", "What is an IQ test?", "什麼是 IQ 智力測驗？")}
      lead={t("IQ 是智力商数。标准化 IQ 测验按照统一的指示和计分规则施测，再用适用常模解释成绩。常模提供一个参照，例如同龄人在同一量表上的分数分布。综合量表会用不同任务观察不同能力，比如解释两个词的共同点、根据图形推断缺失的一格，或把听到的数字倒序复述。总分概括这些任务上的整体表现，分项得分则帮助区分具体表现。", "IQ stands for intelligence quotient. A standardized test uses consistent instructions and scoring rules, then interprets performance against appropriate norms, such as scores from the same age group on that instrument. A battery can ask you to explain how two words are alike, complete a visual pattern or repeat digits in reverse. The overall score summarizes performance, while subtest scores give a more detailed view.", "IQ 是智力商數。標準化智力測驗依統一指示與計分規則施測，再以適用的常模解讀表現，例如與同齡者在同一量表上的成績比較。綜合量表可能請你說出兩個詞的共通點、補出圖形缺少的一格，或把聽到的數字倒著唸。總分概括整體表現，分項分數則提供較細的線索。")}>
      <div className={styles.iqBasics}>
        <h3 id="iq-history-title">{t("智力测验是怎么发展起来的？", "How did intelligence testing develop?", "智力測驗是如何發展的？")}</h3>
        <p>{t("1905 年，比奈与西蒙发表早期量表，是为了帮助识别哪些儿童需要额外的教学支持。量表把难度不同的短任务排在一起，包括判断两条线哪条更长、复述刚听到的数字，以及用自己的话解释熟悉物品。这些任务让评估者可以在相近的条件下观察儿童完成了什么、在哪一步遇到困难。", "In 1905, Binet and Simon published an early scale to help identify children who needed extra educational support. Tasks of varying difficulty included comparing line lengths, repeating digits and describing familiar objects. The set gave examiners a consistent way to observe what a child could do and where they struggled.", "1905 年，比奈與西蒙發表早期量表，協助找出可能需要額外教學支持的兒童。題目難度各異，包括比較線段長短、複誦數字，以及描述熟悉的物品。評估者因而能在相近條件下，觀察孩子做得了哪些事、又在哪一步卡住。")}</p>
        <p>{t("早期量表后来用某一年龄组的典型表现来描述儿童的作答水平。1912 年，施特恩提出将这个表现对应的年龄与儿童实际年龄相比。1916 年，推孟在斯坦福—比奈修订版中采用了这一思路。也有测验选择用图形考查推理，例如瑞文渐进矩阵要求从不完整的图案中推断缺失部分。", "Later scales described a child’s performance using the typical performance of an age group. In 1912, Stern proposed comparing the age associated with performance with the child’s actual age. Terman adopted the approach in his 1916 Stanford–Binet revision. Other instruments used figures to assess reasoning, as when Raven’s Progressive Matrices ask which piece completes a pattern.", "後來的量表用某個年齡層的典型表現來描述兒童的作答水準。1912 年，史登提出把表現所對應的年齡和實足年齡相比。1916 年，特曼把這個概念納入史丹佛－比奈量表的修訂。另一些工具採用圖形推理，例如瑞文氏圖形推理測驗請受測者找出能補齊圖案的選項。")}</p>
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

        <h3 id="iq-score-methods-title">{t("为什么很多 IQ 量尺的平均分是 100？", "Why do many IQ scales have an average of 100?", "為什麼許多 IQ 量尺把平均數定在 100？")}</h3>
        <p>{t("比率智商用心理年龄除以实际年龄。这个方法在儿童发育阶段有直观含义，但用来评估成人会遇到问题：实际年龄每年增加，各项认知任务的表现却不会按同一速度变化。如果两位年龄不同的成人完成了同样的任务，直接把年龄放进分母，就可能仅因年龄不同而得到不同的比值。", "Ratio IQ divides mental age by chronological age. That makes intuitive sense for childhood development but causes problems for adults. Chronological age keeps rising, while performance across cognitive tasks does not increase at the same rate. Two adults could perform alike and still receive different ratios simply because of their ages.", "比率智商把心理年齡除以實足年齡，用在兒童發展上容易理解，用在成人評估卻會遇到限制。實足年齡會逐年增加，各種認知作業的表現卻不會同步變化。兩位成人即使作答表現相同，也可能因為年齡不同，算出不同的比值。")}</p>
        <p>{t("韦克斯勒在 1939 年推出面向成人的韦克斯勒—贝尔维尤量表。现代常用的离差计分先看受测者在适用常模中的位置，再把这个位置换算成标准分。以均值 100、标准差 15 的量尺为例，100 是设定的参照中心，115 表示高出均值一个标准差。阅读报告时，应结合所用常模和置信区间理解分数。", "In 1939, Wechsler introduced the adult Wechsler–Bellevue scale. Modern deviation scoring places performance within appropriate norms and converts that position to a standard score. On a scale with mean 100 and SD 15, 100 is the reference centre and 115 is one standard deviation above it. Read formal scores with their norms and confidence intervals.", "1939 年，魏克斯勒推出面向成人的魏氏－貝爾維尤量表，後續發展為魏氏成人智力量表。現今常用的離差計分，先依適用常模找出表現的相對位置，再換算為標準分數。平均數為 100、標準差為 15 時，115 代表高於平均一個標準差。讀正式報告時，請連同常模與信賴區間一起看。")}</p>
        <figure className={styles.scoreMethods} aria-labelledby="iq-score-methods-title">
          <div className={styles.methodGrid}>
            <article className={styles.ratioMethod}>
              <h4>{t("比率智商", "Ratio IQ", "比率智商")}</h4>
              <div className={styles.ratioEquation}>
                <span>IQ =</span>
                <div className={styles.fraction}><span>{t("心理年龄", "Mental age", "心理年齡")}</span><span>{t("实际年龄", "Chronological age", "實足年齡")}</span></div>
                <span>× 100</span>
              </div>
              <p>{t("早期常用于儿童评估。例如心理年龄为 12 岁、实际年龄为 10 岁，按该公式得 120。", "An early approach to child assessment. A mental age of 12 and chronological age of 10 give 120 under this formula.", "早期常用於兒童評估。若心理年齡為 12 歲、實足年齡為 10 歲，依公式可得 120。")}</p>
            </article>
            <article className={styles.deviationMethod}>
              <h4>{t("离差智商", "Deviation IQ", "離差智商")}</h4>
              <p className={styles.deviationEquation}>IQ = 100 + 15 × z</p>
              <svg viewBox="0 15 532 180" aria-hidden="true" focusable="false">
                <path d={curve + " L506 169 L26 169 Z"} className={styles.area} />
                <path d={curve} className={styles.curve} />
                <path d="M26 169H506" className={styles.axis} />
                <path d="M266 35V169" className={styles.marker} />
                <text x="266" y="190" textAnchor="middle">100</text>
              </svg>
              <p>{t("以标准差 15 的量尺为例。z 是与常模均值相差的标准差数，z = +1 对应 IQ 115。", "On an SD-15 scale, z is the distance from the mean in standard deviations. A z score of +1 corresponds to IQ 115.", "以標準差 15 的量尺為例，z 是分數距平均數的標準差個數，z = +1 對應 IQ 115。")}</p>
            </article>
          </div>
          <figcaption>
            <a href="https://pubmed.ncbi.nlm.nih.gov/11992219/">{t("韦克斯勒量表发展史", "History of the Wechsler scales", "魏氏智力量表發展史")}</a>
            <a href="https://dictionary.apa.org/deviation-iq">{t("美国心理学会词典 · 离差智商", "APA Dictionary · Deviation IQ", "美國心理學會詞典・離差智商")}</a>
          </figcaption>
        </figure>
      </div>
    </Section>

    <IqLandingReading locale={locale} scoreExplanations={localizedIqAnScoreExplanations(locale)}
      scoreIntro={<p className={styles.sectionQuestion}>{headings["iq-score-ranges"]}</p>}
      historyIntro={<p className={styles.sectionQuestion}>{headings["iq-historical-estimates"]}</p>}
      historyNarrative={<>
        <p>{t("名人 IQ 数字先要查出处。这里的八张卡片来自凯瑟琳·考克斯 1926 年出版的历史研究，当中有 301 位人物获得了估值。她和其他评定者把传记中的求学经历、早期著作和成就按年龄整理，判断这些记载表现出怎样的认知发展水平，再按当时的比率智商概念折算。考克斯还评估了记载的可靠程度，并在原表中并列发表评定者的估值和她修正后的数值。", "The source matters when you see an IQ attributed to a famous person. These eight cards come from Catharine Cox’s 1926 study, which gave estimates for 301 historical figures. The raters put schooling, early writings and accomplishments into age order, judged the level of development they suggested and applied the period’s ratio-IQ concept. Cox evaluated the reliability of the records and published both the original ratings and her adjustments.", "看到歷史名人的 IQ 數字，先看它從哪裡來。這八張卡片取自凱瑟琳・考克斯 1926 年出版的研究，共有 301 位歷史人物獲得估值。評定者把求學經歷、早年作品和成就按年齡整理，推估這些記錄所反映的發展水準，再依當時的比率智商概念換算。考克斯也評估史料的可信程度，並在原表並列初始估值及修正後的數字。")}</p>
        <p>{t("以牛顿的", "For Newton’s ", "以牛頓的")} <strong>150～190</strong> {t("为例，左边的 150 对应截至 17 岁的资料，右边的 190 对应 17 至 26 岁阶段的资料。两项都是原表的修正估值。这里的波浪线用来连接两个阶段的数字，和现代测验报告里的置信区间含义不同。传记保存下来的材料有厚有薄，研究者也只能根据留下的证据作判断。点击人物可查各阶段数字，图鉴里可以进一步核对原表与资料出处。", ", 150 uses records through age 17 and 190 refers to ages 17 to 26. Both are corrected estimates from the original tables. The wave dash joins two stages of evidence. A modern test’s confidence interval has a different meaning. Records vary in detail, and the raters worked with what survived. Open a person’s profile or the atlas for the original table and references.", "為例，左邊的 150 對應截至 17 歲的資料，右邊的 190 對應 17 至 26 歲階段。兩個數字都是原表的修正估值，波浪號用來連接兩個資料階段。現代測驗的信賴區間有不同含義。傳記記錄詳略不同，研究者只能依現存資料判斷。可點進人物頁，再到圖鑑查閱原表與資料來源。")}</p>
      </>} />

    <Section id="how-iq-is-scaled" question={headings["how-iq-is-scaled"]} title={t("IQ 分数如何计算？", "How are IQ scores calculated?", "IQ 分數怎麼算？")} lead={t("正式量表先按手册计原始分，再用相应常模换算。费马的设计参考分采用自己的题本模型。", "Formal tests score the raw responses according to the manual, then use the appropriate norms. FermatMind’s designed reference score uses its own form model.", "正式量表會先依手冊計算原始分數，再用適用的常模換算。費馬的設計參考分數採用本題本的模型。")} tone="warm">
      <article className={styles.scoringMethod} id="iq52-scoring-formulas" aria-labelledby="iq52-scoring-title">
        <h3 id="iq52-scoring-title">{t("费马 52 题参考分是怎么算的？", "How does FermatMind score the 52-question IQ test?", "費馬 52 題參考分數怎麼算？")}</h3>
        <p>{t("免费结果按答对题数统计正确率。完整报告用逐题三参数项目反应理论（3PL-IRT）估算参考分。两人都答对 34 题时，答对的是哪些题，仍会影响参考分。", "The free result counts correct answers and reports accuracy. The full report estimates a reference score using item-level three-parameter item response theory (3PL IRT). Two people who get 34 answers right can receive different reference scores depending on which items they answer correctly.", "免費結果會統計答對題數及答對率。完整報告以逐題三參數試題反應理論（3PL-IRT）估計參考分數。兩人同樣答對 34 題，答對的題目不同，參考分數也可能不同。")}</p>
        <dl>
          <div><dt>{t("单题答对概率", "Chance of a correct answer on one item", "單題答對機率")}</dt><dd><code>Pⱼ(θ) = cⱼ + (1 − cⱼ) / [1 + exp(−aⱼ × (θ − bⱼ))]</code></dd></div>
          <div><dt>{t("参考分", "Reference score", "參考分數")}</dt><dd><code>100 + 15 × θ̂</code></dd></div>
          <div><dt>{t("95% 模型估算区间", "95% model interval", "95% 模型估算區間")}</dt><dd><code>(100 + 15 × θ̂) ± 1.96 × 15 × SE</code></dd></div>
        </dl>
        <p>{t("a 是区分度，b 是五档预设难度，c 是 1 ÷ 该题选项数。模型用 81 个格点的贝叶斯 EAP 估计 θ̂（能力估计值），SE 是后验标准差，区间两端各自取整。作答耗时仅用于作答有效性判断。", "Here a is item discrimination, b is preset difficulty on five levels, and c is 1 divided by the item’s number of options. Bayesian EAP estimates ability (θ̂) over 81 grid points. SE is the posterior standard deviation. Each interval endpoint is rounded. Timing is used only to assess response validity.", "a 是試題區辨度，b 是五級預設難度，c 是 1 ÷ 該題選項數。模型以 81 個格點進行貝氏 EAP，得到能力估計值 θ̂。SE 是後驗標準差，區間兩端各自取整。作答時間僅用於判斷作答有效性。")}</p>
        <p><strong>{scoringSample.version}</strong> · {t("目前使用预设参数，尚无人群常模。", "The model uses preset parameters and has no population norms.", "目前採用預設參數，尚無人群常模。")} <Link href={samplePath}>{t("查看完整报告样张", "View the full sample report", "查看完整報告範例")}</Link></p>
      </article>
      <div className={styles.instrument}><Bell t={t} /><p>{t("正态模型里，约 68%、95%、99.7% 的分数分别在均值两侧 1、2、3 个标准差内。", "In a normal model, about 68%, 95% and 99.7% lie within one, two and three standard deviations of the mean.", "在常態模型中，約 68%、95% 與 99.7% 的分數分別落在平均數上下 1、2、3 個標準差內。")}</p></div>
      <ol className={styles.steps}>
        <li><span>1</span><div><strong>{t("定位参照样本", "Identify the reference sample", "確認參照樣本")}</strong><p>{t("正规施测先查与受测者和测验匹配的常模。", "Use norms appropriate to the person and the instrument.", "正式施測須選用符合受測者與測驗工具的常模。")}</p></div></li>
        <li><span>2</span><div><strong>{t("转换为标准分", "Express the result as a z score", "換算 z 分數")}</strong><p>{t("在常见模型中，z 表示距离均值多少个标准差。", "In this model, z gives the distance from the mean in standard deviations.", "在這個模型中，z 表示分數距平均數幾個標準差。")}</p></div></li>
        <li><span>3</span><div><strong>{t("换到指定量尺", "Convert to the chosen scale", "換算到所用量尺")}</strong><p>{t("IQ = 100 + 15 × z。例如 z = +1.00 时，对应 115。", "IQ = 100 + 15 × z. A z score of +1.00 gives 115.", "IQ = 100 + 15 × z。例如 z = +1.00 時，換算為 115。")}</p></div></li>
      </ol>
      <table className={styles.reference}>
        <caption>{t("均值 100、标准差 15 的理论正态量尺", "Theoretical normal scale · mean 100, SD 15", "理論常態量尺・平均數 100、標準差 15")}</caption>
        <thead><tr><th scope="col">{t("IQ 分数", "IQ score", "IQ 分數")}</th><th scope="col">{t("约第几百分位", "Approximate percentile", "約略百分等級")}</th><th scope="col">{t("达到该值及以上", "At or above", "達到該分數及以上")}</th></tr></thead>
        <tbody>{iqFiveReferenceRows.map(([score,p,tail])=><tr key={score}><th scope="row">{score}</th><td data-label={t("约第几百分位", "Approximate percentile", "約略百分等級")}>{p}</td><td data-label={t("达到该值及以上", "At or above", "達到該分數及以上")}>{tail}%</td></tr>)}</tbody>
      </table>
    </Section>

    <Section id="average-iq-by-age" question={headings["average-iq-by-age"]} title={t("各年龄段的平均 IQ 是多少？", "What is the average IQ at different ages?", "不同年齡層的平均 IQ 是多少？")} lead={t("对采用同龄常模并把均值设为 100 的标准化量尺，每组参照均值是 100。不同年龄在具体任务上的原始表现仍然可能不同。", "For a standardized scale with age norms and a mean set to 100, each reference age group has a mean of 100. Raw task performance may still differ across ages.", "採用同齡常模且平均數設為 100 的標準化量尺，每個年齡組的參照平均數都是 100。不同年齡在具體作業的原始表現仍可能有差異。")}>
      <p className={styles.callout}>{t("一张按年龄排列的数字表，只有交代施测工具、样本、量尺和换算方式，才有明确的读法。费马的年龄选填信息不参与 52 题计分。", "Read an age table with the instrument, sample, scale and conversion in view. Optional age information is not used to score the FermatMind 52-question test.", "閱讀按年齡排列的數字時，要一起看工具、樣本、量尺及換算方式。費馬 52 題的年齡欄位可略過，填答內容不影響計分。")}</p>
      <div className={styles.split}>
        <div className={styles.stack}><article><h3>{t("流体智力 Gf", "Fluid intelligence (Gf)", "流體智力 Gf")}</h3><p>{t("用于理解新问题、推断关系和检验规律。", "Understanding new problems, inferring relationships and testing patterns.", "理解新問題、推論關係及檢驗規律。")}</p></article><article><h3>{t("晶体智力 Gc", "Crystallized intelligence (Gc)", "晶體智力 Gc")}</h3><p>{t("与通过经验、学习和语言习得的知识有关。", "Knowledge acquired through experience, learning and language.", "由經驗、學習與語言累積的知識。")}</p></article></div>
        <figure className={styles.ageFigure}>
          <svg viewBox="0 0 440 160" role="img" aria-label={t("两种认知任务的发展轨迹可能不同的定性示意图", "Illustrative age trajectories for two kinds of cognitive tasks", "兩類認知作業可能隨年齡呈現不同變化的示意")}>
            <path d="M25 13V126H417" fill="none" stroke="currentColor" />
            <path d="M25 99Q107 28 151 45T410 111" fill="none" stroke="#ac5e41" strokeWidth="5" />
            <path d="M25 109Q196 57 282 50T410 66" fill="none" stroke="#577e6b" strokeWidth="5" />
            <text x="282" y="37">{t("知识类任务", "Knowledge tasks", "知識類作業")}</text><text x="182" y="100">{t("部分新颖推理任务", "Some novel reasoning tasks", "部分新穎推理作業")}</text><text x="25" y="151">{t("成年早期", "Early adulthood", "成年早期")}</text><text x="417" y="151" textAnchor="end">{t("成年后期", "Later adulthood", "成年後期")}</text>
          </svg>
          <figcaption>{t("示意图。不同任务没有一条共同的峰值曲线。", "Illustration. Different tasks can peak at different ages.", "示意圖。不同作業可能在不同年齡達到高峰。")}</figcaption>
        </figure>
      </div>
      <p>{t("年长用户可选择字体清楚的设备，预留不受打扰的时间，并在疲劳时休息。若有明确的健康或认知担忧，请选择适用的专业评估。", "Older adults can use a clear display, set aside uninterrupted time and rest if tired. If you have a specific health or cognitive concern, seek an appropriate professional assessment. ", "年長者可選用字體清楚的裝置，預留不受打擾的時間，累了就休息。如對健康或認知有具體疑慮，請尋求適當的專業評估。")} <a href={iqGuideSources.aging}>{t("阅读 Hartshorne 与 Germine 的研究", "Read Hartshorne and Germine’s study", "閱讀 Hartshorne 與 Germine 的研究")}</a></p>
    </Section>

    <Section id="mensa" question={headings["mensa"]} title={t("加入门萨需要多少 IQ？", "What IQ do you need to join Mensa?", "加入門薩需要多少 IQ？")} lead={t("Mensa 的门槛是认可且适当监督的测验中达到前 2%。不同量尺的数字可能不同，申请前请查分会认可的测验与证明。", "Mensa requires a top 2% score on an accepted, properly supervised test. The score can vary by scale. Check which tests and documents your local chapter accepts.", "門薩要求在認可且受適當監督的測驗中達前 2%。不同量尺所對應的分數可能不同，申請前請確認當地分會接受哪些測驗及證明。")}>
      <div className={styles.societies}>{iqSocieties.map(([name,p,link])=><a href={name === "Intertel" ? "https://www.intertel-iq.org/" : link} key={name}><b>{p}<small> {t("百分位门槛", " percentile cutoff", " 百分等級門檻")}</small></b><strong>{name}</strong></a>)}</div>
      <div className={styles.instrument}><Bell t={t} tails /></div>
      <table className={`${styles.reference} ${styles.compare}`}>
        <caption>{t("费马在线推理、门萨入会测验与专业韦氏评估", "FermatMind, Mensa admission and professional Wechsler assessment", "費馬線上測驗、門薩入會測驗與專業魏氏智力評估")}</caption>
        <thead><tr>{[t("项目", "Feature", "項目"),t("费马在线测试", "FermatMind online test", "費馬線上測驗"),t("门萨入会测验", "Mensa admission test", "門薩入會測驗"),t("专业评估", "Professional assessment", "專業評估")].map(x=><th scope="col" key={x}>{x}</th>)}</tr></thead>
        <tbody>{comparisonRows(t).map(([row,...cells])=><tr key={row}><th scope="row">{row}</th>{cells.map((cell,i)=><td data-label={[t("费马在线测试", "FermatMind online test", "費馬線上測驗"),t("门萨入会测验", "Mensa admission test", "門薩入會測驗"),t("专业评估", "Professional assessment", "專業評估")][i]} key={i}>{cell}</td>)}</tr>)}</tbody>
      </table>
      <p className={styles.callout}>{t("费马结果适合熟悉推理任务、复盘作答。申请门萨或其他协会时，成绩证明须符合相应组织的规则。", "Use the FermatMind result to practise and review reasoning. For admission to Mensa or another society, follow that body’s requirements for score documentation. ", "費馬結果可用來熟悉推理題及回顧作答。申請門薩或其他組織時，請依該組織規定檢附成績證明。")} <a href={iqFivePreviewLinks.mensa}>{t("查看国际门萨官方说明", "See Mensa International’s guidance", "查看國際門薩官方說明")}</a></p>
    </Section>

    <Section id="how-it-works" question={headings["how-it-works"]} title={t("从第一题到结果页", "From the first question to your result", "從第一題到成績頁")} lead={t("首页前三题使用正式题本。选完第三题后，原有答案会随同一次作答进入专注答题页。", "The first three questions on this page count toward the test. After question three, you’ll continue in the dedicated test view with your answers saved.", "首頁前三題屬於正式題本。完成第三題後會進入專心作答畫面，原有答案會隨同這次測驗保留。")} tone="dark">
      <ol className={styles.flow}>
        {[[t("完成 52 道题", "Complete all 52 questions", "完成 52 題"),t("预计约 30 分钟。全卷不限时，记忆材料会短暂出现。", "Allow about 30 minutes. There is no overall time limit, and memory items show the material briefly.", "建議預留約 30 分鐘，全卷不限時。記憶題材料會短暫顯示。")],[t("交卷后按题计分", "Submit to score your answers", "交卷後逐題計分"),t("每题答对计 1 分。年龄、性别和当前状态均可跳过。", "Each correct answer is worth one point. Age, gender and current state are optional.", "每答對一題得 1 分。年齡、性別與目前狀況皆可略過。")],[t("查看成绩", "View your result", "查看成績"),t("交卷后免费查看答对题数和正确率，完整报告可按次购买。", "See number correct and accuracy free after submission. Buy the full report as a one-time purchase if you need it.", "交卷即可免費查看答對題數與答對率，需要完整報告時可單次購買。")]].map(([title,body],i)=><li key={title}><span>{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}
      </ol>
      <div className={styles.center}>{start}</div>
      <aside className={styles.technical} aria-labelledby="iq-tech-title">
        <h3 id="iq-tech-title">{technical.title}</h3>
        <dl>{technical.rows.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
        <a href="#iq52-scoring-formulas">{t("查看计分公式", "Read the scoring formulas", "查看計分公式")}</a>
      </aside>
    </Section>

    <Section id="online-accuracy" question={headings["online-accuracy"]} title={t("在线 IQ 测试准吗？", "How accurate are online IQ tests?", "線上智力測驗準嗎？")} lead={t("部分线上认知任务在特定研究条件下得到与实验室相近的表现。具体网站与用途仍需要各自的证据，设备、环境和语言熟悉度都会影响作答。", "Some online tasks perform similarly to lab tasks under specific study conditions. Each tool and intended use needs its own evidence. Devices, surroundings and language familiarity can all affect performance.", "部分線上認知作業在特定研究條件下，結果與實驗室作業相近。每個工具及用途仍須有各自的證據，裝置、環境和對語言的熟悉程度都可能影響作答。")}>
      <ul className={styles.checks}><li><Check size={16} />{t("内部一致性关注同一工具中的题目是否测量相近构念。", "Internal consistency concerns how coherently items measure related constructs.", "內部一致性關注同一工具的題目是否測量相近的構念。")}</li><li><Check size={16} />{t("重测信度关注相同条件下分数的一致性，熟悉旧题会影响比较。", "Test–retest reliability concerns consistency under comparable conditions. Familiarity with items can affect comparisons.", "重測信度關注條件相近時分數是否一致，熟悉舊題會影響比較。")}</li><li><Check size={16} />{t("效度看证据能否支持某种解释或用途，例如测后练习或正式选拔。", "Validity concerns whether evidence supports a given interpretation or use, such as practice or formal selection.", "效度關注證據能否支持特定解讀與用途，例如練習回饋或正式甄選。")}</li></ul>
      <figure className={styles.interval}>
        <svg viewBox="0 0 570 118" role="img" aria-label={t("假设点估计为 118，示意区间为 113 到 123", "Illustrative point estimate of 118 with a range of 113 to 123", "示意點估計為 118，區間為 113 至 123")}>
          <path d="M32 69H538" stroke="currentColor" opacity=".4" />
          <rect x="199" y="55" width="172" height="28" rx="14" fill="#eec2a5" />
          <circle cx="285" cy="69" r="9" fill="#a14f37" />
          <text x="285" y="39" textAnchor="middle">118</text><text x="199" y="106" textAnchor="middle">113</text><text x="371" y="106" textAnchor="middle">123</text>
        </svg>
        <figcaption>{t("假设区间示例。实际区间需要该测验的测量误差、置信水平与适用规则。", "Hypothetical interval. A real interval depends on the test’s measurement error, confidence level and applicable rules.", "假設的區間示例。實際信賴區間取決於量表的測量誤差、信賴水準及適用規則。")}</figcaption>
      </figure>
      <p>{t("重复测量可能因为记住题目而得分更高。很高或很低的测量也可能在复测中更靠近平均水平。", "Remembering items can raise a retest score. Unusually high or low scores may also move closer to the mean when measured again. ", "記得題目可能讓重測成績提高，原本偏高或偏低的成績，也可能在重測時更接近平均數。")}<a href="https://www.ocf.berkeley.edu/~knakayama/wp-content/uploads/2019/03/171GermineWeb2012.pdf">{t("线上与实验室任务研究", "Study of online and laboratory tasks", "線上與實驗室作業研究")}</a> · <a href={iqGuideSources.standards}>{t("教育和心理测验标准", "Standards for Educational and Psychological Testing", "教育與心理測驗標準")}</a></p>
      <p className={styles.callout}>{t("费马报告用于回顾本次作答。医学诊断、教育安置和职业选拔需要选择经过相应用途验证的工具。", "FermatMind reports help you review this attempt. Diagnosis, educational placement and employment selection require instruments validated for those uses.", "費馬報告供本次作答回顧。診斷、教育安置與職務甄選，須採用經相關用途驗證的工具。")}</p>
    </Section>

    <Section id="why-us" question={headings["why-us"]} title={t("把总分放回答题记录里", "Put the total score in context", "把總分放回作答脈絡")} lead={t("题型、分母和反馈解释放在一起，才能从这次作答找到下一次练习的方向。", "Use question types, counts and feedback together to decide what to practise next.", "把題型、題數和回饋放在一起看，才知道下次想練什麼。")}>
      <div className={styles.trioCards}>
        {[[Puzzle,t("多类推理任务", "Several kinds of reasoning", "多種類型的推理作業"),t("五组核心推理，加上记忆、规划与注意辨别。", "Five core reasoning groups, plus memory, planning and attention tasks.", "五組核心推理題，另有記憶、規劃及注意力作業。")],[ChartNoAxesColumnIncreasing,t("两个容易核对的指标", "Two straightforward metrics", "兩個容易核對的指標"),t("答对题数和正确率免费可见。", "Number correct and accuracy are free to view.", "可免費查看答對題數與答對率。")],[BookOpenText,t("公开样张", "Public sample report", "公開報告範例"),t("先读报告结构，再决定是否需要完整解读。", "See the report structure before deciding whether you want the complete interpretation.", "先看報告怎麼呈現，再決定是否需要完整解讀。")]].map(([Icon,title,body])=>{
          const CardIcon=Icon as typeof Puzzle;
          return <article key={String(title)}><CardIcon size={28} aria-hidden /><h3>{String(title)}</h3><p>{String(body)}</p></article>;
        })}
      </div>
    </Section>

    <Section id="science-frameworks" question={headings["science-frameworks"]} title={t("智力测验建立在哪些理论与方法上？", "What theories and methods inform intelligence tests?", "智力測驗有哪些理論與方法基礎？")} lead={t("图形矩阵、开放认知题库和分层智力模型提供了不同的研究视角。费马题本的范围和结果仍以自己的产品说明为准。", "Visual matrices, open cognitive item banks and hierarchical intelligence models offer different research perspectives. FermatMind’s own documentation defines the scope of its form and results.", "圖形矩陣、開放認知題庫與階層式智力模型，各自提供不同研究觀點。費馬題本涵蓋的範圍及結果解讀，請以產品說明為準。")} tone="warm">
      <div className={styles.stack}>
        <article><h3>{t("瑞文矩阵", "Raven’s Progressive Matrices", "瑞文氏圖形推理")}</h3><p>{t("让受测者从图形关系推断缺失部分。图形题也受任务熟悉度、施测和设备影响。", "Infer a missing piece from visual relationships. Familiarity, administration and device can affect visual tasks as well.", "依圖形之間的關係推論缺少的部分。作業熟悉度、施測方式與裝置也會影響圖形題的表現。")}</p></article>
        <article><h3>{t("开放认知资源 ICAR", "International Cognitive Ability Resource (ICAR)", "國際認知能力資源 ICAR")}</h3><p>{t("Condon 和 Revelle 的初始验证涵盖字母与数字序列、语言推理、矩阵推理和三维旋转。", "Condon and Revelle’s initial validation covered letter and number series, verbal reasoning, matrix reasoning and three-dimensional rotation. ", "Condon 與 Revelle 的初步驗證涵蓋字母及數字序列、語文推理、矩陣推理與三維旋轉。")} <a href={diagramSource}>{t("查看原论文", "Read the original paper", "閱讀原始論文")}</a></p></article>
        <article><h3>{t("CHC 分层框架", "CHC hierarchical model", "CHC 階層模型")}</h3><p>{t("通常从窄能力、广域能力到更一般的认知因素描述测验结构。", "It describes test structure at the levels of narrow abilities, broad abilities and a general factor.", "以狹義能力、廣泛能力與一般因素來描述測驗的結構。")}</p><div className={styles.layers} aria-label={t("由一般因素到窄能力", "From general factor to narrow abilities", "由一般因素到狹義能力")}><b>{t("一般因素", "General factor", "一般因素")}</b><b>{t("广域能力（流体推理 · 知识等）", "Broad abilities (fluid reasoning, knowledge and others)", "廣泛能力（流體推理、知識等）")}</b><b>{t("窄能力（可操作化的更具体任务）", "Narrow abilities (specific tasks that can be measured)", "狹義能力（可進一步衡量的具體作業）")}</b></div></article>
      </div>
      <table className={styles.reference}>
        <caption>{t("CHC 常见三层表述", "Three commonly described CHC levels", "CHC 常見的三個層次")}</caption>
        <thead><tr><th scope="col">{t("层级", "Level", "層次")}</th><th scope="col">{t("示例", "Example", "例子")}</th></tr></thead>
        <tbody><tr><th scope="row">{t("III · 一般因素", "III · General factor", "III・一般因素")}</th><td data-label={t("示例", "Example", "例子")}>{t("不同认知测验间的共同变化", "Shared variation across cognitive tests", "不同認知測驗之間的共同變異")}</td></tr><tr><th scope="row">{t("II · 广域能力", "II · Broad abilities", "II・廣泛能力")}</th><td data-label={t("示例", "Example", "例子")}>{t("流体推理、知识理解等", "Fluid reasoning, knowledge and related abilities", "流體推理、知識理解等")}</td></tr><tr><th scope="row">{t("I · 窄能力", "I · Narrow abilities", "I・狹義能力")}</th><td data-label={t("示例", "Example", "例子")}>{t("更具体的能力，例如词义知识", "Specific abilities such as word knowledge", "較具體的能力，例如詞義知識")}</td></tr></tbody>
      </table>
      <div className={styles.equations}>
        <article><h3>{t("认知测验与学业成绩", "Cognitive tests and academic attainment", "認知測驗與學業成績")}</h3><p>ρ ≈ .54</p><small>{t("Roth 等人的元分析校正估计。结果会随学科、学段和工具而变。", "Roth and colleagues’ corrected meta-analytic estimate. Results vary by subject, educational stage and instrument. ", "Roth 等人的後設分析修正估計，結果會隨學科、教育階段與工具而異。")}<a href="https://orbilu.uni.lu/handle/10993/38494">{t("查看研究", "Read the study", "閱讀研究")}</a></small></article>
        <article><h3>{t("旧常模与年代差异", "Older norms and cohort differences", "舊常模與年代差異")}</h3><p>{t("约 2.93 分／十年", "About 2.93 points per decade", "每十年約 2.93 分")}</p><small>{t("Trahan 等人在特定版本的斯坦福—比奈和韦氏测验中汇总出的历史估计。", "Trahan and colleagues’ historical estimate from specific Stanford–Binet and Wechsler versions. ", "Trahan 等人彙整史丹佛－比奈與魏氏測驗特定版本所得到的歷史估計。")}<a href="https://pubmed.ncbi.nlm.nih.gov/24979188/">{t("查看研究", "Read the study", "閱讀研究")}</a></small></article>
      </div>
      <p className={styles.callout}>{t("即使在专业测验中，换用不同常模或不同年代的样本也可能改变分数解释。费马题型统计应结合本次答对题数和分母阅读。", "Different norms or sample years may change interpretation even in professional testing. Read FermatMind’s breakdown with the numbers correct and attempted.", "即使是專業測驗，換用其他常模或不同年代的樣本也可能改變解讀。請把費馬各題型的答對題數與總題數一起看。")}</p>
    </Section>

    <Section id="career-success" question={headings["career-success"]} title={t("智商能预测工作表现吗？", "Can IQ predict job performance?", "智商能預測工作表現嗎？")} lead={t("正式认知测验在某些研究中与工作表现有关，估计会随岗位、样本和统计校正而变。单次在线作答不适合评定个人的工作潜力。", "Some studies find links between formal cognitive tests and job performance. Estimates vary by role, sample and statistical correction. One online attempt is a narrow source of evidence about an individual’s working potential.", "部分研究發現正式認知測驗與工作表現有關，估計結果因職務、樣本及統計校正而異。單次線上作答能提供的個人工作能力資訊有限。")}>
      <div className={styles.equations}><article><h3>{t("早期元分析", "Early meta-analysis", "早期後設分析")}</h3><p>{t("约 r = .51", "About r = .51", "約 r = .51")}</p><small><a href={originalValidity}>{t("Schmidt 与 Hunter，1998", "Schmidt and Hunter, 1998", "Schmidt 與 Hunter，1998")}</a></small></article><article><h3>{t("修订估计", "Revised estimate", "修訂後的估計")}</h3><p>{t("约 r = .31", "About r = .31", "約 r = .31")}</p><small><a href={revisedValidity}>{t("Sackett 等，2022", "Sackett and colleagues, 2022", "Sackett 等人，2022")}</a></small></article></div>
      <p>{t("职业探索时，把解题偏好连回具体任务。比如尝试分析一份表格、复述一段规则或画出操作流程，结合工作兴趣与实际反馈再判断。", "For career exploration, connect your reasoning preferences to actual tasks. Try analysing a spreadsheet, summarizing rules or drawing a workflow, and consider your interests and the feedback you receive.", "探索職涯時，可以把偏好的解題方式連回實際工作。試著分析一份試算表、口頭整理規則，或畫出工作流程，再結合職業興趣及實際回饋作判斷。")}</p>
    </Section>

    <Section id="testimonials" question={headings["testimonials"]} title={t("打开样张，先看这五处", "Five things to look for in the sample report", "打開報告範例，先看這五處")} lead={t("以下条目来自费马公开报告可查阅的版块。样张中的分数用于演示报告读法。", "These sections appear in the public report sample. The example scores demonstrate how to read the report.", "以下內容可在公開報告範例查看。示例分數用來說明報告的讀法。")} tone="warm">
      <div className={styles.evidence}>{[[t("答对题数", "Number correct", "答對題數"),t(`示例中答对 ${sample.correct} / ${sample.total} 题。`, `The sample has ${sample.correct} out of ${sample.total} correct.`, `範例在 ${sample.total} 題中答對 ${sample.correct} 題。`)],[t("答题正确率", "Accuracy", "答對率"),t(`示例为 ${sampleAccuracy}%，由答对题数与题量计算。`, `The sample has ${sampleAccuracy}% accuracy, calculated from the number correct and total questions.`, `範例答對率為 ${sampleAccuracy}%，由答對題數除以總題數得出。`)],[t("题型表现", "Performance by question type", "各題型表現"),t("结合各题型答对题数与分母阅读。", "Read the number correct alongside the total in each group.", "將每組答對題數與總題數一起看。")],[t("模型参考分与区间", "Reference score and model interval", "參考分數與模型估算區間"),t(`样张参考分为 ${scoringSample.score}，95% 模型估算区间为 ${scoringSample.interval}。`, `The sample score is ${scoringSample.score}, with a 95% model interval of ${scoringSample.interval}.`, `範例參考分數為 ${scoringSample.score}，95% 模型估算區間為 ${scoringSample.interval}。`)],[t("计分方法", "Scoring method", "計分方式"),t("打开报告查看本次得分的计算与解读边界。", "Open the report to check how the scores were calculated and what they can tell you.", "打開報告可查看本次成績的計算方式及解讀範圍。")]].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
      <Link href={samplePath}>{t("查看 52 题完整样张", "View the complete 52-question sample", "查看 52 題完整報告範例")} <ArrowRight size={16} aria-hidden /></Link>
    </Section>

    <Section id="faq" question={headings["faq"]} title={t("费马智商测试常见问题", "Frequently asked questions", "費馬智力測驗常見問題")}>
      <div className={styles.faqGroup}>
        {localizedIqAnFaq(locale).map(({ q, a }, index) => (
          <details key={q} open={index < 3}>
            <summary>{q}</summary>
            <p>{a}</p>
            {index === 6 && <div className={styles.faqPrivacy}><Link href={privacyPath}>{t("查看隐私政策", "Read the Privacy Policy", "閱讀隱私政策")}</Link></div>}
          </details>
        ))}
      </div>
      {start && <div className={styles["final-card"]}>
        <h3>{t("准备好了？从第一题开始", "Ready? Start with question one", "準備好了嗎？從第一題開始")}</h3>
        {start}
      </div>}
    </Section>
  </div>;
}
