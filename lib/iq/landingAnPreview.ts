import type { LandingFaq } from "@/lib/tests/mbtiLandingEditorial";

export const iqAnTitle = "免费在线智商测试（IQ）52 题";
export const iqAnSummary = "52 道题，约 30 分钟，全卷不限时。完成图形、空间、数值、逻辑和语言推理，再做工作记忆、规划与注意辨别任务。无需注册，交卷免费查看答对题数和正确率，完整报告可按次购买。";

export const iqAnScoreExplanations = {
  "130 及以上": "按平均分 100、标准差 15 的正态模型，130 分约在前 2.3%。前 2% 的分界点略高，约为 130.8 分。",
  "120–129": "120 分约在前 9%，125 分约在前 5%。这两个比例都包含 130 分及以上的分数，区间占比 6.8% 则只算 120–129 分。",
  "110–119": "115 分高于平均分 15 分，约在第 84 百分位。也就是说，按这个模型，约有 16% 的分数达到或超过 115。",
  "90–109": "IQ 100 分正好是平均分。90–109 分是图中最集中的一段，约一半的分数落在这里。",
  "80–89": "85 分低于平均分 15 分，恰好在常见范围 85–115 的下沿。单凭一次在线测试无法判断智力是否正常。",
  "低于 80": "70 分比平均分低两个标准差。单凭一次在线测试，无法判断一个人在学习或日常生活中需要哪些支持。",
} as const;

export const iqAnFaq: LandingFaq[] = [
  {
    id: "cost",
    q: "费马智商测试免费吗？不付费能看到 IQ 分数吗？",
    a: "52 道题都能免费作答，无需注册或填写邮箱。交卷后可免费查看答对题数和正确率。要查看自己的 IQ 分数、估算区间和八类题型表现，需要按次购买完整报告。你可以先免费打开公开样张，看看报告里有哪些内容。",
    related_links: [{ label: "免费预览完整报告样张", href: "/zh/reports/samples/iq52" }],
  },
  {
    id: "duration",
    q: "做完 52 题要多久？中途退出能接着做吗？",
    a: "建议预留约 30 分钟。全卷不限时，工作记忆题的材料只会短暂显示，最好在不受打扰时开始。中途退出后，用同一台设备和同一个浏览器重新打开测试，就可以接着做。进度保存在浏览器里，清除站点数据可能会丢失进度。",
    related_links: [{ label: "查看答题流程和练习题", href: "#how-it-works" }],
  },
  {
    id: "accuracy",
    q: "在线智商测试准吗？IQ 110 分能看出同龄人排名吗？",
    a: "费马的 IQ 分数适合用来了解本次推理表现，无法确定同龄人排名。公开样张中的 110 分是模型估计值，95% 模型估算区间为 100–119 分。费马目前没有公开的同龄人常模，因此不能把理论百分位当成实际排名。",
    related_links: [{ label: "了解估算区间和复测分差", href: "#online-accuracy" }],
  },
  {
    id: "children",
    q: "这套题适合成年人练习，也能用来给孩子测智商、做正式评估吗？",
    a: "这套题主要面向成人。即使孩子能完成图形题，也不能用这份报告判断孩子在同龄人中的智力水平。未成年人使用前，请监护人先了解隐私政策和同意要求。如果学校需要正式评估报告，建议先向学校确认认可的测验版本和评估机构。",
    related_links: [{ label: "了解儿童和成人智力量表的适用年龄", href: "#classic-iq-tests" }],
  },
  {
    id: "privacy",
    q: "如何删除智商测试的答题记录和成绩？",
    a: "如果只想移除这台设备上的未完成进度，可以清除当前浏览器中费马网站的站点数据。这样做不会删除平台已保存的答题记录和成绩。要申请删除这些记录，请通过隐私政策列出的官方渠道联系客服，处理前可能需要核验身份。",
  },
];

export const iqAnChapters = [
      ["why-take", "智商测试能告诉你什么？"], ["what-is-an-iq-test", "什么是 IQ 测试？"],
      ["iq-score-ranges", "智商分数与等级对照"], ["classic-iq-tests", "韦氏、瑞文与经典智商测试"],
      ["how-iq-is-scaled", "IQ 量尺与计分方式"], ["iq-historical-estimates", "历史人物的智商"],
      ["average-iq-by-age", "年龄与智商的关系"],
      ["mensa", "门萨智商测试与入会标准"], ["how-it-works", "52 题测试流程"],
      ["online-accuracy", "在线智商测试准确吗？"], ["why-us", "费马智商测试的特点"],
      ["science-frameworks", "智商测试的科学依据"], ["career-success", "智商与工作表现"],
      ["testimonials", "测试体验与报告样张"], ["faq", "智商测试常见问题"],
    ] as const;

