import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch12: readonly ModularComparisonSpec[] = [
  {
    "pairId": "dietitians-and-nutritionists-vs-occupational-therapists",
    "locale": "zh",
    "title": "营养师 vs 作业治疗师：看评估成果和实际授权",
    "description": "营养师负责营养需求或供餐服务的核对与随访。作业治疗师关心人在日常活动中遇到的完成障碍。看岗位时，分清交付是营养记录及服务安排，还是活动评估和功能目标。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "午餐已按菜单送到，一位用餐者却没能用现有餐具独立吃完。营养师核营养需求、菜单与供餐记录；作业治疗师核活动参与、环境与使用障碍。问清招聘岗位要你交哪一份记录。",
      "roleA": {
        "badgeTitle": "营养师",
        "riasecLabel": "霍兰德 前三维 SIE · 档案码 SI",
        "aliases": "营养侧",
        "keywords": "营养评估、供餐协调"
      },
      "roleB": {
        "badgeTitle": "作业治疗师",
        "riasecLabel": "霍兰德 前三维 SIR · 档案码 SI",
        "aliases": "作业侧",
        "keywords": "日常活动、目标和功能记录"
      },
      "interviewBoundaryTitle": "看评估成果和实际授权",
      "interviewBoundaryQuestions": [
        "此岗是否负责团体供餐？",
        "谁复核活动评估及后续目标？",
        "记录有缺时，谁能决定是否转给下游？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SI 与 SI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一用餐场景的两类评估",
      "summary": "同一活动有不同记录目的。",
      "ariaLabel": "营养侧 / 作业侧",
      "leftZoneTitle": "营养侧",
      "leftSteps": [
        {
          "title": "核营养资料",
          "detail": "核已批准的营养资料和服务目标。"
        },
        {
          "title": "核服务目标",
          "detail": "评估营养需要，按岗位范围交方案及随访。"
        },
        {
          "title": "留随访安排",
          "detail": "交营养记录、服务安排或跟进意见。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "从供餐到活动",
        "line1": "营养侧拿当前有效的供餐材料。",
        "line2": "作业侧记录参与状况，不替代营养评估。"
      },
      "lowerBridge": {
        "title": "反馈到团队",
        "line1": "活动侧交功能观察与待查项。",
        "line2": "由团队按人员权限核对后续。"
      },
      "rightZoneTitle": "作业侧",
      "rightSteps": [
        {
          "title": "看活动需求",
          "detail": "看任务、环境与个人目标。"
        },
        {
          "title": "核功能观察",
          "detail": "评估活动受限情况，记录进展和团队交接。"
        },
        {
          "title": "写进展",
          "detail": "交活动评估、功能目标及进展记录。"
        }
      ]
    },
    "matrix": {
      "title": "工作输入、评估范围与交付不同",
      "summary": "同一用餐场景的两类评估\n\n两岗合作时可从一次服务计划看问题。营养方向要核饮食记录、服务环境和有资格人员的目标，协助让同一要求落到机构供餐或个体沟通。作业治疗方向要核实际完成生活活动遇到什么困难、是否需要改变环境或支持、谁记录进展。职业对比可以用书面记录划分责任，不能在没有就诊、评估和授权的情况下给个人干预方案。\n\n日常交接的关键是看见输入的范围。关心用餐准备时，营养侧可从饮食要求、供应与过敏标注查计划，作业治疗侧关心活动所需的环境与支持是否在正式记录。食物条件改变或来访者状态发生变化时，两种记录分别交有权角色核实。一个勾选框可以提醒缺资料，不能直接表示专人已经确认适用。\n\n准备职涯作品时可分两份完全模拟的材料。第一份只说明该场景的营养问题和需要从哪位索取哪些数据，再确定可对外的范围；第二份说明某项生活活动的任务、环境和需要记录的可观察进展。各自清楚写哪些已经核对、哪些要经专业人员确认。面试不需要展示病历或临床处置；可请对方讲实际工作中谁最终会看这两张表。\n\n问岗位有没有管理供餐、社区教育、医疗团队或复健服务的特定职责。有的会更多处理材料、排班或记录，不见得有机会参与专业评估。应先核用人单位要求、资格和监督程序，再看第一段工作能否累积目标方向的能力。引导食材选择、生活活动训练及机构评估并不是一条序列上的同一项工作。\n\n同地同级比较待遇时，把书面底薪、保障月数、有薪活动和需要另外做的记录或随访周期分开。学校供餐相关工作可能要对多班次、合同或供货方案负责；复健机构工作可能包括访视、临床交件和设备协调。实际是否值守或跨点应由班表与聘任规则决定。能不能看到受服务人的下一阶段结果，关系到你将来的职责，不宜只核职称。\n\n如果对餐食有疑问，营养一侧可以找审核版本、现行供餐方案和需要按记录复查的营养信息。作业治疗一侧可以问任务发生的地点、环境限制、正在使用的支持和负责的人。两边交接可以先问能否共享哪一条材料，并不把一方的观察当成另一方也已核实的结果。机构要求、交件与见效证据应由各自专业角色确认。\n\n职场内容还可以通过料单、需求确认和复核结果来分。供餐相关的营养工作可能面向学校、企业或照护机构，岗位写到采购或设计菜单时，核是否另有审查与质量职责。作业治疗的记录会面向个人活动目标和后续服务，但具体会不会涉及跨场所、居家联络或设备协调要看雇主。写纸面样本时用可共享的环境信息，避免拿病历和私人资料换取说服力。\n\n到校、社区或临床各有不同任职和资料安全要求。行业信息只能说明就业分布或法定资格的一部分，实际工作要看聘用和允许承担的事项。营养职业可向项目设计、供餐管理或专业服务发展，作业治疗可按适用训练与资格发展特定群体和活动工作；这些是可核职业方向，不是可以从一张证书预测年收入。\n\n面试可以以经理提供的最近一件实际材料为起点：要交多少份记录、裁决由谁确认、收到新的资料后如何保留旧状态。若仅做统计和安排、没有资格职责，眼下也可从训练、岗位流程和旁听复核看适配程度。要往专业方向走，问什么时候可以在合法且合适监督下参与真正的交件。\n\n选聘书先把治疗前后工作与供餐工作放入实际日历。值班、服务应用、课程或交通各可能按不同规则算；不能仅乘服务次数推总额。核什么时候会收到给付、怎样算全时、哪些要自费取得资质。不同市场的统计不能直接换成一个项目的实际价，即使工资都写为同样单位，也要核工时和就业身份。\n\n上海可查临床与社区两个场域。上海市中西医结合医院的营养科介绍列营养筛查、评估以及医师、技师分工；同济大学附属养志康复医院的招录另列作业治疗师。在社区场域，上海市卫健委的营养服务试点又把能力培养、分级服务及机构协作单列。读招聘时先问营养岗位偏临床支持、供膳或社区服务，再问作业治疗岗主要服务哪个场景、谁评估活动和复核成果。医院营养科的医师资质与康复岗位各有规定。",
      "roleAColumn": "营养侧",
      "roleBColumn": "作业侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "核已批准的营养资料和服务目标。",
          "roleB": "看任务、环境与个人目标。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "评估营养需要，按岗位范围交方案及随访。",
          "roleB": "评估活动受限情况，记录进展和团队交接。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "医院内遵循岗位授权，行业注册与技能等级各有范围。",
          "roleB": "根据机构聘任授权与督导开展工作。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交营养记录、服务安排或跟进意见。",
          "roleB": "交活动评估、功能目标及进展记录。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "团体供餐和临床面谈的工作节奏可能不同。",
          "roleB": "预约、跨专业会商和文书需要协调。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能说明营养资料用的是哪个版本。",
          "roleB": "能把观察到的参与状况与方案目标对上。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "核团体供餐、营养评估和随访谁承担。",
          "roleB": "核活动观察与文书时段。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "两份用餐服务记录尚不足以出摘要",
      "summary": "供餐记录版本不一致，活动观察又少一份。",
      "triggerLabel": "材料不齐：",
      "triggerBody": "一个文件版本待查，另一个记录少了一项观察。",
      "triggerCaveat": "只核对模拟表单，不作临床判断或处置。",
      "rows": [
        {
          "stage": "营养记录",
          "roleLabel": "营养侧",
          "tone": "roleA",
          "verifiedFacts": "已见旧版本。",
          "openGaps": "缺当前标签。",
          "actionAndApproval": "将版本问题交营养复核人。"
        },
        {
          "stage": "活动记录",
          "roleLabel": "作业侧",
          "tone": "roleB",
          "verifiedFacts": "已有两项观察。",
          "openGaps": "第三项没收到。",
          "actionAndApproval": "把现有范围写清并补要记录。"
        }
      ],
      "recoveryAcceptanceTitle": "写出交接责任",
      "recoveryAcceptanceCriteria": "列两个缺项、各自负责复核者与谁能发布记录。",
      "defenseLayerNote": "缺记录只能判材料不足，不能据此改供餐或作活动能力结论。"
    },
    "payAndCerts": {
      "title": "行业薪资与机构授权",
      "summary": "以行业背景理解用人方，再问实际岗位计薪。",
      "salaryHeading": "2025 卫生和社会工作行业统计",
      "salaryBody": "国家统计局中国大陆 2025 年卫生和社会工作业城镇非私营单位年平均工资为人民币 146,266 元，城镇私营单位为 75,631 元。\n\n两岗可共享行业背景，不能由此算岗位差。\n\n比较两类岗位时，先核固定薪酬。将供餐管理、临床排班、活动评估、文书和随访占用的工时拆开询问。",
      "certs": [
        {
          "name": "营养岗位与技能评价",
          "officialScope": "医院按卫生技术岗位和授权聘用人员。公共营养师技能等级及学会注册分别对应其制度范围。",
          "workplaceBoundary": "技能等级和注册不能代表医疗诊断或处方权限。",
          "verificationTips": "确定岗位是供餐、公共营养还是临床工作，再核人员条件。",
          "officialLinks": [
            {
              "label": "公共营养师国家职业技能标准",
              "href": "https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/qt/fzcwjxx/202112/W020211227599132291203.pdf",
              "note": "核技能标准。"
            },
            {
              "label": "注册营养师相关资料",
              "href": "https://www.cnsoc.org/acadconfg/7017212050.html",
              "note": "核学会登记的适用范围。"
            }
          ]
        },
        {
          "name": "康复治疗技术报考与聘任",
          "officialScope": "符合条件者可核相应康复医学治疗技术报考类别，具体以所在地的考试通知为准。",
          "workplaceBoundary": "考试资格和机构授权应分开，作业治疗岗位按实际督导及文书责任分工。",
          "verificationTips": "核学历、工作年限、实际岗位安排和督导。",
          "officialLinks": [
            {
              "label": "福建卫生专业技术资格考试通知",
              "href": "https://wjw.fujian.gov.cn/jggk/csxx/rsc/gzdt/202512/t20251212_7045745.htm",
              "note": "地方报考条件实例。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问实际聘用安排",
      "interviewChecklistQuestions": [
        {
          "label": "营养侧",
          "question": "餐次、带教或现场服务如何计工时？"
        },
        {
          "label": "作业侧",
          "question": "文书、随访和上门服务另计吗？"
        }
      ]
    },
    "checklist": {
      "title": "先选想交的评估记录",
      "summary": "看供餐、临床与康复环境下的不同分工。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核营养资料",
          "summary": "能说明营养资料用的是哪个版本。",
          "interviewQuestions": [
            "此岗是否负责团体供餐？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看活动需求",
          "summary": "能把观察到的参与状况与方案目标对上。",
          "interviewQuestions": [
            "谁复核活动评估及后续目标？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核服务目标",
          "summary": "核团体供餐、营养评估和随访谁承担。",
          "interviewQuestions": [
            "岗位主要在病区还是供餐部门？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核功能观察",
          "summary": "核活动观察与文书时段。",
          "interviewQuestions": [
            "如何在预约后给出反馈和跟进？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "记录有缺时，谁能决定是否转给下游？"
      ],
      "crossTrackNote": "兼管两类任务时让机构明确授权。",
      "offlinePrintHint": "准备不含个资的交接便笺作比较。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 餐次资料和活动观察",
      "summary": "只核版本与记录数量。",
      "publicLinks": [
        {
          "label": "国家卫健委医院评审资料：营养工作记录",
          "href": "https://www.nhc.gov.cn/cms-search/downFiles/fdf980a09394458daa6a04a6de6b11b5.pdf",
          "note": "见 2.5.85 的营养评估与病历归档要求。"
        },
        {
          "label": "国家卫健委家庭病床康复服务标准",
          "href": "https://www.nhc.gov.cn/wjw/c100309/202603/20d44024d23f4e249de8e6334fcfda8c/files/WST%20893%E2%80%942026-20260331175613725.pdf",
          "note": "看康复评估中的日常生活能力记录。"
        }
      ],
      "factSummary": "模拟 H4。服务单写标签 3 版，附件只有 2 版。活动计划需三份观察，台账已见两份日期记录，另一份缺失。\n\n营养复核人查新版标签，作业治疗工作组补活动观察。两项核清后，由单元负责人更新摘要。\n\n纸面随附两种记录。标签登记单写供膳服务表要求 3 版，送审附件只有 2 版，复核窗口为营养审核人；缺 3 版时不能据旧版更新摘要。活动观察索引 O1 记录摆放前的准备需求，O2 记录活动开始后的环境调整，两项有日期；O3 为活动结束后的交接观察，日期与记录均缺。本题不说明任何真实照护结果。健康处置及饮食选择不在题内。营养轨只写版次差和待核文件；活动轨列三项预期、已到件、补件窗口和需要保留的状态。双方的记录由各自人员补齐，单位负责人等收齐再更新摘要。\n\n另附交件目录，分供膳标签和活动记录。营养复核人给的是标签状态，活动工作组填观察进度，单元负责人两件都收齐才可更新摘要。标出欠件，不自行新增食品选择、照护动作或有效性判断。两份资料目前都不能视为已核通过。",
      "taskA": {
        "title": "查供餐标签版本",
        "instruction": "报标签不符、负责复核的人以及摘要是否可定。"
      },
      "taskB": {
        "title": "核活动观察完成情况",
        "instruction": "算已有观察比例，列缺件和跟进人。"
      },
      "rubricTitle": "营养任务参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：摘要仍待确认。",
        "营养：区分所需版本与已附版本。",
        "作业：用三份作分母。",
        "作业：注明补件责任。"
      ],
      "sampleAnswerA": "需 3 版、只附 2 版，摘要待核；营养复核人追查最新版。",
      "sampleAnswerB": "已记 2/3。O3 活动结束后的交接观察未收到，作业治疗组追补。摘要先标待核，两项都确认后由负责人更新。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "按营养或日常活动目标继续查",
      "summary": "选你愿意承担的记录任务。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较邻近健康岗位",
          "description": "看工作更偏供餐、营养评估还是功能参与。",
          "purposeHint": "以用人场景定位。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "保存评估权限问题",
          "description": "核谁负责标签及活动记录。",
          "purposeHint": "面谈时追问最后审批。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 SI 看实际工作",
          "description": "分别试写营养记录与活动状态。",
          "purposeHint": "按兴趣选择要观察的场景。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看看证据不齐时如何交给同事",
          "description": "想清楚什么已核、什么待办。",
          "purposeHint": "再问团队平时怎么交接。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "营养侧",
          "href": "/zh/career/jobs/dietitians-and-nutritionists"
        },
        {
          "label": "作业侧",
          "href": "/zh/career/jobs/occupational-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "营养师和作业治疗师有什么不同？",
        "answer": "营养侧评估营养与供餐需要，作业治疗侧评估完成日常活动的能力与环境障碍。"
      },
      {
        "id": "question-2",
        "question": "同一用餐活动需要两种岗位吗？",
        "answer": "可能。岗位按个案需要与团队授权承担不同功能。"
      },
      {
        "id": "question-3",
        "question": "行业工资能代表岗位定价吗？",
        "answer": "只作受雇行业背景。看实际工资要核固定薪酬、工作时段和各类服务占比。 看书面聘书时，把门诊或团膳排班、按次费用、跨点交通与进修费分列。可以逐项核查膳食评估、菜单复核或会诊记录，以及活动观察、环境适配与目标记录是否列入职责、评审和调薪书面条款。只发资料或收表又无评估复核的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "公共营养师技能等级可以替代医疗授权吗？",
        "answer": "不能直接替代。按实际岗位区分技能评价、机构授权以及医师的诊疗职责。"
      },
      {
        "id": "question-5",
        "question": "工具可根据缺件决定处理方式吗？",
        "answer": "工具可比版本、提醒缺项。专业人员仍须复核材料及相应服务决定。"
      },
      {
        "id": "ownership-and-scope-1",
        "question": "照护团队里，两岗分别为哪条记录负责？",
        "answer": "营养人员从膳食、服务场景、目标与相关记录出发，按岗位范围评估和复核供膳或营养事务。作业治疗人员更关注人能否参加日常活动、要怎样记录功能表现、环境与参与条件。比如同一个进食场景可以出现膳食和活动两个问题，可先分开饮食服务要求和完成活动的障碍。只有被授权的人员能确定各自专业意见，见到一个问题不能代替另一岗决定。看招聘将工作分为材料、评估、记录和与团队会商，再查这个职位负责哪部分，是否有复核指导。"
      },
      {
        "id": "ownership-and-scope-2",
        "question": "作品集可以做一个照护桌面案例吗？",
        "answer": "可以用虚拟环境和空表比较两种交件。营养线注明资料来源、版本、待确认的标签或服务范围；活动线注明观察任务、日期和缺项，交代需由哪里补交。两页可使用同一个背景，但不能用活动观察推导膳食指标，或用膳食表判断活动成效。不要取用实际病人文件或展示针对某个病例的处置。让评审能明确看到哪项由你整理、哪项由相应专业人员核及结束条件。问雇主会要求新人从菜单、社区教育、活动记录还是介入团队开始。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "营养服务与作业治疗职业证据",
        "links": [
          {
            "label": "营养职业任务参考",
            "href": "https://www.onetonline.org/link/summary/29-1031.00#Tasks",
            "note": "同语旧稿的美国任务来源；题面为模拟。"
          },
          {
            "label": "作业治疗工作任务",
            "href": "https://www.onetonline.org/link/summary/29-1122.00#Tasks",
            "note": "同语旧稿所收美国职业依据，供比较工作范围。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 卫生和社会工作行业统计",
        "links": [
          {
            "label": "2025 卫生社工行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "比较表中同年份和对应单位总体。"
          }
        ]
      },
      {
        "id": "paired-market-records",
        "title": "本地岗位和交件原件",
        "links": [
          {
            "label": "上海市中西医结合医院营养科",
            "href": "https://www.stcmih.org.cn/channels/208.html",
            "note": "科室说明列营养筛查、评估和团队岗位。"
          },
          {
            "label": "上海市养志康复医院招聘启事",
            "href": "https://www.shygkf.org.cn/lxwm/index_35.aspx",
            "note": "同城医院具名列作业治疗师等康复岗位及相关专业要求。"
          },
          {
            "label": "上海市社区营养服务能力提升试点",
            "href": "https://www.shanghai.gov.cn/gwk/search/content/e657032097614c86a30490eb9b6facab",
            "note": "可核社区营养分级服务、具资质人员培养与上下游机构协作。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dietitians-and-nutritionists-vs-occupational-therapists",
    "locale": "en",
    "title": "Dietitians and Nutritionists vs. Occupational therapists: Ask who assesses nutrition and who assesses task participation",
    "description": "A dietitian or nutritionist assesses nutrition or plans food services within the role's credentials. An occupational therapist assesses how a person carries out daily activity and what barriers affect participation. In a shared meal-service setting, one field checks nutrition records while the other addresses the person's ability to participate.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Lunch has arrived as planned, but someone cannot finish it independently with the utensils provided. The dietitian checks nutrition and the meal-service record; the occupational therapist considers what affects the person’s participation. Ask which record the job expects you to own.",
      "roleA": {
        "badgeTitle": "Dietitians and Nutritionists",
        "riasecLabel": "Holland top 3 SIE · profile code SI",
        "aliases": "Nutrition",
        "keywords": "Nutrition assessment, food-service planning, monitoring"
      },
      "roleB": {
        "badgeTitle": "Occupational therapists",
        "riasecLabel": "Holland top 3 SIR · profile code SI",
        "aliases": "OT",
        "keywords": "Daily activities, participation goals, environmental barriers"
      },
      "interviewBoundaryTitle": "Ask who assesses nutrition and who assesses task participation",
      "interviewBoundaryQuestions": [
        "Does the job own service operations or individual assessment?",
        "How are activity goals and documentation reviewed?",
        "Who decides between more information and proceeding?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SI and SI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "A food-service decision versus a daily activity assessment",
      "summary": "The team should flag a label version that has not been reconciled.",
      "ariaLabel": "Nutrition / OT",
      "leftZoneTitle": "Nutrition",
      "leftSteps": [
        {
          "title": "Read nutrition records",
          "detail": "Review approved nutrition information, needs, constraints and service goals."
        },
        {
          "title": "Assess service needs",
          "detail": "Assess needs, coordinate service and track changes within the assigned scope."
        },
        {
          "title": "Track the plan",
          "detail": "Deliver a nutrition assessment or program plan and follow-up documentation."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Food service handoff",
        "line1": "Confirm approved nutrition information before using it.",
        "line2": "Do not infer that a label matches an order from the title."
      },
      "lowerBridge": {
        "title": "Activity handoff",
        "line1": "The therapy role checks which observations relate to participation.",
        "line2": "Document what still needs a qualified review."
      },
      "rightZoneTitle": "OT",
      "rightSteps": [
        {
          "title": "Assess participation",
          "detail": "Review the activity, task demands, environment and goals."
        },
        {
          "title": "Document task barriers",
          "detail": "Assess participation, coordinate therapy and track functional outcomes."
        },
        {
          "title": "Review progress",
          "detail": "Deliver a functional assessment, therapy plan or progress note."
        }
      ]
    },
    "matrix": {
      "title": "Different inputs, scopes and follow-up",
      "summary": "A food-service decision versus a daily activity assessment\n\nDietetics and occupational therapy can address the same activity from different records. For a question about a meal, a dietetics role may look at the nutrition objective, written dietary requirements and how a service can reflect the current plan. An occupational therapy role can consider the activities needed to obtain, prepare or participate in eating, who has assessed the task and how the record describes barriers. A paper comparison can identify both owners. It cannot establish a recommendation or change without authorized assessment.\n\nFollow the intake through an ordinary handoff. A facility may keep a food service record, a clinical nutrition document and an activity record for different purposes. If there is a change, note whose input is current, which information is necessary for each recipient and who can approve the new version. A checklist or menu application may help distribute confirmed details. It cannot decide whose findings stand for an individual or authorize someone to do work beyond the person’s role.\n\nA work sample can demonstrate readiness without using an actual patient. Use a made-up service record with de-identified material. In one response, distinguish what the nutrition staff can document from what calls for a qualified reviewer. In the other, describe the daily activity, known barriers, requested evidence and who confirms the handoff. Keep both separate from medical advice. If the employer asks what you would deliver, show how a reviewer can trace both records to the request and identify the remaining gaps.\n\nCompare settings before relying on the job title. A food service unit may value procurement, production records and program coordination. An employee providing clinical nutrition support faces a different review structure. Occupational therapy openings can involve different populations, facilities and documentation loads. Learn who supervises the first cases and which services are part of the written job. If a role concentrates on appointment handling or routine data entry, ask whether it exposes you to evidence review and the intended scope of professional work.\n\nWrite out the actual hours under each offer. Separate salary, guaranteed appointment or service time, documentation, staff meetings, travel or home visits and any teaching. Check whether access to paid supervision, training or a credential is an obligation or a benefit. Use employee wage distributions only at the published occupation scope. When choosing between an institutional or contract role, see whether repeat appointments and mandatory coordination are covered before assuming that two hourly rates describe the same work.\n\nFor a facility review, separate the approved food service requirements from an activity assessment. The dietetics record can reference the dietary plan, what the provider can deliver and the person who checks any change. An occupational therapy record can describe what the person is trying to do and which barriers, assistance or equipment have already been assessed. Ask how updates to each record are sent and whether the staff member can use them. A role with access to the schedule may still be outside the scope of clinical decision-making.\n\nA career move can bring transferable observation and documentation without transferring license or scope. Someone moving toward nutrition can practice tracing information to a currently approved plan and considering food service requirements. Someone moving toward occupational therapy can practice describing performance on a daily task and what remains to be assessed. A classroom or paper scenario is enough to show those skills. Applications should reflect the setting, specific credential and supervision requirements from the relevant authority.\n\nCompare a food service team, community program and clinical position in terms of readers and results. Some roles spend more hours with service standards, procurement or group education; others spend more in a client setting and follow an authorization process. A therapy appointment may include travel, documentation, supervision and follow-up outside direct contact. Match the offered paid time to actual duties. Look for experience of preparing a professional work product rather than assuming a scheduling assignment will bring the same opportunities.\n\nAsk for a concrete first-month outcome and who can review it. A nutrition assistant might help check a current record against a service obligation. An occupational therapy team could assign support for tracking task performance within an authorized plan. Workers must follow the role assigned in the actual institution. One can describe the role and its boundaries on a résumé without implying authority for assessment or treatment. This is especially helpful when neither national wages nor the employer title distinguishes clinical and operational responsibilities.",
      "roleAColumn": "Nutrition",
      "roleBColumn": "OT",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Review approved nutrition information, needs, constraints and service goals.",
          "roleB": "Review the activity, task demands, environment and goals.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Assess needs, coordinate service and track changes within the assigned scope.",
          "roleB": "Assess participation, coordinate therapy and track functional outcomes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Credentialing, state rules and facility responsibilities define the clinical boundary.",
          "roleB": "Practice as authorized under state licensure and facility scope.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver a nutrition assessment or program plan and follow-up documentation.",
          "roleB": "Deliver a functional assessment, therapy plan or progress note.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Food-service schedules differ from outpatient appointment work.",
          "roleB": "Session time, charting and team meetings can pull on the same schedule.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Explain the source and scope of a reviewed nutrition record.",
          "roleB": "Show how documented observation relates to an activity goal.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask which responsibilities concern food-service programs or direct assessments.",
          "roleB": "Ask about settings and how visit, travel and record time are handled.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Two meal-service documents contain gaps",
      "summary": "A practice meal-service file has an inconsistent label and an incomplete attendance record.",
      "triggerLabel": "Two open records: ",
      "triggerBody": "The label revision and the activity record each need review before publishing a practice service summary.",
      "triggerCaveat": "This example only handles paperwork and routing. No food selection, therapy or medical advice is part of it.",
      "rows": [
        {
          "stage": "Nutrition record",
          "roleLabel": "Nutrition",
          "tone": "roleA",
          "verifiedFacts": "One label has an older revision number.",
          "openGaps": "The latest label is not in the packet.",
          "actionAndApproval": "Forward the mismatch to the responsible nutrition reviewer."
        },
        {
          "stage": "Activity record",
          "roleLabel": "OT",
          "tone": "roleB",
          "verifiedFacts": "Two attendance observations are present.",
          "openGaps": "A third is absent from the log.",
          "actionAndApproval": "Report only documented observations and request the missing record."
        }
      ],
      "recoveryAcceptanceTitle": "Finish the handoff",
      "recoveryAcceptanceCriteria": "Identify the two record gaps, who checks each and who accepts the final file.",
      "defenseLayerNote": "The activity record does not authorize food changes. The nutrition record does not establish how a person performs a task."
    },
    "payAndCerts": {
      "title": "U.S. employee wages and the route into each role",
      "summary": "Compare employee statistics, then review education, credentials and work conditions separately.",
      "salaryHeading": "U.S. May 2025 annual medians",
      "salaryBody": "In May 2025 U.S. OEWS, Dietitians and Nutritionists (29-1031) had a national annual median of $76,400. Occupational Therapists (29-1122) had a national annual median of $100,330. The $23,930 difference covers those occupation estimates. These national employee figures omit self-employed practice income. National annual wages at P10, P25, P50, P75 and P90, in that order. Dietitians and nutritionists: $49,090, $63,080, $76,400, $89,340, $103,720. Occupational therapists: $71,690, $82,510, $100,330, $116,670, $131,950. Both wage rows measure straight-time gross pay, excluding self-employment, overtime premiums and employer benefit costs. The nutrition P90 ($103,720) exceeds the occupational therapy median ($100,330), while the occupational therapy P10 ($71,690) falls below the nutrition median ($76,400). The distributions overlap.\n\nA food-service or clinical nutrition job may compensate work on a different basis from a therapy role. Use the same pay period and include charting, travel, caseload and weekend work when comparing real offers.\n\nFor training, compare program and supervised experience requirements with tuition and time away from paid work. Credentialing does not substitute for state and facility conditions. The May 2025 OEWS figures exclude overtime premiums and employer-paid benefits. Compare overtime and shift terms separately when weighing an offer.",
      "certs": [
        {
          "name": "Dietetics registration and state scope",
          "officialScope": "CDR describes RDN exam eligibility, including its graduate-degree requirement for new candidates since 2024.",
          "workplaceBoundary": "CDR registration is distinct from state licensure and rules for medical nutrition therapy.",
          "verificationTips": "Check the applicable state and employer requirements for the actual position.",
          "officialLinks": [
            {
              "label": "CDR eligibility for the RDN examination",
              "href": "https://www.cdrnet.org/RDNeligibility",
              "note": "CDR describes exam eligibility."
            }
          ]
        },
        {
          "name": "Occupational therapy licensure",
          "officialScope": "Check education, fieldwork and NBCOT eligibility, then apply for the relevant state license.",
          "workplaceBoundary": "California CBOT and New York NYSED publish state-specific application routes, including California fingerprints and New York experience requirements.",
          "verificationTips": "Verify the board for the place where care is delivered.",
          "officialLinks": [
            {
              "label": "California board fingerprint information",
              "href": "https://www.bot.ca.gov/applicants/fingerprints.shtml",
              "note": "California requirement."
            },
            {
              "label": "New York OT license requirements",
              "href": "https://www.op.nysed.gov/professions/occupational-therapists/license-requirements",
              "note": "New York licensure and limited permit information."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Clarify duties and work time",
      "interviewChecklistQuestions": [
        {
          "label": "Nutrition",
          "question": "Is time in food-service support handled differently from direct care?"
        },
        {
          "label": "OT",
          "question": "How are visits, documentation and travel counted?"
        }
      ]
    },
    "checklist": {
      "title": "Choose the assessment you want to own",
      "summary": "Compare nutrition and participation outputs before looking at settings and schedules.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read nutrition records",
          "summary": "Explain the source and scope of a reviewed nutrition record.",
          "interviewQuestions": [
            "Does the job own service operations or individual assessment?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Assess participation",
          "summary": "Show how documented observation relates to an activity goal.",
          "interviewQuestions": [
            "How are activity goals and documentation reviewed?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Assess service needs",
          "summary": "Ask which responsibilities concern food-service programs or direct assessments.",
          "interviewQuestions": [
            "What settings would I rotate through?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Document task barriers",
          "summary": "Ask about settings and how visit, travel and record time are handled.",
          "interviewQuestions": [
            "Which records support an activity outcome?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who decides between more information and proceeding?"
      ],
      "crossTrackNote": "A team can serve the same person with different assessment responsibilities.",
      "offlinePrintHint": "Bring a de-identified example of checking documents or setting measurable goals."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · review two meal-service records",
      "summary": "Use simulated documents only. A missing observation does not count as absence, and a label mismatch is unresolved. Send a status, without recommending food or a therapy intervention.",
      "publicLinks": [
        {
          "label": "Academy Nutrition Care Process documentation model",
          "href": "https://www.andeal.org/ncp",
          "note": "Use the named assessment and monitoring stages as document examples."
        },
        {
          "label": "CMS IRF-PAI v4.4, Section GG record",
          "href": "https://www.cms.gov/files/document/irf-pai-version-4-4-effective-10-01-2026.pdf",
          "note": "Section GG illustrates how self-care observations have a named field in a facility document."
        }
      ],
      "factSummary": "Practice file H4. The service list refers to label version 3, but only version 2 is attached. Three activity observations were expected. Two dated records are present; the third is missing. There is no diagnosis, label content or patient history on the sheet.\n\nThe nutrition reviewer resolves label version issues. The occupational therapy desk requests the missing observation. The unit lead updates the service summary after both records are confirmed. Report documented status only.\n\nRead the mock attachment register as follows: the service list requires label record V3, while the attached file is V2. The nutrition reviewer checks that version difference. The activity index expects O1 on setup, O2 on an environment adjustment and O3 on the end-of-activity handoff. O1 and O2 have dated entries; O3 has none. Record two of three as received without making a judgment about anyone’s performance or care. Occupational therapy requests the missing record; the unit lead updates the overall summary only after both reviewers confirm their entries.\n\nGive the label and activity records separate lines with their documented version, status and reviewer. Keep the summary pending while either of the two records is missing.",
      "taskA": {
        "title": "Write the label check",
        "instruction": "Identify the label mismatch and who reviews it. Say whether the file can be treated as complete."
      },
      "taskB": {
        "title": "Write the observation status",
        "instruction": "Calculate the proportion of documented observations, name the missing item and who follows up."
      },
      "rubricTitle": "Nutrition occupation context",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: keep the file pending.",
        "Nutrition: state the required and attached versions.",
        "Activity: calculate the documented fraction.",
        "Activity: assign the missing observation follow-up."
      ],
      "sampleAnswerA": "The list requires version 3; version 2 is attached. Mark the file pending and ask the nutrition reviewer for the current label. The unit lead updates only after confirmation.",
      "sampleAnswerB": "Two of three observations documented. O3, the post-activity handoff observation, is missing, not necessarily negative. The OT desk requests the missing record. Keep the file pending until the unit lead has both confirmations.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare health roles by assessment responsibility",
      "summary": "Keep nutrition review and daily participation in separate columns.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Browse related care comparisons",
          "description": "Look for different assessment needs and evidence.",
          "purposeHint": "Check what's required in the role's setting.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a meal-service coordination question",
          "description": "Ask which team accepts the nutrition and activity records.",
          "purposeHint": "Use job examples to narrow the scope.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore SI work in practice",
          "description": "Try one record read of each kind.",
          "purposeHint": "Use interest as an activity signal.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on team handoff boundaries",
          "description": "Think about what you can do with partial evidence.",
          "purposeHint": "Prepare a question about supervision.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Nutrition",
          "href": "/en/career/jobs/dietitians-and-nutritionists"
        },
        {
          "label": "OT",
          "href": "/en/career/jobs/occupational-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How do nutrition and occupational therapy differ?",
        "answer": "Nutrition work assesses food or nutritional needs and coordinates nutrition services. Occupational therapy considers participation in daily activities and barriers to completing them."
      },
      {
        "id": "question-2",
        "question": "Can both professionals be involved at a meal?",
        "answer": "Yes. Their roles differ and both depend on the setting, the actual need and allowed scope."
      },
      {
        "id": "question-3",
        "question": "What do the U.S. medians tell me?",
        "answer": "They compare two national employee occupational estimates. Compare offers on the same basis with documentation, travel and setting in view. Put clinic or food-service hours, visit incentives, travel and training on separate lines. For one role, check whether nutrition assessments and reviewed menu or consult records are credited in the written grade. For the other, ask how documented activity assessment and adaptation count. If the position amounts to handing out materials with no responsibility for assessment, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-4",
        "question": "Is nutrition registration the same as state licensure?",
        "answer": "No. CDR describes registration eligibility. State and facility rules govern what an individual can do in a position."
      },
      {
        "id": "question-5",
        "question": "Can a tool decide care from these records?",
        "answer": "Tools can organize missing items and flag inconsistencies. Qualified professionals review the underlying evidence and decide care."
      },
      {
        "id": "ownership-and-scope-1",
        "question": "Where do the professions work on the same situation without owning the same decision?",
        "answer": "During a meal, the dietitian can be concerned with dietary needs, food service, nutrition records and the applicable care team process. The occupational therapist may be concerned with whether a person can participate in everyday activity, whether the environment allows it and how functional observations are documented. The two roles can work together without making interchangeable evaluations. In the Occupational Outlook Handbook, the dietitian’s work includes food and nutrition activities, while occupational therapy has distinct functional and participation responsibilities. Check the actual setting and professional authorization. An offer may emphasize meal service, long-term support, work with groups or individual activity assessment. Ask which work product you will first be responsible for."
      },
      {
        "id": "ownership-and-scope-2",
        "question": "What work sample helps compare the two settings?",
        "answer": "Start with two paper records for an invented service, without a clinical recommendation. The nutrition material can show which approved label or version is needed, who reviews it and what remains to be confirmed. The activity material can show whether a reported observation is on file, the context it documents and which person collects a missing record. Present what the team can check now and what it cannot record as finished. A supervisor can assess source handling without viewing individual health information. Separately, compare supervised preparation, employer expectations and credential requirements in the state where you would practice."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Assessment and occupational wage evidence",
        "links": [
          {
            "label": "Dietitians and Nutritionists tasks",
            "href": "https://www.onetonline.org/link/summary/29-1031.00#Tasks",
            "note": "Work context; the exercise uses a practice file."
          },
          {
            "label": "Occupational therapy task activities",
            "href": "https://www.onetonline.org/link/summary/29-1122.00#Tasks",
            "note": "Daily living and functional participation context."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "U.S. May 2025 annual medians",
        "links": [
          {
            "label": "Dietitian and nutrition support wage data",
            "href": "https://www.onetonline.org/link/localwages/29-1031.00",
            "note": "Read the national May 2025 median for 29-1031."
          },
          {
            "label": "Occupational therapist wage data",
            "href": "https://www.onetonline.org/link/localwages/29-1122.00",
            "note": "Read the national May 2025 median for 29-1122."
          }
        ]
      },
      {
        "id": "technical-work-and-rights",
        "title": "Primary work and permissions reference",
        "links": [
          {
            "label": "BLS dietitian and nutritionist work and education",
            "href": "https://www.bls.gov/ooh/healthcare/dietitians-and-nutritionists.htm",
            "note": "Compare duties with role type and local credential rules."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Dietitians and nutritionists national wage table",
            "href": "https://www.onetonline.org/link/localwages/29-1031.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Occupational therapists national wage table",
            "href": "https://www.onetonline.org/link/localwages/29-1122.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "oews-wage-definition",
        "title": "How the May 2025 wage survey counts pay",
        "links": [
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "See the wage definition and excluded premium pay."
          }
        ]
      }
    ]
  },
  {
    "pairId": "dietitians-and-nutritionists-vs-occupational-therapists",
    "locale": "zh-TW",
    "title": "營養師 vs 職能治療師：面談先問評估與交接分工",
    "description": "營養師評估營養需求或規劃團體供膳。職能治療師看人在日常活動中的參與與限制。相同的用餐活動可能需要兩種意見：一邊核營養和供膳資料，另一邊核任務與環境。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "午餐照菜單送到了，有人卻無法用現有餐具自行吃完。營養師核對營養需求及供膳紀錄，職能治療師評估活動參與、環境及使用上的限制。看職缺時，先問清你要交的是哪一份紀錄。",
      "roleA": {
        "badgeTitle": "營養師",
        "riasecLabel": "何倫 前三維 SIE · 檔案碼 SI",
        "aliases": "營養端",
        "keywords": "營養評估、供膳、追蹤"
      },
      "roleB": {
        "badgeTitle": "職能治療師",
        "riasecLabel": "何倫 前三維 SIR · 檔案碼 SI",
        "aliases": "職能端",
        "keywords": "活動參與、功能目標、進展"
      },
      "interviewBoundaryTitle": "面談先問評估與交接分工",
      "interviewBoundaryQuestions": [
        "職缺以團膳、營養門診或營養教育為主嗎？",
        "誰審查活動觀察與功能目標？",
        "誰能核准整合後的交件？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SI 與 SI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "營養評估和日常活動評估",
      "summary": "同一用餐活動的供膳資料及活動紀錄要分開。",
      "ariaLabel": "營養端 / 職能端",
      "leftZoneTitle": "營養端",
      "leftSteps": [
        {
          "title": "核膳食資料",
          "detail": "核供膳和營養資料，找可對應的背景。"
        },
        {
          "title": "確認營養工作",
          "detail": "依業務範圍評估營養或規劃團膳服務。"
        },
        {
          "title": "交服務紀錄",
          "detail": "交營養紀錄或供膳服務計畫。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "供膳資料交接",
        "line1": "營養端查最新的標示或核定警示。",
        "line2": "勿把已看到的舊版當成最新版。"
      },
      "lowerBridge": {
        "title": "活動紀錄回報",
        "line1": "職能端查參與觀察和不足的資料。",
        "line2": "後續由團隊依個案需要及權責安排。"
      },
      "rightZoneTitle": "職能端",
      "rightSteps": [
        {
          "title": "看活動需求",
          "detail": "先看活動要求和環境條件。"
        },
        {
          "title": "記功能觀察",
          "detail": "依評估規劃日常活動及追蹤。"
        },
        {
          "title": "留跟進",
          "detail": "交功能評估、目標或進展紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "比供膳資料和日常活動功能",
      "summary": "營養評估和日常活動評估\n\n同一件用餐活動會有兩條服務線。營養一側先看目前有效的飲食紀錄、目標和用餐環境，再與受託供餐或照護人員核資訊。職能治療一側關注日常活動的環境、工具、需要何種支持及紀錄方式。實際專業建議須按法規、資格與個案評估，職涯頁可先從兩種工作要交不同的紀錄下手。\n\n做一份可公開的紙面作品時，營養方向可寫目前有哪些受委辦單位確認的要求，哪一項需專責人覆核。職能治療方向可寫活動卡、待補的環境資料及回應者。材料若涉及同一個人的健康內容，仍要分可供哪一方和可留在何處。不要用表單上的已勾選，代替核准版本或擁有權限的人。\n\n面談時可問第一個月是跟供餐、社區課程、病房內紀錄，還是照顧日常活動的團隊。如果只核排程、搬器材或輸入供應表，和能在指派訓練下學會記錄依據及交流結果不同。問主管是否有可說明的異常處理例，並察看報表或練習的回饋由誰提供。職缺有工作名稱，也要核自己在哪個範圍會被安排獨立作業。\n\n待遇比較先確認是受僱、兼任、按次或委託。營養端的供餐與活動設計不一定按同一方式給付，復健側也可能有居家訪視、櫃檯排程、撰寫紀錄與對外職場輔導。列基本待遇、保證有薪時段、交通、取消、培訓和督導。實際排班及給付方式有差時，換成同一週或同一聘期再比較。\n\n看未來能學到什麼，追問兩組人用哪份文件確認下一步：營養工作的成果可能交供膳、食品安全或合格照護人員，職能活動紀錄用於督導與後續聯繫。哪些回件必須保留、誰可確認可否採用，會影響你是否能把工作做完。找到與目標相符的交付，不需要用一個職等或一張證照概括兩項發展。\n\n同一批供餐或活動紀錄要先分不同用途。營養師可以確認營養目標與個案或機構的既有飲食資料，找相關權責人看最近的有效版本。職能治療師可從活動過程、使用的環境及支持方式找到待核事項。若原要求改了，雙方各依專業和單位程序覆核，不能用簽到或口頭說已確認代替正式交接。\n\n準備作品時可做假想且無個資的供膳、活動或復健支持單。營養一側先寫是否為課程、餐食規劃或已授權的評估。職能一側則列主要任務、已有觀察和需專業確認的環境。給下一位看時說明哪些資料讓他能判斷下一步，哪些仍等覆核。不要把紙面練習當成飲食、臨床處方或現場處置。\n\n如果想從團膳走到個人營養服務，先核適用訓練、任職及資格。想由一般活動企劃走向職能治療工作，也須核依法執業、受督導環境和可以負責的個案。具備服務溝通、會整理材料和能做專業判定是不同事。比較職缺時，問須查哪一類原件、工作交給誰及第一份經覆核的交件如何記錄。\n\n工時與場域也會影響長期方向。供餐工作可涉及菜單、食材供應、餐期與衛生紀錄。復健工作可涉及在機構活動、居家、社區或學校的訓練與記錄，但不由單一單位說法推全行業。問通勤、器具、必要訓練和書面加班是否納入工作量，查看能不能從紙面紀錄追到專業回覆，避免只接預約和登記。\n\n核待遇時先對齊工作是在機構受僱、按教學活動計或接個案，而非僅比平均薪資。每一項安排可以列基本給付、保證時數、交通、行政與材料成本，另查紀錄、追蹤或督導是否計入。用實際聘期估年額，不把可能續約或不確定的服務次數視為已確認。台灣表 18 的行業範圍提供受僱參考，個案費和助理職級要回原聘書。\n\n在面談後做選擇，還可問是否看得到成果被接收到下一站。做營養支持可能交供膳、專業照護或衛教指定對象；活動紀錄可能交督導、學校或不同場域的權責人。這些人眼中合適的資料不同。了解是否要負責核閱或只做文書，有助於從同名稱的徵才中辨認真實工作並安排進修。\n\n高雄長庚同院有兩種可對照的原件：營養治療科公告徵正職營養師，精神科職能治療實習手冊載跨專業團隊和訓練作業。前一份可查實際任用，後一份只說該科訓練及服務方式。另有林口長庚職災復健的約聘職能治療師公告，其任務包含個案聯繫及跨單位協調，顯示同一體系也有和病房不同的職場。可分別問供膳及營養諮詢、活動觀察或就業復健所占工時，還有哪一類紀錄需要由哪個專業人員覆核。",
      "roleAColumn": "營養端",
      "roleBColumn": "職能端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "核供膳和營養資料，找可對應的背景。",
          "roleB": "先看活動要求和環境條件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "依業務範圍評估營養或規劃團膳服務。",
          "roleB": "依評估規劃日常活動及追蹤。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依法取得證書並登記，臨床與團體供膳按實際權責。",
          "roleB": "依法定執業及醫師診斷、照會或醫囑要求處理疾病治療。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交營養紀錄或供膳服務計畫。",
          "roleB": "交功能評估、目標或進展紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "團膳與營養門診的時段及協作可能不同。",
          "roleB": "臨床、居家或社區服務有不同工時及交通。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "用真實資料說明營養紀錄的來源。",
          "roleB": "用觀測將活動需求和目標連起來。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "查團膳、個別營養照護或行政哪項占多數。",
          "roleB": "查臨床評估、訪視、記錄工時與支援。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "摘要需要兩份資料才能確認",
      "summary": "用餐服務表的標籤版本不同，還缺一份活動紀錄。",
      "triggerLabel": "資料不齊：",
      "triggerBody": "已附標籤不是要求的版本，活動觀察也尚未收齊。",
      "triggerCaveat": "只整理模擬紙本，不提供營養處方或治療步驟。",
      "rows": [
        {
          "stage": "供膳資料",
          "roleLabel": "營養端",
          "tone": "roleA",
          "verifiedFacts": "有一份標籤。",
          "openGaps": "待查最新核可版本。",
          "actionAndApproval": "請營養複核人確認。"
        },
        {
          "stage": "活動觀察",
          "roleLabel": "職能端",
          "tone": "roleB",
          "verifiedFacts": "台帳已收到兩項。",
          "openGaps": "仍少一次觀察。",
          "actionAndApproval": "列明證據範圍並補問負責人。"
        }
      ],
      "recoveryAcceptanceTitle": "整理可查的摘要",
      "recoveryAcceptanceCriteria": "讓兩位複核者分別查核，再由負責人確認摘要。",
      "defenseLayerNote": "紀錄不夠時，先釐清證據，不能直接據以調整個案照護。"
    },
    "payAndCerts": {
      "title": "臺灣職業薪資與聘用",
      "summary": "表 3 同統計期可比較，表 18 行業範圍按各自原檔。",
      "salaryHeading": "114 年 7 月與 113 年全年",
      "salaryBody": "臺灣勞動部表 3 工業及服務業：營養師 114 年 7 月平均經常性薪資新臺幣 43,428 元、113 年平均全年薪資所得 62.6 萬元；職能治療師分別為 47,733 元與 65.7 萬元。月薪平均相差 4,305 元，全年所得另比。\n\n表 18 的表名為「醫療保健及社會工作服務業」。以這一張原表核對同一期別、同一行業範圍的兩列：營養師 114 年 7 月平均經常性薪資為新臺幣 44,055 元，113 年平均全年薪資所得為 64.7 萬元；職能治療師分別是 47,733 元和 65.7 萬元。另看表 18 的「醫療保健業」細欄：營養師為 44,145 元、65.3 萬元，職能治療師為 47,761 元、65.6 萬元。用同一欄的兩列比較，不混用細欄和合計欄。這是兩個職類在同一行業範圍的全時受僱平均，區別於表 3 的全體行業參考，也不涵蓋自行接案。\n\n談聘用時，把保障薪資、診次或訪視、團膳時段、交通及加給分列。",
      "certs": [
        {
          "name": "營養師證書與執業",
          "officialScope": "考試及格後領證，按執業地辦理執業登記及執照。",
          "workplaceBoundary": "營養個案照護依《營養師法》及院所的權責。",
          "verificationTips": "核實工作範圍、證書及登記。",
          "officialLinks": [
            {
              "label": "營養師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0040006",
              "note": "查人員資格與執業。"
            }
          ]
        },
        {
          "name": "職能治療師執業",
          "officialScope": "依法取得證書及登記。疾病治療目的依醫師診斷、照會或醫囑。",
          "workplaceBoundary": "院所工作與設立治療所的條件分開確認。",
          "verificationTips": "查執業地與職務範圍，再核是否涉及開業。",
          "officialLinks": [
            {
              "label": "職能治療師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020039",
              "note": "查執業、業務與機構規定。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "比較工作時間和給付",
      "interviewChecklistQuestions": [
        {
          "label": "營養端",
          "question": "團膳排班與額外門診如何計時？"
        },
        {
          "label": "職能端",
          "question": "訪視、文書和交通各如何列入工時？"
        }
      ]
    },
    "checklist": {
      "title": "從兩種工作成果找適合的職缺",
      "summary": "先想較想評估營養資料，或人和環境如何影響活動。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核膳食資料",
          "summary": "用真實資料說明營養紀錄的來源。",
          "interviewQuestions": [
            "職缺以團膳、營養門診或營養教育為主嗎？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看活動需求",
          "summary": "用觀測將活動需求和目標連起來。",
          "interviewQuestions": [
            "誰審查活動觀察與功能目標？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "確認營養工作",
          "summary": "查團膳、個別營養照護或行政哪項占多數。",
          "interviewQuestions": [
            "供膳窗口與臨床工作會輪調嗎？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "記功能觀察",
          "summary": "查臨床評估、訪視、記錄工時與支援。",
          "interviewQuestions": [
            "跨專業會議的時段怎麼排？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "誰能核准整合後的交件？"
      ],
      "crossTrackNote": "共用照護場域仍由各專業確認自己的紀錄。",
      "offlinePrintHint": "以去識別化成果說明分工和負責範圍。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 確認兩份用餐服務資料",
      "summary": "只核附件版本、觀察到件與權責。",
      "publicLinks": [
        {
          "label": "衛福部居家護理評估表單項目",
          "href": "https://www.mohw.gov.tw/dl-71614-f53096f6-d950-4205-a627-4194eb456cbb.html",
          "note": "公開手冊各列簡易營養評估、日常生活功能評估。兩者是不同表單，本題僅核欄位和版次。"
        }
      ],
      "factSummary": "模擬 H4。供膳表需標籤 3 版，附件是 2 版。活動需三次觀察，兩份已有日期，一份尚未收。無個案健康資訊。\n\n營養複核人查標籤，職能治療端追缺少的紀錄。兩項都確認後，由單位負責人更新摘要。\n\n紙本附兩種紀錄。標籤登錄單寫供膳表需 3 版，送審附件只有 2 版；營養複核人先核差異，不以舊版更新摘要。活動觀察索引有 O1 準備需求、O2 進行中的環境調整及 O3 結束後的交接。前兩項有日期，O3 沒有日期也無紀錄。題面無個案照護結果，不更動餐食或作其他建議。營養軌只交兩版及缺件，活動軌列預期三件、已收兩件及補件窗口。兩份交人不同，須等權責人確認各自紀錄，單位負責人才能更新摘要。\n\n交接資料夾有標籤與活動兩份目錄。營養覆核人先確認供膳標籤應用的版別，職能治療團隊補活動清單，單元負責人收齊兩欄才更新摘要。本題交件僅標哪一份原件缺漏、哪些觀察有日期及接手窗口，不另做個案照顧建議。現有附件無法把新版或第三筆觀察寫成已收到。\n\n單元摘要的簽核日期也留空。營養與活動兩張單都要有實際收件紀錄，等單元負責人覆核。",
      "taskA": {
        "title": "交標籤查核",
        "instruction": "寫需要和已附版本、誰查核與摘要目前狀態。"
      },
      "taskB": {
        "title": "交觀察狀態",
        "instruction": "算收到的比例，指出缺項和跟進人。"
      },
      "rubricTitle": "營養工作參考",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：記錄摘要待確認。",
        "營養端：寫兩個版次。",
        "職能端：用三次作分母。",
        "職能端：寫補件窗口。"
      ],
      "sampleAnswerA": "供膳表要 3 版，附件只有 2 版，由營養複核人確認標籤。兩軌紀錄齊備後，由單位負責人更新摘要。",
      "sampleAnswerB": "已收 2/3。O3 活動結束後的交接觀察由職能端追查。摘要先標待確認，兩項都確認後才由負責人更新。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "繼續比較營養與職能相關工作",
      "summary": "用想做的工作成果挑下一步。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看其他健康職務",
          "description": "分清團膳、營養需求和日常活動。",
          "purposeHint": "依環境及工作權責比較。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "記一條標籤及一條活動問題",
          "description": "整理誰查證、誰核准。",
          "purposeHint": "在面談查實際做法。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "用 SI 試兩種評估活動",
          "description": "比資料查核與日常活動觀測。",
          "purposeHint": "找你想持續學的事。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "看看資料不足時會怎麼交接",
          "description": "想要如何說明哪件仍未完成。",
          "purposeHint": "評估後核對工作環境。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "營養端",
          "href": "/zh-TW/career/jobs/dietitians-and-nutritionists"
        },
        {
          "label": "職能端",
          "href": "/zh-TW/career/jobs/occupational-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "營養師與職能治療師怎麼分？",
        "answer": "營養師關心營養需要與供膳服務。職能治療師關心人在日常生活活動的參與、表現及限制。"
      },
      {
        "id": "question-2",
        "question": "用餐時需要哪個職務？",
        "answer": "依實際問題判斷。營養資料和活動參與可能要分別查核。"
      },
      {
        "id": "question-3",
        "question": "7 月月薪和全年薪資所得能直接比較嗎？",
        "answer": "表 3 的職務月均可在同一期比較。全年所得另算，不能把不同量混在一起。 把門診或團膳排班、論次給付、跨點交通及進修費分開。依兩個職務實際責任，核對膳食評估、菜單覆核與會診紀錄、活動觀察、環境適配及功能目標是否進職等及調薪條件。只發資料或收表、無評估回饋的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "營養師或職能治療師如何確認執業資格？",
        "answer": "分別查看適用法律、證書及執業登記。院所聘任和特殊工作條件另核。"
      },
      {
        "id": "question-5",
        "question": "工具能用缺件決定後續照護嗎？",
        "answer": "能提示版本和資料差異。複核材料及後續照護由具權責的人決定。"
      },
      {
        "id": "ownership-and-scope-1",
        "question": "同一件日常活動，營養師與職能治療師各會看哪些材料？",
        "answer": "先看任務要回答什麼。營養師處理與膳食、營養、團膳或衛教相關的評估與供膳資料；職能治療師重日常活動、功能表現、環境與參與目標。以用餐為例，一端關心給付的餐食與有權覆核的服務安排，另一端關心活動過程和環境能否支持自己完成。不能用一項紀錄判定另一項已通過。機構不同，工作可能偏學校團膳、醫療照護或社區服務，請明確確認要交的表、誰可以更動、需另遵守什麼聘任資歷。"
      },
      {
        "id": "ownership-and-scope-2",
        "question": "準備在地職缺的書面作品，如何證明自己會交接？",
        "answer": "可用沒有病人姓名的紙上記錄。營養端列適用的標籤版別、依據、資料不足處及有權複核人；活動端列日期、項目、情境和未齊觀察，說明何時才通知下一人。不要為了展示看得到就提交具體照護、操作或飲食判斷。面談時核工作是看需求、做資料查核、跟進品質還是只收表；順帶核之後的實習、受監督責任、工時和場地。這些會影響可實作的學習與收入，而不是只看職稱的相似程度。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "職務及臺灣薪資調查",
        "links": [
          {
            "label": "營養相關職務活動",
            "href": "https://www.onetonline.org/link/summary/29-1031.00#Tasks",
            "note": "同語舊稿收錄的美國職務例；以下資料為模擬。"
          },
          {
            "label": "職能治療工作活動",
            "href": "https://www.onetonline.org/link/summary/29-1122.00#Tasks",
            "note": "同語舊稿的職務參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "114 年 7 月與 113 年全年",
        "links": [
          {
            "label": "勞動部工業及服務業表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "核同一期營養師、職能治療師條目。"
          },
          {
            "label": "勞動部職類別薪資表 18",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "依原表查目的行業與職類，不混用不同範圍。"
          }
        ]
      },
      {
        "id": "tw-salary-table-boundary",
        "title": "勞動部職類薪資原表與適用範圍",
        "links": [
          {
            "label": "表 3 工業及服務業職類統計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
          },
          {
            "label": "表 18 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods"
          }
        ]
      },
      {
        "id": "paired-market-records",
        "title": "臺灣職務的具名原件",
        "links": [
          {
            "label": "高雄長庚營養治療科營養師招募",
            "href": "https://www.cgmh.org.tw/branch/Systems/RecruitContent/3/202611190024",
            "note": "院方正職招募，核證照、部門及適用任用條件。"
          },
          {
            "label": "高雄長庚精神科職能治療實習手冊",
            "href": "https://www1.cgmh.org.tw/intr/intr4/c8360/Download/3_2_5.pdf",
            "note": "院方教學文件，可查精神科跨專業服務、活動和訓練作業。"
          },
          {
            "label": "林口長庚職災復健職能治療招募",
            "href": "https://www.cgmh.org.tw/index.aspx/Systems/RecruitContent/3/202611130029",
            "note": "院方約聘樣本列個案聯繫、跨單位協調及工時。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "information-security-engineers-vs-web-administrators",
    "locale": "zh",
    "title": "信息安全工程师 vs 网站管理员：问谁核控制，谁确认发布",
    "description": "信息安全工程师设计或复核防护控制，网站管理员核站点内容、可用性和发布记录。网站看起来可用时，控制结果仍可能只适用于旧版。面谈时应问谁能接受缺项和发布。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "新版网站能正常打开，发布单上的安全复核却只覆盖旧版。信息安全工程师判断哪些防护证据需重核，网站管理员定位发布版本和使用状态。谁能接受缺项和批准发布，问用人团队。",
      "roleA": {
        "badgeTitle": "信息安全工程师",
        "riasecLabel": "霍兰德 前三维 CIR",
        "aliases": "安全工程",
        "keywords": "防护设计、授权与验收"
      },
      "roleB": {
        "badgeTitle": "网站管理员",
        "riasecLabel": "霍兰德 前三维 CIE",
        "aliases": "站点运维",
        "keywords": "站点维护、内容发布、可用性"
      },
      "interviewBoundaryTitle": "问谁核控制，谁确认发布",
      "interviewBoundaryQuestions": [
        "哪些例外要由安全负责人另行批准？",
        "这个岗位可发布哪些内容或版本？",
        "一个验收没过由谁决定停在何处？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CIR 与 CIE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一个候选版本、两套验收",
      "summary": "安全侧说清控制范围与证据。",
      "ariaLabel": "安全工程 / 站点运维",
      "leftZoneTitle": "安全工程",
      "leftSteps": [
        {
          "title": "查控制范围",
          "detail": "看控制要求、系统范围和有权人员。"
        },
        {
          "title": "核风险记录",
          "detail": "设计或评审控制，记录已验证的范围与残留问题。"
        },
        {
          "title": "交控制状态",
          "detail": "交控制说明、审批证据及待复核项。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "站点回准备状态",
        "line1": "站点侧交内容及可用性检查。",
        "line2": "缺控制时保留待核，不自行签批。"
      },
      "lowerBridge": {
        "title": "控制要求给站点",
        "line1": "用版本编号对齐证据。",
        "line2": "状态由有权复核者确认。"
      },
      "rightZoneTitle": "站点运维",
      "rightSteps": [
        {
          "title": "读发布单",
          "detail": "查批准的版本与发布清单。"
        },
        {
          "title": "核站点检查",
          "detail": "协调内容更新、页面检查及日常维护。"
        },
        {
          "title": "交准备状态",
          "detail": "交发布记录及异常或恢复准备。"
        }
      ]
    },
    "matrix": {
      "title": "控制与发布各自验什么",
      "summary": "一个候选版本、两套验收\n\n一个内容发布申请可以同时到两队。网站管理员查谁提出变更、页面版本、预期时点、是否保留可恢复的记录；安全工程团队查提出者和通行权限、控制证据及未决风险。页面能打开，只说明当时的访问结果，不能当成权限条件已满足。两队都可以在纸面提出下一步，正式授权沿各自管理制度处理。\n\n找初级岗位时，可以问是维护几个内容区域、协调服务器的用人团队，还是检查安全控制及送审。网站工作有时需要核版本、无障碍或客户问题及上线节奏，安全工程工作要能将控制记录对应真实授权和生效范围。只录入清单、定时发文或查看监控的人也能累积部分技能，但可能接触不到从审批到交件结果的全链。\n\n在面谈中分享样本，可以用完全模拟的发布单和控制核对单。网站侧写当前批准版、差异、不能据此断定的状态及下一位；安全侧写可见的证据、未获授权的任何核查以及必须复核的环节。无需联系线上系统或展示攻击演示。把登记、批准、实际发布和恢复安排分开，岗位读者才不会误读你的责任。\n\n职位若同时带“管理员”和“工程师”，问主要工作材料是请求清单、需求会议、内容质量、安全设计证据或风险例外。设置改动要按已有授权，不把有账号当成可以审批。求职看合规培训、审批覆盖和什么制约会占长期投入，其中值班、夜间发布与下一次复查并非一个概念。\n\n工资和轮值都用具体时段核。网站侧可能按内容运营、承包或技术支持结算，安全侧可有控制责任和应急协作的不同工时。将有保障的月薪、升级待命、预定发布窗口、加班和证照培训列成两份对照。问按可确认的职责还是以处理工单的数量定级，并检查较低价的职位是否能够取得导师复核与交件记录。\n\n拿一个合成的内容上线工单来观察两岗。网站管理侧读稿件、现行公开版本、版式和生效时间，列需要同步的运营方及回查方式。资安侧读范围、发起人、控制记录及允不允许使用，标出超出审查的具体领域。即便同一个人有两种技能，也应保持工作单、身份和授权状态可核，不可将运维需要当成权限凭据。\n\n职责也随服务对象改变。如果只维护一个内部服务，人员练到的可能是按组织版本推进与定期小改；如果处理多个外部网站，需整理外部作者、服务方及不同发布时区。资安工作也可区分协助搜集证明、核特定控制或参加例外审查。不要按“网站管理员比资安简单”的抽象顺序来定等级，要看权限、工作跨度和负责证据。\n\n面试可问最近一次更新怎样通过审核，而不需要目标配置、网址或真实凭据。网站侧说明测试记录、批准文书、部署校验及谁收回访问。安全侧说明范围审查、某组要求未通过时要找谁复核，怎样证明没有默认通过。新人作品可在完全自制资料里写出有无权限与回查点，不进行任何线上的安全验证操作。\n\n对照两份岗位可找增长到哪一段。网站维护从内容录入走到流程、可用性和发布验收；资安从填控制表走到定义证据、沟通申请和参加授权的审查。某些角色还把供应商、培训和无障碍负责给前台。问有无预期支援时间、夜间或假日上线、值班条件及是否能通过内部训练参与具有评审的维护。\n\n如果工作同时涉及供应商和企业客户，还要问书面的服务采购、安全审查与内容发布各由哪个组织负责。看送审能否有回件，身份变动后怎样更新批准状态，以及工资是否按承担服务范围定级。只有告警或报表而看不到后来做了什么的职责，和能管理一个经过批准的服务有不同的价值。\n\n客户遇到历史页面出错时，先从已批准的内容和服务条件找更正责任，再将权限疑问送指定审核人，给回各自的版本证据。\n\n金融或大型企业内部安全岗位可把审计和控制整改写进职责；软件服务商和承包团队可以按客户项目交付。网站岗在高校门户、机构信息站和电商内容团队的工单来源各不一样。面试只拿职位描述已列的业务和系统作对照，再问是负责报告还是负责持续维护。\n\n安全侧交权限责任、日志留存或安全验收的记录；网站侧交内容版本、无障碍反馈和到期维护清单。两份清单由各自的管理方复核。",
      "roleAColumn": "安全工程",
      "roleBColumn": "站点运维",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "看控制要求、系统范围和有权人员。",
          "roleB": "查批准的版本与发布清单。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "安全控制与网站运维的日常材料",
          "roleA": "安全工程看身份与访问控制、审计日志保留和异常例外。",
          "roleB": "网站管理员看 CMS 发布记录、域名和证书到期、可访问性巡检与服务可用性。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "依书面授权工作，接受风险的权责另核。",
          "roleB": "按雇主权限发布，控制验收需由有权人员确认。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交控制说明、审批证据及待复核项。",
          "roleB": "交发布记录及异常或恢复准备。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "日常评审与应急待命时间可能不同。",
          "roleB": "变更窗口与突发事件影响日程。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能解释哪一张记录支持哪个版本。",
          "roleB": "能说明某次发布检查的边界及交接对象。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "问安全评审及值班如何排。",
          "roleB": "问内容、站点运维和发布窗口哪项占主要工时。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一次改版的验收记录对不上",
      "summary": "站点准备记录是新版，签过的访问控制复核是旧版。",
      "triggerLabel": "版本不合：",
      "triggerBody": "站点清单标版本 V3，访问复核标 V2，不能从一个结果推出另一个条件已满足。",
      "triggerCaveat": "仅核对模拟文件，不访问真实系统。",
      "rows": [
        {
          "stage": "控制复核",
          "roleLabel": "安全工程",
          "tone": "roleA",
          "verifiedFacts": "已签文件属于旧版。",
          "openGaps": "V3 访问复核仍待查。",
          "actionAndApproval": "交负责控制复核的人。"
        },
        {
          "stage": "站点验收",
          "roleLabel": "站点运维",
          "tone": "roleB",
          "verifiedFacts": "页面记录属于 V3。",
          "openGaps": "另一套验收未齐。",
          "actionAndApproval": "更新待核状态，通知发布责任人。"
        }
      ],
      "recoveryAcceptanceTitle": "分开确认验收",
      "recoveryAcceptanceCriteria": "列当前版本、各轨检查和应由谁审批。",
      "defenseLayerNote": "站点检查仅说明对应项目，不能替代对当前版本的控制证据。"
    },
    "payAndCerts": {
      "title": "两个岗位的国内工资背景",
      "summary": "各数据属于不同统计人口，不能相减。",
      "salaryHeading": "2025 信息传输、软件和信息技术服务业",
      "salaryBody": "国家统计局中国大陆 2025 年信息传输、软件和信息技术服务业，规模以上企业行业合计年平均为人民币 242,019 元。\n\n网站管理员档案引用的城镇非私营单位行业均值为 248,752 元、城镇私营为 128,166 元。三项口径都为行业，覆盖范围也不同，不能作为两岗工资差。\n\n实际报价可分固定工资、日常排班、应急值守及发布窗口，另看签核责任和覆盖范围。",
      "certs": [
        {
          "name": "软考与 CISP 的作用",
          "officialScope": "软考信息安全工程师属于中级，符合有关规定者可能由单位聘任相应职务；CISP 为人员能力认定。",
          "workplaceBoundary": "技术资格和组织内生产访问、测试及变更批准权要分别核查。",
          "verificationTips": "查用人要求、相关证书原件与项目授权。",
          "officialLinks": [
            {
              "label": "工信部软考专业技术资格说明",
              "href": "https://www.miit.gov.cn/jgsj/rjj/rcgz/art/2020/art_9697b8faa3894e4ba1b27b641970bc62.html",
              "note": "职业资格制度来源。"
            },
            {
              "label": "中国信息安全测评中心人员注册",
              "href": "https://www.itsec.gov.cn/ryzc/",
              "note": "查 CISP 人员能力认定。"
            }
          ]
        },
        {
          "name": "站点无障碍验收与维护职责",
          "officialScope": "W3C 的 WCAG 有意义顺序条款说明，在呈现顺序影响含义时，正确阅读顺序应能以程序确定。",
          "workplaceBoundary": "网站维护者可提交测试结果和改版对照；验收等级和谁能放行改版，由站点负责人和项目约定确定。",
          "verificationTips": "问目标标准、验收人和可用测试环境，准备一份同时记录视觉顺序和实际阅读顺序的交接单。",
          "officialLinks": [
            {
              "label": "W3C 有意义的阅读顺序",
              "href": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html",
              "note": "见成功准则 1.3.2 的适用范围。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面试先核岗位范围",
      "interviewChecklistQuestions": [
        {
          "label": "安全工程",
          "question": "工作有应急值守或审批加给吗？"
        },
        {
          "label": "站点运维",
          "question": "内容支持与发布时间如何纳入薪酬？"
        }
      ]
    },
    "checklist": {
      "title": "挑想长期负责的验收记录",
      "summary": "用站点发布与控制评审判断工作内容。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查控制范围",
          "summary": "能解释哪一张记录支持哪个版本。",
          "interviewQuestions": [
            "哪些例外要由安全负责人另行批准？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "读发布单",
          "summary": "能说明某次发布检查的边界及交接对象。",
          "interviewQuestions": [
            "这个岗位可发布哪些内容或版本？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核风险记录",
          "summary": "问安全评审及值班如何排。",
          "interviewQuestions": [
            "有轮值支持哪些系统？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核站点检查",
          "summary": "问内容、站点运维和发布窗口哪项占主要工时。",
          "interviewQuestions": [
            "同时要管几个站点？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "一个验收没过由谁决定停在何处？"
      ],
      "crossTrackNote": "岗位兼任时问是否有独立复核，例如由其他人接受风险。",
      "offlinePrintHint": "带去标识化的验收记录，不带生产细节。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 不能通用的验收版本",
      "summary": "用模拟候选和签核记录作两份交件。",
      "publicLinks": [
        {
          "label": "国务院办公厅政府网站工作年度报表与监管表",
          "href": "https://www.yantai.gov.cn/col/col43428/art/2026/art_0834f209ac2645d283a051fbd57b3571.html",
          "note": "原表区分运行、内容与防护栏目；题面另给模拟变更审批记录。"
        }
      ],
      "factSummary": "模拟 U4，要发布 V3。网站 V3 有三项预期内容与可访问性观察，登记了两项。已签访问控制复核为 V2。没有 V3 复核文件。\n\n只有控制复核人能确认 V3 访问记录。网站管理员补第三项观察。两套 V3 验收齐全后，发布负责人决定。\n\n模拟发布台账写待发布 V3。网站观察表有三项：W1 页名展示已查、W2 链接文案已查、W3 辅助阅读顺序缺记录。对照清单另有存取审阅签页，标为 V2 且只证明上一版，V3 没有签页。网站交件报告两项记录占三项、哪项欠缺和发布人；控制复核轨写审阅证据适用版本及欠签件，两份状态不能互相顶替。没有任何实际站点地址、访问资料或操作。题面只查可用记录，最终发布人等两份确认后依据其权限决定，当前先保留待核及相同版号。\n\n待上版的签收夹以 V3 为目标版次。每项网页记录另有页面编号和负责窗口，访问复核页只有 V2 签字。交件写 W3 缺少可见记录、V3 尚无对应复核签页，不能将旧签页改成同意新版。只做纸面发布交接。\n\n发布记录页标两项核对处负责人的收件时间。尚未收齐的项目填待核，不准改动版本或签认日期。",
      "taskA": {
        "title": "交访问复核状态",
        "instruction": "对两个版本，写缺少证据、目前状态和接手人。"
      },
      "taskB": {
        "title": "写发布准备便笺",
        "instruction": "算网站检查完成度，写还要做什么与谁批准。"
      },
      "rubricTitle": "安全任务参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：写出目标版本。",
        "安全：访问复核的版本不合。",
        "站点：按三项作分母。",
        "站点：留正式发布决定人。"
      ],
      "sampleAnswerA": "V2 不能覆盖目标 V3，缺 V3 访问复核。交有权复核人，发布仍待核。",
      "sampleAnswerB": "V3 页面记录 2/3，补 W3 辅助阅读顺序观察；控制验收也待核。记录两套结果后由发布负责人决定。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "继续比较站点与信息安全工作",
      "summary": "用一个版本检查找你愿意承担的任务。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "看相邻岗位",
          "description": "找负责控制、运行或内容发布的工作。",
          "purposeHint": "按出件和权限筛选。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "保存一次改版问题",
          "description": "把独立验收和发布条件分开。",
          "purposeHint": "去面谈问实际做法。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "看 CIR 与 CIE 的活动区别",
          "description": "用控制记录和站点记录试做。",
          "purposeHint": "判断哪类工作想继续。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "观察审批延迟如何沟通",
          "description": "想想能给出哪些确定的状态。",
          "purposeHint": "核团队怎样协助。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "安全工程",
          "href": "/zh/career/jobs/information-security-engineers"
        },
        {
          "label": "站点运维",
          "href": "/zh/career/jobs/web-administrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "信息安全工程师与网站管理员怎么分？",
        "answer": "安全工程侧负责防护控制及其证据，网站管理侧负责网站运行、内容及发布准备。"
      },
      {
        "id": "question-2",
        "question": "网页通过检查就能发布吗？",
        "answer": "还要看有无相同版本的控制和发布授权。分别确认谁有权签批。"
      },
      {
        "id": "question-3",
        "question": "行业统计能比较两岗收入吗？",
        "answer": "不能直接当成两岗工资。实际报价要对齐工时，并分计值守和工作范围。 看书面聘书时，把值班、上版加班、事件出勤和训练分列。可以逐项核查访问控制复核、证据签发范围，以及站点变更、发布窗口和回退协调是否列入职责、评审和调薪书面条款。只转告警或登记上线、没有复核的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "软考和 CISP 能给操作权限吗？",
        "answer": "证书体现相应资格或能力。生产访问、测试和变更审批仍由组织授权。"
      },
      {
        "id": "question-5",
        "question": "自动化能同时批准两种验收吗？",
        "answer": "可汇总检查结果及版本，但接受例外和发布分别由有权人确认。"
      },
      {
        "id": "ownership-and-scope-1",
        "question": "网页改版和安全复核为什么要分两个交件？",
        "answer": "如果岗位负责发布，网页管理员要核此次提交的内容、链接、导航或可访问性是否与本次版本相符。信息安全岗位则要确认某项审核涵盖的系统、权限或数据，核证据是不是适用于预定发布的版本。以前完成的复核与这次改版没有自动关系。找工作时问会不会负责有证据的权限审查与风险结论、改稿和维护网站结构，还是转送两边反馈。用同一上线请求演示时，让每个要求都跟记录版本、范围和审批人关联，清楚保留待办。无需接入任何现实系统来证明懂交接。"
      },
      {
        "id": "ownership-and-scope-2",
        "question": "站点检查可以用标准，但能不能让检查结果替代发布授权？",
        "answer": "不要把一条规则的合格读成整站已经具备发布条件。网页团队核内容或可访问性可以用 W3C 的公开说明，如阅读顺序需要能保持意义；安全团队检查访问权限及相关依据。任何一份报告只描述它实际覆盖的页、系统和版本。负责上线的人再按组织流程收两个结果，确认变化是否批准。面谈可问谁会交公开标准、谁会发合规判断、定期值班是否用于内容变更审核或处理证据。更有价值的工作常能独立判定范围和留下可读记录。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "国内岗位背景及工作任务",
        "links": [
          {
            "label": "安全工程任务",
            "href": "https://www.onetonline.org/link/details/15-1299.05",
            "note": "美国职业分工参考，以下为模拟。"
          },
          {
            "label": "网站管理工作条目",
            "href": "https://www.onetonline.org/link/details/15-1299.01",
            "note": "同语旧稿职业任务来源。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 信息传输、软件和信息技术服务业",
        "links": [
          {
            "label": "国家统计局 2025 城镇及规上行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "分别核对规模以上企业及城镇单位总体。"
          }
        ]
      },
      {
        "id": "technical-work-and-rights",
        "title": "资料用途与工作原文",
        "links": [
          {
            "label": "W3C｜阅读顺序的可访问性说明",
            "href": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html",
            "note": "用于判读页面顺序，不能批准具体版本。"
          }
        ]
      },
      {
        "id": "security-and-web-work-records",
        "title": "岗位与工作标准原件",
        "links": [
          {
            "label": "O*NET Information Security Engineers｜职责和技术环境",
            "href": "https://www.onetonline.org/link/details/15-1299.05",
            "note": "美国职业资料用于解释防护对象和工作材料，不作为本地岗位人数或资格依据。"
          },
          {
            "label": "O*NET Web Administrators｜站点运行、改版与质检",
            "href": "https://www.onetonline.org/link/details/15-1299.01",
            "note": "美国职业资料中的站点环境及维护范围。"
          },
          {
            "label": "W3C｜WCAG 2 standards overview",
            "href": "https://www.w3.org/WAI/standards-guidelines/wcag/",
            "note": "区分网站内容可访问性的标准及版本。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆高校信息化岗位原件",
        "links": [
          {
            "label": "上海应用技术大学信息化技术中心聘期岗位公告",
            "href": "https://itc.sit.edu.cn/info/1211/3901.htm",
            "note": "公告分别列应用系统运行保障及校园网络与信息安全岗位，也列配合责任。用于核对谁主责、谁协作，岗位设置仅代表该机构。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "information-security-engineers-vs-web-administrators",
    "locale": "en",
    "title": "Information security engineers vs. Web administrators: Ask what you can approve before a site change",
    "description": "The security engineer defines or reviews protective controls. The web administrator owns website readiness, site changes and the operations record assigned to the role. For a site release, ask who can accept a security gap and who can decide the published version is ready.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The new site loads, but the security sign-off on the release ticket covers the old version. The security engineer checks what control evidence needs review; the web administrator reconciles the published version and site readiness. Ask who can accept a gap and who can release the site.",
      "roleA": {
        "badgeTitle": "Information security engineers",
        "riasecLabel": "Holland top 3 CIR",
        "aliases": "Security",
        "keywords": "Protective controls, access review"
      },
      "roleB": {
        "badgeTitle": "Web administrators",
        "riasecLabel": "Holland top 3 CIE",
        "aliases": "Site ops",
        "keywords": "Site operations, content and release"
      },
      "interviewBoundaryTitle": "Ask what you can approve before a site change",
      "interviewBoundaryQuestions": [
        "Who accepts a control exception?",
        "Which site and content changes can this role approve?",
        "What happens if only one track is ready?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CIR and CIE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Control acceptance and website readiness",
      "summary": "The engineer documents the authorized control and support needed for review.",
      "ariaLabel": "Security / Site ops",
      "leftZoneTitle": "Security",
      "leftSteps": [
        {
          "title": "Trace the control",
          "detail": "Read the approved policy, asset grouping and change request."
        },
        {
          "title": "Review scope",
          "detail": "Design or review controls, document their verification and assign residual gaps."
        },
        {
          "title": "Log assurance",
          "detail": "Leave a control definition, evidence record and open exceptions."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Release evidence",
        "line1": "The administrator confirms site readiness records and dependencies.",
        "line2": "Report readiness without relabeling a missing security approval."
      },
      "lowerBridge": {
        "title": "Control requirements",
        "line1": "Check traceability, ownership and outcome for the version being released.",
        "line2": "The release owner receives the acceptance status."
      },
      "rightZoneTitle": "Site ops",
      "rightSteps": [
        {
          "title": "Read the release",
          "detail": "Read the authorized deployment plan and approved site changes."
        },
        {
          "title": "Check site status",
          "detail": "Coordinate publication, routine availability checks and documented recovery readiness."
        },
        {
          "title": "Write handoff",
          "detail": "Leave a release checklist, sign-offs and known site exceptions."
        }
      ]
    },
    "matrix": {
      "title": "The site is ready only for the evidence that was checked",
      "summary": "Control acceptance and website readiness\n\nOne request can go to the site team and a security engineer. The site team may check the approved content, link structure, accessibility or publication schedule and decide what the next version should contain. Security engineering examines the supporting control and authorization, which issues still lack evidence and who owns an exception. A page rendering correctly states something about presentation at that moment. It does not show that requirements for release have been met. Keep scheduled, reviewed and published states separate.\n\nLook at actual tasks before choosing training. A web administrator may coordinate changes to the content layer, handle an accessibility report or confirm that a vendor returned an approved item. A security engineer may need to document an expected control, identify the scope that was reviewed and explain what is still outside that assessment. Not every role grants release or risk-acceptance authority. Asking who reviews a first independent deliverable helps distinguish a job grounded in checks from one devoted to entering tickets.\n\nUse two authorized or synthetic paper records for a portfolio sample. On a site release note, list the approved version, request, next handoff and items to verify after publication. On a review note, identify the authority for the review, current coverage, relevant evidence and unresolved approval. In an interview, explain why an account or a software alert cannot substitute for a person’s authorized risk decision. There is no need to probe a live system to show how you would reason from the record.\n\nCheck what an employer means by owning a domain, platform or service. A title may put staff in charge of content changes and vendor handoffs without giving access to infrastructure. A security engineering role can own evidence and recommend controls while acceptance remains with an authorized role. The boundaries affect on-call duties and training. Ask what happens when an exception appears close to a release date, who chooses the new schedule and how staff learn that the outcome met the agreed conditions.\n\nCompare offers by guaranteed pay and actual coverage. A web appointment can require paid maintenance windows, accessibility corrections and recovery review. A security role can require after-hours response, coordination and updates to documented controls. Count travel, training costs and time to obtain sign-off in the relevant employment period. Ask what progression rewards: journaled changes, ownership of a review or authority to coordinate a broader response. A national wage figure needs separate context for any local or contract work.\n\nAn editor may ask the site team to revise a public form and the security team to verify a related change. The site administrator can describe page ownership, the release version, accessibility criteria, the expected maintenance window and how a user will know the update is live. The security engineer can check the specific authorization, reviewer and coverage. If one field lacks sign-off, state which team needs to respond rather than suggesting that a successful display implies complete review.\n\nFind out which scope the employer means before comparing jobs. Website work can cover content management, publishing schedules, service quality or coordination with a managed platform. Security engineering can cover the evidence for a control, risk communication, access governance or review of a release within authority. Certain functions may be kept with an outside provider. Ask which parts the employee can observe and which need separate authorization. This determines whether a role teaches interpretation or mostly routes requests.\n\nAn interview sample can mention release gates, ownership, published version, incident contacts and control status at a paper level. Do not ask for a production credential or confidential vendor record. Instead, identify one imagined release request, the sources that would show its state and how two roles would provide independent handoffs. A good portfolio clarifies what the author is authorized to complete and which decision remains with another owner. It can also show how to handle the tension between a scheduled change and an unresolved review.\n\nCheck real conditions of after-hours support and advancement. A company that expects release coordination might pay for a planned window and call-outs differently from mandatory security response. Compare guaranteed hours, progression based on verified work, any training provision and who supports review during leave. Employee statistics on a broader computer occupation cannot settle the pay path for web administration or security engineering individually. Use the employer’s responsibilities and actual schedule to compare equivalent roles.\n\nKeep editorial acceptance, configured access and the approved release distinct in the work record.\n\nNIST NICE maps defensive work to tasks and skills so you can compare an in-house control role with a client engagement without assuming the title is standard. Website teams responsible for a university portal, a public service site or an online store can ask for different availability and accessibility deliverables. Ask who owns the CMS and who handles infrastructure changes.\n\nSecurity hands over a dated control finding, its owner and its review scope. Web administration hands over a page revision, accessibility notes and any unresolved availability or expiry issue.",
      "roleAColumn": "Security",
      "roleBColumn": "Site ops",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Read the approved policy, asset grouping and change request.",
          "roleB": "Read the authorized deployment plan and approved site changes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Defensive controls and web operations",
          "roleA": "Security engineering works with access-control records, audit-log retention and exception reviews.",
          "roleB": "Web administration uses CMS release history, domain and certificate records, accessibility reports and service health records.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Review within assigned authorization. Risk acceptance and deployment may belong elsewhere.",
          "roleB": "Operate within the employer's permissions. Publication and security acceptance may have different owners.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Leave a control definition, evidence record and open exceptions.",
          "roleB": "Leave a release checklist, sign-offs and known site exceptions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "California privacy regulations and New York financial services cybersecurity rules apply to different organizations. New York DFS Part 500 requires covered entities to designate a CISO and sets oversight duties. Confirm which organization is covered and who owns the review.",
          "roleB": "Publication windows and incidents can require time outside regular hours.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Show how a reviewed control is traceable to the version it covers.",
          "roleB": "Show which routine site checks support a release decision.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask how control owners and service owners coordinate sign-off.",
          "roleB": "Ask how web updates, recovery checks and release schedules fit one job.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The release is ready except for a control record on the wrong version",
      "summary": "A practice release has current page checks, but its access review names an older candidate.",
      "triggerLabel": "Version mismatch: ",
      "triggerBody": "The site checklist names candidate V3. The signed access record names V2.",
      "triggerCaveat": "Read only simulated handoff records. No live system access, configuration or attack exercise is involved.",
      "rows": [
        {
          "stage": "Control review",
          "roleLabel": "Security",
          "tone": "roleA",
          "verifiedFacts": "The older control approval is identifiable.",
          "openGaps": "The current change has no matching review.",
          "actionAndApproval": "Return the gap to the authorized control reviewer."
        },
        {
          "stage": "Website release",
          "roleLabel": "Site ops",
          "tone": "roleB",
          "verifiedFacts": "The tested page record matches the candidate.",
          "openGaps": "Required control coverage for this version is missing.",
          "actionAndApproval": "Keep the release pending and inform the release owner."
        }
      ],
      "recoveryAcceptanceTitle": "Accept distinct evidence",
      "recoveryAcceptanceCriteria": "Link approval records to the same version. Keep protective checks and website readiness distinct.",
      "defenseLayerNote": "A site check proves what was checked. It cannot be used as a substitute for protective control approval."
    },
    "payAndCerts": {
      "title": "U.S. market data and assignment scope",
      "summary": "Both occupations use the same residual category for published national wages.",
      "salaryHeading": "May 2025 benchmark shared by two specialties",
      "salaryBody": "U.S. May 2025 OEWS gives Computer Occupations, All Other (SOC 15-1299) an annual employee median of $116,580. The information security engineering and web administration profiles both use this category as a parent proxy. It gives only one figure, not a difference between two specialties. National annual wages at P10, P25, P50, P75 and P90, in that order. Single computer occupations residual group used for both cross-references: $55,940, $79,370, $116,580, $157,500, $188,470.\n\nCompare a real offer using the same time period. Ask how it values control ownership, site coverage, release support and on-call duties. Neither specialty's self-employed earnings are in this employee series.\n\nCredentials can evidence skills. The employer determines whether a particular job requires one and who may justify a change, accept risk or release a site. BLS measures straight-time wages here and excludes employer-paid benefits. If the role includes overnight or on-call work, check overtime and premiums on the written offer.",
      "certs": [
        {
          "name": "Voluntary professional and technical credentials",
          "officialScope": "CISSP and RHCSA assess different experience or skill areas through their issuers.",
          "workplaceBoundary": "Neither grants production access or permission to accept risk or publish a site.",
          "verificationTips": "Check the relevant certification criteria and the employer's authorization separately.",
          "officialLinks": [
            {
              "label": "ISC2 CISSP",
              "href": "https://www.isc2.org/certifications/cissp",
              "note": "Security professional credential."
            },
            {
              "label": "Red Hat RHCSA",
              "href": "https://www.redhat.com/en/services/certification/rhcsa",
              "note": "Linux administration credential."
            }
          ]
        },
        {
          "name": "W3C accessibility training for web administration",
          "officialScope": "W3C WAI offers a foundations course on accessibility principles, accessible design and checks.",
          "workplaceBoundary": "Course completion documents learning. The site owner still defines the required conformance target, review evidence and release authority.",
          "verificationTips": "Ask who evaluates accessibility findings and who signs off after a content or navigation change.",
          "officialLinks": [
            {
              "label": "W3C WAI Digital Accessibility Foundations",
              "href": "https://www.w3.org/WAI/courses/foundations-course/",
              "note": "Review the course units for content and website teams."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Verify the offered duties",
      "interviewChecklistQuestions": [
        {
          "label": "Security",
          "question": "How does approval or on-call responsibility affect the pay band?"
        },
        {
          "label": "Site ops",
          "question": "Are release windows and content support paid separately?"
        }
      ]
    },
    "checklist": {
      "title": "Select which review you would want to explain",
      "summary": "Try a protective control check and a website readiness note.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Trace the control",
          "summary": "Show how a reviewed control is traceable to the version it covers.",
          "interviewQuestions": [
            "Who accepts a control exception?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read the release",
          "summary": "Show which routine site checks support a release decision.",
          "interviewQuestions": [
            "Which site and content changes can this role approve?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Review scope",
          "summary": "Ask how control owners and service owners coordinate sign-off.",
          "interviewQuestions": [
            "What is the scope of the on-call or incident role?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Check site status",
          "summary": "Ask how web updates, recovery checks and release schedules fit one job.",
          "interviewQuestions": [
            "How many sites and calendars does this role cover?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What happens if only one track is ready?"
      ],
      "crossTrackNote": "A combined role still needs distinct responsibilities for change, controls and sign-off.",
      "offlinePrintHint": "Bring a de-identified approval record rather than production details."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · two approvals for version V3",
      "summary": "Use a simulated change packet and a pre-set written release rule. Match version identifiers only. No hands-on procedure or security testing is needed.",
      "publicLinks": [
        {
          "label": "NIST change-control record and approval stages",
          "href": "https://csrc.nist.gov/glossary/term/configuration_change",
          "note": "The definition separates a documented baseline, configuration changes and approval stages."
        },
        {
          "label": "USWDS maturity assessment worksheet",
          "href": "https://designsystem.digital.gov/files/uswds-maturity-assessment-worksheet_v0.3.pdf",
          "note": "Public worksheet illustrates website evidence for content, usability and delivery."
        }
      ],
      "factSummary": "Practice packet U4. The intended release is V3. The website has three planned accessibility and content observations; two were recorded as checked in the V3 page register and one is missing. The signed access-control review is labeled V2. No record identifies a V3 review.\n\nOnly the control reviewer confirms whether access review covers V3. The web administrator reports the site check count and requests the missing observation. The release owner decides after both V3 records are complete.\n\nThe mock V3 page register lists three checks: page title W1 and link text W2 are recorded; reading order W3 has no observation. A separate access review record is signed for V2 only. Put the target version, the named evidence and the missing item on each desk’s note. A V3 page observation does not extend the V2 control sign-off. The release owner needs both sorts of evidence tied to V3 before deciding. There is no site URL or system operation in this classroom example.\n\nThe mock release checklist must remain pending until the W3 observation and the version-matched access review are both on file. Keep the two reviewer roles separate.",
      "taskA": {
        "title": "Write the access status",
        "instruction": "Compare case version and review version, state exactly what evidence is missing and refer it to the correct owner."
      },
      "taskB": {
        "title": "Write the readiness decision",
        "instruction": "Compute observed completion and state next steps and who can release."
      },
      "rubricTitle": "Security tasks",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: name V3 as the target.",
        "Security: identify why V2 is insufficient.",
        "Site ops: report 2 of 3 website observations.",
        "Site ops: assign the next review and release owner."
      ],
      "sampleAnswerA": "V3 is the target release. Access review covers V2. Request a V3 record from the authorized reviewer. Keep U4 pending for the release owner.",
      "sampleAnswerB": "V3 is the target release. The register records 2 of 3 observations, W1 and W2. W3, the reading-order observation, is missing. Assign W3 to the site-operations owner for review. The release owner can decide after the V3 evidence is complete. Keep the prior access review attached to V2.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore adjacent defensive and website roles",
      "summary": "Start with a review you actually want to own.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find more site and assurance roles",
          "description": "Compare control, release and availability decisions.",
          "purposeHint": "Look at real work responsibilities.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a version-confirmation question",
          "description": "Record who resolves a missing defensive review.",
          "purposeHint": "Ask what the release owner will accept.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore CIR and CIE activities",
          "description": "Compare documenting controls with coordinating a site.",
          "purposeHint": "Use genuine work preferences to interpret your result.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on separate approvals",
          "description": "Think about what you tell stakeholders when only one track is ready.",
          "purposeHint": "Use that to prepare a practical interview question.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Security",
          "href": "/en/career/jobs/information-security-engineers"
        },
        {
          "label": "Site ops",
          "href": "/en/career/jobs/web-administrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What separates a security engineer from a web administrator?",
        "answer": "The engineer designs or reviews protections. The administrator manages website operation and release records. Authority depends on the assignment."
      },
      {
        "id": "question-2",
        "question": "Can a site check stand in for control acceptance?",
        "answer": "No. Each finding covers its own version and evidence. Ask who can accept exceptions and authorize release."
      },
      {
        "id": "question-3",
        "question": "Are national estimates separate for the two specialties?",
        "answer": "The two specialties share a national parent benchmark. Compare guaranteed pay over the same hours, then itemize site coverage, after-hours release support and defensive control ownership to check the employer's level. Put paid on-call, release windows, callouts and training on separate lines. For one role, check whether control reviews and documented access decisions are credited in the written grade. For the other, ask how site changes, release windows and rollback coordination count. If the position amounts to forwarding alerts or entering release tickets without review, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-4",
        "question": "Do certifications grant production authority?",
        "answer": "Certifications evidence specific skills or experience. The organization grants production access, approval and release responsibility."
      },
      {
        "id": "question-5",
        "question": "Can automation approve a release?",
        "answer": "Tools can gather versioned results and flag missing records. The designated people verify controls and authorize publication."
      },
      {
        "id": "ownership-and-scope-1",
        "question": "What is the practical difference between readiness for publication and a control review?",
        "answer": "A web administrator may verify that a specific version shows the intended content, links and reading order and that the expected pages are ready for the release process. An information security engineer may review permissions or other documented controls, checking what evidence is current and which system or version it covers. A completed review record can apply to an earlier release. It cannot establish that a different version has passed. On a job application, look for who owns the site rollout, who verifies the control evidence and which person decides whether to publish. Use the role whose evidence and responsibility you want to understand rather than choosing a title based on which tooling sounds more technical."
      },
      {
        "id": "ownership-and-scope-2",
        "question": "How can a small paper example demonstrate cross-team coordination?",
        "answer": "Choose one mock release with a content checklist, a separate review and two versions. For site work, show what has been verified, what observation is missing and when you would inform the release owner. W3C’s meaningful sequence guidance can help describe what a reading-order observation covers. For control work, check scope, release version and sign-off against the requested change. If the versions differ, keep the review open for the designated reviewer. Show the two checklists to a manager without using live systems, credentials, or real customer records. The question is whether a reviewer can understand both decisions and what remains open."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Defensive work, site administration and wage scope",
        "links": [
          {
            "label": "Information security engineering tasks",
            "href": "https://www.onetonline.org/link/details/15-1299.05",
            "note": "Occupation context; the records are for practice."
          },
          {
            "label": "Website management and release tasks",
            "href": "https://www.onetonline.org/link/details/15-1299.01",
            "note": "See administration and maintenance activities."
          },
          {
            "label": "NIST NICE Workforce Framework",
            "href": "https://csrc.nist.gov/pubs/sp/800/181/r1/final",
            "note": "Security roles and responsibilities."
          },
          {
            "label": "California Privacy Protection Agency regulations",
            "href": "https://www.cppa.ca.gov/regulations/ccpa_updates.html",
            "note": "California jurisdiction example for organization-level privacy obligations."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 benchmark shared by two specialties",
        "links": [
          {
            "label": "Security engineering O*NET wage scope",
            "href": "https://www.onetonline.org/link/localwages/15-1299.05",
            "note": "Uses national parent SOC 15-1299."
          },
          {
            "label": "Web administration national reference",
            "href": "https://www.onetonline.org/link/localwages/15-1299.01?st=NY",
            "note": "National parent proxy. The separate New York row is an example of regional statistics for the same parent occupation."
          }
        ]
      },
      {
        "id": "technical-work-and-rights",
        "title": "Primary work and permissions reference",
        "links": [
          {
            "label": "W3C WCAG meaningful sequence",
            "href": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html",
            "note": "Purpose and applicability of a reading-sequence check."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Single computer occupations residual group used for both cross-references national wage table",
            "href": "https://www.onetonline.org/link/localwages/15-1299.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "security-and-web-work-records",
        "title": "Defensive and website work references",
        "links": [
          {
            "label": "O*NET Information Security Engineers",
            "href": "https://www.onetonline.org/link/details/15-1299.05",
            "note": "Defense, access records and policies in the task profile."
          },
          {
            "label": "O*NET Web Administrators",
            "href": "https://www.onetonline.org/link/details/15-1299.01",
            "note": "Website deployment, maintenance and quality assurance tasks."
          },
          {
            "label": "W3C WCAG 2 standards overview",
            "href": "https://www.w3.org/WAI/standards-guidelines/wcag/",
            "note": "Accessibility standards and their distinct versions."
          },
          {
            "label": "NIST NICE Framework current versions",
            "href": "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/nice-framework-current-versions",
            "note": "Work-role tasks, knowledge and skills, as distinct from job titles."
          }
        ]
      },
      {
        "id": "new-york-financial-services-oversight",
        "title": "New York covered financial services organizations",
        "links": [
          {
            "label": "New York DFS Cybersecurity Regulation 23 NYCRR Part 500",
            "href": "https://www.dfs.ny.gov/industry_guidance/cybersecurity/23_nycrr_part_500",
            "note": "Sections 500.1 and 500.4 define covered entities and CISO governance. The rule applies to organizations within scope; it does not license web administrators."
          }
        ]
      },
      {
        "id": "oews-wage-definition",
        "title": "How the May 2025 wage survey counts pay",
        "links": [
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "See the wage definition and excluded premium pay."
          }
        ]
      }
    ]
  },
  {
    "pairId": "information-security-engineers-vs-web-administrators",
    "locale": "zh-TW",
    "title": "資安工程師 vs 網站維運管理員：面談先問哪一份驗收能簽",
    "description": "資安工程師設計或查核防護控制，網站維運管理員確認站點內容、可用性與上版狀態。兩項驗收同時遇到版本差異時，先分清資安查核、站點準備與上版核定。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "新版網站能打開，上版單的資安覆核卻只涵蓋舊版。資安工程師確認哪些防護證據要重查，網站維運管理員核對現行版本和服務狀態。缺件怎麼處理、上版由誰核可，要看公司分工。",
      "roleA": {
        "badgeTitle": "資安工程師",
        "riasecLabel": "何倫 前三維 CIR",
        "aliases": "控制工程",
        "keywords": "資安防護、資料存取與查核"
      },
      "roleB": {
        "badgeTitle": "網站維運管理員",
        "riasecLabel": "何倫 前三維 CIE",
        "aliases": "網站維運",
        "keywords": "網站內容、更新、可用性"
      },
      "interviewBoundaryTitle": "面談先問哪一份驗收能簽",
      "interviewBoundaryQuestions": [
        "誰能核可未完成的控制例外？",
        "上版與內容更新的權限怎麼分？",
        "有一項待查時誰可以放行？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CIR 與 CIE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "防護控制和網站上版",
      "summary": "控制工程說明核對範圍和需留的依據。",
      "ariaLabel": "控制工程 / 網站維運",
      "leftZoneTitle": "控制工程",
      "leftSteps": [
        {
          "title": "核控制範圍",
          "detail": "讀核定範圍、資產和權限。"
        },
        {
          "title": "核佐證",
          "detail": "設計控制或查核佐證，提出待追問題。"
        },
        {
          "title": "交風險狀態",
          "detail": "交控制文件、核可紀錄及待查項。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "維運交版面狀態",
        "line1": "網站端核可用性、內容與交件。",
        "line2": "把未核事項帶給發布權責人。"
      },
      "lowerBridge": {
        "title": "先交控制需求",
        "line1": "確認要上版的版本是哪一份。",
        "line2": "證據不足時留待查。"
      },
      "rightZoneTitle": "網站維運",
      "rightSteps": [
        {
          "title": "對上版單",
          "detail": "核網站上版計畫與已確認的要求。"
        },
        {
          "title": "核網站狀態",
          "detail": "安排內容及站點更新，留檢查和回復紀錄。"
        },
        {
          "title": "寫交接",
          "detail": "交網站準備、已測及待補的資料。"
        }
      ]
    },
    "matrix": {
      "title": "防護設計與網站運作的交付物",
      "summary": "防護控制和網站上版\n\n網站改版送出後，網站管理端要核是誰交稿、內容與連結是否合適、哪個版次要回查及預定上線時間；資安工程端核相關權限、控制項證據和待覆核事項。頁面看得到不能證明權限或其中一段驗證已完成。兩邊各要一份可由下一位追的紀錄，是否能上線仍依權責決定。\n\n求職前可問網站開張或重新上線時自己會經手哪些頁面。網站職缺有內容管理、外部廠商或無障礙支援，也有只需排版及巡查連結。資安職缺有資料管理、追控制與覆核，也可能先做案件整理。工作真正的深度可從誰讀完整交件、誰指導你送例外及能否回到核可版本判讀。\n\n想展示兩種能力，可用已許可或自製的紙面頁面和核對單。網站紀錄要有目前版本、確認過的改動、回查責任和下一次覆核。資安核對要保留可查的帳務或核可紀錄、已有範圍、未獲同意的事項及誰可批准。有權進站不等於能接受風險，也不用實際測試外部網站表明你會做判斷。\n\n把自己的工作時間放進適用班表。網站端可能跨很多作者、頻道或上架時段；資安端可能要在例外、報告或供應商回覆較晚時多一輪核對。不要從一次過年改版或某家公司值班直接推斷其他職位。問工時、外部窗口、可安排代班者及會不會接觸真正的驗收回件。\n\n要比較薪資，先對齊同縣市同級的保障月數及工時。另看夜間發版、臨時待命、輪班和必須自付的研習費。從工單整理走到負責網站更新或控制覆核，問有無明確職等、交件標準及具名支援。不隨口把處理過的工單當成曾有決策權，實際待遇與進階作用都依書面職務。\n\n可用一項表單或內容改版的紙面例，分清已核准文字、發起人、資料使用及發布安排。網站端負責與內容、供應商及系統人員同步，核版號、原稿及使用者看到的結果。資安端釐清適用權限、查核資料與未通過的要求，再由權責人決定如何生效。兩方都可被要求協調，仍要分得清誰能確認。\n\n職缺有時屬行銷或內容、也可能屬資訊或委外。網站端接多個頻道時，工作會因更新來源、版本和讀者支援而變。資安工程端要釐清是幫忙讀證據、調整控制需求或參與核准異常。這些承辦深度亦影響何時需要有授權的協作者，不能因為有操作帳號或看過伺服器就說能批准。\n\n討論工作樣本用公開或自編資料即可，不需要連到線上服務或找弱點。可選產品頁發佈，寫需同步的版次、誰同意對外及如何回查；另寫資安核對表，留批准資訊、需要覆核的地方、誰處理或何時確認，不把看的到內容等同權限設定通過。遇需要公開交作品，應用合適的來源保留授權範圍。\n\n新人可選是想熟悉上線和使用回應，或研讀安全文件與做風險核對。只在相同頁面套版、處理通報單或貼報表可能有流程基礎，仍要核能否學到版本決策和結果。工作會不會需要跨時區、假日或現場支援，依聘用和班表問。寫一份用得到的工作成果與已做過的練習，不僅列接觸系統或語言。\n\n如果公司要求兼顧網站和資安，先查發版後的責任有無拆分。一個異常突然發生時，誰能回復既有版本、誰處理風險例外、誰通知業主，預先問書面規則。待遇宜分環境、值班、維護和例外或教育訓練，對齊工作期間。不要把一份全數位類組的平均解讀成兩個專業的起薪。\n\n在四張工具或練習想驗證適配，先找兩樣可觀察行為。網站側可看願不願核版本、改完後看使用者及解決留存問題；資安側可看願不願逐項找權限原件並保留未通過。確定這些願意做的事是否已列入該職缺，以免正式進場後只負責預排或文件輸入。\n\n例如對外網站要修正文字，網站端查誰能用新版本發布；資安端確認內容及任何受限欄位適用的權限，不把看得到內容等同已獲核准。\n\n金融機構的內部資安小組和受託技術服務商，可收不同的稽核或控制交件。網站維運也可對應學校網站、機關入口或網路商店。面談時先讓雇主說明交付對象和系統範圍，再確認是維護內容、追廠商排程或長期接手服務狀態。\n\n受納管機關依資安署的職務分工安排策略、管理與技術事項。網站端依實際驗收標準交無障礙結果及待修頁面；資安端交各項控制的覆核狀態。\n\n勞動力發展署將網站管理維護與資安管理分列職能基準。前者便於核網站維護職缺的例行交件，後者便於核資產紀錄、政策與管理責任。把例行網站維護和超出授權的安全事項列成不同的紀錄，面談時分別問交件人、核准人及如何轉介。",
      "roleAColumn": "控制工程",
      "roleBColumn": "網站維運",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "讀核定範圍、資產和權限。",
          "roleB": "核網站上版計畫與已確認的要求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "資安控制與網站維運的工作材料",
          "roleA": "資安工程端核身分與存取紀錄、日誌留存及例外受理",
          "roleB": "網站管理端核 CMS 上架版次、網域與憑證到期、無障礙回饋及服務可用性。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依組織授權，核可例外需具權責。",
          "roleB": "發布按組織權限，資安核可另行分工。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交控制文件、核可紀錄及待查項。",
          "roleB": "交網站準備、已測及待補的資料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "事件急件和定期審查可能占同一段時間。",
          "roleB": "上版時段、故障通知和維運輪值會影響工作。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "說明查核表連到哪個版本。",
          "roleB": "能說明站點及內容哪部分已確認。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "問重大改版的資安核可人。",
          "roleB": "問內容發布與網站運作是否同組負責。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "新版網站等核准，資安紀錄是舊版",
      "summary": "網站檢查屬 V3，存取控制的核可卻留在 V2。",
      "triggerLabel": "版次差異：",
      "triggerBody": "網站檢查登記 V3，存取控制核可為 V2。",
      "triggerCaveat": "只核模擬紀錄，不做真實網站或系統操作。",
      "rows": [
        {
          "stage": "資安查核",
          "roleLabel": "控制工程",
          "tone": "roleA",
          "verifiedFacts": "有舊版控制核准。",
          "openGaps": "V3 沒有對應紀錄。",
          "actionAndApproval": "通知具權責的資安查核人。"
        },
        {
          "stage": "網站驗收",
          "roleLabel": "網站維運",
          "tone": "roleB",
          "verifiedFacts": "V3 頁面有部分證據。",
          "openGaps": "缺一項觀察及同版本控制核可。",
          "actionAndApproval": "保留待查，交發布人知悉。"
        }
      ],
      "recoveryAcceptanceTitle": "發布要有兩種證據",
      "recoveryAcceptanceCriteria": "指出目標版本、缺的佐證與各自的權責人。",
      "defenseLayerNote": "站點已查不能當成資安核可，兩套驗收分別記錄。"
    },
    "payAndCerts": {
      "title": "臺灣受僱職類的薪資背景",
      "summary": "兩種職缺各有較廣職類參照，不能直接把差換成職務差。",
      "salaryHeading": "勞動部表 3、金融保險表 13 與出版影音資通訊表 12",
      "salaryBody": "勞動部表 3，資訊及通訊專業人員工業及服務業 114 年 7 月平均經常性薪資新臺幣 75,442 元、113 年平均全年薪資所得 121.3 萬元。金融及保險業同職類表 13 在同兩期為 70,458 元／月、126.9 萬元／年。\n\n網站維運原檔參照表 3 的資訊管理及維護技術員，47,234 元／月、69.5 萬元／年。表 12 出版影音及資通訊業同一「資訊管理及維護技術員」職類有 17,939 名全時受僱人員，平均經常性月薪 47,648 元、平均全年薪資所得 70.7 萬元。兩邊資料都涵蓋更廣工作，不能相減當兩個職稱的薪資差。 表 12 出版影音及資通訊業的資訊及通訊合併職類，同期為新臺幣 80,088 元及 119.3 萬元，資料涵蓋程式設計、資料庫、網路等人員。即使雇主行業符合，也只能看同一寬職類的工作背景，不能主張資安和網站管理師的職務差。\n\n用聘約分列固定月薪、上版支援、待命及同時維護的網站或系統。",
      "certs": [
        {
          "name": "組織資通安全義務與個人授權",
          "officialScope": "《資通安全管理法》義務依組織身分與法定適用範圍核對。",
          "workplaceBoundary": "控制提案、審查和網站部署權由實際機構授權。經驗或證照不能代替。",
          "verificationTips": "請僱主說明適用規定、權責人與核可流程。",
          "officialLinks": [
            {
              "label": "資通安全管理法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030297",
              "note": "依組織身分及業務確認適用條件。"
            }
          ]
        },
        {
          "name": "網站無障礙標章的申請與檢測",
          "officialScope": "數位發展部無障礙網路空間服務網說明網站標章的人工檢測、改善及複查程序。",
          "workplaceBoundary": "標章的檢測對象是申請網站。網站維運人員可整理測試紀錄及回覆改善，單位仍須指派承辦和上線核可人。",
          "verificationTips": "確認職缺是否包含標章申請，並問哪一版規範適用本次改版、由誰回覆檢測報告。",
          "officialLinks": [
            {
              "label": "數位發展部標章申請說明",
              "href": "https://accessibility.moda.gov.tw/Questions/Detail/4434?Category=18",
              "note": "見人工檢測、修正後再檢視及標章申請。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "核對實際薪資和輪班",
      "interviewChecklistQuestions": [
        {
          "label": "控制工程",
          "question": "是否包含夜間輪值或臨時查核？"
        },
        {
          "label": "網站維運",
          "question": "網站多個時段的更新如何計薪？"
        }
      ]
    },
    "checklist": {
      "title": "選一項想常做的維運審查",
      "summary": "比較控制範圍、網站交接與實際輪班。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核控制範圍",
          "summary": "說明查核表連到哪個版本。",
          "interviewQuestions": [
            "誰能核可未完成的控制例外？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "對上版單",
          "summary": "能說明站點及內容哪部分已確認。",
          "interviewQuestions": [
            "上版與內容更新的權限怎麼分？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核佐證",
          "summary": "問重大改版的資安核可人。",
          "interviewQuestions": [
            "公司如何分配控制評審與事件支援？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核網站狀態",
          "summary": "問內容發布與網站運作是否同組負責。",
          "interviewQuestions": [
            "同時維護幾個站、會不會配合跨區上版？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "有一項待查時誰可以放行？"
      ],
      "crossTrackNote": "同一職位兼做兩邊時，核誰可接受例外和上版。",
      "offlinePrintHint": "面談帶去識別化的簽核或發布紀錄。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 舊版資安紀錄不能移到新版",
      "summary": "使用模擬 V3 及核可名單，只寫交接。",
      "publicLinks": [
        {
          "label": "數位發展部政府網站服務管理規範",
          "href": "https://moda.gov.tw/digital-affairs/digital-service/guide/380",
          "note": "原則四涉及資通安全與無障礙，原則七另列上線計畫。紙上案例可用來分開記錄。"
        }
      ],
      "factSummary": "模擬 U4。要上版 V3。網站 V3 須查三項內容及可近用性觀察，已有兩項。已簽存取控制核可記在 V2，沒看到 V3 的核可。\n\n資安查核人確認 V3 的存取證據。網站維運追缺少的觀察。兩種 V3 紀錄都齊，發布權責人才能決定。\n\n紙面上版台帳寫待發 V3。網站觀察表列三項：W1 頁名已查、W2 連結文案已查、W3 輔助閱讀順序未附。另一張存取控制覆核簽在 V2，只適用上一版，V3 沒有簽頁。網站交件寫已記兩項占三項、缺哪一項及發布人；存取控制件寫證據適用版次、缺的確認書及複核人。兩份狀態互不取代。題面無真實網站地址、登入資料或系統操作。發布權責人須收齊同版的兩份確認，再按權責處理，目前只交比對結果。\n\n紙上的待上版回條分版次、網站觀察和存取審閱。V2 簽頁只能證明已核對 V2，V3 無對應紀錄。請把已核對的頁名、連結文案和未收到的閱讀順序判讀分欄，留給兩位不同覆核人。兩份資料都完成後，再由發布權責人確認。練習不登入任何系統或實際上版。\n\n交件頁另外保留各自的接手人和文件版次，未收到的資料寫待查，不更動版本或核定日期。",
      "taskA": {
        "title": "交控制查核紀錄",
        "instruction": "列目前版次和缺的控制紀錄，寫交哪位權責人。"
      },
      "taskB": {
        "title": "交網站準備狀態",
        "instruction": "算網站紀錄比例，說明要補的資料及誰可以上版。"
      },
      "rubricTitle": "資安職務參考",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：以 V3 為準。",
        "資安：指出舊版核可差異。",
        "網站：按三項計比例。",
        "網站：寫正式發布權責人。"
      ],
      "sampleAnswerA": "目標 V3，V2 核可不涵蓋新版。缺 V3 查核紀錄，交資安查核人，仍待發布。",
      "sampleAnswerB": "V3 查了 2/3，維運端追 W3 輔助閱讀順序觀察，資安也待查。兩邊紀錄齊由發布權責人決定。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "了解資安與網站維運相鄰工作",
      "summary": "以你願意簽的交件來評估職缺。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "比較其他數位維運職務",
          "description": "看工作偏防護控制、網站內容，還是更新協調。",
          "purposeHint": "問清兩種驗收分工。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條上版權責問題",
          "description": "記錄誰能接受控制例外、誰可以發布。",
          "purposeHint": "面談核權限。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "用 CIR 與 CIE 看工作活動",
          "description": "試寫查核記錄或網站準備便箋。",
          "purposeHint": "比較兩種回應。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "探索截點遇缺證時的做法",
          "description": "思考如何寫出哪些項目可查。",
          "purposeHint": "從結果問工作支援。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "控制工程",
          "href": "/zh-TW/career/jobs/information-security-engineers"
        },
        {
          "label": "網站維運",
          "href": "/zh-TW/career/jobs/web-administrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "資安工程和網站維運有什麼差別？",
        "answer": "資安工程關心防護設計和可回查證據。網站維運關心內容、可用性與上版狀態。"
      },
      {
        "id": "question-2",
        "question": "網站正常就能代替資安驗收嗎？",
        "answer": "網站和控制各自查不同條件，需要查同一版本才能確認兩種證據齊備。"
      },
      {
        "id": "question-3",
        "question": "職類薪資可以看成兩職差額嗎？",
        "answer": "兩個職類都是較寬的背景。比較實際聘約應把固定月薪、輪值、待命與管理責任拆開。 把值班、上版加班、事件出勤及訓練分開。依兩個職務實際責任，核對存取控制覆核與證據交件、站點變更、發布窗口及回復協調是否進職等及調薪條件。只轉告警或登記上版而無覆核的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "資安法規是個人的執照嗎？",
        "answer": "資通安全管理法規範適用機關及指定對象的資安管理義務。以關鍵基礎設施提供者為例，須依責任等級配置專職人員並實施安全維護計畫。這項組織義務不等於為所有資安人員設一張個人執照；具體聘用資格或權限另依職務及機構規定核對。"
      },
      {
        "id": "question-5",
        "question": "工具能代替上版決定嗎？",
        "answer": "工具可以收集測試、提示缺件和對版次，核可與發布仍由各自的權責人負責。"
      },
      {
        "id": "ownership-and-scope-1",
        "question": "網站公布與資安覆核為何各有一個版本？",
        "answer": "網站管理人員可核頁面、連結、資訊更新及閱讀順序；資安端核適用系統、存取或其他控制的查核範圍。即使網站文字已經改好，另一張簽頁屬上一版仍不能作現在的證明；亦不能只看某個簽名就決定如何發布。看職缺時，先問新進同仁負責內容管控、維護網站、管排程，還是依組織規範核控制原件。不同交件的先後會影響輪值、現場支援和是否有實際設計或管理責任。"
      },
      {
        "id": "ownership-and-scope-2",
        "question": "作品集可怎麼展示接得住檢核和發布？",
        "answer": "用完全紙上的版本、網站觀察與一份待查的權限覆核做練習，保留誰擁有各自文件的權責。網站端可參考 W3C 關於有意義順序的原文，寫頁面觀察適用範圍。資安端寫覆核需要哪個版本、現有簽認與權限對應到哪個範圍。兩端收齊之後仍要由發布權責人確認。找工作時可用同一例子問真正的新手交件、改版會占哪些時段以及誰能退回。不要拿真實企業資料、帳號或服務紀錄當作品。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣職類薪資及工作任務",
        "links": [
          {
            "label": "資安工程職務活動",
            "href": "https://www.onetonline.org/link/details/15-1299.05",
            "note": "同語舊稿所列美國職務參照；情境為模擬。"
          },
          {
            "label": "網站維運的工作活動",
            "href": "https://www.onetonline.org/link/details/15-1299.01",
            "note": "同語舊稿的美國職業範圍參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "勞動部表 3、金融保險表 13 與出版影音資通訊表 12",
        "links": [
          {
            "label": "勞動部職類別薪資表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "核資訊及通訊專業人員與資訊管理及維護技術員。"
          },
          {
            "label": "金融及保險業表 13",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435013.ods",
            "note": "資訊及通訊專業職類的行業樣本。"
          },
          {
            "label": "出版影音及資通訊業表 12",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "讀網站可能對應的行業範圍。"
          }
        ]
      },
      {
        "id": "technical-work-and-rights",
        "title": "工作及核對範圍原文",
        "links": [
          {
            "label": "W3C｜有意義的閱讀順序",
            "href": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html",
            "note": "用於閱讀順序及頁面呈現，不能代替組織發布審查。"
          }
        ]
      },
      {
        "id": "tw-salary-table-boundary",
        "title": "勞動部職類薪資原表與適用範圍",
        "links": [
          {
            "label": "表 3 工業及服務業職類統計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
          },
          {
            "label": "表 12 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods"
          },
          {
            "label": "資通安全管理法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=A0030297",
            "note": "適用對象及關鍵基礎設施提供者的組織義務。"
          }
        ]
      },
      {
        "id": "security-and-web-work-records",
        "title": "職務分工與網站工作標準",
        "links": [
          {
            "label": "資通安全署｜專職人員的策略、管理與技術分工",
            "href": "https://web.moda.gov.tw/ACS/laws/faq/03/636",
            "note": "第 3.1 題說明納管機關專職人力，不是所有網站管理職缺的證照要求。"
          },
          {
            "label": "W3C｜WCAG 2 無障礙標準與版本",
            "href": "https://www.w3.org/WAI/standards-guidelines/wcag/",
            "note": "查網站內容可及性的標準，不是資安覆核結果。"
          },
          {
            "label": "O*NET Web Administrators｜網站維運任務",
            "href": "https://www.onetonline.org/link/details/15-1299.01",
            "note": "美國職務資料只作網站分工交叉參考。"
          }
        ]
      },
      {
        "id": "tw-site-and-security-role-standards",
        "title": "臺灣網站維護及資安管理參照",
        "links": [
          {
            "label": "勞動力發展署｜網站管理維護人員職能基準",
            "href": "https://icap.wda.gov.tw/ap/resources_datum_list_detail.php?I=IIS3513-001v4",
            "note": "檢視網站維護的職務範圍及交件。"
          },
          {
            "label": "勞動力發展署｜資安管理人員職能基準",
            "href": "https://icap.wda.gov.tw/File/datum/111022001v2.pdf",
            "note": "相鄰的組織資安管理基準，核資產紀錄與管理職責。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "photographers-vs-writers-and-authors",
    "locale": "zh",
    "title": "摄影师 vs 作家与作者：问画面与文字怎么核实",
    "description": "摄影师负责策划拍摄、交可用图像与拍摄记录。作家与作者组织文字并核对叙事中的事实。图像可以支持描述，文字仍须确认拍摄时间、对象、证据充分性及使用许可。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "编辑要把彩排照片放到开幕报道的网页，但照片只获印刷授权。摄影师查照片版本和获准用途，作者核实活动日期及文字主张。新增渠道还要交权利人或获授权人员确认。",
      "roleA": {
        "badgeTitle": "摄影师",
        "riasecLabel": "霍兰德 前三维 RAC · 档案码 RA",
        "aliases": "图像侧",
        "keywords": "拍摄清单、现场、修图交件"
      },
      "roleB": {
        "badgeTitle": "作家与作者",
        "riasecLabel": "霍兰德 前三维 AEC · 档案码 AE",
        "aliases": "撰稿侧",
        "keywords": "采访、叙事、审核与修改"
      },
      "interviewBoundaryTitle": "问画面与文字怎么核实",
      "interviewBoundaryQuestions": [
        "能否把图片从印刷版转到网页？",
        "素材只能支持部分表述时如何留待核？",
        "谁审核题注与使用许可？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RA 与 AE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "照片记录与作品叙事",
      "summary": "摄影侧说明画面实际记录的内容与用途。",
      "ariaLabel": "图像侧 / 撰稿侧",
      "leftZoneTitle": "图像侧",
      "leftSteps": [
        {
          "title": "读拍摄需求",
          "detail": "查看委托、场景和许可。"
        },
        {
          "title": "拍并筛选",
          "detail": "构图、拍摄、筛选并整理可用图像。"
        },
        {
          "title": "交图像记录",
          "detail": "交选片、来源时间和使用范围。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "图像交给撰稿方",
        "line1": "随素材交拍摄条件及授权状态。",
        "line2": "作者核对用图说明与文字。"
      },
      "lowerBridge": {
        "title": "作者送审",
        "line1": "撰稿侧核事实、段落与来源。",
        "line2": "编辑分别核事实与可发布的渠道。"
      },
      "rightZoneTitle": "撰稿侧",
      "rightSteps": [
        {
          "title": "查事实",
          "detail": "读选题、资料和截稿要求。"
        },
        {
          "title": "组织段落",
          "detail": "采访核事实，安排论证和叙事，按反馈修稿。"
        },
        {
          "title": "修到可审核",
          "detail": "交可溯源稿件及保留疑点。"
        }
      ]
    },
    "matrix": {
      "title": "画面素材与文字成果对照",
      "summary": "照片记录与作品叙事\n\n摄影和写作可以一起做故事，但要分别留下取材与核真记录。摄影侧核拍摄计划、授权、提交文件、选片与使用范围；写作侧核访谈、录音同意、引文、写稿与编辑回合。编辑想换一个主题或加一张图时，两边先看现有许可和当时的文字约定，再判断哪些可以从旧版本直接采用、哪些须经新批准。\n\n照片里看起来成立的事不能代替文字证据，一段访谈也不能说明已有可用图像。新手做作品可用自己创作的素材和自拟的任务，分别写什么内容获准用于什么渠道、可以裁切或修改哪些地方、还缺哪条确认。不要把他人照片或采访对象身份拿去公开做展示。如果原合同和出版排期变了，核应调整到哪份工作清单。\n\n求职时可比较拍摄、素材归档、编辑打磨与稿件事实核查各占多少有薪工作。部分岗位重活动记录或图像处理，另一些重采访、资料或文本。问能否从委托指令看到最后验收，还是只接分配的片段。长期想独立承担作品，尤其要核有无机会参与选片、事实复核、授权或排期，何处可以提出而非只能照流程处理。\n\n除了内容生产，还须看交稿受到怎样的约束。摄影件数、取景时间和使用许可再谈；写作看字数、研究投入、采访、修改轮次和适用渠道。估算一样的时段前，区分有承诺的底薪、按交付收取的款、追加场次或改稿及材料成本。用同一份假想项目估出准备到验收的义务，不把档案整理或等待素材的时间自动当成可获支付。\n\n出差或外拍时会遇到场地与对象许可问题，采访时也会遇到同意、引用和身份说明。要查实际地区的规定和权利方约定，不拿面试题中模拟的准许当真许可。作品里会使用的音频、图像和文字可各自写来源、谁保管以及批准状态。读者看过一张前后对照，能分出编辑、摄影、写作各在何处需要再查。\n\n摄影交画面、光线和元数据的取舍，写作交素材与陈述的关系。编辑遇到两件内容不一致时，可以保留现场图片的拍摄时间、图说、处理历史与可用范围，再查文字引用的来源、是否需回访和有无采用限制。有某一个相机元数据不够说明引述成立，拿到同意受访也还要确认照片是否可供另外的渠道用。\n\n读岗位样本时可以按会期、产品拍摄、展会或新闻稿等不同委托选择。商业摄影会核品牌、图像使用与交件格式；纪实或新闻要查机构规则及现场权限。写作岗位也可从品牌任务走到专题、稿件研究或内容改编。两个角色都承担保护原件与明确发布范围的工作，不从一条招聘信息推断整个行业采用哪种费率。\n\n成长路径在交件之后才明显。摄影可从记录、选片和编辑开始，逐步学习拍摄概念、现场协作及交件权利。写作者可从资料与短稿开始，再做事实查证、访谈、选题和长文审阅。尽量找能看到编辑意见和实际刊发内容的岗位。只处理文件格式、负责报价或写固定标签有自己的价值，问未来能不能拿到证据充分的复核任务。\n\n做独立项目需把原素材保管及修改权限写在约定中。遇到出行、等待或对方临时更换话题，摄影师可核场地、人员及现有授权，写作者可核新的采写范围、历史素材和他人引文。按单位合同规定估是否另计，不凭一个屏幕上的报价预测可收。将固定工作、项目金额、所有准备与外出换算同期，另保留到期才可确认的费用。\n\n比较两个职位时可模拟客户想把成果挪到广告、展册或社交平台。摄影需查原文件明确的媒体与使用时点，作家需查署名、稿件改编和已承诺的使用权。两边可以先完成适用的内部工作，转交有权的发布方或权利人确认。展示成果时多写如何知晓哪项须补，避免把权限问题简单归于同一个编辑或软件。\n\n若目标是做专题材料，可问能否与编辑和采访对象核字句及配图。若目标是做图像创作，查看是否有机会拍摄、选择已核可版本和从反馈调整计划。两岗也可能合在一个合同，别在报酬比较里忽略其价值和耗时。不同任务留下可核的文书与授权，是判断真实工作内容的更好起点。\n\n比较版面阶段时，把全尺寸图、交付格式和批注名单与写作的原始消息、引用范围和改稿备注分别交给编辑，使两类记录能被独立校。\n\n中国新闻社公开招录岗位表给了一个同单位例子。摄影部采编做新闻图片的拍摄与编辑，新闻采编岗位的交付可随部门变成专题采写、稿件或多媒体内容。《职业分类大典》也把文字记者和摄影记者分别列项。新闻机构的岗位样本可以让你比较轮班、采访取材和交件；商业摄影报价和自由撰稿合同则需要分别核对使用范围与稿件授权。",
      "roleAColumn": "图像侧",
      "roleBColumn": "撰稿侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "查看委托、场景和许可。",
          "roleB": "读选题、资料和截稿要求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "用拍摄清单、原始文件与选片表交可用素材，记录色彩处理与使用范围。",
          "roleB": "把选题、采访底稿和出处编进事实核对表，保留逐轮修订。稿件可以是专题文字或较长的作品。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "依拍摄许可与发布授权工作。",
          "roleB": "内容审核及素材授权由有权人员确认。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交选片、来源时间和使用范围。",
          "roleB": "交可溯源稿件及保留疑点。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "场地、交通和补拍可能改变时间。",
          "roleB": "重复修改、采访和事实核对都要计时。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能说明一张图如何从需求走到交件。",
          "roleB": "让编辑能从稿件回查具体说法。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "查外拍时间、器材与交片周期。",
          "roleB": "查采访、初稿和修订各阶段如何排期。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "彩排照被当成了开幕现场",
      "summary": "一张彩排照片被文案写成正式开幕。",
      "triggerLabel": "记录冲突：",
      "triggerBody": "图片记录有拍摄日期，但文字首稿写成另一件事。",
      "triggerCaveat": "只读模拟素材与日期。",
      "rows": [
        {
          "stage": "图像核对",
          "roleLabel": "图像侧",
          "tone": "roleA",
          "verifiedFacts": "彩排日期可查。",
          "openGaps": "网页许可还没核。",
          "actionAndApproval": "说明实际照片及授权范围。"
        },
        {
          "stage": "文字核对",
          "roleLabel": "撰稿侧",
          "tone": "roleB",
          "verifiedFacts": "活动开幕时间可查。",
          "openGaps": "图像不能证明正式活动。",
          "actionAndApproval": "改题注并留用途限制。"
        }
      ],
      "recoveryAcceptanceTitle": "可发布的条件",
      "recoveryAcceptanceCriteria": "交图源、事实、公开渠道限制和最后审核人。",
      "defenseLayerNote": "题注准确及素材可用是两件事，都需审核。"
    },
    "payAndCerts": {
      "title": "行业参考与接活账",
      "summary": "受雇单位年平均与接单报价分开。",
      "salaryHeading": "2025 文化、体育和娱乐业年平均工资",
      "salaryBody": "国家统计局中国大陆 2025 年文化、体育和娱乐业年平均工资为城镇非私营单位人民币 129,447 元及城镇私营 64,015 元。两岗共用这个行业范围，未有两个职业的同口径工资差。\n\n按实际任务比较时，摄影报价拆交通、拍摄、修图和使用范围。\n\n写作拆采访、撰稿、修改与交付权利。用相同工时折算，再把报销及授权另列。",
      "certs": [
        {
          "name": "委托及素材使用",
          "officialScope": "以实际合同和《中华人民共和国著作权法》核作品归属及授权。",
          "workplaceBoundary": "摄影、文字及引用材料的权利并不随已交稿自动扩大。",
          "verificationTips": "写清使用渠道、期限、改编及追加用途。",
          "officialLinks": [
            {
              "label": "国家版权局著作权法文本",
              "href": "https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html",
              "note": "核作品权利和许可约定。"
            }
          ]
        },
        {
          "name": "影视项目取景的协调申请",
          "officialScope": "北京市广播电视局公告载明，拟在京取景且需要协调服务的影视摄制单位，可按作品类型提交相应申报表及材料。",
          "workplaceBoundary": "这是当地影视摄制服务的受理渠道。实际拍摄还要分别核场地条件以及照片、文字对外使用的合同约定。",
          "verificationTips": "接到委托先问项目适用哪类协调申请、谁向场地确认，以及哪个主体能扩大素材用途。",
          "officialLinks": [
            {
              "label": "北京市影视摄制服务通知",
              "href": "https://gdj.beijing.gov.cn/zwxx/tzgg2/202404/t20240415_3618836.html",
              "note": "见申报对象、受理及协调服务范围。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "聊交付与使用范围",
      "interviewChecklistQuestions": [
        {
          "label": "图像侧",
          "question": "创作、路费和额外用途如何收费？"
        },
        {
          "label": "撰稿侧",
          "question": "补访与审稿修改计不计工时？"
        }
      ]
    },
    "checklist": {
      "title": "先挑喜欢做的作品形式",
      "summary": "用现场资料与稿件修订来比较工作。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "读拍摄需求",
          "summary": "能说明一张图如何从需求走到交件。",
          "interviewQuestions": [
            "能否把图片从印刷版转到网页？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查事实",
          "summary": "让编辑能从稿件回查具体说法。",
          "interviewQuestions": [
            "素材只能支持部分表述时如何留待核？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "拍并筛选",
          "summary": "查外拍时间、器材与交片周期。",
          "interviewQuestions": [
            "赶场交片是否需要外出？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "组织段落",
          "summary": "查采访、初稿和修订各阶段如何排期。",
          "interviewQuestions": [
            "谁提供采访线索和事实核对支持？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "谁审核题注与使用许可？"
      ],
      "crossTrackNote": "兼任时分开核图像和文字审阅。",
      "offlinePrintHint": "带可公开的作品及出处说明。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 该怎样给一张彩排照写题注",
      "summary": "只用模拟源记录，确认图片来源及可发布渠道。",
      "publicLinks": [
        {
          "label": "摄影职业任务",
          "href": "https://www.onetonline.org/link/summary/27-4021.00#Tasks",
          "note": "同语旧稿收录的美国职业任务。"
        }
      ],
      "factSummary": "模拟专题 F8。P1 照片记录为 6 月 8 日彩排，正式开幕在 6 月 10 日。P1 只有纸版专题授权。编辑也要一张网页图。草稿写 P1 是开幕观众，材料里没有观众证据。\n\n摄影侧核来源和使用范围，撰稿侧按材料写题注。编辑核事实并挑可发布图片，本题没有新增授权。\n\n模拟素材登记表的 P1 备注为排练，另附项目日历列正式开幕日期。授权栏只许用于纸本专题，不含网站；图说栏当前把这件素材误写成开幕当天的观众。采写回单写原图说、可核的新图说和说明依据。摄影回单写文件号、拍摄日期、纸本可用和网站待另取权利；暂无第二张图片，不凭空编一张网站候选。编辑收到两份纸后先核图文是否匹配，再决定印出哪件；缺网络许可不发布到网站。对观众人数或现场反应不要作任何描述。\n\n把图说修订和素材授权分作两个日期栏。纸面交件只能说明 P1 的时间、可核材料及已有使用范围。要在网页公开，即使改对了图说，也要另等获准图片或新增书面授权。",
      "taskA": {
        "title": "写图像使用记录",
        "instruction": "写时间、内容与允许渠道，标网页状态和批准人。"
      },
      "taskB": {
        "title": "写可证题注",
        "instruction": "写题注，不把彩排当成开幕，提示使用范围限制。"
      },
      "rubricTitle": "摄影任务参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：仅纸版。",
        "摄影：找到原记录及日期。",
        "文字：只写有证据的活动。",
        "文字：删去无证观众说法。"
      ],
      "sampleAnswerA": "P1 拍于 6 月 8 日彩排，仅纸版可用。网页待找已获许可的素材，交编辑。",
      "sampleAnswerB": "题注可写 6 月 8 日彩排画面。它不证明出现过开幕观众。只能用于纸版，网页另请编辑核授权。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "用作品和证据选择创意岗位",
      "summary": "先决定更愿意交图还是交稿。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较相邻内容工作",
          "description": "看岗位是否负责拍摄、事实核对或文字编辑。",
          "purposeHint": "用最终作品判断。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "记一个发布范围问题",
          "description": "把素材权限和题注审核分开记。",
          "purposeHint": "用于面谈。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 RA 与 AE 回想真实活动",
          "description": "试做作品选择与证据核对。",
          "purposeHint": "看更愿意继续练哪个。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看看改稿时怎样对齐资料",
          "description": "考虑如何处理来不及核的一项。",
          "purposeHint": "用结果问实际工作支持。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "图像侧",
          "href": "/zh/career/jobs/photographers"
        },
        {
          "label": "撰稿侧",
          "href": "/zh/career/jobs/writers-and-authors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "摄影师和作者一起做专题时分别交什么？",
        "answer": "摄影师交选片和来源信息，作者交可查事实与结构清楚的稿件。图文由相应负责人核用。"
      },
      {
        "id": "question-2",
        "question": "一张照片能证明一场活动发生过吗？",
        "answer": "先查拍摄时间和说明。画面与已知来源支持的范围才可以写入。"
      },
      {
        "id": "question-3",
        "question": "受雇行业工资怎么和稿费比？",
        "answer": "把实际工时放到同一周期，分列交通、采访、修订和额外授权。行业平均不直接变成稿费。 看书面聘书时，把拍摄费、采写稿费、外拍成本、使用授权与改稿分列。可以逐项核查版次完整的照片、图说与授权交接，以及采访原件、事实核对和更正责任是否列入职责、评审和调薪书面条款。只导出素材或录字、未参与交件复核的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。 接案用项目净费除以实际投入时数。先扣自己承担的交通、设备与交件支出，再把前期、外出、修改和沟通时间都计入；追加使用授权另列。"
      },
      {
        "id": "question-4",
        "question": "兼摄影和写作时怎样留作品？",
        "answer": "保留所承担的部分，取得使用允许，能说明证据来源和审核人。"
      },
      {
        "id": "question-5",
        "question": "工具给的图片说明可以直接发布吗？",
        "answer": "工具可整理元数据或建议标题，发布前由人核对事实和使用范围。"
      },
      {
        "id": "ownership-and-scope-1",
        "question": "编辑拿到照片就能把它放到文字上吗？",
        "answer": "摄影交付不只是技术上能打开的图片。还应留原始拍摄时间、地点、文件和允许的用途，编辑才能确认能否配报道。采写者交选题、访问记录与来源核实，让文字或标题符合已知事实。摄影者拍到的是具体瞬间，写作者要防止把排练误写成演出、把代替图说成现场事实。对发布地点、发布时期、版权及肖像问题按资料核，不用收到预览图代表可以再次使用。招聘写摄影和采写都做时，确认哪些内容你可以最终交付、谁承担文字审核和授权批准。"
      },
      {
        "id": "ownership-and-scope-2",
        "question": "按一个单值收费，容易算漏哪段时间？",
        "answer": "摄影要计路程、场地、拍摄及后期、备份和授权，采写有采访邀约、记录整理、事实核对和改稿。确认同一份合同已经包括多少轮修改、哪种媒介和额外使用、取消或延期怎么算。按同地区的全年可保障收入和实际准备、交付时间核，不用某次项目高低去反推国家行业工资。面谈还可问第一份交件是完整素材包、图说，还是上传后对照来源发现错发。打算转岗时，把可复核的交件做成自己的样本，而不只放取景风格或几篇定稿。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "拍摄与撰稿的证据来源",
        "links": [
          {
            "label": "摄影职业任务",
            "href": "https://www.onetonline.org/link/summary/27-4021.00#Tasks",
            "note": "同语旧稿收录的美国职业任务。"
          },
          {
            "label": "写作者工作活动",
            "href": "https://www.onetonline.org/link/summary/27-3043.00#Tasks",
            "note": "同语旧稿的职业任务参照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 文化、体育和娱乐业年平均工资",
        "links": [
          {
            "label": "2025 文化体育娱乐业工资表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "核两种城镇单位统计总体。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆媒体招聘样本",
        "links": [
          {
            "label": "新华社人才招聘",
            "href": "https://www.xinhuanet.com/xhs/hr/index.htm",
            "note": "招聘页的新闻摄影、图片编辑和文字文稿职责可作为机构内部分工样本，不能代表商业拍摄或自由撰稿。"
          }
        ]
      },
      {
        "id": "paired-market-records",
        "title": "本地岗位和交件原件",
        "links": [
          {
            "label": "中国新闻社公开招聘岗位信息表",
            "href": "https://www.mohrss.gov.cn/SYrlzyhshbzb/fwyd/SYkaoshizhaopin/zyhgjjgsydwgkzp/gxbyszpzl/202412/P020241224707289965547.pdf",
            "note": "中国新闻社原附件，在摄影部和采编岗位栏比较交付与条件。"
          },
          {
            "label": "《职业分类大典》文字记者与摄影记者条目",
            "href": "https://www.szns.gov.cn/attachment/1/1509/1509585/11457700.pdf",
            "note": "核第 2-10-01-01 与 2-10-01-02 条目的新闻采写和影像交件。"
          },
          {
            "label": "西南交通大学新闻中心分岗任务",
            "href": "https://civil.swjtu.edu.cn/info/1055/74662.htm",
            "note": "同一校园媒体分别列记者撰稿、摄影提交原件和编辑审核，适用学生岗位。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "photographers-vs-writers-and-authors",
    "locale": "en",
    "title": "Photographers vs. Writers and authors: Who can confirm the frame or the claim?",
    "description": "A photographer plans and delivers usable images, with a record of the capture and permitted uses. A writer develops and checks the story, including the claims an image cannot establish. Ask who verifies captions, editorial text and where each asset may be published.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An editor wants to put a rehearsal photo on the opening-day web story, but the photo was cleared for print. The photographer checks the image and its licensed uses; the writer verifies the event and the claims made about it. Route any proposed new use to the rightsholder or authorized editor.",
      "roleA": {
        "badgeTitle": "Photographers",
        "riasecLabel": "Holland top 3 RAC · profile code RA",
        "aliases": "Image",
        "keywords": "Shot list, capture, image delivery"
      },
      "roleB": {
        "badgeTitle": "Writers and authors",
        "riasecLabel": "Holland top 3 AEC · profile code AE",
        "aliases": "Writing",
        "keywords": "Reporting, narrative, revisions"
      },
      "interviewBoundaryTitle": "Who can confirm the frame or the claim?",
      "interviewBoundaryQuestions": [
        "Who approves image use beyond the original brief?",
        "Who confirms the information behind a new claim?",
        "Who decides when both copy and assets are ready?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RA and AE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Visual evidence and written context",
      "summary": "A frame can support a story when its time, subject and conditions are known.",
      "ariaLabel": "Image / Writing",
      "leftZoneTitle": "Image",
      "leftSteps": [
        {
          "title": "Plan the frame",
          "detail": "Read the visual brief and permission limits."
        },
        {
          "title": "Capture and select",
          "detail": "Plan and capture images, select and edit files, and document approved use."
        },
        {
          "title": "Supply metadata",
          "detail": "Deliver selected images with caption metadata and permissions."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Image to writing",
        "line1": "The photography desk provides a file record and use scope.",
        "line2": "The writer checks that the text only claims what sources support."
      },
      "lowerBridge": {
        "title": "Writing to editor",
        "line1": "The draft links captions and copy to approved evidence.",
        "line2": "The editor confirms the asset and channel can be released."
      },
      "rightZoneTitle": "Writing",
      "rightSteps": [
        {
          "title": "Read the brief",
          "detail": "Read the assignment, facts and source notes."
        },
        {
          "title": "Verify the claims",
          "detail": "Gather evidence, choose the narrative structure and revise verified copy."
        },
        {
          "title": "Revise the draft",
          "detail": "Deliver a fact-checked draft and any unresolved or attributable claims."
        }
      ]
    },
    "matrix": {
      "title": "Image delivery and narrative delivery",
      "summary": "Visual evidence and written context\n\nBoth roles may cover the same event. A photographer documents the approved file version and uses the agreement already covers. A new use goes back to the rightsholder or authorized editor. A writer traces wording and statements to the interview, notes or documents and reports what still needs an editor’s review. A new layout or channel can change the rights question. Keep image releases, source terms, permissions and delivery versions tied to the written assignment rather than assuming one approval covers all media.\n\nBuild a portfolio that follows one real or made-up item through a revision. Show a photo selection, the version approved for a channel and the permission that was checked. For a story, show which claim is supported, what wording changed, which person can verify it and how an editor could reproduce the check. An image may convey atmosphere without proving a written claim. A quotation may support a narrative without granting permission to photograph the speaker. Protect identities as required and publish only permitted work.\n\nAsk how the employer divides preparation and delivery. Is the photography role expected to scout a site, handle editing or manage a photography archive, or is it primarily a shooting assignment? Is the writing role expected to conduct research and interviews, draft in a brand voice or finish at copy approval? A photographer restricted to file handling or a writer restricted to reformatting may get little access to core judgment. Learn who reviews your first work and whether you can see later changes.\n\nUse the same clock for salary and contract comparison. Ask which hours are guaranteed and what happens to shooting, travel, equipment, interviews, revisions, image rights or editorial research. A contract may specify a fixed output, a deadline, the number of revision passes and a license for an identified use. Write additional uses or late changes separately. An employee wage distribution cannot predict take-home income from self-employment or the amount spent to obtain a job, so compare the receipt after costs with time actually committed.\n\nCheck purpose before applying any location or copyright rule. Different public sites and projects can have distinct requirements. An editor deciding that a story is useful does not itself establish that commercial use of an image is permitted, and a permit does not replace an image license in every case. An interview test can ask you to explain where you would verify a particular permission, not to carry out an assignment or publish before approval. Review the named local agency and the intended publication conditions.\n\nCompare the sequence of a commissioned story and a commissioned image. The photography assignment can define the scene, agreed visual direction, output and permissions for use. The writing assignment can define a brief, sources to verify, editorial constraints and the intended delivery format. There may be several versions with different audiences. Check whether a new channel needs separate permission before using the asset. The team carrying out the assignment can keep a clear record without assuming it owns the resulting rights.\n\nAsk to see what happens to an entry-level deliverable after the initial selection. A photographer can learn how an image, caption and use record stay aligned through retouching, export and delivery. A writer can learn why an editor needs a query, document or fact check before accepting a paragraph. Roles focused only on exporting or rephrasing may not provide much opportunity to practice those judgments. Seek authorized materials and feedback rather than putting an unpublished client project in a portfolio.\n\nCompare offers using the actual stages from assignment to use. If a day includes travel, waiting, selection or source review, determine what is paid. A short contract may price delivery separately from another revision, additional formats or continued use. A salaried role can include a larger range of editorial or production tasks. Ask which document shows the terms and who can approve a revised project. That matters if clients frequently request a version that goes beyond the initial brief.\n\nAn image and a written claim should remain traceable independently. When you demonstrate your work, show what changed, which party approved it and what a reader would need to resolve a remaining question. The relevant facts may come from a usage agreement, a model release, an interview source or a current site rule. The records can support a safe decision without implying there is one national permit or credential for every project.",
      "roleAColumn": "Image",
      "roleBColumn": "Writing",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Read the visual brief and permission limits.",
          "roleB": "Read the assignment, facts and source notes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Use a shot list, RAW files, a contact sheet and metadata to choose and hand over images. The format and permitted use decide what to deliver.",
          "roleB": "Use an interview or source log and tracked edits to back a fact-checked draft. A staff article and a book commission have different revision and rights terms.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Follow production permissions. Authorizing new uses may need another owner.",
          "roleB": "Editorial approval and rights review can be separate from writing.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver selected images with caption metadata and permissions.",
          "roleB": "Deliver a fact-checked draft and any unresolved or attributable claims.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Location, gear and reshoots can affect the actual work day.",
          "roleB": "Research, revision and editorial deadlines shape the work week.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Show why specific frames were selected and how their source can be checked.",
          "roleB": "Show how evidence supports what the finished text says.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask what part of the job is capture, post-production and file delivery.",
          "roleB": "Ask how reporting, interviews and revisions are planned.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A rehearsal is mislabeled as the opening",
      "summary": "An image was made at a rehearsal, but a draft caption calls it the public event.",
      "triggerLabel": "Caption mismatch: ",
      "triggerBody": "The file record confirms a rehearsal. The draft labels it an event it did not document.",
      "triggerCaveat": "Review a simulated image register and a source note only.",
      "rows": [
        {
          "stage": "Image desk",
          "roleLabel": "Image",
          "tone": "roleA",
          "verifiedFacts": "The file is a logged rehearsal frame.",
          "openGaps": "Permission for one channel is open.",
          "actionAndApproval": "Correct the description and report where it may be used."
        },
        {
          "stage": "Story desk",
          "roleLabel": "Writing",
          "tone": "roleB",
          "verifiedFacts": "The story has a later opening date.",
          "openGaps": "The photo does not show that public opening.",
          "actionAndApproval": "Revise the caption and remove the unsupported link between image and event."
        }
      ],
      "recoveryAcceptanceTitle": "Accept copy and usage",
      "recoveryAcceptanceCriteria": "Make every factual assertion and permission traceable before the editor decides.",
      "defenseLayerNote": "A frame's permission and the accuracy of its caption require different checks."
    },
    "payAndCerts": {
      "title": "May 2025 U.S. wages and creative contracts",
      "summary": "A salaried occupation estimate gives only part of the picture in creative work.",
      "salaryHeading": "U.S. annual employee medians",
      "salaryBody": "May 2025 OEWS national annual medians are $44,660 for Photographers (27-4021) and $76,910 for Writers and Authors (27-3043). The difference is $32,250 between employee estimates. Self-employed income is outside both figures. National annual wages at P10, P25, P50, P75 and P90, in that order. Photographers: $30,820, $36,050, $44,660, $62,740, $91,810. Writers and authors: $44,310, $58,230, $76,910, $101,950, $139,870.\n\nFor photography, estimate shoot, travel, editing and licensing effort separately. For a writing commission, estimate research, interviews, editorial changes and rights. Divide agreed labor pay by comparable total hours, with expenses and licensing kept visible.\n\nBLS lists different typical entry paths, but portfolio work and employer needs vary by assignment. The May 2025 California annual median for Writers and Authors was $86,480. Use it to compare that occupation’s state and national estimates, with photography kept on its own national row. OEWS excludes overtime premiums, self-employment and employer-paid benefits. Compare freelance edit time and paid staff hours on separate terms.",
      "certs": [
        {
          "name": "Commercial photography at public locations",
          "officialScope": "Under U.S. copyright law, initial ownership generally starts with the author. A work made for hire has a different ownership rule. California State Parks publishes filming and photography permit guidance. The 2026 New York State Parks form applies at listed locations including Gantry Plaza and East River for specified commercial, publicity or educational photography. Confirm approval for the particular site separately from the channel rights grant.",
          "workplaceBoundary": "Site permission, caption accuracy, release clearance and the right to publish are separate project questions.",
          "verificationTips": "Check who controls the location, whose permit covers the assignment, and whether the brief gives the necessary publication permissions.",
          "officialLinks": [
            {
              "label": "U.S. Copyright Office: initial ownership and work made for hire",
              "href": "https://www.copyright.gov/title17/92chap2.html#201",
              "note": "Section 201 addresses initial ownership and ownership of works made for hire. Check the separate permission to use the work."
            },
            {
              "label": "California State Parks commercial photography",
              "href": "https://www.parks.ca.gov/?page_id=30315",
              "note": "Columbia State Historic Park describes its commercial photography approval process. Conditions apply at the named location."
            },
            {
              "label": "New York State Parks photography permit application",
              "href": "https://parks.ny.gov/sites/default/files/2026-03/Photography%20Permit%202026.pdf",
              "note": "Page 1 names covered parks, uses and the site application fields. The form itself does not confer permission."
            }
          ]
        },
        {
          "name": "Copyright ownership and use permission",
          "officialScope": "U.S. copyright generally vests initially in the author. For qualifying works made for hire, the employer or other person for whom the work was prepared is treated as the author unless the parties expressly agree otherwise in a signed writing.",
          "workplaceBoundary": "A photographer or writer can document authorized uses. Refer a proposed additional use to the rightsholder or an authorized editor.",
          "verificationTips": "Ask for the agreement and check how it describes the work, who owns rights and which channels are covered.",
          "officialLinks": [
            {
              "label": "U.S. Copyright Office: 17 U.S.C. §201",
              "href": "https://www.copyright.gov/title17/92chap2.html#201",
              "note": "See initial ownership and works made for hire."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Check the terms of delivery",
      "interviewChecklistQuestions": [
        {
          "label": "Image",
          "question": "Are travel, edits and usage rights priced separately?"
        },
        {
          "label": "Writing",
          "question": "How many revisions are included in the fee?"
        }
      ]
    },
    "checklist": {
      "title": "Compare a portfolio image set with a bylined piece",
      "summary": "Look at which evidence each career asks you to gather repeatedly.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Plan the frame",
          "summary": "Show why specific frames were selected and how their source can be checked.",
          "interviewQuestions": [
            "Who approves image use beyond the original brief?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read the brief",
          "summary": "Show how evidence supports what the finished text says.",
          "interviewQuestions": [
            "Who confirms the information behind a new claim?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Capture and select",
          "summary": "Ask what part of the job is capture, post-production and file delivery.",
          "interviewQuestions": [
            "Is the photographer expected to capture on location regularly?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Verify the claims",
          "summary": "Ask how reporting, interviews and revisions are planned.",
          "interviewQuestions": [
            "Who handles fact checking after a revision?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who decides when both copy and assets are ready?"
      ],
      "crossTrackNote": "Hybrid work should clarify attribution, rights and both review paths.",
      "offlinePrintHint": "Bring a cleared image series or a published sample with its fact-checking method."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · a rehearsal photograph and a public event",
      "summary": "Review a simulated image log. Prepare a versioned file note and a caption. Use only the sheet, and keep an image-use restriction visible even if your new wording is accurate.",
      "publicLinks": [
        {
          "label": "Photography occupation tasks",
          "href": "https://www.onetonline.org/link/summary/27-4021.00#Tasks",
          "note": "See planning, image delivery and editing. The asset log is simulated."
        },
        {
          "label": "New York State Parks location authorization form",
          "href": "https://parks.ny.gov/sites/default/files/2026-03/Photography%20Permit%202026.pdf",
          "note": "The named park form records location, date and proposed use. The simulated print and web rights remain a separate question."
        }
      ],
      "factSummary": "Practice feature F8. Photo P1 is logged as rehearsal on 8 June. The public opening is 10 June per the project calendar. P1 has written clearance for the print feature only. The editor also asks for a web candidate. The draft heading reads 'The audience at the public opening' for P1. No audience evidence is provided.\n\nThe photographer verifies file details and flags use constraints. The writer produces a caption supported by the log. The editor approves final copy and selects assets with appropriate rights; no further rights have been granted.\n\nThe mock asset register has file ID, capture date, event, permitted medium and review status. Put P1 on one line; the register says rehearsal while the project calendar gives the separate opening date. No other photo is supplied for a web option. A writer can draft a corrected line using the rehearsal evidence, with the audience claim removed. A photographer reports print-only permission and leaves web use pending with the editor. This is a caption and rights check, without filming or a real release.",
      "taskA": {
        "title": "Check the image record",
        "instruction": "Check the date, activity and allowed channel. Mark the web status and decision owner."
      },
      "taskB": {
        "title": "Write a supported caption",
        "instruction": "Revise the caption to match the observed activity. Name what cannot be attributed to the frame and explain any use constraint."
      },
      "rubricTitle": "Photo task context",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: retain the print-only limitation.",
        "Image: identify the correct frame and date.",
        "Writer: caption the documented activity.",
        "Writer: remove any unsupported audience claim."
      ],
      "sampleAnswerA": "P1 is a rehearsal image dated 8 June. It is cleared for print only; hold web use. The editor needs a separately cleared candidate for the web feature.",
      "sampleAnswerB": "Caption: Rehearsal, 8 June. It does not depict the 10 June public opening or establish audience presence. Print only; the editor must resolve any web selection separately.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore image and writing assignments",
      "summary": "Use evidence and permissions to compare adjacent creative careers.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related creative comparisons",
          "description": "Look for image production, reporting and editing roles.",
          "purposeHint": "Identify what a finished artifact looks like.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a release-scope question",
          "description": "Track who checks permissions and who writes the caption.",
          "purposeHint": "Bring it to the next interview.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore RA and AE activities",
          "description": "Try describing a frame and checking a story against sources.",
          "purposeHint": "Notice which kinds of work you want to repeat.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on creative revision",
          "description": "Consider how you discuss a last-minute editorial change.",
          "purposeHint": "Use the result to plan a work example.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Image",
          "href": "/en/career/jobs/photographers"
        },
        {
          "label": "Writing",
          "href": "/en/career/jobs/writers-and-authors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How are photographers and writers different on the same story?",
        "answer": "The photographer produces the image and its capture record. The writer develops and verifies the narrative and captions."
      },
      {
        "id": "question-2",
        "question": "Can a photo establish a claim about an event by itself?",
        "answer": "Only if what the image and its metadata show supports the claim. Verify the time, setting and subject separately from the planned story."
      },
      {
        "id": "question-3",
        "question": "Can these salaries predict freelance project rates?",
        "answer": "They describe covered employees. Calculate the actual assignment using expected hours, expenses, revisions and the rights being agreed. Put shoot fees, article fees, travel, usage rights and revision terms on separate lines. For one role, check whether image files, caption verification and permission handoff are credited in the written grade. For the other, ask how source records, fact checks and corrections count. If the position amounts to exporting files or transcribing without review, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately. For a project fee, subtract the expenses you pay and divide by all time spent, including preparation, travel, edits and revisions. Keep rights for additional uses and unguaranteed projects separate."
      },
      {
        "id": "question-4",
        "question": "How should I show collaboration in a portfolio?",
        "answer": "Use cleared work and explain your contribution, source checks and permission limits."
      },
      {
        "id": "question-5",
        "question": "Can an automated caption be approved without review?",
        "answer": "A tool can suggest wording. A person still verifies the image record, the factual claims and permission for the publication channel."
      },
      {
        "id": "ownership-and-scope-1",
        "question": "What do image permission and factual accuracy each require?",
        "answer": "A photographer can supply the selected frame, source date, context and documentation of permitted use. A writer or author may supply records of interviews, facts and the reasoning behind a caption or scene. The editor needs both when the intended publication changes. A correctly dated image is not automatically authorized for online publication. A permission statement does not make an inaccurate caption correct. The U.S. Copyright Office describes original photographs as protectable work and provides guidance for photographers on rights and registration. Site or client permission is an additional question. For a career portfolio, include the photo notes, intended use and one factual revision in a case you can share."
      },
      {
        "id": "ownership-and-scope-2",
        "question": "Compare fee and time before deciding which creative path is cheaper to try",
        "answer": "Make an offer worksheet that keeps photography, writing and permission separate. Photography may require travel, a location window, image selection and editing. Writing may require recording or conducting interviews, source checking and new approval on a substantial rewrite. A fee per image or per word does not show whether preparation, later review or extra rights are included. A buyer might purchase the right to use a work for one purpose without buying unlimited rights. Ask who can correct a caption, how you can document the use of an image, and what assets the organization lets you retain for an approved portfolio. Use written scope and real hours to compare comparable projects."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Occupation work and wage context",
        "links": [
          {
            "label": "Photography occupation tasks",
            "href": "https://www.onetonline.org/link/summary/27-4021.00#Tasks",
            "note": "See visual planning, editing and capture metadata."
          },
          {
            "label": "Writer and author tasks",
            "href": "https://www.onetonline.org/link/summary/27-3043.00#Tasks",
            "note": "Look at written and editorial work."
          },
          {
            "label": "Copyright Office permission guidance",
            "href": "https://www.copyright.gov/circs/circ16a.pdf",
            "note": "Background on obtaining permission. The practice sheet sets its own usage facts."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "U.S. annual employee medians",
        "links": [
          {
            "label": "Photographer national OEWS wages",
            "href": "https://www.onetonline.org/link/localwages/27-4021.00",
            "note": "2025 national employee median."
          },
          {
            "label": "Writer and author wages, national row",
            "href": "https://www.onetonline.org/link/localwages/27-3043.00?st=CA",
            "note": "May 2025 U.S. row; California is a different market."
          }
        ]
      },
      {
        "id": "location-permits",
        "title": "Photography location permits",
        "links": [
          {
            "label": "California State Parks commercial photography",
            "href": "https://www.parks.ca.gov/?page_id=30315",
            "note": "The page identifies permit requirements on State Park property and the case-by-case location process."
          },
          {
            "label": "New York State Parks photography permit application",
            "href": "https://parks.ny.gov/sites/default/files/2026-03/Photography%20Permit%202026.pdf",
            "note": "The form covers specified state parks and purposes, including commercial and publicity photography."
          }
        ]
      },
      {
        "id": "technical-work-and-rights",
        "title": "Primary work and permissions reference",
        "links": [
          {
            "label": "U.S. Copyright Office guidance for photographers",
            "href": "https://www.copyright.gov/engage/photographers/",
            "note": "Copyright issues are separate from caption evidence, location permission and the actual client agreement."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Photographers national wage table",
            "href": "https://www.onetonline.org/link/localwages/27-4021.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Writers and authors national wage table",
            "href": "https://www.onetonline.org/link/localwages/27-3043.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "us-image-assignment-context",
        "title": "U.S. paid photography work and permit examples",
        "links": [
          {
            "label": "BLS occupational profile for photographers",
            "href": "https://www.bls.gov/ooh/Media-and-Communication/Photographers.htm",
            "note": "Distinguishes portrait, commercial and news work. Self-employment and employee survey rates are different measures."
          },
          {
            "label": "California State Parks filming and photography guidance",
            "href": "https://www.parks.ca.gov/?page_id=30315",
            "note": "Columbia State Historic Park describes its commercial photography approval process. Conditions apply at the named location."
          }
        ]
      },
      {
        "id": "oews-wage-definition",
        "title": "How the May 2025 wage survey counts pay",
        "links": [
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "See the wage definition and excluded premium pay."
          }
        ]
      }
    ]
  },
  {
    "pairId": "photographers-vs-writers-and-authors",
    "locale": "zh-TW",
    "title": "攝影師 vs 作家與內容創作者：問照片能證明什麼",
    "description": "攝影師規劃拍攝、選片和交影像資料。作家與內容創作者查資料、寫脈絡並確認文字說法。一起交件時，先核照片拍到的內容與可以使用的媒體，再整理圖說。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "編輯想把彩排照片放進開幕報導的網頁，但照片只取得紙本授權。攝影師核對影像版本及已同意的用途，作者查日期和文稿中的說法。多一個管道，須請權利人或獲授權的編輯確認。",
      "roleA": {
        "badgeTitle": "攝影師",
        "riasecLabel": "何倫 前三維 RAC · 檔案碼 RA",
        "aliases": "影像端",
        "keywords": "現場拍攝、選片、影像交付"
      },
      "roleB": {
        "badgeTitle": "作家與內容創作者",
        "riasecLabel": "何倫 前三維 AEC · 檔案碼 AE",
        "aliases": "文字端",
        "keywords": "採訪、文章、改稿與查證"
      },
      "interviewBoundaryTitle": "問照片能證明什麼",
      "interviewBoundaryQuestions": [
        "影像是否能從紙本改用於網站？",
        "誰確認文字中的推論和引用？",
        "圖說和授權分別由誰核定？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RA 與 AE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "拍攝紀錄與文字敘事",
      "summary": "編採端拿到照片時要知道拍攝時間和使用限制。",
      "ariaLabel": "影像端 / 文字端",
      "leftZoneTitle": "影像端",
      "leftSteps": [
        {
          "title": "查拍攝需求",
          "detail": "讀拍攝需求、場地與使用約定。"
        },
        {
          "title": "整理成果",
          "detail": "勘景、取景、挑片及整理檔案。"
        },
        {
          "title": "交影像記錄",
          "detail": "交影像、出處和可利用範圍。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "影像資料交給編採",
        "line1": "攝影端整理照片與可用管道。",
        "line2": "文字端按證據重寫圖說。"
      },
      "lowerBridge": {
        "title": "文字及圖片送核",
        "line1": "編輯查看敘事、圖說和影像來源。",
        "line2": "有公開用圖需求時另核授權。"
      },
      "rightZoneTitle": "文字端",
      "rightSteps": [
        {
          "title": "找素材",
          "detail": "讀主題及可回查的消息來源。"
        },
        {
          "title": "組織稿件",
          "detail": "訪談、整理文字重點並校對事實。"
        },
        {
          "title": "查證後送件",
          "detail": "交完整文字、可定位來源和需要核實的地方。"
        }
      ]
    },
    "matrix": {
      "title": "影像成果及文字說法的責任",
      "summary": "拍攝紀錄與文字敘事\n\n同一個報導專案可分一份攝影交件與一份稿件。攝影人員看拍攝位置、拍攝同意、照片版本、圖說和允許使用範圍；寫作者看訪問紀錄、原資料、引用引言、稿件版次和編輯審核。收到要換圖或改句的要求，先辨認這次影響到哪份允許使用的素材，並保留原版及誰可核可。\n\n一張好看的照片能記現場，不必然證明報導裡某個數字；一段引文也不等同受訪者同意拍照或允許刊登。要做作品可以用自己可公開的材料，分別說明拍攝目的、使用方和限制、文字是如何回查。修改後與舊版各自留識別，讓審稿者了解哪些部分是你整理、何處由權責人同意。\n\n職缺有時同時需要圖文，可問工時如何切給採訪、拍攝、修圖、整理素材與寫稿、編輯。若工作只依樣板大量轉檔，和能參與取材、核准使用或決定版面，不同能力會被看到。拿一段公開內容問主管從委託、初稿到交件有哪些審查。地點、交通與時段另看實際聘任，不推斷會不會輪班。\n\n談待遇別只看單張或單字價。攝影費除拍攝要納入交通、場勘、剪裁、輸出、重拍和權利範圍；文字另列找資料、邀訪、撰稿、查證與編修。受僱核月薪與有薪時數，接案用書面可收的金額扣必要成本再除全部投入時數。若臨時換管道、超次修改或延期，確認計價是由委託人核決還是原本已含。\n\n地點不同也影響工作會卡在哪裡。戶外場地有自己的主管單位及許可範圍，採訪需要同意與引用約定，兩種依據不能混成一次口頭通知。作品集可把授權、目前版次、額外用途及署名放在同一頁，另寫不能對外的東西。面試時可說一處你遇過的資料缺口怎樣追，不把曾拍過或曾採訪寫成可以任意公開。\n\n實際圖文案可有拍攝、編輯與授權三道。攝影可先拿需要的畫面、拍攝同意與跑場資料，做一份有日期和版次的選片清單。文字側先核主張、就事實的引述、消息來源和改稿需要的查證。編輯想換版要分這次換的是畫面、使用範圍或論述，找適合的人同意。\n\n遇到拍攝現場的額外需求，先看使用條款及工作範圍，不要因為裝備到了就把所有畫面算進承諾。受訪者接受採訪也不代表同意公開其影像；照片上的內容不能自動證明文章所有陳述。面談作品可分使用同意、來源查核與已定稿，一個清楚版號比多展示一張尚未有權發佈的照片好。\n\n評估這種職缺，按不同活動查「工作實際用到的技能」。產品攝影可能要和設計、通路或廠商對齊授權和版次，人物紀錄可能要查採用同意、準備與引述。寫作還要問內容是資訊說明、編輯研究、專業企畫或轉述，何者須回到原來源。拍編或圖文合約可各項分開，才知下一組要給多少時間。\n\n不要將單一案子的數字當職務差。個案有通勤、設備、取材、交付及改稿，員工另有有薪時數及固定工作。問最後如何核可成品、買的是一次交件、期限內使用，還是其他目的。如果要追加場合或延長使用，先看書面計價而不要假設已含，核付款最低保障、可否報支和再作開支。\n\n兩方向要累積責任會有不同作品。攝影可保留拍攝計畫、照片版次、圖說與權利條件，也可問主責能否見到輸出被製作方採用。寫作可保留訪談來源摘要、改稿依據和編輯覆核，作品中留哪些尚在核實。有些職缺只有器材管理或每週更新固定頁，不宜以標示的職稱推知有決定內容的機會。\n\n若未來想接更多跨場域案，請向雇主查地點是否有自己的主管或入場規範。園區、室內場地及不同發布媒體可有不同要求，臨時借場不能替代長期使用。用作品說明哪份批准是針對場地，哪份是肖像或文本權利，哪次修改要重新請示。檢查來源、備註與實際使用有無同時更新，可看你比較偏好影像或文字的回合。\n\n可分兩次交件時點比較：初稿以敘事和紀錄供審，刊印前確認圖檔尺寸、可用通路、文字依據和負責覆核。若缺收件規格或採用許可，先給主辦方留下待查欄，不能用預設的匯出選項或資料夾名稱推定可印。面談問哪個人跟最後的校正。",
      "roleAColumn": "影像端",
      "roleBColumn": "文字端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "讀拍攝需求、場地與使用約定。",
          "roleB": "讀主題及可回查的消息來源。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "拍攝前用拍攝清單，拍後交原始檔、選片、時間和可利用範圍。",
          "roleB": "採訪稿可用訪談紀錄、來源表及修訂紀錄維持查證，個人接案與編採部門的權責不同。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依委託與取得的授權工作。",
          "roleB": "素材及文字由相應的權責人確認可用。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交影像、出處和可利用範圍。",
          "roleB": "交完整文字、可定位來源和需要核實的地方。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "外拍、候場和重拍影響排程。 中央社一次徵才的攝影職務要求現場送回照片及完整圖說。這是新聞攝影樣本，商業攝影另看委託及交件清單。",
          "roleB": "截稿、窗口回覆及修訂會影響工時。 同一批招考的英文採訪職務負責蒐集、查核和寫稿，也可能要拍攝。臺北空間影像團隊的編輯職缺同樣要跟攝影師勘景與採訪。作品集最好標出哪個段落、採訪和確認由自己負責。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "說明一組影像如何支持專題。",
          "roleB": "讓讀者能分清楚確定事實與描述。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "詢問外拍、後製和使用期限。",
          "roleB": "確認採訪、查證及修訂須留多少時間。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一張彩排照被寫成開幕觀眾",
      "summary": "影像是彩排，草稿卻寫成正式開幕。",
      "triggerLabel": "圖說差異：",
      "triggerBody": "影像資料把照片列為彩排，文稿用了正式活動的日期。",
      "triggerCaveat": "只讀模擬素材紀錄和使用約定。",
      "rows": [
        {
          "stage": "影像交件",
          "roleLabel": "影像端",
          "tone": "roleA",
          "verifiedFacts": "拍攝的事件時間可查。",
          "openGaps": "網站使用未有同意。",
          "actionAndApproval": "列出照片內容與授權範圍。"
        },
        {
          "stage": "文稿交件",
          "roleLabel": "文字端",
          "tone": "roleB",
          "verifiedFacts": "正式開幕日期可查。",
          "openGaps": "照片無法支持觀眾的說法。",
          "actionAndApproval": "改圖說並保留紙本限制。"
        }
      ],
      "recoveryAcceptanceTitle": "核可對外刊出",
      "recoveryAcceptanceCriteria": "交日期、活動、用途及有權核稿的人。",
      "defenseLayerNote": "資料可供查證並不等同影像可用在另一媒體。"
    },
    "payAndCerts": {
      "title": "臺灣攝影、撰稿合併職類背景",
      "summary": "固定薪資與承攬費用需要使用不同資料。",
      "salaryHeading": "表 3 與出版影音及資通訊業表 12",
      "salaryBody": "勞動部表 3 114 年 7 月平均經常性薪資，攝影師、攝影記者為新臺幣 40,883 元；編輯、作家及有關撰稿人員為 44,430 元。113 年平均全年薪資所得分別為 55.9 萬與 58.2 萬。都是較寬的受僱職類。\n\n表 12 的出版影音及資通訊業欄，同期攝影師、攝影記者的平均經常性月薪為新臺幣 45,593 元、平均全年薪資所得 62.1 萬元。編輯、作家及有關撰稿人員的行業值為 44,307 元及 58.0 萬元。限同一行業的合併職類，不代表兩個職務的接案收入。\n\n與委託方核實時，把採訪、外拍、後製修訂與追加使用權分開列，再以同一工時基準比較。",
      "certs": [
        {
          "name": "影像與文字的著作權",
          "officialScope": "引用及使用作品的權利依著作權法及實際契約判斷。",
          "workplaceBoundary": "工作成果的交件與能在哪個媒體使用，應分開確認。",
          "verificationTips": "請委託方列出管道、期間及改作條件。",
          "officialLinks": [
            {
              "label": "全國法規資料庫著作權法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0070017",
              "note": "核著作權歸屬、授權及利用規範。"
            }
          ]
        },
        {
          "name": "影視取景協拍和場地同意",
          "officialScope": "臺北市文化局的影視拍攝協助要點列出適用製作單位和企劃審查條件。",
          "workplaceBoundary": "協拍受理有特定對象。使用個別場地仍須遵循場館規定，已取得場地同意後仍要按委託契約核對素材用途。",
          "verificationTips": "確認拍攝是劇組協拍還是個別場地申請，再查對場地窗口及委託授權。",
          "officialLinks": [
            {
              "label": "臺北市影視拍攝協助申請及審查作業要點",
              "href": "https://www.filmcommission.taipei/retrieve/20230504135420.pdf",
              "note": "見適用對象、審查和場館規定。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "核計價與使用範圍",
      "interviewChecklistQuestions": [
        {
          "label": "影像端",
          "question": "外拍、修圖及額外用途如何計薪？"
        },
        {
          "label": "文字端",
          "question": "備訪、調整段落及修稿是如何計費？"
        }
      ]
    },
    "checklist": {
      "title": "選一種想長期整理的作品",
      "summary": "依工作成果及修改時間了解差異。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查拍攝需求",
          "summary": "說明一組影像如何支持專題。",
          "interviewQuestions": [
            "影像是否能從紙本改用於網站？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "找素材",
          "summary": "讓讀者能分清楚確定事實與描述。",
          "interviewQuestions": [
            "誰確認文字中的推論和引用？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "整理成果",
          "summary": "詢問外拍、後製和使用期限。",
          "interviewQuestions": [
            "會不會有跨縣市外拍？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "組織稿件",
          "summary": "確認採訪、查證及修訂須留多少時間。",
          "interviewQuestions": [
            "是否有人分擔查證和編輯？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "圖說和授權分別由誰核定？"
      ],
      "crossTrackNote": "同一案兼圖文時，先寫權利、署名及交件。",
      "offlinePrintHint": "帶可公開的作品，交代原始資料。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 幫一張彩排照改圖說",
      "summary": "讀模擬紀錄，別把稿中的說法當成來源。",
      "publicLinks": [
        {
          "label": "中央社影像空間｜新聞照片授權",
          "href": "https://www.phototaiwan.com/authorization",
          "note": "中央社條款區分網路刊登等使用範圍，並要求圖說不得誤導。題內授權是模擬。"
        }
      ],
      "factSummary": "模擬專題 F8，照片 P1 拍於 6 月 8 日彩排，正式開幕 6 月 10 日。P1 只取得紙本使用許可，編輯也需網站圖片。舊圖說寫是開幕觀眾；題面無觀眾證據。\n\n攝影負責核出處和用途，撰稿依紀錄改圖說。編輯選可用素材及核稿，無額外許可。\n\n模擬素材簿的 P1 記為彩排，企畫日曆另列正式開幕日期。授權欄只有紙本專題，網站未准；舊圖說卻把 P1 寫成開幕觀眾。撰稿填圖說回單，列原句、依據及可核的新句。攝影填檔號、拍攝日、紙本可用及網站待查。題面沒有第二張照片，不能自補網站候選。編輯收到兩份後確認素材和文字是否相符，有權決定紙本採用。不要將無法查實的人數、身份或反應加入句子。\n\n採寫回條只修正能查到的圖說，不決定另一種用途。攝影端另列素材日期、已同意用在紙本和網頁仍需補件。若收到其他來源的照片，也要保留原圖編號、日期和用途許可；本題沒有替代圖。兩份交件送編輯覆核，未核准所需媒體之前不勾正式發布。\n\n相片與圖說分開留備查，另記目前可用的媒體及網路授權未收到。",
      "taskA": {
        "title": "寫影像使用條件",
        "instruction": "列日期、拍攝內容、可用媒體、網站待辦及接手人。"
      },
      "taskB": {
        "title": "寫可核實的圖說",
        "instruction": "改圖說，寫清它不能支持的句子及使用限制。"
      },
      "rubricTitle": "攝影職務參照",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：保留紙本用途。",
        "影像：寫正確日期和素材。",
        "文字：改成可查證的圖說。",
        "文字：不加入觀眾說法。"
      ],
      "sampleAnswerA": "P1 是 6 月 8 日彩排，僅紙本可用。網站請編輯另找許可已確認的圖片。",
      "sampleAnswerB": "寫為 6 月 8 日彩排畫面。不能說拍到正式開幕或觀眾。僅可用於紙本，網站需另核。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "接著查想做影像還是文字",
      "summary": "用一件具體作品找到相鄰職務。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "比較其他內容工作",
          "description": "看看有無外拍、研究、查證或改稿。",
          "purposeHint": "用最終交件比。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條圖文授權問題",
          "description": "把影像用途與圖說審核分別列出。",
          "purposeHint": "面談時核對。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "探索 RA、AE 的工作活動",
          "description": "試想像選片、採訪與查證。",
          "purposeHint": "選一項願意再做的工作。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "看截稿遇到新資料時",
          "description": "思考如何向編輯說明影響。",
          "purposeHint": "核對工作流程。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "影像端",
          "href": "/zh-TW/career/jobs/photographers"
        },
        {
          "label": "文字端",
          "href": "/zh-TW/career/jobs/writers-and-authors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "攝影與撰稿各自主要負責什麼？",
        "answer": "攝影交影像和來源資料。撰稿整理敘事並對照事實、引用與圖說。"
      },
      {
        "id": "question-2",
        "question": "一張照片可用於所有媒體嗎？",
        "answer": "要回查授權或契約的利用範圍。改成網頁、社群或其他用途時，確認是否有許可。"
      },
      {
        "id": "question-3",
        "question": "職類數字可直接當接案費嗎？",
        "answer": "受僱職類統計可作背景。接案須自行核工時、交通、材料、修訂和使用權。 把拍攝、採寫、交通、使用授權及改稿費分開。依兩個職務實際責任，核對影像版次、圖說及授權交件、採訪原件、事實查核及更正是否進職等及調薪條件。只轉出素材或聽打、沒有複核機會的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。 接案先扣交通、器材、助理或其他自付費用，再用淨額除以備拍、訪談、交通、編修及往返確認的實際時數。擴大授權另列。"
      },
      {
        "id": "question-4",
        "question": "同一人做圖文如何保存作品？",
        "answer": "標明自己負責的部分，保留照片來源、文字查核和公開許可。"
      },
      {
        "id": "question-5",
        "question": "可讓工具自動寫圖說並刊出嗎？",
        "answer": "工具能整理影像資訊或建議文案；發布前仍須核拍攝條件、字句與授權。"
      },
      {
        "id": "ownership-and-scope-1",
        "question": "一張照片已交稿，採寫與編輯還要確認什麼？",
        "answer": "攝影要說清拍攝時間、地點、背景、是哪個檔案，以及現有同意媒體及用途。採寫應核事件是否發生在照片所示時點、記錄可支持的敘事、圖說和精確語氣。權限人則要決定是否准許此用途。活動拍攝、採訪或書稿都可能與發行版本一起改，不能拿相同素材歷次出現當成已允許刊登。看職缺先問是要交原始影像和圖說、寫完整報導，還是負責稿件改動及對照素材授權，哪一件會由你主責。"
      },
      {
        "id": "ownership-and-scope-2",
        "question": "自由接案和受僱怎樣用工時、媒體與改稿比？",
        "answer": "把場勘、採訪、拍攝、影像處理、事實覆核與來回修改各估時間。攝影若涵蓋素材增加、社群或另一期網站，先核授權媒體與期間，避免把加用素材算在全職固定收入。採寫確認會議、逐字或研究工時，以及作品可以公開展示的範圍。聘用或委託文件要列保證給付與追加條件，以同地區、相近責任和同樣的實際工時比較。想從拍照轉寫作，就多附可靠圖說及來源；想轉入影像，則補成品如何挑、標時間及留有可查的同意。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣拍攝與寫作的資料",
        "links": [
          {
            "label": "攝影工作活動",
            "href": "https://www.onetonline.org/link/summary/27-4021.00#Tasks",
            "note": "同語舊稿收錄的美國工作參照，題面是模擬。"
          },
          {
            "label": "撰稿人員的工作參照",
            "href": "https://www.onetonline.org/link/summary/27-3043.00#Tasks",
            "note": "同語舊稿所列美國職務條目。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "表 3 與出版影音及資通訊業表 12",
        "links": [
          {
            "label": "勞動部工業及服務業表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "分辨兩個較廣職類的期別及統計量。"
          },
          {
            "label": "出版影音及資通訊業表 12",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "依行業查同職類，不和不同總體相減。"
          }
        ]
      },
      {
        "id": "tw-salary-table-boundary",
        "title": "勞動部職類薪資原表與適用範圍",
        "links": [
          {
            "label": "表 3 工業及服務業職類統計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
          },
          {
            "label": "表 12 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods"
          }
        ]
      },
      {
        "id": "taiwan-photo-writing-employer",
        "title": "同市場的採訪、照片與稿件原件",
        "links": [
          {
            "label": "中央通訊社｜攝影、採訪與寫作徵才條件",
            "href": "https://www.cna.com.tw/project/2023recruit/download/%E4%B8%AD%E5%A4%AE%E7%A4%BE2023%E5%BE%B5%E6%89%8D%E6%8B%9B%E8%80%83%E9%A1%9E%E5%88%A5.pdf",
            "note": "2023 年雇主樣本，查第 2 頁 D／E 職務。同一機構的不同交件，限新聞用途。"
          },
          {
            "label": "Hey!Cheese｜臺北空間影像團隊徵才",
            "href": "https://www.heybigcheese.com/hiring",
            "note": "看跟拍、採訪、撰稿、現場與補休；公開月薪屬該編輯職缺。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "microsystems-engineers-vs-semiconductor-processing-technicians",
    "locale": "zh",
    "title": "微系统工程师 vs 半导体加工技术员：问器件验证与批次放行分别谁管",
    "description": "微系统工程师负责器件设计、建模和性能验证。半导体加工技术员按有效工艺文件作业并记录批次、设备或检验状态。两岗共用质量数据，但设计确认与变更放行要分开追问。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "测试表多了一条新记录，生产班次却还没收到工程变更通知。微系统工程师核候选设计及验证，半导体加工技术员记录当前批准版和待核项。谁能批准改路线，按厂内授权查。",
      "roleA": {
        "badgeTitle": "微系统工程师",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "器件侧",
        "keywords": "微系统、传感器、设计验证"
      },
      "roleB": {
        "badgeTitle": "半导体加工技术员",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "工序侧",
        "keywords": "批次、设备状态、检验"
      },
      "interviewBoundaryTitle": "问器件验证与批次放行分别谁管",
      "interviewBoundaryQuestions": [
        "哪类工作要做样件实测？",
        "谁确认工序有变更或批次暂留？",
        "放行需要几种授权记录？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IRC 与 RC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "设计证据与加工记录",
      "summary": "用确认过的设计条件交到制造。",
      "ariaLabel": "器件侧 / 工序侧",
      "leftZoneTitle": "器件侧",
      "leftSteps": [
        {
          "title": "读器件需求",
          "detail": "读器件指标与仿真假设。"
        },
        {
          "title": "核验证证据",
          "detail": "把设计用途与模拟、样件或试验记录对照。"
        },
        {
          "title": "交设计状态",
          "detail": "交需求、设计改版和验证报告。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "批次数据返回",
        "line1": "加工侧交批次经过和异常。",
        "line2": "设计结论及工序放行各按授权。"
      },
      "lowerBridge": {
        "title": "从设计给工序",
        "line1": "写明待验证要求和已适用版本。",
        "line2": "工序人员按已放行范围记录。"
      },
      "rightZoneTitle": "工序侧",
      "rightSteps": [
        {
          "title": "查工序计划",
          "detail": "查出工序计划和批次编号。"
        },
        {
          "title": "核批次记录",
          "detail": "完成授权范围内的加工记录与状态确认。"
        },
        {
          "title": "交检验异常",
          "detail": "交批次记录、检验及异常交接。"
        }
      ]
    },
    "matrix": {
      "title": "能确认器件性能或确认批次状态",
      "summary": "中国科学院微电子所 MEMS 平台把设计和结构验证、代工、封装测试分列。中芯国际上海临港的工艺工程师公告则把在线工艺优化、新产品验证和良率列为交件。同在上海，尼西半导体的工艺技术员公告列当班异常处理，超出当班处理范围则通知设备工程师。苏州纳米所的加工平台质量岗位另列异常跟踪与整改验证。研发、量产工程和一线任务可据这些样本分开。看具体招聘时，要分别问谁确认设计版本、谁记录批次状态，以及谁有权处置偏差。\n\n设计证据与加工记录\n\n感测器或微结构测试出现差异时，设计人员可把装置版本、封装、试验条件与指标规格放在一套解释中；制程技术员要核当批识别、既有作业记录、使用的环境与传递状态。研发看怎样解释现象、还需复验什么，产线看能不能依授权进入下一步。独立签发规格、解开批次限制或更改作业条件属于实际指派角色。\n\n一张纸面的批次手续可说明职责边界。工程方向用记录解释同一设计在两种已知条件下为何不能直接比较，给出能区分可能原因的复核项。工序方向记录哪条证据缺、是谁发出当前要求、须向谁拿下一版。题面没有的测量、权限或合格判据一律待核，不凭研究结果替代已授权的批次判断。\n\n想选行业时，可以问团队处在哪一段：概念设计、封装、测量验证、移交生产或现场工序。微系统工程岗可能接手性能和工艺兼容性材料，制程岗更需要保持作业与批次记录可再查。技能从识别型号到参与更改决定会差很多。看哪张书面文件要求哪个人复核，初级岗位只按指示搬运材料或抄数时，能积累的专业经验需另核。\n\n如果面谈要你讲研发和生产怎样一起工作，可用模拟案例说明一件事。设计端查试验项有没有和批准的规格同期，生产端查批次能否按已批准工序流转。出现同编号不同版本，要保留原记录，并报告到底是工程验证材料未齐全还是工单仍未批准。用书面状态拆开问题，无需实际操作设备或访问厂内系统。\n\n工资不只比设计级别与技术工序底薪。应核同期间的出勤、夜班、洁净室或驻点条件、训练、轮班、应急及交接的工时。问加薪看的是可承担哪类验证、可记录哪类异常及被授权签认的范围。由于微系统的统计可能落入父类，两个数字不是任一家工厂实际支付给新员工的工资。对同城同级聘书核保证收入和支出。\n\n微系统相关的职缺会涉及研发、制程、封装或测试，具体差别可由三份源材料核。工程侧先查器件版本、封装选择及量测记录；生产侧先查作业指令、批次单据和签收。研发样品和生产批次上的相同名称未必意味同一条件。拿同一记录比较时先对准适用版次和时间，再讨论是哪一项要补实验资料或哪一步要停在待核。\n\n承接工程验证，最有价值的工作样本之一是能解释为什么两个测值不可互换。记录可分别对应元件、设计改动、封装阶段、测试环境和审阅者。若一项材料是工程假设而没有检查，同队仍需标清什么时候有适用证据。半导体制程岗位则考虑这批记录是否可按现行规程推进，工艺变更必须逐项查其审批。两类作品均可使用纸面设计。\n\n比岗位分工还能区分异常治理。研发发现测试随装配发生变化，只能说明需要确认可比性与相关变量。生产发现工艺通知或签核缺失，应保留原记录、向授权人员补材料。两个岗位都用准确细致的能力，却因所读资料和受理人不同有不同工作节拍。问异常会不会影响另一批次与下一班，要看实际制度，不能用一段摘要作正式批准。\n\n准备转职可列材料相关技能、仪器读法以及纪录或培训分别在哪个岗位被用。设计方向要能接触机械和电路接口、理解封装或复核测试；生产方向要能核验批号、授权操作和异常交接。技能水平可以学习，职责授权由主管、用人单位和适用规则决定。用面试可见的交件对比两个职位，别自认拿一张牌照就能承担所有现场责任。\n\n若单位有洁净室、试制台或轮班，先问实际安排、时段、健康安全和培训，明确候选要负责什么。纸面练习可示范对工作许可的读法，无需在厂内操作。职级与待遇是否关联能到哪种仪器、何时可在监督下解读结果、有没有夜间和跨班支援，应和成本及保障月数放在一张表里。\n\n如果职位只写“负责良率”，提问它以哪份批次记录、异常解释或评审意见判定工作。较有价值的工程岗位会能进入规格、验证、封装说明或技术交接的某一项，工序岗位也可能有机会学习过程质量、作业更新及向下一站解释。若主要职责是搬送及录入，工作量与技能训练的机会要分开评估。\n\n对工程岗位可另查团队怎样定义一个可复现的测试状态。比对设计变动后的原读数、加工批次、封装与环境，注明哪个结论尚需签认；产线端留已授权作业条件、现有批次及哪项未满足。下一位读清各自的时间与范围，才能知道该补检测材料或等待工序批准。\n\n集成电路工程技术人员的国家职业技能标准列出技术文件、工艺设备和数据分析等能力，可用来理解工程职责。微系统研发还有器件设计和验证问题。上海微系统所公开的培养方向把惯性或声学传感器设计制造、微纳芯片研究写作不同方向。制造线上的产品记录、培训和异常交接须按岗位授权，不能因会读工程标准就代替工程签审。",
      "roleAColumn": "器件侧",
      "roleBColumn": "工序侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "读器件指标与仿真假设。",
          "roleB": "查出工序计划和批次编号。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "把微型传感器的仿真假设、封装约束和性能测试写成设计验证报告。",
          "roleB": "在制造现场按受控工单记录批号、设备和检验状态，异常交接要能回查。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "未有实物验证时，限制结论只谈模型。",
          "roleB": "遇异常按授权暂留和上报。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交需求、设计改版和验证报告。",
          "roleB": "交批次记录、检验及异常交接。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "模型、样件周转与测试时间要协调。",
          "roleB": "排班、洁净场所和培训时间影响到岗条件。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "解释某个器件结论靠哪份记录。",
          "roleB": "能查出每项记录对应哪个工艺版本。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "问模型到样件需多久，谁审数据。",
          "roleB": "问培训、班次和批次异常谁接。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "设计要改版，验收记录仍缺一项",
      "summary": "旧版本有齐全的检查，新版本少一项。",
      "triggerLabel": "版本待查：",
      "triggerBody": "旧版检查完整，当前候选没有获批。",
      "triggerCaveat": "用虚拟版本和检查台账，禁止设备操作。",
      "rows": [
        {
          "stage": "器件验证",
          "roleLabel": "器件侧",
          "tone": "roleA",
          "verifiedFacts": "A 版有齐全验证。",
          "openGaps": "B 版少一项。",
          "actionAndApproval": "交验证负责人。"
        },
        {
          "stage": "批次检查",
          "roleLabel": "工序侧",
          "tone": "roleB",
          "verifiedFacts": "现批次按 A 版。",
          "openGaps": "无改用 B 版的授权。",
          "actionAndApproval": "保留原状态并上报。"
        }
      ],
      "recoveryAcceptanceTitle": "可追查的交付条件",
      "recoveryAcceptanceCriteria": "识别版本、有效操作范围和待核验收。",
      "defenseLayerNote": "有模拟或旧版本结果，不等于新版或现行批次通过。"
    },
    "payAndCerts": {
      "title": "制造业工资和岗位工作条件",
      "summary": "只有一个行业分类背景时，不做两岗工资差。",
      "salaryHeading": "2025 年制造业年平均工资",
      "salaryBody": "国家统计局中国大陆 2025 年制造业年平均工资是城镇非私营单位人民币 113,594 元、城镇私营单位 76,055 元。\n\n两岗共用该行业背景，各自报酬仍要核实际单位、岗位及轮班。\n\n工程岗位可分设计、试制与验证责任核报价；工序岗位另核夜班、延时、培训与技能定级。",
      "certs": [
        {
          "name": "集成电路工程技术人员技能标准",
          "officialScope": "技能标准规定工程技术人员的技能级别和工作内容。它可作能力核对依据，不能据此推断微机电设计或半导体生产岗位一律有同一执照。",
          "workplaceBoundary": "工艺评估、批次记录及异常转交各自按企业授权办理。技能等级不自动赋予签批或放行权。",
          "verificationTips": "看招聘接受哪些专业训练，再核谁有设计复核、批次变更或放行授权。",
          "officialLinks": [
            {
              "label": "人社部、工信部：集成电路工程技术人员技能标准",
              "href": "https://www.mohrss.gov.cn/SYrlzyhshbzb/rencairenshi/zcwj/zhuanyejishurenyuan/202110/P020211008590568055532.pdf",
              "note": "用于查看该职业分类、级别能力和工作要求。"
            }
          ]
        },
        {
          "name": "芯片制造与装调的技能评价",
          "officialScope": "人力资源社会保障部职业资格评价栏目列出半导体芯片制造工及半导体分立器件和集成电路装调工。",
          "workplaceBoundary": "对应技能评价的工种与用人单位的现场授权应分别确认。技术员获准处理的记录和可批准批次变更的角色还要按本单位规定核定。",
          "verificationTips": "先请厂方说清实际工种、是否接受相关技能等级证明，以及上岗后由谁确认训练和授权范围。",
          "officialLinks": [
            {
              "label": "人社部职业资格评价栏目",
              "href": "https://osta.mohrss.gov.cn/zyzgpj.html",
              "note": "定位半导体芯片制造工及装调工。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问用人单位工时",
      "interviewChecklistQuestions": [
        {
          "label": "器件侧",
          "question": "测试窗口和外协如何计工时？"
        },
        {
          "label": "工序侧",
          "question": "轮班、培训和待命怎么付？"
        }
      ]
    },
    "checklist": {
      "title": "先选你喜欢的工程成果",
      "summary": "以器件验证与批次追溯比工作分工。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "读器件需求",
          "summary": "解释某个器件结论靠哪份记录。",
          "interviewQuestions": [
            "哪类工作要做样件实测？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查工序计划",
          "summary": "能查出每项记录对应哪个工艺版本。",
          "interviewQuestions": [
            "谁确认工序有变更或批次暂留？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核验证证据",
          "summary": "问模型到样件需多久，谁审数据。",
          "interviewQuestions": [
            "样件和试验资料由哪一组供给？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核批次记录",
          "summary": "问培训、班次和批次异常谁接。",
          "interviewQuestions": [
            "洁净区域上岗前有哪些要求？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "放行需要几种授权记录？"
      ],
      "crossTrackNote": "实验室到生产仍要分开验证和批次放行。",
      "offlinePrintHint": "带去标识的验证记录或批次交接单。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 旧版不能替换新版证据",
      "summary": "用模拟数量和版本判定，不做生产操作。",
      "publicLinks": [
        {
          "label": "微系统工程任务",
          "href": "https://www.onetonline.org/link/summary/17-2199.06#Tasks",
          "note": "美国职业参考，记录为模拟。"
        },
        {
          "label": "产品验证报告结构示例",
          "href": "https://www.nasa.gov/reference/5-3-product-verification/",
          "note": "第 5.3.1.3 节可对照需求版本、产品版本、结果与偏差。仅供纸面字段参照。"
        }
      ],
      "factSummary": "模拟 J3。A 版要求四项，登记四项。B 为候选版，也需四项，已见三项。现批次获批路线为 A。没有用 B 替代的签核。\n\n设计复核者确认新版验证。批次负责人批准路线变更。技术员记录现状并暂留未获批变更。\n\n纸面版本核验表的四项是图样版本、量测回执、试制记录与评审记录。A 四项齐全；候选 B 有图样、量测和试制记录，未附评审记录。纸面路线栏只写当前授权 A，没有 B 的变更签名。设计回单交代缺哪一项、工程复核人及为何不能用 A 的签页补 B；批次回单列批次当前 A、B 待查、权责人及需补的确认文件。两个轨都只做文件审查，不提供试制、设备或改线操作，不将资料完整写成授权生效。\n\n题面只核工程评审文件与批次记录。工程侧列候选 B 的资料清单和缺项，技术侧列当前 A 的获批版次及替代待核。两张有编号的回单需各自复核；缺相应签认时不能把文件移到执行区。不要根据同一份表上的候选状态猜测现场条件，本题不涉及设备操作、参数或制造过程。\n\n两份书面记录应引用同一批次号。可记录未通过的评审，不应将工程结论补进现场栏。",
      "taskA": {
        "title": "交设计验证结论",
        "instruction": "比较两版有几项已登记。写 B 版缺几项记录及负责复核的人。"
      },
      "taskB": {
        "title": "交批次状态",
        "instruction": "说明现行路线以及候选版状态，写改变路线的条件。"
      },
      "rubricTitle": "微系统任务阅读",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：区分版本。",
        "设计：各项数能回算。",
        "工序：列现行路线。",
        "工序：写未授权变更。"
      ],
      "sampleAnswerA": "A 4/4，B 3/4，差一项。把 B 版缺项交设计复核。 B 缺的是评审记录。",
      "sampleAnswerB": "现批次是 A。B 只有三项，替代未批。暂留，等设计复核与批次负责人批准。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "用器件设计和批次追溯找工作",
      "summary": "按你想交的文件继续比。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较邻近制造业职位",
          "description": "看是否需要需求验证、测量还是批次管理。",
          "purposeHint": "抓主交付物。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "保存版次和验收问题",
          "description": "记下谁签验证、谁改工序。",
          "purposeHint": "面谈问一次实际改版。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "探索 IRC、RC 活动",
          "description": "试做验证对照与批次说明。",
          "purposeHint": "观察更想做哪类任务。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看轮班与返工如何沟通",
          "description": "想想证据不齐时怎样交给同事。",
          "purposeHint": "用于问质量支援。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "器件侧",
          "href": "/zh/career/jobs/microsystems-engineers"
        },
        {
          "label": "工序侧",
          "href": "/zh/career/jobs/semiconductor-processing-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "微系统工程和半导体加工职责差在哪？",
        "answer": "工程侧定设计并验证，技术员在授权范围内加工、检查并保留批次记录。"
      },
      {
        "id": "question-2",
        "question": "旧版验证数据能直接用到新版吗？",
        "answer": "需核差异、原证和批准文件，不能仅以旧记录证明新版。"
      },
      {
        "id": "question-3",
        "question": "制造业均值能算两岗差吗？",
        "answer": "两岗共享行业统计。实际薪资应单列工时、轮班、技术等级及对应岗位。 看书面聘书时，把底薪、试制补贴、轮班加给、带训与奖金分列。可以逐项核查试制验证、设计变更及审查记录，以及批次核对、异常交接及受监督资格是否列入职责、评审和调薪书面条款。只记录批次状态却看不到异常进展的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "从工序侧转设计可复用什么？",
        "answer": "可复用质量记录与异常沟通，另补设计、建模及验证能力。"
      },
      {
        "id": "question-5",
        "question": "工具能自动批准批次吗？",
        "answer": "工具可汇总缺项和版次，改工艺及放行仍需有权人确认。"
      },
      {
        "id": "role-work-in-practice-1",
        "question": "微机电研发与半导体制程的交件分界在哪里？",
        "answer": "微机电工程师从器件功能、封装关系、设计条件和验证要求出发。用人方可能希望其维护设计图样、验证结果和变更提交；制程技术员则根据获批路线、批次记录、质量及交接要求执行授权工作、报告异常。拿到一个新版本并不意味着可以将原批次切换过去。研发和量产都有明确的条件，先查现有出厂或试制路径、是否已有相应评审和谁能核准替代。求职时问你是对整个设计假设负责，还是对某个站点或批次的整理和交接负责。实际作品可展示记录和判断，不用提供制造或设备操作。"
      },
      {
        "id": "role-work-in-practice-2",
        "question": "转到研发或量产，如何证明自己能读懂新版本？",
        "answer": "可以用纸面版本索引模拟设计提出变更、评审人员查缺项、生产负责人决定路线、技术员保留批次现状。工程岗位样本可列工作规格和版本影响，说明一项验证缺什么；技术岗位样本可列班次、当前批准版本、已发现差异以及谁接手。保留人名以角色代号，不使用企业参数、配方或实际机台资料。对岗位成长问：是否可学习看设计评审、追质量证据、参阅工单审批和接受负责人反馈。薪资比较另列固定工资、轮班、异常支援、出差、训练和真实有薪时间。"
      }
    ],
    "sourceGroups": [
      {
        "id": "verified-local-role-evidence",
        "title": "同市场职业分工原件",
        "links": [
          {
            "label": "中科院微电子所 MEMS 平台服务分工",
            "href": "https://ime.cas.cn/icac/service/service_3/service_3_1/201811/t20181107_5166473.html",
            "note": "平台介绍列出设计与结构验证、代工制造和封装测试。"
          },
          {
            "label": "中芯国际上海临港工艺工程师公告",
            "href": "https://smics.zhiye.com/campusxq?jc=2&jobId=390788227&p=1%5E-1%2C3%5E-1",
            "note": "校招 J12873 的职位描述将在线制程、缺陷核查和良率作为制造工程样本。"
          },
          {
            "label": "上海人社｜尼西半导体工艺技术员",
            "href": "https://rsj.sh.gov.cn/dzb/rsj/2026-08-13/aid/03-01.html",
            "note": "雇主招聘原样刊载，列当班异常处理、向设备工程师上报及班次；不代表市场薪资。"
          },
          {
            "label": "中国科学院苏州纳米所加工平台招募",
            "href": "https://sinano.cas.cn/rczp/kyzp/202611/t20261111_8308011.html",
            "note": "质量相关岗位用于核对偏差记录、整改验收与工程负责人分工。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "设计及生产任务资料",
        "links": [
          {
            "label": "微系统工程任务",
            "href": "https://www.onetonline.org/link/summary/17-2199.06#Tasks",
            "note": "美国职业参考，记录为模拟。"
          },
          {
            "label": "半导体加工技术任务",
            "href": "https://www.onetonline.org/link/summary/51-9141.00#Tasks",
            "note": "同语旧稿职业任务。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年制造业年平均工资",
        "links": [
          {
            "label": "国家统计局 2025 制造业工资表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇单位性质看行业。"
          }
        ]
      },
      {
        "id": "cn-occupational-primary",
        "title": "微系统开发与制程岗位的本地依据",
        "links": [
          {
            "label": "人社部、工信部：集成电路工程技术人员国家职业技术技能标准",
            "href": "https://www.mohrss.gov.cn/SYrlzyhshbzb/rencairenshi/zcwj/zhuanyejishurenyuan/202110/P020211008590568055532.pdf",
            "note": "职业功能与工作要求包含技术文件、集成电路工艺设备和数据分析。"
          },
          {
            "label": "中国科学院上海微系统所：培养方向",
            "href": "https://sim.cas.cn/yjs/dsjs/",
            "note": "微纳机电、传感器设计及制造为实际培养方向。"
          },
          {
            "label": "中国科学院上海微系统所：2026 年部门预算",
            "href": "https://sim.cas.cn/xxgk2016/yjsgk/202604/P020260420582325657831.pdf",
            "note": "MEMS 平台部分列晶圆工艺和测试表征，属于该所明确项目，不代表所有单位。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆本地岗位样本",
        "links": [
          {
            "label": "麦锴科技招聘",
            "href": "https://www.mexpert.cn/about-us/join-us",
            "note": "可查看封装工艺工程师与传感器研发相关职位。招聘仅说明该厂的分工，岗位名称不能替代工单放行权限。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "microsystems-engineers-vs-semiconductor-processing-technicians",
    "locale": "en",
    "title": "Microsystems Engineers vs. Semiconductor Processing Technicians: Who can close a device or fabrication issue?",
    "description": "A microsystems engineer defines a device design and verifies its performance against a requirement. A semiconductor processing technician executes assigned manufacturing work and keeps the lot and equipment record. Compare who owns a design change and who records whether the approved work ran as expected.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A fresh measurement reaches the engineering desk while the production team is still using the approved work order. The microsystems engineer checks the candidate design and verification; the processing technician records the approved version and flags what is missing. Confirm which role may authorize a route change.",
      "roleA": {
        "badgeTitle": "Microsystems Engineers",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Design",
        "keywords": "MEMS design, modeling, device verification"
      },
      "roleB": {
        "badgeTitle": "Semiconductor Processing Technicians",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Fab",
        "keywords": "Fab lot tracking, inspection, controlled work"
      },
      "interviewBoundaryTitle": "Who can close a device or fabrication issue?",
      "interviewBoundaryQuestions": [
        "How much time goes to design versus verification?",
        "Who can decide disposition of a lot or update a released step?",
        "What evidence determines whether a change can be accepted?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IRC and RC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Design verification and fabrication records",
      "summary": "A verified sample and approved revision identify what the fab team is expected to track.",
      "ariaLabel": "Design / Fab",
      "leftZoneTitle": "Design",
      "leftSteps": [
        {
          "title": "Read requirements",
          "detail": "Check the device requirements and model assumptions."
        },
        {
          "title": "Check verification",
          "detail": "Develop or evaluate an engineered microsystem and compare simulated and measured results."
        },
        {
          "title": "Propose disposition",
          "detail": "Deliver a design revision, verification plan and completed review record."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Fab to engineer",
        "line1": "A lot record or inspection discrepancy goes back to responsible engineering.",
        "line2": "A lot disposition and a design approval can belong to different owners."
      },
      "lowerBridge": {
        "title": "Design to fab",
        "line1": "Engineering documents the design condition and stated acceptance criteria.",
        "line2": "Technicians record operations within the released route."
      },
      "rightZoneTitle": "Fab",
      "rightSteps": [
        {
          "title": "Read lot route",
          "detail": "Check the released route, lot and documentation."
        },
        {
          "title": "Document checks",
          "detail": "Record assigned processing work and measurement status under approved procedures."
        },
        {
          "title": "Escalate gaps",
          "detail": "Deliver a traceable lot record and an exception report."
        }
      ]
    },
    "matrix": {
      "title": "Device claims and fab traceability",
      "summary": "Design verification and fabrication records\n\nWhen a device meets one measurement and misses another, separate the design question from the current lot’s status. A microsystems engineer can compare the recorded device revision, packaging and measurement conditions and document a specific difference that requires review. A process technician can identify the lot, verify the recorded instruction and make sure an exception goes to the assigned person. Engineering acceptance of an investigation and manufacturing approval to process the lot are separate decisions.\n\nFor a paper interview example, prepare a short device evidence log and a traveler summary. The engineer’s record can show what variable changed, which version was tested and what evidence would distinguish two explanations. The technician’s record can show whether a required field is verified and which owner has the authority to resume the next stage. Do not substitute a plausible guess for missing data or give staff authority they have not been assigned.\n\nFind the work environment and scope of review before comparing job grades. Design work might involve performance modeling, packaging constraints and reviewing test records. Manufacturing work might involve shift handoffs, traveler accuracy and handling exceptions under site policies. Roles limited to equipment staging or data transcription may offer less exposure to design reasoning or process review. A work sample that explains how evidence reaches a qualified reviewer can demonstrate more than familiarity with a title or brand of equipment.\n\nCheck the organization’s scope as well as state requirements. Work on a manufacturer’s own product can differ from offering engineering services to another party. The degree, registration and seal requirements depend on state law, duty and employer arrangement. Process assignments can require site training without granting authority to amend a written process. When considering a job, determine which document you will prepare, which act is reserved and who reviews early work.\n\nLook at pay on one calendar. A technical job can add paid shifts, premiums, training or night coverage. An engineering role can include fixed pay, trial support, design reviews or contingent project awards. Separate the two official wage categories and the related broader series. A strong offer comparison covers actual hours, travel or site access, any personal training cost and who approves more complex responsibilities. Work that stays near the first data entry step can be a poor match if you want to lead a review.\n\nA MEMS measure can refer to the same product name and a different build, package or test environment. Start a comparison by preserving those identities in the evidence. An engineer can ask what changed and which qualified review would distinguish explanations. A process technician can check which traveler and released instruction apply to a production lot. Neither should treat a measurement from an approved experiment as automatic approval to change a production step.\n\nIn an interview, ask who gets which record back. An engineering lead might review a test note, approve a new measurement request or assign a package revision. Operations may receive an exception record that identifies the checked lot, open condition and person who can make the disposition. Draw those boundaries on a small paper example. Use actual employer scope and state materials where a professional duty or seal is required, and keep internal training separate from a license.\n\nTo compare workplaces, ask about time devoted to design, measurement, process support, shifts and authorized review rather than using one employer’s role as representative. Read which assignments are guaranteed and how access, paid training and late coverage are allocated. A design role may offer opportunity to own a test result. A production role may offer deeper insight into process continuity and record precision. The job’s actual feedback matters if it starts with data collection or staging.\n\nOregon’s semiconductor workforce assessment separates design and fabrication occupations in the same industry. Its engineering rows use broader titles. Look for device revision and review responsibilities in a design posting, then ask a technician employer who confirms the currently released lot route and where changes are approved. A job title alone does not establish that assignment.",
      "roleAColumn": "Design",
      "roleBColumn": "Fab",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Check the device requirements and model assumptions.",
          "roleB": "Check the released route, lot and documentation.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "A MEMS design review links a device model to package constraints and measured prototypes. InvenSense’s accelerometer posting names ANSYS/FEA, L-Edit and characterization.",
          "roleB": "A fab technician records lot, route revision, qualified equipment and inspection status. Absolics’s Georgia semiconductor technician posting is in glass-substrate manufacturing. It lists 12-hour cleanroom shifts and prefers MES, EMS or SPC experience.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "A design recommendation follows engineering review and assigned approval.",
          "roleB": "Hold and escalate exceptions as directed, without changing design or process authority.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver a design revision, verification plan and completed review record.",
          "roleB": "Deliver a traceable lot record and an exception report.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Prototype availability and test time affect design milestones.",
          "roleB": "Shift schedules, cleanroom procedures and handoffs affect availability.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Explain which performance claims are established by a measurement.",
          "roleB": "Show a lot record that separates a measurement from release status.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Check time for modeling, new prototypes and verification.",
          "roleB": "Check shift length, training and what happens at lot handoff.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The count is complete under the older design",
      "summary": "A design report and a fab inspection refer to different revisions.",
      "triggerLabel": "Version gap: ",
      "triggerBody": "A fab inspection is recorded, but the engineer is looking for evidence tied to the new device revision.",
      "triggerCaveat": "Review simulated records only, with no tools, process settings or equipment steps.",
      "rows": [
        {
          "stage": "Design checks",
          "roleLabel": "Design",
          "tone": "roleA",
          "verifiedFacts": "The device requirement is known.",
          "openGaps": "New-version verification has not been accepted.",
          "actionAndApproval": "Flag which verified measurement is on the old revision."
        },
        {
          "stage": "Lot record",
          "roleLabel": "Fab",
          "tone": "roleB",
          "verifiedFacts": "The current lot record names its route.",
          "openGaps": "The new revision has no signed acceptance.",
          "actionAndApproval": "Preserve existing status and escalate to the authorized owner."
        }
      ],
      "recoveryAcceptanceTitle": "Evidence to accept a result",
      "recoveryAcceptanceCriteria": "Each owner can show the applicable revision, what was observed and the missing authorization.",
      "defenseLayerNote": "A production record and a design requirement answer different questions."
    },
    "payAndCerts": {
      "title": "U.S. employee data have different scopes",
      "summary": "A parent engineering estimate and a single occupation estimate cannot establish the salary gap.",
      "salaryHeading": "May 2025 U.S. annual wage estimates",
      "salaryBody": "U.S. May 2025 OEWS annual median is $122,930 for Engineers, All Other (17-2199), the broader series for microsystems. Semiconductor Processing Technicians (51-9141) has a distinct $51,430 median. The larger scope of the engineering figure prevents a direct role gap. National annual wages at P10, P25, P50, P75 and P90, in that order. Engineers, All Other group used for microsystems: $66,810, $90,970, $122,930, $158,090, $189,950. Semiconductor processing technicians: $37,690, $45,640, $51,430, $65,010, $82,540.\n\nWhen comparing offers, separate education and verification responsibilities from fab shift differentials, overtime, and expected hours. Employee estimates do not cover self-employed earnings.\n\nBLS typical preparation for the technician occupation is a high school diploma or equivalent and on-the-job training; actual fab openings can require different qualifications. The OEWS distribution excludes overtime premiums and employer-paid benefits; ask for the shift schedule and premium rates separately.",
      "certs": [
        {
          "name": "Professional engineering and internal manufacturing work",
          "officialScope": "U.S. P.E. licensure is jurisdiction-specific. California Business and Professions Code §6747 exempts defined company or affiliate product and service work, excluding civil engineering. Texas Occupations Code §1001.057 applies to the private entity, its full-time staff, and other workers it directly supervises and controls. For premises, it covers reasonable changes to existing buildings, facilities or fixtures that the entity owns, leases or occupies and that the general public cannot access. The product branch covers only the listed activities for products made by that entity, including semiconductor devices under subsection (d). A project PE can still require signed and sealed plans or specifications for a manufactured product used in the PE’s design on public or someone else’s property. The section also preserves the board’s authority to issue protective rules. Read the assignment and exemptions before assuming an engineering title can sign.",
          "workplaceBoundary": "Check the actual service offered, product and employer relationship, scope and protected title rules. A manufacturing technician posting does not automatically acquire signing authority.",
          "verificationTips": "Find out whether the opening serves external clients or internal manufacturing, who is authorized to approve releases, and what the employer requires beyond the statutory boundary.",
          "officialLinks": [
            {
              "label": "NCEES professional engineering licensure pathway",
              "href": "https://ncees.org/licensure/",
              "note": "Education, experience and exams. Confirm individual state requirements."
            },
            {
              "label": "California Professional Engineers Act",
              "href": "https://www.bpelsg.ca.gov/laws/pe_act.pdf",
              "note": "2026 Professional Engineers Act, Business and Professions Code §6747, company and affiliate work; check the civil-engineering exception."
            },
            {
              "label": "Texas engineering industry exemption",
              "href": "https://tcss.legis.texas.gov/resources/OC/htm/OC.1001.htm#1001.057",
              "note": "Check subsections (a)–(d) for employer work, fixed-work consequences, board rules and included semiconductor products."
            }
          ]
        },
        {
          "name": "Technician entry and employer qualification",
          "officialScope": "The national BLS preparation category includes high school or equivalent and on-the-job training. Absolics’s Covington semiconductor fab technician posting names a bachelor’s degree or equivalent and 12-hour shifts.",
          "workplaceBoundary": "The posting describes a glass-substrate fab and one set of workplace requirements. The qualifications do not transfer to an engineering signature or a different employer’s process authorization.",
          "verificationTips": "Ask which manufacturing execution or equipment documentation systems the job uses, what is taught, and who signs the lot disposition.",
          "officialLinks": [
            {
              "label": "Absolics: Semiconductor FAB Technician in Covington",
              "href": "https://job-boards.greenhouse.io/absolicsinc/jobs/4232572009"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask how hiring and shift pay work",
      "interviewChecklistQuestions": [
        {
          "label": "Design",
          "question": "Is the engineering work salaried and are test windows included?"
        },
        {
          "label": "Fab",
          "question": "How are off-shift work and shift differentials counted?"
        }
      ]
    },
    "checklist": {
      "title": "Pick a portfolio artifact that belongs to the role",
      "summary": "Decide whether you'd rather explain a device result or maintain a fab record.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read requirements",
          "summary": "Explain which performance claims are established by a measurement.",
          "interviewQuestions": [
            "How much time goes to design versus verification?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read lot route",
          "summary": "Show a lot record that separates a measurement from release status.",
          "interviewQuestions": [
            "Who can decide disposition of a lot or update a released step?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Check verification",
          "summary": "Check time for modeling, new prototypes and verification.",
          "interviewQuestions": [
            "Who supplies the test samples and decides the engineering review schedule?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Document checks",
          "summary": "Check shift length, training and what happens at lot handoff.",
          "interviewQuestions": [
            "What is the technician's rotation and training plan?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What evidence determines whether a change can be accepted?"
      ],
      "crossTrackNote": "Both kinds of work require clear release authorization.",
      "offlinePrintHint": "Bring a de-identified project summary or a sample record."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · tag the device and lot records",
      "summary": "Work from a simulated revision list. It represents documentation only and includes no instructions for production.",
      "publicLinks": [
        {
          "label": "Microsystems engineering tasks",
          "href": "https://www.onetonline.org/link/summary/17-2199.06#Tasks",
          "note": "Design and verification context; the exercise uses simulated records."
        },
        {
          "label": "NASA: verification report and supporting records",
          "href": "https://www.nasa.gov/reference/5-3-product-verification/",
          "note": "See §5.3.1.3, version of requirements and product, results and discrepancies. Compare record fields only; J3 is a simulated lot."
        }
      ],
      "factSummary": "Practice record J3. Revision A required four recorded checks and has four. Revision B is the candidate for release and also requires four, but only three are recorded. The technician's current lot record names A as its released route. No sign-off accepts B as a substitution.\n\nOnly engineering review can confirm new-version device verification. The lot owner approves any change to the released route. The technician records the current lot and holds a route change that has no disposition.\n\nThe four mock sign-off items are drawing revision, measurement receipt, pilot record and review record. All four are documented for A. B has the first three but no review record. The lot card still names A, with no approval for a change. Engineering records the missing B review; the technician reports the approved route and pending status. The lot owner decides any proposed change after verification. Keep the labels distinct and preserve the original evidence. No fabrication process or equipment operation is part of this exercise.\n\nKeep the design review record separate from the lot authorization. Check the missing item against the four-part index, keep the existing approved route on the paper ledger and wait for the specified review and authorization. This is a document decision only.",
      "taskA": {
        "title": "Reconcile verification",
        "instruction": "Compare A and B recorded check totals. Report how many check records are missing on B and who reviews the gap."
      },
      "taskB": {
        "title": "Reconcile lot status",
        "instruction": "State the active lot route, document the candidate's status and name the approval needed before switching."
      },
      "rubricTitle": "Microsystem work",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: separate A from B.",
        "Engineering: compute current coverage and identify missing verification.",
        "Technician: state the released route.",
        "Technician: keep an unauthorized change pending."
      ],
      "sampleAnswerA": "A has 4/4; B has 3/4 and needs one recorded check. Send the B gap to engineering review and don't treat A evidence as covering B. The technician records the current route; only the lot owner can approve a proposed route change after engineering review. The missing B item is its review record.",
      "sampleAnswerB": "The lot is on A. B has three of four and no approved substitution. Keep the status unchanged pending lot-owner disposition and the engineering review.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare design and fab operations careers",
      "summary": "Use a work record to see which outcome you want to own.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related device and manufacturing jobs",
          "description": "Compare prototype verification with routine fab execution.",
          "purposeHint": "Ask which work product you would deliver.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a question about approved changes",
          "description": "Identify who confirms the design and who changes the lot route.",
          "purposeHint": "Use it to check job scope.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Try IRC and RC work activities",
          "description": "Reflect on troubleshooting a design record or tracing a lot record.",
          "purposeHint": "Check both practical and investigative interests.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Explore a shift and handoff scenario",
          "description": "Think about how you communicate when evidence is incomplete.",
          "purposeHint": "Prepare questions about staffing.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Design",
          "href": "/en/career/jobs/microsystems-engineers"
        },
        {
          "label": "Fab",
          "href": "/en/career/jobs/semiconductor-processing-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How does a microsystems engineer differ from a processing technician?",
        "answer": "The engineer designs or verifies device behavior. The technician handles approved manufacturing work and keeps its lot record."
      },
      {
        "id": "question-2",
        "question": "Can one lot inspection prove a new device is ready?",
        "answer": "No. A lot inspection is evidence about the tested lot when the method and revision match. Engineering still reviews the design evidence. A separate authorized owner approves the batch disposition."
      },
      {
        "id": "question-3",
        "question": "What is the scope of the engineering wage figure?",
        "answer": "The engineering number covers its published parent group, so use it as context for the specialty. To compare offers at the same level and location, separate guaranteed annual pay or hourly earnings, shift premium, overtime, bonus and training commitments. On engineering offers check whether device verification and change review count toward the grade. On processing offers ask how documentation, lot ownership and supervised qualification affect progression. A role that only copies lot status without access to review or qualification can limit that progression. Convert guaranteed hours to annual cash and add only written, guaranteed differentials. Keep contingent awards and unreimbursed costs separate."
      },
      {
        "id": "question-4",
        "question": "Can lab or fab experience transfer?",
        "answer": "Yes. Traceability, quality records and communicating exceptions are useful across teams. Design work may require additional modeling or engineering training."
      },
      {
        "id": "question-5",
        "question": "Can an automated check release a route change?",
        "answer": "It can flag an out-of-date record and show missing evidence. Release remains with the responsible owners."
      },
      {
        "id": "role-work-in-practice-1",
        "question": "What role owns the design, and what role owns the lot record?",
        "answer": "Microsystems engineering can involve a design requirement, model, interface or prototype whose performance must be explained before it is released. A semiconductor processing technician can own documented steps for a particular lot and communicate issues within an approved process. A proposed design revision is not authorization to use a different route. Likewise a well-recorded shift or lot does not validate the design. O*NET separates the work of microsystems engineering from semiconductor processing technicians. Ask employers to name which artifacts the opening designs, verifies or only updates. In a well-scoped interview example, give a version, its review requirements, what checks exist, which decision you can make and who owns the authorization. Use paper evidence rather than manufacturing instructions."
      },
      {
        "id": "role-work-in-practice-2",
        "question": "How can you compare design work with production shifts before you accept?",
        "answer": "Separate preparation, review and exception responsibilities. Prototype teams may use planned verification windows and design review. Production teams may have formal shift handoffs and carry open findings between teams. Check how training, off-shift support and any project release are scheduled. The in-house engineering provisions published by California and Texas answer different legal questions from a facility’s delegation or a requirement to sign and seal work. Read the applicable primary rules and the written employer scope. Compare guaranteed pay and hours in the same market, then put premiums or travel separately. Ask which role can build evidence of design verification or of responsible lot handoffs, rather than only checking a box in a system."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Microsystem and semiconductor occupation data",
        "links": [
          {
            "label": "Microsystems engineering tasks",
            "href": "https://www.onetonline.org/link/summary/17-2199.06#Tasks",
            "note": "Design and verification context; the exercise uses simulated records."
          },
          {
            "label": "Semiconductor processing technician tasks",
            "href": "https://www.onetonline.org/link/summary/51-9141.00#Tasks",
            "note": "Records and work routines within the authorized role."
          },
          {
            "label": "BLS typical entry characteristics",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "See the typical entry route for 51-9141."
          },
          {
            "label": "TDK InvenSense MEMS design example",
            "href": "https://phh.tbe.taleo.net/phh04/ats/careers/v2/viewRequisition?cws=44&org=INVENSENSE&rid=8310",
            "note": "Named employer example for accelerometer and MEMS design."
          },
          {
            "label": "Absolics Covington fab technician example",
            "href": "https://job-boards.greenhouse.io/absolicsinc/jobs/4232572009",
            "note": "Employer’s Covington semiconductor fab technician posting for glass-substrate manufacturing. A single hiring example."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 U.S. annual wage estimates",
        "links": [
          {
            "label": "Engineers, All Other OEWS national median",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=170000&measure=13&occupation=172199&year=2025",
            "note": "May 2025 broader SOC; microsystems is not a separate wage estimate."
          },
          {
            "label": "Processing technician May 2025 national profile",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=510000&measure=13&occupation=519141&year=2025",
            "note": "May 2025 employee median for 51-9141."
          }
        ]
      },
      {
        "id": "engineering-practice",
        "title": "State engineering practice and industry exemptions",
        "links": [
          {
            "label": "California Professional Engineers Act",
            "href": "https://www.bpelsg.ca.gov/laws/pe_act.pdf",
            "note": "Section 6747 identifies an industrial-corporation exemption for defined work, with civil engineering provisions outside it."
          },
          {
            "label": "Texas engineering industry exemption",
            "href": "https://tcss.legis.texas.gov/resources/OC/htm/OC.1001.htm#1001.057",
            "note": "Section 1001.057(c) preserves a project professional engineer’s authority to require design and sealing, and separately preserves board rulemaking."
          }
        ]
      },
      {
        "id": "role-specific-onet-tasks",
        "title": "O*NET evidence by occupational profile",
        "links": [
          {
            "label": "O*NET Microsystem Engineering tasks",
            "href": "https://www.onetonline.org/link/details/17-2199.06",
            "note": "Role and task profile, not a separate OEWS wage code."
          },
          {
            "label": "O*NET Semiconductor Processing Technician tasks",
            "href": "https://www.onetonline.org/link/details/51-9141.00",
            "note": "Task profile and worker context."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Engineers, All Other group used for microsystems national wage table",
            "href": "https://www.onetonline.org/link/localwages/17-2199.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Semiconductor processing technicians national wage table",
            "href": "https://www.onetonline.org/link/localwages/51-9141.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "oregon-semiconductor-role-boundaries",
        "title": "U.S. semiconductor roles in the same sector",
        "links": [
          {
            "label": "Oregon Higher Education Coordinating Commission semiconductor workforce assessment",
            "href": "https://www.oregon.gov/highered/strategy-research/Documents/Reports/Semiconductor_Talent_Assessment_Jan2024.pdf",
            "note": "Exhibits 4 and 8 compare design and fabrication occupations. Scope includes broader engineering groups, not microsystems alone."
          }
        ]
      },
      {
        "id": "oews-wage-definition",
        "title": "How the May 2025 wage survey counts pay",
        "links": [
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "See the wage definition and excluded premium pay."
          }
        ]
      }
    ]
  },
  {
    "pairId": "microsystems-engineers-vs-semiconductor-processing-technicians",
    "locale": "zh-TW",
    "title": "微機電系統工程師 vs 半導體製程技術員：問設計驗證和製程執行怎麼分",
    "description": "微機電系統工程師負責元件設計、模型與樣品功能驗證。半導體製程技術員依已核定流程進行現場作業與紀錄。兩邊可以看同一筆量測，但誰負責修改設計及認定批次狀態不同。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "工程端收到新量測資料，產線上的工作單還維持原核定版。微機電系統工程師核對候選設計和驗證，半導體製程技術員登錄現行核定版及待查項目。切換路線由誰核可，依廠內權責確認。",
      "roleA": {
        "badgeTitle": "微機電系統工程師",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "微機電",
        "keywords": "微感測器、元件設計及驗證"
      },
      "roleB": {
        "badgeTitle": "半導體製程技術員",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "現場製程",
        "keywords": "機台與批次紀錄、產線交接"
      },
      "interviewBoundaryTitle": "問設計驗證和製程執行怎麼分",
      "interviewBoundaryQuestions": [
        "是否要做模型、試作及樣品量測？",
        "批次異常要向誰交接？",
        "已量測的版本與排定上線版不同時誰核可？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IRC 與 RC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "元件功能與生產紀錄",
      "summary": "元件及參數範圍須確認其核定版本。",
      "ariaLabel": "微機電 / 現場製程",
      "leftZoneTitle": "微機電",
      "leftSteps": [
        {
          "title": "核元件需求",
          "detail": "對照元件需求、模型假設與測試結果。"
        },
        {
          "title": "確認驗證",
          "detail": "核實樣品的功能及設計限制。"
        },
        {
          "title": "回設計紀錄",
          "detail": "交模型、試作紀錄及驗證結果。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "現場結果回設計",
        "line1": "製程保留批次異常的紀錄。",
        "line2": "元件設計責任和批次處置按不同權責分工。"
      },
      "lowerBridge": {
        "title": "設計文件交製程",
        "line1": "工程端提供受控版次和驗證摘要。",
        "line2": "製程端只依已核流程執行。"
      },
      "rightZoneTitle": "現場製程",
      "rightSteps": [
        {
          "title": "查批次",
          "detail": "核對已放行的製程流程與批號。"
        },
        {
          "title": "留現場紀錄",
          "detail": "在訓練及授權範圍維持現場紀錄和檢查。"
        },
        {
          "title": "通報待核",
          "detail": "交批次狀態和異常追查資料。"
        }
      ]
    },
    "matrix": {
      "title": "看元件驗證與現場追溯責任",
      "summary": "元件功能與生產紀錄\n\n微系統驗證與製程作業可就同一批資料分兩路。工程端先看樣品版次、封裝、量測前提與性能證據，提出哪些變動值得覆核。製程端核批號、核定作業版本、缺漏及交班，確定還須由誰決定能不能往下。測試證據可以協助判讀，不能取代批次放行與工序變更的權限。\n\n作品可用一張人工編寫的驗證卡及流程紀錄。工程頁說明某次結果只在已知條件下成立，對另一版或另一種情況要補哪些資料。製程頁說明單據的批號、簽名與缺欄，提出現場接手人和需要的覆核。兩邊都只能用紙面設例說明職務，不操作設備、不帶工廠紀錄離開核准範圍。\n\n若職位寫會輪調，請雇主說明第一站是測試紀錄、圖面、分析、流程還是量產交接，可以接觸的覆核點究竟在哪。微系統工程應有機會看到設計與測試條件如何影響交件，製程職缺則要能看核定作業和異常記錄如何進入下一班。只做備料、抄錄或搬送材料，和經培訓後能在指定範圍核判不同。\n\n英文職缺若提到工程執照，核牌照屬地區、工作屬內部產品或對外專業服務，並核受監督及簽證要求。臺灣職缺也同樣要問主管機關、用人組織及工作性質，一張外國 licence 或所學學位不能照搬到在地簽證權。問真正負責哪份材料與有權要求重作的人，能辨認工程與生產各自的升等方向。\n\n待遇宜將本薪、有薪訓練、夜班、值班、潔淨室及試製支援都折到同一聘期。公司列獎金時，查有明文條件、依哪一個交件或等級及是否保證。如果固定給付和輪值一起列，請人資拆實際可預期的工時和給付。職類或行業金額只能指出受僱據點的資料範圍，不表示換到另一家公司能拿同樣的待遇。\n\n兩個紀錄都寫同一顆元件，仍要查是哪一版、如何封裝、量測在什麼已知狀態。設計端需要回到工程設定和材料記錄，問哪種差異可以解釋漂移。產線端要核批號、製作方式與經核定的工單，依流程把缺欄送正確的窗口。作業許可不能靠拿到研發結果取得。\n\n選擇職涯方向可以讀紙面案從研發找到量產兩端。工程可做需求、模擬、規格、測試與驗證；技術人員可核的作業紀錄包括批號、工具代碼、核准流程和異常回件。應徵公司在不同環節有完全不同的職務，即使都用同一套平台也要問每天交件和負責核稿的對象。\n\n若批號與資料進度不同，工程人員可能需要補驗證條件或確認樣品，技術員可能需要先停留在現有工單狀態並找到核可人在誰。不要在截圖上圈一個漂移就說一定是封裝問題，也不能用自己會操作說可更動整條流程。可以用不同層級的假設、待查值和有權覆核的角色說明自己的判斷。\n\n面談若提供工程及製程例，先問新人會拿到哪些資料。參與設計的人能不能接封裝約束、元件表示及測試回件；負責製程的人能不能看到指示版本、班表、批次回查及閉環。在適當受監督下有機會接重要成果，和負責裝載、遞送或登錄的工作強度及能力發展不同。\n\n要比較報酬，還要核是否需進潔淨空間、配合設備開放或做試量產支援。工作有些含夜班及交接費，有些給其他專案條件，拿到書面規則後再換算同一期。對入行新人，培訓是否付費及能否回看經核件的結果也很重要。避免將統計分位、廠內的職務和個人起薪放在一個欄內。\n\n轉職時把已有的電子或機械、資料驗證、製程和受規範作業分開。工程側可能需要補系統和封裝設計，技術員那側要補如何寫、讀、留經授權的流程紀錄。紙面作品展示如何取得正確版次、如何問有權人，充分即可，不需要展示相關設備用法或實做工藝。\n\n如果交付廠內報告，要看哪位是工程複核、哪位管核定製程與後續班表。工程端可列樣品、量測時間和不相同的封裝，生產端則列最新作業單、批號和仍須處理的結果。一次跨班交接要把已核、待補、誰能覆核分開，不能將已收到工程附件寫成已允許繼續製程。準備作品能提出哪個欄會影響下一站、有哪份原件，已足以看責任，不必分享製程細節。",
      "roleAColumn": "微機電",
      "roleBColumn": "現場製程",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "對照元件需求、模型假設與測試結果。",
          "roleB": "核對已放行的製程流程與批號。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "微感測器的設計可交模型、試作版本與量測報告。工研院平臺提供試製到小量生產的合作例。",
          "roleB": "產線用批次、製程版次、機台狀態及檢查紀錄追查異常，依權責通報。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "驗證結論採有據的條件，變更按專案權責。",
          "roleB": "異常、維修和製程更改按不同授權。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交模型、試作紀錄及驗證結果。",
          "roleB": "交批次狀態和異常追查資料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "試作與量測須配合設備與時段。 新竹微機電晶圓廠的製程整合職缺列異常批次分析、試驗批追蹤及量產導入。這些是可拿作品或工作紀錄說明的任務。",
          "roleB": "排班、無塵室規範與現場支援影響出勤。 同一廠的固定班技術員職缺列無塵室生產與晶片目檢。公開月薪落在新臺幣 29,500–35,500 元，製程整合職缺載待遇面議。比聘書前可先分開本薪、班別、績效與留任獎金。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "說出哪一項資料支援哪個功能要求。",
          "roleB": "能把批次與有效版本配對。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "查工研院式試製合作與產品開發差異。",
          "roleB": "核技術員培訓、輪值及批次交接。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "新舊版各有不同的驗證狀態",
      "summary": "原版滿足文件要求，候選版仍缺驗證。",
      "triggerLabel": "版次落差：",
      "triggerBody": "新版要求的四項只齊三項。現場仍依核定的原版。",
      "triggerCaveat": "只查模擬紀錄，不上機、不進無塵室。",
      "rows": [
        {
          "stage": "驗證紀錄",
          "roleLabel": "微機電",
          "tone": "roleA",
          "verifiedFacts": "舊版查核齊。",
          "openGaps": "新版缺一項。",
          "actionAndApproval": "交工程複核人。"
        },
        {
          "stage": "批次交接",
          "roleLabel": "現場製程",
          "tone": "roleB",
          "verifiedFacts": "目前批次採原版。",
          "openGaps": "沒有核可的新版替代方案。",
          "actionAndApproval": "留原狀態再追簽核。"
        }
      ],
      "recoveryAcceptanceTitle": "驗收前可以查什麼",
      "recoveryAcceptanceCriteria": "寫出適用版次、證據缺項與核可者。",
      "defenseLayerNote": "單一檢查紀錄不能取代元件驗證或製程變更核准。"
    },
    "payAndCerts": {
      "title": "臺灣聘用條件與半導體輪班",
      "summary": "微機電開發和製程現場應核不同工時及職責。",
      "salaryHeading": "114 年職類別薪資調查",
      "salaryBody": "本地統計使用勞動部 114 年職類別薪資調查。下列查表結果只用於辨認可比的職類與雇用範圍。\n\n微機電職缺可問試作、量測與工程責任。製程技術員可問輪班、無塵室工作、訓練及津貼。 勞動部工業及服務業表 3 及製造業表 5「半導體製品產線作業人員」列，同為 106,376 名全時受僱者，114 年 7 月平均經常性薪資新臺幣 42,532 元、113 年平均全年薪資所得 83.6 萬元。寬職類不能當成半導體製程技術人員的精確職務；表中也未分列微系統工程師。\n\n比較聘用時將固定月薪、夜班輪值、加班和獎金用同一期間列出。",
      "certs": [
        {
          "name": "微系統與精微製造專題",
          "officialScope": "臺科大精微製造課程的跨校專題串連設計、微製程、材料及機電整合，並以成果發表呈現。",
          "workplaceBoundary": "這是可核對的工程學習路徑。職缺要求及實際負責的感測器、封裝或驗證範圍依雇主公告。",
          "verificationTips": "準備一份可說明設計變更與驗證依據的專題，確認應徵職缺看重哪一個環節。",
          "officialLinks": [
            {
              "label": "臺科大精微製造課程大綱",
              "href": "https://dss20.ntust.edu.tw/Edua/app/qry_linkoutline.aspx?courseno=ME5942701&semester=1141",
              "note": "查專案範圍與成果發表要求。"
            }
          ]
        },
        {
          "name": "半導體製程模組學程與廠內授權",
          "officialScope": "臺科大以半導體製程模組學程說明相關產業課程及訓練機會。",
          "workplaceBoundary": "學校課程可做求職準備。進廠後須按雇主規定確認場域訓練、設備操作和批次資料權限。",
          "verificationTips": "區分職缺接受的相關科系或學程、廠方安排的訓練，以及班別、權限和考核窗口。",
          "officialLinks": [
            {
              "label": "臺科大半導體製程模組學程資料",
              "href": "https://www.admission.ntust.edu.tw/var/file/52/1052/img/2878/302448301.pdf",
              "note": "見半導體課程及訓練安排。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談先核作息與工時",
      "interviewChecklistQuestions": [
        {
          "label": "微機電",
          "question": "試作或量測是否要配合夜間？"
        },
        {
          "label": "現場製程",
          "question": "輪班、夜班和訓練怎麼計入薪資？"
        }
      ]
    },
    "checklist": {
      "title": "比較工作在驗證還是量產",
      "summary": "先找一份可回查設計或批次的成果。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核元件需求",
          "summary": "說出哪一項資料支援哪個功能要求。",
          "interviewQuestions": [
            "是否要做模型、試作及樣品量測？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查批次",
          "summary": "能把批次與有效版本配對。",
          "interviewQuestions": [
            "批次異常要向誰交接？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "確認驗證",
          "summary": "查工研院式試製合作與產品開發差異。",
          "interviewQuestions": [
            "有哪些設備或專業窗口要協調？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "留現場紀錄",
          "summary": "核技術員培訓、輪值及批次交接。",
          "interviewQuestions": [
            "何時能被授權獨立工作？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "已量測的版本與排定上線版不同時誰核可？"
      ],
      "crossTrackNote": "跨工程及現場職位分別問元件和批次核可。",
      "offlinePrintHint": "可用去識別化的設計核對或產線紀錄面談。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 從版次紀錄找缺項",
      "summary": "用模擬文件說明誰能作決定。",
      "publicLinks": [
        {
          "label": "工研院微型感測器平臺",
          "href": "https://www.itri.org.tw/ListStyle.aspx?DisplayStyle=13_content&MmmID=1036233405427625204&SiteID=1&Trt_idx=6142",
          "note": "本地試製與小量生產案例，題面為模擬。"
        }
      ],
      "factSummary": "模擬批號 J3。A 版 09:10 收件，B 版 10:25 收件。A 版查四項，四項登記。B 版候選也查四項，只有三項，還沒核可。現批次採核定的 A 版。\n\n工程複核人確認 B 版驗證。批次負責人核可任何路線更改，技術員記現況及待查項。\n\n紙面版本表分四項：圖樣版次、量測回條、試製紀錄、評審紀錄。A 四項完整；B 有前三項，未附評審紀錄。批次卡上現行核定版仍是 A，缺改用 B 的簽認。工程件指出 B 缺哪份、由誰驗證，以及 A 的簽頁不能補 B；批次件列現行版、候選版、待查及核准人。原先簽頁均保留。本題不操作生產設備或提出實際路線變更，只核文件及權責。\n\n另有一頁書面資料核對卡，四項各有索引。A 路線簽認仍為本批現況，B 缺設計審查紀錄。設計端只交缺件和待評的候選版，技術端只登錄批次與當前核定版，保留未獲准的更動狀態。兩位權責人都收到各自的交接，才依書面結果更新流程。題面不涉及設備調整或製程參數。\n\n班上另附交班欄，記同一批號、現行版和候選版的最新收到時間。即使 B 的表有更新時間，也只表示有一份新資料，沒有改路線的簽認。紀錄 A 目前使用，B 各項依原件列是否收到，並轉給對應權責人，保持另行待核。",
      "taskA": {
        "title": "交一則證據清單",
        "instruction": "比較兩版各有幾項查核紀錄。寫 B 版少幾項紀錄及後續複核人。"
      },
      "taskB": {
        "title": "交目前版次",
        "instruction": "寫現行版本、新版狀態及核可更動的人。"
      },
      "rubricTitle": "微機電實例",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：列兩個版本。",
        "設計：正確辨識缺項。",
        "製程：寫現行版。",
        "製程：更動前等核可。"
      ],
      "sampleAnswerA": "A 4/4，B 3/4。新版少一項，由工程複核人確認。 B 缺評審紀錄。",
      "sampleAnswerB": "批號 J3 仍採 09:10 收件的 A 版。10:25 收件的 B 版欠一項驗證，未獲核定。等待工程複核與批次負責人核可。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "找相鄰微機電與製程工作",
      "summary": "依工作是查元件還是查批次比較。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看其他電子製造職務",
          "description": "辨認元件開發、產品驗證和產線作業。",
          "purposeHint": "用可查核的交件判斷。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存下改版和訓練提問",
          "description": "分開核驗證、技術作業及批次權責。",
          "purposeHint": "帶到面談。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "比較 IRC 與 RC 活動",
          "description": "試一份元件驗證或批次交接。",
          "purposeHint": "用具體工作了解偏好。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "找出輪班時的協作偏好",
          "description": "想想如何告知可能延期的同事。",
          "purposeHint": "追問支援和權責。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "微機電",
          "href": "/zh-TW/career/jobs/microsystems-engineers"
        },
        {
          "label": "現場製程",
          "href": "/zh-TW/career/jobs/semiconductor-processing-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "微機電系統工程師與製程技術員怎麼分？",
        "answer": "微機電設計及驗證元件。製程技術員依核定流程完成作業並保留批次及檢查證據。"
      },
      {
        "id": "question-2",
        "question": "有一份舊版檢查就能上新版嗎？",
        "answer": "先確認新版條件、證據和核可，不把舊版檢查直接視為新版驗證。"
      },
      {
        "id": "question-3",
        "question": "臺灣兩個職務如何比較聘用？",
        "answer": "用同一期間分列固定月薪、夜班津貼、加班、獎金與訓練工時。 把本薪、試製及輪班加給、訓練與獎金分開。依兩個職務實際責任，核對試製驗證、設計變更與審查、批次查核、異常交接及受監督資格是否進職等及調薪條件。只抄批次狀態、無權接觸追查的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "由現場工作轉工程會用到哪些能力？",
        "answer": "批次追蹤和異常說明可以延用。還要核元件設計、建模與驗證知識。"
      },
      {
        "id": "question-5",
        "question": "自動化能代替批次放行嗎？",
        "answer": "工具可整理資料、提示版次缺項。核可驗證和批次變更仍由權責人負責。"
      },
      {
        "id": "role-work-in-practice-1",
        "question": "微機電設計與半導體技術人員，如何看交件是研究還是量產？",
        "answer": "設計端提出元件、應用和驗證工作的需求，整理圖樣、驗證及評審後的更動。半導體製程技術工作則要確認這一批目前使用哪份核定記錄、交班要留下哪些狀態，遇到新版本時誰可核准變更。即使工作地點都是廠區，日常交件也可能是設計證據、製程移交或例外記錄。讀職缺時先確認負責的是元件設計與驗證、產線的證據與品質狀態，還是支援兩者。可以問用人單位會如何安排覆核，從版次和批次的不同知道工作成果如何被重查。"
      },
      {
        "id": "role-work-in-practice-2",
        "question": "交班、試製和職等，哪一項要分開談？",
        "answer": "試製或驗證可能隨研發排程變更，技術端則可能有固定輪班或不同站點的支援。把書面本薪、輪班、津貼、受訓及加班先分欄，依同樣期間和職等比較實際有薪工時。設計職可問需不需要做驗證規劃和版本變更說明；技術職可問何時能獨立記錄批次狀態、怎麼交班及由誰處理異常。若作品要用紙上材料，設計版與批次版分開保留，確定已知與待查，其他交給有權負責的人。這樣也能說明是否要多補資料管理、品質或工程溝通能力。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣微機電和製程工作來源",
        "links": [
          {
            "label": "工研院微型感測器平臺",
            "href": "https://www.itri.org.tw/ListStyle.aspx?DisplayStyle=13_content&MmmID=1036233405427625204&SiteID=1&Trt_idx=6142",
            "note": "本地試製與小量生產案例，題面為模擬。"
          },
          {
            "label": "台積公司職涯入口",
            "href": "https://www.tsmc.com/static/chinese/careers/index.htm",
            "note": "本地雇主入口，依各職缺核條件。"
          },
          {
            "label": "半導體製程職務活動",
            "href": "https://www.onetonline.org/link/summary/51-9141.00#Tasks",
            "note": "同語舊稿美國職務參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "114 年職類別薪資調查",
        "links": [
          {
            "label": "勞動部職類別薪資調查報告",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "職類市場背景，未用於精確雙職薪資。"
          }
        ]
      },
      {
        "id": "tw-salary-table-boundary",
        "title": "勞動部職類薪資原表與適用範圍",
        "links": [
          {
            "label": "表 3 工業及服務業職類統計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
          },
          {
            "label": "表 5 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435005.ods"
          }
        ]
      },
      {
        "id": "hsinchu-mems-paired-hiring",
        "title": "新竹同一廠的研發與技術職缺",
        "links": [
          {
            "label": "亞太優勢微系統｜職缺與給付條件",
            "href": "https://www.104.com.tw/company/wj5mha0",
            "note": "雇主刊登。固定日班技術員與製程整合工程師各有工作說明及不同薪資揭露方式。"
          },
          {
            "label": "亞太優勢微系統｜職涯介紹",
            "href": "https://www.apmsinc.com/contact/join",
            "note": "雇主自述以微機電研發與量產為業務，搭配個別職缺使用。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "search-marketing-strategists-vs-video-game-designers",
    "locale": "zh",
    "title": "搜索营销策略师 vs 游戏设计师：问用户进入前后谁负责",
    "description": "搜索营销策略师辨识需求、呈现内容并核访问如何转成行动。游戏设计师做规则、目标与反馈，并用试玩观察改玩法。试玩少有人完成时，要分别看入场和关卡证据。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "试玩页来了许多访客，真正开始的人不少，走到最后的人却很少。搜索营销策略师核入口吸引的是谁、承诺了什么；游戏设计师回看玩家在哪个规则或关卡停下。两边先对齐人数分母再决定改哪处。",
      "roleA": {
        "badgeTitle": "搜索营销策略师",
        "riasecLabel": "霍兰德 前三维 ECI",
        "aliases": "搜索线",
        "keywords": "搜索意图、内容承接、效果记录"
      },
      "roleB": {
        "badgeTitle": "游戏设计师",
        "riasecLabel": "霍兰德 前三维 AIE · 档案码 AI",
        "aliases": "玩法线",
        "keywords": "关卡、规则、试玩回馈"
      },
      "interviewBoundaryTitle": "问用户进入前后谁负责",
      "interviewBoundaryQuestions": [
        "谁能改搜索页承诺和指标定义？",
        "谁批准新规则进入试玩？",
        "暂时有差值时，团队会补什么数据？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECI 与 AI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "从搜索访问到试玩关卡",
      "summary": "营销侧提供搜索意图、页面内容和入场记录。",
      "ariaLabel": "搜索线 / 玩法线",
      "leftZoneTitle": "搜索线",
      "leftSteps": [
        {
          "title": "识别查询",
          "detail": "读查询、页面和效果定义。"
        },
        {
          "title": "写承接方案",
          "detail": "规划搜索承接，核访问及试玩入口的转化。"
        },
        {
          "title": "交效果说明",
          "detail": "交策略简报、指标口径和复盘。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "试玩反馈给上线负责人",
        "line1": "游戏侧说明当时规则及观察到的步骤。",
        "line2": "由上线负责人决定改宣传或玩法。"
      },
      "lowerBridge": {
        "title": "搜索交试玩",
        "line1": "先看各方使用的指标取数范围。",
        "line2": "不混用访问人数与开始人数。"
      },
      "rightZoneTitle": "玩法线",
      "rightSteps": [
        {
          "title": "定义玩家目标",
          "detail": "看玩家目标及应尝试的行为。"
        },
        {
          "title": "测试规则",
          "detail": "做规则、流程或关卡，根据观察修订。"
        },
        {
          "title": "调整关卡",
          "detail": "交设计稿、原型及试玩观察。"
        }
      ]
    },
    "matrix": {
      "title": "试玩之前的发现与试玩中的体验",
      "summary": "从搜索访问到试玩关卡\n\n两岗都看使用者行为，先核要改变的是什么。搜索营销看查询、页面匹配、可见性、点击和采用的归因区间；游戏设计看规则、任务反馈、玩家选项及版本约束。一条推广记录可帮助解释有人从哪里进站，不能替代游戏内目标和阻力的证据。试玩反馈也不能当成搜索曝光或广告被看见的结果。\n\n做作品时尽量留下下一位可以判断的内容。营销方可以用公开或模拟的查询表、页面结构和目标说明解释一个变化；游戏方可用纸面规则、玩家输入记录和可重做的试玩测试区分原来设想和实际结果。实测如果有限，就按样本限制说明。两个角色各指定一个有权调整的人，别用数字变化直接代替批准。\n\n有些岗位需要做活动和数据报告，有些岗位会跟进内容发布、渠道费用和合作方。有的游戏设计要负责玩法系统，有的主要负责规则说明、关卡配置或运营沟通。求人了解团队实际落地会先看两份定稿：一份说明搜索意图与页面要做的调整，另一份明确玩家目标和这版的关闭条件。\n\n日常工时从实际排程看。推广端有可能配合投放、上线或页面审核，游戏侧有版本冻结和验证。把日常、活动、版本和额外协作拆开看，用同一时期比较固定薪酬、预算奖金、加班、授权和培训。只搬运词表、发素材或重复摆关卡，和按数据或试玩记录决定未来方案的岗位，累积能力不同。\n\n若想从搜索分析转去游戏设计，学习从用户行为或反馈提出可验证的假说，并练规则和状态表达。反向可练关键词与搜索意图的分类、页面路径和归因范围，不把游戏留存等同于自然搜索增长。面试可以讲一个有依据却未授权的替代方案，再说明你会交给哪位评审和值得等待的观察。\n\n可以用网站页面与游戏教程比较反馈。查到许多人在一个查询条件点击页面，搜索侧还须区分曝光、位置、点击和转化分别用什么时间及页面。游戏侧如果一批测试者没有继续，先核版本和提示，观察失败出在哪个动作，而不是把进站行为套用为游戏规则已经理解。两方的变化归因都需有经过审核的对照及范围。\n\n搜索营销可以与编辑、产品、开发沟通，交付词与页的匹配、变化记录及可能验证的下一步。游戏设计可能和美术、程序及制作团队沟通，交付规则、等级、选项及可检视的结果。两个岗位的报告不直接替有权人员批准预算或上线。在面试中给一个可审的备选方案，说明你能确认、只能建议与必须取得审批的差异。\n\n阅读工作说明时，选一项现有内容或玩法修改问新人直到何处。营销是整理平台数据还是参与页面与素材的调整，设计是搭关卡还是负责规则及试玩标准。熟用分析平台和编辑器有价值，但需要展示工具得出的结果怎样复核。想做更完整的工作，找可见结果、愿意一起回看失败案例与提供版本反馈的岗位。\n\n职业换向从同一条用户反馈核起。搜索方要检查反馈是否真实代表某个检索诉求，现有页面是否已回答，下一版能否以适合指标看变化；设计方要定位哪个动作、条件和反馈顺序和初衷不合，再用可对照状态说明改法。两边都可以在纸上推演，需要团队采纳时把原需求、依据与拟改留成两份。\n\n工资可按专案职责、固定时数与实际版本节奏拆。不同角色可能有广告预算、设计目标或版本交付的奖金，但不能把改版前后的流量、付费额或总收入写成个人提成。查适用地点、职级、工时补偿及试用限制。若需要自费资料、测试人员或插件，另写预算与必要性，再考虑这份技术成长是否支持下一步。\n\n想用作品证明判断，不必分享雇主账号或项目。可把一份公开查询列表写成问题、受众、页面交付及观察计划，再把一份自制的游戏场景写成用户选择和规则变化。若给出数字，写数据由谁收、属于哪版及时间。邀请一个有权评阅的人留下结果，使判断可复查，不依自己对广告或游戏风格的印象。\n\n若需要同时给产品与内容团队一份结论，请先标明哪个指标有效、哪个学习目标或用户群仍待验证。",
      "roleAColumn": "搜索线",
      "roleBColumn": "玩法线",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "读查询、页面和效果定义。",
          "roleB": "看玩家目标及应尝试的行为。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "把查询意图、网页和指标整理进内容承接简报。技术搜索侧另用站点抓取及索引报告核查。",
          "roleB": "游戏企划交设计文档、纸面或引擎原型及试玩记录，关卡、系统和叙事可能分给不同人员。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "可见数据及发布权限取决于机构。",
          "roleB": "调整提案需按项目评审确认。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交策略简报、指标口径和复盘。",
          "roleB": "交设计稿、原型及试玩观察。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "搜索表现和上线排期会影响节奏。 四川大学就业网刊载的成都海艺互娱 SEO 实习明确要求关键词研究、自然流量报告和页面优化。这是出海内容产品样本，可据招聘原文核交件范围。",
          "roleB": "测试准备与多轮修改会占工时。 游戏策划招募即便也谈数据，作品仍应给关卡、规则或试玩观察；网站优化报告单独作为搜索岗位材料。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能说清一个指标用了什么分母。",
          "roleB": "能指出玩家在哪个步骤遇到什么。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "核指标权限及工作是内容还是投放。",
          "roleB": "核关卡、系统和试玩各占多少。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "访问多，试玩的两个指标怎么解读",
      "summary": "试玩入口有人来，但到达检查点的记录有限。",
      "triggerLabel": "两个阶段：",
      "triggerBody": "记录覆盖同一天的访问、开始和到检查点。没有渠道或退出原因。",
      "triggerCaveat": "用虚拟人数和纸面试玩记录，不接后台。",
      "rows": [
        {
          "stage": "获客观察",
          "roleLabel": "搜索线",
          "tone": "roleA",
          "verifiedFacts": "已知访问与开始。",
          "openGaps": "各渠道贡献不明。",
          "actionAndApproval": "给分母正确的开始比例。"
        },
        {
          "stage": "关卡观察",
          "roleLabel": "玩法线",
          "tone": "roleB",
          "verifiedFacts": "已知到检查点人数。",
          "openGaps": "为何中止还未知。",
          "actionAndApproval": "提可观察的下一项。"
        }
      ],
      "recoveryAcceptanceTitle": "复核前保持边界",
      "recoveryAcceptanceCriteria": "说明指标分母、未知原因及谁决定变更。",
      "defenseLayerNote": "比例定位下一步核查，不能证明搜索渠道或某条规则是原因。"
    },
    "payAndCerts": {
      "title": "两个行业背景和实际计薪",
      "summary": "岗位未有独立工资分布，避免拿行业替代。",
      "salaryHeading": "2025 年信息服务与文化娱乐业",
      "salaryBody": "国家统计局中国大陆 2025 年信息传输、软件和信息技术服务业年平均为城镇非私营单位人民币 248,752 元、私营 128,166 元；文化、体育和娱乐业对应为 129,447 元、64,015 元。\n\n它们是两组行业和单位统计，分别适用于其实际雇主范围，不能当岗位薪资差。\n\n谈实际报价时核固定收入、营销目标或版本绩效、赶版工时以及外包交付，按相同周期比较。",
      "certs": [
        {
          "name": "电子商务专业训练与搜索投放",
          "officialScope": "教育部高等职业教育电子商务专业教学标准可用于核对专业课程和人才培养方向。",
          "workplaceBoundary": "课程和投放账户权限分别核实。搜索营销作品要能解释搜索词、预算和转化口径，客户账户仍由授权人分配。",
          "verificationTips": "准备使用自有或公开数据的报告，并问岗位的预算审批和发布范围。",
          "officialLinks": [
            {
              "label": "教育部电子商务专业教学标准",
              "href": "https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/zyjyycrjys/zyjygjjxbztx/17zt06_bznr/bznr_zyjyzyjxbz/gdzyjy_zk/zk_cjsmdl/cjsmdl_dzswl/202502/P020250207542604495307.pdf",
              "note": "见培养目标及专业课程。"
            }
          ]
        },
        {
          "name": "数字媒体专业训练与游戏策划",
          "officialScope": "教育部高职本科文化艺术大类专业简介可作为数字媒介相关专业的培养参考。腾讯系统策划招聘示例另列项目和岗位要求。",
          "workplaceBoundary": "专业方向提供作品准备线索。策划岗位的规则提案、玩法验证与版本核可，按项目团队分工。",
          "verificationTips": "拿一组玩法规则、测试反馈和修改前后对照，询问招聘方更看重系统、数值还是关卡方向。",
          "officialLinks": [
            {
              "label": "教育部高职本科文化艺术大类专业简介",
              "href": "https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/zyjyycrjys/zyjygjjxbztx/17zt06_bznr/bznr_zdzyxxzyml/gaozhiben/wenhua/202209/P020220905588984413087.pdf",
              "note": "查课程、技术能力和职业面向。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "用同一工时基准谈条件",
      "interviewChecklistQuestions": [
        {
          "label": "搜索线",
          "question": "自然搜索、投放和内容维护分别如何计绩效？"
        },
        {
          "label": "玩法线",
          "question": "试玩赶版本时的修改如何计时？"
        }
      ]
    },
    "checklist": {
      "title": "挑一份你想持续交的作品",
      "summary": "比较承接搜索需求和设计玩法这两类产出。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "识别查询",
          "summary": "能说清一个指标用了什么分母。",
          "interviewQuestions": [
            "谁能改搜索页承诺和指标定义？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "定义玩家目标",
          "summary": "能指出玩家在哪个步骤遇到什么。",
          "interviewQuestions": [
            "谁批准新规则进入试玩？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "写承接方案",
          "summary": "核指标权限及工作是内容还是投放。",
          "interviewQuestions": [
            "主要负责内容、投放还是报表？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "测试规则",
          "summary": "核关卡、系统和试玩各占多少。",
          "interviewQuestions": [
            "谁组织测试与版本验收？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "暂时有差值时，团队会补什么数据？"
      ],
      "crossTrackNote": "兼任时需找有权批准内容及改版的人。",
      "offlinePrintHint": "带去标识的搜索简报或纸面关卡说明。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 试玩到了哪一步",
      "summary": "按同一天的虚拟计数做两份短结论。",
      "publicLinks": [
        {
          "label": "百度搜索资源平台公开流量与关键词手册",
          "href": "https://ziyuan.baidu.com/college/courseinfo?id=1988&page=7",
          "note": "访客入口与搜索点击口径不同。仅参考文档，不需实际平台数据。"
        },
        {
          "label": "Unity 游戏分析的事件与关卡记录",
          "href": "https://docs.unity.com/en-us/analytics/events/events",
          "note": "事件可记录开始和完成。纸面只用给出的模拟日和分母。"
        }
      ],
      "factSummary": "模拟 G9。观察日为 11 月 4 日，落地页 L2、试玩 D3。当天 120 位落地页访客、其中 36 位启动试玩，启动者中 18 位到检查点。没有不同来源的分列，也未记退出原因。\n\n营销按访客算启动，设计按启动者算到达。营销给获客说明，设计提下轮记录项。上线负责人决定改宣传或游戏。\n\n模拟报表保留页面版次、试玩版次和观察日。落地页访问按题面同日去重；启动是实际打开试玩，不是点了广告；到达检查点只在已启动者中计，不把所有页面访客当分母。没有来源明细也没有每个人退出时点，不能把比率变化归因于某种宣传或具体关卡。行销交页面到启动，设计交启动后到达，并提出一条下一轮可记录的指标：以同一试玩版记录到或未到检查点的退出状态。两份交件等待负责人判断，不擅改页面或关卡。\n\n交件栏留实际观察期、起始页面与试玩版次。两个比率使用不同人群，说明图不能画成同一段的转化率。记录谁可批准下一轮新增观测项，别把尚未采集的退出原因写进报告。\n\n对两张结果单分别留分母、版次和用途。指标解释据已有资料写，拟新增的观察等负责人核准。",
      "taskA": {
        "title": "交访客比例",
        "instruction": "算启动率并说明不能归因什么。"
      },
      "taskB": {
        "title": "交关卡比例",
        "instruction": "算到达比例，提可复核的下一项观察和变更决定人。"
      },
      "rubricTitle": "搜索营销参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：同一天。",
        "营销：启动除访客。",
        "设计：到达除启动。",
        "设计：给下一步观察和决策权。"
      ],
      "sampleAnswerA": "按 G9 的 11 月 4 日记录（落地页 L2、试玩 D3），36/120＝30%。无法判断哪个渠道贡献。把结果交上线负责人。",
      "sampleAnswerB": "按 G9 的 11 月 4 日记录（落地页 L2、试玩 D3），18/36＝50%。可记录在何步骤中止，保留待查原因。上线负责人决定变更。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "从发现和试玩比较工作",
      "summary": "核岗位主交简报还是游戏原型。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "找相邻的内容与游戏岗位",
          "description": "看搜索策略、玩法设计或用户研究的责任。",
          "purposeHint": "按实际作品判断。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "存一项分段指标问题",
          "description": "把来访、启动与到达分开。",
          "purposeHint": "面试了解数据权限。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "试 ECI 和 AI 的活动",
          "description": "做简单需求说明或画纸面关卡。",
          "purposeHint": "选更想多做的活动。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "探发布期的协作方式",
          "description": "想想如何说清观察和猜测。",
          "purposeHint": "再核实际流程。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "搜索线",
          "href": "/zh/career/jobs/search-marketing-strategists"
        },
        {
          "label": "玩法线",
          "href": "/zh/career/jobs/video-game-designers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "搜索营销策略和游戏设计的核心差别是什么？",
        "answer": "营销负责让目标用户找到内容及核进入表现。游戏设计负责玩法、目标、反馈及试玩后的迭代。"
      },
      {
        "id": "question-2",
        "question": "启动少证明搜索内容不准吗？",
        "answer": "先看开端是来源、页面还是启动阶段。数字只定位要补的证据。"
      },
      {
        "id": "question-3",
        "question": "行业工资能直接算两岗差吗？",
        "answer": "只能看雇主行业背景。对比具体岗位要按相同工时列固定给付、绩效及赶版安排。 看书面聘书时，把底薪、流量目标奖金、里程碑、赶版加班分列。可以逐项核查查询分析、落地页验证和渠道责任，以及玩法迭代、版本验收与埋点口径是否列入职责、评审和调薪书面条款。只更新报表或抄关卡表、没有验证反馈的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "两类作品集各放什么？",
        "answer": "营销可用百度营销公开的搜索词报告做纸面样例，写清目标、搜索词、落地页和转化指标。游戏设计可放纸面关卡、试玩观察和修改理由。腾讯一份系统策划招聘把规则表、玩法体验、跨组协作及数据反馈写在一起；用它核岗位交件，无需照搬该岗位的经验年限。"
      },
      {
        "id": "question-5",
        "question": "工具能替代玩法确认吗？",
        "answer": "工具可以汇总指标或整理试玩记录。玩法试验及发布仍由实际负责人决定。"
      },
      {
        "id": "role-work-in-practice-1",
        "question": "同样有点击和启动数据，为什么两岗的解释会不同？",
        "answer": "搜索营销主要负责获取用户、理解搜索意图、内容与落地页、衡量渠道或转化。游戏设计主要负责玩法目标、规则、关卡、体验反馈和下一版的测试。若都看试玩，营销关注哪些人从哪个入口来到页面、产生何种动作，设计关注已进入的人在哪一段卡住及怎样比较后续版本。页面访客、启动者和到达节点不是同一个分母。面谈可拿一份纸面运行表，写每个指标描述谁、哪个时间段及还缺什么记录，再问哪个角色可以改页面或玩法。不能使用合计变化给某个宣传渠道或关卡问题下定因。"
      },
      {
        "id": "role-work-in-practice-2",
        "question": "怎样辨认正在积累决策能力，而不只是报告数据？",
        "answer": "第一项可核是你能否提出并验证一个改动。营销可以解释搜索词、页面承接、用户访问和行动之间的关系，给出针对受众的报告并检查改版。设计可以定义目标体验、记录关卡规则、组织纸面或模型测试、收反馈再提调整。两条线都有可能只转交日报或整理任务序号，要问谁可以批准方案、谁可以选择后续观测和谁负责阅核。待遇对比先折保证薪酬和有薪工时，投放目标、流量奖励、项目节点和上线工时另计。作品只用公开或纸面场景，不用任何账户数据。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-local-work-originals",
        "title": "大陆投放工具、游戏岗位与培养原件",
        "links": [
          {
            "label": "百度营销：搜索词报告",
            "href": "https://yingxiao.baidu.com/new/home/product/details?castk=LTE%3D&id=7934&ly=author_articles_m",
            "note": "平台原文支持关键词、搜索词和转化指标的区分。"
          },
          {
            "label": "教育部：电子商务专业教学标准",
            "href": "https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/zyjyycrjys/zyjygjjxbztx/17zt06_bznr/bznr_zyjyzyjxbz/gdzyjy_zk/zk_cjsmdl/cjsmdl_dzswl/202502/P020250207542604495307.pdf",
            "note": "搜索渠道、推广执行和数据分析的培训背景。"
          },
          {
            "label": "腾讯：深圳系统策划岗位样本",
            "href": "https://careers.tencent.com/jobdesc.html?postId=1942052496046424064",
            "note": "查规则表、目标成长、游戏数据和迭代；只代表该雇主岗位。"
          },
          {
            "label": "教育部：高等职业教育本科文化艺术大类专业简介",
            "href": "https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/zyjyycrjys/zyjygjjxbztx/17zt06_bznr/bznr_zdzyxxzyml/gaozhiben/wenhua/202209/P020220905588984413087.pdf",
            "note": "分开游戏策划、资产、开发和运营等训练去向。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "搜索营销与游戏设计工作参照",
        "links": [
          {
            "label": "搜索营销职业任务",
            "href": "https://www.onetonline.org/link/summary/13-1161.01#Tasks",
            "note": "同语旧稿美国任务参照，以下是模拟。"
          },
          {
            "label": "游戏设计职业任务",
            "href": "https://www.onetonline.org/link/summary/15-1255.01#Tasks",
            "note": "同语旧稿美国任务参照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年信息服务与文化娱乐业",
        "links": [
          {
            "label": "国家统计局 2025 行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按行业及城镇单位性质核对。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆游戏招聘样本",
        "links": [
          {
            "label": "腾讯游戏 2026 实习招聘简章",
            "href": "https://career.cuhk.edu.cn/attachment/careercuhk/ueditor/file/20260424/7328_20260424%20%E8%85%BE%E8%AE%AFIEG%E4%BA%92%E5%8A%A8%E5%A8%B1%E4%B9%90%E4%BA%8B%E4%B8%9A%E7%BE%A43.pdf",
            "note": "雇主简章分别列市场营销和游戏策划，后者包括关卡、数值、系统等方向。营销岗位是否做自然搜索，应逐则看工作说明。"
          }
        ]
      },
      {
        "id": "search-side-work-reference",
        "title": "成都搜索岗位原刊",
        "links": [
          {
            "label": "四川大学就业网｜海艺互娱 SEO 实习",
            "href": "https://jy.scu.edu.cn/index/index/employjobdetail.html?data=MDAwMDAwMDAwMJG6n3_Ed6imi4qQtLh4Y96KubbWspzddricp9CWi5qikaeWacSdqLqGfaK2w4iil5C4zNbGiL-E",
            "note": "用人单位刊载。核岗位职责第 2–3 项的自然流量、关键词和页面数据。只取任务证据。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "search-marketing-strategists-vs-video-game-designers",
    "locale": "en",
    "title": "Search marketing strategists vs. Video game designers: Who owns discovery and who owns play?",
    "description": "A search marketing strategist makes it easier for the right searchers to find an offer and measures what they do next. A game designer builds rules, goals and feedback that shape play. A demo with many starts and few completions might need changes in either place, so trace both measures before changing the story or the level.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A demo attracts visitors and plenty start it, but few reach the end. The search marketing strategist checks who arrived and what the listing promised; the game designer checks where players stopped and what rules they met. Align the denominators before deciding which part needs work.",
      "roleA": {
        "badgeTitle": "Search marketing strategists",
        "riasecLabel": "Holland top 3 ECI",
        "aliases": "Acquisition",
        "keywords": "Search intent, campaign measurement, discovery"
      },
      "roleB": {
        "badgeTitle": "Video game designers",
        "riasecLabel": "Holland top 3 AIE · profile code AI",
        "aliases": "Game design",
        "keywords": "Mechanics, player goals and playtest evidence"
      },
      "interviewBoundaryTitle": "Who owns discovery and who owns play?",
      "interviewBoundaryQuestions": [
        "Who can change a campaign promise or reporting definition?",
        "Who decides whether a rule revision is fit for the demo?",
        "What evidence would trigger another playtest?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECI and AI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "A search result and a game rule",
      "summary": "The campaign note explains where people came from and the promise they saw.",
      "ariaLabel": "Acquisition / Game design",
      "leftZoneTitle": "Acquisition",
      "leftSteps": [
        {
          "title": "Read search intent",
          "detail": "Read query intent, page content and metric definitions."
        },
        {
          "title": "Plan discovery",
          "detail": "Plan how the offer appears in search and how to evaluate visits and starts."
        },
        {
          "title": "Report starts",
          "detail": "Deliver a campaign brief, measurement plan and findings with caveats."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Play evidence back to launch",
        "line1": "The design team explains the in-game point where a pattern was observed.",
        "line2": "The launch owner decides whether the evidence supports a change to messaging or the demo."
      },
      "lowerBridge": {
        "title": "Search to play",
        "line1": "Use the advertised goal and observed starts for acquisition reporting.",
        "line2": "Keep discovery and in-game events separate."
      },
      "rightZoneTitle": "Game design",
      "rightSteps": [
        {
          "title": "Set the goal",
          "detail": "Read the game objective and the expected player actions."
        },
        {
          "title": "Test a mechanic",
          "detail": "Design rules, levels or feedback and use playtests to revise them."
        },
        {
          "title": "Revise the level",
          "detail": "Deliver a game design note, a prototype or test results."
        }
      ]
    },
    "matrix": {
      "title": "Before the demo and inside the demo",
      "summary": "A search result and a game rule\n\nA Redmond, Washington design posting centers on playtesting and iteration. A Los Angeles, California design posting illustrates design leadership. A Palo Alto, California growth posting shows the separate work of attracting an audience. Compare duties and hiring level before comparing offers. A search strategist and a game designer can both use evidence about user behavior, but they own different questions. The search role can trace a query to an intended page and a documented observation period, then identify a plausible change to the campaign or site. The design role can trace a player action to a rule and a version, then explain why the experience may need another test. A traffic estimate alone does not show that a player understood a rule or that an in-game outcome was caused by a particular design.\n\nA portfolio may show both kinds of review without proprietary data or service access. A search sample might state the query intent, the chosen page, the observation dates and what result the data does not prove. A game sample might use an original paper prototype, a state table and notes from an authorized test, with decisions still awaiting the lead. In both, preserve the old and proposed versions. Avoid promising volumes, commercial success or an improved player outcome from a one-off example.\n\nAsk how the next decision is made at the destination team. A marketing opening can be responsible for drafting content briefs, query research, coordination and reading reports. It may leave page updates or media budget approvals with others. A design opening can work from a brief, own rules or levels, and send evidence to product and production reviewers. Some jobs combine aspects of both. A job concentrated on export, formatting or maintaining a queue gives less exposure to the assumptions that will govern the next iteration.\n\nCompare calendars and written offer terms. A campaign may have planned reporting weeks and a series of updates, while a game has research, a revision cycle and version reviews. Employers can have different rules on late changes and paid hours. Ask what triggers any variable pay, whether release-related hours or playtest facilitation are covered, and which skills let junior staff take greater ownership. Media spending and product revenue do not determine an individual pay rate.\n\nTransfer skills deliberately. Search experience can bring a habit of checking the intended audience and the basis of a reported change. A game design task will also require precise rules, inputs, states and success conditions. Game research brings experience explaining why a user might struggle within an experience. Moving to search calls for learning how queries and pages relate and how a review treats time, exposure and attribution. Ask for a newcomer assignment with a real feedback point.\n\nTry a content revision and a tutorial revision side by side. For the content revision, identify the query, the indicated need, the existing page, and a measure observed in an agreed time and market. For the tutorial, identify the first player decision, the intended rule and an observable result within the current build. Traffic and play behavior belong to different systems. Neither one demonstrates a causal change without the evidence needed for the comparison.\n\nAsk what the person reviewing your first work can change. Marketing may send a brief to an editor, media buyer or approved publisher. Design may send a rule change to a design lead, engineers or release owner. Trace the first decision after your note and any later review. Entry roles can build transferable communication and evidence skills if you see why a suggestion was used or returned. If a posting is mainly exporting results or implementing fixed tasks, learning independently may need more time.\n\nCompare realistic working conditions in both offers. A search role may include campaign dates and written access to a reporting tool. A game role may include prototype reviews, internal test windows, version scheduling and closing reports. Ask who coordinates a late request, which extra work is paid, whether training is supported and where responsibilities overlap. Do not assume that a large client budget or a successful title means higher personal pay; use guaranteed compensation and the contract’s actual terms.\n\nAn interview sample can use a public result and an original paper game. Include the source and scope of evidence, an alternative explanation and an owner for any decision. This lets the interviewer assess whether your analysis can be used by a reader. It communicates transferable skills without relying on a private customer account or unpublished studio work. When data are limited, describe a single specific next check rather than claiming more than a small sample shows.",
      "roleAColumn": "Acquisition",
      "roleBColumn": "Game design",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Read query intent, page content and metric definitions.",
          "roleB": "Read the game objective and the expected player actions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Technical SEO and editorial teams read search query or indexing records and define a metric within one reporting window. An authorized Search Console or GA4 report supports a brief.",
          "roleB": "A studio may use a game design document, paper level or engine prototype in Unity or Unreal, then use playtest findings and a bug tracker to propose changes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Access and publishing permissions are delegated separately.",
          "roleB": "Design proposes changes, then the assigned owner approves the release.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver a campaign brief, measurement plan and findings with caveats.",
          "roleB": "Deliver a game design note, a prototype or test results.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Search changes and reporting cadence can shift priorities. A web search report and a storefront visibility report need separate labels. Roblox’s creator documentation, for example, describes its own search and recommendations. Their impressions are not Google organic visits.",
          "roleB": "Iterations may cluster before testing milestones. In that platform example, the metadata has to match the game. A misleading thumbnail can hurt discovery without telling you which mechanic needs a redesign. Keep the acquisition evidence separate from play feedback.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Distinguish an observed rate from an explanation for it.",
          "roleB": "Describe what the player did, where and under which rule.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask whether the role owns organic search, paid acquisition or launch reporting.",
          "roleB": "Ask whether rule design, economy, narrative or playtesting is the main assignment.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One demo has starts and a checkpoint problem",
      "summary": "A demo has visits, starts and a measured level milestone.",
      "triggerLabel": "Uneven progress: ",
      "triggerBody": "A team wants to know whether fewer players are arriving or whether they stop after starting.",
      "triggerCaveat": "Use practice counts and a paper-level log. No campaign or game system access is required.",
      "rows": [
        {
          "stage": "Search",
          "roleLabel": "Acquisition",
          "tone": "roleA",
          "verifiedFacts": "Visits and starts are recorded.",
          "openGaps": "No source-by-source split is supplied.",
          "actionAndApproval": "Report the observed progression and keep attribution open."
        },
        {
          "stage": "Playtest",
          "roleLabel": "Game design",
          "tone": "roleB",
          "verifiedFacts": "The demo has a recorded checkpoint count.",
          "openGaps": "The playtest note does not establish why people stop.",
          "actionAndApproval": "Propose a focused review and label the uncertainty."
        }
      ],
      "recoveryAcceptanceTitle": "Check separate measures",
      "recoveryAcceptanceCriteria": "Specify the denominator, what the evidence suggests and who can approve a change.",
      "defenseLayerNote": "A ratio can show where to look. It does not itself show causation or justify a release."
    },
    "payAndCerts": {
      "title": "Two U.S. parent occupation wage benchmarks",
      "summary": "National estimates here are proxies for the specialties.",
      "salaryHeading": "May 2025 OEWS national parent series",
      "salaryBody": "For May 2025 U.S. OEWS annual employee estimates, O*NET points search marketing to Market Research Analysts and Marketing Specialists (SOC 13-1161), national employee annual median $78,760. The web and digital interface design parent category (15-1255) is $104,000. Game design does not have an independent wage estimate in these sources. Neither parent series should be treated as the specialty's pay. National annual wages at P10, P25, P50, P75 and P90, in that order. Market research analysts and marketing specialists parent group: $43,390, $58,350, $78,760, $108,310, $155,480. Web and digital interface designers parent occupation: $53,750, $73,290, $104,000, $158,820, $201,550. Both parent distributions measure straight-time gross employee wages and exclude self-employment, overtime premiums and employer benefit costs. The marketing parent P75 ($108,310) exceeds the web and interface parent median ($104,000). That overlap tells readers about the two parent groups only.\n\nThe May 2025 annual median for the 13-1161 parent group in New York is $98,580. The corresponding California figure for the 15-1255 parent group is $136,110. These two estimates differ in both state and occupation scope. Use each as local parent-group context. Compare a real offer by role ownership, base pay, bonuses, deadlines and work hours. The scope differs between a campaign, a studio release and a freelance project.\n\nPlatform access, portfolio evidence and organizational approval matter separately from qualifications. OEWS excludes overtime premiums and employer-paid benefits. If launch or release work changes paid hours, use the employer’s written terms for that calculation.",
      "certs": [
        {
          "name": "Google Ads Search certification",
          "officialScope": "Skillshop publishes a Google Ads Search learning path and assessment for the advertising platform.",
          "workplaceBoundary": "This optional credential covers a platform. Client-account permissions, budget approval and substantiation of claims about campaign results remain separate.",
          "verificationTips": "Ask whether the job emphasizes paid search, organic search, or both. Use a campaign work sample you are allowed to share.",
          "officialLinks": [
            {
              "label": "Google Skillshop Search learning path",
              "href": "https://support.google.com/google-ads/answer/7539883",
              "note": "See Search training and certification."
            }
          ]
        },
        {
          "name": "Unity Game Developer certification",
          "officialScope": "Unity lists its Certified Associate: Game Developer exam as a way to show core skills with its engine.",
          "workplaceBoundary": "This credential addresses an engine. A game design job may also ask for a playable prototype, decision log and testing evidence.",
          "verificationTips": "Ask which engine is used, how a feature is reviewed, and what part of the portfolio you should be able to explain or reproduce.",
          "officialLinks": [
            {
              "label": "Unity Certified Associate: Game Developer",
              "href": "https://unity.com/products/unity-certifications/associate-game-developer",
              "note": "See the audience and core Unity skills covered by the certification."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Compare offers on the same hours basis",
      "interviewChecklistQuestions": [
        {
          "label": "Acquisition",
          "question": "Is pay based on campaign scope, base and a bonus?"
        },
        {
          "label": "Game design",
          "question": "How do milestone revisions and testing affect hours?"
        }
      ]
    },
    "checklist": {
      "title": "Pick the work you want to test",
      "summary": "Compare optimizing discovery with designing a playable progression.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read search intent",
          "summary": "Distinguish an observed rate from an explanation for it.",
          "interviewQuestions": [
            "Who can change a campaign promise or reporting definition?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Set the goal",
          "summary": "Describe what the player did, where and under which rule.",
          "interviewQuestions": [
            "Who decides whether a rule revision is fit for the demo?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Plan discovery",
          "summary": "Ask whether the role owns organic search, paid acquisition or launch reporting.",
          "interviewQuestions": [
            "Does the job mainly involve editorial teams or paid search?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Test a mechanic",
          "summary": "Ask whether rule design, economy, narrative or playtesting is the main assignment.",
          "interviewQuestions": [
            "Who coordinates design iteration and player research?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What evidence would trigger another playtest?"
      ],
      "crossTrackNote": "When a small team combines both, clarify access and approval for metrics and changes.",
      "offlinePrintHint": "Bring a de-identified campaign note or paper-level playtest summary."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · explain a demo without guessing",
      "summary": "Use one observation period for the discovery and play decisions.",
      "publicLinks": [
        {
          "label": "Google SEO starter guide, search-entry context",
          "href": "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
          "note": "Public reference for the link between a search result and page discovery."
        },
        {
          "label": "Unity Analytics funnel fields",
          "href": "https://docs.unity.com/en-us/analytics/funnels/create-funnels",
          "note": "Use the event, stage and cohort as field examples. The paper exercise does not require a dashboard."
        }
      ],
      "factSummary": "Practice demo G9, November 4. The page revision is L2 and the demo revision is D3. Landing page has 120 unique visitors, 36 of them launch the demo, and 18 starters reach the checkpoint. All counts cover the same visitors and day. No source breakdown or reason for stopping is available.\n\nReport starts as a share of visitors and checkpoint achievement as a share of starters. The strategist sends the acquisition note; the designer proposes one observation to collect next. The launch owner decides whether to change messaging or the demo.\n\nThe mock register uses one observation day and a fixed demo version. A start means opening the demo, not clicking an ad. A checkpoint is counted only among those who actually start. No traffic source or exit reason is given. Keep acquisition reporting separate from a post-start design observation. As a future measurement, propose distinguishing exits before and after the checkpoint in the same demo revision. The release owner decides whether any proposed change goes ahead.\n\nRecord the observed date and version for both measures. The launch owner reviews any proposed tracking changes. Do not infer which channel caused the observed rate from these aggregate counts.",
      "taskA": {
        "title": "Write an acquisition note",
        "instruction": "Compute the share of visitors who start, and state what you cannot attribute to a channel."
      },
      "taskB": {
        "title": "Write a level note",
        "instruction": "Compute the share of starters reaching the checkpoint. Name one observation for a follow-up and who decides any change."
      },
      "rubricTitle": "Search role context",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: use the same period.",
        "Acquisition: starts divided by visitors.",
        "Design: checkpoint divided by starters.",
        "Design: name review evidence and decision owner."
      ],
      "sampleAnswerA": "In G9 on November 4, with page L2 and demo D3, 36/120=30% start. Source contribution is unknown, so the note cannot credit a channel. Send it to the launch owner.",
      "sampleAnswerB": "In G9 on November 4, with page L2 and demo D3, 18/36=50% reach the checkpoint. A follow-up can record the step where players stop without assuming a cause. The launch owner decides a change.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare what happens before and after someone starts",
      "summary": "Track which decisions you want to influence.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related marketing and game jobs",
          "description": "Compare entry funnels with player mechanics.",
          "purposeHint": "Choose an artifact to examine.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save two metric questions",
          "description": "Separate demo starts and checkpoint progress.",
          "purposeHint": "Ask who can change a definition or release.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore ECI and AI activities",
          "description": "Try brief writing and making a paper level.",
          "purposeHint": "Use activity interests to reflect.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Consider launch-week work style",
          "description": "Think about how you respond to imperfect evidence.",
          "purposeHint": "Check deadlines and teamwork in interviews.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Acquisition",
          "href": "/en/career/jobs/search-marketing-strategists"
        },
        {
          "label": "Game design",
          "href": "/en/career/jobs/video-game-designers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How does search marketing differ from game design?",
        "answer": "Search marketing focuses on discovery and acquisition. Game design focuses on goals, rules and player experience after entry. UNC Greensboro’s U.S. SEO/GEO opening names query research, on-page work and organic search reporting. Compare that work with playtest feedback on a build. Ask which role reviews search findings, which one observes player behavior and who owns any change."
      },
      {
        "id": "question-2",
        "question": "Can a low play rate prove the marketing copy is wrong?",
        "answer": "Check the denominator and stage first. Observe traffic sources, what the promise said and whether the change occurred after play started."
      },
      {
        "id": "question-3",
        "question": "Do these published medians measure the job gap?",
        "answer": "Both published figures are for broader occupational groups. Compare guaranteed pay over a common period and itemize paid campaign reporting, studio testing and milestone overtime. Use actual authority over a campaign or a release to check the offer's level. Put base salary, acquisition bonuses, milestone pay and release overtime on separate lines. For one role, check whether query analysis, landing-page evaluation and acquisition responsibility are credited in the written grade. For the other, ask how mechanic iteration, release review and event definitions count. If the position amounts to report updates or level data entry without feedback, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-4",
        "question": "Can a game designer also do marketing?",
        "answer": "It can happen on a small team. Keep search measurement and actual player experience separate when agreeing the responsibilities."
      },
      {
        "id": "question-5",
        "question": "Can reporting software approve a level change?",
        "answer": "It can count outcomes and surface a pattern. Design and release owners decide what to test or approve."
      },
      {
        "id": "role-work-in-practice-1",
        "question": "Why might search marketing and game design use the same records for different questions?",
        "answer": "A search marketing specialist may study which queries, pages and messages bring readers to a landing page and whether they take a defined action. A game designer may examine the experience after someone starts, including what goal the player sees, what a level requires and where a playtest suggests a change. Arrival, starting and reaching a checkpoint are distinct stages. Define the population, observation period and the event before including any rate in a report. A change in the aggregate numbers does not alone identify a marketing source or a particular mechanic. Ask who writes the data definition and who can approve changes to messaging, content or gameplay. Choose the responsibility you want to practice."
      },
      {
        "id": "role-work-in-practice-2",
        "question": "What work sample separates acquisition analysis from play design?",
        "answer": "For keyword and landing-page work, choose a public scenario, identify a search intention and write what the destination page helps someone do. Define the relevant success measure and the evidence you would need to isolate a change. For design, propose one gameplay behavior, sketch a small sequence and write what you would observe in a playtest. The site analytics and the game observation can share a progression but should retain their own denominator and limitations. A reviewer should see your reasoning even if all credentials, audience lists and proprietary project files are absent. Ask how the job uses tests, when a design change is reviewed and which responsibilities count toward the next level."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Occupational tasks and parent wage series",
        "links": [
          {
            "label": "Search marketing strategy tasks",
            "href": "https://www.onetonline.org/link/summary/13-1161.01#Tasks",
            "note": "Occupational reference. Counts are simulated."
          },
          {
            "label": "Video game design responsibilities",
            "href": "https://www.onetonline.org/link/summary/15-1255.01#Tasks",
            "note": "Tasks include mechanics and design documentation."
          },
          {
            "label": "Unity event documentation",
            "href": "https://docs.unity.com/en-us/analytics/events/record-event",
            "note": "Work context for recorded player events. The exercise uses printed counts only."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 OEWS national parent series",
        "links": [
          {
            "label": "Search strategy national parent wages",
            "href": "https://www.onetonline.org/link/localwages/13-1161.01?st=NY",
            "note": "Compare the national row and New York statewide row for parent SOC 13-1161."
          },
          {
            "label": "Game design national parent reference",
            "href": "https://www.onetonline.org/link/localwages/15-1255.01?st=CA",
            "note": "The U.S. and California rows are for parent SOC 15-1255."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Market research analysts and marketing specialists parent group national wage table",
            "href": "https://www.onetonline.org/link/localwages/13-1161.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Web and digital interface designers parent occupation national wage table",
            "href": "https://www.onetonline.org/link/localwages/15-1255.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "oews-wage-definition",
        "title": "How the May 2025 wage survey counts pay",
        "links": [
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "See the wage definition and excluded premium pay."
          }
        ]
      },
      {
        "id": "search-side-work-reference",
        "title": "Platform discovery and game metadata",
        "links": [
          {
            "label": "UNC Greensboro | Web Content SEO/GEO Specialist",
            "href": "https://spartantalent.uncg.edu/postings/36608",
            "note": "Employer posting for U.S. technical and on-page SEO. The gaming examples document different work."
          },
          {
            "label": "Roblox Creator Hub: Discovery",
            "href": "https://create.roblox.com/docs/discovery",
            "note": "See Search and Issues that limit exposure for platform search and relevance of game metadata."
          }
        ]
      }
    ]
  },
  {
    "pairId": "search-marketing-strategists-vs-video-game-designers",
    "locale": "zh-TW",
    "title": "搜尋行銷與 SEO 策略人員 vs 遊戲設計師：先問負責曝光還是遊玩",
    "description": "搜尋行銷與 SEO 策略人員讓有需求的人找到內容，並查進站到下一步。遊戲設計師設計規則、目標與回饋，從試玩判讀玩家遇到的情況。訪客和開始遊玩的人要分開比較。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "試玩頁有人進站，也有人開始玩，走到最後的卻很少。搜尋行銷人員查訪客從哪裡來、入口做了什麼承諾；遊戲設計師查玩家卡在哪條規則或哪一關。先分清各自的分母，再決定改動位置。",
      "roleA": {
        "badgeTitle": "搜尋行銷與 SEO 策略人員",
        "riasecLabel": "何倫 前三維 ECI",
        "aliases": "搜尋行銷",
        "keywords": "搜尋需求、內容與效果"
      },
      "roleB": {
        "badgeTitle": "遊戲設計師",
        "riasecLabel": "何倫 前三維 AIE · 檔案碼 AI",
        "aliases": "玩法設計",
        "keywords": "玩法、關卡、試玩紀錄"
      },
      "interviewBoundaryTitle": "先問負責曝光還是遊玩",
      "interviewBoundaryQuestions": [
        "搜尋內容與數據權限由誰確認？",
        "誰可以批准更改關卡規則？",
        "低完成率會先測什麼？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECI 與 AI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "從搜尋曝光到玩家走到哪",
      "summary": "行銷端定義進站與啟動怎麼記。",
      "ariaLabel": "搜尋行銷 / 玩法設計",
      "leftZoneTitle": "搜尋行銷",
      "leftSteps": [
        {
          "title": "看查詢目的",
          "detail": "看查詢目的、頁面及指標定義。"
        },
        {
          "title": "定內容承接",
          "detail": "規劃搜尋曝光並追蹤進站、試玩轉換。"
        },
        {
          "title": "核啟動人數",
          "detail": "交行銷簡報、計量規則與檢討。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "從試玩回到製作",
        "line1": "設計端回關卡記錄和假設。",
        "line2": "發布負責人判斷是否改遊戲或文案。"
      },
      "lowerBridge": {
        "title": "從搜尋到試玩",
        "line1": "記清頁面主張和訪客來源。",
        "line2": "有缺資料就保留，不能歸因。"
      },
      "rightZoneTitle": "玩法設計",
      "rightSteps": [
        {
          "title": "定關卡目標",
          "detail": "確認玩家的遊戲目標與預期操作。"
        },
        {
          "title": "看玩家行為",
          "detail": "設計關卡和回饋，根據試玩結果調整。"
        },
        {
          "title": "送修改建議",
          "detail": "交企劃、原型及試玩修訂紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "發現入口和遊玩體驗的分工",
      "summary": "勞動部職能原件可直接對讀。SEO 網站優化工程人員把關鍵字部署、網站優化及成效報告列為工作。勞動部的遊戲企劃基準列出玩法概念、設計規格、製作協作與調整。下方美國 O*NET 職務資料也列有監督試玩與測試。問兩邊究竟交搜尋建議與觀測結果，還是交可試玩的規格和驗收。網站流量及遊戲進度各有自己的分母和版本，不能用一組流量指標代替產品測試。\n\n從搜尋曝光到玩家走到哪\n\n搜尋行銷與遊戲設計都讀使用者資料，實際交付不同。搜尋端從查詢意圖、頁面、曝光、互動和觀察期看如何提高找到資訊的機會；遊戲端從玩家行動、規則、目標指示和回饋看這版是否達到體驗要求。論壇留言可丟一個待驗問題，不能直接證明曝光變動或某個設計的成效。\n\n面談可用自製資料和紙上原型。行銷頁列關鍵字、目前對應頁、日期、可採用的觀察與待補的原因。設計頁列玩家目標、規則、已知回饋和擬調整項，送給有權確定版本的人。要讓委託者看清建議、覆核及實際變動的欄，不用呼叫線上服務或使用原公司專案。\n\n確認職缺主要是找詞、編內容、讀成效、跨組改版，還是設規則、關卡、互動或對接遊戲企畫。若只匯出表格及處理版號，可以學到流程，仍需另外確認是否會接觸取捨證據或評閱會。新人可以問第一次交給誰的作品、回件會指出哪個地方仍需補證，並核能否加入有指導的真實交件。\n\n待遇比較請核兩邊的有薪工時與已承諾項。搜尋檔期可能要留上架、審查、對流量或客戶服務的追蹤，遊戲端有版本、封測與報告。不從一家公司上線加班推斷全部市場。預備專案、教育訓練、版本回覆及額外獎金另列，在相同地點同職等比較。拿到職務說明後，問公司是否以參與檢查、獨立交件或負責一區作為晉等。\n\n練轉職時把可移技能與要補的領域分開。搜尋工作可帶對意圖、來源和確認期的敏感，遊戲端補紙面規則、回饋及如何在試玩前定範圍。做過設計的人能比較行為與初衷，轉搜尋仍要學頁面資訊架構及統計歸因。把一個更動能經過的覆核角色寫出來，方便面談者理解你的取捨。\n\n一筆使用者反應可在兩端各查不同事。搜尋端要核查詢及頁面意圖、曝光、時間、點擊及選定的成果指標。遊戲端要核版本、任務條件、操作所處狀態和系統提供的回饋。資料都可能提出可查的問題，但從某一份報表不能直接說明所有使用者或哪個調整導致變化。\n\n要看流程真正的需要，可選一次改版。搜尋企畫把查詢、現有頁面和要提供的資訊交給內容、技術或媒體人員；遊戲設計把功能、規則、圖文資源和可重做的驗收條件交給開發與主管。兩方可以請評閱人判斷建議，實際對外發布或確認新版本仍由權責人。紙面紀錄可以顯示各自願意追哪種回件。\n\n職缺若包含成效、營運、企畫等相似詞，問誰真正看一份交付，哪些材料是來源，實施後能否重看紀錄。搜尋可能只整理資料或用既有詞表排程，也可能要跟頁面、標題和素材修改；遊戲可能只做關卡資料，也可能要設計規則或決定玩法。不同階段讓新人多練不同事，不能以職稱或熟某個平台推進階。\n\n比較報酬應按有薪時間，而非以活動或遊戲收入估。放入期程、工時、課程或工具費、晚間發布支持和休假時需要備援的人。查固定金、達成什麼才另計及典型交件由誰核。可能未領到的專案額外預算不放保障欄，文案、投放和設計的前輩指導可跟工作考核一起問。\n\n要從一端換另一端，可以先跟一份有目標、有證據和覆核的作品。搜尋側還要學怎麼描述查詢意圖，內容放在哪一頁、如何解釋指標；設計側學玩家輸入、狀態變化、回饋和停止條件。使用公共資料或自製原型，避免拿公司帳號或開發中作品。面談中分開資料觀察與優先次序，讓未處理處仍可以回頭查證。\n\n選職涯別只看產業類別。資訊職缺可能同時聯繫行銷、研究以及製作單位，先照實際職缺說明確認這個人要幫忙開活動、查可見性、寫素材規格或建立玩法。若現有工作只接原封不動的指令，查可否取得資料授權並在適當時間參與審稿或試玩回饋，再決定實際培訓的意義。",
      "roleAColumn": "搜尋行銷",
      "roleBColumn": "玩法設計",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "看查詢目的、頁面及指標定義。",
          "roleB": "確認玩家的遊戲目標與預期操作。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "搜尋與內容團隊可用查詢、索引及網站成效紀錄判讀需求，先整理可核對的統計期間。",
          "roleB": "遊戲企劃交玩法文件、關卡原型及試玩回饋。依團隊規模，系統、關卡與敘事由不同成員分工。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "資料存取及對外發布各有權責。",
          "roleB": "變更需依團隊核可。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交行銷簡報、計量規則與檢討。",
          "roleB": "交企劃、原型及試玩修訂紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "成效回報和上市安排影響工作時間。",
          "roleB": "製作里程碑和試玩會讓工作集中。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能對出分母及資料期間。",
          "roleB": "把玩家行為、關卡點及測試狀態寫清。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "核對品牌、內容、投放和資料分工。",
          "roleB": "確認關卡、系統、敘事與試玩工作有無分流。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一份試玩表有三個人數",
      "summary": "有進站、有開始，還要看玩家走到哪裡。",
      "triggerLabel": "兩種計量：",
      "triggerBody": "有進站、啟動及到檢查點，沒有來源明細或離開原因。",
      "triggerCaveat": "只讀模擬計數和紙上關卡，不碰網站後臺。",
      "rows": [
        {
          "stage": "行銷追蹤",
          "roleLabel": "搜尋行銷",
          "tone": "roleA",
          "verifiedFacts": "總訪客與啟動數可查。",
          "openGaps": "行銷來源未分列。",
          "actionAndApproval": "先記啟動率，保留來源待查。"
        },
        {
          "stage": "試玩觀察",
          "roleLabel": "玩法設計",
          "tone": "roleB",
          "verifiedFacts": "可查檢查點記錄。",
          "openGaps": "少了離開原因。",
          "actionAndApproval": "提下次可觀察的行為。"
        }
      ],
      "recoveryAcceptanceTitle": "查進度各自的分母",
      "recoveryAcceptanceCriteria": "在交件寫清楚分母、未確認原因與決定人。",
      "defenseLayerNote": "在兩階段算比率後再核資料，不能用其中一個結果替代另一步。"
    },
    "payAndCerts": {
      "title": "臺灣廣告、行銷與多媒體職類背景",
      "summary": "統計涵蓋較寬職類，實際工作責任要分開。",
      "salaryHeading": "114 年職類別薪資調查表 3",
      "salaryBody": "勞動部表 3 廣告及行銷專業人員（含企劃），114 年 7 月平均經常性薪資新臺幣 53,609 元，113 年平均全年薪資所得 81.5 萬元。平面及多媒體設計師相同期別為 45,413 元／月與 61.2 萬元／年。\n\n表 12 另分出版影音及資通訊業。相同期別的廣告及行銷專業人員為 52,824 元／月、79.1 萬元／年，平面及多媒體設計師為 48,063 元／月、67.1 萬元／年。表 15 專業、科學及技術服務業同兩職類分別為 48,554 元／月、65.8 萬元／年及 45,508 元／月、60.2 萬元／年。這是各業別內的較寬職類，原表未分列 SEO 或遊戲設計職稱。\n\n比較聘約時，把固定月薪、績效、上版工時及投放或試玩責任分開。向雇主核對職等及加給如何認定，按同縣市、同工時換算保證年額。",
      "certs": [
        {
          "name": "遊戲分級與職務課程",
          "officialScope": "《遊戲軟體分級管理辦法》依遊戲內容及發行方式判斷適用。",
          "workplaceBoundary": "遊戲企劃能力與作品分級責任不同，分級也不等同個人執照。",
          "verificationTips": "問設計、送審與上架分別由誰負責。",
          "officialLinks": [
            {
              "label": "遊戲軟體分級管理辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0030086",
              "note": "核作品分級範圍。"
            },
            {
              "label": "iCAP 遊戲企劃職能基準",
              "href": "https://icap.wda.gov.tw/File/datum/109050001v2.pdf",
              "note": "核遊戲企劃工作能力。"
            }
          ]
        },
        {
          "name": "Google Ads 搜尋廣告認證與帳戶權限",
          "officialScope": "Google Skillshop 提供搜尋廣告的學習路徑與認證，可用來核對平台操作與衡量知識。",
          "workplaceBoundary": "平台認證是一項學習證明。廣告帳戶由客戶或公司授權，預算與素材仍依專案流程核可。",
          "verificationTips": "詢問職缺是否同時負責自然搜尋，並準備可以分享的關鍵字或轉換分析。",
          "officialLinks": [
            {
              "label": "Google Skillshop 搜尋廣告課程",
              "href": "https://support.google.com/google-ads/answer/7539883",
              "note": "見搜尋廣告學習路徑及認證入口。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "核固定與績效或趕版工時",
      "interviewChecklistQuestions": [
        {
          "label": "搜尋行銷",
          "question": "自然搜尋、投放與成效獎金怎麼算？"
        },
        {
          "label": "玩法設計",
          "question": "上市前試玩與重做如何計工時？"
        }
      ]
    },
    "checklist": {
      "title": "挑一種想做的進度檢查",
      "summary": "依量測搜尋與觀察試玩，找你想深入的工作。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "看查詢目的",
          "summary": "能對出分母及資料期間。",
          "interviewQuestions": [
            "搜尋內容與數據權限由誰確認？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "定關卡目標",
          "summary": "把玩家行為、關卡點及測試狀態寫清。",
          "interviewQuestions": [
            "誰可以批准更改關卡規則？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "定內容承接",
          "summary": "核對品牌、內容、投放和資料分工。",
          "interviewQuestions": [
            "平時較多寫內容還是分析？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "看玩家行為",
          "summary": "確認關卡、系統、敘事與試玩工作有無分流。",
          "interviewQuestions": [
            "遊戲企劃是否負責安排測試場次？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "低完成率會先測什麼？"
      ],
      "crossTrackNote": "兼任也要確認發行、資料及遊戲修改的核可。",
      "offlinePrintHint": "帶不含受限資料的行銷整理或紙上玩法。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 進站和過關要怎麼算",
      "summary": "用模擬計數各寫一句工作發現。",
      "publicLinks": [
        {
          "label": "教育部 UCAN 搜尋引擎行銷職能",
          "href": "https://ucan.moe.edu.tw/search/search_1_4.aspx?f1=ITC&f2=49",
          "note": "查看 SEO 與 SEM 職能。"
        },
        {
          "label": "Unity 遊戲事件與流程報表",
          "href": "https://docs.unity.com/en-us/analytics/events/events",
          "note": "以事件名稱、到達關卡及完成狀態為欄位例；題目已列同日數字。"
        }
      ],
      "factSummary": "模擬 G9。觀察日為 11 月 4 日，到站頁面 L2、試玩 D3。當天到站頁面 120 位訪客，其中 36 位開始試玩，啟動者共 18 位到檢查點。未分管道，也沒記離開原因。\n\n行銷用總訪客算啟動，遊戲用啟動者算到達。行銷交觀察，設計提出下次追蹤項，變更由發布負責人決定。\n\n模擬報表固定同一天及同一試玩版本。啟動是實際打開試玩，而非點廣告。到達檢查點只在啟動者中計。頁表未分流量來源，也沒有紀錄離開原因。行銷件列到站頁面到啟動的比例，設計件列啟動後到檢查點，再提一個可查的觀察：同一版分列檢查點前後離開。當前比例不能直接歸因為廣告或關卡問題。兩份報告各記版次及分母，產品變更由題設發布人決定。\n\n試做回條須列觀察日、到達頁和試玩版次。進入與到達使用不同分母，出報表時別寫成同一階段。行銷端只可列來源無分組，設計端可提出再記中途退出的位置，不能當原因。兩邊用相同日期的紀錄交上版負責人；資料未有追蹤不能先改宣傳或玩法。\n\n兩張交件分開寫分母、版次及用途。新增紀錄項目先寫提案，等上版負責人回覆。",
      "taskA": {
        "title": "交進站便箋",
        "instruction": "算啟動率，寫出管道哪一點仍不知道。"
      },
      "taskB": {
        "title": "交關卡便箋",
        "instruction": "算檢查點到達率，選下一項可查的行為，寫變更由誰決定。"
      },
      "rubricTitle": "搜尋活動參照",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：採同一日。",
        "行銷：以訪客為分母。",
        "設計：以啟動者為分母。",
        "設計：提出可核的追蹤項。"
      ],
      "sampleAnswerA": "依 G9 的 11 月 4 日紀錄（到站頁面 L2、試玩 D3），36/120 為 30%，無來源明細，不知哪個流量來源較多。送發布負責人。",
      "sampleAnswerB": "依 G9 的 11 月 4 日紀錄（到站頁面 L2、試玩 D3），18/36 為 50%。下次可記玩家離開時的步驟，不判原因。發布負責人決定是否改動。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "接著比較行銷、遊戲與測試工作",
      "summary": "以日常交件來找下一個職務。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看鄰近的數位職務",
          "description": "找搜尋成效、遊戲企劃和玩家測試的分工。",
          "purposeHint": "先核要交的東西。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存下兩個階段的指標",
          "description": "把進站、啟動和到達分別列出。",
          "purposeHint": "和用人主管核實。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "試做 ECI 與 AI 活動",
          "description": "挑一次需求整理與一次紙上關卡。",
          "purposeHint": "比較想練哪項。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "看上線期協作偏好",
          "description": "面對未確認原因時，想想怎麼提出下一步。",
          "purposeHint": "用評估結果找面談問題。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "搜尋行銷",
          "href": "/zh-TW/career/jobs/search-marketing-strategists"
        },
        {
          "label": "玩法設計",
          "href": "/zh-TW/career/jobs/video-game-designers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "搜尋行銷和遊戲設計分別做什麼？",
        "answer": "搜尋行銷處理被找到與進站後的動作。遊戲設計處理玩家進來後的規則、回饋和關卡。"
      },
      {
        "id": "question-2",
        "question": "低啟動時能直接改玩法嗎？",
        "answer": "要先定位問題在進站、啟動還是遊玩階段，再用相應證據決定。"
      },
      {
        "id": "question-3",
        "question": "臺灣職類薪資能算職缺差額嗎？",
        "answer": "表 3 是全體調查行業的職類，表 12 和表 15 各縮到一個業別。以表 12 為例，114 年 7 月兩職類的平均經常性月薪是 52,824 元與 48,063 元，兩個都是較寬職類，無法換成這兩個職稱的待遇差。 將本薪、流量目標獎金、里程碑及上版加班分開。查搜尋字詞分析、到達頁驗證與獲客責任，或玩法調整、版本檢核與事件紀錄，哪些會納入職等。只更新報表或關卡欄位時，問何時能負責回饋驗證。以同縣市、同職等的保證年額對照有薪時數，再列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "遊戲企劃證明能替代作品分級嗎？",
        "answer": "作品分級依規則和發行方式。個人技能或證明與作品責任分開。"
      },
      {
        "id": "question-5",
        "question": "分析工具能直接決定改關卡嗎？",
        "answer": "工具可以統計並提示變化。真正調整要經設計與發布權責人確認。"
      },
      {
        "id": "role-work-in-practice-1",
        "question": "行銷和遊戲設計同看試玩資料，指標為什麼不同？",
        "answer": "搜尋行銷可核搜尋字詞、到達頁、訪客來歷及對外主張，遊戲設計看玩法、關卡、遊玩行為與使用者回饋。即使兩個團隊看同一個日期，頁面訪客、開啟遊戲及走到檢查點的人數也有不同分母。沒有來源分流或退出紀錄時，不能把某一段差直接歸因於宣傳或玩法。應徵時可問哪份報表是你的工作、上版或改玩法由誰核、要做什麼才可以得到足以支持差異的觀測。工作常以版次或階段驗收，核清能否參與定義及之後何人讀你的結果。"
      },
      {
        "id": "role-work-in-practice-2",
        "question": "工作樣本要如何證明不是只貼報表？",
        "answer": "搜尋行銷可選公開頁面寫一份需求、搜尋詞、到達頁及預期行動，說明什麼結果才算頁面承接，哪些資料還沒有。遊戲設計可用一個短流程示意玩法，列測試需要看哪類行為、何處可請測試者回饋，以及哪個提案要等主責同意。不要使用真實帳號或下載未獲同意的玩家資料。按作品與變更決策的責任看職等；以同縣市與同工時折算固定月薪，浮動績效、時程以及需要自費的軟體另列。這樣能一併比較要花多少準備和會留下哪種成果。"
      }
    ],
    "sourceGroups": [
      {
        "id": "taiwan-seo-role-evidence",
        "title": "臺灣搜尋工作原件",
        "links": [
          {
            "label": "勞動部｜SEO 網站優化工程人員職能基準",
            "href": "https://icap.wda.gov.tw/File/datum/111015001v2.pdf",
            "note": "第 2 版 T2.1、T3.1 分別列出關鍵字部署及成效報告。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "臺灣行銷及遊戲職務證據",
        "links": [
          {
            "label": "搜尋行銷職務參照",
            "href": "https://www.onetonline.org/link/summary/13-1161.01#Tasks",
            "note": "同語舊稿的美國活動來源；數字為模擬。"
          },
          {
            "label": "遊戲設計職務活動",
            "href": "https://www.onetonline.org/link/summary/15-1255.01#Tasks",
            "note": "同語舊稿美國參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "114 年職類別薪資調查表 3",
        "links": [
          {
            "label": "勞動部全時受僱職類表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "看廣告行銷、平面及多媒體職類的期別。"
          },
          {
            "label": "勞動部專業、科學及技術服務業表 15",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "行銷可能對應的行業背景，視僱主及職類。"
          },
          {
            "label": "出版影音及資通訊業表 12",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "遊戲相關用人方須另核行業及職類。"
          }
        ]
      },
      {
        "id": "tw-salary-table-boundary",
        "title": "勞動部職類薪資原表與適用範圍",
        "links": [
          {
            "label": "表 3 工業及服務業職類統計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
          },
          {
            "label": "表 12 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "臺灣搜尋與遊戲職能原件",
        "links": [
          {
            "label": "教育部 UCAN 就業職能",
            "href": "https://ucan.moe.edu.tw/search/search_1_4.aspx?f1=ITC&f2=49",
            "note": "查搜尋引擎行銷與最佳化職能。"
          },
          {
            "label": "勞動部遊戲企劃人員職能基準",
            "href": "https://icap.wda.gov.tw/File/datum/109050001v2.pdf",
            "note": "T2.1 與 O2.1.1 說明如何從市場資料形成概念企劃書。"
          }
        ]
      }
    ]
  }
];
