import { HollandScrollRegion } from "./HollandScrollRegion";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Info, Check, ClipboardCheck, FlaskConical, MessageCircleQuestion } from "lucide-react";
import styles from "./holland-flagship.module.css";
import { hollandText, type HollandLocale } from "@/lib/tests/hollandLanding";

function careerResources(locale: HollandLocale) {
  return {
    worksheet: `/${locale}/career/interest-worksheet#my-worksheet`,
    designCompare: `/${locale}/career/compare?c1=industrial-designers&c2=graphic-designers`,
    sample: `/${locale}/reports/samples/holland`,
  };
}

function Jump({ href, children }: { href: string; children: ReactNode }) {
  return <a className={styles.zhInlineLink} href={href}>{children}</a>;
}

function ReadMore({ href, children }: { href: string; children: ReactNode }) {
  return <Link className={styles.zhInlineLink} href={href} prefetch={false}>{children}</Link>;
}

function Callout({ title, actions, children }: {
  title: string;
  actions: readonly { href: string; label: string }[];
  children: ReactNode;
}) {
  return <aside className={styles.zhEditorialCallout}>
    <h4><Info size={19} aria-hidden />{title}</h4>
    {children}
    <ul className={styles.zhCalloutLinks}>
      {actions.map(({ href, label }) => <li key={href}>
        <Link href={href} prefetch={false}>{label}<ArrowUpRight size={15} aria-hidden /></Link>
      </li>)}
    </ul>
  </aside>;
}

function Cards({ items }: { items: readonly (readonly [string, ReactNode])[] }) {
  return <div className={styles.zhEditorialCards}>
    {items.map(([title, body]) => <article key={title}><h4>{title}</h4><p>{body}</p></article>)}
  </div>;
}

function Checks({ items }: { items: readonly ReactNode[] }) {
  return <ul className={styles.zhEditorialChecks}>{items.map((item, index) => <li key={index}><Check size={17} aria-hidden /><span>{item}</span></li>)}</ul>;
}