export const iqAnSectionQuestions = {
  "classic-iq-tests": "常见的智商测试有哪些？",
  "why-take": "为什么要做智商测试？",
  "what-is-an-iq-test": "IQ 这个概念是怎么来的？",
  "iq-score-ranges": "不同 IQ 分数段有什么含义？",
  "iq-historical-estimates": "8 位历史名人的 IQ 估值",
  "how-iq-is-scaled": "答对的题数怎么换成分数？",
  "average-iq-by-age": "年龄会怎样影响认知表现？",
  mensa: "高智商协会的入会门槛",
  "how-it-works": "从图形推理到 IQ 测试报告",
  "online-accuracy": "测量误差、信效度与复测",
  "why-us": "从 IQ 参考分到八类题型表现",
  "science-frameworks": "智力测验基于哪些研究？",
  "career-success": "认知测验和职业表现有什么关系？",
  testimonials: "IQ 测试报告怎么看？",
  faq: "费用、用时与结果解读",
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
      "Take 52 IQ test questions in about 30 minutes. No account is required. See how many you got right for free. A one-time purchase adds your IQ estimate and full report.",
      "全卷 52 題，建議預留約 30 分鐘，不限時。題型涵蓋圖形規律、空間、數量、邏輯及語文推理，另有工作記憶、規劃與注意力辨識作業。免註冊，交卷後可免費查看答對題數與答對率，完整報告可單次購買。",
    ),
    lang: t("zh-CN", "en", "zh-TW"),
    brand: t("费马测试", "FermatMind", "費馬測試"),
  };
}

export function iqAnNavigation(locale: IqAnLocale) {
  const t = iqAnText(locale);
  const labels = {
    "why-take": ["What an IQ test tells you", "智力測驗能看出什麼", "Why take an IQ test?", "為什麼要做智力測驗？"],
    "what-is-an-iq-test": ["What is IQ?", "認識 IQ 測驗", "Where does IQ come from?", "IQ 的概念從哪裡來？"],
    "iq-score-ranges": ["IQ score ranges", "IQ 分數區間對照", "How to interpret your score", "不同 IQ 區間代表什麼？"],
    "classic-iq-tests": ["Wechsler, Raven’s and Stanford–Binet", "魏氏、瑞文氏與其他智力測驗", "Common types of IQ tests", "常見的智力測驗有哪些？"],
    "how-iq-is-scaled": ["How IQ is calculated", "IQ 量尺與計分方式", "From responses to scores", "答對題數怎麼換算成分數？"],
    "iq-historical-estimates": ["Famous people’s IQs", "歷史名人的智商", "Eight historical IQ estimates", "8 位歷史名人的智商估計值"],
    "average-iq-by-age": ["Average IQ by age", "年齡與智商的關係", "How age affects cognitive performance", "年齡如何影響認知表現？"],
    mensa: ["Mensa IQ requirements", "門薩入會標準", "High-IQ society requirements", "高智商協會的入會門檻"],
    "how-it-works": ["How to take the test", "52 題作答流程", "From your first pattern to your report", "從圖形推理到 IQ 測驗報告"],
    "online-accuracy": ["Online IQ test accuracy", "線上智力測驗準嗎", "Measurement error, reliability and retesting", "測量誤差、信效度與重測"],
    "why-us": ["Why FermatMind?", "費馬智力測驗的特色", "One estimate and eight task groups", "從 IQ 估計分數到八類題型表現"],
    "science-frameworks": ["Science behind IQ tests", "智力測驗的科學依據", "Research behind intelligence testing", "智力測驗有哪些研究基礎？"],
    "career-success": ["IQ and job performance", "智商與工作表現", "Cognitive tests and career outcomes", "認知測驗和職涯發展有什麼關聯？"],
    testimonials: ["Explore a sample report", "測驗結果與報告範例", "How to read your IQ report", "IQ 測驗報告怎麼看？"],
    faq: ["IQ test FAQ", "智力測驗常見問題", "Cost, timing and results", "費用、時間與結果解讀"],
  };
  return iqAnChapters.map(([id, zh]) => {
    const [en, tw, enQuestion, twQuestion] = labels[id];
    return { id, label: t(zh, en, tw), question: t(iqAnSectionQuestions[id], enQuestion, twQuestion) };
  });
}

