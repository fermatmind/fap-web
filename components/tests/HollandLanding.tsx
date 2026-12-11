import { HollandScrollRegion } from "./HollandScrollRegion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import { hollandLandingTitle } from "@/lib/tests/assessmentLandingUi";
import { hollandEditorialSlots, hollandEditorialFaq } from "@/lib/tests/hollandFlagshipEditorial";
import { hollandFlagshipCopy } from "@/lib/tests/hollandFlagshipLandingCopy";
import { getLocalizedLanding } from "@/lib/tests/localized-landings";
import { hollandDimensions, hollandPoint, hollandReportSamples, hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";
import { HollandHeroReport } from "./HollandReportPreview";
import { HollandFlagshipHexagon, HollandFlagshipSticky, HollandInlineStart } from "./HollandFlagshipInteraction";
import { AssessmentEditorialSlots } from "./AssessmentEditorialSlots";
import { HollandRoleStories } from "./HollandRoleStories";
import { HollandScoringMethod } from "./HollandScoringMethod";
import {
  HollandAccuracy, HollandLifeStages, HollandOutcomes,
  HollandScience, HollandTakingFlow, HollandCareerChoices,
} from "./HollandEditorialSections";
import iq from "./trio/iq-an-landing.module.css";
import styles from "./holland-flagship.module.css";

type StartChoice = { href: string | null; label?: string; testId?: string; eventProperties?: Record<string, string> };

const roles = [
  ["electricians", "电工", "Electrician", "電工"],
  ["data-scientists", "数据科学家", "Data scientist", "資料科學家"],
  ["graphic-designers", "平面设计师", "Graphic designer", "平面設計師"],
  ["educational-guidance-and-career-counselors-and-advisors", "教育指导及生涯咨询顾问", "Career counselor", "生涯輔導顧問"],
  ["insurance-sales-agents", "保险销售代理人", "Insurance sales agent", "保險業務員"],
  ["loan-interviewers-and-clerks", "贷款面谈员和文员", "Loan interviewer or clerk", "貸款面談員與事務人員"],
] as const;

function getJobExamples(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    [t("排查配电线路故障并复查修复结果。", "Trace a fault in a power circuit and verify the repair.", "找出配電線路的故障，再複查修復結果。"), t(
      "看一张公开电路示意图，标出电源、开关和负载，写下排查顺序。",
      "Use a published circuit diagram to label the power source, switch and load. Write down the order you would check them in.",
      "找一張公開的電路圖，標出電源、開關和負載，再列出檢查順序。",
    ), t("一周有多少时间用于现场排障、巡检和填写记录？", "In a typical week, how much time goes to troubleshooting on site, routine inspections and paperwork?", "平常一週花多少時間到現場排除故障、巡檢和填寫紀錄？")],
    [t("比较两份数据，找出报表差异的原因。", "Compare two datasets to explain a discrepancy in a report.", "比對兩份資料，查出報表數字不一致的原因。"), t("用公开数据比较两个时期，画一张对照图，写出还要查证的一个原因。", "Use public data to compare two periods. Make a chart and name one possible explanation you would investigate.", "用公開資料比較兩個時期，畫一張對照圖，列出一個還想查證的原因。"), t("团队有多少时间做独立分析和验证？哪些时间用来更新报表？", "How much time does the team spend investigating independently versus updating reports?", "團隊有多少時間可以獨立分析和查證？平常又花多久更新報表？")],
    [t("为展览设计视觉版面并按反馈修改。", "Design an exhibition layout and revise it in response to feedback.", "為展覽設計視覺版面，收到回饋後再調整。"), t("做两版活动海报，请同学找出时间和地点，再按反馈改一版。", "Make two event posters. Ask someone to find the time and venue, then revise a layout based on what they struggled with.", "做兩版活動海報，請同學找出時間和地點，再依他遇到的困難改一版。"), t("日常工作更多是独立构思、按模板出图，还是对稿和交付？", "How much of the job is developing original ideas, working from templates, or handling revisions and delivery?", "平常比較常從頭發想、套用版型，還是來回確認稿件與交件？")],
    [t("根据学习要求与来访者一起核对可选课程。", "Help a student identify courses that meet their learning requirements.", "和來談者一起核對課程要求，找出可以選修的課。"), t("用公开课程说明做一页选课指引，请一位同学试着按它选课。", "Use a public course catalog to draft a one-page guide. Ask a student to try choosing classes with it.", "用公開的課程資訊做一頁選課指引，請一位同學照著試選。"), t("一周通常有几次面谈？能否跟进建议有没有帮到来访者？", "How many advising sessions do you hold a week, and can you follow up on whether the advice helped?", "一週通常安排幾次晤談？有機會追蹤建議是否派得上用場嗎？")],
    [t("说明两种保险方案的保障内容和费用。", "Explain what two insurance plans cover and what each costs.", "向客戶說明兩種保險方案的保障範圍和費用。"), t("用虚构的预算和需求比较两种公开示例，向同伴解释各自的取舍。", "Invent a budget and a set of needs. Compare two published examples and explain the trade-offs to a friend.", "設定一組假想需求和預算，找兩個公開方案，向同伴說明各自的取捨。"), t("工作更重获客、解释方案，还是后续服务？有哪些业绩要求？", "Does the role focus on finding clients, explaining plans, or supporting existing customers? What targets apply?", "工作主要是開發客戶、解說方案，還是服務既有保戶？有哪些業績目標？")],
    [t("核对贷款申请材料并列出缺件。", "Review a loan application and list missing documents.", "核對貸款申請資料，列出需要補的文件。"), t("用虚构材料做一份缺件清单，请同伴按清单复核。", "Create a missing-document checklist from a fictional application and ask a partner to double-check it.", "用虛構的申請資料做一份補件清單，請同伴照著複核。"), t("核对有没有固定规则？遇到例外由谁判断，怎样交接？", "What rules guide the check, and who handles exceptions or takes over the file?", "文件有固定的核對規則嗎？遇到例外由誰判斷，案件怎麼交接？")],
  ] as const;
}

