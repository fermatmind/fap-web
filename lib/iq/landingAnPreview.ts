import type { LandingFaq } from "@/lib/tests/mbtiLandingEditorial";

export const iqAnTitle = "免费在线智商测试（IQ）52 题";
export const iqAnSummary = "52 道题，约 30 分钟，全卷不限时。完成图形、空间、数值、逻辑和语言推理，再做工作记忆、规划与注意辨别任务。无需注册，交卷免费查看答对题数和正确率，完整报告可按次购买。";

export const iqAnScoreExplanations = {
  "130 及以上": "130 分比均值高两个标准差。在这个理论模型里，达到 130 分及以上的约占 2.3%，相当于每 44 人约有 1 人。阅读这一段的正式成绩时，可先看量表能否区分更高分，再看置信区间。若用于申请门萨，应另查该分会认可的测验和施测要求。国际门萨依据的是认可测验中的前 2% 成绩。",
  "120–129": "120 分约在第 91 百分位，129 分约在第 97 百分位。百分位描述分数在参照分布中的位置，卡片上的 6.8% 则是整个区间的占比。两个人即使总分同为 125，语言理解与视觉空间分项的表现也可能不同。想知道本次哪些任务完成得更好，可以结合正式报告的分项分数和各分项的测量精度。",
  "110–119": "这一段在理论均值上方。以 115 分为例，它比均值高一个标准差，约在第 84 百分位，意思是理论分布中约 84% 的分数低于这个位置。比较 114 和 117 这类相近成绩时，要判断三分的差距是否反映真实变化，应结合量表给出的测量误差以及两次测验的施测条件。",
  "90–109": "这一段覆盖量尺的中心，理论上约一半的分数落在这里。100 分对应模型的第 50 百分位，也就是分布的中点。总分接近 100 时，各个分项仍可能有差异。例如，两份总分相同的报告，可以分别表现为几个分项都接近均值，或一个分项高于均值、另一个分项低于均值。分项报告可以帮助看出这两种情况。",
  "80–89": "这一段在理论均值下方，约占 16.1%。85 分低于均值一个标准差，约在第 16 百分位。若正式报告显示某个分项偏低，可先看它要求完成什么任务，例如是否限时、是否需要熟练理解测验所用语言。再看其他分项的表现，以及报告对分项差异和置信区间的解释。",
  "低于 80": "在这个理论模型里，约 9.1% 的分数低于 80。这个比例描述分数的位置。判断一个人在学习或日常生活中是否需要支持，还要看实际遇到的困难。如果低分来自一次在线自测，可以先回顾作答环境和是否理解了题意。若问题涉及教育支持或临床评估，由专业人员结合适用量表、发育史和日常适应表现判断。",
} as const;

export const iqAnFaq: LandingFaq[] = [
  {
    q: "费马智商测试免费吗？需要注册吗？",
    a: "52 道题可免费作答，无需注册或填写邮箱。交卷后可免费查看答对题数和正确率。需要完整报告时，可按次购买。",
  },
  {
    q: "费马智商测试有多少题，要做多久？",
    a: "共 52 题，建议预留约 30 分钟，全卷不限时。42 道核心题涵盖图形规律、视觉空间、数值、逻辑和语言推理，另有 10 道工作记忆、规划和注意辨别任务。工作记忆题的材料会短暂显示。",
  },
  {
    q: "中途退出后还能接着做吗？",
    a: "可以。在同一设备、同一浏览器重新打开测试即可继续。进度暂存在浏览器里，清除站点数据可能导致进度丢失。",
  },
  {
    q: "费马的正确率、参考分和百分位有什么区别？",
    a: "正确率是本次做对的题目比例，例如答对 34 道题是 34 ÷ 52，约 65.4%。设计参考分由费马题本模型换算。百分位需要指定参照群体，表示成绩在该群体中的相对位置。",
  },
  {
    q: "测试前需要刷题吗？什么状态下测比较合适？",
    a: "不用特意刷题。选精神充足、能集中注意力的时段，用能看清图形的设备，在少受打扰的环境里预留约 30 分钟。请独立作答，避免查资料或接受提示。",
  },
  {
    q: "测完可以马上重测吗？",
    a: "如果是练习，可以重做。同题重测时，记住题目或掌握解法都可能带来练习效应。若想比较前后表现，建议相隔几周再做，并尽量保持作答条件相近。这是实用建议，费马尚未为该题本建立经过验证的重测间隔。",
  },
  {
    q: "适合未成年人吗？作答记录和成绩怎么保护或删除？",
    a: "这份题本主要用于成人认知自测。未成年人应按隐私政策在监护人指导下使用。政策说明数据访问限制及如何通过官方客服申请删除，处理前可能需要核验身份。清除浏览器站点数据只能移除本地进度，平台记录需另行申请删除。",
  },
];