export function localizedIqAnFaq(locale: IqAnLocale): LandingFaq[] {
  if (locale === "zh") return iqAnFaq;
  const copy = {
    cost: ["Is the FermatMind IQ test free? Can I see my IQ score without paying?", "You can take all 52 questions for free without signing up or giving an email address. Your free results show how many you got right and the percentage correct. To see your estimated IQ, the model’s estimated range and results for all eight task types, you can buy the full report with a one-time payment. Preview a sample before you decide.", "Preview the full report free", "費馬智力測驗免費嗎？不付費能看到 IQ 分數嗎？", "52 題都能免費作答，免註冊，也不用填電子信箱。交卷後可免費查看答對題數與答對率。若想知道自己的 IQ 分數、估計區間和八類題型的表現，可以單次購買完整報告。購買前可先免費查看報告範例。", "免費預覽完整報告範例"],
    duration: ["How long does the 52-question IQ test take? Can I finish it later?", "Allow about 30 minutes. There’s no overall time limit, but working memory prompts appear briefly, so start those when you can focus. Reopen the test in the same browser on the same device to resume. Clearing site data can erase saved progress.", "See the steps and practice question", "做完 52 題需要多久？中途離開可以繼續嗎？", "建議預留約 30 分鐘。整份測驗不限時，但工作記憶題的內容只會短暫顯示，請在不受干擾時開始。中途離開後，用同一台裝置和原本的瀏覽器重新開啟測驗即可繼續。清除網站資料可能會讓進度消失。", "查看作答流程與練習題"],
    accuracy: ["How accurate is an online IQ test? Does a score of 110 tell me my percentile?", "The sample report estimates an IQ of 110 based on performance on this test. The model gives a 95% interval of 100–119. FermatMind hasn’t published norms for your age group, so a theoretical percentile can’t tell you how you rank among people your age.", "Explore uncertainty and retest differences", "線上智力測驗準嗎？測智商得到 110 分，能看出我在同齡人中的排名嗎？", "費馬的 IQ 分數可以幫你了解這次的推理表現。公開範例中的 110 分是模型估計值，95% 模型估計區間為 100–119 分。費馬尚未公布同齡常模，因此無法用理論上的百分等級推算你在同齡人中的實際排名。", "了解估計區間與重測分差"],
    children: ["Can children take this IQ test?", "The test is designed primarily for adults. Completing the puzzles does not establish a child’s standing among peers. Guardians should review the privacy policy and consent requirements first. For school documentation, ask which test editions and providers the school accepts.", "Check age ranges for child and adult tests", "這份智力測驗適合孩子嗎？", "這份測驗主要供成人了解自己的推理表現。即使孩子能完成圖形題，也無法用這份報告判定孩子在同齡者中的智力表現。未成年人使用前，請監護人先閱讀隱私權政策及同意規定。若學校需要正式報告，先確認校方接受的測驗版本和評估機構。", "比較兒童與成人智力量表的適用年齡"],
    privacy: ["How do I delete my IQ test answers and results?", "To remove unfinished progress on this device, clear FermatMind site data in your browser. Records and results already saved on the platform will remain. To request their deletion, contact support through the channel listed in the privacy policy. We may need to verify your identity.", "", "如何刪除智力測驗的作答紀錄與成績？", "若只想移除裝置上的未完成進度，請在原本的瀏覽器清除費馬的網站資料。這個操作不會刪除平台已儲存的作答紀錄與成績。如需申請刪除，請透過隱私權政策列出的官方管道聯絡客服。處理前可能需要先確認你的身分。", ""],
  };
  return iqAnFaq.map(({id, related_links}) => {
    const [q, a, label] = copy[id as keyof typeof copy].slice(locale === "en" ? 0 : 3);
    return { id, q, a, related_links: related_links?.map(({href}) => ({ label, href: href.replace(/^\/zh\//, `/${locale}/`) })) };
  });
}

export function iqAnTechnicalCopy(locale: IqAnLocale) {
  const t = iqAnText(locale);
  return {
    title: t("52 道题测什么？IQ 参考分怎么算？", "FermatMind 52-question test specifications", "費馬 52 題測驗技術規格"),
    rows: [
      [t("题量结构", "Question structure", "題量與結構"), t("42 道核心题考查图形、空间、数量、逻辑和语言推理，另有 10 道辅助题涉及工作记忆、规划和注意力。", "52 items. There are 42 core questions on patterns, spatial, numerical, logical and verbal reasoning, plus 10 working memory, planning and attention tasks.", "共 52 題。42 道核心題涵蓋圖形、空間、數量、邏輯及語文推理，另有 10 道工作記憶、規劃與注意力輔助題。")],
      [t("计分方式", "Scoring", "計分方式"), t("每答对一题得 1 分，正确率按答对题数除以 52 计算。IQ 参考分由 iq52-irt-v1.1 模型逐题估算。即使答对题数相同，答对的题目不同，参考分也可能不同。", "Each correct answer earns one point. Divide the total by 52 to get the proportion correct. The full report uses the item-level iq52-irt-v1.1 model to estimate a reference score and shows a 95% model interval when the attempt meets scoring criteria.", "交卷後可免費查看答對題數與答對率。完整報告使用 iq52-irt-v1.1 逐題估計參考分數，符合估算條件時可查看參考分數與 95% 模型估算區間。")],
      [t("计时与续答", "Timing and resuming", "作答時間與續答"), t("全卷没有倒计时，但记忆题的材料只显示一小段时间。进度保存在当前浏览器中，清除站点数据可能导致进度丢失。", "Allow about 30 minutes, with no overall time limit. Progress saves automatically in your browser so you can resume on the same device and browser.", "建議預留約 30 分鐘，全卷不限時。作答進度會自動留在目前的瀏覽器，中途離開後可用同一部裝置及瀏覽器續答。")],
      [t("免费与解锁", "Free results and the complete report", "免費結果與報告解鎖"), t("完整报告按次选购，可查看各类题目的表现。符合出分条件时，报告还会显示 IQ 参考分和 95% 模型估算区间。", "Start without an account. See how many questions you got right and your percentage score for free. The complete breakdown is an optional one-time purchase.", "免註冊即可作答，交卷後可免費查看答對題數與答對率。完整分項報告可依需要單次解鎖。")],
      [t("适用边界", "Intended use", "適用範圍"), t("本测试供成人自我了解。费马尚无公开人群常模，参考分不能用来推算同龄人排名、申请门萨或作临床诊断。", "For adult cognitive self-assessment and personal reference. Clinical diagnosis and professional admission require their own accepted assessments.", "供成人進行認知自我檢視及能力參考。臨床診斷與專業組織入會，應使用各機構認可的正式測驗。")],
    ],
  };
}

export function localizedIqAnScoreExplanations(locale: IqAnLocale): Readonly<Record<string, string>> {
  if (locale === "zh") return iqAnScoreExplanations;
  if (locale === "en") return {
    "130 or above": "On a normal scale with mean 100 and SD 15, 130 is in the top 2.3%. The top 2% starts slightly higher, at about 130.8.",
    "120–129": "An IQ of 125 is near the 95th percentile. Roughly 5% of scores reach 125 and 9% reach 120. Both groups include scores of 130 or higher. The 120–129 band alone accounts for 6.8%.",
    "110–119": "115 is 15 points above average, near the 84th percentile. About 16% of scores reach 115 or higher.",
    "90–109": "The mean IQ is 100. About half of all scores in this model fall in the 90–109 range.",
    "80–89": "85 is 15 points below average, at the lower edge of the common 85–115 range. One online test cannot establish whether cognitive functioning is typical.",
    "Below 80": "70 is two standard deviations below average. One online result cannot establish what support someone needs in school or everyday life.",
  };
  return {
    "130 及以上": "以平均數 100、標準差 15 的常態分布估算，130 分約在前 2.3%。前 2% 的分界點稍高，約為 130.8 分。",
    "120–129": "120 分約在前 9%，125 分約在前 5%。這兩個比例都包含 130 分以上的成績，6.8% 則只計算 120–129 分這一段。",
    "110–119": "115 分比平均高 15 分，約為 PR 84。依這個模型，約 16% 的分數達到或超過 115。",
    "90–109": "IQ 100 分正好是平均數。90–109 分是分布最集中的區間，約有一半的分數落在這裡。",
    "80–89": "85 分比平均低 15 分，剛好落在常見範圍 85–115 的下緣。無法單憑一次線上測驗判斷智力是否正常。",
    "低於 80": "70 分比平均低兩個標準差。單靠一次線上測驗，無法判定一個人在學習或日常生活中需要哪些協助。",
  };
}