function hollandLabels(locale: HollandLocale) {
  return locale === "zh"
    ? hollandDimensions.map(([, label]) => label)
    : getLocalizedLanding(locale, "holland").cards.map(([, label]) => label);
}

const flatExampleScores = { I: 65, A: 62.5, R: 60, S: 57.5, E: 55, C: 52.5 } as const;
// Fixed public IAR sample, in RIASEC order.
const iarExampleScores = [70, 75, 75, 57.5, 22.5, 0] as const;
const radarOutline = (scores: readonly number[]) =>
  scores.map((score, index) => hollandPoint(index, score * .76).join(",")).join(" ");

function getHollandCodeExamples(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    {
      key: "distinct", title: t("高分化", "Distinct peaks", "高峰明顯"), result: "IAS", source: t("模拟结果", "Illustrative result", "模擬結果"),
      scores: hollandReportSamples[0].dimensions.map(({ score }) => score),
      signal: t("第 3 名与第 4 名差 23 分", "23 points separate ranks 3 and 4", "第 3 名與第 4 名相差 23 分"),
      read: t(
        "I、A、S 明显高于其余三项，先从研究、创作和支持他人的活动找方向。23 分是这一张图里的差距。",
        "I, A and S stand out in this example. Start with tasks that involve investigating, creating or helping. The 23-point gap describes this profile.",
        "這個例子的 I、A、S 明顯高於其餘三型。可以先從研究、創作或助人的任務著手。23 分是這個例子中的分差。",
      ),
      next: t(
        "从一份公开数据里找出一个现象，做成一张图，再试着讲给同学或同事听。记下最想继续的是分析、设计还是讲解。",
        "Find a pattern in a public dataset, chart it and explain it to someone. Which part would you keep working on: the analysis, the design, or the explanation?",
        "從公開資料找出一個現象，做成圖表，再試著說給別人聽。記下自己還想繼續做的是分析、設計還是說明。",
      ),
      href: `/${locale}/career/jobs/data-scientists`, link: t("查看数据科学家的实际任务", "See what data scientists do", "查看資料科學家的實際工作"),
    },
    {
      key: "tie", title: t("同分并列", "Tied top scores", "最高分並列"), result: "IAR", source: t("固定公开样张", "Public sample report", "公開報告範例"),
      scores: iarExampleScores,
      signal: t("I 与 A 都是 75 分", "I and A both score 75", "I 和 A 都是 75 分"),
      read: t(
        "同分时按 R → I → A → S → E → C 的固定顺序显示，所以 I 写在 A 前。研究和艺术可以并列探索。",
        "The report breaks ties in R → I → A → S → E → C order, so I appears before A. You can explore Investigative and Artistic activities side by side.",
        "同分時依 R → I → A → S → E → C 的固定順序呈現，所以 I 排在 A 前。研究型與藝術型可以一起探索。",
      ),
      next: t(
        "挑同一个问题，先找资料判断原因，再画一版解决方案草图。比较你更愿意花时间查证、构思，还是两者都愿意做。",
        "Research one problem and sketch a possible solution. Did you want more time to check the evidence, refine the idea, or do both?",
        "挑一個問題，先找資料判斷原因，再畫一版解法草圖。你比較想繼續查證、發想，還是兩件事都想做？",
      ),
      href: `/${locale}/reports/samples/holland`, link: t("打开完整 IAR 报告样张", "Open the full IAR sample report", "開啟完整 IAR 報告範例"),
    },
    {
      key: "flat", title: t("近分且平坦", "A flat profile", "六型分數接近"), result: t("六维靠近", "Six close scores", "分數集中"), source: t("模拟结果", "Illustrative result", "模擬結果"),
      scores: hollandDimensions.map(([code]) => flatExampleScores[code]),
      signal: t("最高与最低只差 12.5 分", "12.5 points from highest to lowest", "最高與最低相差 12.5 分"),
      read: t(
        "六项集中在 52.5–65 分，总体标准差约 4.3。此时报告仍给职业方向示例，先不作个性化排序。",
        "All six scores lie between 52.5 and 65, with a population standard deviation of about 4.3. The report offers career examples without a personalized ranking.",
        "六型分數落在 52.5～65 分之間，母體標準差約為 4.3。報告會提供職涯參考範例，不做個人化排序。",
      ),
      next: t(
        "挑两类稍感兴趣的活动，分别做 30 分钟，例如整理一张数据表和画一版说明图。记下哪件事更想再做一次。",
        "Spend 30 minutes on each of two activities that sound promising, such as organizing a dataset and sketching an explainer. Note which you would do again.",
        "挑兩件有一點興趣的活動，各做 30 分鐘，例如整理一份資料、畫一張說明圖。記下哪一件還想再做。",
      ),
      href: `/${locale}/career/interest-worksheet#my-worksheet`, link: t("用工作表记录两次试做", "Record both trials in the worksheet", "把兩次試做記在工作表上"),
    },
  ] as const;
}