export const iqAnChapters = [
  ["why-take", "测试能告诉你什么"], ["what-is-an-iq-test", "认识 IQ 测试"],
  ["iq-score-ranges", "阅读分数区间"], ["iq-historical-estimates", "历史人物的智商"],
  ["how-iq-is-scaled", "IQ 量尺与计分"], ["average-iq-by-age", "年龄与认知表现"],
  ["mensa", "门萨与专业评估"], ["how-it-works", "52 题作答流程"],
  ["online-accuracy", "准确性与误差"], ["why-us", "费马报告怎么看"],
  ["science-frameworks", "测量学背景"], ["career-success", "认知与工作表现"],
  ["testimonials", "看一份报告样张"], ["faq", "常见问题"],
] as const;

export const iqAnSectionQuestions = {
  "why-take": "为什么要做智商测试？",
  "what-is-an-iq-test": "IQ 这个概念是怎么来的？",
  "iq-score-ranges": "不同 IQ 分数段有什么含义？",
  "iq-historical-estimates": "历史人物的智商是怎么估算的？",
  "how-iq-is-scaled": "答对的题数怎么换成分数？",
  "average-iq-by-age": "年龄会怎样影响认知表现？",
  mensa: "网上测出的分数能用来申请门萨吗？",
  "how-it-works": "费马的 52 题怎么做？",
  "online-accuracy": "哪些因素会影响在线测试成绩？",
  "why-us": "费马的结果报告该怎么看？",
  "science-frameworks": "智力测验基于哪些研究？",
  "career-success": "认知测验和职业表现有什么关系？",
  testimonials: "公开报告样张能看到什么？",
  faq: "开始前还需要了解什么？",
} satisfies Record<(typeof iqAnChapters)[number][0], string>;

export type IqAnLocale = "zh" | "en" | "zh-TW";
export type IqAnText = (zh: string, en: string, tw: string) => string;

export function iqAnText(locale: IqAnLocale): IqAnText {
  return (zh, en, tw) => locale === "en" ? en : locale === "zh-TW" ? tw : zh;
}

export function iqAnMetadataCopy(locale: IqAnLocale) {
  const t = iqAnText(locale);
  return {
    title: t(iqAnTitle, "Free Online IQ Test · 52 Questions", "免費線上智力測驗（IQ）52 題"),
    summary: t(
      iqAnSummary,
      "52 questions, about 30 minutes, with no overall time limit. Try visual patterns, spatial, numerical, logical and verbal reasoning, plus working memory, planning and attention tasks. No account is required. See your number correct and accuracy for free after submitting, or buy the complete report as a one-time purchase.",
      "全卷 52 題，建議預留約 30 分鐘，不限時。題型涵蓋圖形規律、空間、數量、邏輯及語文推理，另有工作記憶、規劃與注意力辨識作業。免註冊，交卷後可免費查看答對題數與答對率，完整報告可單次購買。",
    ),
    lang: t("zh-CN", "en", "zh-TW"),
    brand: t("费马测试", "FermatMind", "費馬測試"),
  };
}

