import { displayNavigationPath } from "@/lib/i18n/traditionalRoutes";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import { loadTraditionalAssessmentText } from "@/lib/tests/traditionalAssessmentDisplay";
import { TrackedEntryCtaLink } from "@/components/analytics/TrackedEntryCtaLink";
import { CAREER_ASSESSMENT_LANDING_PATH } from "@/lib/career/assessmentEntry";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb/Breadcrumb";
import { CAREER_EXPLORATION_PILOT, CAREER_INTEREST_PILOTS, careerExplorationPilotPath } from "@/lib/career/explorationPilot";
import { releasedCareerInterestEntries } from "@/lib/career/interestRelease";
import { Container } from "@/components/layout/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { resolveLocale } from "@/lib/i18n/getDict";
import { localizedPath, type Locale } from "@/lib/i18n/locales";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd } from "@/lib/seo/generateSchema";
import { buildPageMetadata } from "@/lib/seo/metadata";

import { OfficialCareerToolLink } from "./OfficialCareerToolLink";

type Copy = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  mapTitle: string;
  assessmentMap: Array<{ goal: string; test: string; path: string }>;
  comparisonTitle: string;
  comparisonColumns: string[];
  comparison: Array<{ subject: string; holland: string; career: string; ai: string; mbti: string; bigFive: string }>;
  comparisonNote: string;
  comparisonReading: Array<{ title: string; href: string }>;
  scopeTitle: string;
  scope: Array<{ title: string; body: string }>;
  nextTitle: string;
  next: Array<{ title: string; body: string; href: string }>;
  faqTitle: string;
  faq: Array<{ question: string; answer: string }>;
};