function HollandCodeComparison({ guide, locale }: { guide: string; locale: HollandLocale }) {
  const t = hollandText(locale);
  const labels = hollandLabels(locale);
  const guideLink = <Link className={styles.zhInlineLink} href={guide} prefetch={false}>
    {t("霍兰德三字代码", "Your three-letter Holland Code", "看懂三字何倫碼與近分")}
  </Link>;
  return <div className={styles.zhCodeComparison}>
    <p className={styles.zhCodeIntro}>{locale === "zh-TW" ? "報告的三字何倫碼" : guideLink}{t(
      "取六项兴趣分数中排在前面的三个字母。读码时，还要看前三项拉开了多少，以及第 3 名和第 4 名有多接近。下图的横条统一按",
      " uses your three highest interest scores. To read it well, check how far apart those scores are and how close third is to fourth. The bars use the same ",
      "取六型分數中排在前面的三個字母。解讀時，也要留意前三型的分數差距，以及第 3、4 名是否接近。下圖各型都用相同的",
    )}<a className={styles.zhInlineLink} href="#faq-riasec-calculation">{t(" 0–100 分量尺", "0–100 scale", "0～100 分量尺")}</a>{t("绘制，六维顺序固定，方便横向比较同一维度。", " and keep the six interests in the same order across examples.", "繪製，並固定排列順序，方便比較同一型。")}{locale === "zh-TW" && <> {guideLink}</>}</p>
    <div className={styles.zhCodeGrid}>
      {getHollandCodeExamples(locale).map((example) => <article className={styles.zhCodeCard} key={example.key} data-holland-code-example={example.key}>
        <header>
          <span>{example.source}</span>
          <h3>{example.title}<strong>{example.result}</strong></h3>
          <p>{example.signal}</p>
        </header>
        <div className={styles.zhCodeChart}>
          <div className={styles.zhCodeAxis} aria-hidden="true"><span>0</span><span>50</span><span>100</span></div>
          <dl aria-label={t(`${example.title}的六维兴趣分`, `Six interest scores: ${example.title}`, `${example.title}的六型興趣分數`)}>
            {hollandDimensions.map(([letter], index) => <div key={letter} data-letter={letter}>
              <dt><b>{letter}</b>{labels[index]}</dt>
              <dd><span aria-hidden="true"><i style={{ width: `${example.scores[index]}%` }} /></span><strong>{example.scores[index]}</strong></dd>
            </div>)}
          </dl>
        </div>
        <dl className={styles.zhCodeActions}>
          <div><dt>{t("怎么读", "How to read it", "怎麼解讀")}</dt><dd>{example.read}</dd></div>
          <div><dt>{t("下一步", "What to try", "可以試做什麼")}</dt><dd>{example.next}</dd></div>
        </dl>
        <Link className={styles.textLink} href={example.href} prefetch={false}>{example.link}<ArrowRight size={15} aria-hidden /></Link>
      </article>)}
    </div>
    <aside className={styles.zhCodeNote} aria-labelledby="holland-close-scores-heading">
      <h3 id="holland-close-scores-heading">{t("只差几分，要一起看吗？", "What if the scores are close?", "只差幾分，可以一起看嗎？")}</h3>
      <p><strong>{t("看相邻两项。", "Check neighboring ranks.", "先比相鄰名次。")}</strong>{t(
        " 在符合显示条件的报告中，前三名内相邻两项差小于 5 分时，会按暂定规则提示一起读。第 3 名和第 4 名接近，也可以一起试做，报告的三字代码仍取前三项。",
        " Where the report conditions are met, adjacent scores within the top three that differ by less than 5 points are flagged to read together under a provisional rule. If third and fourth are close, try activities from both; the code still uses the top three.",
        " 報告符合顯示條件時，前三名中相鄰兩項相差不到 5 分，會依暫定規則提醒你一起解讀。第 3、4 名接近時也可以都試做，何倫碼仍取前三型。",
      )}</p>
      <p><strong>{t("看六维整体。", "Check the shape of the full profile.", "再看整體輪廓。")}</strong>{t(
        " 六维总体标准差小于 10 时，报告用参考示例代替个性化排序。5 分是阅读提示所用的阈值，10 是排序保护阈值。估计测量误差需要独立证据。",
        " If the population standard deviation across all six scores is below 10, the report gives examples without ranking them for you. Five points is a reading cue and 10 controls ranking. Estimating measurement error requires separate evidence.",
        " 六型的母體標準差小於 10 時，報告提供參考範例，不作個人化排序。5 分是解讀提示門檻，10 是排序門檻。測量誤差需要另外的證據。",
      )}</p>
    </aside>
    <p className={styles.zhCodeFollowup}>{t("确定想探索的兴趣组合后，可以", "Once you know which interests to explore, ", "選好想探索的興趣組合後，可以")}<Link className={styles.zhInlineLink} href={`/${locale}/career/tests#career-interest-pilot-links`} prefetch={false}>{t("按霍兰德代码找职业方向", "browse career directions by Holland Code", "按何倫碼查職涯方向")}</Link>{t("，再看这些岗位的真实任务。", " and check what people actually do in those jobs.", "，再核對這些職務的日常工作。")}</p>
  </div>;
}