export function iqAnNavigation(locale: IqAnLocale) {
  const t = iqAnText(locale);
  const localized = [
    [t("测试能告诉你什么", "What the test tells you", "測驗能告訴你什麼"), t(iqAnSectionQuestions["why-take"], "Why take an IQ test?", "為什麼做智力測驗？")],
    [t("认识 IQ 测试", "Understanding IQ", "認識智力測驗"), t(iqAnSectionQuestions["what-is-an-iq-test"], "Where did IQ come from?", "IQ 這個概念從哪裡來？")],
    [t("阅读分数区间", "Reading score bands", "看懂分數區間"), t(iqAnSectionQuestions["iq-score-ranges"], "What do IQ score bands mean?", "各個 IQ 分數區間代表什麼？")],
    [t("历史人物的智商", "Historical IQ estimates", "歷史人物的智商"), t(iqAnSectionQuestions["iq-historical-estimates"], "How were historical IQs estimated?", "歷史人物的智商是怎麼估算的？")],
    [t("IQ 量尺与计分", "IQ scales and scoring", "IQ 量尺與計分"), t(iqAnSectionQuestions["how-iq-is-scaled"], "How are answers converted to scores?", "答對的題數如何換成分數？")],
    [t("年龄与认知表现", "Age and cognition", "年齡與認知表現"), t(iqAnSectionQuestions["average-iq-by-age"], "How does age affect performance?", "年齡如何影響認知表現？")],
    [t("门萨与专业评估", "Mensa and assessment", "門薩與專業評估"), t(iqAnSectionQuestions.mensa, "Will Mensa accept an online score?", "線上測驗結果能用來申請門薩嗎？")],
    [t("52 题作答流程", "How the test works", "52 題作答流程"), t(iqAnSectionQuestions["how-it-works"], "How do you take FermatMind’s 52-question test?", "費馬的 52 題要怎麼做？")],
    [t("准确性与误差", "Accuracy and error", "準確性與測量誤差"), t(iqAnSectionQuestions["online-accuracy"], "What affects an online score?", "哪些因素會影響線上測驗成績？")],
    [t("费马报告怎么看", "Reading your report", "怎麼看費馬報告"), t(iqAnSectionQuestions["why-us"], "How should I read the FermatMind report?", "費馬的測驗報告怎麼看？")],
    [t("测量学背景", "Measurement background", "心理計量背景"), t(iqAnSectionQuestions["science-frameworks"], "What research informs intelligence testing?", "智力測驗有哪些研究基礎？")],
    [t("认知与工作表现", "Cognition and work", "認知與工作表現"), t(iqAnSectionQuestions["career-success"], "How is cognition related to work performance?", "認知測驗和工作表現有什麼關聯？")],
    [t("看一份报告样张", "Sample report", "看一份報告範例"), t(iqAnSectionQuestions.testimonials, "What is in the sample report?", "報告範例可以看到什麼？")],
    [t("常见问题", "FAQ", "常見問題"), t(iqAnSectionQuestions.faq, "Questions before you start?", "開始前還想知道什麼？")],
  ] as const;
  return iqAnChapters.map(([id], index) => ({ id, label: localized[index][0], question: localized[index][1] }));
}

