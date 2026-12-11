import { hollandFaq, hollandText, type HollandLocale } from "./hollandLanding";

export function hollandEditorialFaq(locale: HollandLocale) {
  if (locale === "zh") return [
    { question: hollandFaq[0].question, answer: "霍兰德测试测的是你对六类工作活动的喜欢程度：现实型 R、研究型 I、艺术型 A、社会型 S、企业型 E 和常规型 C。比如喜欢排查故障和喜欢解释问题，可以分别看对应活动的分数。结果适合帮你挑两三类想进一步接触或实际试做的活动。" },
    { question: hollandFaq[1].question, answer: "60 题通常约 8 分钟，免注册即可开始。每题按你对活动的喜欢程度选一档，完成后在作答的浏览器免费查看六维兴趣图、各维分数、三字代码和基础解读。看报告时先比较六维的整体形状，再用三字代码查找想深入了解的活动。" },
    { question: hollandFaq[2].question, answer: "先从报告挑两个兴趣方向，再各找一个能核对的选项。选专业时看必修课的大纲和真实作业，转行时看两份当地职缺的高频任务与入行要求。各试做一项小任务，或与从业者聊一次，再把反馈、技能差距、时间和收入条件放在一起比较。" },
    { question: "需要购买深度报告才能看结果吗？", answer: "完成 60 题即可免费查看六维兴趣分、三字代码和基础解读。你可以先用这三项信息比较兴趣分布，选一项活动试做，再决定是否按次选购深度报告。开测前可以直接打开固定 IAR 公开样张，先熟悉报告各部分的读法，自己的结果则以实际作答为准。" },
    { question: "霍兰德能代替选专业或求职决定吗？", answer: "霍兰德结果适合用来缩小探索范围。比如研究型分数较高，可以先查课程或岗位是不是常做资料分析，再用一项小任务检验自己愿不愿意持续做。作出决定前，还要核对技能、课程要求、当地入行条件和预算，把兴趣与这些实际信息一起考虑。" },
  ];
  const t = hollandText(locale);
  return [
    {
      question: t("", "What does the Holland career interest test measure?", "霍蘭德職業興趣測驗在測什麼？"),
      answer: t("", "It measures how much you enjoy six kinds of work activity: Realistic, Investigative, Artistic, Social, Enterprising and Conventional. Troubleshooting equipment and explaining a problem can appeal for different reasons. Use the six scores to pick two or three types of activity you would like to try.", "測驗衡量你對六類工作活動的喜好：實作型 R、研究型 I、藝術型 A、社會型 S、企業型 E 和事務型 C。喜歡排除故障和喜歡解釋問題，可以分別查看對應的活動分數，再挑兩三類想進一步接觸或試做的活動。"),
    },
    {
      question: t("", "How long does the test take, and are the results free?", "60 題要做多久？結果可以免費看嗎？"),
      answer: t("", "The 60 questions take about eight minutes and require no account. Rate each activity by how much you would enjoy it. In the same browser, you can see your six-score chart, individual scores, three-letter code and basic interpretation for free. Read the whole profile first, then use your code to look for activities to explore.", "60 題通常約 8 分鐘，不必註冊就能開始。每題依你對活動的喜歡程度選答。完成後，可在作答的瀏覽器免費查看六型興趣圖、各型分數、三字何倫碼和基本解讀。建議先看六型輪廓，再用何倫碼找想深入探索的活動。"),
    },
    {
      question: t("", "How can I use my Holland results to choose a major or change careers?", "如何用霍蘭德結果選系或準備轉職？"),
      answer: t("", "Pick two interests from your report and find a concrete option for each. For a major, check required courses and actual assignments. For a career change, look up frequent tasks and entry requirements in two local postings. Try a small task or talk to a practitioner, then weigh feedback, skill gaps, time and pay.", "先從報告挑兩個興趣方向，各找一個能核對的選項。選系時查必修課綱和實際作業；轉職時查兩則本地職缺的高頻任務與入行要求。各試一項小任務，或和從業者聊聊，再一起比較回饋、技能差距、時間和收入條件。"),
    },
    {
      question: t("", "Do I need to buy the in-depth report to see my results?", "一定要購買深度報告才能看結果嗎？"),
      answer: t("", "Your six interest scores, three-letter code and basic interpretation are free after you finish the 60 questions. Use those to choose an activity to try before deciding whether to buy the in-depth report as a one-time purchase. Preview the public IAR sample to learn the layout. Your own results will reflect your answers.", "完成 60 題即可免費查看六型分數、三字何倫碼和基本解讀。可以先用這些資訊找一項活動試做，再決定要不要單次選購深度報告。開測前可先用公開 IAR 範例熟悉版面，自己的結果依實際作答而定。"),
    },
    {
      question: t("", "Can the test decide which major or job I should choose?", "霍蘭德測驗能替我決定要選哪個科系或工作嗎？"),
      answer: t("", "Use your results to narrow your options. If Investigative ranks high, check how often the program or job involves analyzing information, and try one small task to see whether you would keep doing it. When you decide, weigh your interests alongside skills, course requirements, local entry routes and budget.", "霍蘭德結果適合用來縮小探索範圍。比如研究型分數高，可以先查課程或職務是否常做資料分析，再試一項小任務，看看自己想不想持續投入。真正做決定時，把興趣、技能、課程要求、本地入行條件和預算一起考量。"),
    },
  ];
}