function HollandResultOverview({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  const labels = hollandLabels(locale);
  return <div className={`${iq.split} ${styles.zhResultOverview}`}>
    <div className={`${iq.whyCopy} ${styles.zhResultCopy}`}>
      <p>{t(
        "霍兰德职业兴趣测试测量你对六类工作活动的喜好。费马 60 题约需 8 分钟，无需注册。完成后可免费查看 RIASEC 六维分数、三字代码和基础解读。",
        "The Holland career interest test asks how much you enjoy six kinds of work activity. FermatMind’s 60-question test takes about eight minutes and requires no account. Your six RIASEC scores, three-letter code and basic interpretation are free.",
        "霍蘭德職業興趣測驗會整理你對六類工作活動的喜好。費馬 60 題約需 8 分鐘，免註冊。作答後可免費查看 RIASEC 六型分數、三字何倫碼與基本解讀。",
      )}</p>
      <p>{t(
        "选专业、找实习或考虑转行时，先问自己愿意反复做哪些事，再看课程和岗位是否经常安排这类任务。六维分数适合比较你对不同活动的喜好。入学要求、技能和实际工作条件需要另外核对。",
        "When choosing a major, looking for an internship or planning a career change, ask what you would be happy to do regularly. Then check how often a course or job involves those tasks. Compare activity preferences with the six scores, and check prerequisites, skills and working conditions separately.",
        "選系、找實習或想轉職時，先想自己願意反覆做哪些事，再看課程或職缺是否常安排這些任務。六型分數可以用來比較活動偏好，入學要求、技能和實際工作條件則要另外查。",
      )}</p>
      <ul className={iq.checks}>
        <li><Check size={16} aria-hidden /><span><strong>{t("先看六维里哪些活动分数高。", "Start with the higher scores.", "找出自己最有興趣的活動。")}</strong>{t(" 右侧", " In the ", " 以右側的")}<Link className={styles.zhInlineLink} href={`/${locale}/reports/samples/holland`} prefetch={false}>{t("固定 IAR 报告样张", "public IAR sample report", "公開 IAR 報告範例")}</Link>{t(
          "的研究型 I 和艺术型 A 都是 75 分，可以同时探索分析问题和设计表达两类活动。",
          ", Investigative (I) and Artistic (A) both score 75. Try exploring analytical and design activities together.",
          "為例，研究型 I 和藝術型 A 都是 75 分，可以同時探索分析與設計表達。",
        )}</span></li>
        <li><Check size={16} aria-hidden /><span><strong>{t("把", "Use the ", "把")}<a className={styles.zhInlineLink} href="#faq-riasec-code">{t("三字代码", "three-letter code", "三字何倫碼")}</a>{t("当成查找线索。", " as a search clue.", "當成探索線索。")}</strong>{t(
          " 样张的代码是 IAR。R 为 70 分，可以顺着这条线索看看自己是否也喜欢动手制作或改进原型。",
          " The sample’s code is IAR. The Realistic score of 70 suggests trying a hands-on task such as improving a prototype.",
          " 樣本的何倫碼是 IAR。實作型 R 為 70 分，可以找一個機會試試動手製作或改良原型。",
        )}</span></li>
        <li><Check size={16} aria-hidden /><span><strong>{t("低分也有参考价值。", "Low scores can be useful too.", "低分也可以當作參考。")}</strong>{t(
          " 样张的常规型 C 是 0 分，表示这次对整理、核对等活动的兴趣低。考察岗位时，可以问清这类任务占多少时间、需要多频繁地做。",
          " The sample scores 0 on Conventional (C), which reflects little interest in tasks like organizing and checking details on this attempt. Ask how often a role involves that kind of work.",
          " 範例的事務型 C 為 0 分，表示這次對整理、核對之類的活動興趣低。評估職缺時，可以問問這些任務做得多不多、多久做一次。",
        )}</span></li>
        <li><Check size={16} aria-hidden /><span><strong>{t("用一项小任务验证兴趣。", "Try a small task first.", "挑一項小任務試做。")}</strong>{t(" 比如想改善社团借还台，可以", " For a campus lending station, use the ", " 例如想改善社團的借還台，可以用")}<Link className={styles.zhInlineLink} href={`/${locale}/career/interest-worksheet#my-worksheet`} prefetch={false}>{t("用工作表记录两种试做", "worksheet to record two trials", "職涯探索工作表記錄兩次試做")}</Link>{t("，再看我们更愿意继续修改台面草图还是借还说明牌。", ": would you rather keep refining the counter layout or the signs that explain how to return items?", "，再比較更想繼續修改台面草圖或借還說明牌。")}</span></li>
      </ul>
      <Link className={styles.textLink} href={`/${locale}/reports/samples/holland`} prefetch={false}>{t("打开完整 IAR 报告样张", "Open the full IAR sample report", "開啟完整 IAR 報告範例")}<ArrowUpRight size={16} aria-hidden /></Link>
    </div>
    <figure className={`${iq.instrument} ${styles.slotInstrument} ${styles.zhResultFigure}`}>
      <figcaption><h3>{t("六类工作兴趣怎么分布？", "How do the six interests compare?", "六型興趣的分數怎麼分布？")}</h3><p>{t("固定 IAR 报告样张 · 每维 0–100 分", "Public IAR sample report · 0–100 per interest", "公開 IAR 報告範例・每型 0～100 分")}</p></figcaption>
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
          return <circle key={hollandDimensions[index][0]} cx={x} cy={y} r="3.5" />;
        })}
      </svg>
      <dl className={iq.bands}>{hollandDimensions.map(([code], index) => <div className={iq.band} key={code} data-letter={code}>
        <dt>{code} · {labels[index]}</dt>
        <dd><span className={iq.bandTrack} aria-hidden><span style={{ width: `${iarExampleScores[index]}%` }} /></span><strong>{iarExampleScores[index]}</strong></dd>
      </div>)}</dl>
      <p className={styles.zhFigureNote}>{t("I 和 A 同为 75 分，可一起看。R 为 70 分。", "I and A tie at 75 and can be explored together. R scores 70.", "I 和 A 同為 75 分，可以一起探索；R 為 70 分。")}</p>
    </figure>
  </div>;
}

function getHollandHistory(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    ["1959", t("职业选择理论", "Theory of vocational choice", "職業選擇理論"), t("用同一框架研究个人偏好与职业环境。", "A shared vocabulary for discussing people’s interests and work settings.", "用同一套架構研究個人興趣與職業環境。"), t("期刊论文书目", "Journal article record", "期刊論文書目"), "#holland-reference-1959"],
    ["1969", t("六边形进入研究", "The hexagon enters the research", "研究開始採用六邊形"), t("用六边形距离表示职业类别的亲疏。", "Distance on the hexagon represents how closely categories are related.", "用六邊形上的距離呈現職業類別之間的關係。"), t("ACT 研究报告", "ACT research report", "ACT 研究報告"), "https://www.act.org/content/dam/act/unsecured/documents/ACT_RR29.pdf"],
    ["1973", t("理论写成专著", "The theory in book form", "理論整理成專書"), t("专著收录六边形，阐述人和环境。", "Holland’s book sets out the hexagon and the relationship between people and environments.", "專書收錄六邊形，說明個人與環境的關係。"), t("作者回顾", "Author’s retrospective", "作者回顧"), "https://garfield.library.upenn.edu/classics1980/A1980JR23200001.pdf"],
    ["1985", t("SDS 第三版", "Third edition of the SDS", "SDS 第三版"), t("修订说明与题项，扩充职业目录。", "Revised instructions and items, and an expanded occupational directory.", "更新指引與題目，也擴充了職業目錄。"), t("SDS 出版方", "SDS publisher", "SDS 出版方"), "https://self-directed-search.com/about-john-holland/"],
    ["1999", t("O*NET 兴趣量表", "O*NET Interest Profiler", "O*NET 興趣量表"), t("用工作活动题评估六类职业兴趣。", "Work activity questions assess all six vocational interests.", "用工作活動題目評估六型職業興趣。"), t("O*NET 开发报告", "O*NET development report", "O*NET 開發報告"), "https://www.onetcenter.org/reports/IP.html"],
    [t("本页", "This page", "本頁"), t("费马 60 题", "FermatMind’s 60-question test", "費馬 60 題"), t("按自己对工作活动的喜欢程度作答。", "Rate each activity according to how much you would enjoy it.", "依照自己對每項工作活動的喜愛程度選答。"), t("费马计分方法", "See FermatMind’s scoring method", "查看費馬計分方式"), "#holland-method"],
  ] as const;
}