export function localizedIqAnFaq(locale: IqAnLocale): LandingFaq[] {
  if (locale === "zh") return iqAnFaq;
  const t = iqAnText(locale);
  return [
    {
      q: t("", "Is the FermatMind IQ test free? Do I need an account?", "費馬智力測驗免費嗎？需要註冊嗎？"),
      a: t("", "All 52 questions are free to take without creating an account or entering an email address. After submitting, you can see your number correct and accuracy for free. The complete report is available as a one-time purchase.", "52 題都可免費作答，無須註冊或填寫電子郵件。交卷後可免費查看答對題數與答對率，需要完整報告時可單次購買。"),
    },
    {
      q: t("", "How many questions are there, and how long does it take?", "費馬智力測驗有幾題？需要做多久？"),
      a: t("", "There are 52 questions. Allow about 30 minutes, with no overall time limit. The 42 core items cover patterns, spatial, numerical, logical and verbal reasoning. Ten more cover working memory, planning and attention. Memory prompts are displayed briefly.", "全卷共 52 題，建議預留約 30 分鐘，不限時。42 道核心題涵蓋圖形規律、空間、數量、邏輯及語文推理，另有 10 道工作記憶、規劃與注意力辨識題。記憶題的材料會短暫出現。"),
    },
    {
      q: t("", "Can I leave and resume later?", "中途離開後，可以接續作答嗎？"),
      a: t("", "Yes. Reopen the test on the same device and browser to continue. Progress is stored in your browser and can be lost if you clear site data.", "可以。請用同一部裝置與同一個瀏覽器重新開啟測驗。進度暫存在瀏覽器，清除網站資料可能會使進度遺失。"),
    },
    {
      q: t("", "How do accuracy, the reference score and percentile rank differ?", "答對率、參考分數和百分等級有什麼不同？"),
      a: t("", "Accuracy is the share of questions you got right. For example, 34 out of 52 is about 65.4%. FermatMind’s designed reference score comes from its form model. A percentile rank requires a reference group and describes a score’s relative position within that group.", "答對率是本次答對的題數比例，例如答對 34／52 題，約為 65.4%。設計參考分數由費馬的題本模型換算。百分等級則需要指定參照群體，表示分數在該群體中的相對位置。"),
    },
    {
      q: t("", "Should I practise first? When is a good time to take it?", "測驗前需要練習嗎？什麼狀況下適合做？"),
      a: t("", "No preparation is required. Choose a time when you’re rested and alert, use a screen on which you can see the figures clearly, and set aside about 30 uninterrupted minutes. Work independently, without looking up answers or asking someone to help.", "不用特別練題。建議在精神充足、能專心時作答，使用看得清楚圖形的螢幕，預留約 30 分鐘，盡量避免打擾。請自行作答，先不要查答案或請人提示。"),
    },
    {
      q: t("", "Can I retake the test right away?", "做完可以馬上重測嗎？"),
      a: t("", "You can retake it to practise. On the same set, remembering items or strategies can raise a later score through practice effects. If you want to compare attempts, leave several weeks rather than repeating it the same day, and keep conditions similar. This is a practical suggestion, not a validated retest interval for this form.", "想練習時，可以重做。重做同一份題本，可能因記得題目或解法而進步，這是練習效應。若想比較前後表現，建議相隔幾週再做，並盡量維持同樣的作答環境。這是實務建議，本題本未建立經驗證的重測間隔。"),
    },
    {
      q: t("", "Is this test suitable for minors, and how do I manage or delete my data?", "未成年人適合做嗎？如何保護或刪除作答與成績資料？"),
      a: t("", "This form is intended for adult self-assessment. Minors should follow our Privacy Policy and use it with guardian guidance. The policy explains access controls and how to request deletion through our official support channels. Identity verification may be needed. Clearing browser data removes the local draft, while deletion of records we hold requires a separate request.", "本題本以成人自我檢視為主。未成年人請依隱私政策，在監護人指導下使用。政策說明資料存取限制及如何透過官方客服申請刪除，受理時可能需要核驗身分。清除瀏覽器資料會移除本機作答進度，如需刪除平台持有的紀錄，請另行提出申請。"),
    },
  ];
}

export function iqAnTechnicalCopy(locale: IqAnLocale) {
  const t = iqAnText(locale);
  return {
    title: t("费马 52 题测评技术参数", "FermatMind 52-question test specifications", "費馬 52 題測驗技術規格"),
    rows: [
      [t("题量结构", "Question structure", "題量與結構"), t("52 题。42 道核心题覆盖图形、空间、数量、逻辑和语言推理，另有 10 道工作记忆、规划与注意力辅助题。", "52 items. There are 42 core questions on patterns, spatial, numerical, logical and verbal reasoning, plus 10 working memory, planning and attention tasks.", "共 52 題。42 道核心題涵蓋圖形、空間、數量、邏輯及語文推理，另有 10 道工作記憶、規劃與注意力輔助題。")],
      [t("计分方式", "Scoring", "計分方式"), t("交卷后免费查看答对题数和正确率。完整报告采用 iq52-irt-v1.1 逐题估算参考分。符合出分条件时，可查看参考分与 95% 模型估算区间。", "See your number correct and accuracy free after submitting. The full report uses the item-level iq52-irt-v1.1 model to estimate a reference score and shows a 95% model interval when the attempt meets scoring criteria.", "交卷後可免費查看答對題數與答對率。完整報告使用 iq52-irt-v1.1 逐題估計參考分數，符合估算條件時可查看參考分數與 95% 模型估算區間。")],
      [t("计时与续答", "Timing and resuming", "作答時間與續答"), t("全卷不限时，建议预留约 30 分钟。作答进度自动保存在当前浏览器，退出后可在同一设备与浏览器继续。", "Allow about 30 minutes, with no overall time limit. Progress saves automatically in your browser so you can resume on the same device and browser.", "建議預留約 30 分鐘，全卷不限時。作答進度會自動留在目前的瀏覽器，中途離開後可用同一部裝置及瀏覽器續答。")],
      [t("免费与解锁", "Free results and the complete report", "免費結果與報告解鎖"), t("免注册开答，交卷后免费查看答对题数和正确率。完整分项报告按需单次解锁。", "Start without an account. See number correct and accuracy free after submitting. The complete breakdown is an optional one-time purchase.", "免註冊即可作答，交卷後可免費查看答對題數與答對率。完整分項報告可依需要單次解鎖。")],
      [t("适用边界", "Intended use", "適用範圍"), t("面向成人的认知自测和能力参考。临床诊断与专业机构入会应使用各自认可的正式测验。", "For adult cognitive self-assessment and personal reference. Clinical diagnosis and professional admission require their own accepted assessments.", "供成人進行認知自我檢視及能力參考。臨床診斷與專業組織入會，應使用各機構認可的正式測驗。")],
    ],
  };
}