export function HollandLifeStages({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  const { worksheet, designCompare } = careerResources(locale);
  return <div className={styles.zhEditorialBody}>
    <p><strong>{t(
      "会。职业兴趣有延续性，也可能在升学、实习或进入新的工作后变化。",
      "Yes. Career interests can persist over time and still shift after a move to further study, an internship or a new job.",
      "會。職業興趣可能維持一段時間，也可能在升學、實習或換工作後改變。",
    )}</strong>{t(
      " 旧霍兰德报告可以保留作参照。读两次结果时，先看六维分数和当时想到的工作活动，再判断变化是否值得追查。",
      " Keep your old report for comparison. Look at all six scores and recall the activities you had in mind each time before deciding which shifts to investigate.",
      " 舊的霍蘭德報告可以留下來參考。比較兩份結果時，先對照六型分數，回想當時想到哪些活動，再決定有沒有變化值得追查。",
    )}</p>
    <p>{t(
      "一项汇总 49 项纵向研究、覆盖 20,639 人的元分析发现，青少年早期的兴趣分数在群体平均上多有下降，到了青少年后期多有回升。进入成年早期后，各类兴趣的变化方向和幅度也有差别。",
      "A meta-analysis of 49 longitudinal studies covering 20,639 people found that average interest scores often fell in early adolescence and rose again in late adolescence. In early adulthood, the direction and size of changes differed across interests. ",
      "一項統合分析整理 49 項縱貫研究，涵蓋 20,639 人。群體平均的興趣分數多在青少年早期下降、後期回升。到了成年初期，不同興趣的變化方向和幅度也有差異。",
    )}<a className={styles.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/29494193/">{t("查阅 Hoff 等人的元分析", "Read the meta-analysis by Hoff and colleagues", "查閱 Hoff 等人的統合分析")}</a></p>
    <Callout title={t("70 分在不同年龄代表什么？", "Does a score of 70 mean the same thing at every age?", "不同年齡拿到 70 分，代表同一件事嗎？")} actions={[{ href: "#holland-method", label: t("查看分数换算", "See how scores are converted", "查看分數換算方式") }]}>
      <p>{t(
        "费马 60 题的 70 分来自同一套题内换算，表示这次对该类活动的自评喜欢程度。要比较你在同龄人里的位置，需要适用的年龄常模。报告里可直接比较的是同一次作答的六维兴趣分。",
        "On FermatMind’s 60-question form, a 70 comes from the same scoring rule and describes how much you liked those activities on this attempt. Comparing yourself with others your age would require suitable age norms. In your report, you can compare the six interests from the same attempt.",
        "費馬 60 題的 70 分來自同一套題目的分數換算，反映你這次對該類活動的喜好。想知道在同齡人中排在哪裡，需要適用的年齡常模。一份報告可以直接比較的是同一次作答的六型分數。",
      )}</p>
    </Callout>

    <h3>{t("高中选专业，兴趣还没定下来怎么办？", "What if you’re choosing a major and your interests are still shifting?", "高中選系時，興趣還沒定下來怎麼辦？")}</h3>
    <p>{t(
      "喜欢一门学科，和喜欢用它做事，是两个问题。比如都对设计感兴趣，一门课可能要求访谈用户、整理观察并迭代原型，另一门课可能强调版式、文字和视觉表达。如果研究型（I）和艺术型（A）都靠前，可以从两个候选专业各挑一项必修作业试做。可以试着做一页访谈摘要和一页海报，记录自己收到反馈后更想继续改哪一份。正式填报时，还要核对招生选科和培养方案。",
      "Enjoying a subject and enjoying the work it leads to are different questions. One design course might involve interviewing users and iterating on prototypes; another might emphasize layout, typography and visual communication. If Investigative (I) and Artistic (A) both rank high, try a sample assignment from each program. Write a one-page interview summary and design a poster, then see which you want to revise after feedback. Before applying, check the required courses in each school’s course catalog. Ask a campus career advisor which internships or entry-level roles use the tasks you enjoyed. ",
      "喜歡某個科目，和喜歡用它做事，是兩個問題。以設計為例，有些課會要你訪談使用者、整理觀察並修改原型，有些課重視版面、文字和視覺表達。如果研究型（I）和藝術型（A）都排在前面，可以各挑一個科系的必修作業來試做，例如一頁訪談摘要和一張海報。收到回饋後，看看哪一份還想再改。先從 ColleGo! 比較兩個學群或學系的必修課與專題方向，再查當年度校系公告的申請條件及備審指引。",
    )}<ReadMore href={locale === "zh"
      ? "/zh/articles/college-major-choice-holland-mbti-career-test"
      : `/${locale}/career/guides/how-to-choose-college-major`}>
      {t("查看高考志愿与专业筛选流程", "Read the guide to choosing a major", "查看選系與比較課程的指南")}
    </ReadMore></p>

    <h3>{t("从实习到第一份工作，哪些偏好会变得更清楚？", "What becomes clearer between an internship and your first job?", "從實習到第一份工作，哪些偏好會變得更清楚？")}</h3>
    <p>{t(
      "一项追踪 3,023 名德国青年 10 年、共测量六次的研究发现，兴趣轮廓总体较稳定，而群体平均分较大的变化主要出现在从高中进入大学、职业培训或劳动市场的过渡中。实习或工作后，手里的真实例子更多了。原来喜欢「做设计」的人，可能发现自己更愿意访谈、试原型，或更愿意处理版式和交付。看职缺时标出反复出现的任务，再请从业者确认它们一周各占多少时间。",
      "A study assessed 3,023 young people in Germany six times over ten years. Their interest profiles were generally stable, while the largest group-average shifts tended to occur on moving from secondary school into higher education, training or work. Actual work gives you more to go on. Someone who likes design might discover a preference for interviewing users and testing prototypes or for shaping layouts and preparing deliverables. Mark repeatedly listed duties in job ads and ask someone in the field how much time each takes. ",
      "一項研究追蹤 3,023 名德國青年 10 年，共測量六次。興趣輪廓大致穩定，群體平均分數的較大變動多發生在從高中進入大學、職業訓練或職場時。實習或開始工作後，手上有了更多實際例子。原本喜歡設計的人，可能發現自己更喜歡訪談和測試原型，或比較想處理版面與交件。讀職缺時先標出反覆出現的任務，再問從業者一週各要花多少時間。",
    )}<a className={styles.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/32730064/">{t("查阅 Stoll 等人的十年追踪", "Read the ten-year study by Stoll and colleagues", "查閱 Stoll 等人的十年追蹤研究")}</a> · <ReadMore href={designCompare}>{t("对照工业设计师与平面设计师的日常任务", "Compare everyday tasks in industrial and graphic design", "比較工業設計師與平面設計師的日常工作")}</ReadMore></p>

    <h3>{t("整体兴趣仍相似，为什么三字代码换了顺序？", "Why did my code change if my interests look much the same?", "整體興趣差不多，為什麼何倫碼換了順序？")}</h3>
    <p>{t(
      "兴趣研究会分别看一群人的平均分怎样变，以及同一个人前后的兴趣轮廓有多相似。比如几类兴趣仍然排在前面，其中两项的顺序却可能互换。三字代码只保留前三项的先后，因此比较旧报告时，六维图比只看字母多提供一层信息。",
      "Researchers look separately at how group averages change and how closely one person’s profiles resemble each other over time. The same interests can stay at the top even when two switch places. The code records their order, so compare all six scores when you revisit an old report. ",
      "興趣研究會分別看群體平均怎麼變，以及同一人的前後輪廓有多相似。排在前面的可能還是同幾個興趣，只是其中兩項對調。何倫碼只記下前三型的順序，所以比較舊報告時，最好一起看六型圖。",
    )}<a className={styles.zhInlineLink} href="https://pubmed.ncbi.nlm.nih.gov/16187855/">{t("查阅 Low 等人的稳定性综述", "Read the review by Low and colleagues", "查閱 Low 等人的穩定性回顧")}</a></p>
    <Cards items={[
      [t("看每一维变了多少", "Compare changes in all six scores", "比對各型變了多少"), t(
        "先看原先喜欢的活动现在是否还愿反复做。六维里的其他变化也值得记录，即使它们没进入三字代码。",
        "Ask whether you still want to do the activities you used to enjoy. Write down changes outside your top three as well.",
        "先想想以前喜歡的活動，現在還願不願意常做。其他型的變化也值得記下，即使沒有進入何倫碼。",
      )],
      [t("看前三项怎样换位", "Check which top interests swapped places", "看看前三型有沒有換位"), t(
        "如果两项本来就接近，互换顺序会改写代码。可以把这两类活动都留下，再用真实任务区分自己的偏好。",
        "Two close scores can trade places and change the code. Keep both on your list and try a real task from each.",
        "兩個原本就接近的分數一換位，何倫碼就會改。可以先保留兩型，各找一項實際任務來試。",
      )],
    ]} />
    <figure className={styles.zhLifeProfile}>
      <strong>{t("同一个人的两次报告，代码从 AIR 变成 IAR", "One person’s code changes from AIR to IAR", "同一人的兩份報告：何倫碼從 AIR 變成 IAR")}</strong>
      <div className={styles.zhLifeProfileGrid}>
        {[
          { label: t("第一次", "First attempt", "第一次作答"), code: "AIR", scores: [[t("A 艺术型", "A Artistic", "A 藝術型"), 75], [t("I 研究型", "I Investigative", "I 研究型"), 72.5], [t("R 现实型", "R Realistic", "R 實作型"), 70]] },
          { label: t("第二次", "Second attempt", "第二次作答"), code: "IAR", scores: [[t("A 艺术型", "A Artistic", "A 藝術型"), 75], [t("I 研究型", "I Investigative", "I 研究型"), 77.5], [t("R 现实型", "R Realistic", "R 實作型"), 70]] },
        ].map(({ label, code, scores }) => (
          <div className={styles.zhLifeSnapshot} key={label}>
            <div><strong>{label}</strong><span>{code}</span></div>
            <dl>{scores.map(([dimension, score]) => (
              <div key={dimension}>
                <dt>{dimension}</dt>
                <dd><span aria-hidden="true"><i style={{ width: `${score}%` }} /></span><b>{score}</b></dd>
              </div>
            ))}</dl>
          </div>
        ))}
      </div>
      <figcaption>{t(
        "模拟作答，横条统一按 0–100 分绘制。仅展示前三项，另外三维不变且排在它们之后。两次的主方向仍是艺术、研究和现实型活动。",
        "Simulated responses on the same 0–100 scale. Only the top three are shown; the other scores stay the same and below them. The leading interests are still Artistic, Investigative and Realistic. ",
        "模擬作答，兩組橫條均按 0～100 分繪製。只顯示前三型，其餘三型分數不變且排在後面。兩次的主要方向仍是藝術型、研究型和實作型。",
      )}<Jump href="#faq-riasec-code">{t("查看同分与近分怎么读", "Read ties and small gaps", "了解同分和近分怎麼解讀")}</Jump></figcaption>
    </figure>

    <h3>{t("工作几年想转行，旧报告还能用吗？什么时候重测？", "Can an old report help with a career change? When should you retake the test?", "想轉職時，舊報告還有用嗎？什麼時候值得重測？")}</h3>
    <p>{t(
      "可以先用旧报告找一条仍然符合实际的线索。比如你喜欢追查数据异常，却因为工作里大部分时间都在录入和对表而想转行。先核对目标岗位能花多少时间做分析，再用一份公开数据做个简短案例。看自己是否愿意继续查原因，以及现有技能能否完成任务。",
      "Start by checking whether an interest from your old report still fits. If you enjoy tracing data anomalies but spend most of your week entering and reconciling data, ask how much time a prospective role sets aside for analysis. Work through a short case with public data and check whether you want to pursue the cause and have the skills to do so.",
      "先從舊報告找一條現在也符合的線索。例如你喜歡追查資料異常，手上的工作卻大多是輸入和核對資料。先問目標職務實際有多少分析時間，再用公開資料做一個短案例，看看自己想不想查下去，以及現有技能能不能完成這項任務。",
    )}</p>
    <Checks items={[
      t("报告和现在的经历还吻合时，先拿它去比较目标岗位的日常任务。", "If the report still matches your experience, use it to compare day-to-day tasks in the roles you are considering.", "如果報告仍和現在的經驗相符，可以直接用它比較目標職缺的日常任務。"),
      t(
        "接触了新的课程或工作后，多次发现自己愿意做另一类任务，可以用同一版本再做一次。记录两次各想到了哪些活动，再回看六维分数。",
        "If new classes or work repeatedly draw you toward a different kind of activity, try the same form again. Note the activities you had in mind on each attempt, then compare the six scores.",
        "接觸新課程或工作後，如果反覆發現自己偏好另一類任務，可以用同一版本再做一次。先記下兩次各想到哪些活動，再回頭比對六型分數。",
      ),
      <ReadMore key="worksheet" href={worksheet}>{t("用职业探索工作表记录两次结果、试做反馈和仍要补的训练", "Use the worksheet to record both results, trial feedback and training you may need", "用職涯探索工作表記下兩次結果、試做回饋和需要補強的訓練")}</ReadMore>,
    ]} />
  </div>;
}

export function HollandCareerChoices({ children, locale }: { children: ReactNode; locale: HollandLocale }) {
  const t = hollandText(locale);
  const { worksheet, designCompare } = careerResources(locale);
  const analystRoles = [t("调查异常", "Investigate anomalies", "調查異常"), t("维护报表", "Maintain reports", "維護報表")];
  const designRoles = [t("工业设计师", "Industrial designer", "工業設計師"), t("平面设计师", "Graphic designer", "平面設計師")];
  return <div className={styles.zhEditorialBody}>
    <p><strong>{t("报告推荐的职业，可以先列入备选。", "Treat suggested careers as a shortlist.", "可以先把報告推薦的職業列入備選。")}</strong>{t(
      " 霍兰德先看我们喜欢哪些工作活动，再用这些偏好帮我们寻找可能相关的岗位。拿到清单后，最值得核对的是，喜欢的活动在具体岗位上做得多不多，以及我们能不能做、能不能入行。",
      " The Holland test starts with activities you enjoy and helps you find roles that may involve them. Check how much of the job those tasks actually take up, whether you can do them, and what it takes to enter the field.",
      " 霍蘭德測驗先整理你喜歡的工作活動，再用這些偏好找可能相關的職務。拿到清單後，可以查這些活動在職務中出現得多不多、自己能不能做，以及入行有哪些條件。",
    )}</p>

    <h3>{t("什么时候值得试做，什么时候要先查资料？", "When should you try a task, and when should you investigate first?", "什麼時候適合試做，什麼時候要先查資料？")}</h3>
    <figure className={styles.zhCareerDecision}>
      <figcaption id="holland-decision-caption">{t("看我们手上还缺哪项证据，再选下一步。", "Choose the next step based on what you still need to find out.", "先找出手上還缺哪項資訊，再決定下一步。")}</figcaption>
      <HollandScrollRegion labelId="holland-decision-caption" locale={locale}>
        <ul className={styles.zhCareerDecisionList}>
          <li>
            <span className={styles.zhCareerDecisionIcon}><FlaskConical size={21} aria-hidden="true" /></span>
            <span className={styles.zhCareerDecisionCondition}>{t("已经确认日常任务", "You know the daily tasks", "已確認日常任務")}</span>
            <h4>{t("值得试做", "Try the work", "動手試做")}</h4>
            <p>{t(
              "挑一项喜欢且经常要做的任务，做个小样。收到反馈后，看看我们还愿不愿意继续改。",
              "Choose a frequent task that sounds appealing, make a small sample and see whether feedback makes you want to keep refining it.",
              "挑一件有興趣、在職務中又常做的任務，做個小樣。收到回饋後，看看自己願不願意繼續修改。",
            )}</p>
          </li>
          <li>
            <span className={styles.zhCareerDecisionIcon}><MessageCircleQuestion size={21} aria-hidden="true" /></span>
            <span className={styles.zhCareerDecisionCondition}>{t("只知道职位名称", "You only know the job title", "只知道職稱")}</span>
            <h4>{t("先问清职责", "Ask about the duties", "先問清楚職務內容")}</h4>
            <p>{t(
              "问一问团队上周的时间怎么分，查原因、做报表和沟通结果各占多少。",
              "Ask how the team spent its time last week. How much went to investigating issues, updating reports and communicating results?",
              "問問團隊上週怎麼分配時間：查原因、製作報表和溝通結果各占多少？",
            )}</p>
          </li>
          <li>
            <span className={styles.zhCareerDecisionIcon}><ClipboardCheck size={21} aria-hidden="true" /></span>
            <span className={styles.zhCareerDecisionCondition}>{t("喜欢任务，条件待查", "You like the tasks but need to check requirements", "喜歡任務，還沒查入行條件")}</span>
            <h4>{t("先核对入行条件", "Check how to enter the field", "先查入行條件")}</h4>
            <p>{t(
              "查招聘说明里的技能、作品或证照，分清申请前必备条件和入职后可补的训练。",
              "Check the job posting for required skills, portfolios or credentials. Find out what you need before applying and what you can learn on the job.",
              "查職缺列出的技能、作品集或證照，分清哪些是投遞前必備，哪些可以入職後再學。",
            )}</p>
          </li>
        </ul>
      </HollandScrollRegion>
    </figure>

    <h3>{t("同样叫「数据分析专员」，每天做的事可能不同", "Two data analyst jobs can involve very different work", "同樣叫「資料分析專員」，每天做的事可能不同")}</h3>
    <p>{t(
      "假设我们的研究型（I）兴趣靠前，喜欢发现异常后一路追查原因。看两则同名职缺，我们会提出不同的问题。",
      "Suppose Investigative (I) ranks high for you and you enjoy tracing a surprising number back to its cause. These two postings call for different follow-up questions.",
      "假設你的研究型（I）分數靠前，喜歡看到異常後一路追查原因。面對兩則同名職缺，你可能會想問不同的問題。",
    )}</p>
    <figure className={styles.zhCareerRoleExample}>
      <HollandScrollRegion labelId="holland-analyst-table-caption" locale={locale} kind="table">
        <table className={styles.zhCareerRoleTable}>
          <caption id="holland-analyst-table-caption">{t("同一职位名称下的两组日常任务", "One job title, two sets of everyday duties", "同一個職稱，兩組日常任務")}</caption>
          <thead>
            <tr><th scope="col">{t("看什么", "What to compare", "比較項目")}</th><th scope="col"><span>{t("岗位甲", "Role A", "職缺甲")}</span>{analystRoles[0]}</th><th scope="col"><span>{t("岗位乙", "Role B", "職缺乙")}</span>{analystRoles[1]}</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">{t("常做什么", "Day-to-day work", "平常做什麼")}</th><td>{t("拆分渠道、核查口径，追查退款率变化的原因。", "Break down results by channel and verify definitions to explain a change in refund rates.", "依通路拆分資料、確認計算方式，再追查退款率變動的原因。")}</td><td>{t("按固定口径更新仪表盘、核对缺项，再发给各部门。", "Update dashboards using standard definitions, check for missing entries and send the reports to each department.", "依固定規則更新儀表板、核對缺漏，再把報表發給各部門。")}</td></tr>
            <tr><th scope="row">{t("交付什么", "Deliverable", "交付成果")}</th><td>{t("异常分析，列出可能原因和支持证据。", "A brief describing what changed, plausible causes and supporting evidence.", "一份異常分析，列出可能原因和支持證據。")}</td><td>{t("可按时交付、口径一致的周报。", "A consistent weekly report delivered on time.", "按時交付、計算方式一致的週報。")}</td></tr>
            <tr><th scope="row">{t("怎么验证", "How to check", "怎麼核對")}</th><td><strong>{t("先试做", "Try it.", "先試做。")}</strong>{t(" 用一份样例数据写出异常和可能原因。", " Use sample data to describe an anomaly and a plausible cause.", " 用一份範例資料寫出異常情況和可能原因。")}</td><td><strong>{t("先追问", "Ask the team.", "先追問。")}</strong>{t(" 团队有没有独立调查异常的时间和权限？", " Do analysts have the time and authority to investigate anomalies independently?", " 分析人員有時間和權限獨立調查異常嗎？")}</td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
      <figcaption>{t("两则均为模拟职缺。", "Both postings are fictional. ", "兩則都是模擬職缺。")}<ReadMore href={`/${locale}/career/jobs/data-scientists`}>{t("查看数据科学家的实际任务", "See the tasks listed for data scientists", "查看資料科學家的實際任務")}</ReadMore></figcaption>
    </figure>
    <h3 id="holland-workbench">{t("同一份借还台简报，两个设计岗位", "One campus equipment checkout desk, two design roles", "一座校園器材借還櫃檯，兩種設計職務")}</h3>
    <p>{t(
      "社团想做一个让同学自行借还物品的服务台。用同一份模拟简报，可以对比两个岗位怎样解决不同的问题。",
      "A student club is planning a campus equipment checkout desk. In this fictional brief, an industrial designer prototypes the tray, while a graphic designer makes a sign people can follow without help.",
      "社團想設一座校園器材借還櫃檯。這份模擬需求交給兩種設計職務：工業設計師處理器材收納與拿取，平面設計師處理借還動線和指示。",
    )}</p>
    <figure className={styles.zhCareerRoleExample} data-holland-design-case>
      <HollandScrollRegion labelId="holland-design-table-caption" locale={locale} kind="table">
        <table className={styles.zhCareerRoleTable}>
          <caption id="holland-design-table-caption">{t("工业设计师与平面设计师的任务和交付对照", "Compare tasks and deliverables in industrial and graphic design", "工業設計師與平面設計師的任務和交付對照")}</caption>
          <thead><tr><th scope="col">{t("看什么", "What to compare", "比較項目")}</th><th scope="col">{designRoles[0]}</th><th scope="col">{designRoles[1]}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{t("解决什么", "Problem to solve", "要解決什麼")}</th><td>{t("物品怎样放置，借用者怎样顺手拿取和归还。", "Where should items sit so borrowers can pick them up and return them easily?", "物品放哪裡，才能讓借用者順手拿取並歸還？")}</td><td>{t("借用者怎样快速看懂步骤、找到对应位置。", "How can borrowers spot the instructions and find the right place to put an item?", "怎麼讓借用者快速看懂步驟，找到物品該放的位置？")}</td></tr>
            <tr><th scope="row">{t("交付什么", "Deliverable", "交付成果")}</th><td>{t("托盘与分区的结构草图，标注摆位和尺寸。", "A sketch of the tray and compartments with dimensions and placement marked.", "托盤與分區的結構草圖，標示擺放位置和尺寸。")}</td><td>{t("带图示、短句和阅读顺序的借还说明牌。", "A sign with icons and short instructions arranged in reading order.", "一張有圖示、短句和閱讀順序的借還說明牌。")}</td></tr>
            <tr><th scope="row">{t("怎样试做", "How to try it", "怎麼試做")}</th><td>{t("用纸模模拟借还，记下一处拿取不顺的地方。", "Use a paper mock-up to simulate a return. Note one point where the item was awkward to handle.", "用紙模型模擬借還，記下一個拿取不順的地方。")}</td><td>{t("请同学看完说明牌说出第一步，根据误读调整版式。", "Ask a classmate to read the sign and tell you the first step. Revise the layout if they misread it.", "請同學看完說明牌後說出第一步，再依誤讀的地方調整版面。")}</td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
      <figcaption>{t("这份简报是教学示例。", "This is a classroom brief. ", "這份需求為教學範例。")}<ReadMore href={designCompare}>{t("打开已预选工业设计师和平面设计师的职业对比", "Open the comparison with both design roles selected", "開啟已預選工業設計師與平面設計師的職業比較")}</ReadMore></figcaption>
    </figure>
    <p>{t(
      "清单里没出现的职业，也可以用同一方法判断。把自己喜欢的活动与岗位的三项常见任务放在一起，圈出值得核实的重合点。",
      "You can use the same approach with a career outside the shortlist. Put the activities you enjoy next to three common duties and mark the overlaps you want to check. ",
      "清單外的職業也能用相同方法。把自己喜歡的活動和職缺的三項常見任務列在一起，圈出值得進一步查證的交集。",
    )}<Jump href="#holland-careers">{t("按六类兴趣找真实岗位和试做任务", "Find job tasks and small trials by interest", "按六型興趣找實際職務和試做任務")}</Jump></p>

    <h3>{t("拿着霍兰德报告，下一步能做什么？", "What can you do with your Holland report next?", "拿到霍蘭德報告後，下一步能做什麼？")}</h3>
    <p>{t(
      "可以带着报告、两则职缺和一份试做记录找老师、顾问或从业者讨论。先回答一个具体问题，比如「我愿意继续查这个异常，但独立完成还缺哪项技能？」正式申请时，再按学校、雇主或行业机构的要求准备相应材料。",
      "Bring the report, two postings and a record of one trial task to a teacher, counselor or practitioner. Start with something specific: “I’d like to keep investigating this anomaly. What skill would I need to finish the job on my own?” When applying, check what the school, employer or relevant professional body requires. ",
      "帶著報告、兩則職缺和一次試做紀錄，找老師、生涯輔導人員或從業者討論。先問一個具體的問題，例如「我想繼續追查這筆異常，還要補什麼技能才能自己做完？」正式申請時，再按學校、雇主或專業機構的要求準備資料。",
    )}<ReadMore href={worksheet}>{t("用职业探索工作表记录任务、反馈和入行条件", "Use the worksheet to track tasks, feedback and entry requirements", "用職涯探索工作表記錄任務、回饋和入行條件")}</ReadMore></p>

    <h3 id="holland-tool-choice" className={styles.zhCareerToolHeading}>{t("霍兰德、职业测试与 MBTI 怎么选？", "How do you choose between Holland, a career assessment and MBTI?", "霍蘭德、職涯測驗和 MBTI 怎麼選？")}</h3>
    <p>{t("如果我们还需要一份测评，先确定要补哪类信息，再比较各工具的用途。", "If you want another assessment, decide what you still need to learn and compare the tools by purpose.", "如果想再做一份測驗，先想要補哪一類資訊，再比較工具各自的用途。")}</p>
    {children}
    {locale !== "zh" && <p>{t("",
      "The O*NET Interest Profiler uses U.S. occupational information. Use My Next Move to explore U.S. job profiles, then check actual postings for the location where you plan to work.",
      "O*NET 使用美國職業資料。教育部 UCAN 提供職業興趣探索與獨立的職能診斷，可依校方輔導流程使用。想瞭解台灣職務條件，可用台灣就業通與 104 核對實際職缺；104 的生涯興趣測驗也可作為查找學群與職涯方向的參考。",
    )}</p>}
  </div>;
}

export function HollandTakingFlow({ action, locale }: { action: ReactNode; locale: HollandLocale }) {
  const t = hollandText(locale);
  const { sample } = careerResources(locale);
  return <div className={`${styles.zhEditorialBody} ${styles.zhEditorialDark}`}>
    <p className={styles.zhFlowIntro}>{t(
      "费马霍兰德 60 题把我们对具体工作活动的喜欢程度，汇总成现实型、研究型、艺术型、社会型、企业型和常规型六项兴趣分。全程通常约 8 分钟。交卷后，在作答的浏览器可免费查看六维分数、三字代码和基础解读。",
      "FermatMind’s 60-question Holland test turns your ratings of specific activities into six scores: Realistic, Investigative, Artistic, Social, Enterprising and Conventional. It takes about eight minutes. After submitting, you can see the six scores, your three-letter code and a basic interpretation for free in the same browser.",
      "費馬霍蘭德 60 題將你對工作活動的喜好整理成六型分數：實作型、研究型、藝術型、社會型、企業型和事務型。通常約 8 分鐘可完成。交卷後，在原本作答的瀏覽器可以免費查看六型分數、三字何倫碼和基本解讀。",
    )}</p>

    <ol className={styles.zhFlowSteps} aria-label={t("从作答到霍兰德报告的三个步骤", "Three steps from the first answer to your Holland report", "從作答到霍蘭德報告的三個步驟")}>
      <li>
        <span className={styles.zhFlowStepNumber} aria-hidden="true">1</span>
        <h3>{t("评价每项活动的喜欢程度", "Rate how much you’d enjoy each activity", "評估自己有多喜歡這項活動")}</h3>
        <p>{t(
          "60 道活动题，六个维度各 10 道。每题都用同样的五档，从「非常不喜欢」到「非常喜欢」。遇到不熟悉的活动，可以想象自己实际做一遍，再按真实感受作答。",
          "There are 60 activity questions, ten per interest. Each uses five choices from strongly dislike to strongly like. If an activity is unfamiliar, picture yourself doing it and answer based on how it feels.",
          "全卷 60 道活動題，每型各有 10 道。每題都從「非常不喜歡」到「非常喜歡」選一級。如果沒接觸過，可以先想像自己真的在做，再按感受選答。",
        )}</p>
        <div className={styles.zhFlowExample}><span>{t("模拟作答", "Example response", "模擬作答")}</span><p>{t(
          "想到「修理松动的桌脚」时，问我们愿不愿意动手做。技能熟练程度是另外一项信息。",
          "For an item about fixing a wobbly table leg, ask yourself whether you would enjoy the work. How skilled you are at it is a separate question.",
          "遇到「修理鬆動的桌腳」這題，可以問自己願不願意動手。會不會修、熟不熟練，是另一件事。",
        )}</p></div>
      </li>
      <li>
        <span className={styles.zhFlowStepNumber} aria-hidden="true">2</span>
        <h3>{t("同类答案相加，换成同一量尺", "Combine answers on a common scale", "把同一型的答案換算到相同量尺")}</h3>
        <p>{t("交卷后，各维度的作答会换算成兴趣分，方便在同一份报告中比较。", "After you submit, the answers for each group become an interest score you can compare within the report. ", "交卷後，每一型的作答會換算成興趣分數，方便在同一份報告上比較。")}<Jump href="#holland-method">{t("查看完整计分规则", "See the full scoring method", "查看完整計分方式")}</Jump></p>
      </li>
      <li>
        <span className={styles.zhFlowStepNumber} aria-hidden="true">3</span>
        <h3>{t("先看六维轮廓，再读三字代码", "Read the six scores before the code", "先看六型輪廓，再讀三字何倫碼")}</h3>
        <p>{t(
          "三字代码由分数排在前三位的维度组成。同分或近分可以一起看。把分数较高的活动列成备选，再到课程或岗位里找能试做的任务。",
          "The code uses the three highest scores. Read tied or close scores together. Shortlist the activities that appeal most and look for a task you can try in a course or job.",
          "何倫碼由分數最高的三型組成。同分或接近的項目可以一起看。先把較有興趣的活動列入備選，再到課程或職缺找可以試做的任務。",
        )}</p>
        <div className={styles.zhFlowExample}><span>{t("报告示例", "Report example", "報告範例")}</span><p>{t("IAR 样张中，研究型和艺术型都是 75 分，可以并列探索。", "In the IAR sample, Investigative and Artistic both score 75. You can explore them together. ", "IAR 範例的研究型和藝術型都是 75 分，可以一起探索。")}<ReadMore href={sample}>{t("打开 IAR 样张", "Open the IAR sample report", "開啟 IAR 報告範例")}</ReadMore></p></div>
      </li>
    </ol>

    <div className={styles.zhFlowStart}>{action}</div>
  </div>;
}

function HollandScoreStepFigure({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  return <figure className={styles.zhAccuracyFigure}>
      <strong>{t("一题提高一档，现实型分数怎样变？", "How does one higher answer affect the Realistic score?", "一題提高一級，實作型分數會怎麼變？")}</strong>
      <div className={styles.zhAccuracyPlot} aria-hidden="true">
        <div className={styles.zhAccuracyChange}><span>{t("一题提高一档　+2.5 分", "One answer up a level · +2.5 points", "一題提高一級　+2.5 分")}</span></div>
        <div className={styles.zhAccuracyScale}>
          {[65, 67.5, 70, 72.5, 75].map(score => <div key={score} data-point={score === 70 ? "from" : score === 72.5 ? "to" : undefined}>
            <i /><span>{score}</span>
          </div>)}
        </div>
      </div>
      <figcaption>{t("示例中，报告分从 70 变为 72.5。2.5 分是单题提高一档的换算步长，不能用来估计测量误差。",
        "In this example, the report score goes from 70 to 72.5. The 2.5-point step comes from raising one answer by one level. It cannot be used to estimate measurement error.",
        "示例中的報告分數從 70 變為 72.5。2.5 分是單題提高一級的換算步長，不能用來估計測量誤差。")}</figcaption>
    </figure>;
}

export function HollandAccuracy({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  return <div className={`${styles.zhEditorialBody} ${styles.zhAccuracy}`}>
    <p><strong>{t(
      "在线霍兰德测试可以帮我们梳理这次作答里的职业兴趣。要判断分数有多稳定、能支持什么决定，要看这套题本在相应人群和用途上的证据。",
      "An online Holland test can organize the interests you reported on this attempt. To judge how stable the scores are or what decisions they can support, look for evidence from this form, in the relevant group and for the intended use.",
      "線上霍蘭德測驗能整理你這次作答呈現的職業興趣。分數有多穩定、適合拿來做哪些判斷，需要看這份題本針對適用對象和用途的研究證據。",
    )}</strong></p>

    <h3>{t("霍兰德测试的信度和效度，分别看什么？", "What do reliability and validity tell us about Holland scores?", "霍蘭德測驗的信度和效度各代表什麼？")}</h3>
    <p>{t(
      "信度关心测量的一致性，效度关心我们能依据分数作出哪些解释。即使结果在相近条件下相当稳定，要用它解释职业兴趣或预测工作表现，仍需分别提供证据。",
      "Reliability concerns how consistently the test measures. Validity concerns what the scores can legitimately be used to infer. A score that stays stable under similar conditions still needs evidence for each intended use, whether describing interests or predicting job performance.",
      "信度關心測量是否一致，效度關心分數可以支持哪些解讀。即使分數在相近條件下相當穩定，用它描述職業興趣或預測工作表現，仍各自需要證據。",
    )}</p>
    <Checks items={[
      <><strong>{t("内部一致性。", "Internal consistency.", "內部一致性。")}</strong>{t(
        " 同一维度的题目，能否共同反映同类活动偏好？例如现实型的制作、修理和操作设备题，作答之间是否呈现预期关系。",
        " Do items in the same group reflect a common preference? For Realistic interests, check whether responses about building, repairs and operating equipment are related in the expected way.",
        " 同一型的題目能否共同反映相近的偏好？例如實作型的製作、修理和操作設備題，作答之間是否呈現預期關聯。",
      )}</>,
      <><strong>{t("重测信度。", "Test–retest reliability.", "重測信度。")}</strong>{t(
        " 对同一批人，用同一题本在相近条件下复测，分数或六维轮廓能保持多相似？解读时要知道两次间隔多久，以及当时的学习或工作环境。",
        " How similar are the scores or profiles when the same group takes the form again under similar conditions? Check the retest interval and any changes in the participants’ school or work settings.",
        " 讓同一批人在相近條件下再做同一份題本，分數或輪廓有多相似？解讀時要了解兩次作答的間隔，以及當時的學習或工作環境。",
      )}</>,
      <><strong>{t("效度。", "Validity.", "效度。")}</strong>{t(
        " 有哪些证据支持把分数读作 RIASEC 活动偏好？如果用途改成预测某项工作表现，就要验证分数与该项表现的关系。",
        " What supports reading these scores as RIASEC preferences? Predicting performance in a particular job calls for evidence linking the scores to that outcome.",
        " 有哪些證據支持把分數解讀為 RIASEC 活動偏好？如果要拿來預測某項工作表現，就需要驗證分數與該項表現的關係。",
      )}</>,
    ]} />
    <p>{t(
      "O*NET Interest Profiler 的手册分别公开了题本、计分、信度和效度证据。这些研究对应 O*NET 自己的版本。费马 60 题的测量精度仍需本题本的数据来说明。",
      "The O*NET Interest Profiler manual documents its forms, scoring, reliability and validity. Its results apply to the versions studied. Estimating precision for FermatMind’s 60-question test requires evidence from this form. ",
      "O*NET Interest Profiler 的手冊公開題本、計分和信效度資料，研究結果對應 O*NET 自己的版本。費馬 60 題的測量精確度，需要用本題本的資料來估計。",
    )}<a className={styles.zhInlineLink} href="https://www.onetcenter.org/reports/IP_Manual.html">{t("查看 O*NET 技术手册", "See the O*NET technical manual", "查看 O*NET 技術手冊")}</a> · <a className={styles.zhInlineLink} href="https://www.testingstandards.net/open-access-files.html">{t("查阅教育与心理测量标准", "Read the Standards for Educational and Psychological Testing", "查閱《教育與心理測驗標準》")}</a></p>

    <h3>{t("报告上的分差能说明什么？", "What does a gap between scores tell you?", "報告上的分數差距代表什麼？")}</h3>
    <p>{t(
      "下图演示计分规则下分数怎样变化。要判断差异是否超出测量误差，或给分数画出可信的误差区间，还需要这套题本在适用样本中的证据。",
      "This figure shows what changes under the scoring rule. Deciding whether a gap exceeds measurement error, or estimating an interval around a score, requires evidence from people for whom this form is intended.",
      "下圖示範分數如何依計分規則變動。要判斷差距是否超出測量誤差，或估計分數的誤差區間，還需要這份題本在適用樣本中的研究證據。",
    )}</p>
    <HollandScoreStepFigure locale={locale} />
    <p>{t("遇到", "See how to interpret ", "想了解怎麼解讀")}<Jump href="#faq-riasec-code">{t("同分或近分", "ties and close scores", "同分或近分")}</Jump>{t("，或想判断", ", or check ", "，或判斷")}<Jump href="#holland-life-stages">{t("什么时候值得重测", "when it makes sense to retake the test", "什麼時候值得重測")}</Jump>{t("，可以按对应的方法处理。", ".", "，可以參考對應的例子。")}</p>

    <h3>{t("什么时候请老师、顾问或从业者一起看？", "When should you ask a teacher, counselor or practitioner for help?", "什麼時候適合找老師、生涯輔導人員或從業者討論？")}</h3>
    <p>{t(
      "如果正要在两个专业或岗位之间作取舍，可以带上六维结果、两份课程大纲或职缺，以及一份试做记录。请对方帮你核对日常任务、必要技能和入行条件。",
      "If you’re deciding between two programs or jobs, bring your six scores, two course descriptions or job ads, and a record of a task you tried. Ask them to help you check typical duties, required skills and how to get started.",
      "如果要在兩個科系或職務之間做選擇，可以帶上六型結果、兩份課綱或職缺，以及一份試做紀錄，請對方協助核對日常任務、必要技能和入行條件。",
    )}</p>
  </div>;
}

function scienceSources(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    {
      label: t("理论原文 · 1959", "Original theory · 1959", "理論原文・1959"),
      title: t("职业选择为什么要同时研究人与环境？", "Why study people and environments together?", "為什麼要同時研究個人與環境？"),
      detail: t("Holland 的论文从个人、职业环境及两者的互动出发解释职业选择。", "Holland’s paper explains vocational choice in terms of people, work environments and the interaction between them.", "霍蘭德的論文從個人、工作環境及兩者互動來解釋職業選擇。"),
      id: "holland-reference-1959",
      href: null,
      source: "Holland, J. L. (1959). A theory of vocational choice. Journal of Counseling Psychology, 6(1), 35–45. DOI 10.1037/h0040767",
    },
    {
      label: t("技术报告 · 1969", "Technical report · 1969", "技術報告・1969"),
      title: t("六种兴趣为什么排成六边形？", "Why arrange the interests in a hexagon?", "六型興趣為什麼排成六邊形？"),
      detail: t(
        "Holland 等人发现，六项兴趣量表之间的相关关系，可以用六边形上的距离近似表达。",
        "Holland and colleagues found that distances on a hexagon could approximate the correlations among six interest scales.",
        "霍蘭德等人發現，六項興趣量表間的相關關係，可以用六邊形上的距離近似呈現。",
      ),
      href: "https://eric.ed.gov/?id=ED031194",
      source: t("ACT 研究报告 29", "ACT Research Report No. 29", "ACT 研究報告第 29 號"),
    },
    {
      label: t("跨文化研究 · 1996", "Cross-cultural study · 1996", "跨文化研究・1996"),
      title: t("这套排列在不同文化中都一样吗？", "Does the same arrangement hold across cultures?", "不同文化中的排列關係都一樣嗎？"),
      detail: t(
        "Rounds 与 Tracey 的研究未支持圆环顺序具有跨文化结构等价性，提醒读者留意量表与样本。",
        "Rounds and Tracey did not find support for cross-cultural structural equivalence of the circular ordering. Check which measures and samples were studied.",
        "Rounds 與 Tracey 的研究未支持圓環順序具有跨文化的結構等價性。解讀結果時，要留意使用的量表和樣本。",
      ),
      id: "holland-reference-1996",
      href: null,
      source: "Rounds, J., & Tracey, T. J. (1996). Cross-cultural structural equivalence of RIASEC models and measures. Journal of Counseling Psychology, 43(3), 310–329. DOI 10.1037/0022-0167.43.3.310",
    },
    {
      label: t("测量手册 · 2021", "Technical manual · 2021", "測驗手冊・2021"),
      title: t("O*NET 怎样把兴趣用于职业探索？", "How does O*NET use interests in career exploration?", "O*NET 如何把興趣運用在職涯探索？"),
      detail: t("手册分章公开题本、计分、信效度、职业连接和国际应用方法。", "The manual explains the forms, scoring, reliability and validity, links to occupations, and international applications.", "手冊分章說明題本、計分、信效度、職業連結和國際應用方式。"),
      href: "https://www.onetcenter.org/reports/IP_Manual.html",
      source: t("O*NET 资源中心", "O*NET Resource Center", "O*NET 資源中心"),
    },
  ] as const;
}

export function HollandScience({ hexagon, locale }: { hexagon: ReactNode; locale: HollandLocale }) {
  const t = hollandText(locale);
  const sources = scienceSources(locale);
  return <div className={`${styles.zhEditorialBody} ${styles.zhScience}`}>
    <p><strong>{t("费马霍兰德 60 题采用 RIASEC 职业兴趣框架。", "FermatMind’s 60-question Holland test uses the RIASEC framework.", "費馬霍蘭德 60 題採用 RIASEC 職業興趣架構。")}</strong>{t(
      " 霍兰德用同一组六类活动描述两件事：我们喜欢做什么，以及工作环境里常做什么。六边形说明这六类兴趣之间的关系。",
      " Holland used the same six categories for what people enjoy and what they do at work. The hexagon shows the relationships among those interests. ",
      " 霍蘭德用相同的六類活動描述兩件事：一個人喜歡做什麼，以及工作中經常做什麼。六邊形用來呈現六型之間的關係。",
    )}<Jump href="#holland-history">{t("查看理论与工具的演进", "Trace the history of the model and its tools", "查看理論和工具的發展")}</Jump></p>

    <h3>{t("六边形怎样表达六类兴趣的关系？", "How does the hexagon show relationships among interests?", "六邊形如何呈現六型興趣的關係？")}</h3>
    <p>{t(
      "RIASEC 的顺序是现实型、研究型、艺术型、社会型、企业型和常规型。相邻类型在模型中通常更相近。比如研究型与艺术型相邻，可以用「先查资料，再设计说明图」来探索两种活动。位置较远的兴趣也能一起出现，例如操作设备和指导新人分别体现现实型与社会型活动。",
      "RIASEC goes around the hexagon in this order: Realistic, Investigative, Artistic, Social, Enterprising and Conventional. Neighbors tend to be more closely related in the model. To explore Investigative and Artistic together, research an issue and then design a graphic that explains it. Distant interests can also occur in the same role: operating equipment is Realistic, and coaching a new employee is Social.",
      "RIASEC 依序是實作型、研究型、藝術型、社會型、企業型和事務型。模型中相鄰的類型通常比較接近。想一起試試研究型和藝術型，可以先查一個問題，再做成說明圖。距離較遠的類型也可能出現在同一份工作，例如操作設備偏實作型，指導新人則偏社會型。",
    )}</p>
    <Callout title={t("六边形的距离是模型关系", "What distance on the hexagon represents", "六邊形上的距離代表什麼？")} actions={[{ href: `#${sources[2].id}`, label: t("查阅跨文化研究书目", "View the cross-cultural study record", "查閱跨文化研究書目") }]}>
      <p>{t(
        "六边形表达研究所提出的类型关系。岗位上两类任务各占多少时间，需要向实际团队核对。研究也检验过这套排列在不同文化样本中的适用程度。",
        "Distances on the hexagon describe proposed relationships among interest types. Ask the team how much time a role actually spends on each task. Researchers have also tested how well the ordering holds across cultural samples.",
        "六邊形上的距離反映模型提出的類型關係。兩種任務在同一職務中各占多少時間，要向實際工作的團隊核對。研究也曾檢驗這套排列在不同文化樣本中的適用程度。",
      )}</p>
    </Callout>

    <h3>{t("O*NET 怎样用同一框架描述个人和职业？", "How does O*NET describe people and occupations with the same framework?", "O*NET 怎麼用同一套架構描述個人和職業？")}</h3>
    <p>{t(
      "美国劳工部的 O*NET Interest Profiler 用活动题收集个人兴趣自评。O*NET 的职业兴趣轮廓是另一套职业资料，用同样的六个维度描述不同职业环境。个人结果与职业资料可以放在一起帮助探索。岗位的具体职责和入行条件，仍要查当地招聘信息。",
      "The U.S. Department of Labor’s O*NET Interest Profiler asks people to rate work activities. A separate O*NET dataset profiles work environments on the same six dimensions. Compare personal results with occupational profiles to explore options, then check local postings for duties and entry requirements. ",
      "美國勞工部的 O*NET Interest Profiler 透過活動題蒐集個人興趣自評。另一套 O*NET 職業資料則以同樣六個面向描述職業環境。可以把個人結果和職業資料放在一起探索；特定職務的工作內容和入行條件，仍要查本地招募資訊。",
    )}<a className={styles.zhInlineLink} href="https://www.onetcenter.org/reports/OIP.html">{t("查阅 O*NET 职业兴趣轮廓技术报告", "Read the technical report on O*NET occupational interest profiles", "查閱 O*NET 職業興趣輪廓技術報告")}</a></p>

    <h3>{t("一套 RIASEC 框架，怎样对照人和工作？", "How can one framework help compare people and work?", "怎麼用 RIASEC 架構對照個人興趣與工作？")}</h3>
    <div className={styles.zhScienceDiagram}>
      <div className={styles.zhScienceTracks}>
        <article><span>{t("个人兴趣", "Personal interests", "個人興趣")}</span><h4>{t("我们愿意做什么", "What you would enjoy doing", "你願意做什麼")}</h4><p>{t("回答活动题，得到六维兴趣分和三字代码。", "Your activity ratings produce six scores and a three-letter code.", "依活動題的作答得到六型興趣分數與三字何倫碼。")}</p></article>
        <article><span>{t("工作环境", "Work environment", "工作環境")}</span><h4>{t("岗位经常做什么", "What the role regularly involves", "這份工作經常做什麼")}</h4><p>{t("查职业资料，核对具体岗位的任务和职责。", "Use career profiles to check the activities and responsibilities of a role.", "查職業資料，再核對特定職務的任務與職責。")}</p></article>
      </div>
      <div className={styles.zhScienceShared}>
        <h4>{t("用同一组六类活动来对照", "Compare both using the six interest types", "用同一套六型興趣比較兩邊")}</h4>
        <p>{t("选择六边形上的一个字母，看看它的相邻类型和对角类型。", "Select a letter to see its neighbors and the type across from it.", "點選六邊形上的字母，查看相鄰和對角的類型。")}</p>
        {hexagon}
      </div>
      <p className={styles.zhScienceDiagramFoot}>{t("对照后，圈出既感兴趣、又会在岗位中反复出现的任务。", "Look for activities you enjoy that recur in the job. ", "找出你有興趣、在職務上也會反覆出現的任務。")}<Jump href="#holland-careers">{t("看六类兴趣的岗位例子", "See job examples for the six types", "查看六型興趣的職務範例")}</Jump></p>
    </div>

    <div className={styles.zhScienceTableWrap}>
      <HollandScrollRegion labelId="holland-science-table-caption" locale={locale} kind="table">
        <table className={styles.zhScienceTable}>
          <caption id="holland-science-table-caption">{t("霍兰德理论、职业资料和费马题本分别能说明什么", "What the theory, career profiles and FermatMind test can tell you", "霍蘭德理論、職業資料和費馬題本各能說明什麼？")}</caption>
          <thead><tr><th scope="col">{t("依据", "Source", "依據")}</th><th scope="col">{t("回答的问题", "Question it answers", "能回答的問題")}</th><th scope="col">{t("怎样使用", "How to use it", "怎麼使用")}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{t("霍兰德 RIASEC", "Holland’s RIASEC model", "霍蘭德 RIASEC")}</th><td>{t("六类活动是什么，类型之间怎样关联？", "What are the six activity types, and how are they related?", "六類活動是什麼？類型之間有什麼關係？")}</td><td>{t("把相近兴趣放在一起探索。", "Explore related interests together.", "把相近的興趣一起探索。")}</td></tr>
            <tr><th scope="row">{t("O*NET 职业资料", "O*NET career information", "O*NET 職業資料")}</th><td>{t("美国职业环境中的兴趣特征和任务是什么？", "What interests and tasks characterize work environments in the U.S.?", "美國的職業環境有哪些典型興趣特徵與工作任務？")}</td><td>{t("找候选职业，再核对本地职缺。", "Find occupations to explore, then check local openings.", "先找候選職業，再核對本地職缺。")}</td></tr>
            <tr><th scope="row">{t("费马 60 题", "FermatMind’s 60-question test", "費馬 60 題")}</th><td>{t("这次作答中，哪些活动更吸引我们？", "Which activities appealed most to you on this attempt?", "這次作答中，你比較喜歡哪些活動？")}</td><td>{t("用六维轮廓列试做清单。", "Use the six scores to make a list of tasks to try. ", "用六型輪廓列出試做清單。")}<Jump href="#holland-method">{t("查本题本计分", "See how this test is scored", "查看本題本的計分方式")}</Jump></td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
    </div>

    <h3>{t("霍兰德理论与职业兴趣研究的来源", "Sources on Holland’s theory and vocational interests", "霍蘭德理論與職業興趣的研究來源")}</h3>
    <ul className={styles.zhScienceSources}>
      {sources.map((entry) => {
        const {label, title, detail, href, source} = entry;
        const id = "id" in entry ? entry.id : undefined;
        return <li key={href ?? id} id={id}>
          <span>{label}</span>
          <h4>{href ? <a href={href}>{title}</a> : title}</h4>
          <p>{detail}</p>
          <small>{source}</small>
        </li>;
      })}
    </ul>
    <p className={styles.zhScienceNext}>{t("了解六类兴趣后，可以继续看", "Once you know the six interests, ", "認識六型興趣後，可以接著看")}<Jump href="#faq-riasec-code">{t("怎么读六维分数和三字代码", "learn how to read the scores and three-letter code", "怎麼解讀六型分數與三字何倫碼")}</Jump>{t("。", ".", "。")}</p>
  </div>;
}

function advisingSteps(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    [4, t("读固定 IAR 样张", "Read the IAR sample report", "讀 IAR 報告範例"), t("找出同为 75 分的 I 和 A，各圈出一项它们代表的活动。", "Find I and A, tied at 75, and identify one activity each score represents.", "找出同為 75 分的 I 和 A，各圈出一項對應活動。")],
    [6, t("对照两个岗位", "Compare two design roles", "比較兩種設計職務"), t("打开预选对比，从工业设计师和平面设计师的资料里各找一项可核对的日常任务。", "Open the comparison and find one day-to-day task you can verify for each role.", "開啟預選比較，從工業設計師和平面設計師的檔案中各找一項可核對的日常任務。")],
    [8, t("试做一件小作品", "Make a quick draft", "動手做一個小作品"), t(
      "用同一份借还台简报，画托盘结构草图或做一张借还说明牌，请同伴试用或复述操作步骤。",
      "Use the campus equipment checkout desk brief to sketch a tray or make an instruction sign. Ask a partner to try it or explain the steps back to you.",
      "用校園器材借還櫃檯的需求，畫一張托盤結構草圖或做一張說明牌，再請同伴試用或說一次操作步驟。",
    )],
    [2, t("写下一条待核证据", "Write one question to check", "記下一個待查證的問題"), t(
      "记录一个做法或修改点，再写下要用课程大纲、招聘说明或从业者访谈核实的问题。",
      "Note one choice or change you made. Write down a question you could check with a course outline, job posting or practitioner interview.",
      "記下一個做法或修改點，再寫出一個可以用課綱、職缺說明或從業者訪談核實的問題。",
    )],
  ] as const;
}

function HollandAdvisingActivity({ locale }: { locale: HollandLocale }) {
  const t = hollandText(locale);
  const { sample, designCompare, worksheet } = careerResources(locale);
  const steps = advisingSteps(locale);
  return <article id="holland-advising" className={styles.slotSubsection} aria-labelledby="holland-advising-heading">
    <h3 id="holland-advising-heading">{t("教师与生涯顾问的 20 分钟课堂活动", "A 20-minute classroom activity for teachers and career counselors", "給教師與生涯輔導人員的 20 分鐘課堂活動")}</h3>
    <p>{t(
      "全班使用同一份虚构 IAR 样张和借还台简报。学生无需注册、参加测评或提交个人分数，只用模拟材料讨论任务与作品。",
      "Use the same fictional IAR report and campus equipment checkout brief in a class, an advising session or a career center workshop. Students can compare tasks and drafts without signing up, taking an assessment or sharing their scores. End with one question to check against a local job posting.",
      "可在高中生涯規劃課或大專職涯輔導使用。全班共用虛構的 IAR 報告和校園器材借還櫃檯需求，學生無須註冊、作答或繳交個人分數。最後各組留下一個要向校系或從業者查證的問題。",
    )}</p>
    <div className={styles.classroom} data-holland-advising>
      <div className={styles.timebar} aria-hidden="true">{steps.map(([minutes]) => <span key={minutes} style={{ flex: minutes }}>{minutes}</span>)}</div>
      <HollandScrollRegion labelId="holland-advising-heading" locale={locale}>
        <ol>{steps.map(([minutes, title, instruction]) => <li key={title}>
          <span>{minutes}{t(" 分钟", " min", " 分鐘")}</span><h4>{title}</h4><p>{instruction}</p>
        </li>)}</ol>
      </HollandScrollRegion>
      <div className={styles.links}>
        <ReadMore href={sample}>{t("打开固定 IAR 样张", "Open the IAR sample report", "開啟 IAR 報告範例")}</ReadMore>
        <ReadMore href={designCompare}>{t("打开双岗预选对比", "Open the preselected comparison", "開啟兩種職務的預選比較")}</ReadMore>
        <ReadMore href={worksheet}>{t("打开职业探索工作表", "Open the exploration worksheet", "開啟職涯探索工作表")}</ReadMore>
        <Jump href="#holland-workbench">{t("查看借还台简报", "Read the lending-station brief", "查看借還台需求")}</Jump>
      </div>
    </div>
  </article>;
}

export function HollandOutcomes({ children, locale }: { children: ReactNode; locale: HollandLocale }) {
  const t = hollandText(locale);
  return <div className={styles.zhEditorialBody}>
    <p>{t(
      "有一定关联。个人兴趣与工作环境越契合，整体工作满意度平均略高。关于表现，研究发现，把兴趣和环境放在一起考虑，比单看兴趣分更有预测力。这些是群体研究的结果，个人选择还要核对实际职责和工作条件。",
      "There is a relationship. People whose interests fit their work environment tend to report slightly higher overall job satisfaction. For performance, research finds that fit is more predictive than interest scores alone. Those findings describe groups. For your own decision, check the duties and working conditions of the specific job.",
      "有一定的關聯。個人興趣與工作環境越契合，整體工作滿意度平均略高。工作表現方面，研究發現興趣與環境的契合，比單看興趣分數更有預測力。這些是群體研究結果，做個人選擇前還是要查實際職責和工作條件。",
    )}</p>
    <h3>{t("两项元分析分别发现了什么？", "What did the two meta-analyses find?", "兩項統合分析各發現了什麼？")}</h3>
    <p>{t(
      "一项研究汇总员工对整体工作的满意度，另一项综合了工作和学习场景中的表现与持续性。这里的持续性指是否继续从事某项工作或学习活动。",
      "One pooled research on overall job satisfaction. The other synthesized studies of performance and persistence in work and education. Persistence means continuing with a work or learning activity.",
      "一項研究整理員工對整體工作的滿意度，另一項統整工作與學習情境中的表現和持續性。這裡的持續性指的是會不會繼續參與某項工作或學習活動。",
    )}</p>
    {children}
    <HollandAdvisingActivity locale={locale} />
  </div>;
}
