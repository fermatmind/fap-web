import type { DisplayLocale } from "@/lib/i18n/locales";

export const iqGuideSources = {
  history: "https://www.ncbi.nlm.nih.gov/books/NBK207539/",
  scale: "https://ufdcimages.uflib.ufl.edu/AA/00/01/16/98/00001/EducationalPsychology.pdf#page=265",
  aging: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4441622/",
  online: "https://pubmed.ncbi.nlm.nih.gov/22829343/",
  standards: "https://www.testingstandards.net/uploads/7/6/6/4/76643089/9780935302356.pdf#page=22",
} as const;

export const iqSocieties = [
  ["Mensa", "98", "https://www.mensa.org/getting-your-iq-tested-faqs/"],
  ["Intertel", "99", "https://www.intertel-iq.org/join-us"],
  ["Triple Nine Society", "99.9", "https://www.triplenine.org/WhatisTNS/Constitution.aspx"],
] as const;

const guideCopy = {
  zh: {
    nav: ["本页内容", "测试能告诉你什么", "IQ 是什么", "分数区间", "历史人物", "IQ 如何计算", "年龄与 IQ", "门萨资格", "作答流程", "线上测验有多准", "常见问题"],
    example: ["怎么看 34/52", "虚构作答示例", "答对题数", "正确率", "同样是百分数，65.4% 是答对的题目比例。百分位回答的是你在参照人群中的位置。", "了解常模与百分位"],
    basics: {
      title: "什么是 IQ 测验？",
      intro: "IQ 是智力商数。标准化智力测验会让受测者在规定条件下完成一组任务，再把表现与适用的常模比较。语言理解、视觉空间和工作记忆等题组可以提供不同角度的证据。具体覆盖哪些能力，要看采用的测验和分测验。",
      timeline: [
        ["1905", "比奈与西蒙", "开发一套用于识别需要额外教学支持的儿童的量表。"],
        ["1916", "斯坦福－比奈", "特曼修订并在美国建立适用的参照。"],
        ["1939", "韦氏－贝尔维尤", "韦克斯勒推出包含语言和操作任务的成人智力测验。"],
        ["今天", "常模与测量误差", "解读正式成绩时同时考虑适用的参照、施测条件和结果精度。"],
      ],
      source: "查阅智力测验发展史",
    },
    scoring: {
      title: "IQ 分数怎么计算？钟形曲线与百分位",
      intro: "正式测验先按手册计算原始分，再查适用常模的换算表。不同量表的计分和换算步骤可能不同。下图只示意平均值 100、标准差 15 的正态分布。",
      figure: "标准 IQ 量尺的理论分布",
      example: "在这个模型里，100 在第 50 百分位附近，115 大约在第 84 百分位。费马 52 题的 34/52 是答对 34 题，65.4% 是正确率，无法从这张图换算为 IQ 或人口百分位。",
      source: "查看量尺原理",
    },
    age: {
      title: "不同年龄的平均 IQ 一样吗？",
      intro: "如果量表分别按年龄组建立常模，每组的标准分平均值通常都设在 100 附近。两个年龄的人同为 100，只表示各自接近同龄常模的平均位置。完成同一任务时，两人的原始表现仍可能不同。",
      points: [
        ["解新题和积累知识的变化不同", "研究发现，加工速度、记忆和词汇等任务的表现高峰并不同时出现。群体趋势也无法预测某个个体的变化。"],
        ["费马 52 题采用统一规则", "自愿提供的年龄段不参与计分。结果可用于复盘这次答题，无法用来比较不同年龄的标准化 IQ。"],
      ],
      source: "阅读 Hartshorne 与 Germine 的年龄研究",
    },
    mensa: {
      title: "门萨入会需要多少 IQ？",
      intro: "国际门萨看的是由认可测验和适当监督取得的前 2% 成绩。不同测验量尺用的数字会不同，申请前应查所在地分会认可的测验和成绩证明。",
      percentile: "百分位",
      comparison: "在线练习、门萨入会测验和专业评估怎么选？",
      columns: ["选择", "适合的目的", "会得到什么"],
      rows: [
        ["费马 52 题在线测试", "体验不同推理题型、复盘作答", "答对题数和正确率；可查看报告样张"],
        ["门萨入会测验", "申请门萨会员", "分会按认可测验判断是否符合入会资格"],
        ["专业智力评估", "需要正式报告或有明确评估问题", "由专业人员选用工具和常模，说明结果、精度及限制"],
      ],
      note: "费马测试结果不能作为这些组织的入会证明。",
    },
    process: {
      title: "费马 52 题智商测试怎么做？",
      steps: [
        ["完成 52 道题", "42 道核心推理题与 10 道补充任务。全卷不限时，建议预留约 30 分钟。记忆题会短暂呈现材料。"],
        ["交卷后统一计分", "每道答对计 1 分，答错计 0 分。年龄、性别和目前状态均为选填，不影响计分。"],
        ["查看答题结果", "交卷后免费看答对题数与正确率。可以先看公开样张，再决定是否需要购买完整报告。"],
      ],
      start: "回到免费开测入口",
    },
    accuracy: {
      title: "在线 IQ 测验准吗？",
      intro: "有研究发现，部分线上认知任务在受控比较中能得到与实验室相近的表现，但这并不能为所有网站或任何具体题本提供效度证据。设备、环境干扰、语言熟悉度和重复作答都会改变结果。",
      points: [
        ["信度问的是分数有多稳定", "例如同一个人在相近条件下再做一次，分数是否足够一致。记住了旧题的解法也会影响这种比较。"],
        ["效度问的是分数能怎么用", "用于练习复盘和用于临床、教育或选拔，需要不同的证据。费马 52 题报告描述这一次的答题表现。"],
      ],
      research: "阅读线上与实验室任务比较研究",
      standards: "查看教育与心理测验标准",
    },
    faq: ["智商测试常见问题", "作答前", "读懂结果"],
  },
  "zh-TW": {
    nav: ["本頁內容", "測驗能告訴你什麼", "IQ 是什麼", "分數區間", "歷史人物", "IQ 如何計算", "年齡與 IQ", "門薩資格", "作答流程", "線上測驗有多準", "常見問題"],
    example: ["怎麼看 34/52", "虛構作答範例", "答對題數", "答對率", "65.4% 是答對的題目比例。百分位則回答你在參照人群中的位置。", "了解常模與百分位"],
    basics: {
      title: "什麼是 IQ 測驗？",
      intro: "IQ 是智力商數。標準化智力測驗會讓受測者在規定條件下完成一組作業，再把表現與適用的常模對照。語文理解、視覺空間和工作記憶等題組可以提供不同角度的證據。實際涵蓋哪些能力，要看測驗及其分測驗。",
      timeline: [
        ["1905", "比奈與西蒙", "設計量表以辨識需要額外教學支持的兒童。"],
        ["1916", "史丹佛－比奈", "特曼在美國修訂量表並建立適用的參照。"],
        ["1939", "魏氏－貝爾維尤", "魏克斯勒推出結合語文和操作題的成人智力測驗。"],
        ["今天", "常模與測量誤差", "解讀正式成績時，同時考慮參照、施測條件和分數精確度。"],
      ],
      source: "查閱智力測驗發展史",
    },
    scoring: {
      title: "IQ 分數怎麼算？鐘形曲線與百分位",
      intro: "正式測驗先依手冊計算原始分數，再查適用常模的換算表。不同量表的計分與換算方式可能不同。下圖只示意平均數 100、標準差 15 的常態分布。",
      figure: "標準 IQ 量尺的理論分布",
      example: "在這個模型裡，100 大約在第 50 百分位，115 約在第 84 百分位。費馬 52 題的 34/52 表示答對 34 題，65.4% 是答對率，無法用圖表換算為 IQ 或人群百分位。",
      source: "查看量尺原理",
    },
    age: {
      title: "不同年齡的平均 IQ 一樣嗎？",
      intro: "若量表依年齡組建立常模，各組的標準分數平均通常都設在 100 附近。兩個不同年齡的人同為 100，只表示各自在同齡常模接近平均，完成同一作業的原始表現仍可不同。",
      points: [
        ["解新題和累積知識的變化不同", "研究發現，處理速度、記憶與詞彙等作業的表現高峰不在同一個年齡。群體趨勢也無法預測個人的變化。"],
        ["費馬 52 題採統一規則", "自願填寫的年齡層不參與計分。結果適合回顧這一次作答，無法拿來比較不同年齡的標準化 IQ。"],
      ],
      source: "閱讀 Hartshorne 與 Germine 的年齡研究",
    },
    mensa: {
      title: "門薩入會需要多少 IQ？",
      intro: "國際門薩看的是在認可且有適當監督的測驗中取得前 2% 的成績。量尺不同，分數門檻也可能不同。申請時請查所在地分會接受的測驗與證明。",
      percentile: "百分位",
      comparison: "線上練習、門薩入會測驗和專業衡鑑怎麼選？",
      columns: ["選擇", "適合的目的", "會取得什麼"],
      rows: [
        ["費馬 52 題線上測驗", "體驗推理題型、回顧這次作答", "答對題數和答對率，可查看報告範例"],
        ["門薩入會測驗", "申請門薩會員", "由分會依認可的測驗判斷是否符合入會資格"],
        ["專業智力衡鑑", "需要正式報告或有明確評估問題", "由專業人員挑選工具與常模，說明結果、精確度及限制"],
      ],
      note: "費馬測驗結果無法作為這些組織的入會證明。",
    },
    process: {
      title: "費馬 52 題智商測驗怎麼做？",
      steps: [
        ["完成 52 道題", "42 道核心推理題與 10 道補充作業。全卷不限時，建議預留約 30 分鐘。記憶題會短暫顯示材料。"],
        ["交卷後統一計分", "每道答對得 1 分，答錯得 0 分。年齡、性別與目前狀態都是選填，不會影響分數。"],
        ["查看作答結果", "交卷即可免費看答對題數與答對率。也可先看公開範例，再決定是否購買完整報告。"],
      ],
      start: "回到免費開始入口",
    },
    accuracy: {
      title: "線上 IQ 測驗準嗎？",
      intro: "部分研究中的線上認知作業與實驗室測量得到相近的表現，但個別研究無法替所有網站或其他題本建立效度。裝置、環境干擾、語言熟悉程度和重做都可能改變結果。",
      points: [
        ["信度關心分數是否穩定", "例如同一個人在相似條件下再做一次，分數是否夠一致。記得舊題解法也會影響比較。"],
        ["效度關心分數能用在哪裡", "拿來回顧作答，與用於臨床、教育或甄選，需要的證據不同。費馬 52 題結果描述本次作答表現。"],
      ],
      research: "閱讀線上與實驗室作業比較研究",
      standards: "查閱教育與心理測驗標準",
    },
    faq: ["智商測驗常見問題", "作答前", "讀懂結果"],
  },
  en: {
    nav: ["On this page", "What you can learn", "What IQ means", "Score ranges", "Historical figures", "How IQ is calculated", "IQ and age", "Mensa eligibility", "Taking the test", "Online test accuracy", "FAQ"],
    example: ["How to read 34/52", "Illustrative result", "Correct answers", "Accuracy", "65.4% is the share of questions answered correctly. A percentile describes where a score falls in a reference group.", "Read about norms and percentiles"],
    basics: {
      title: "What is an IQ test?",
      intro: "IQ stands for intelligence quotient. In a standardized intelligence test, a person completes a set of tasks under specified conditions, and the result is interpreted against relevant norms. A battery may combine tasks involving verbal comprehension, visual-spatial reasoning and working memory. The exact coverage depends on the test.",
      timeline: [
        ["1905", "Binet and Simon", "Developed a scale to help identify children who needed additional educational support."],
        ["1916", "Stanford–Binet", "Terman revised and normed the scale for use in the United States."],
        ["1939", "Wechsler–Bellevue", "Combined verbal and performance tasks in an adult intelligence test."],
        ["Today", "Norms and measurement error", "Interpret a formal score alongside its reference group, administration conditions and precision."],
      ],
      source: "Read a history of intellectual assessment",
    },
    scoring: {
      title: "How are IQ scores calculated? Bell curves and percentiles",
      intro: "A standardized test scores the answers according to its manual and converts raw results using the relevant norm tables. Rules vary by instrument. The graph illustrates a theoretical normal distribution with a mean of 100 and a standard deviation of 15.",
      figure: "Theoretical distribution on a standard IQ scale",
      example: "On this model, 100 is around the 50th percentile and 115 is around the 84th. On FermatMind, 34/52 means 34 correct answers and 65.4% accuracy. The graph cannot convert either number to an IQ or a population percentile.",
      source: "Read about the standard scale",
    },
    age: {
      title: "What is the average IQ by age?",
      intro: "When a test uses age-specific norms, each age group’s average standard score is typically set near 100. Two people of different ages who score 100 are each near the mean for their age group. Their raw performance on the same task may still differ.",
      points: [
        ["New problems and accumulated knowledge change differently", "Research finds that processing speed, memory and vocabulary reach their best performance at different ages. A group trend cannot predict an individual’s trajectory."],
        ["FermatMind uses one scoring rule", "Optional age information does not affect your 52-question score. The result describes your answers on this attempt and cannot compare standardized IQ across ages."],
      ],
      source: "Read the Hartshorne and Germine study",
    },
    mensa: {
      title: "What IQ score qualifies you for Mensa?",
      intro: "Mensa International requires a result in the top 2% on an approved test that was properly supervised. The equivalent score depends on the scale. Check your local chapter for accepted tests and documentation.",
      percentile: "percentile",
      comparison: "Online practice, Mensa admission or professional assessment?",
      columns: ["Option", "When to use it", "What you receive"],
      rows: [
        ["FermatMind’s 52-question test", "Try reasoning tasks and review this attempt", "Correct-answer count and accuracy, with a public sample report"],
        ["Mensa admission test", "Apply for Mensa membership", "The chapter determines whether the accepted result meets its requirement"],
        ["Professional assessment", "Obtain a formal report or answer a specific assessment question", "A professional selects an instrument and explains the results, precision and limits"],
      ],
      note: "A FermatMind result cannot serve as evidence for admission to these organizations.",
    },
    process: {
      title: "How does FermatMind’s 52-question IQ test work?",
      steps: [
        ["Answer 52 questions", "You’ll see 42 core reasoning questions and 10 supplementary tasks. Allow about 30 minutes. There is no overall time limit, though memory material appears briefly."],
        ["Submit for scoring", "Each correct answer earns one point, and incorrect answers earn zero. Age, gender and current activity are optional and do not affect scoring."],
        ["Read your result", "See your correct-answer count and accuracy for free. You can preview the public sample and decide whether to buy the full report."],
      ],
      start: "Go to the free test",
    },
    accuracy: {
      title: "Are online IQ tests accurate?",
      intro: "Some studies have found similar results for specific cognitive tasks online and in the lab. This evidence applies to the tasks and conditions studied. Devices, distractions, language familiarity and repeat attempts can affect performance.",
      points: [
        ["Reliability is about consistency", "Would a person score similarly again under comparable conditions? Remembering items from a first attempt can affect that comparison."],
        ["Validity is about how a score is interpreted and used", "Reviewing a practice session and making a clinical, educational or selection decision require different evidence. FermatMind’s 52-question result describes this attempt."],
      ],
      research: "Read the study comparing web and lab tasks",
      standards: "See the Standards for Educational and Psychological Testing",
    },
    faq: ["IQ test frequently asked questions", "Taking the test", "Understanding your result"],
  },
} as const;

export function getIqLandingGuide(locale: DisplayLocale) {
  return guideCopy[locale];
}