const COPY = {
  zh: {
    title: "职业探索工具怎么选：霍兰德、职业规划测试、AI 与 MBTI 对照",
    description: "比较霍兰德、职业规划测试、AI 职业替代、MBTI 与大五五种工具的用途与边界。已有兴趣代码，可直接查对应职业的日常任务和相近组合。",
    h1: "比较职业探索工具，按兴趣代码查工作任务",
    intro: "从你要做的决定出发，比较五种工具各自能提供什么。已有兴趣代码，可以直接查相关职业的日常工作任务。",
    mapTitle: "按问题选择测评",
    assessmentMap: [
      { goal: "想看喜欢的工作活动", test: "霍兰德职业兴趣测试（60 题）", path: "/tests/holland-career-interest-test-riasec" },
      { goal: "转行或选岗，要核对工时、收入和工作方式", test: "职业规划与工作方式测评（94 题）", path: CAREER_ASSESSMENT_LANDING_PATH },
      { goal: "想判断具体工作任务会不会被 AI 影响", test: "AI 职业替代测试（最多 16 题）", path: "/tests/will-ai-replace-my-job" },
      { goal: "想反思如何沟通与协作", test: "MBTI 偏好测试", path: "/tests/mbti-personality-test-16-personality-types" },
      { goal: "想观察连续行为特质", test: "大五人格测试", path: "/tests/big-five-personality-test-ocean-model" },
    ],
    comparisonTitle: "五种测试的结果与边界",
    comparisonColumns: ["比较项目", "霍兰德 60 题", "职业规划 94 题", "AI 职业替代", "MBTI 风格偏好", "大五连续特质"],
    comparison: [
      { subject: "主要问题", holland: "更愿意投入哪些日常工作活动？", career: "转行或选岗时，我如何取舍工作方式、工时和收入稳定性？", ai: "日常工作任务中，哪些步骤可让 AI 协助，哪些仍需自己把关？", mbti: "我倾向怎样沟通和协作？", bigFive: "我的行为倾向在五个维度上如何分布？" },
      { subject: "结果形式", holland: "六维兴趣分布与有序三字代码。", career: "42 题职业兴趣、20 题工作方式、24 题工作条件、8 题当前处境。当前处境题不计入特质分。", ai: "按任务估算工时，看任务暴露与仍需人负责的环节；不是个人失业概率预测。", mbti: "偏好维度与类型解释。", bigFive: "五个连续维度及其解释。" },
      { subject: "实际核对", holland: "从喜欢的活动里选一个可以试做的真实任务。", career: "访谈核实岗位分工、班次、收入构成和通勤范围。", ai: "拿结果对照岗位真实任务清单，挑一项与主管确认。", mbti: "回看一次沟通或分工失灵，找一条可调整的做法。", bigFive: "比较不同情境中的具体行为和反例。" },
      { subject: "不能回答", holland: "不能证明技能、资格或职业成功率。", career: "不能预报实际工时或薪酬，也不能证明岗位胜任力。", ai: "不能承诺替代比例或预测个人失业概率，也不能代替职业决策。", mbti: "不能代替职业兴趣和能力评估。", bigFive: "不能换算成兴趣代码或用来判定录用。" },
    ],
    comparisonNote: "按当前问题选一项即可。费马 MBTI 风格题本用于偏好反思，属于本站自编工具。职业决策要回到实际岗位证据。",
    comparisonReading: [
      { title: "MBTI 和霍兰德结果不一致时，怎样继续探索", href: "/articles/mbti-vs-holland-career-choice" },
      { title: "为什么大五特质不能换成 RIASEC 兴趣代码", href: "/articles/big-five-vs-riasec-personality-traits-and-career-interests" },
    ],
    scopeTitle: "比较前先分清兴趣、能力和条件",
    scope: [
      { title: "我喜欢做什么？", body: "职业兴趣测评帮助整理你愿意投入的活动与工作环境，不能直接判断你已经具备哪些技能。" },
      { title: "我能完成什么？", body: "结合课程、作品、项目经历和实际任务表现判断能力，不能用兴趣分数代替能力证据。" },
      { title: "这份工作符合我的条件吗？", body: "继续核对价值取舍、教育与资格要求、工作条件和现实机会。一次测试不能替你决定职业。" },
    ],
    nextTitle: "按你的下一步使用结果",
    next: [
      { title: "读懂六维兴趣与三字代码", body: "保留完整分布和分数差距；方向接近时，一起探索，不必强选唯一类型。", href: "/articles/riasec-holland-career-interest-test-explained" },
      { title: "了解职业与真实工作任务", body: "从职业中心继续查找工作内容和探索路径，结合入行条件形成候选方向。", href: "/career" },
      { title: "制定职业探索行动", body: "阅读职业路径指南，用小项目、访谈或课程体验补充判断依据。", href: "/career/guides" },
      { title: "下载结果解读与职业探索 PDF 工作表", body: "免费预览和打印兴趣记录与行动计划；这不是量表题本或个人报告。", href: "/career/interest-worksheet" },
      { title: "核对工作方式、工作条件与选专业／转行", body: "用 11 道面试问题与选专业、转行、求职清单核对岗位条件；按霍兰德、职业规划测试、AI 与 MBTI 的分工选用。", href: "/learn/career-planning/work-style-conditions-field-guide" },
    ],
    faqTitle: "选择工具与查代码常见问题",
    faq: [
      { question: "兴趣、工作方式和能力问题该选哪种工具？", answer: "只想整理喜欢的活动，可以看霍兰德 60 题。同时在意工作方式、工时和收入条件，可以看职业规划 94 题。想判断具体任务会不会被 AI 影响，用 AI 职业替代测试；沟通偏好和连续行为特质分别看 MBTI 和大五。能力要用实际任务和作品核对。" },
      { question: "已经有兴趣代码，下一步怎么查？", answer: "从兴趣代码目录找同码和相近组合，比较职业的日常活动。分数接近时可以保留多个方向。" },
      { question: "怎样用结果缩小职业候选？", answer: "先找两三个候选职业，核对工作任务、资格、工时和收入条件，再挑一件真实任务试做。" },
    ],
  },
  en: {
    title: "Career Exploration Tools Compared: Holland, Career Planning, AI & MBTI",
    description: "Compare what five tools measure and how to use each result. If you have an interest code, browse related occupations and their daily tasks.",
    h1: "Compare career exploration tools and browse interest codes",
    intro: "Compare what each of the five tools can tell you about your next career decision. If you already have an interest code, go straight to related occupations and their daily tasks.",
    mapTitle: "Choose by the question you want to answer",
    assessmentMap: [
      { goal: "Which daily tasks do I enjoy?", test: "Holland Code interest assessment (60 questions)", path: "/tests/holland-career-interest-test-riasec" },
      { goal: "Changing jobs? Check work style, hours and income needs", test: "Career Planning & Work Style (94 questions)", path: CAREER_ASSESSMENT_LANDING_PATH },
      { goal: "Will AI affect specific tasks in my job?", test: "AI job impact test (up to 16 questions)", path: "/tests/will-ai-replace-my-job" },
      { goal: "How do I prefer to communicate and collaborate?", test: "MBTI-style preference test", path: "/tests/mbti-personality-test-16-personality-types" },
      { goal: "How do my traits vary across five dimensions?", test: "Big Five personality test", path: "/tests/big-five-personality-test-ocean-model" },
    ],
    comparisonTitle: "What the five tools can tell you",
    comparisonColumns: ["Comparison", "Holland Code (60)", "Career Planning (94)", "AI job impact (up to 16)", "MBTI-style preferences", "Big Five traits"],
    comparison: [
      { subject: "Main question", holland: "Which daily work activities would I enjoy?", career: "What trade-offs matter when I compare new roles, hours and income needs?", ai: "Which daily tasks could AI assist with, and which still need human judgment?", mbti: "How do I prefer to communicate and collaborate?", bigFive: "How do my tendencies vary across five dimensions?" },
      { subject: "Results", holland: "Six interest scores and an ordered three-letter code.", career: "42 vocational interests, 20 work style, 24 work conditions and 8 current context questions. Current context responses do not contribute to trait scores.", ai: "Task-level exposure with estimated task hours and the human control points that remain. It is not a personal unemployment probability forecast.", mbti: "Preference dimensions and type explanations.", bigFive: "Five continuous trait dimensions and explanations." },
      { subject: "Check against experience", holland: "Try a task from a role you want to explore.", career: "Ask employers or jobholders about shifts, income structure, responsibilities and commute.", ai: "Compare the result with the real task list for the role and confirm one task with a supervisor.", mbti: "Review a communication breakdown and try a different approach.", bigFive: "Compare your specific actions across situations and look for exceptions." },
      { subject: "Limits", holland: "Cannot establish skills, qualifications or career success rates.", career: "Cannot forecast your hours or salary, or determine job competence.", ai: "Cannot promise a replacement ratio or predict personal unemployment probability, and does not make the career decision for you.", mbti: "Does not measure occupational interests or skills.", bigFive: "Scores do not convert to interest codes or support hiring decisions." },
    ],
    comparisonNote: "Choose one tool for your current question. FermatMind’s MBTI-style questionnaire is an independent tool for preference reflection. Check real job evidence before making a career decision.",
    comparisonReading: [
      { title: "How to explore different MBTI and Holland results", href: "/articles/mbti-vs-holland-code-career-choice" },
      { title: "Why Big Five traits cannot become a RIASEC code", href: "/articles/big-five-vs-riasec-personality-traits-and-career-interests" },
    ],
    scopeTitle: "Separate interests, skills and work conditions",
    scope: [
      { title: "What do I enjoy doing?", body: "An interest assessment organizes activities and work environments you would like to explore. It does not establish the skills you already have." },
      { title: "What can I do?", body: "Use coursework, portfolios, projects and performance on real tasks to assess skills. Interest scores cannot replace evidence of capability." },
      { title: "Does the work fit my circumstances?", body: "Check values, education and qualification requirements, working conditions and opportunities. One test cannot choose a career for you." },
    ],
    nextTitle: "Use the results to plan your next step",
    next: [
      { title: "Read your six interests and Holland Code", body: "Keep the full profile and score differences in view. Explore close interests together rather than forcing one type.", href: "/articles/what-is-riasec-holland-code-career-interest-test" },
      { title: "Explore careers and real work activities", body: "Use the career center to continue exploring work and entry requirements, then build a shortlist.", href: "/career" },
      { title: "Plan your next exploration step", body: "Use career guides to plan a small project, conversation or course experience that adds practical evidence.", href: "/career/guides" },
      { title: "Download the results and career exploration PDF worksheet", body: "Preview and print interest notes and an action plan for free. Not a questionnaire or personal report.", href: "/career/interest-worksheet" },
      { title: "Check work style, work conditions, majors and career change", body: "Use 11 final-round interview questions plus checklists for choosing a major, changing careers and comparing offers; compare the Holland Code test, career planning test, AI job assessment and MBTI.", href: "/learn/career-planning/work-style-conditions-field-guide" },
    ],
    faqTitle: "Questions about choosing tools and browsing codes",
    faq: [
      { question: "Which tool should I use for interests, work style or skills?", answer: "Use Holland 60 for activities you enjoy, or Career Planning 94 to consider work style, hours and income alongside interests. Use the AI job impact test to examine how specific tasks may be affected, MBTI-style preferences for collaboration and Big Five for traits. Check skills against actual work and work samples." },
      { question: "How do I look up an interest code I already have?", answer: "Browse the interest code directory for the same code and related combinations. Compare daily work tasks and keep several directions open if your interest scores are close." },
      { question: "How can I use the results to narrow my career options?", answer: "Shortlist two or three roles, check their tasks, qualifications, hours and income conditions, and try one real task." },
    ],
  },
} satisfies Record<Locale, Copy>;