export function hollandEditorialSlots(locale: HollandLocale) {
  const t = hollandText(locale);
  return [
    {number:"00", id:"holland-deliverables", source:t("测试能告诉你什么","What the test tells you","測驗能告訴你什麼"),
      title:t("霍兰德职业兴趣测试能告诉你什么？","What can a Holland Code test tell you?","霍蘭德職業興趣測驗能告訴你什麼？"),
      question:t("为什么要做霍兰德职业兴趣测试？","Why take the test?","為什麼做這個測驗？")},
    {number:"01", id:"holland-history", source:t("认识 IQ 测试","Understanding IQ","認識智力測驗"),
      title:t("什么是霍兰德职业兴趣测试？","What is the Holland career interest test?","什麼是何倫碼測驗？"),
      question:t("霍兰德测试为什么要问工作活动？","The model and its origins","從六類工作活動說起")},
    {number:"09", id:"holland-careers", source:t("费马报告怎么看","Reading your report","怎麼看費馬報告"),
      title:t("霍兰德六种职业兴趣，对应哪些工作任务？","What kinds of work go with the six RIASEC interests?","RIASEC 六型興趣對應哪些工作任務？"),
      question:t("从报告到行动","From scores to action","從報告到行動")},
    {number:"10", id:"holland-fit", source:t("测量学背景","Measurement background","心理計量背景"),
      title:t("霍兰德职业兴趣测试依据什么理论？","What theory is the Holland test based on?","霍蘭德職業興趣測驗的理論基礎是什麼？"),
      question:t("六种兴趣如何关联？","How do the six interests relate?","六型興趣怎麼互相關聯？"),tone:"warm"},
    {number:"02", id:"faq-riasec-code", source:t("阅读分数区间","Reading score bands","看懂分數區間"),
      title:t("霍兰德测试结果怎么看？","How do you read your Holland Code results?","如何解讀霍蘭德測驗結果與何倫碼？"),
      question:t("六维分数接近时，三字代码怎么读？","How should you read the six scores?","怎麼看六型分數？")},
    {number:"03", id:"holland-role-stories", source:t("历史人物的智商 · 八张人物卡","Historical IQ estimates · eight portrait cards","歷史人物的智商・八張人物卡"),
      title:t("历史人物的工作如何对应霍兰德职业兴趣？","How do historical figures’ tasks illustrate RIASEC interests?","從歷史人物的工作認識 RIASEC 興趣"),
      question:t("为什么先看活动，再看人物？","How do people choose their work?","實際的職涯選擇如何形成？")},
    {number:"04", id:"holland-method", source:t("IQ 量尺与计分","IQ scales and scoring","IQ 量尺與計分"),
      title:t("霍兰德 60 题怎么计分？","How is the 60-question Holland test scored?","霍蘭德 60 題怎麼計分？"),
      question:t("原始分怎样变成六维兴趣分？","From answers to scores","從答案到分數"),tone:"warm"},
    {number:"05", id:"holland-life-stages", source:t("年龄与认知表现 · 分龄图","Age and cognition · age-band chart","年齡與認知表現・分齡圖"),
      title:t("职业兴趣会随年龄变化吗？","Do career interests change with age?","職業興趣會隨年齡改變嗎？"),
      question:t("霍兰德结果在选专业、求职与转行时怎么用？","Study, first jobs and career changes","選系、求職與轉職")},
    {number:"06", id:"holland-comparison", source:t("门萨与专业评估 · 选型表","Mensa and assessment · comparison table","門薩與專業評估・工具對照表"),
      title:t("霍兰德测试推荐的职业，真的适合我们吗？","Are the careers suggested by your Holland results a good fit?","霍蘭德測驗推薦的職業，真的適合你嗎？"),
      question:t("怎样判断报告里的职业值不值得尝试？","Choose by purpose","依用途選工具")},
    {number:"07", id:"holland-flow", source:t("52 题作答流程 · 规格参数","How the test works · specifications","52 題作答流程・技術規格"),
      title:t("霍兰德职业兴趣测试怎么做？","How does the 60-question RIASEC test work?","霍蘭德職業興趣測驗怎麼做？"),
      question:t("从作答到六维兴趣报告","Taking the test","作答與規格"), tone:"dark"},
    {number:"08", id:"holland-measurement-evidence", source:t("准确性与误差 · 区间图","Accuracy and error · interval figure","準確性與測量誤差・區間圖"),
      title:t("在线霍兰德职业兴趣测试准吗？怎么看信度、效度和分差","How accurate is the online Holland test? Reliability, validity, and score differences","線上霍蘭德測驗準嗎？如何解讀信度、效度與分數差距"),
      question:t("测量证据与结果边界","What evidence supports score interpretation?","哪些證據能支持分數解讀？")},
    {number:"11", id:"holland-evidence", source:t("认知与工作表现","Cognition and work","認知與工作表現"),
      title:t("职业兴趣能预测工作表现和满意度吗？","Do career interests predict job performance and satisfaction?","職業興趣能預測工作表現與工作滿意度嗎？"),
      question:t("研究发现了什么？","What does the research show?","研究發現了什麼？")},
    {number:"13", id:"holland-faq", source:t("常见问题","FAQ","常見問題"),
      title:t("常见问题","Frequently asked questions","常見問題"),
      question:t("开测前还想知道什么？","What else should you know before starting?","開始前還想知道什麼？")},
  ] as const;
}
