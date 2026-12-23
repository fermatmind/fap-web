import type { DisplayLocale } from "@/lib/i18n/locales";

export type MbtiGuideGroupKey = "NT" | "NF" | "SJ" | "SP";

export type MbtiGuideType = {
  code: string;
  group: MbtiGuideGroupKey;
  nickname: Record<DisplayLocale, string>;
  focus: Record<DisplayLocale, string>;
  pairNote: Record<DisplayLocale, string>;
};

export const MBTI_GUIDE_GROUPS: readonly MbtiGuideGroupKey[] = ["NT", "NF", "SJ", "SP"];

export const MBTI_GUIDE_TYPES: readonly MbtiGuideType[] = [
  {
    code: "INTJ",
    group: "NT",
    nickname: { en: "Architect", zh: "建筑师", "zh-TW": "架構師" },
    focus: {
      en: "Builds a long-range framework first, then decides which steps are worth the effort.",
      zh: "先搭建长期框架，再决定哪些步骤值得投入；重视独立判断。",
      "zh-TW": "先建立長期架構，再決定哪些步驟值得投入；重視獨立判斷。",
    },
    pairNote: {
      en: "Compare INTP (J/P). When planning a trip, would you prefer to settle the itinerary early or leave dates open while you explore?",
      zh: "对照 INTP（J/P）。计划旅行时，你更喜欢早点敲定行程，还是先留出调整的余地？",
      "zh-TW": "對照 INTP（J/P）。規劃旅行時，你想先敲定行程，還是多留一點調整空間？",
    },
  },
  {
    code: "INTP",
    group: "NT",
    nickname: { en: "Logician", zh: "逻辑学家", "zh-TW": "邏輯學家" },
    focus: {
      en: "Takes rules and models apart to see how they work before adopting them.",
      zh: "喜欢拆解规则和模型，弄懂原理后再决定是否采用。",
      "zh-TW": "喜歡拆解規則與模型，弄懂原理後再決定是否採用。",
    },
    pairNote: {
      en: "Compare INTJ (J/P). Keep the dates flexible or book early? Notice which feels easier without a deadline.",
      zh: "对照 INTJ（J/P）。出发日期可以再选时，你会安心地等一等，还是订好票才踏实？",
      "zh-TW": "對照 INTJ（J/P）。出發日期還能調整時，你會想再等等，還是訂好票才安心？",
    },
  },
  {
    code: "ENTJ",
    group: "NT",
    nickname: { en: "Commander", zh: "指挥官", "zh-TW": "指揮官" },
    focus: {
      en: "Sets goals, organizes resources, and pushes decisions into motion.",
      zh: "倾向设定目标、组织资源并推动决定落地。",
      "zh-TW": "傾向設定目標、組織資源並推動決定落實。",
    },
    pairNote: {
      en: "Compare ENTP (J/P). With several viable proposals, would you set a direction now or keep another option in play?",
      zh: "对照 ENTP（J/P）。几份方案都可行时，你想先定方向，还是再保留一个选项？",
      "zh-TW": "對照 ENTP（J/P）。幾個方案都可行時，你想先定方向，還是多保留一個選項？",
    },
  },
  {
    code: "ENTP",
    group: "NT",
    nickname: { en: "Debater", zh: "辩论家", "zh-TW": "辯論家" },
    focus: {
      en: "Compares several possibilities and tests ideas through discussion.",
      zh: "习惯先比较多种可能和假设，再在讨论中检验想法。",
      "zh-TW": "習慣先比較多種可能與假設，再在討論中檢驗想法。",
    },
    pairNote: {
      en: "Compare ENTJ (J/P). Once a proposal looks workable, do you still enjoy exploring alternatives?",
      zh: "对照 ENTJ（J/P）。方案已经可行，你还想继续探索其他选项吗？",
      "zh-TW": "對照 ENTJ（J/P）。提案已經可行，你還想試試其他選項嗎？",
    },
  },
  {
    code: "INFJ",
    group: "NF",
    nickname: { en: "Advocate", zh: "提倡者", "zh-TW": "提倡者" },
    focus: {
      en: "Reads the meaning behind words and their long-term impact, with attention to values.",
      zh: "留意话语背后的含义与长期影响，重视价值一致。",
      "zh-TW": "留意話語背後的含義與長期影響，重視價值一致。",
    },
    pairNote: {
      en: "Compare INFP (J/P). For a personal project, do you like to set milestones or let the next step emerge as you go?",
      zh: "对照 INFP（J/P）。安排个人项目时，你喜欢先定好阶段目标，还是边做边决定下一步？",
      "zh-TW": "對照 INFP（J/P）。安排個人計畫時，你喜歡先訂好階段目標，還是邊做邊決定下一步？",
    },
  },
  {
    code: "INFP",
    group: "NF",
    nickname: { en: "Mediator", zh: "调停者", "zh-TW": "調停者" },
    focus: {
      en: "Uses personal values to make sense of experience and clarify what matters.",
      zh: "以个人价值为线索理解经历，愿意花时间辨明真正在乎的事。",
      "zh-TW": "以個人價值為線索理解經歷，願意花時間辨明真正在乎的事。",
    },
    pairNote: {
      en: "Compare INFJ (J/P). How much freedom to change course do you want after starting a project?",
      zh: "对照 INFJ（J/P）。计划启动后，你希望给自己留下多少改变方向的空间？",
      "zh-TW": "對照 INFJ（J/P）。計畫開始後，你希望保留多少調整方向的空間？",
    },
  },
  {
    code: "ENFJ",
    group: "NF",
    nickname: { en: "Protagonist", zh: "主人公", "zh-TW": "主人公" },
    focus: {
      en: "Attends to group atmosphere and growth, often aligning direction and relationships.",
      zh: "关注团队氛围与人的成长，常主动协调方向与关系。",
      "zh-TW": "關注團體氛圍與人的成長，常主動協調方向與關係。",
    },
    pairNote: {
      en: "Compare ENFP (J/P). When organising a reunion, would you settle on a format early or leave room for last-minute ideas?",
      zh: "对照 ENFP（J/P）。筹办聚会时，你想早点定好形式，还是给临时的新点子留些空间？",
      "zh-TW": "對照 ENFP（J/P）。籌辦聚會時，你想早點決定活動形式，還是保留彈性，隨時加入新點子？",
    },
  },
  {
    code: "ENFP",
    group: "NF",
    nickname: { en: "Campaigner", zh: "竞选者", "zh-TW": "競選者" },
    focus: {
      en: "Stays curious about new possibilities and people's stories, exploring before narrowing.",
      zh: "对新可能和人的故事保持兴趣，喜欢先探索再收敛方向。",
      "zh-TW": "對新可能與人的故事保持興趣，喜歡先探索再收斂方向。",
    },
    pairNote: {
      en: "Compare ENFJ (J/P). Would a fixed programme for the reunion feel helpful or restrictive?",
      zh: "对照 ENFJ（J/P）。聚会流程提前定好，你觉得省心还是受限？",
      "zh-TW": "對照 ENFJ（J/P）。聚會流程事先排好，你覺得省心還是受限？",
    },
  },
  {
    code: "ISTJ",
    group: "SJ",
    nickname: { en: "Logistician", zh: "物流师", "zh-TW": "物流師" },
    focus: {
      en: "Relies on facts, commitments, and repeatable routines to finish what is started.",
      zh: "重视事实、承诺和可重复的流程，倾向稳稳把事做完。",
      "zh-TW": "重視事實、承諾與可重複的流程，傾向穩穩把事情做完。",
    },
    pairNote: {
      en: "Compare ISFJ (T/F). When someone asks for an exception, what carries more weight for you, a consistent rule or the impact on the person?",
      zh: "对照 ISFJ（T/F）。有人申请破例时，你更看重规则能否一致执行，还是决定对当事人的影响？",
      "zh-TW": "對照 ISFJ（T/F）。有人希望破例時，你比較在意規則能否一致適用，還是決定會如何影響當事人？",
    },
  },
  {
    code: "ISFJ",
    group: "SJ",
    nickname: { en: "Defender", zh: "守卫者", "zh-TW": "守衛者" },
    focus: {
      en: "Notices specific needs and details, supporting others through steady action.",
      zh: "留意具体需求与细节，常用稳定行动照顾身边的人。",
      "zh-TW": "留意具體需求與細節，常用穩定行動照顧身邊的人。",
    },
    pairNote: {
      en: "Compare ISTJ (T/F). How do you weigh a particular hardship against a rule that applies to everyone?",
      zh: "对照 ISTJ（T/F）。个人有特殊困难时，你如何权衡具体处境和统一规则？",
      "zh-TW": "對照 ISTJ（T/F）。有人遇到特殊困難時，你會如何權衡個別處境與共同規範？",
    },
  },
  {
    code: "ESTJ",
    group: "SJ",
    nickname: { en: "Executive", zh: "总经理", "zh-TW": "總經理" },
    focus: {
      en: "Clarifies standards, roles, and schedules so plans move forward.",
      zh: "倾向明确标准、分工与进度，让事情按计划推进。",
      "zh-TW": "傾向明確標準、分工與進度，讓事情按計畫推進。",
    },
    pairNote: {
      en: "Compare ESFJ (T/F). When reassigning work, do you first weigh common criteria or what the change means to each teammate?",
      zh: "对照 ESFJ（T/F）。重新分工时，你会先权衡统一的分配标准，还是变化对每位成员的意义？",
      "zh-TW": "對照 ESFJ（T/F）。重新分工時，你會先考量一致的分配原則，還是調整對每位成員的影響？",
    },
  },
  {
    code: "ESFJ",
    group: "SJ",
    nickname: { en: "Consul", zh: "执政官", "zh-TW": "執政官" },
    focus: {
      en: "Focuses on harmony and practical care, organizing people to get things done.",
      zh: "关注关系和谐与实际照料，愿意组织大家一起完成事情。",
      "zh-TW": "關注關係和諧與實際照料，願意組織大家一起完成事情。",
    },
    pairNote: {
      en: "Compare ESTJ (T/F). How much do individual commitments shape what you consider a fair workload?",
      zh: "对照 ESTJ（T/F）。分配工作时，个人已有的承诺会怎样影响你对公平的判断？",
      "zh-TW": "對照 ESTJ（T/F）。分配工作時，個人原有的承諾會如何影響你對公平的判斷？",
    },
  },
  {
    code: "ISTP",
    group: "SP",
    nickname: { en: "Virtuoso", zh: "鉴赏家", "zh-TW": "鑑賞家" },
    focus: {
      en: "Prefers hands-on troubleshooting and practical fixes for concrete problems.",
      zh: "偏好直接观察和动手排查，在具体问题里找出可行解法。",
      "zh-TW": "偏好直接觀察與動手排查，在具體問題裡找出可行解法。",
    },
    pairNote: {
      en: "Compare ISFP (T/F). When choosing a repair, do you give more weight to comparable performance or to what the owner values most?",
      zh: "对照 ISFP（T/F）。挑选维修方案时，你更看重可比较的性能指标，还是物主最珍视的使用体验？",
      "zh-TW": "對照 ISFP（T/F）。選擇維修方案時，你更重視可比較的效能數據，還是物主最在意的使用感受？",
    },
  },
  {
    code: "ISFP",
    group: "SP",
    nickname: { en: "Adventurer", zh: "探险家", "zh-TW": "探險家" },
    focus: {
      en: "Values authentic feeling and present experience, expressing values through concrete action.",
      zh: "重视真实感受与当下体验，常通过具体行动表达价值。",
      "zh-TW": "重視真實感受與當下體驗，常透過具體行動表達價值。",
    },
    pairNote: {
      en: "Compare ISTP (T/F). If a repair changes a treasured feature, how do you weigh that loss against a technical improvement?",
      zh: "对照 ISTP（T/F）。修好物件却会失去珍爱的细节，你会怎样权衡感情和性能？",
      "zh-TW": "對照 ISTP（T/F）。修好物品卻會失去珍惜的細節，你會怎麼權衡情感和效能？",
    },
  },
  {
    code: "ESTP",
    group: "SP",
    nickname: { en: "Entrepreneur", zh: "企业家", "zh-TW": "企業家" },
    focus: {
      en: "Responds quickly, testing options in real situations and adjusting on the spot.",
      zh: "反应快，习惯在真实情境中试探并立即调整做法。",
      "zh-TW": "反應快，習慣在真實情境中試探並立即調整做法。",
    },
    pairNote: {
      en: "Compare ESFP (T/F). If an event has to move, do you first compare the practical trade-offs or consider who might feel left out?",
      zh: "对照 ESFP（T/F）。活动临时换场地，你会先比较各方案的利弊，还是先想哪些人可能因此无法参加？",
      "zh-TW": "對照 ESFP（T/F）。活動臨時換場地，你會先比較各方案的利弊，還是先想哪些人可能因此無法參加？",
    },
  },
  {
    code: "ESFP",
    group: "SP",
    nickname: { en: "Entertainer", zh: "表演者", "zh-TW": "表演者" },
    focus: {
      en: "Brings energy to the room and focuses on present experience and interaction.",
      zh: "善于带动现场气氛，关注当下体验与实际互动。",
      "zh-TW": "善於帶動現場氣氛，關注當下體驗與實際互動。",
    },
    pairNote: {
      en: "Compare ESTP (T/F). How would you weigh a guest’s needs against the overall cost of a venue change?",
      zh: "对照 ESTP（T/F）。个别来宾的需要与换场地的整体成本冲突时，你会怎样取舍？",
      "zh-TW": "對照 ESTP（T/F）。來賓的個別需求和更換場地的整體費用有衝突時，你會怎麼取捨？",
    },
  },
];