type PageProps = { params: Promise<{ locale: string }> };

function translateCareerTestsCopy<T>(value: T, translate: (text: string) => string): T {
  if (typeof value === "string") return translate(value) as T;
  if (Array.isArray(value)) return value.map(item => translateCareerTestsCopy(item, translate)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateCareerTestsCopy(item, translate)])) as T;
  }
  return value;
}

const TAIWAN_SELECTION = {
  title: "職涯探索工具怎麼選：霍蘭德、職涯規劃測驗、AI 與 MBTI 對照",
  description: "比較霍蘭德、職涯規劃測驗、AI 職業取代、MBTI 與大五五種工具的用途與限制。手上已有興趣代碼，可直接查相關職業與日常工作任務。",
  h1: "比較職涯探索工具，依興趣代碼查工作任務",
  intro: "先想想眼前要做的職涯決定，再比較五種工具各自能提供什麼。已有興趣代碼，可以直接查相關職業的日常工作任務。",
  mapTitle: "依你的問題選測驗",
  assessmentMap: [
    { goal: "想知道喜歡哪些日常工作", test: "霍蘭德職業興趣測驗（60 題）", path: "/tests/holland-career-interest-test-riasec" },
    { goal: "正在轉職，想看工作方式、工時與收入條件", test: "職涯規劃與工作方式測驗（94 題）", path: CAREER_ASSESSMENT_LANDING_PATH },
    { goal: "想判斷具體工作任務會不會被 AI 影響", test: "AI 職業取代測驗（最多 16 題）", path: "/tests/will-ai-replace-my-job" },
    { goal: "想回看自己怎麼溝通和合作", test: "MBTI 偏好測驗", path: "/tests/mbti-personality-test-16-personality-types" },
    { goal: "想看五項連續行為特質", test: "大五人格測驗", path: "/tests/big-five-personality-test-ocean-model" },
  ],
  comparisonTitle: "五種測驗的結果、用法與限制",
  comparisonColumns: ["比較項目", "霍蘭德 60 題", "職涯規劃 94 題", "AI 職業取代", "MBTI 風格偏好", "大五連續特質"],
  comparison: [
    { subject: "主要問題", holland: "我想投入哪些日常工作？", career: "轉職或挑職缺時，怎麼衡量工作方式、工時與收入穩定性？", ai: "日常任務中，哪些步驟可讓 AI 協助，哪些仍需自己把關？", mbti: "我平常傾向怎麼溝通和合作？", bigFive: "我的行為傾向在五項特質上如何分布？" },
    { subject: "結果形式", holland: "六項興趣分數與依序排列的三碼。", career: "42 題職業興趣、20 題工作方式、24 題工作條件、8 題當前處境。處境題不計入特質分。", ai: "按任務估算工時，看任務暴露與仍需人負責的環節；不是個人失業機率預測。", mbti: "偏好向度與類型說明。", bigFive: "五項連續特質及各項說明。" },
    { subject: "實際查核", holland: "選一件你想做的日常任務，找機會試做。", career: "向在職者確認分工、排班、收入結構與通勤範圍。", ai: "拿結果對照職缺的真實任務清單，挑一項與主管確認。", mbti: "回想一次合作卡住的情況，挑一種做法調整。", bigFive: "比較不同場合的行為，找出例外。" },
    { subject: "使用限制", holland: "無法證明技能、資格或職涯成功率。", career: "無法預測實際工時或薪資，也不能判定職務勝任能力。", ai: "不能承諾替代比例或預測個人失業機率，也不能代替職涯決定。", mbti: "無法取代職業興趣或能力評估。", bigFive: "無法換算成興趣代碼，也不能用來決定錄取。" },
  ],
  comparisonNote: "依眼前的問題選一種即可。費馬自編的 MBTI 風格題本用於偏好反思。作職涯決定前，還要查核職缺資訊與實際任務。",
  scopeTitle: "比較前先分清興趣、能力與工作條件",
  nextTitle: "依下一步使用結果",
  next: [
    { title: "讀懂六項興趣與三字代碼", body: "保留完整分布與分數差距；方向接近時，一起探索，不必強選唯一類型。", href: "/articles/riasec-holland-career-interest-test-explained" },
    { title: "了解職業與真實工作任務", body: "從職涯中心繼續查找工作內容和探索路徑，結合入行條件形成候選方向。", href: "/career" },
    { title: "制定職涯探索行動", body: "閱讀職涯路徑指南，用小專案、訪談或課程體驗補充判斷依據。", href: "/career/guides" },
    { title: "下載結果解讀與職涯探索 PDF 工作表", body: "免費預覽與列印興趣紀錄與行動計畫；這不是量表題本或個人報告。", href: "/career/interest-worksheet" },
    { title: "核對工作方式、工作條件與選科系／轉職", body: "用 11 道面試問題與選科系、轉職、求職清單核對職缺條件；依霍蘭德、職涯規劃測驗、AI 與 MBTI 的分工選用。", href: "/learn/career-planning/work-style-conditions-field-guide" },
  ],
  faqTitle: "選工具與查興趣代碼的常見問題",
  faq: [
    { question: "想了解興趣、工作方式或能力，該用哪種工具？", answer: "想整理喜歡的活動，可以看霍蘭德 60 題。還想一起考量工作方式、工時與收入，可以看職涯規劃 94 題。想判斷具體任務會不會被 AI 影響，用 AI 職業取代測驗；想了解溝通習慣或連續特質，可分別參考 MBTI 與大五。能力要用實作與作品查核。" },
    { question: "已有興趣代碼，下一步怎麼查？", answer: "從興趣代碼索引找相同或相近的組合，比較職業的日常任務。分數接近時，可以保留幾個方向一起探索。" },
    { question: "怎麼用結果縮小職涯選項？", answer: "先挑兩三個職業，確認工作任務、資格、工時與收入條件，再選一項實際任務試做。" },
  ],
} satisfies Partial<Copy>;