function HollandHistoryScope({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  return <div className={styles.historyScope} data-holland-history-scope>
    <div>
      <article>
        <h3>{t("霍兰德测什么", "What the Holland test measures", "霍蘭德測驗測量什麼")}</h3>
        <p>{t("它测量你对六类工作活动的兴趣。六维轮廓能帮你找出自己更愿意尝试的活动，缩小专业和职业探索的范围。",
          "It measures how much you enjoy six kinds of work activities. The profile shows which tasks you would rather try and helps narrow your study and career options.",
          "測驗衡量你對六類工作活動的興趣。六型輪廓能幫你找出較想嘗試的活動，縮小選系與職涯探索的範圍。")}</p>
      </article>
      <article>
        <h3 id="holland-score-scale-heading">{t("霍兰德不测什么", "What the Holland test does not measure", "霍蘭德測驗不測量什麼")}</h3>
        <p>{t("它不测你现在擅长什么或智商，也不提供人群百分位或录取概率。不同题本的分数要结合各自的题目和量尺解读。",
          "It does not measure current skills or IQ, and it does not provide population percentiles or admission probabilities. Interpret scores in the context of each form and its scale.",
          "測驗不衡量你目前的能力或智力，也不提供常模百分等級或錄取機率。不同題本的分數要搭配各自的題目與量尺解讀。")}</p>
      </article>
    </div>
    <a className={styles.textLink} href="#holland-method">{t("查看费马 60 题计分方法", "See how the FermatMind 60-item test is scored", "查看費馬 60 題的計分方式")}<ArrowRight size={16} aria-hidden /></a>
  </div>;
}

function HollandHistory({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  return <div className={styles.zhHistory}>
    <p>{t(
      "霍兰德职业兴趣测试是一类按 RIASEC 框架整理工作活动偏好的问卷。六个字母依次代表现实型（R）、研究型（I）、艺术型（A）、社会型（S）、企业型（E）和常规型（C）。费马 60 题请你判断自己有多喜欢每项活动，六维分数由你的作答换算。",
      "A Holland Code test asks which kinds of work you enjoy. RIASEC stands for Realistic, Investigative, Artistic, Social, Enterprising and Conventional. FermatMind’s 60 questions ask you to rate individual activities and turn your answers into six scores.",
      "何倫碼測驗以 RIASEC 六型整理你對工作活動的偏好。六個字母依序代表實作型（R）、研究型（I）、藝術型（A）、社會型（S）、企業型（E）和事務型（C）。費馬 60 題會請你評估對每項活動的喜歡程度，再把作答換算成六型分數。",
    )}</p>
    <h3>{t("霍兰德为什么同时研究人和工作环境？", "Why did Holland study people and work environments together?", "為什麼霍蘭德同時研究個人與工作環境？")}</h3>
    <p>{t(
      "霍兰德的思路是用同一套类型描述人的偏好和环境中常见的活动。比如维修设备常涉及现实型活动，查找故障原因也可能涉及研究型活动。即使职位名称相同，排障、巡检和记录各占多少时间，也可能因团队和场所而异。",
      "Holland used the same categories to describe what a person enjoys and what a job commonly involves. Repairing equipment is typically a Realistic task. Investigating what caused a breakdown can also draw on Investigative interests. Two jobs with the same title can differ in how much troubleshooting, inspecting and recordkeeping they involve.",
      "霍蘭德用同一套類型描述個人偏好，以及工作現場常見的活動。修理設備通常是實作型任務，追查故障的原因也可能涉及研究型活動。即使職稱相同，排除故障、巡檢和填寫紀錄的時間，也會因團隊和工作場所而異。",
    )}</p>
    <p>{t("这个框架后来发展为两种实用工具。", "The framework led to two kinds of tools. The ", "這套架構後來發展出兩種工具。")}<a className={styles.zhInlineLink} href="#holland-fit">{t("RIASEC 六边形", "RIASEC hexagon", "RIASEC 六邊形")}</a>{t(
      "把兴趣类型的关系画出来，便于理解为什么相近的兴趣可以一起探索。SDS 和 O*NET 等量表则把框架写成可作答的问题，帮助人们从兴趣出发查找职业资料。",
      " shows which interests sit close together and might be explored jointly. Inventories such as the SDS and O*NET Interest Profiler turn the framework into questions and connect the results to occupational information.",
      "把六型的關係畫出來，讓你知道哪些興趣適合一起探索。SDS、O*NET 等量表則把架構寫成題目，讓讀者從作答結果開始查找職業資料。",
    )}</p>
    <figure className={styles.zhHistoryFigure}>
      <HollandScrollRegion labelId="holland-timeline-caption" locale={locale}>
        <ol className={styles.zhHistoryTimeline}>
          {getHollandHistory(locale).map(([year, title, summary, source, href]) => (
            <li key={year}>
              <div>
                <strong>{year}</strong>
                <h4>{title}</h4>
                <p>{summary}</p>
                <a href={href}>{source}</a>
              </div>
              <span aria-hidden="true" />
            </li>
          ))}
        </ol>
      </HollandScrollRegion>
      <figcaption id="holland-timeline-caption">{t("从职业选择理论、六边形分类，到能用来探索职业的兴趣量表", "From vocational choice theory to the hexagon and interest inventories used in career exploration", "從職業選擇理論、六邊形分類，到職涯探索用的興趣量表")}</figcaption>
    </figure>
    <HollandHistoryScope locale={locale} />
  </div>;
}

export function HollandLanding({ start, locale = "zh" }: {
  start: StartChoice | undefined; locale?: HollandLocale;
}) {
  const t = hollandText(locale);
  const c = hollandFlagshipCopy[locale];
  const profile = getLocalizedLanding(locale === "zh" ? "en" : locale, "holland");
  const root = `/${locale}`;
  const sample = `${root}/reports/samples/holland`;
  const guide = locale === "en" ? "/en/articles/what-is-riasec-holland-code-career-interest-test" : `${root}/articles/riasec-holland-career-interest-test-explained`;
  const name = t("霍兰德职业兴趣测试", profile.name, profile.name);
  const cta = t("免费开始 60 题测试", "Start the free test", "免費開始 60 題測驗");
  const action = (identify = false) => start?.href ? <TrackedEntryCtaLink className={styles.primary} href={start.href}
    data-testid={identify ? start.testId : undefined} prefetch={false} eventProperties={start.eventProperties ?? {}}>
    {cta}<ArrowRight size={18} aria-hidden /></TrackedEntryCtaLink>
    : <button type="button" className={styles.primary} disabled>{t("60 题测试暂不可用", "Test temporarily unavailable", "60 題測驗暫時無法作答")}</button>;
  const [zhName, zhVersion] = hollandLandingTitle.split("（");
  const duration = t("约 8 分钟", "About 8 minutes", "約 8 分鐘");
  const jobExamples = getJobExamples(locale);
  const table = [
    [name, t("我更喜欢做哪类工作活动？", "Which work activities do I enjoy?", "我比較喜歡哪類工作活動？"), t("60 题 · 约 8 分钟", "60 items · about 8 min", "60 題 · 約 8 分鐘"), t("先找两三个兴趣方向", "Find a shortlist to explore", "先找兩三個探索方向"), null],
    ["O*NET Interest Profiler", t("哪些美国职业可按兴趣继续探索？", "Which U.S. occupations could I explore by interest?", "哪些美國職業值得按興趣查下去？"), t("Mini-IP 30 题；纸笔短版 60 题", "30-item Mini-IP; 60-item paper short form", "Mini-IP 30 題；紙筆短版 60 題"), t("使用美国劳工部职业资料", "Use U.S. occupational resources", "取用美國勞工部職業資料"), "https://www.onetcenter.org/IP.html"],
    [t("费马职业测试", "FermatMind Career94", "費馬職涯測驗"), t("活动、做事方式和实际条件如何兼顾？", "What work style and conditions matter alongside interests?", "如何同時考量活動、工作方式與條件？"), t("94 题 · 12–15 分钟", "94 items · 12–15 min", "94 題 · 12–15 分鐘"), t("比较具体选项的取舍", "Weigh trade-offs between options", "比較選系、求職或轉職選項"), `${root}${CAREER_ASSESSMENT_LANDING_PATH}`],
    ["MBTI", t("我习惯怎样获取信息与做决定？", "How do I prefer to take in information and decide?", "我習慣怎麼接收資訊和做決定？"), t("93 或 144 题", "93 or 144 items", "93 或 144 題"), t("了解偏好和协作方式", "Understand preferences and collaboration", "了解性格偏好與協作方式"), `${root}/tests/mbti-personality-test-16-personality-types`],
  ] as const;
  const tableHeaders = [
    t("测评", "Assessment", "測驗"), t("解决的问题", "What it helps you answer", "回答什麼問題"),
    t("题量与用时", "Items and timing", "題數與用時"), t("适合", "Useful when you want to", "適合"),
  ];
  return <div className={`${iq.page} ${styles.page}`} data-holland-flagship data-landing-locale={locale}>
    {locale === "zh" && <link rel="preload" as="image" href="/brand/mark-20261013.png" />}
    <header className={`${iq.hero} ${styles.hero}`}>
      <div className={iq.wrap}>
        <nav aria-label={t("面包屑", "Breadcrumb", "目前位置")}><Link href={root}>{t("首页", "Home", "首頁")}</Link><span aria-hidden>/</span>
          <Link href={`${root}/tests`}>{t("全部测评", "Tests", "所有測驗")}</Link><span aria-hidden>/</span><span aria-current="page">{name}</span>
        </nav>
        <div className={iq.heroGrid}>
          <div className={styles.heroCopy}>
            {locale === "zh"
              ? <h1>{zhName}<wbr /><span>（{zhVersion}</span><span className={styles.heroSubtitle}>测出你的 RIASEC 三字代码与职业探索方向</span></h1>
              : <>
                <h1>{t("", "Free Holland Code Career Test", "免費霍蘭德職業興趣測驗")}</h1>
                <p className={styles.heroSubtitle}>{t("", "Find your RIASEC interests in 60 questions", "60 題看六類興趣與何倫碼")}</p>
              </>}
            <p className={iq.heroIntro}>{t("看清你愿意投入的工作活动。完成 60 题，免费查看六维兴趣分数、三字代码和基础解读。",
              "Find the work activities you want to spend more time doing. Finish 60 questions to see your six RIASEC scores, Holland Code and basic interpretation for free.",
              "看見自己想投入哪類工作活動。作答 60 題後，免費查看六型分數、三字何倫碼與基本解讀。")}</p>
            <div className={styles.actions}>{action(true)}<Link className={styles.heroLink} href={sample} prefetch={false}>
              {t("查看报告样张", "View sample report", "查看報告樣張")}<ArrowUpRight size={16} aria-hidden /></Link></div>
            <div className={iq.trust}><span><Check size={15} aria-hidden />{duration}</span><span><Check size={15} aria-hidden />{t("无需注册", "No account required", "免註冊")}</span></div>
          </div>
          <HollandHeroReport locale={locale} />
        </div>
      </div>
    </header>

    {start?.href && <HollandInlineStart locale={locale} href={start.href} name={name} />}
    <AssessmentEditorialSlots slots={hollandEditorialSlots(locale)} labels={{
      navigation: t("本页导览", "On this page", "本頁導覽"),
      sectionCount: count => t(`${count} 个章节`, `${count} sections`, `${count} 個章節`),
    }} content={{
      "holland-deliverables": <HollandResultOverview locale={locale} />,
      "holland-history": <HollandHistory locale={locale} />,
      "faq-riasec-code": <HollandCodeComparison guide={guide} locale={locale} />,
      "holland-role-stories": <HollandRoleStories locale={locale} />,
      "holland-method": <>
      <HollandScoringMethod locale={locale} />
      <h3 className={styles.zhScoringMatchHeading}>{t("六维分数如何用于职业探索？", "How can you use the six scores to explore careers?", "如何用六型分數探索職涯？")}</h3>
      <div className={styles.pool}>
        <div><strong>743</strong><h3>{t("美国 O*NET 职业兴趣向量", "U.S. O*NET occupation vectors", "美國 O*NET 職業興趣向量")}</h3>
          <p>{t("轮廓余弦相似度可用来比较两组六维向量的方向，例如将两组各自中心化后再比较高低起伏。743 向量用于说明参考资料规模。",
            "Cosine similarity compares the direction of two six-score vectors. Centering each vector first is one way to compare peaks and dips. The 743 count describes the reference data.",
            "餘弦相似度可比較兩組六型向量的方向。例如先將各組分數扣除自己的平均，再比較輪廓起伏。743 是參考資料的向量數。")}</p></div>
        <div><strong>1,046</strong><h3>{t("可查的公开职业档案", "Public career profiles", "可查閱的公開職業檔案")}</h3>
          <p>{t("职业库可单独浏览，用来核对日常任务和入行条件。报告的职业方向按活动顺位与兴趣分数筛选；六维总体标准差小于 10 时改给参考示例，不做个性化排序。",
            "Browse the public library for duties and entry requirements. The report’s career section selects roles using activity order and interest scores. If the population SD is below 10, it offers examples without personalized ranking.",
            "職業資料庫可直接查閱日常任務和入行條件。報告按活動順位與興趣分數挑選方向；六型分數的母體標準差小於 10 時，會提供參考範例，不依個人偏好排序。")}</p>
          <Link href={`${root}/career`} prefetch={false}>{t("查公开职业档案", "Browse career profiles", "查閱職業檔案")} <ArrowUpRight size={15} aria-hidden /></Link></div>
      </div>
      <p className={styles.note}>{t("以上数字说明职业参考资料的规模，不能作为计分准确性或人群常模的证据。",
        "These counts describe the career reference materials. They do not establish scoring accuracy or population norms.",
        "這兩個數字說明職業參考資料的規模，不能作為計分準確性或群體常模的證據。")} {c.limitText} <a href="https://www.onetcenter.org/reports/OIP.html">{t("O*NET 职业兴趣轮廓来源", "O*NET occupational interest profiles", "O*NET 職業興趣輪廓來源")}</a></p>
      </>,
      "holland-life-stages": <HollandLifeStages locale={locale} />,
      "holland-comparison": <HollandCareerChoices locale={locale}>
      <div className={styles.zhCareerToolWrap}><HollandScrollRegion labelId="holland-tool-table-caption" locale={locale} kind="table"><table className={`${iq.reference} ${styles.table}`}>
        <caption id="holland-tool-table-caption">{t("四种测评的用途、题量和适用场景", "Four assessments: purpose, length and uses", "四種測驗的用途、題數和適用情境")}</caption><thead><tr>{tableHeaders.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{table.map(([heading, question, items, use, link]) => <tr key={heading} data-current={!link || undefined}>
          <th scope="row">{link ? <Link href={link} prefetch={false}>{heading} <ArrowUpRight size={14} aria-hidden /></Link> : heading}</th>
          {[question, items, use].map(value => <td key={value}>{value}</td>)}
        </tr>)}</tbody></table></HollandScrollRegion></div>
      <Link className={styles.textLink} href={`${root}/career/tests`} prefetch={false}>{t("比较更多职业测评", "Compare more career assessments", "比較更多職涯測驗")}<ArrowRight size={16} aria-hidden /></Link>
      </HollandCareerChoices>,
      "holland-flow": <HollandTakingFlow locale={locale} action={action()} />,
      "holland-measurement-evidence": <HollandAccuracy locale={locale} />,
      "holland-careers": <>
      <p className={styles.zhCareerIntro}>{t(
        "研究型兴趣常体现在分析和查证，社会型兴趣常体现在指导和支持。",
        "Investigative interests often show up in analysis and fact-checking. Social interests often show up in teaching and helping.",
        "研究型興趣常出現在分析與查證，社會型興趣則常表現在指導與支持他人。",
      )}<br />{t("同一个岗位可能包含多类活动，可以先选一项感兴趣的日常任务试做。", "One job can involve several kinds of activity. Start by trying one everyday task that sounds appealing.", "同一份工作可能包含多類活動，可以先挑一項有興趣的日常任務來試做。")}</p>
      {locale !== "zh" && <p className={styles.zhCareerIntro}>{t("",
        "The career profiles below use U.S. O*NET data. If you’re exploring work elsewhere, use the tasks as a starting point and check local job postings for duties and entry requirements.",
        "以下職業檔案依美國 O*NET 資料整理。想了解台灣的實際工作內容，可以比對台灣就業通或 104 的本地職缺，再確認職責與入行條件。",
      )}</p>}
      <div className={styles.jobGrid}>{roles.map(([slug, zh, en, tw], i) => {
        const [code, dimension] = hollandDimensions[i];
        const [activity, trial, question] = jobExamples[i];
        return <article key={code} className={styles.job} data-letter={code}><header><b>{code}</b><h3>{locale === "zh" ? dimension : profile.cards[i][1]}</h3></header>
          <p>{activity}</p><Link href={`${root}/career/jobs/${slug}`} prefetch={false}>{t(zh,en,tw)}<ArrowUpRight size={15} aria-hidden /></Link>
          <dl><div><dt>{t("试做", "Try it", "試做")}</dt><dd>{trial}</dd></div>
          <div><dt>{t("看岗位时问", "Ask someone in the role", "可以問從業者")}</dt><dd>{question}</dd></div></dl>
        </article>;
      })}</div>
      <aside className={styles.zhCareerTakeaway} aria-labelledby="holland-careers-takeaway">
        <h3 id="holland-careers-takeaway">{t("评估岗位匹配的三项参考", "Three ways to assess job fit", "評估職務是否適合的三個依據")}</h3>
        <p>{t(
          "用兴趣分挑想尝试的任务，用试做观察自己是否愿意继续投入，再查实际职责和入行要求。",
          "Use your interests to choose a task. Try a small version to see whether you would keep doing it, then check the duties and entry requirements.",
          "用興趣分數挑一件想試的任務，試做後看看自己願不願意繼續，再查實際職責和入行條件。",
        )}</p>
      </aside>
      </>,
      "holland-fit": <HollandScience locale={locale} hexagon={<HollandFlagshipHexagon locale={locale} />} />,
      "holland-evidence": <HollandOutcomes locale={locale}>
      <div className={`${iq.equations} ${styles.slotResearch}`}>{[
        ["Hoff et al. · 2020","ρ = 0.19",t("兴趣契合与总体工作满意度", "Interest fit and overall job satisfaction", "興趣契合與整體工作滿意度"),
          t(
            "汇总 105 项研究，涵盖 39,602 人。兴趣契合与整体工作满意度呈小幅正相关，95% 置信区间为 0.16–0.21。",
            "Across 105 studies and 39,602 people, interest fit had a small positive association with overall job satisfaction (95% CI 0.16–0.21).",
            "統合分析涵蓋 105 項研究、39,602 人。興趣契合與整體工作滿意度呈小幅正相關，95% 信賴區間為 0.16～0.21。",
          ),
          "https://doi.org/10.1016/j.jvb.2020.103503"],
        ["Nye et al. · 2012",t("60 项研究", "60 studies", "60 項研究"),t("职业兴趣与表现、持续投入", "Vocational interests, performance and persistence", "職業興趣、表現與持續投入"),
          t(
            "工作与学习场景中，兴趣与表现和持续性均有关联。对表现而言，兴趣与环境的契合比单看兴趣分更有预测力。",
            "In work and education, interests were associated with both performance and persistence. Interest–environment fit was more predictive of performance than interest scores alone.",
            "在工作和學習情境中，興趣與表現、持續性均有關。就表現而言，興趣與環境的契合比分數本身更有預測力。",
          ),
          "https://pubmed.ncbi.nlm.nih.gov/26168474/"],
      ].map(([source, number, heading, body, link]) => <article key={source} className={styles.evidence}>
        <p className={styles.overline}>{source}</p><strong>{number}</strong><h3>{heading}</h3><p>{body}</p><a href={link}>{t("阅读原研究", "Read the study", "閱讀原始研究")} <ArrowUpRight size={15} aria-hidden /></a>
      </article>)}</div>
      <p className={styles.note}>{t("这些结果来自研究纳入的样本和工具。费马 60 题的分数用于梳理兴趣偏好。若要用本题本预测个人工作表现，需要专门的验证研究。",
        "These studies cover the instruments and samples they reviewed. They inform interest exploration. Reliability, validity and individual predictions for FermatMind’s 60-item form require separate study of this form.",
        "研究證據適用於納入分析的量表與樣本，可作為探索興趣的框架。費馬 60 題的信效度與個人工作預測需要以本題本另行驗證。")}</p>
      </HollandOutcomes>,
      "holland-faq": <>
      <div className={iq.faqGroup}>{hollandEditorialFaq(locale).map(({ question, answer }, i) => <details key={question} open={i < 3}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}</div>
      <div className={styles.zhFinish} id="holland-start">
        <h3>{t("想了解自己更喜欢哪些工作活动？", "Which work activities would you enjoy most?", "想知道自己更喜歡哪些工作活動嗎？")}</h3>
        <p>{t(
          "60 道活动题，约 8 分钟。完成后即可查看霍兰德测试报告，免费了解你的六维兴趣分数、三字代码和基础解读。",
          "Answer 60 questions in about eight minutes. Your free Holland test report shows your six interest scores, your three-letter code and a short guide to what they mean.",
          "約 8 分鐘完成 60 題。作答後可免費查看霍蘭德測驗報告的六型興趣分數、三字何倫碼和基本解讀。",
        )}</p>
        {action()}
        <ul>
          {[
            t("免注册开答", "No account needed to start", "免註冊即可作答"),
            t("免费查看六维分数和三字代码", "Free scores and Holland Code", "免費查看六型分數與何倫碼"),
            t("附基础结果解读", "Basic interpretation included", "附基本結果解讀"),
          ].sort((first, second) => first.length - second.length).map(benefit => <li key={benefit}><Check size={17} aria-hidden />{benefit}</li>)}
        </ul>
      </div>
      </>,
    }} />
    {start?.href && <HollandFlagshipSticky href={start.href} name={name} label={cta} eventProperties={start.eventProperties ?? {}} />}
  </div>;
}
