import {Application} from "../../master/Application";
import {Science} from "../../master/Science";
import {HollandAccuracyGuide} from "../../master/HollandAccuracyGuide";
import {Journey,SampleLink} from "../../master/Journey";
import { ChangeGuide } from "../../master/ChangeGuide";
import { HollandChoice, hollandChoiceTw, hollandChoiceEn } from "../../master/HollandChoice";
import { hollandChapterText } from "@/content/tests/flagship/holland";
import { HollandScrollRegion } from "@/components/tests/HollandScrollRegion";
import type { ReactNode } from "react";
import Link from "next/link";
import styles from "@/components/tests/holland-flagship.module.css";
import { type HollandLocale } from "@/lib/tests/hollandLanding";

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

export function HollandLifeStages({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandLifeStages;
    const { worksheet, designCompare } = careerResources(locale);
  const profile = <figure className={styles.zhLifeProfile}>
      <strong>{text.onePersonSCodeChangesFrom}</strong>
      <div className={styles.zhLifeProfileGrid}>
        {[
          { label: text.firstAttempt, code: "AIR", scores: [["A", text.aArtistic, 75], ["I", text.iInvestigative, 72.5], ["R", text.rRealistic, 70]] },
          { label: text.secondAttempt, code: "IAR", scores: [["A", text.aArtistic2, 75], ["I", text.iInvestigative2, 77.5], ["R", text.rRealistic2, 70]] },
        ].map(({ label, code, scores }) => (
          <div className={styles.zhLifeSnapshot} key={label}>
            <div><strong>{label}</strong><span>{code}</span></div>
            <dl>{scores.map(([letter, dimension, score]) => (
              <div key={dimension} data-letter={letter}>
                <dt>{dimension}</dt>
                <dd><span aria-hidden="true"><i style={{ width: `${score}%` }} /></span><b>{score}</b></dd>
              </div>
            ))}</dl>
          </div>
        ))}
      </div>
      <figcaption>{text.simulatedResponsesOnTheSame0}<Jump href="#faq-riasec-code">{text.readTiesAndSmallGaps}</Jump></figcaption>
    </figure>;
  const zhGuide = locale === "zh" && <ChangeGuide intro={<><strong>会，但三字代码变了，喜欢的活动可能还是那几样。</strong>把两份霍兰德报告放在一起看。下面的例子中，只有研究型涨了 5 分，艺术型和现实型都没变。为什么前两个字母换了位置？</>}
    chart={profile} examples={[
      [text.whatIfYouReChoosingA,<>研究型和艺术型都靠前，可以各挑一项必修作业试做。比如把同一次访谈整理成一页调查摘要，再设计一张海报。收到反馈后，你更想追问一个细节，还是重排版面？把答案带回<Link prefetch={false} href="/zh/articles/college-major-choice-holland-mbti-career-test">专业筛选清单</Link>。</>],
      [text.whatBecomesClearerBetweenAnInternship,<>实习前，你说自己喜欢设计。做过项目才发现，你愿意反复试原型，却不太想调整字体。<a href={designCompare}>比较工业设计师和平面设计师</a>时，问问从业者这两项任务每周各占多久，看看哪种安排更吸引你。</>],
    ]} question="工作几年想转行，旧报告还值得参考吗？" caption="年龄和兴趣，三项研究分别看了什么？" rows={[
      ["平均分 · Hoff 等",<a key="hoff" href="https://pubmed.ncbi.nlm.nih.gov/29494193/">49 项研究，20,639 人</a>],
      ["青春期的总体趋势","早期多下降，后期多回升"],
      ["毕业后的过渡 · Stoll 等",<a key="stoll" href="https://pubmed.ncbi.nlm.nih.gov/32730064/">10 年追踪，6 次测量</a>],
      ["相对位置 · Low 等",<a key="low" href="https://pubmed.ncbi.nlm.nih.gov/16187855/">兴趣稳定性综述</a>],
    ]} note={<>群体趋势无法预测你下一次的得分。费马 60 题把<a href="#holland-method">作答换算为兴趣分</a>，70 分不代表你超过了七成同龄人。</>}>
    <p><strong>先核对旧报告里你最喜欢的活动。</strong>上图中，研究型从 72.5 分升到 77.5 分，刚好越过艺术型的 75 分。看六维分数，就能发现艺术型虽然退到第二，你对它的兴趣分并没降。</p>
    <p>Stoll 等人发现，兴趣平均分的较大变化多出现在从高中转入大学、职业培训或工作的阶段。对你来说，若只是厌倦录入，仍爱查找异常，先问清新岗位有多少分析任务。若换过几个项目后都更喜欢访谈，可以用同一题本重测，在<a href={worksheet}>工作表</a>里记下两次想到的活动。</p>
  </ChangeGuide>;
  if (zhGuide) return zhGuide;
  if (locale === "zh-TW") return <ChangeGuide intro={<><strong>會，何倫碼換了順序，你喜歡的活動卻可能沒變。</strong>把兩份霍蘭德報告放在一起看。下圖只有研究型增加 5 分，藝術型和實作型都沒變。為什麼前兩個字母會對調？</>}
    chart={profile} examples={[
      [text.whatIfYouReChoosingA,<>研究型和藝術型都排在前面，可以先用 ColleGo! 比較兩個學系的必修課，再照著作業要求試做。把同一次訪談整理成一頁摘要，再設計成海報。收到回饋後，你比較想追問細節，還是調整版面？參考<Link prefetch={false} href="/zh-TW/career/guides/how-to-choose-college-major">選系指南</Link>，再查當年度校系公告。</>],
      [text.whatBecomesClearerBetweenAnInternship,<>實習前，你只知道自己喜歡設計。做過專案後，才發現你願意反覆測試原型，卻不太想調整字型。<a href={designCompare}>比較工業設計師和平面設計師</a>時，問問從業人員每週各花多少時間做這兩件事。哪種安排更吸引你？</>],
    ]} question="想轉職時，舊的霍蘭德報告還有用嗎？" caption="三項研究怎麼看年齡與職業興趣？" rows={[
      ["平均分數 · Hoff 等人",<a key="hoff" href="https://pubmed.ncbi.nlm.nih.gov/29494193/">49 項研究，共 20,639 人</a>],
      ["青春期的整體趨勢","早期多半下降，後期回升"],
      ["畢業後的轉變 · Stoll 等人",<a key="stoll" href="https://pubmed.ncbi.nlm.nih.gov/32730064/">追蹤 10 年，測量 6 次</a>],
      ["相對排名 · Low 等人",<a key="low" href="https://pubmed.ncbi.nlm.nih.gov/16187855/">職業興趣穩定度的統合分析</a>],
    ]} note={<>群體趨勢無法預測你下次的分數。費馬 60 題依<a href="#holland-method">作答結果換算興趣分數</a>。拿到 70 分，無法據此推論你的分數高於七成的同齡者。</>}>
      <p><strong>先看看舊報告中排在前面的活動，你現在還喜不喜歡。</strong>圖中的研究型從 72.5 分升到 77.5 分，超過藝術型的 75 分。把六型分數逐一對照，就會發現藝術型雖然退到第二名，分數卻沒下降。</p>
      <p>Stoll 等人追蹤 3,023 名德國青年，發現興趣平均分數的變化在高中畢業後升學、接受職訓或開始工作時特別明顯。如果你只是厭倦輸入資料，仍喜歡追查異常，先問新職務有多少時間能做分析。若做了幾個專案都更喜歡訪談，可以用同一份題本重測，在<a href={worksheet}>職涯探索工作表</a>記下兩次作答時想到的活動。</p>
  </ChangeGuide>;
  return <ChangeGuide intro={<><strong>Yes, but a change in your Holland Code can happen even when you still like the same activities.</strong> Compare these two reports. Only the Investigative score rose, by five points. The Artistic and Realistic scores stayed the same. Why did the first two letters switch places?</>}
    chart={profile} examples={[
      [text.whatIfYouReChoosingA,<>If Investigative and Artistic both rank high, try an assignment from each program you’re considering. Turn an interview into a one-page research summary and a poster. After getting feedback, would you rather ask a follow-up question or rework the layout? Use the <Link prefetch={false} href="/en/career/guides/how-to-choose-college-major">guide to choosing a major</Link> to compare courses.</>],
      [text.whatBecomesClearerBetweenAnInternship,<>You know you like design. An internship shows you’d happily test a prototype several times but lose interest when adjusting typefaces. As you <a href={designCompare}>compare industrial and graphic design</a>, ask people in each field how much of their week goes to those tasks. Which mix would you prefer?</>],
    ]} question="Can an old Holland Code report help with a career change?" caption="What did three studies track?" rows={[
      ["Average scores · Hoff et al.",<a key="hoff" href="https://pubmed.ncbi.nlm.nih.gov/29494193/">49 studies, 20,639 people</a>],
      ["Adolescent interests","Often fell in early adolescence and rose again later"],
      ["After high school · Stoll et al.",<a key="stoll" href="https://pubmed.ncbi.nlm.nih.gov/32730064/">6 assessments over 10 years</a>],
      ["Relative standing · Low et al.",<a key="low" href="https://pubmed.ncbi.nlm.nih.gov/16187855/">Review of interest stability</a>],
    ]} note={<>Group trends can’t predict your next score. FermatMind <a href="#holland-method">converts your 60 responses into interest scores</a>. A score of 70 doesn’t tell you whether you scored higher than 70% of people your age.</>}>
    <p><strong>Check whether the activities you liked most still appeal to you.</strong> In the example, Investigative rises from 72.5 to 77.5, overtaking Artistic at 75. Compare all six scores on your reports. An interest can slip to second place even if its score stays the same.</p>
    <p>Stoll and colleagues followed 3,023 young adults in Germany. Average interests shifted most as students left high school for further study, training or work. If you’re tired of data entry but still love tracing errors, ask how much analysis a job involves. If you’ve preferred interviewing people across several projects, try the same test again. Use the <a href={worksheet}>worksheet</a> to record the activities you had in mind each time.</p>
  </ChangeGuide>;
}

export function HollandCareerChoices({ children, locale, start }: { start?: ReactNode; children: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandCareerChoices;
    const { worksheet, designCompare } = careerResources(locale);
  const analystRoles = [text.investigateAnomalies, text.maintainReports];
  const designRoles = [text.industrialDesigner, text.graphicDesigner];
  const analyst = <figure className={styles.zhCareerRoleExample}>
      <HollandScrollRegion labelId="holland-analyst-table-caption" locale={locale} kind="table">
        <table className={styles.zhCareerRoleTable}>
          <caption id="holland-analyst-table-caption">{text.oneJobTitleTwoSetsOf}</caption>
          <thead>
            <tr><th scope="col">{text.whatToCompare}</th><th scope="col"><span>{text.roleA}</span>{analystRoles[0]}</th><th scope="col"><span>{text.roleB}</span>{analystRoles[1]}</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">{text.dayToDayWork}</th><td>{text.breakDownResultsByChannelAnd}</td><td>{text.updateDashboardsUsingStandardDefinitionsCheck}</td></tr>
            <tr><th scope="row">{text.deliverable}</th><td>{text.aBriefDescribingWhatChangedPlausible}</td><td>{text.aConsistentWeeklyReportDeliveredOn}</td></tr>
            <tr><th scope="row">{text.howToCheck}</th><td><strong>{text.tryIt}</strong>{text.useSampleDataToDescribeAn}</td><td><strong>{text.askTheTeam}</strong>{text.doAnalystsHaveTheTimeAnd}</td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
      <figcaption>{text.bothPostingsAreFictional}<ReadMore href={`/${locale}/career/jobs/data-scientists`}>{text.seeTheTasksListedForData}</ReadMore></figcaption>
    </figure>;
  const design = <figure className={styles.zhCareerRoleExample} data-holland-design-case>
      <HollandScrollRegion labelId="holland-design-table-caption" locale={locale} kind="table">
        <table className={styles.zhCareerRoleTable}>
          <caption id="holland-design-table-caption">{text.compareTasksAndDeliverablesInIndustrial}</caption>
          <thead><tr><th scope="col">{text.whatToCompare2}</th><th scope="col">{designRoles[0]}</th><th scope="col">{designRoles[1]}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{text.problemToSolve}</th><td>{text.whereShouldItemsSitSoBorrowers}</td><td>{text.howCanBorrowersSpotTheInstructions}</td></tr>
            <tr><th scope="row">{text.deliverable2}</th><td>{text.aSketchOfTheTrayAnd}</td><td>{text.aSignWithIconsAndShort}</td></tr>
            <tr><th scope="row">{text.howToTryIt}</th><td>{text.useAPaperMockUpTo}</td><td>{text.askAClassmateToReadThe}</td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
      <figcaption>{text.thisIsAClassroomBrief}<ReadMore href={designCompare}>{text.openTheComparisonWithBothDesign}</ReadMore></figcaption>
    </figure>;
  const choice = locale === "en" ? hollandChoiceEn : locale === "zh-TW" ? hollandChoiceTw : undefined;
  return <HollandChoice copy={choice} analyst={analyst} design={design} worksheet={worksheet} start={start}>{children}</HollandChoice>;
}

export function HollandTakingFlow({ action, locale }: { action: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandTakingFlow;
    const { sample } = careerResources(locale);
  if(locale==="zh-TW")return <Journey label={text.threeStepsFromTheFirstAnswer} action={action} facts={["60 道活動題","約 8 分鐘","免註冊"]}
    titles={["想像自己動手做","算出每一型的興趣分數","從六型分數讀懂何倫碼"]}
    paragraphs={[
      "桌腳鬆了，你會想找工具把它鎖緊嗎？就算沒修過桌子，也可以想像自己拿起工具調整桌腳的過程，想想你喜不喜歡這麼做。",
      "每型各有 10 題，每題計 1 到 5 分。把同一型的分數加總，再換算成 0–100 分，就能比較自己對六類活動的喜好。",
      "分數最高的三型組成三字何倫碼。同分或分數接近時，可以一起探索。以 IAR 為例，研究型和藝術型同為 75 分。不妨先訪談借書的同學，再畫一張借還書流程圖。"
    ]}
    practice={{prompt:"模擬作答 · 修理鬆動的桌腳",hint:"試選一項，看看計分方式。練習不計分。",choices:[
      ["不喜歡","即使很會修，也可以選不喜歡。正式測驗中這個選項算 2 分。"],
      ["不確定 / 中立","想過之後還不確定，或沒有特別的好惡，可以選中間這一項，算 3 分。"],
      ["喜歡","如果你喜歡動手把桌腳修好，可以選喜歡，算 4 分。"]
    ]}}
    handoff="正式測驗有五個選項，從「非常不喜歡」到「非常喜歡」。選好後會自動進入下一題。"
    calculation={{title:"IAR 範例 · 兩種加總結果",rows:[["研究型合計 40 分","75 分"],["實作型合計 38 分","70 分"]],note:"每型合計最低 10 分、最高 50 分。先減去 10，再除以 40，最後乘以 100。",link:["查看完整計分方式","#holland-method"]}}
    sample={{title:"IAR 報告範例 · 前三項興趣",detail:"各型興趣分數為 0–100 分",rows:[["研究型 I",75,100],["藝術型 A",75,100],["實作型 R",70,100]],note:"交卷後，可在原本作答的瀏覽器免費查看六型分數、三字何倫碼和基本解讀。",link:<SampleLink href={sample} label="開啟 IAR 報告範例"/>}}/>;
  if(locale==="zh")return <Journey label={text.threeStepsFromTheFirstAnswer} action={action} facts={["60 道活动题","约 8 分钟","免注册"]}
    titles={["想象自己在做这件事","把同类活动的分数相加","先看六维，再读三字代码"]}
    paragraphs={[
      "想象桌脚松了，你愿不愿意找来工具，把它拧紧？即使从没修过桌子，也可以按自己对动手过程的兴趣作答。",
      "每类兴趣有 10 道题，每题按 1 到 5 分计。把这十个数加起来，再换成 0–100 分，就能在同一份答卷里比较六类活动。",
      "样张代码是 IAR。研究型和艺术型同为 75 分，可以各试一次。比如先访谈借书的同学，再画一张借还指引图。"
    ]}
    practice={{prompt:"模拟作答 · 修理松动的桌脚",choices:[
      ["不喜欢","哪怕你会修，也可以选不喜欢。正式作答时这一档记 2 分。"],
      ["不确定","想过以后仍说不准，可以选中间档。正式作答时这一档记 3 分。"],
      ["喜欢","愿意动手试试就可以选喜欢。正式作答时这一档记 4 分。"]
    ]}}
    handoff="正式测试有五档，从「非常不喜欢」到「非常喜欢」。选好后自动进入下一题。"
    calculation={{title:"IAR 样张 · 两组换算",rows:[["研究型合计 40","75 分"],["现实型合计 38","70 分"]],note:"每组最低 10 分，最高 50 分。先减去 10，再除以 40，最后乘以 100。",link:["查看完整计分规则","#holland-method"]}}
    sample={{title:"IAR 样张 · 前三项兴趣",detail:"每类兴趣各自按 0–100 分显示",rows:[["研究型 I",75,100],["艺术型 A",75,100],["现实型 R",70,100]],note:"交卷后，在作答的浏览器免费查看六维分数、三字代码和基础解读。",link:<SampleLink href={sample} label="打开 IAR 报告样张"/>}}/>;
  return <Journey label={text.threeStepsFromTheFirstAnswer} action={action} facts={["60 activities","About 8 minutes","No sign-up"]}
    titles={["Picture yourself doing it","Compare six scores","Read your Holland Code"]}
    paragraphs={[
      "A table leg is loose. Would you enjoy getting out the tools and tightening it? Even if you’ve never fixed a table, you can still rate how much you’d like to try.",
      "Each interest area has ten questions worth 1 to 5 points each. We add your ratings for each area and convert the total to a score from 0 to 100 so you can compare all six.",
      "Your top three scores give you your code. Explore ties and close scores together. In the IAR sample, Investigative and Artistic both score 75. Try interviewing library users, then drawing a guide to borrowing and returning books."
    ]}
    practice={{prompt:"Try it · Fixing a wobbly table leg",hint:"Pick a rating to see how it works. This example won’t affect your results.",choices:[
      ["Dislike","You can be good at repairs and still dislike doing them. This choice earns 2 points on the test."],
      ["Unsure / neutral","If you’re unsure or feel neutral after picturing the task, this middle option counts as 3 points."],
      ["Like","If you’d enjoy fixing the table yourself, choose Like. That counts as 4 points."]
    ]}}
    handoff="The test has five choices from Strongly dislike to Strongly like. Each answer takes you to the next question."
    calculation={{title:"IAR sample · Two conversions",rows:[["Investigative: 40","75 / 100"],["Realistic: 38","70 / 100"]],note:"Totals range from 10 to 50. Subtract 10, divide by 40 and multiply by 100.",link:[text.seeTheFullScoringMethod,"#holland-method"]}}
    sample={{title:"IAR sample · Top interests",detail:"Each interest is scored from 0 to 100",rows:[["Investigative I",75,100],["Artistic A",75,100],["Realistic R",70,100]],note:"Once you submit, use the same browser to view all six scores, your three-letter code and a basic interpretation for free.",link:<SampleLink href={sample} label="Open the IAR sample report"/>}}/>;
}

function HollandScoreStepFigure({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandScoreStepFigure;
    return <figure className={styles.zhAccuracyFigure}>
      <strong>{text.howDoesOneHigherAnswerAffect}</strong>
      <div className={styles.zhAccuracyPlot} aria-hidden="true">
        <div className={styles.zhAccuracyChange}><span>{text.oneAnswerUpALevel2}</span></div>
        <div className={styles.zhAccuracyScale}>
          {[65, 67.5, 70, 72.5, 75].map(score => <div key={score} data-point={score === 70 ? "from" : score === 72.5 ? "to" : undefined}>
            <i /><span>{score}</span>
          </div>)}
        </div>
      </div>
      <figcaption>{text.inThisExampleTheReportScore}</figcaption>
    </figure>;
}

export function HollandAccuracy({locale,action}:{locale:HollandLocale;action:ReactNode}) {
  return <HollandAccuracyGuide locale={locale} ruler={<HollandScoreStepFigure locale={locale}/>} action={action}/>;
}

function scienceSources(locale: HollandLocale) {
  const text = hollandChapterText[locale].editorial.scienceSources;
    return [
    {
      label: text.originalTheory1959,
      title: text.whyStudyPeopleAndEnvironmentsTogether,
      detail: text.hollandSPaperExplainsVocationalChoice,
      id: "holland-reference-1959",
      href: null,
      source: "Holland, J. L. (1959). A theory of vocational choice. Journal of Counseling Psychology, 6(1), 35–45. DOI 10.1037/h0040767",
    },
    {
      label: text.technicalReport1969,
      title: text.whyArrangeTheInterestsInA,
      detail: text.hollandAndColleaguesFoundThatDistances,
      href: "https://eric.ed.gov/?id=ED031194",
      source: text.actResearchReportNo29,
    },
    {
      label: text.crossCulturalStudy1996,
      title: text.doesTheSameArrangementHoldAcross,
      detail: text.roundsAndTraceyDidNotFind,
      id: "holland-reference-1996",
      href: null,
      source: "Rounds, J., & Tracey, T. J. (1996). Cross-cultural structural equivalence of RIASEC models and measures. Journal of Counseling Psychology, 43(3), 310–329. DOI 10.1037/0022-0167.43.3.310",
    },
    {
      label: text.technicalManual2021,
      title: text.howDoesONetUseInterests,
      detail: text.theManualExplainsTheFormsScoring,
      href: "https://www.onetcenter.org/reports/IP_Manual.html",
      source: text.oNetResourceCenter,
    },
  ] as const;
}

export function HollandScience({ hexagon, locale }: { hexagon: ReactNode; locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandScience;
    const sources = scienceSources(locale);
  const table=(
    <div className={styles.zhScienceTableWrap}>
      <HollandScrollRegion labelId="holland-science-table-caption" locale={locale} kind="table">
        <table className={styles.zhScienceTable}>
          <caption id="holland-science-table-caption">{text.whatTheTheoryCareerProfilesAnd}</caption>
          <thead><tr><th scope="col">{text.source}</th><th scope="col">{text.questionItAnswers}</th><th scope="col">{text.howToUseIt}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{text.hollandSRiasecModel}</th><td>{text.whatAreTheSixActivityTypes}</td><td>{text.exploreRelatedInterestsTogether}</td></tr>
            <tr><th scope="row">{text.oNetCareerInformation}</th><td>{text.whatInterestsAndTasksCharacterizeWork}</td><td>{text.findOccupationsToExploreThenCheck}</td></tr>
            <tr><th scope="row">{text.fermatmindS60QuestionTest}</th><td>{text.whichActivitiesAppealedMostToYou}</td><td>{text.useTheSixScoresToMake}<Jump href="#holland-method">{text.seeHowThisTestIsScored}</Jump></td></tr>
          </tbody>
        </table>
      </HollandScrollRegion>
    </div>

  );
  if(locale==="zh")return <Science intro={["六边形上相邻的兴趣有什么关系？",
    "准备一场科普展，有人想查证一组数据，也想把结论画成图。沿着六边形找一圈，查证资料的研究型（I）和设计图示的艺术型（A）正好相邻。",
    <>沿边依次是现实、研究、艺术、社会、企业和常规六型。<strong>相邻、隔一角、相对</strong>表示模型预计的相似程度，从高到低排列。选中 I，就能看到相邻的 R 和 A，以及相对的 E。</>,
    <>同一个人也可以既喜欢查资料，又愿意争取展览赞助。图上的距离描述群体倾向，能否同时喜欢两件事，还要看个人回答。<a href="#holland-history">回看理论的发展</a></>,
    <a key="theory" href="#holland-reference-1959">霍兰德的职业选择理论</a>
  ]} diagram={<div className={styles.zhScienceDiagram}><strong>RIASEC 六边形 · 点选一种兴趣</strong>
    {hexagon}<p>实线连接相邻类型，虚线指向对角类型。换一个字母，再对照<a href="#holland-careers">六类兴趣的岗位例子</a>。</p></div>}
  comparison={[
    ["怎样了解一个人喜欢什么？","把岗位拆成一件件活动。比如撰写展板说明和接待参观者，哪一项更让你期待？即使没做过，也可以先按喜欢程度回答。",
    "美国劳工部的 O*NET 兴趣量表用活动题整理个人偏好。它的手册说明了题目如何计分，以及怎样根据兴趣查找职业。",<a key="ip" href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 兴趣量表技术手册</a>],
    ["怎样描述一份工作的环境？","O*NET 职业兴趣轮廓从职业这一端出发，用同样的六个维度概括一类工作的特点。拿它和个人轮廓对照，能找到值得细查的任务。",
    "同为展览策划，有的团队常做调研，有的主要联络合作方。美国职业资料提供检索线索，实际分工和入行条件还要看当地招聘信息。",<a key="oip" href="https://www.onetcenter.org/reports/OIP.html">O*NET 职业兴趣轮廓技术报告</a>]
  ]} supplement={table} heading="六边形的排列有哪些研究依据？" studies={[
    ["为什么用距离表示兴趣关系？","6 类","职业分类与兴趣量表的关系","霍兰德等人观察到，职业偏好量表各分量表之间的相关关系，可以用六边形上的距离近似表示。1969 年的研究报告用这个模型组织职业类别，方便沿相邻方向查找。",
    <div key="act"><a href="https://eric.ed.gov/?id=ED031194">ACT 研究报告 29</a><small id="holland-reference-1959">Holland（1959）A theory of vocational choice. DOI 10.1037/h0040767</small></div>],
    ["换个文化环境，排列还一样吗？","18 个国家","国际样本中的 76 个相关矩阵","Rounds 与 Tracey 比较了多组兴趣测量数据，未能证实圆环顺序在不同文化中具有相同结构。解读不同地区的结果，要留意研究使用的量表和样本。",
    <div key="cross"><a href="#holland-reference-1996">跨文化研究书目</a><small id="holland-reference-1996">Rounds &amp; Tracey（1996）Cross-cultural structural equivalence of RIASEC models and measures. DOI 10.1037/0022-0167.43.3.310</small></div>]
  ]} note={["六边形决定三字代码的顺序吗？",<>费马 60 题按本次作答的六维分数排序。即使两种兴趣在图上相对，也能同时进入前三。遇到并列，先<a href="#faq-riasec-code">对照六维分数和三字代码</a>，再分别试做。</>]}/>;
  if(locale==="zh-TW")return <Science intro={["六邊形上相鄰的兩型興趣有什麼關係？",
    "籌備科普展時，你既想查證一組數據，也想把發現畫成圖表。查證資料偏向研究型（I），設計圖表偏向藝術型（A）。這兩型在六邊形上剛好相鄰。",
    <>沿著六邊形依序是實作型、研究型、藝術型、社會型、企業型和常規型。依照模型，<strong>相鄰的兩型最相近，隔一個角的次之，位置相對的差異最大</strong>。點選 I，可以看到相鄰的 R 和 A，以及對面的 E。</>,
    <>圖上的距離描述群體中常見的關聯。你可以同時喜歡查資料和爭取展覽贊助，即使研究型與企業型位在兩端。<a href="#holland-history">回顧六邊形模型的由來</a></>,
    <a key="theory" href="#holland-reference-1959">霍蘭德的職業選擇理論</a>
  ]} diagram={<div className={styles.zhScienceDiagram}><strong>RIASEC 六邊形 · 點選一種興趣</strong>
    {hexagon}<p>實線連到相鄰的兩型，虛線指向對面的類型。換一個字母，再看<a href="#holland-careers">六型興趣的職務範例</a>。</p></div>}
  comparison={[
    ["怎麼找出自己喜歡的活動？","先把職務拆成一項項活動。寫展板文案和接待參觀者，你比較期待哪一項？即使沒做過，也可以想像自己做這件事時有多喜歡。","美國勞工部的 O*NET 興趣量表用活動題蒐集個人偏好。技術手冊說明題目如何計分，以及如何根據興趣探索職業。",<a key="ip" href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET 興趣量表技術手冊</a>],
    ["怎麼看一份工作常做哪些事？","O*NET 職業興趣輪廓用相同的六個面向描述一類工作的特性。對照自己的六型分數，就知道還有哪些任務值得深入了解。","同樣是策展，有些團隊常做資料調查，有些主要負責聯繫合作單位。美國的職業資料能提供線索，實際分工和應徵條件仍要查台灣的職缺公告。",<a key="oip" href="https://www.onetcenter.org/reports/OIP.html">O*NET 職業興趣輪廓技術報告</a>]
  ]} supplement={table} heading="六邊形的排列有哪些研究依據？" studies={[
    ["為什麼用距離表示興趣的關聯？","6 類","職業分類與興趣量表的關係","霍蘭德等人發現，六邊形上的距離可以大致呈現職業偏好量表各分量表之間的相關程度。1969 年的研究報告用這個模型整理職業類別，方便讀者沿著相鄰的方向探索。",
    <div key="act"><a href="https://eric.ed.gov/?id=ED031194">ACT 第 29 號研究報告</a><small id="holland-reference-1959">{sources[0].source}</small></div>],
    ["換個文化背景，六型的排列也一樣嗎？","18 個國家","國際樣本的 76 個相關矩陣","Rounds 與 Tracey 比較多組興趣測驗資料，研究結果未能證實六型的環狀排列在不同文化中具有相同結構。比較各地結果時，要留意研究採用的量表和樣本。",
    <div key="cross"><a href="#holland-reference-1996">跨文化研究書目</a><small id="holland-reference-1996">{sources[2].source}</small></div>]
  ]} note={["六邊形決定何倫碼的字母順序嗎？",<>費馬 60 題依照你這次的六型分數排序。即使兩型位在六邊形的相對位置，也能同時排進前三名。遇到同分時，先<a href="#faq-riasec-code">對照六型分數與三字何倫碼</a>，再各挑一項活動試做。</>]}/>;
  return <Science intro={["What do neighboring interests have in common?",
    "Suppose you’re planning a science exhibit. You want to check a set of measurements and turn the findings into an illustration. Investigating the data (I) and designing a graphic (A) sit side by side on Holland’s hexagon.",
    <>The letters stand for Realistic, Investigative, Artistic, Social, Enterprising and Conventional. The model predicts <strong>the most similarity between neighbors</strong>, less with one corner in between, and the least between opposites. Select I to see R and A next to it and E across from it.</>,
    <>Those distances describe patterns across groups. You can enjoy both checking the data and pitching the exhibit to sponsors, even though I and E sit opposite each other. <a href="#holland-history">Trace the history of the model</a></>,
    <a key="theory" href="#holland-reference-1959">Holland’s theory of vocational choice</a>
  ]} diagram={<div className={styles.zhScienceDiagram}><strong>Explore the RIASEC hexagon</strong>
    {hexagon}<p>Solid lines connect neighbors. The dashed line points to the opposite interest. Select another letter and compare <a href="#holland-careers">job tasks for all six interests</a>.</p></div>}
  comparison={[
    ["How do you identify what you enjoy?","Break the job into activities. Would you look forward to writing exhibit labels or welcoming visitors? Even if you’ve never done either, you can picture each activity and rate how much you’d enjoy it.","The U.S. Department of Labor’s O*NET Interest Profiler asks people to rate activities. Its manual covers scoring, reliability, validity and how the results link to occupations.",<a key="ip" href="https://www.onetcenter.org/reports/IP_Manual.html">O*NET Interest Profiler manual</a>],
    ["How do you describe a work environment?","O*NET Occupational Interest Profiles use the same six categories to describe occupations. Compare your own profile with one of these to identify tasks worth asking about.","One exhibit team might spend much of its time on research, another on coordinating with partners. Use the U.S. profiles as a starting point. Check local listings and ask the team about duties and entry requirements.",<a key="oip" href="https://www.onetcenter.org/reports/OIP.html">O*NET Occupational Interest Profiles report</a>]
  ]} supplement={table} heading="What evidence supports the hexagon?" studies={[
    ["Why represent interests as distances?","6 types","Occupational categories and interest scores","Holland and colleagues found that distances around a hexagon roughly reflected correlations between scales on the Vocational Preference Inventory. Their 1969 report used the model to organize occupations so people could explore related fields.",
    <div key="act"><a href="https://eric.ed.gov/?id=ED031194">ACT Research Report 29</a><small id="holland-reference-1959">{sources[0].source}</small></div>],
    ["Does the same order hold across cultures?","18 countries","76 correlation matrices from international samples","Rounds and Tracey compared results across samples. They found insufficient evidence that the circular order had the same structure across cultures. Check which groups and questionnaires a study included before applying its findings elsewhere.",
    <div key="cross"><a href="#holland-reference-1996">Cross-cultural study reference</a><small id="holland-reference-1996">{sources[2].source}</small></div>]
  ]} note={["Does the hexagon determine your Holland Code?",<>FermatMind ranks your six scores from the 60 activity ratings. Opposite interests can both make your top three. If two scores tie, <a href="#faq-riasec-code">compare all six scores with your three-letter code</a> and try an activity from each tied interest.</>]}/>;
}

function advisingSteps(locale: HollandLocale) {
  const text = hollandChapterText[locale].editorial.advisingSteps;
    return [
    [4, text.readTheIarSampleReport, text.findIAndATiedAt],
    [6, text.compareTwoDesignRoles, text.openTheComparisonAndFindOne],
    [8, text.makeAQuickDraft, text.useTheCampusEquipmentCheckoutDesk],
    [2, text.writeOneQuestionToCheck, text.noteOneChoiceOrChangeYou],
  ] as const;
}

function HollandAdvisingActivity({ locale }: { locale: HollandLocale }) {
  const text = hollandChapterText[locale].editorial.HollandAdvisingActivity;
    const { sample, designCompare, worksheet } = careerResources(locale);
  const steps = advisingSteps(locale);
  return <article id="holland-advising" className={styles.slotSubsection} aria-labelledby="holland-advising-heading">
    <h3 id="holland-advising-heading">{text.a20MinuteClassroomActivityFor}</h3>
    <p>{text.useTheSameFictionalIarReport}</p>
    <div className={styles.classroom} data-holland-advising>
      <div className={styles.timebar} aria-hidden="true">{steps.map(([minutes]) => <span key={minutes} style={{ flex: minutes }}>{minutes}</span>)}</div>
      <HollandScrollRegion labelId="holland-advising-heading" locale={locale}>
        <ol>{steps.map(([minutes, title, instruction]) => <li key={title}>
          <span>{minutes}{text.min}</span><h4>{title}</h4><p>{instruction}</p>
        </li>)}</ol>
      </HollandScrollRegion>
      <div className={styles.links}>
        <ReadMore href={sample}>{text.openTheIarSampleReport}</ReadMore>
        <ReadMore href={designCompare}>{text.openThePreselectedComparison}</ReadMore>
        <ReadMore href={worksheet}>{text.openTheExplorationWorksheet}</ReadMore>
        <Jump href="#holland-workbench">{text.readTheLendingStationBrief}</Jump>
      </div>
    </div>
  </article>;
}

export function HollandOutcomes({ children, locale }: { children: ReactNode; locale: HollandLocale }) {
  if(locale==="zh")return <Application intro={["同样喜欢设计，应该先试哪一项作业？",
    "社团的借还台总有人放错器材。有人想观察同学在哪一步停住，有人想重画说明牌，还有人想换掉托盘。改进同一个地方，调查原因、设计图文和动手制作占的时间可能完全不同。",
    "点选同一份 IAR 样张的六项兴趣，看看怎样用一次借还台改造核对它们。"]}
    charts={[
      {title:"从哪一步开始？",scope:"虚构样张 · 得分前三的兴趣，0–100 分",max:100,rows:[
        ["I 研究",75,"先观察一次误放","请一位同学借还一件器材，记录他在哪一步停下来。你想不想多观察两个人，找出共同原因？"],
        ["A 艺术",75,"换一种表达方式","用图标和短句各做一版说明。请同学说说第一眼看到了什么。你愿意继续修改哪一版？"],
        ["R 现实",70,"亲手搭一个纸托盘","试着调整隔板，让两种器材更容易归位。边缘卡住时，你想不想再裁一遍？"]],
        source:<a href="#holland-deliverables">对照完整六维轮廓</a>},
      {title:"还有哪些工作容易漏掉？",scope:"同一份样张 · 其余三项兴趣，0–100 分",max:100,digits:1,rows:[
        ["S 社会",57.5,"教会第一次来的同学","请同学按你的讲解完成归还。对方还是犹豫时，你愿意换种说法再解释一次吗？"],
        ["E 企业",22.5,"争取一次试用机会","向社团负责人说明改造理由，商量试用时间。你愿不愿意继续协调值班同学？"],
        ["C 常规",0,"逐条核对归还记录","核对编号和借还时间。0 分表示样张中这类活动的兴趣低，做得是否准确可以另外查错。"]],
        source:<a href="#holland-careers">查找六类任务对应的岗位</a>}
    ]} note="研究型和艺术型同为 75 分，都可以先试。现实型只低 5 分，也值得做一份纸模。分数反映对活动的喜好。判断做得好不好，可以分别观察同学能否看懂说明、能否顺利放回器材。"
    topics={[
      ["第一版做得顺利，还想再改吗？","画完说明牌，同学依然把充电线放错了。你想回去看他拿到线后先找了哪个格子，还是立刻把箭头画大？第一次选什么和收到反馈后愿意反复改什么，都值得记下来。",
      "如果你喜欢调查误放原因，却不想反复排版，选课时就要看具体作业。要求做三轮访谈和要求交三版视觉稿，练习的内容差别很大。"],
      ["喜欢一部分任务，能喜欢整个岗位吗？","工业设计和平面设计都可能涉及观察和表达。找两份真实的实习说明，标出需要做纸模、整理素材、与人沟通的地方。哪一项最常出现？",
      "问问带教老师最近一个项目花了多少时间修改作品，多少时间核对文件。一个人愿不愿意留下来，与他怎样评价整份工作也要分开看。"]
    ]} extra={<div className={styles.zhEditorialBody}><h3>工作表现、持续投入和满意度有什么区别？</h3>
      <p>表现看任务完成得怎样，持续投入看是否继续做下去，满意度看本人怎样评价工作。下面两项研究把这些结果分别考察。</p>
      {children}<HollandAdvisingActivity locale={locale}/></div>}
    exercise={["用 8 分钟试一次归还流程","把两支不同颜色的笔当成两件器材。请同伴在没有口头提示的情况下，把笔放回借还台。",
      [["选一件作品","画分区草图，或写一张带图标的归还说明。"],["观察一次","先别提醒，记下对方在哪一步停住。"],["只改一处","换一位同伴再试，记录自己还想改什么。"]],
      "查看观察记录示例","第一位同学先读颜色标签，再看笔的编号。把标签换成编号后，第二位同学直接找到了对应位置。下一轮我想试试编号加色块。",
      "两位同学的习惯也可能不同。要判断标签是否更清楚，还要多试几次。要判断自己的兴趣，可以先记下最想继续做的一步。"]}
    resources={["把试做记录带去选课","带上两张草图和一条使用反馈。对照必修作业，问清每周要反复做哪类任务。",
      [["看借还台简报","选一项交付","#holland-workbench"],["查阅课堂步骤","分配时间","#holland-advising"],["三字代码与并列","比较同分","#faq-riasec-code"]],
      "下次再看一个专业时，先找一份学生作业，试着做其中最常出现的部分。"]}/>;
  if(locale==="zh-TW")return <Application intro={["同樣喜歡設計，該先試做哪一種作業？",
    "社團的器材借還櫃檯常有人放錯東西。有人想觀察同學在哪一步停下來，有人想重畫指示牌，也有人想換掉托盤。改善同一個櫃檯，花在調查原因、設計圖文和動手製作的時間可能很不一樣。",
    "點選同一份 IAR 報告範例中的六型興趣，看看改造借還櫃檯時，你想試試哪些任務。"]}
    charts={[
      {title:"想從哪一步開始？",scope:"虛構範例 · 分數最高的三型興趣，各 0–100 分",max:100,rows:[
        ["I 研究",75,"先觀察一次歸還過程","請一位同學借還一件器材，記下他在哪一步停下來。你會想再觀察兩個人，找出大家放錯位置的共同原因嗎？"],
        ["A 藝術",75,"換個方式說明","分別用圖示和短句做兩版說明。請同學說說第一眼注意到什麼。你會想繼續修改哪一版？"],
        ["R 實作",70,"動手做一個紙托盤","調整隔板，讓兩種器材更容易歸位。如果器材卡在邊緣，你會想重新裁一次嗎？"]],
        source:<a href="#holland-deliverables">對照完整六型興趣分數</a>},
      {title:"還有哪些工作容易忽略？",scope:"同一份範例 · 其餘三型興趣，各 0–100 分",max:100,digits:1,rows:[
        ["S 社會",57.5,"教第一次來的同學歸還器材","請同學照你的說明歸還器材。對方還是猶豫時，你願意換個說法再解釋一次嗎？"],
        ["E 企業",22.5,"爭取試用機會","向社團負責人說明改造的理由，討論試用時間。你願意接著協調值班同學的時間嗎？"],
        ["C 事務",0,"逐筆核對歸還紀錄","核對器材編號和借還時間。0 分表示範例中的人對這類活動興趣低。想知道核對得準不準，可以另外統計錯誤次數。"]],
        source:<a href="#holland-careers">找出六類任務對應的職業</a>}
    ]} note="研究型和藝術型同為 75 分，先試哪一項都可以。實作型只低 5 分，也值得做個紙模型。分數反映你對活動的喜好。要判斷成果好不好，可以觀察同學能否看懂說明、順利把器材放回原位。"
    topics={[
      ["第一版很順利，還想繼續改嗎？","指示牌畫好了，同學卻還是放錯充電線。你想先看他拿到線後找了哪一格，還是立刻把箭頭畫大？一開始選了哪件事、收到回饋後願意反覆修改什麼，都值得記下來。",
      "如果喜歡調查放錯的原因，卻不想反覆調整版面，選課時就要看實際作業。做三輪訪談和交三版設計稿，練習的內容差很多。"],
      ["喜歡其中幾項任務，就會喜歡整份工作嗎？","工業設計和平面設計都可能需要觀察和表達。找兩份實習職缺，標出製作紙模型、整理素材和與人溝通的任務。哪一項最常出現？",
      "問問實習指導老師，上一個專案花了多少時間修改作品、核對檔案。一個人願不願意留下來，和他對整份工作滿不滿意，也要分開看。"]
    ]} extra={<div className={styles.zhEditorialBody}><h3>工作表現、持續投入和滿意度有什麼不同？</h3>
      <p>工作表現看任務完成得如何，持續投入看是否繼續做下去，滿意度看當事人怎麼評價工作。以下兩項統合分析分別探討這些結果。</p>
      {children}<HollandAdvisingActivity locale={locale}/></div>}
    exercise={["用 8 分鐘試走一次歸還流程","把兩支不同顏色的筆當成兩件器材。請同伴把筆放回借還櫃檯，過程中先不要出聲提示。",
      [["選一件作品","畫出分區草圖，或寫一張附圖示的歸還說明。"],["觀察一次","記下對方在哪一步停下來。"],["只改一處","換一位同伴再試，記下自己還想改什麼。"]],
      "查看觀察紀錄範例","第一位同學先讀顏色標籤，再看筆的編號。把標籤換成編號後，第二位同學直接找到對應位置。下一輪我想試試在編號旁加上色塊。",
      "兩位同學的習慣可能不同。想知道標籤是否更清楚，還要多試幾次。想了解自己的興趣，可以先記下最想繼續做的步驟。"]}
    resources={["帶著試做紀錄選課","帶上兩張草圖和一則使用回饋。對照必修課的作業，問清楚每週會反覆做哪些任務。",
      [["借還櫃檯需求","選一件作品","#holland-workbench"],["課堂活動步驟","分配時間","#holland-advising"],["何倫碼與同分","比較並列項目","#faq-riasec-code"]],
      "下次研究另一個科系時，先找一份學生作業，試做其中最常出現的部分。"]}/>;
  return <Application intro={["You like design. Which assignment would you try first?",
    "Students keep returning equipment to the wrong spot at a campus checkout desk. One volunteer wants to watch where people hesitate. Another wants to redesign the sign. A third wants to build a better tray. The same project can involve very different amounts of research, visual design and hands-on work.",
    "Select any of the six interests in the sample IAR report to try a task at the checkout desk."]}
    charts={[
      {title:"Where would you start?",scope:"Fictional report · top three interests, each scored from 0 to 100",max:100,rows:[
        ["I · Study",75,"Watch someone return an item","Ask a student to check out and return a piece of equipment. Note where they pause. Would you watch two more people to see whether they get stuck in the same place?"],
        ["A · Design",75,"Try another way to explain it","Make one sign with icons and another with short instructions. Ask students what they notice first. Which version would you want to refine?"],
        ["R · Build",70,"Make a paper tray","Adjust the dividers so two kinds of equipment are easy to put away. If an edge catches, would you cut another piece and try again?"]],
        source:<a href="#holland-deliverables">Compare all six interest scores</a>},
      {title:"What else needs doing?",scope:"Same report · remaining three interests, each scored from 0 to 100",max:100,digits:1,rows:[
        ["S · Teach",57.5,"Guide a first-time visitor","Talk a student through a return. If they still hesitate, would you enjoy finding a different way to explain the steps?"],
        ["E · Pitch",22.5,"Get approval for a trial","Explain the redesign to the club president and agree on a trial period. Would you also want to coordinate the volunteers on duty?"],
        ["C · Check",0,"Check the return log","Match each item number with its checkout and return times. A zero here means little interest in this task. Count errors separately to assess accuracy."]],
        source:<a href="#holland-careers">Explore jobs that involve each kind of task</a>}
    ]} note="Investigative and Artistic both score 75, so either is a good starting point. Realistic is just five points lower. Try a paper model too. The scores describe preferences. To judge the work, watch whether students understand the sign and put equipment back correctly."
    topics={[
      ["Would you revise your first draft?","You finish the sign, but a student still puts a charging cable in the wrong slot. Would you watch which slot they look for first or reach for a pen to make the arrow bigger? Note both your first choice and what you want to keep working on after feedback.",
      "If you enjoy investigating mistakes but tire of revising layouts, look at actual course assignments. Three rounds of interviews give you very different practice from three versions of a design."],
      ["Will you like the whole job?","Industrial and graphic design can both involve observation and visual communication. Find an internship posting for each. Mark where you’d build models, organize files or talk with people. Which task comes up most?",
      "Ask a supervisor how much time the last project took to revise and how much went into checking files. Whether someone stays in a job and how satisfied they feel about it are separate questions."]
    ]} extra={<div className={styles.zhEditorialBody}><h3>How do performance, persistence and satisfaction differ?</h3>
      <p>Performance describes how well you do a task. Persistence is whether you keep doing it. Satisfaction reflects how you feel about the job overall. These two meta-analyses examined different outcomes.</p>
      {children}<HollandAdvisingActivity locale={locale}/></div>}
    exercise={["Try an eight-minute equipment return","Use two different-colored pens as stand-ins for equipment. Ask a partner to return them to the desk without verbal instructions.",
      [["Make a draft","Sketch a divided tray or draw a return sign with icons."],["Observe","Resist the urge to help. Note where your partner pauses."],["Change one thing","Ask another person to try it. What would you still like to change?"]],
      "See a sample observation","The first student read the color labels, then checked the numbers on the pens. I replaced the labels with numbers. The second student found the right slot immediately. Next I’d like to put a color block beside each number.",
      "The two students may have different habits. You’d need more trials to know whether the labels are clearer. To explore your interests, note which step you most want to repeat."]}
    resources={["Use your notes to choose a course","Bring two sketches and one piece of feedback. Ask which tasks you’ll repeat each week in required courses.",
      [["Checkout desk brief","Pick a task","#holland-workbench"],["Classroom activity","Plan your time","#holland-advising"],["Holland Code ties","Compare scores","#faq-riasec-code"]],
      "Next time you explore a major, find a student assignment and try the part you’d do most often."]}/>;
}