async function readCareerTestsCopy(params: PageProps["params"]) {
  const displayLocale = (await params).locale;
  const traditional = displayLocale === "zh-TW";
  const locale = traditional ? "zh" : resolveLocale(displayLocale);
  const translateTraditional = traditional ? await loadTraditionalAssessmentText() : null;
  const translate = (text: string) => translateTraditional ? translateTraditional(text).replaceAll("程式碼", "代碼") : text;
  const copy = traditional ? { ...translateCareerTestsCopy(COPY[locale], translate), ...TAIWAN_SELECTION } : COPY[locale];
  if (traditional) {
    const [interestGuide, ...otherSteps] = copy.next;
    copy.next = [{ ...interestGuide, title: "讀懂六項興趣與三字代碼" }, ...otherSteps];
  }
  return { locale, traditional, translate, copy };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, traditional, copy } = await readCareerTestsCopy(params);
  if (traditional) return traditionalSearchMetadata("/zh-TW/career/tests", {
    title: copy.title, description: copy.description, alternates: { canonical: "/zh-TW/career/tests" },
    robots: { index: false, follow: true },
  });
  return buildPageMetadata({
    locale,
    pathname: localizedPath("/career/tests", locale),
    title: copy.title,
    description: copy.description,
    alternatesByLocale: {
      en: "/en/career/tests",
      zh: "/zh/career/tests",
      xDefault: "/en/career/tests",
    },
  });
}

