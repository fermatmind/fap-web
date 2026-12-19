import type { DisplayLocale } from "@/lib/i18n/locales";

export type EnneagramTypeNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type Copy = Record<DisplayLocale, string>;

export type EnneagramWingNote = {
  code: string;
  note: Copy;
};

export type EnneagramTypeEditorial = {
  n: EnneagramTypeNumber;
  coreFocus: Copy;
  coreFear: Copy;
  wings: [EnneagramWingNote, EnneagramWingNote];
  stress: { type: EnneagramTypeNumber; note: Copy };
  growth: { type: EnneagramTypeNumber; note: Copy };
  contrast: { type: EnneagramTypeNumber; note: Copy };
  workRelation: Copy;
  boundary: Copy;
};

export const ENNEAGRAM_TYPE_NUMBERS: readonly EnneagramTypeNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const ENNEAGRAM_TYPE_EDITORIAL: Readonly<Record<EnneagramTypeNumber, EnneagramTypeEditorial>> = {
  1: {
    n: 1,
    coreFocus: {
      zh: "把事做对、守住原则，并对自己的行为负责。",
      "zh-TW": "把事情做對、守住原則，並對自己的行為負責。",
      en: "Getting things right, upholding principles, and staying accountable for one's own actions.",
    },
    coreFear: {
      zh: "自己不够好、有缺陷，或行为违背了应守的标准。",
      "zh-TW": "自己不夠好、有缺陷，或行為違背了應守的標準。",
      en: "Being flawed, or failing to meet the standards one should uphold.",
    },
    wings: [
      {
        code: "1w9",
        note: {
          zh: "纠正方式更克制：先忍住、自己整理，宁可默默把标准拉回来，也不太愿意当面起冲突。",
          "zh-TW": "糾正方式較克制：先忍住、自己整理，寧可默默把標準拉回來，也不太願意當面起衝突。",
          en: "Correction stays restrained: you hold back, sort things out privately, and quietly restore the standard rather than confront someone head-on.",
        },
      },
      {
        code: "1w2",
        note: {
          zh: "更愿意直接介入：会主动提醒、指导别人改进，把“应该做到”变成对身边人的要求。",
          "zh-TW": "更願意直接介入：會主動提醒、指導別人改進，把「應該做到」變成對身邊人的要求。",
          en: "You step in more directly — reminding, coaching, and telling people what should be done — turning 'it ought to be right' into a demand on those around you.",
        },
      },
    ],
    stress: {
      type: 4,
      note: {
        zh: "压力大时，可能从“纠正问题”转为内疚和自我怀疑：反复想自己是不是不够好，情绪变得沉重、敏感。",
        "zh-TW": "壓力大時，可能從「糾正問題」轉為內疚和自我懷疑：反覆想自己是不是不夠好，情緒變得沉重、敏感。",
        en: "Under strain, correcting can turn inward into guilt and self-doubt: replaying whether you are good enough, with a heavier, more sensitive mood.",
      },
    },
    growth: {
      type: 7,
      note: {
        zh: "允许“够好”就停止：给计划留出一点弹性，接受偶尔的轻松和例外，而不是把所有偏差都当成必须修正的错误。",
        "zh-TW": "允許「夠好」就停下來：給計畫留一點彈性，接受偶爾的輕鬆和例外，而不是把所有偏差都當成必須修正的錯誤。",
        en: "Allow 'good enough' to be the stopping point: leave some slack in the plan and accept occasional ease or exceptions instead of treating every deviation as an error that must be fixed.",
      },
    },
    contrast: {
      type: 6,
      note: {
        zh: "两个人都指出了方案里的错误。1号可能在想，这条规则用在每个人身上都公平吗？6号更想知道，谁来复核，出了问题谁能支持团队？",
        "zh-TW": "兩個人都指出提案有誤。1號可能在想，這條規定用在每個人身上都公平嗎？6號可能先問，誰能複核，出狀況時誰能支援團隊？",
        en: "Two people flag the same error. A One might ask whether it would be fair to apply the rule this way to everyone. A Six might ask who can check the decision and back the team if it goes wrong.",
      },
    },
    workRelation: {
      zh: "工作例：复核对外文件是否达到约定标准；关系例：提醒对方按约定做家务时，先分清在意的是公平还是“做对”。",
      "zh-TW": "工作例：複核對外文件是否達到約定標準；關係例：提醒對方按約定做家務時，先分清在意的是公平還是「做對」。",
      en: "At work, checking a public document against agreed standards; in a close relationship, noticing whether a reminder about chores is about fairness or about doing it 'correctly'.",
    },
    boundary: {
      zh: "工作规定必须复核，也会让人仔细校对。没人检查时，你还会有同样的责任感吗？105 题得分反映你对描述的认同程度，不能评定品格。",
      "zh-TW": "工作規定要複查，也會讓人仔細校對。沒人檢查時，你還有同樣的責任感嗎？105 題的分數反映你對敘述的認同程度，無法評定品格。",
      en: "A job that requires a second check can explain careful proofreading. Do you feel the same responsibility when nobody will review your work? The 105-item score reflects the answers you gave, not a verdict on your character.",
    },
  },
  2: {
    n: 2,
    coreFocus: {
      zh: "被需要、被喜欢，通过关心他人维持亲近。",
      "zh-TW": "被需要、被喜歡，透過關心他人維持親近。",
      en: "Being needed and loved, and staying close by caring for others.",
    },
    coreFear: {
      zh: "不被爱、不被需要，或自己的付出被忽视。",
      "zh-TW": "不被愛、不被需要，或自己的付出被忽視。",
      en: "Being unwanted or unlovable, or having one's care go unnoticed.",
    },
    wings: [
      {
        code: "2w1",
        note: {
          zh: "关心常带着责任感：会提醒、纠正，也替对方把事情做妥当，觉得自己有义务帮到底。",
          "zh-TW": "關心常帶著責任感：會提醒、糾正，也替對方把事情做妥當，覺得自己有義務幫到底。",
          en: "Care carries a sense of duty: you remind, correct, and finish the task for someone because you feel responsible for getting it right.",
        },
      },
      {
        code: "2w3",
        note: {
          zh: "更常用行动和成果表达关心：组织活动、张罗资源，希望自己的付出被看见、被认可。",
          "zh-TW": "較常用行動和成果表達關心：張羅活動、調配資源，希望自己的付出被看見、被肯定。",
          en: "Care is expressed through organizing and results — rallying people, arranging resources — and you want the effort to be seen and appreciated.",
        },
      },
    ],
    stress: {
      type: 8,
      note: {
        zh: "压力大时，原本委婉的照顾可能转成直接施压：追问对方为什么没有回应，或替对方做决定、要求一个明确态度。",
        "zh-TW": "壓力大時，原本委婉的照顧可能轉成直接施壓：追問對方為什麼沒回應，或替對方做決定、要求一個明確表態。",
        en: "Under strain, indirect care can turn into pressure: pressing someone for a response, deciding on their behalf, or demanding a clear sign that you matter.",
      },
    },
    growth: {
      type: 4,
      note: {
        zh: "把「我为你做了什么」换成「我现在感到失落、需要什么」，允许自己承认需要被照顾，而不是用更多付出去修补关系。",
        "zh-TW": "把「我為你做了什麼」換成「我現在感到失落／需要什麼」，允許自己承認需要被照顧，而不是用更多付出去修補關係。",
        en: "Swap 'look at what I did for you' for 'I feel let down, and here is what I need,' letting yourself receive care instead of earning it through more giving.",
      },
    },
    contrast: {
      type: 9,
      note: {
        zh: "同事请你替班。2号答应时可能期待彼此更亲近，9号则可能觉得开口拒绝比调整自己的安排更难。",
        "zh-TW": "同事請你代班。2號答應時可能期待彼此更親近，9號則可能覺得開口婉拒比更動行程還難。",
        en: "A colleague asks you to cover a shift. A Two might say yes hoping to feel closer to that colleague. A Nine might agree because turning them down feels more uncomfortable than changing plans.",
      },
    },
    workRelation: {
      zh: "工作例：看到同事忙不过来时主动接手；关系例：关心对方之后，留意自己是否也在等一句认可。",
      "zh-TW": "工作例：看到同事忙不過來時主動接手；關係例：關心對方之後，留意自己是否也在等一句認可。",
      en: "At work, stepping in when a colleague is overloaded; in a relationship, noticing whether care is also waiting for recognition.",
    },
    boundary: {
      zh: "替班也可能只是礼尚往来。如果拒绝不会影响交情，你会怎么选？105 题的结果无法替你说明这次帮忙的原因。",
      "zh-TW": "代班也可能只是互相幫忙。如果婉拒不會影響交情，你會怎麼選？105 題的結果無法替你說明這次答應的原因。",
      en: "Covering a shift may simply be a fair exchange. If you could decline without affecting the friendship, what would you choose? Your 105-item result cannot tell you why you helped.",
    },
  },
  3: {
    n: 3,
    coreFocus: {
      zh: "把事情做成、被认可，并从成果确认价值。",
      "zh-TW": "把事情做成、被認可，並從成果確認價值。",
      en: "Achieving results, earning recognition, and feeling valuable through accomplishment.",
    },
    coreFear: {
      zh: "没有价值、失败，或不被肯定。",
      "zh-TW": "沒有價值、失敗，或不被肯定。",
      en: "Being worthless, failing, or going unnoticed.",
    },
    wings: [
      {
        code: "3w2",
        note: {
          zh: "追求成果时更在意人：会用魅力、关系和团队气氛推进目标，也希望被喜欢、被需要。",
          "zh-TW": "追求成果時更在意人：會用魅力、關係和團隊氣氛推進目標，也希望被喜歡、被需要。",
          en: "Ambition runs through people: you charm, network, and read the room to move the goal forward, and you want to be liked as well as respected.",
        },
      },
      {
        code: "3w4",
        note: {
          zh: "更在意作品的独特质感与专业身份：不太满足于“赢了”，还想做得有自己的味道。",
          "zh-TW": "更在意作品的獨特質感與專業身分：不太滿足於「贏了」，還想做得有自己的味道。",
          en: "The work itself needs a distinctive stamp; winning is not enough unless the result feels genuinely yours.",
        },
      },
    ],
    stress: {
      type: 9,
      note: {
        zh: "压力大时，原本的推进可能变成拖延和抽离：不想再作决定、回避冲突，或把“先放一放”当作默认回答。",
        "zh-TW": "壓力大時，原本的推進可能變成拖延和抽離：不想再作決定、迴避衝突，或把「先放一放」當成預設回答。",
        en: "Under pressure, drive can flip into stalling and withdrawal — avoiding decisions and conflict, or treating 'let's leave it for now' as the default answer.",
      },
    },
    growth: {
      type: 6,
      note: {
        zh: "在合作里说清楚“我不确定、我需要帮忙”，把承诺和队友当作可依靠的支持，而不是独自证明什么都能搞定。",
        "zh-TW": "在合作裡說清楚「我不確定、我需要幫忙」，把承諾和隊友當成可依靠的支持，而不是獨自證明什麼都搞得定。",
        en: "Say 'I'm not sure, and I need help' in a collaboration; let commitments and teammates be support instead of proving you can handle everything alone.",
      },
    },
    contrast: {
      type: 7,
      note: {
        zh: "项目一结束就接新任务，3号可能想让团队的成绩被看见，7号可能盼着换个题目，摆脱连续几周的重复工作。",
        "zh-TW": "專案剛結束就接下新任務，3號可能想讓團隊的成果被看見，7號可能期待換個題目，跳出連續幾週的例行工作。",
        en: "A project ends and you volunteer for another. A Three might see a chance to prove what the team can deliver. A Seven might be drawn to the chance to try something new after weeks of routine.",
      },
    },
    workRelation: {
      zh: "工作例：主导项目并追踪交付进度；关系例：对方沉默时，先问感受，而不是立刻证明自己做得够好。",
      "zh-TW": "工作例：主導專案並追蹤交付進度；關係例：對方沉默時，先問感受，而不是立刻證明自己做得夠好。",
      en: "At work, leading a project and tracking delivery; in a relationship, asking about feelings instead of proving one's adequacy when the other person goes quiet.",
    },
    boundary: {
      zh: "奖金也能让新任务变得有吸引力。如果没人知道这项成绩，它对你还重要吗？105 题中3号得分高，不能说明能力高低或个人价值。",
      "zh-TW": "獎金也可能讓新任務變得誘人。如果沒人知道這項成果，它對你還重要嗎？105 題中3號的分數無法衡量能力或個人價值。",
      en: "A bonus can make a new assignment attractive. Would the same achievement matter if nobody heard about it? A high Three score on the 105-item form measures neither ability nor worth.",
    },
  },
  4: {
    n: 4,
    coreFocus: {
      zh: "寻找真实自我与意义，希望个人体验被理解。",
      "zh-TW": "尋找真實自我與意義，希望個人經驗被理解。",
      en: "Finding a true sense of self and meaning, and wanting personal experience to be understood.",
    },
    coreFear: {
      zh: "没有独特身份、平凡无意义，或不被看见。",
      "zh-TW": "沒有獨特身分、平凡無意義，或不被看見。",
      en: "Having no meaningful identity or significance.",
    },
    wings: [
      {
        code: "4w3",
        note: {
          zh: "更外放、讲呈现：愿意把独特感受做成作品或成绩，也希望它被看见、被认可。",
          "zh-TW": "較外放、重視呈現：願意把獨特感受做成作品或成績，也希望它被看見、被肯定。",
          en: "More expressive and presentational: you turn a distinct feeling into a piece of work or an achievement and want it seen and recognised.",
        },
      },
      {
        code: "4w5",
        note: {
          zh: "更内收、爱琢磨：倾向独自把感受想透、写成自己的系统，不太在意展示给谁看。",
          "zh-TW": "較內收、愛琢磨：傾向獨自把感受想透、寫成自己的系統，不太在意展示給誰看。",
          en: "More inward and reflective: you work through a feeling alone until it forms a system of your own, with little concern for showing it to anyone.",
        },
      },
    ],
    stress: {
      type: 2,
      note: {
        zh: "压力大时，可能更在意别人怎么回应自己：主动关心、迁就或讨好，来确认关系还在。",
        "zh-TW": "壓力大時，可能更在意別人怎麼回應自己：主動關心、遷就或討好，來確認關係還在。",
        en: "Under strain, you may become more focused on how others respond — reaching out, accommodating, or pleasing to confirm the relationship is still there.",
      },
    },
    growth: {
      type: 1,
      note: {
        zh: "把感受落成可执行的小步骤：先按约定做一点，再回头看是否还符合自己的意义，不等心情完美才行动。",
        "zh-TW": "把感受落成可執行的小步驟：先按約定做一點，再回頭看是否還符合自己的意義，不等心情完美才行動。",
        en: "Turn the feeling into a small executable step: do one agreed thing first, then check whether it still fits your sense of meaning, rather than waiting until the mood is perfect.",
      },
    },
    contrast: {
      type: 9,
      note: {
        zh: "朋友讲起你的经历时漏了一个细节，你没说话。4号可能在想，最能表达自己感受的部分怎么被略过了？9号也可能注意到了，却不愿打断融洽的气氛。",
        "zh-TW": "朋友轉述你的經歷時漏了一個細節，你沒作聲。4號可能在意最能傳達自己感受的部分被略過了，9號也可能注意到了，卻不想打斷愉快的談話。",
        en: "You go quiet when a friend retells your story. A Four might miss a detail that made the experience personal. A Nine might notice the same omission and hesitate to interrupt a friendly conversation.",
      },
    },
    workRelation: {
      zh: "工作例：为作品寻找独特表达；关系例：情绪低落时，先说明需要被听见，还是需要独处。",
      "zh-TW": "工作例：為作品尋找獨特表達；關係例：情緒低落時，先說明需要被聽見，還是需要獨處。",
      en: "At work, giving a piece a distinct voice; in a relationship, saying whether distress calls for being heard or for time alone.",
    },
    boundary: {
      zh: "辛苦了一周，谁都可能觉得被忽略。轻松的时候，你也常希望别人理解那份独特的感受吗？单次 105 题结果难以区分一时心情和长期倾向。",
      "zh-TW": "忙了一週，誰都可能覺得被忽略。日子輕鬆時，你也常希望別人懂得那份獨特的感受嗎？單次 105 題結果難以區分一時心情和長期傾向。",
      en: "After a difficult week, anyone might feel overlooked. On easier days, do you still wish others understood that part of you? The 105-item score cannot separate a passing mood from a lasting pattern.",
    },
  },
  5: {
    n: 5,
    coreFocus: {
      zh: "理解世界、保持胜任感，并守住时间与精力。",
      "zh-TW": "理解世界、保持勝任感，並守住時間與精力。",
      en: "Understanding how things work, feeling competent, and protecting time and energy.",
    },
    coreFear: {
      zh: "无能、被淹没，或资源被耗尽。",
      "zh-TW": "無能、被淹沒，或資源被耗盡。",
      en: "Being incompetent, overwhelmed, or drained of resources.",
    },
    wings: [
      {
        code: "5w4",
        note: {
          zh: "研究带着个人趣味和审美：更愿意深入一个偏门主题，把理解变成自己的表达。",
          "zh-TW": "研究帶著個人趣味和審美：更願意深入一個冷門主題，把理解變成自己的表達。",
          en: "Inquiry carries a personal, aesthetic bent: you dig into an offbeat subject and turn understanding into your own expression.",
        },
      },
      {
        code: "5w6",
        note: {
          zh: "研究更务实：偏向查证、列清单、找可靠来源，确保方案能用、细节经得起追问。",
          "zh-TW": "研究較務實：偏向查證、列清單、找可靠來源，確保方案能用、細節經得起追問。",
          en: "Inquiry stays practical: you verify sources, make checklists, and want a plan that works and details that survive questioning.",
        },
      },
    ],
    stress: {
      type: 7,
      note: {
        zh: "压力大时，可能突然打开很多新话题、刷信息或临时改计划，用新鲜刺激盖过“快撑不住”的感觉。",
        "zh-TW": "壓力大時，可能突然打開很多新話題、猛刷資訊或臨時改計畫，用新鮮刺激蓋過「快撐不住」的感覺。",
        en: "Under strain, you may suddenly open many new topics, scroll for stimulation, or change plans on impulse to drown out the sense of being overwhelmed.",
      },
    },
    growth: {
      type: 8,
      note: {
        zh: "把已经弄懂的一部分拿去试做、表态或争取资源，让身体进入现场，而不是等理解百分之百完整才参与。",
        "zh-TW": "把已經弄懂的一部分拿去試做、表態或爭取資源，讓身體進入現場，而不是等理解百分之百完整才參與。",
        en: "Take what you already understand into action — try it, state a position, or ask for resources — letting your body enter the room before understanding is complete.",
      },
    },
    contrast: {
      type: 9,
      note: {
        zh: "临时收到聚会邀请，两人都婉拒了。5号可能想留出独处恢复精力的时间，9号可能担心又要在争执的朋友之间选边。",
        "zh-TW": "臨時收到聚餐邀約，兩人都婉拒了。5號可能想保留獨處、恢復精神的時間，9號可能擔心又得在吵架的朋友之間選邊站。",
        en: "You decline a last-minute invitation. A Five might want to protect an evening set aside to recharge. A Nine might want to avoid being drawn into a dispute between friends.",
      },
    },
    workRelation: {
      zh: "工作例：先研究清楚再发言或交付；关系例：需要空间时直接说明时间与原因，避免无声消失。",
      "zh-TW": "工作例：先研究清楚再發言或交付；關係例：需要空間時直接說明時間與原因，避免無聲消失。",
      en: "At work, researching before speaking or delivering; in a relationship, naming the time and reason for space instead of going silent.",
    },
    boundary: {
      zh: "连上几天夜班后，你也许只是需要补觉。休息充分时，你还想为自己留出多少时间？105 题里的5号分数不能衡量智力。",
      "zh-TW": "連上幾天夜班後，你可能只是需要補眠。睡飽時，你還想留多少時間給自己？105 題裡的5號分數無法衡量智力。",
      en: "After several late shifts, you may simply need sleep. On a rested day, how much time do you still want to keep for yourself? A Five score on the 105-item form says nothing about intelligence.",
    },
  },
  6: {
    n: 6,
    coreFocus: {
      zh: "确认可靠的支持与依据，在不确定中保持安全。",
      "zh-TW": "確認可靠的支持與依據，在不確定中保持安全。",
      en: "Finding dependable support and trustworthy grounds amid uncertainty.",
    },
    coreFear: {
      zh: "失去支持、没有依据，或无法应对风险。",
      "zh-TW": "失去支持、沒有依據，或無法應對風險。",
      en: "Being left without support or guidance, or unable to handle risk.",
    },
    wings: [
      {
        code: "6w5",
        note: {
          zh: "面对不确定偏向自己查清：先收集证据、想好方案，再决定要不要说或者求助。",
          "zh-TW": "面對不確定偏向自己查清：先收集證據、想好方案，再決定要不要說或者求助。",
          en: "Faced with uncertainty you lean toward checking things yourself: gather evidence, work out a plan, then decide whether to speak or ask for help.",
        },
      },
      {
        code: "6w7",
        note: {
          zh: "面对不确定更愿意找人商量：通过聊天、伙伴和备选计划获得安心，也更愿意先动起来。",
          "zh-TW": "面對不確定更願意找人商量：透過聊天、夥伴和備選計畫獲得安心，也更願意先動起來。",
          en: "Faced with uncertainty you lean toward talking it through: conversation, companionship, and fallback options bring reassurance, and you move sooner.",
        },
      },
    ],
    stress: {
      type: 3,
      note: {
        zh: "压力大时，可能急着证明“我没事”：变得特别忙、特别拼，用表现和成果压住不安。",
        "zh-TW": "壓力大時，可能急著證明「我沒事」：變得特別忙、特別拚，用表現和成果壓住不安。",
        en: "Under strain, you may feel driven to prove you are fine — getting unusually busy and pushing hard to bury the unease under output.",
      },
    },
    growth: {
      type: 9,
      note: {
        zh: "练习相信自己的节奏：已经核实到可用程度就先做，允许事情暂时悬着，不必一直警戒或控制结果。",
        "zh-TW": "練習相信自己的節奏：已經核實到可用程度就先做，允許事情暫時懸著，不必一直警戒或控制結果。",
        en: "Practise trusting your own pace: act once you have checked enough, and let things stay unresolved for now without staying on constant watch or forcing an outcome.",
      },
    },
    contrast: {
      type: 1,
      note: {
        zh: "签字前要求再审一次，6号可能想弄清计划落空时谁能帮忙。1号即使知道有人支持，也可能因为某条要求不公平而坚持复核。",
        "zh-TW": "簽名前要求再看一次，6號可能想弄清楚計畫不順時誰能幫忙。1號即使確定有人支援，也可能因為某項要求不公平而堅持複查。",
        en: "You ask for a second review before signing. A Six might want to know who will help if the plan fails. A One might still want a review after support is assured because a requirement seems unfair.",
      },
    },
    workRelation: {
      zh: "工作例：交付前反复核对风险与备选方案；关系例：不安时把担心说成具体问题，而不是试探对方。",
      "zh-TW": "工作例：交付前反覆核對風險與備選方案；關係例：不安時把擔心說成具體問題，而不是試探對方。",
      en: "At work, checking risks and fallback plans before delivery; in a relationship, stating a worry as a concrete question rather than testing the other person.",
    },
    boundary: {
      zh: "按规定检查安全流程是职责所在。风险解除后，你还会找人确认自己的决定吗？105 题测评不能诊断焦虑。",
      "zh-TW": "按規定檢查安全流程是工作職責。風險解除後，你還會找人確認自己的決定嗎？105 題測驗無法診斷焦慮症。",
      en: "Checking a safety procedure can be part of the job. Once the risk is resolved, do you still look for someone to confirm your decision? The 105-item form cannot diagnose anxiety.",
    },
  },
  7: {
    n: 7,
    coreFocus: {
      zh: "保有自由与选择，追求满足和新鲜可能。",
      "zh-TW": "保有自由與選擇，追求滿足和新鮮可能。",
      en: "Keeping freedom and options open while pursuing satisfaction and fresh possibilities.",
    },
    coreFear: {
      zh: "被困住、被剥夺，或陷入痛苦与限制。",
      "zh-TW": "被困住、被剝奪，或陷入痛苦與限制。",
      en: "Being trapped, deprived, or stuck in pain and limitation.",
    },
    wings: [
      {
        code: "7w6",
        note: {
          zh: "更顾关系与承诺：玩得开也愿意回头把答应的事做完，遇到不确定会找人商量。",
          "zh-TW": "較顧關係與承諾：玩得開也願意回頭把答應的事做完，遇到不確定會找人商量。",
          en: "More relational and committed: you can play hard and still come back to finish what you promised, consulting others when uncertain.",
        },
      },
      {
        code: "7w8",
        note: {
          zh: "更直接、敢争取：想到什么就直接去试、去要资源，不太绕弯，也不容易被人拦住。",
          "zh-TW": "較直接、敢爭取：想到什麼就直接去試、去要資源，不太繞彎，也不容易被人攔住。",
          en: "More direct and willing to push: you go straight at what you want, ask for resources, and dislike being held back.",
        },
      },
    ],
    stress: {
      type: 1,
      note: {
        zh: "压力大时，可能突然变得挑剔、紧绷：开始纠正细节、责怪别人不够认真，很难放松。",
        "zh-TW": "壓力大時，可能突然變得挑剔、緊繃：開始糾正細節、責怪別人不夠認真，很難放鬆。",
        en: "Under strain, you may suddenly turn critical and tense — correcting details, blaming others for not being serious enough, unable to relax.",
      },
    },
    growth: {
      type: 5,
      note: {
        zh: "停下来只做一件事：关掉新选项，允许自己沉进一项需要耐心的内容，接受限制和无聊也是体验的一部分。",
        "zh-TW": "停下來只做一件事：關掉新選項，允許自己沉進一項需要耐心的內容，接受限制和無聊也是體驗的一部分。",
        en: "Stop and do one thing: close the new tabs, let yourself sink into something that needs patience, and accept that limits and boredom are part of the experience too.",
      },
    },
    contrast: {
      type: 8,
      note: {
        zh: "旅行临时取消，7号可能马上找别的去处，让失望好受一点。8号可能先问，为什么这件事没和自己商量？",
        "zh-TW": "旅行臨時取消，7號可能馬上找其他去處，緩和失望的心情。8號可能先問，為什麼大家沒找自己一起討論就決定了？",
        en: "A trip gets cancelled. A Seven might immediately look for another outing to soften the disappointment. An Eight might first ask why the group made the decision without consulting them.",
      },
    },
    workRelation: {
      zh: "工作例：同时铺开多个新点子并寻找机会；关系例：承诺前先确认自己是否愿意留下，而不是只享受开始。",
      "zh-TW": "工作例：同時鋪開多個新點子並尋找機會；關係例：承諾前先確認自己是否願意留下，而不是只享受開始。",
      en: "At work, opening several new ideas and opportunities at once; in a relationship, checking willingness to stay before promising, rather than only enjoying the start.",
    },
    boundary: {
      zh: "赶紧改签可能是为了避免损失。没有费用压力时，你能先体会失望，再决定下一步吗？105 题的分数无法证明你在回避不适。",
      "zh-TW": "急著改票可能只是怕損失票款。沒有費用壓力時，你能先感受失望，再決定下一步嗎？105 題的分數無法證明你在逃避不舒服的感受。",
      en: "Rebooking may be the only way to use a ticket. When no money is at stake, can you sit with disappointment before making another plan? A 105-item score cannot establish that you avoid discomfort.",
    },
  },
  8: {
    n: 8,
    coreFocus: {
      zh: "掌握自己的生活，保护自己和重视的人。",
      "zh-TW": "掌握自己的生活，保護自己和重視的人。",
      en: "Staying in charge of one's life and protecting oneself and one's people.",
    },
    coreFear: {
      zh: "被控制、被伤害，或显得软弱无力。",
      "zh-TW": "被控制、被傷害，或顯得軟弱無力。",
      en: "Being controlled, harmed, or left vulnerable.",
    },
    wings: [
      {
        code: "8w7",
        note: {
          zh: "更有冲劲、爱扩张：行动快、敢冒险，想把局面做大，不太耐烦慢慢来。",
          "zh-TW": "更有衝勁、愛擴張：行動快、敢冒險，想把局面做大，不太耐煩慢慢來。",
          en: "More driving and expansive: fast to act, willing to gamble, wanting to make the situation bigger and impatient with slow moves.",
        },
      },
      {
        code: "8w9",
        note: {
          zh: "更沉稳、能压阵：不轻易出手，但一旦出面就带着分量，像一块压得住场面的石头。",
          "zh-TW": "較沉穩、能壓陣：不輕易出手，但一旦出面就帶著分量，像一塊壓得住場面的石頭。",
          en: "Steadier and weightier: you do not move often, but when you do the room feels it — a solid presence that holds its ground.",
        },
      },
    ],
    stress: {
      type: 5,
      note: {
        zh: "压力大时，你可能更少开口，先想清楚哪些人值得信任，再决定分享多少信息。",
        "zh-TW": "壓力大時，你可能比較少開口，先想清楚誰值得信任，再決定分享多少資訊。",
        en: "Under strain, you may say less and keep information to yourself while deciding whom to trust.",
      },
    },
    growth: {
      type: 2,
      note: {
        zh: "练习放下一点控制：允许别人帮忙、照顾你，也愿意为了关系让一步，而不把这当成示弱。",
        "zh-TW": "練習放下一點控制：允許別人幫忙、照顧你，也願意為了關係讓一步，而不把這當成示弱。",
        en: "Loosen control a little: let someone help and care for you, and concede for the sake of a relationship without reading it as weakness.",
      },
    },
    contrast: {
      type: 1,
      note: {
        zh: "主管临时改了排班。8号可能先问，为什么我不能参与决定自己的时间？1号可能先看，新的分配对所有人是否公平？两人都可能重视自主和公平。",
        "zh-TW": "主管臨時更動班表。8號可能先問，為什麼我不能參與決定自己的時間？1號可能先看，新班表對大家是否公平？兩人都可能重視自主與公平。",
        en: "A manager changes the rota without warning. An Eight might object to losing a say in their own time. A One might question whether the new arrangement treats everyone fairly. Both can care about fairness and autonomy.",
      },
    },
    workRelation: {
      zh: "工作例：在冲突中直接定方向并扛责；关系例：强硬之后，主动说明刚才在保护什么，给对方回应空间。",
      "zh-TW": "工作例：在衝突中直接定方向並扛責；關係例：強硬之後，主動說明剛才在保護什麼，給對方回應空間。",
      en: "At work, setting direction directly in conflict and owning the outcome; in a relationship, explaining what was being protected and leaving room for response.",
    },
    boundary: {
      zh: "面对不公平的排班，提出异议很合理。每个人都能参与决定后，你仍在意什么？105 题的结果不能成为替别人做主的理由。",
      "zh-TW": "班表不公平時，提出異議很合理。每個人都能參與決定後，你還在意什麼？105 題的結果不能當成替別人做主的理由。",
      en: "Speaking up can be a reasonable response to an unfair schedule. When everyone has a say, what still troubles you? The 105-item result cannot justify overriding someone else’s choices.",
    },
  },
  9: {
    n: 9,
    coreFocus: {
      zh: "维持内在平稳与关系和谐，让不同要求共存。",
      "zh-TW": "維持內在平穩與關係和諧，讓不同要求共存。",
      en: "Sustaining inner steadiness and harmony so competing demands can coexist.",
    },
    coreFear: {
      zh: "失去连接、冲突失控，或自己的立场不被接纳。",
      "zh-TW": "失去連結、衝突失控，或自己的立場不被接納。",
      en: "Losing connection, facing runaway conflict, or being disconnected from others.",
    },
    wings: [
      {
        code: "9w8",
        note: {
          zh: "更稳、更有底气：平时随和，但触及底线时会直接顶回去，不太容易被推着走。",
          "zh-TW": "較穩、更有底氣：平時隨和，但踩到底線時會直接頂回去，不太容易被推著走。",
          en: "Steadier and more grounded: easygoing day to day, but direct when a line is crossed, and hard to push around.",
        },
      },
      {
        code: "9w1",
        note: {
          zh: "更有秩序和原则：会用一套标准要求自己和局面，倾向把事情按规矩理顺。",
          "zh-TW": "較有秩序和原則：會用一套標準要求自己和局面，傾向把事情按規矩理順。",
          en: "More orderly and principled: you hold yourself and the situation to a set of standards, preferring to sort things out by the book.",
        },
      },
    ],
    stress: {
      type: 6,
      note: {
        zh: "压力大时，可能变得更担心、更反复确认：担心没做好、担心被怪，想找人或找保证来安心。",
        "zh-TW": "壓力大時，可能變得更擔心、更反覆確認：擔心沒做好、擔心被怪，想找人或找保證來安心。",
        en: "Under strain, you may become more worried and repetitive: checking whether something went wrong, whether you will be blamed, looking for someone or some assurance to settle you.",
      },
    },
    growth: {
      type: 3,
      note: {
        zh: "把注意力拉回自己的目标：给在意的事定一个具体进度，主动推进一小步，而不是等别人来问。",
        "zh-TW": "把注意力拉回自己的目標：為在意的事定一個具體進度，主動推進一小步，而不是等別人來問。",
        en: "Pull your attention back to your own goal: give what matters a concrete timeline and move one small step yourself instead of waiting to be asked.",
      },
    },
    contrast: {
      type: 5,
      note: {
        zh: "开会时想到一个建议却没说。9号可能担心重启刚平息的争论，5号可能想先核实手头的资料。",
        "zh-TW": "開會時想到一個建議卻沒說出口。9號可能擔心又引起爭執，5號可能想先查證手邊的資料。",
        en: "At a meeting you hold back a suggestion. A Nine might worry it will revive an argument. A Five might want time to check the evidence before speaking.",
      },
    },
    workRelation: {
      zh: "工作例：协调各方让项目继续推进；关系例：被问到想要什么时，先停一下确认自己的偏好，而不是回答“都可以”。",
      "zh-TW": "工作例：協調各方讓專案繼續推進；關係例：被問到想要什麼時，先停一下確認自己的偏好，而不是回答「都可以」。",
      en: "At work, coordinating competing parties so a project keeps moving; in a relationship, pausing to name a preference instead of saying 'whatever works'.",
    },
    boundary: {
      zh: "主管不允许反对时，沉默可能是为了保护自己。和愿意听不同意见的同伴在一起时，你还会搁置自己的偏好吗？105 题结果无法单独解释这次沉默。",
      "zh-TW": "主管不容許反對時，沉默可能是為了保護自己。和願意聽不同意見的夥伴相處時，你還會把自己的想法擱在一旁嗎？光靠 105 題結果無法解釋這次沉默。",
      en: "Silence may be prudent when a manager punishes disagreement. Among peers who welcome dissent, do you still set aside your own preference? The 105-item result alone cannot explain your silence.",
    },
  },
};

export const ENNEAGRAM_CENTERS: Readonly<Record<EnneagramTypeNumber, "gut" | "heart" | "head">> = {
  1: "gut",
  2: "heart",
  3: "heart",
  4: "heart",
  5: "head",
  6: "head",
  7: "head",
  8: "gut",
  9: "gut",
};