export function localizedIqAnScoreExplanations(locale: IqAnLocale): Readonly<Record<string, string>> {
  if (locale === "zh") return iqAnScoreExplanations;
  if (locale === "en") return {
    "130 or above": "130 is two standard deviations above the mean. About 2.3% of scores meet or exceed it in this model, roughly one in 44. In a formal report, check how well the scale distinguishes scores at its high end and read the confidence interval. Mensa eligibility uses the top 2% on an accepted, supervised test.",
    "120–129": "120 is near the 91st percentile and 129 near the 97th. A percentile describes a position in the reference distribution. The 6.8% shown here is the share in the entire band. Two scores of 125 can conceal different verbal and visual-spatial profiles. Check the domain scores and their measurement precision.",
    "110–119": "115 is one standard deviation above the mean, close to the 84th percentile in this model. To decide whether a small difference, such as 114 versus 117, reflects a real change, consider the test’s measurement error and whether both attempts had comparable conditions.",
    "90–109": "This band covers the middle of the scale and holds about half the scores in the model. A score of 100 sits at the 50th percentile. Two reports with the same overall score can show very different patterns: consistently similar subtest scores, or higher performance in one area alongside lower performance in another.",
    "80–89": "About 16.1% of modeled scores fall here. A score of 85 is one standard deviation below the mean and near the 16th percentile. For a lower individual subtest score, consider the task demands, including time limits or language familiarity, then review the other scores and any confidence intervals.",
    "Below 80": "About 9.1% of modeled scores fall below 80. The need for support depends on the difficulties a person is actually experiencing. After an online attempt, consider the surroundings and whether the instructions were clear. Professional assessment can also consider developmental history and functioning in daily life.",
  };
  return {
    "130 及以上": "130 分高於平均數兩個標準差。在這個理論模型中，達到 130 分以上的約占 2.3%，約每 44 人有 1 人。讀正式報告時，可先看量表在高分端能區分到什麼程度，再看信賴區間。申請門薩則須依認可且受適當監督的測驗，取得前 2% 的成績。",
    "120–129": "120 分約在第 91 百分等級，129 分則約在第 97 百分等級。百分等級描述分數在參照分佈中的位置，卡片上的 6.8% 是整段所占的比例。即使兩人的總分都是 125，語文理解與視覺空間的表現也可能不同，可搭配分項分數及測量精度閱讀。",
    "110–119": "115 分高於平均數一個標準差，在這個模型中約為第 84 百分等級。若要比較 114 與 117 這類相近的成績，應同時考慮量表的測量誤差，以及兩次作答的施測條件是否相近，再判斷是否可能反映表現的變化。",
    "90–109": "這個區間涵蓋量尺中間的部分，約有一半的理論分數落在這裡。100 分對應第 50 百分等級。總分相近的兩份報告，可能是每個分項都接近平均，也可能是一項較高、另一項較低。和總分一起讀分項結果，較容易看出這兩種情形。",
    "80–89": "這段在理論平均數下方，約占 16.1%。85 分低於平均數一個標準差，約在第 16 百分等級。如果某個分項的成績較低，可以先看題目有沒有時間限制、對語言理解的要求，再參考其他分項與正式報告提供的信賴區間。",
    "低於 80": "理論上約有 9.1% 的分數低於 80。若要判斷學習或生活上的支持需求，還要看實際遇到的困難。線上自測分數較低時，可回顧作答環境及題意是否理解。專業評估會再結合適用的工具、發展史與日常生活中的適應表現。",
  };
}