export default async function CareerTestsPage({ params }: PageProps) {
  const { locale, traditional, translate, copy } = await readCareerTestsCopy(params);
  const withLocale = (path: string) => traditional
    ? (path.startsWith("/learn/career-planning/") ? `/zh-TW${path}` : displayNavigationPath(path, "zh-TW"))
    : localizedPath(path, locale);
  const canonicalPath = withLocale("/career/tests");
  const breadcrumbs = [
    { name: traditional ? "首頁" : locale === "zh" ? "首页" : "Home", path: withLocale("/") },
    { name: traditional ? "職涯" : locale === "zh" ? "职业" : "Career", path: withLocale("/career") },
    { name: traditional ? "職涯探索工具" : locale === "zh" ? "职业探索工具" : "Career exploration tools", path: canonicalPath },
  ];

  const { "@context": context, ...collection } = buildCollectionPageJsonLd({
    path: canonicalPath, title: copy.title, description: copy.description, locale,
  });
  const breadcrumb = buildBreadcrumbJsonLd(breadcrumbs);

  return (
    <>
    <Container as="main" className="space-y-5 py-5 md:space-y-8 md:py-12">
      <JsonLd id="career-tests-graph" data={{
        "@context": context,
        "@graph": [{ ...collection, inLanguage: traditional ? "zh-TW" : collection.inLanguage }, {
          "@type": breadcrumb["@type"], itemListElement: breadcrumb.itemListElement,
        }],
      }} />
      <Breadcrumb items={breadcrumbs.map((item, index) => ({
        label: item.name, href: index < breadcrumbs.length - 1 ? item.path : undefined,
      }))} />

      <header className="mx-auto max-w-4xl space-y-3" data-testid="career-tests-hero">
        <h1 className="m-0 text-[26px] font-semibold leading-tight tracking-tight text-slate-950 md:text-5xl">{copy.h1}</h1>
        <p className="m-0 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">{copy.intro}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-1">
          <a href="#career-tests-comparison" data-first-cta className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
            {traditional ? "比較五種工具" : locale === "zh" ? "比较五种工具" : "Compare the five tools"}
          </a>
          <a href="#career-interest-pilot-links" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
            {traditional ? "查興趣代碼" : locale === "zh" ? "查兴趣代码" : "Browse interest codes"}
          </a>
        </div>
      </header>

      <section aria-label={copy.mapTitle} className="mx-auto grid max-w-4xl grid-cols-2 gap-2 lg:grid-cols-5" data-testid="career-tests-selection-map">
        {copy.assessmentMap.map((item) => (
          <div key={item.path} className="space-y-1 rounded-xl border border-slate-200 bg-white p-2 sm:p-4">
            <h2 className="m-0 text-sm font-semibold leading-snug">{item.goal}</h2>
            {item.path === "/tests/holland-career-interest-test-riasec" && locale === "zh" ? (
              <TrackedEntryCtaLink href={withLocale(item.path)} eventName="continue_exploration"
                eventProperties={{ locale, entry_surface: "career_tests", source_page_type: "career_tests", target_action: "open_riasec_test", test_slug: "holland-career-interest-test-riasec" }}
                className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4" data-testid="career-tests-primary-cta">{item.test}</TrackedEntryCtaLink>
            ) : <Link href={withLocale(item.path)}
              data-testid={item.path === "/tests/holland-career-interest-test-riasec" ? "career-tests-primary-cta" : undefined}
              className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">{item.test}</Link>}
          </div>
        ))}
      </section>

      {locale === "zh" ? (
        <p className="mx-auto max-w-4xl text-sm leading-6 text-slate-700">
          {translate("已经有候选方向？")}<Link href={withLocale("/career")} className="underline underline-offset-4">{translate("到职业库查工作职责和入行条件")}</Link>{translate("，也可以先看")}
          <Link prefetch={false} href={withLocale("/career/jobs/accountants-and-auditors")} className="underline underline-offset-4">{translate("会计与审计的实际任务")}</Link>。
        </p>
      ) : null}

      <section aria-labelledby="career-tests-comparison" className="mx-auto max-w-4xl space-y-4">
        <h2 id="career-tests-comparison" className="m-0 text-2xl font-semibold">{copy.comparisonTitle}</h2>
        <div role="region" aria-label={copy.comparisonTitle} tabIndex={0} className="overflow-x-auto focus-visible:outline focus-visible:outline-2">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm" data-testid="career-tests-holland-mbti-comparison">
            <caption className="sr-only">{copy.comparisonTitle}</caption>
            <thead><tr>{copy.comparisonColumns.map((column, index) => <th key={column} scope="col"
              className={`border-b border-slate-300 p-3 font-semibold ${index === 0 ? "whitespace-nowrap" : "min-w-[140px]"}`}>{column}</th>)}</tr></thead>
            <tbody>{copy.comparison.map(item => <tr key={item.subject}>
              <th scope="row" className="whitespace-nowrap border-b border-slate-200 p-3 align-top font-medium">{item.subject}</th>
              <td className="border-b border-slate-200 p-3 align-top text-slate-600">{item.holland}</td>
              <td className="border-b border-slate-200 p-3 align-top text-slate-600">{item.career}</td>
              <td className="border-b border-slate-200 p-3 align-top text-slate-600">{item.ai}</td>
              <td className="border-b border-slate-200 p-3 align-top text-slate-600">{item.mbti}</td>
              <td className="border-b border-slate-200 p-3 align-top text-slate-600">{item.bigFive}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <p className="m-0 text-sm leading-7 text-slate-600">{copy.comparisonNote}</p>
        <p className="m-0 text-sm leading-7 text-slate-600">
          {traditional ? (
            <Link href={withLocale("/articles/riasec-holland-career-interest-test-explained#article-body-markdown-block-14")} className="underline underline-offset-4">
              看何倫碼實例：用兩個職務核對日常任務
            </Link>
          ) : (
            <Link href={withLocale("/datasets/occupations/method")} className="underline underline-offset-4">
              {locale === "zh" ? "了解如何用测评结果核对实际职业任务" : "See how to use assessment results to check real job tasks"}
            </Link>
          )}
        </p>
        <ul className="m-0 list-disc space-y-3 pl-5" data-testid="career-tests-comparison-reading">
          {copy.comparisonReading.map(item => <li key={item.href}><Link href={withLocale(item.href)} className="text-sm underline underline-offset-4">{item.title}</Link></li>)}
        </ul>
      </section>

      <section aria-labelledby="career-tests-scope" className="mx-auto max-w-4xl space-y-6">
        <h2 id="career-tests-scope" className="m-0 text-2xl font-semibold">{copy.scopeTitle}</h2>
        <dl className="m-0 grid gap-6 md:grid-cols-3">
          {copy.scope.map((item) => (
            <div key={item.title}>
              <dt className="font-semibold text-slate-950">{item.title}</dt>
              <dd className="m-0 mt-2 text-sm leading-6 text-slate-600">{item.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="career-code-samples" className="mx-auto max-w-4xl space-y-4" data-testid="career-code-samples">
        <h2 id="career-code-samples" className="m-0 text-2xl font-semibold">{traditional ? "從三碼興趣組合開始探索工作任務" : locale === "zh" ? "从三字代码走到一次真实任务探索" : "Turn a three-letter code into a task to explore"}</h2>
        <p className="m-0 text-sm leading-7 text-slate-600">{translate(locale === "zh" ? "三个样本分别比较检修、设计和帮助学习中的活动。职业按任务选作探索示例，保留完整六维，不是个人匹配排名。" : "Compare activities in repair, design, and helping people learn. Occupations illustrate tasks to explore; keep your full six-interest profile rather than treating these as a personal fit ranking.")}</p>
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {[
            { code: "RIC", slug: "ric-holland-code-career-exploration", zh: "实作、诊断与记录", en: "Hands-on work, diagnosis, and records" },
            { code: "IAR", slug: "iar-holland-code-career-exploration", zh: "研究、设计与制作", en: "Research, design, and making" },
            { code: "SAE", slug: "sae-holland-code-career-exploration", zh: "帮助学习、表达与倡议", en: "Helping people learn, expression, and advocacy" },
          ].map(sample => <li key={sample.code}>
            <Link href={withLocale(`/articles/${sample.slug}`)} className="block h-full rounded-2xl border border-slate-200 p-5 text-sm leading-6 underline underline-offset-4 hover:border-slate-400 focus-visible:outline focus-visible:outline-2">
              <span className="block text-lg font-semibold">{sample.code}</span>
              {translate(sample[locale])}
            </Link>
          </li>)}
        </ul>
      </section>

      <section aria-labelledby="career-interest-pilot-links" className="mx-auto max-w-4xl space-y-3">
        <h2 id="career-interest-pilot-links" className="m-0 text-2xl font-semibold">
          {traditional ? "依興趣代碼查工作任務" : locale === "zh" ? "比较同码与相近兴趣的工作任务" : "Compare work tasks across related interest codes"}
        </h2>
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          {CAREER_INTEREST_PILOTS.map((code) => (
            <li key={code}>
              <Link className="inline-flex min-h-11 items-center font-medium text-[var(--fm-accent)] underline underline-offset-4" href={traditional ? displayNavigationPath(careerExplorationPilotPath(locale, code), "zh-TW") : careerExplorationPilotPath(locale, code)}>
                {translate(CAREER_EXPLORATION_PILOT[code].copy[locale].title)}
              </Link>
            </li>
          ))}
          {releasedCareerInterestEntries().filter((entry) => entry.locale === locale).map(({ path, title }) => (
            <li key={path}>
              <Link className="inline-flex min-h-11 items-center font-medium text-[var(--fm-accent)] underline underline-offset-4" href={traditional ? displayNavigationPath(path, "zh-TW") : path}>
                {translate(title)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {locale === "en" ? (
        <>
          <section
            aria-labelledby="career-tests-onsite-next-steps-heading"
            className="mx-auto max-w-4xl space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5"
            data-testid="career-tests-onsite-next-steps"
          >
            <h2 id="career-tests-onsite-next-steps-heading" className="m-0 text-lg font-semibold text-slate-950">
              Try your next step on FermatMind before external directories
            </h2>
            <p className="m-0 text-sm leading-6 text-slate-600">
              Read how six RIASEC interests work, compare two occupations side by side, or try a short task in the free exploration worksheet.
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-sm font-medium">
              <li>
                <Link href={withLocale("/articles/what-is-riasec-holland-code-career-interest-test")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--fm-accent)]">
                  Read the RIASEC &amp; Holland Code guide
                </Link>
              </li>
              <li>
                <Link href={withLocale("/career/compare")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--fm-accent)]">
                  Compare two occupations side by side
                </Link>
              </li>
              <li>
                <Link href={withLocale("/career/interest-worksheet#my-worksheet")} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[var(--fm-accent)]">
                  Try the interest exploration worksheet
                </Link>
              </li>
            </ul>
          </section>
          <section aria-labelledby="career-tools-next-step" className="mx-auto max-w-4xl space-y-6" data-testid="career-tools-next-step">
          <h2 id="career-tools-next-step" className="m-0 text-2xl font-semibold">Which tool should I use for my next step?</h2>
          <p className="m-0 text-sm leading-7 text-slate-600">Start with the question you need to answer. You can explore interests here, then use official resources to check work and training in the place where you plan to work.</p>
          <ol className="m-0 list-decimal space-y-6 pl-6">
            <li className="pl-1">
              <h3 className="m-0 text-lg font-semibold">Find work activities you want to explore</h3>
              <p className="m-0 mt-2 text-sm leading-7 text-slate-600">Use the comparison above to choose a tool. For a US-specific resource, the O*NET Interest Profiler links interests to occupations in the US O*NET system. Its scores are not interchangeable with FermatMind results.</p>
              <OfficialCareerToolLink href="https://onetinterestprofiler.org/" resourceKey="onet_interest_profiler" className="mt-2 inline-block text-sm underline underline-offset-4">O*NET Interest Profiler — external site</OfficialCareerToolLink>
            </li>
            <li className="pl-1">
              <h3 className="m-0 text-lg font-semibold">Check job tasks and entry routes where you plan to work</h3>
              <p className="m-0 mt-2 text-sm leading-7 text-slate-600">For US occupations, My Next Move uses O*NET information to help you explore work and preparation. O*NET OnLine provides more detailed occupational information; it is not itself an interest test. For England, the National Careers Service website offers career profiles and a course search. Check current entry requirements with the relevant provider or professional body.</p>
              <ul className="m-0 mt-2 list-disc space-y-2 pl-5 text-sm">
                <li><OfficialCareerToolLink href="https://www.mynextmove.org/" resourceKey="mynextmove" className="underline underline-offset-4">My Next Move — external US career information</OfficialCareerToolLink></li>
                <li><OfficialCareerToolLink href="https://www.onetonline.org/" resourceKey="onet_online" className="underline underline-offset-4">O*NET OnLine — external US occupation database</OfficialCareerToolLink></li>
                <li><OfficialCareerToolLink href="https://nationalcareers.service.gov.uk/explore-careers" resourceKey="england_profiles" className="underline underline-offset-4">National Careers Service career profiles — external site, England</OfficialCareerToolLink></li>
                <li><OfficialCareerToolLink href="https://nationalcareers.service.gov.uk/find-a-course" resourceKey="england_courses" className="underline underline-offset-4">Find a course — external site, England</OfficialCareerToolLink></li>
              </ul>
            </li>
            <li className="pl-1">
              <h3 className="m-0 text-lg font-semibold">Discuss your options when you need local support</h3>
              <p className="m-0 mt-2 text-sm leading-7 text-slate-600">The National Careers Service website’s skills assessment suggests careers based on what you like doing and feel good at. Its help page explains support routes by age and circumstances, including the DWP Jobs and Careers Service for adults living in England. Scotland, Wales and Northern Ireland have separate services linked from that site. FermatMind helps you reflect and explore; it does not provide official local qualification advice.</p>
              <ul className="m-0 mt-2 list-disc space-y-2 pl-5 text-sm">
                <li><OfficialCareerToolLink href="https://nationalcareers.service.gov.uk/discover-your-skills-and-careers" resourceKey="england_skills" className="underline underline-offset-4">Discover your skills and careers — external assessment</OfficialCareerToolLink></li>
                <li><OfficialCareerToolLink href="https://nationalcareers.service.gov.uk/help-and-support" resourceKey="england_support" className="underline underline-offset-4">Find the relevant support service — external help page</OfficialCareerToolLink></li>
              </ul>
            </li>
          </ol>
          <p className="m-0 text-sm leading-7 text-slate-600">For example, if helping people learn interests you, compare the daily tasks and entry routes for two education roles, then try one tutoring activity or speak with someone doing the work. An interest result starts that enquiry; it does not establish eligibility or choose a job for you.</p>
        </section>
        </>
      ) : null}

      <section aria-labelledby="career-tests-next" className="mx-auto max-w-4xl space-y-6">
        <h2 id="career-tests-next" className="m-0 text-2xl font-semibold">{copy.nextTitle}</h2>
        <ol className="m-0 list-decimal space-y-5 pl-6">
          {copy.next.map((item) => (
            <li key={item.href} className="pl-1">
              <Link href={withLocale(item.href)} className="font-semibold underline underline-offset-4 hover:text-[var(--fm-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{item.title}</Link>
              <p className="m-0 mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="career-tests-faq" className="mx-auto max-w-4xl space-y-4">
        <h2 id="career-tests-faq" className="m-0 text-2xl font-semibold">{copy.faqTitle}</h2>
        {copy.faq.map((item) => (
          <details key={item.question} className="border-b border-slate-200 py-4">
            <summary className="cursor-pointer font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{item.question}</summary>
            <p className="m-0 mt-3 text-sm leading-6 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </section>
    </Container>
    </>
  );
}
