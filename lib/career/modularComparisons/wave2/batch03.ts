import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch03: readonly ModularComparisonSpec[] = [
  {
    "pairId": "customer-service-representatives-vs-executive-secretaries-and-executive-administrative-assistants",
    "locale": "zh",
    "title": "客服 vs 执行秘书与执行行政助理：客户说“我要见你们负责人”，谁能答应周三上午",
    "shortTitle": "客服 vs 执行秘书与行政助理",
    "description": "同一个客户、同一句“周三上午见负责人”，在客服那里是服务承诺，在助理那里是日程承诺。本文比较谁有权说“可以”、升级单和日历怎么对接、两岗薪酬为什么只能用行业口径读，并给一份能独立做完的纸面试做。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "客服能答应的是“多久给回复、按什么规则处理”，执行秘书与执行行政助理能答应的是“负责人哪个时段可以见”。客户要见人时，客服先把诉求、金额和时限整理成升级单，助理核完日历与参会人再回传时段；两边都不能替对方承诺。判断自己在哪一侧，看手上最后签出去的是服务结论还是日程确认。",
      "roleA": {
        "badgeTitle": "客户服务代表",
        "riasecLabel": "霍兰德 前三维 CES",
        "aliases": "招聘常见“客服专员”“售后受理”“呼叫中心坐席”“客户关系专员”。同一职名在电商是订单售后，在企业支持是合同内技术支持，授权范围差别很大。",
        "keywords": "工单分流、退款权限、回复时限、回访关单"
      },
      "roleB": {
        "badgeTitle": "执行秘书与执行行政助理",
        "riasecLabel": "霍兰德 前三维 CES",
        "aliases": "常写“总裁办秘书”“董事长秘书”“高管助理”“行政经理助理”。在国企与民企，这个岗位有时兼管公文流转与保密材料，有时只做行程与会务。",
        "keywords": "日程排布、会务材料、议题顺序、保密边界"
      },
      "interviewBoundaryTitle": "面谈时问清：谁有权答应时间、谁有权答应补偿",
      "interviewBoundaryQuestions": [
        "客户要求见负责人时，客服能对外承诺到哪一步，是否需要先出升级单？",
        "负责人的日历由谁维护？临时插入会议时，谁有权挪动已确认的对外会面？",
        "涉及退款或补偿，金额上限是多少，超过上限由谁签？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CES 与 CES。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一句“周三上午”，要穿过升级单和日历两道门",
      "summary": "把客户诉求拆成两条线：一条在客服侧确认事实与授权，一条在助理侧确认时间与参会人。两条线在“把哪句话交给客户”这个节点合流。",
      "ariaLabel": "客户求见负责人时客服与执行助理的分工与交接",
      "leftZoneTitle": "客服这一侧",
      "leftSteps": [
        {
          "title": "核事实与身份",
          "detail": "查订单号、合同主体、已发生的沟通记录，确认客户说的是哪一笔"
        },
        {
          "title": "定处理路径",
          "detail": "按售后、投诉、紧急程度分流，判断能否在权限内当场答复"
        },
        {
          "title": "出升级单",
          "detail": "写清诉求、金额、时限和已给过的承诺，交回正确队列"
        }
      ],
      "centerZoneTitle": "同一张升级单与同一份日历",
      "upperBridge": {
        "title": "向下回时段",
        "line1": "已核过的可用时段",
        "line2": "可对外共享的材料范围"
      },
      "lowerBridge": {
        "title": "向上转诉求",
        "line1": "客户要谈的问题清单",
        "line2": "必须由负责人决定的事项"
      },
      "rightZoneTitle": "执行助理这一侧",
      "rightSteps": [
        {
          "title": "核日历",
          "detail": "看负责人空档、前后行程与差旅，判断能不能给出整段30分钟"
        },
        {
          "title": "定参会人",
          "detail": "确认技术或业务同事是否必须在场，缺人时会议是否还有意义"
        },
        {
          "title": "回传并留痕",
          "detail": "把确认时段、议题和材料范围写回升级单，由客服对外回复"
        }
      ]
    },
    "matrix": {
      "title": "同为行政与沟通，差别在最后签出去的那张纸",
      "summary": "下表按决定权、记录对象、交付物、节奏、入行、摩擦与可迁移技能七项对照。前五项默认展开，后两项收在“展开”里。",
      "roleAColumn": "客户服务代表",
      "roleBColumn": "执行秘书与执行行政助理",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "authority",
          "dimension": "这一次谁决定",
          "roleA": "在授权矩阵内决定怎么处理、给什么时限；超出金额或政策边界必须升级，不能自行承诺。",
          "roleB": "决定哪个时段可以对外给、哪些材料可以带出会；涉及负责人行程冲突时须由负责人本人拍板。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "工单编号、客户身份核验、承诺时点、退款或补发的凭证状态。",
          "roleB": "会议邀请、参会名单、议题顺序、材料版本与密级标记。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份可复核的处理记录：谁在什么时候答应了什么，下一步谁接手。",
          "roleB": "一场按时开、人对、材料齐的会，加一份会后待办与责任人清单。",
          "defaultVisible": true
        },
        {
          "id": "pace",
          "dimension": "节奏与被打断的方式",
          "roleA": "按队列和时限推进，随时被新进线打断，同一分钟可能并行三条会话。",
          "roleB": "按负责人的日程推进，会议改期会连锁影响后续安排，临时插入最耗神。",
          "defaultVisible": true
        },
        {
          "id": "boundary",
          "dimension": "最容易越界的一步",
          "roleA": "为了让客户满意，先说“肯定能退”，再去补审批。",
          "roleB": "为促成会面，先把没定稿的材料发出去，或替负责人答应条件。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "学历要求跨度大，多数看打字与系统操作、话术稳定性、抗压与排班配合；无统一强制资格。",
          "roleB": "多要求大专以上与公文、会务经验；涉密岗位另做背景核验，无统一强制资格。",
          "defaultVisible": false
        },
        {
          "id": "transfer",
          "dimension": "能带走的可迁移技能",
          "roleA": "把情绪化描述整理成可执行条目、在时限内闭环、按规则留证。",
          "roleB": "多方时间协调、材料版本管理、在信息不对称下守住披露边界。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "客户要周三上午见负责人，负责人只有半小时",
      "summary": "纸面情境：一笔 800 元的退款争议升级到要见负责人。客服的当场退款权限是 500 元；负责人周三只有 10:00–10:30 空档，技术同事 10:30 之后才有空。",
      "triggerLabel": "诉求超出客服权限，且时间窗口很窄：",
      "triggerBody": "客户在电话里说：要么周三上午见到负责人，要么立刻退 800 元。工单显示订单已签收、退款申请处于“待审”状态，尚无审批结论。客服当天值班，距离下一个整点回访还有 40 分钟。",
      "triggerCaveat": "金额、时段和权限均为纸面设定，只用于练习受理与交接顺序，不代表任何企业的实际授权规则，也不构成对具体纠纷的处理建议。",
      "rows": [
        {
          "stage": "先核能说什么",
          "roleLabel": "客户服务代表（受理侧）",
          "tone": "roleA",
          "verifiedFacts": "订单与退款申请在系统里可查；800 元超出 500 元的当场权限；负责人周三空档仅 10:00–10:30。",
          "openGaps": "退款是否已进入审批、审批人是谁，系统只显示“待审”，没有节点时间。",
          "actionAndApproval": "如实告知“退款在处理中、今天不能承诺到账”，把金额与诉求写进升级单；不在电话里答应周三见。"
        },
        {
          "stage": "核时间与参会人",
          "roleLabel": "执行秘书与行政助理（日程侧）",
          "tone": "roleB",
          "verifiedFacts": "负责人 10:00–10:30 可给整段；技术同事 10:30 后有空；该议题需要技术在场才能答复。",
          "openGaps": "客户能否接受 10:30 之后的时段、是否需要线上参加，尚未确认。",
          "actionAndApproval": "给出两个可选时段并标注参会条件，回写到升级单；改期需负责人本人确认，不由助理代替。"
        },
        {
          "stage": "对外只留一句话",
          "roleLabel": "客服回访（对外口径）",
          "tone": "roleA",
          "verifiedFacts": "时段已核过、材料范围已确认、退款仍在审批中。",
          "openGaps": "审批结论出来的时间未知，客户是否接受替代时段未知。",
          "actionAndApproval": "对外只说已确认的时段与“退款处理中”，并给出下一次主动联系的时点；补偿口径留给有权人决定。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况下这次交接算完成",
      "recoveryAcceptanceCriteria": "升级单里有诉求、金额、时限三个字段；时段有具体日期与起止时间并注明参会人条件；客户收到的是已核过的那句话，而不是“应该可以”。三项齐了才算交接完成，缺一项就退回重写。",
      "defenseLayerNote": "把“谁能答应”拆成两问，是这套流程的关键：客服答的是处理规则，助理答的是负责人时间，两者都不能越过自己的授权边界去替对方说话。"
    },
    "payAndCerts": {
      "title": "薪酬：两个不同职业落在同一个行业均值里",
      "summary": "公开工资统计按行业发布，本页两岗共用“租赁和商务服务业”一栏作为背景。表里没有这两个职业的单独薪资，不能据此比较两岗收入。",
      "salaryHeading": "为什么不给“谁挣得多”的结论",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，租赁和商务服务业非私营单位就业人员年平均工资 110,162 元，私营单位 68,919 元，均为税前、含行业内全部岗位。本页两岗的行业参照都取自这一栏：表里没有两个职业的单独薪资，也没有把坐席、外包、集团总部或分支机构的这些岗位分开。两岗的具体待遇需另查。\n\n境外资料（美国市场，不能换算成国内待遇）：BLS 2025 年 5 月 OEWS 口径下，客户服务代表年薪中位数 44,770 美元，第 10 分位 31,750、第 90 分位 63,590；执行秘书与执行行政助理中位数 76,590 美元，第 10 分位 50,560、第 90 分位 109,850。两边统计量同为年薪中位数与分位，但因职业与市场不同，只能各自读，不能相减当作国内差距。\n\n在国内谈实际收入，先分清合同主体：外包坐席按项目结算，绩效占比高；集团总部助理按岗位等级与年终奖计发，津贴项目多。问清基本工资、绩效口径、加班与值班补贴，比看行业均值有用。",
      "certs": [
        {
          "name": "客户服务代表：无统一强制职业资格",
          "officialScope": "公开职业资料未给出与该职业一一对应的准入证书；多数企业以学历、打字与系统操作、话术考核作为筛选条件。",
          "workplaceBoundary": "没有统一证书不等于没有门槛：金融、医疗、政务热线等场景会另设合规培训与考试，标准由用人单位或主管部门规定。",
          "verificationTips": "问清上岗前是否有内部认证、考核不通过如何处理、证书是否与调薪挂钩。"
        },
        {
          "name": "执行秘书与执行行政助理：以经验与背景核验为主",
          "officialScope": "无统一强制资格；招聘通常核公文写作、会务组织、办公软件与保密意识，涉密岗位另做背景审查。",
          "workplaceBoundary": "接触个人信息与商业秘密的岗位，处理范围受法律与内部制度双重约束；权限来自岗位授权，不来自职名。",
          "verificationTips": "面谈时确认保密协议范围、材料密级如何标记、违规如何处理。"
        }
      ],
      "interviewChecklistTitle": "谈薪前要核的四行字",
      "interviewChecklistQuestions": [
        {
          "label": "合同主体",
          "question": "劳动合同签在哪家公司？是甲方直签还是外包派遣？"
        },
        {
          "label": "绩效口径",
          "question": "绩效占月薪多少？考核指标是哪几项，谁打分？"
        },
        {
          "label": "班次与值班",
          "question": "是否需要轮班、周末值班？值班补贴怎么算？"
        },
        {
          "label": "成长路径",
          "question": "这个岗位往上走的下一步是什么，过去两年有人走成过吗？"
        }
      ]
    },
    "checklist": {
      "title": "两栏各勾一遍：愿意练的手艺，和能接受的日常",
      "summary": "技能与条件分开勾。想做工单闭环的人，不必接受随时被打断的排班；想做高管支持的人，也要确认自己受不受得了临时改期。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "case-note",
          "track": "roleA",
          "label": "把一段争吵写成三行事实",
          "summary": "愿意把客户的原话压缩成时间、金额、诉求，让下一个人不用再问一遍。",
          "interviewQuestions": [
            "工单字段是固定的吗？有没有必须填的承诺时点？"
          ]
        },
        {
          "id": "queue",
          "track": "roleA",
          "label": "在时限内把事推到位",
          "summary": "愿意盯住 SLA，不靠“我已经反馈了”交差，而是追到有结论。",
          "interviewQuestions": [
            "超时的工单怎么处理？会不会算在个人考核里？"
          ]
        },
        {
          "id": "calendar",
          "track": "roleB",
          "label": "把多方时间排成一张能执行的表",
          "summary": "愿意处理冲突、留缓冲、预估差旅，而不是把日历填满就算完成。",
          "interviewQuestions": [
            "负责人的日历由谁维护？改期的最终决定权在谁？"
          ]
        },
        {
          "id": "material",
          "track": "roleB",
          "label": "让材料在对的时间到对的人手上",
          "summary": "愿意管版本、标密级、提前一天催齐，而不是会前十分钟才发现缺页。",
          "interviewQuestions": [
            "会务材料有没有固定的提交截止时间与模板？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "shift",
          "track": "roleA",
          "label": "排班与节假日轮值",
          "summary": "能接受按班次上下班、周末与节假日轮值，作息不按法定假日走。",
          "interviewQuestions": [
            "一个月大概几个晚班？调班要提前多久申请？"
          ]
        },
        {
          "id": "emotion",
          "track": "roleA",
          "label": "连续处理情绪激烈的来电",
          "summary": "能接受一天里多次面对指责，仍按流程把话说清楚。",
          "interviewQuestions": [
            "有没有质检复盘或心理支持的机制？"
          ]
        },
        {
          "id": "interrupt",
          "track": "roleB",
          "label": "计划随时被推翻",
          "summary": "能接受上午排好的会下午改期，并重新协调所有人。",
          "interviewQuestions": [
            "临时插入的会议多不多？有没有约定的优先级规则？"
          ]
        },
        {
          "id": "confidential",
          "track": "roleB",
          "label": "知道很多但不能说",
          "summary": "能接受掌握未公开信息却不对外透露，包括对同事。",
          "interviewQuestions": [
            "保密范围怎么界定？离职后义务持续多久？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次“客户要见领导”的例子说：谁先接、谁核时间、最后谁对外回话？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用真实的工单记录、会议材料清单和排班表，判断这个岗位是只符合你的技能兴趣，还是连日常节奏也能接受。",
      "offlinePrintHint": "打印后左右两栏用不同颜色勾，再在空白处写下你最不能接受的那一条，面谈时优先问它。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面练习：一封升级单加一次排期",
      "summary": "任选一轨，五分钟用下列模拟材料写一张纸面交接单。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 43-4051.00 任务条目",
          "href": "https://www.onetonline.org/link/details/43-4051.00"
        },
        {
          "label": "O*NET 43-6011.00 任务条目",
          "href": "https://www.onetonline.org/link/details/43-6011.00"
        },
        {
          "label": "中国政府网｜消费者权益保护法实施条例",
          "href": "https://app.www.gov.cn/govdata/gov/202403/19/513111/article.html"
        }
      ],
      "factSummaryHeading": "题面材料（教学设定）：",
      "taskA": {
        "title": "客服轨 · 升级单与首次回电口径",
        "instruction": "写可说与不可承诺的话，列差额、审批人、期限及回电窗口。"
      },
      "taskB": {
        "title": "助理轨 · 时段核实与回传单",
        "instruction": "写可约时段、技术方缺席时能谈什么、材料范围及改期人。"
      },
      "rubricTitle": "自查：只按题面数字对一遍",
      "rubricHeading": "按所选轨检查",
      "rubricPassRule": "核对两条共用项和你选择的那一轨。",
      "rubricItems": [
        "共用｜把已知和待确认的事项分开。",
        "共用｜列清审批人和对外承诺边界。",
        "客服｜差额 300 元，主管审批，回电窗口正确。",
        "行政｜仅在技术负责人出席时安排技术决议。"
      ],
      "sampleAnswerALabel": "客服轨样答：",
      "sampleAnswerA": "退款申请已登记待审，今天到账和周三会面都不能承诺。诉求为退 800 元；客服权限 500 元，差额 300 元交主管在 24 个工作小时内审批。下个整点起四十分钟内主动回电，审批结果另告。",
      "sampleAnswerBLabel": "助理轨样答：",
      "sampleAnswerB": "先可提周三 10:00–10:30 远程沟通原则，不作技术决定；技术会谈另找双方都有空的时段，由主管确认。随会只发订单状态和退款流程页。遇改期先取得主管同意，再向客户发更新后的时间。 退款仍由主管核准，不能向客户承诺到账。",
      "factSummary": "模拟订单送达九天，客户要退 800 元、周三上午会谈，否则要求当天到账。申请待审，无批复时间。客服权限 500 元，超额由主管在 24 个工作小时内审批；下个整点起四十分钟内回电。升级单列诉求、金额、期限。\n\n主管周三 10:00–10:30 有空，技术负责人只在 10:30 后有空，客户可远程。讨论技术决议须技术负责人参加；改期由主管确认。可发订单状态和退款流程页；内部审批截图及成本表留内部。\n\n纸面回执另留客户回拨方式。记录上若看不到审批时间，就写审批待查，别从送达日期反推。"
    },
    "tools": {
      "title": "先问自己手上拿的是哪一种“答应”",
      "summary": "一边是客户在等回复，一边是领导在等会开。四个入口按你现在的处境选，不要一次全点。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "双岗任务对照",
          "description": "选一个受理类岗位和一个支持类岗位，逐项看谁决定、谁留痕。",
          "purposeHint": "两份岗位说明都写“沟通协调”，看不出哪份要背时限时使用。",
          "ctaLabel": "开始对照",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "面谈问题工作单",
          "description": "把权限、时限、班次三类问题写成一页，面谈时照着问。",
          "purposeHint": "怕面谈时问得太笼统，回来才发现没问清退款权限。",
          "ctaLabel": "打开工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德六型自测",
          "description": "看你更愿意反复核对流程，还是更愿意推动事情落地。",
          "purposeHint": "两岗兴趣代码相同，想确认自己到底偏好哪一类活动时先做这项。",
          "ctaLabel": "测职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "工作方式与压力测试",
          "description": "梳理你对轮班、被打断、保密压力的耐受度。",
          "purposeHint": "两个方向都不排斥，但不确定能不能长期上晚班时用。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗单独档案",
      "profileLinks": [
        {
          "label": "客户服务代表",
          "href": "/zh/career/jobs/customer-service-representatives"
        },
        {
          "label": "执行秘书与执行行政助理",
          "href": "/zh/career/jobs/executive-secretaries-and-executive-administrative-assistants"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-promises",
        "question": "客户要见负责人，客服可以直接答应时间吗？",
        "answer": "不能直接答应。客服能答的是处理规则与回复时限，具体时段要由维护负责人日历的一方核过空档和参会人之后才能对外给。正确顺序是客服出升级单、助理回传可选时段、客服再回复客户，中间任何一步都不能跳。"
      },
      {
        "id": "choose",
        "question": "这两个岗位怎么选？",
        "answer": "看你愿意背哪一种压力。愿意按规则把一件件诉求推到闭环、能接受随时被打断和轮班，选客户服务；愿意协调多方时间、管材料版本、守住披露边界，选执行行政支持。两岗兴趣代码都是 CES，选的时候别只看代码，要看最后签出去的是服务结论还是日程确认。"
      },
      {
        "id": "entry",
        "question": "入行需要什么条件？",
        "answer": "两岗都没有全国统一的强制资格证。客服多按学历、打字与系统操作、话术考核筛选，金融与政务热线会另设内部认证；执行秘书与行政助理多按公文、会务、办公软件经验筛选，涉密岗位另做背景核验。招聘广告里的“相关经验”要问清具体年限和行业。"
      },
      {
        "id": "pay",
        "question": "两岗的收入能比出高低吗？",
        "answer": "国内的租赁和商务服务业年平均工资为非私营 110,162 元、私营 68,919 元。该行涵盖行业内不同工作，仅适用于在那里用工的样本，不能给客服或行政岗位各自定价。美国有职业统计，不能换算成国内待遇。\n\n同城同级比较底薪和保证班次，再分列工单量奖金、晚班及会议加班。客服定级看能否处理疑难并按规则升级，行政看授权、保密或排程协调。若只输入工单且没有反馈，较难积累下一职级的证明。"
      },
      {
        "id": "ai",
        "question": "智能客服与日程工具能替这两岗做哪些事？",
        "answer": "能接手的是重复部分：自动回复常见问题、把对话整理成摘要、按规则初排会议、提醒材料截止时间。不能接手的是判断与责任：这笔退款能不能批、这个时段能不能给、哪份材料可以带出会。工具给出的建议必须有人复核原件，签出去的话仍由人负责。"
      },
      {
        "id": "switch",
        "question": "从客服转去做行政支持，哪些经验能带走？",
        "answer": "能带走的是记录习惯、时限意识和与人打交道的稳定性；要补的是多方日程协调、材料版本管理和保密边界。反过来转，能带走的是会务与公文训练，要补的是系统操作速度、队列节奏和退款规则。转之前先做一次纸面排期，看自己是否愿意长期处理改期冲突。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局 2025 年工资公报·分行业表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "租赁和商务服务业一栏：非私营 110,162 元、私营 68,919 元；行业合计口径，未按职业拆分。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜43-4051.00",
            "href": "https://www.onetonline.org/link/details/43-4051.00",
            "note": "美国客服代表任务与工作情境，不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜43-6011.00",
            "href": "https://www.onetonline.org/link/details/43-6011.00",
            "note": "美国执行秘书与执行行政助理的任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源，两岗均为 CES。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪酬资料（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，按职业发布中位数与分位。"
          },
          {
            "label": "BLS 就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年预测，市场为美国，含就业变化与年均空缺。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "customer-service-representatives-vs-executive-secretaries-and-executive-administrative-assistants",
    "locale": "en",
    "title": "Customer Service Representatives vs. Executive Secretaries: Who Can Say Yes to Wednesday Morning",
    "shortTitle": "Customer service vs. executive support",
    "description": "A customer demands a Wednesday meeting with the boss. One role can promise a handling timeline, the other can promise a calendar slot, and neither can promise both. This comparison covers who holds which authority, how an escalation ticket meets a calendar, and why the mainland industry figure cannot rank the two jobs while the US occupation data can only be read one at a time.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A customer service representative owns the answer to \"when will this be resolved and under which rule.\" An executive secretary or executive administrative assistant owns the answer to \"when can the executive actually meet.\" When a customer asks for the boss, the representative writes the request, amount and deadline into an escalation record; the assistant checks the calendar and required attendees, then returns a confirmed slot. Whoever signs the message to the customer stays inside that boundary.",
      "roleA": {
        "badgeTitle": "Customer service rep",
        "riasecLabel": "Holland top 3 CES",
        "aliases": "Posted as support specialist, client services associate, contact center agent or claims intake representative. In retail it means order recovery; in enterprise support it means contract-bound technical triage.",
        "keywords": "ticket triage, refund limits, response windows, case closure"
      },
      "roleB": {
        "badgeTitle": "Executive secretary / executive administrative assistant",
        "riasecLabel": "Holland top 3 CES",
        "aliases": "Posted as executive assistant, chief of staff assistant, office of the CEO coordinator or senior administrative assistant. Some support one principal, others run a floor of schedulers.",
        "keywords": "calendar control, briefing packets, attendee lists, disclosure limits"
      },
      "interviewBoundaryTitle": "Three questions that separate the two authorities",
      "interviewBoundaryQuestions": [
        "When a customer asks for my manager, what am I allowed to say before the escalation is approved?",
        "Who may move a confirmed external meeting, and does the assistant or the principal make that call?",
        "What dollar amount can be approved at my level, and who signs above it?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CES and CES. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One request, two checkpoints before the customer hears a time",
      "summary": "The request splits into a service track that confirms facts and authority, and a scheduling track that confirms time and attendance. They rejoin at the sentence a customer is allowed to receive.",
      "ariaLabel": "Division of work between a service representative and an executive assistant when a customer asks for a meeting",
      "leftZoneTitle": "Service desk side",
      "leftSteps": [
        {
          "title": "Verify the case",
          "detail": "Pull order or contract ID, prior contacts and the exact amount in dispute"
        },
        {
          "title": "Set the path",
          "detail": "Route by complaint type and urgency, then decide what can be answered today"
        },
        {
          "title": "Write the escalation",
          "detail": "State the request, the amount, the deadline and what was already promised"
        }
      ],
      "centerZoneTitle": "Shared escalation record and shared calendar",
      "upperBridge": {
        "title": "Return the slot",
        "line1": "Confirmed start and end time",
        "line2": "Materials cleared for sharing"
      },
      "lowerBridge": {
        "title": "Escalate the ask",
        "line1": "Issues only the executive can settle",
        "line2": "What the customer insists on discussing"
      },
      "rightZoneTitle": "Executive support side",
      "rightSteps": [
        {
          "title": "Read the calendar",
          "detail": "Check open blocks, travel and back-to-back load before offering a full 30 minutes"
        },
        {
          "title": "Confirm attendees",
          "detail": "Decide whether the meeting is still useful if the technical lead cannot join"
        },
        {
          "title": "Write it back",
          "detail": "Log the offered slots, conditions and cleared materials on the escalation record"
        }
      ]
    },
    "matrix": {
      "title": "Same building, different signature on the outbound message",
      "summary": "Seven dimensions: authority, records, deliverable, interruption pattern, the step most likely to overreach, entry checks and transferable skill. The first five are open by default.",
      "roleAColumn": "Customer service representative",
      "roleBColumn": "Executive secretary / assistant",
      "expandButtonLabel": "Show 2 more: What a hiring screen tests, What transfers out",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "authority",
          "dimension": "Who decides this case",
          "roleA": "Decides the handling path and response window inside a written authority matrix; anything above the dollar limit goes up rather than out.",
          "roleB": "Decides which slots can be offered and which documents can leave the office; a conflict over the principal's time is settled by the principal.",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "What the record must hold",
          "roleA": "Ticket number, identity verification, promised timestamp, status of the refund or replacement.",
          "roleB": "Invitation, attendee list, agenda order, document version and classification marking.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Shape of the completed work",
          "roleA": "A case file another person can act on tomorrow without re-interviewing the customer.",
          "roleB": "A meeting that starts on time with the right people and complete materials, plus owner-assigned follow-ups.",
          "defaultVisible": true
        },
        {
          "id": "interruptions",
          "dimension": "How the day breaks",
          "roleA": "Queue-driven; three conversations can be open at once and a new call outranks the one in progress.",
          "roleB": "Calendar-driven; a single reschedule cascades through six invitations and a travel booking.",
          "defaultVisible": true
        },
        {
          "id": "overreach",
          "dimension": "Where people slip",
          "roleA": "Saying \"of course we'll refund it\" to calm the call, then hunting for approval afterwards.",
          "roleB": "Sending a draft deck or promising terms in order to secure the meeting slot.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "What a hiring screen tests",
          "roleA": "Education requirements vary widely; employers screen on typing speed, system fluency, script discipline and shift availability. No universal license.",
          "roleB": "Usually an associate degree plus document and meeting experience; roles touching sensitive material add background screening. No universal license.",
          "defaultVisible": false
        },
        {
          "id": "transfer",
          "dimension": "What transfers out",
          "roleA": "Turning an emotional account into actionable facts, closing inside a deadline, documenting decisions.",
          "roleB": "Multi-party scheduling, version control over documents, holding a disclosure line under pressure.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The customer wants Wednesday; the executive has half an hour",
      "summary": "Paper scenario: an $800 refund dispute escalates into a demand for a meeting. The representative can approve $500 on the spot. The executive has 10:00–10:30 on Wednesday; the technical lead is free only after 10:30.",
      "triggerLabel": "The request exceeds the representative's limit and the calendar is tight: ",
      "triggerBody": "On the call the customer says: either I meet the executive Wednesday morning, or the $800 goes back to my card today. The ticket shows the order delivered nine days ago and the refund status as pending review with no approval timestamp. The representative is on shift and owes a callback within 40 minutes.",
      "triggerCaveat": "The amount, the slot and the approval limits are paper settings for practising intake order. They do not depict any employer's real delegation of authority and are not advice on handling a live dispute.",
      "rows": [
        {
          "stage": "Fix what can be said",
          "roleLabel": "Service desk representative",
          "tone": "roleA",
          "verifiedFacts": "Order and refund record are visible; $800 exceeds the $500 limit; the only Wednesday block is 10:00–10:30.",
          "openGaps": "Whether an approver has picked up the case, and when, is not shown in the system.",
          "actionAndApproval": "Tell the customer the refund is under review and no same-day credit can be promised; log amount and request; make no meeting commitment on the call."
        },
        {
          "stage": "Check time and attendance",
          "roleLabel": "Executive assistant",
          "tone": "roleB",
          "verifiedFacts": "A 30-minute block exists at 10:00; the technical lead is unavailable until 10:30; the issue cannot be answered without that lead.",
          "openGaps": "Whether the customer accepts a later slot or will join remotely is still unknown.",
          "actionAndApproval": "Offer two options with attendance conditions written down; any move of a confirmed slot needs the principal's own approval."
        },
        {
          "stage": "One sentence goes out",
          "roleLabel": "Service desk callback",
          "tone": "roleA",
          "verifiedFacts": "Slot checked, materials cleared, refund still pending.",
          "openGaps": "Approval timing and the customer's acceptance of the alternative slot remain open.",
          "actionAndApproval": "Confirm only the verified slot and the pending status; name the next proactive contact time; leave any compensation to the person holding that authority."
        }
      ],
      "recoveryAcceptanceTitle": "When the handoff counts as finished",
      "recoveryAcceptanceCriteria": "The escalation record names a request, an amount and a deadline. The offered slot carries a date, a start and end time, and attendance conditions. The customer received a verified sentence rather than a hopeful one. If any of the three is missing, the handoff goes back for rewrite.",
      "defenseLayerNote": "The design principle is separating two yeses: the representative answers on process, the assistant answers on the principal's time, and each one refuses to borrow the other's authority."
    },
    "payAndCerts": {
      "title": "Pay: two different jobs land in one published average",
      "summary": "Federal wage data are published by occupation in the United States, so the two roles can be read side by side here. They still measure different work at different volumes, and the gap reflects career stage and employer type as much as the job itself.",
      "salaryHeading": "What the two published medians do and do not say",
      "salaryBody": "May 2025 OEWS estimates put customer service representatives at a median annual wage of $44,770, with the 10th percentile at $31,750 and the 90th at $63,590. May 2025 OEWS counts 2,595,750 jobs. The 2025 projections base is about 2,666,000, with employment projected to fall 5.3% from 2025 to 2035, with roughly 289,500 openings a year from growth and replacement combined. Executive secretaries and executive administrative assistants show a median of $76,590, a 10th percentile of $50,560 and a 90th percentile of $109,850, on employment of about 489,300 that is projected to be flat, with about 43,300 openings a year.\n\nBoth series are annual wages for one occupation in one market, so the two are comparable in method. They are not a like-for-like gap between two people doing similar work: the employed populations differ by more than five times, and pay in each is set by the employer's own grade structure. Read the percentiles inside each occupation instead of subtracting one median from the other. The annual 25th and 75th percentiles for Customer Service Representatives are $36,870 and $51,780, respectively. The annual 25th and 75th percentiles for Executive Secretaries and Executive Administrative Assistants are $61,390 and $94,390, respectively.\n\nFor a Chinese-market reader, the same two jobs sit inside a single industry average that does not split by occupation, so no occupational gap can be derived there. Use the US figures to understand the shape of each distribution, not to project a domestic salary.",
      "certs": [
        {
          "name": "Customer service representative: no universal credential",
          "officialScope": "No national license governs entry. Employers screen on communication, system fluency and shift availability; regulated settings such as banking or healthcare add employer-specific compliance training.",
          "workplaceBoundary": "Internal certification is common and is not portable. A certificate from one employer does not establish authority at another.",
          "verificationTips": "Ask whether onboarding includes a scored assessment, what happens if it is failed, and whether pay is tied to it."
        },
        {
          "name": "Executive assistant: experience and screening, not licensure",
          "officialScope": "No license. Hiring turns on document production, meeting logistics, discretion and software fluency; roles handling sensitive material add background checks.",
          "workplaceBoundary": "Access to personnel or deal information is granted by role assignment and limited by policy and law, never by the job title alone.",
          "verificationTips": "Confirm the classification rules for documents, who audits access, and what the confidentiality agreement actually covers."
        }
      ],
      "interviewChecklistTitle": "Four lines to settle before discussing salary",
      "interviewChecklistQuestions": [
        {
          "label": "Employer of record",
          "question": "Is this a direct hire, a contract role through an agency, or a temp-to-perm arrangement?"
        },
        {
          "label": "Variable pay",
          "question": "What share of target compensation is bonus or incentive, and which metrics decide it?"
        },
        {
          "label": "Schedule",
          "question": "Does the role rotate shifts or cover weekends, and how is that premium calculated?"
        },
        {
          "label": "Next step up",
          "question": "What did the last two people in this seat move into, and how long did it take?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the craft you want, the day you can tolerate",
      "summary": "Mark skills and conditions separately. A person who wants clean case closure does not have to accept unpredictable shifts, and a person drawn to executive support should test how they handle a calendar that moves without warning.",
      "skillsHeading": "Craft I want to build",
      "skillsOptions": [
        {
          "id": "case-writing",
          "track": "roleA",
          "label": "Compressing an argument into three facts",
          "summary": "Turning what a customer shouted into time, amount and request so the next person does not re-ask.",
          "interviewQuestions": [
            "Are ticket fields fixed, and is a promised callback time mandatory?"
          ]
        },
        {
          "id": "deadline",
          "track": "roleA",
          "label": "Closing inside the window",
          "summary": "Chasing a case to a decision instead of logging that it was forwarded.",
          "interviewQuestions": [
            "What happens to tickets that breach the service window, and does it affect review scores?"
          ]
        },
        {
          "id": "scheduling",
          "track": "roleB",
          "label": "Building a schedule other people can keep",
          "summary": "Handling conflicts, buffers and travel time rather than filling every block.",
          "interviewQuestions": [
            "Who owns the principal's calendar, and who may move a confirmed external meeting?"
          ]
        },
        {
          "id": "packets",
          "track": "roleB",
          "label": "Getting the right document to the right person on time",
          "summary": "Version control, classification marks, and chasing contributors a day early.",
          "interviewQuestions": [
            "Is there a fixed submission deadline and template for briefing materials?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can live with",
      "conditionsOptions": [
        {
          "id": "shifts",
          "track": "roleA",
          "label": "Evenings, weekends and holiday coverage",
          "summary": "Working to a published shift pattern where holidays are ordinary working days.",
          "interviewQuestions": [
            "How many closing shifts per month, and how far ahead is the schedule published?"
          ]
        },
        {
          "id": "emotional-load",
          "track": "roleA",
          "label": "Repeated anger in one day",
          "summary": "Absorbing several hostile calls while keeping the script and the record accurate.",
          "interviewQuestions": [
            "Is there a quality review or support process after difficult calls?"
          ]
        },
        {
          "id": "reschedules",
          "track": "roleB",
          "label": "Plans that collapse by afternoon",
          "summary": "Rebuilding a day's logistics after a single calendar change.",
          "interviewQuestions": [
            "How often are meetings inserted at short notice, and is there a priority rule?"
          ]
        },
        {
          "id": "silence",
          "track": "roleB",
          "label": "Knowing things you cannot repeat",
          "summary": "Holding unreleased information without leaking it, including to colleagues.",
          "interviewQuestions": [
            "How is confidential material defined, and how long do the obligations last after leaving?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Walk me through the last time a customer demanded the boss: who took the call, who checked the calendar, who replied?"
      ],
      "crossTrackNote": "The two columns can be mixed. Use a real ticket export, a meeting packet and a shift roster to test whether a role fits your skills and your week, not just your interests.",
      "offlinePrintHint": "Print the page, mark skills in one colour and conditions in another, then write the one condition you would refuse in the margin and ask about it first."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper exercise: one escalation, one scheduling reply",
      "summary": "Choose one track and use the mock record below to write a five-minute handoff.",
      "publicLinksHeading": "Public sources you can check: ",
      "publicLinks": [
        {
          "label": "O*NET 43-4051.00 task record",
          "href": "https://www.onetonline.org/link/details/43-4051.00"
        },
        {
          "label": "O*NET 43-6011.00 task record",
          "href": "https://www.onetonline.org/link/details/43-6011.00"
        },
        {
          "label": "BLS OEWS tables index",
          "href": "https://www.bls.gov/oes/tables.htm"
        }
      ],
      "factSummaryHeading": "Exercise material (paper settings): ",
      "taskA": {
        "title": "Service track: escalation note and first callback",
        "instruction": "Draft a customer reply and escalation with the approval gap, owner, deadline and callback window. Keep the meeting unconfirmed."
      },
      "taskB": {
        "title": "Support track: slot verification and reply",
        "instruction": "Give the slot, what can be discussed without the technical lead, the shareable materials and who confirms changes."
      },
      "rubricTitle": "Self-check against the material only",
      "rubricHeading": "Check the selected track",
      "rubricPassRule": "Check the two shared criteria and the one for your track.",
      "rubricItems": [
        "Both | Separate confirmed details from pending decisions.",
        "Both | State who approves and what can be promised.",
        "Service | Escalate the $300 gap to the supervisor and give the callback window.",
        "Support | Offer a technical decision only when the technical lead can attend."
      ],
      "sampleAnswerALabel": "Service track sample: ",
      "sampleAnswerA": "The $800 refund is pending. I cannot confirm same-day credit or a Wednesday meeting. It exceeds my $500 authority by $300. Escalation: request $800, supervisor decision within 24 business hours, callback within forty minutes after the next hour. I will communicate the decision after approval.",
      "sampleAnswerBLabel": "Support track sample: ",
      "sampleAnswerB": "Offer Wednesday 10:00–10:30 remotely for a discussion of principles only. A technical decision needs both attendees, so confirm a different slot before offering it. Send the status and refund-process page. Keep the cost sheet and approvals private. If the slot moves, send the new invitation after executive approval. The supervisor still approves the pending refund. Do not promise when it will post.",
      "factSummary": "The order arrived nine days ago. The customer requests an $800 refund and a Wednesday meeting or same-day credit. Status is pending, without approval. Agents can approve $500. A supervisor handles any excess within 24 business hours. Call back within forty minutes of the next full hour. Log request, amount and deadline.\n\nThe executive is open Wednesday 10:00–10:30. The technical lead is available only after 10:30. The customer can join remotely. A technical decision requires the lead and the executive confirms changes. Share order status and the refund-process sheet only. Internal approvals and the cost sheet stay private."
    },
    "tools": {
      "title": "Start from the promise you are being asked to make",
      "summary": "One side is waiting on a reply, the other is waiting on a meeting. Pick the entry that matches today's decision, not all four at once.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Side-by-side task mapper",
          "description": "Pick one intake role and one support role, then compare who decides and who documents.",
          "purposeHint": "Both postings say communication and coordination, and you cannot tell which one owns a deadline.",
          "ctaLabel": "Map the roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Interview question planner",
          "description": "Turn authority, deadline and schedule questions into a page you can read during the call.",
          "purposeHint": "You fear asking something vague and leaving without knowing the refund limit.",
          "ctaLabel": "Open the planner",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Six-type interest inventory",
          "description": "See whether you prefer verifying process or pushing an outcome through people.",
          "purposeHint": "The two codes are identical, so you want evidence about which activities you actually enjoy.",
          "ctaLabel": "Take the inventory",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Work-style and pressure profile",
          "description": "Assess tolerance for rotating shifts, constant interruption and disclosure pressure.",
          "purposeHint": "You like both directions but are unsure about a year of evening shifts.",
          "ctaLabel": "See your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single-role profiles",
      "profileLinks": [
        {
          "label": "Customer service representatives",
          "href": "/en/career/jobs/customer-service-representatives"
        },
        {
          "label": "Executive secretaries and executive administrative assistants",
          "href": "/en/career/jobs/executive-secretaries-and-executive-administrative-assistants"
        }
      ]
    },
    "faqs": [
      {
        "id": "commit",
        "question": "Can a customer service representative book the meeting with the boss?",
        "answer": "No. The representative can state the handling rule and the response window, because those sit inside the service authority. A specific slot requires the person who maintains the executive calendar to check availability and required attendees. The reliable sequence is escalation record first, verified slots second, customer reply third."
      },
      {
        "id": "pick",
        "question": "How do I choose between these two jobs?",
        "answer": "Look at which pressure you want to carry. Service work means closing cases against a clock, absorbing anger and working a published shift pattern. Executive support means rebuilding a day when one meeting moves and holding information you cannot repeat. The interest code is the same for both, so decide on the signature you would be putting on the message."
      },
      {
        "id": "entry",
        "question": "What does entry actually require?",
        "answer": "Neither role has a national license. Service hiring screens on communication, system fluency and availability, with extra compliance training in regulated settings. Executive support usually asks for an associate degree plus document and meeting experience, and adds background screening where sensitive material is involved. Ask what the employer's own assessment covers."
      },
      {
        "id": "pay-gap",
        "question": "Why is there such a large pay difference in the US data?",
        "answer": "The medians are $44,770 and $76,590, but the BLS employment projections base counts differ, with about 2,666,000 versus 489,300 in its 2025 series. Pay in each is set by the employer's grade structure rather than by a rate shared across both occupations. The $31,820 difference compares two national May 2025 occupation medians for wage and salary workers. The estimates cannot explain the difference or forecast an individual offer. Use each occupation’s percentiles for its own spread.\n\nCompare guaranteed base and paid hours at the same location and level. Keep performance pay, evening differentials and after-hours meeting support separate. Grading can distinguish handling escalated customer cases from executive coordination authority. A queue-entry role without review gives less experience than either."
      },
      {
        "id": "automation",
        "question": "What can chat tools and scheduling software take over?",
        "answer": "They handle repetition: drafting routine replies, summarising a transcript, proposing meeting times that fit declared constraints, reminding contributors about deadlines. They do not hold authority. Approving a refund, committing the executive's time or clearing a document for release still needs a named person who can be held to the decision."
      },
      {
        "id": "move",
        "question": "Can I move from service work into executive support?",
        "answer": "Partly. Documentation habits, deadline discipline and calm under pressure transfer. What you must add is multi-party scheduling, document version control and a working sense of disclosure limits. Try a paper scheduling exercise first: if rebuilding a day of logistics feels unbearable, the move will not last."
      }
    ],
    "sourceGroups": [
      {
        "id": "onet",
        "title": "Occupational task references",
        "links": [
          {
            "label": "O*NET OnLine | 43-4051.00",
            "href": "https://www.onetonline.org/link/details/43-4051.00",
            "note": "Task and work-context record for customer service representatives."
          },
          {
            "label": "O*NET OnLine | 43-6011.00",
            "href": "https://www.onetonline.org/link/details/43-6011.00",
            "note": "Task record for executive secretaries and executive administrative assistants."
          },
          {
            "label": "O*NET interest type file",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the RIASEC codes; both occupations are CES."
          }
        ]
      },
      {
        "id": "wages",
        "title": "Wage and projection data",
        "links": [
          {
            "label": "BLS OEWS tables index",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates; annual wages with deciles by occupation."
          },
          {
            "label": "BLS employment projections tables",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 projections including employment change and annual openings."
          },
          {
            "label": "O*NET table: Customer Service Representatives (43-4051.00)",
            "href": "https://www.onetonline.org/link/localwages/43-4051.00",
            "note": "United States annual wage row for Customer Service Representatives, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Executive Secretaries and Executive Administrative Assistants (43-6011.00)",
            "href": "https://www.onetonline.org/link/localwages/43-6011.00",
            "note": "United States annual wage row for Executive Secretaries and Executive Administrative Assistants, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      }
    ]
  },
  {
    "pairId": "customer-service-representatives-vs-executive-secretaries-and-executive-administrative-assistants",
    "locale": "zh-TW",
    "title": "客服專員 vs 主管祕書與行政助理：客戶說「我要見負責人」，週三上午誰能點頭",
    "shortTitle": "客服專員 vs 主管祕書",
    "description": "同一句「週三上午見負責人」，在客服是服務承諾，在祕書是行程承諾。本文比較兩邊各自的決定權、客訴單與行事曆怎麼對接、薪資為何只能按職類與行業層級讀，並附一份可獨立做完的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "客服專員能答應的是「多久回覆、依哪一條規則處理」，主管祕書與行政助理能答應的是「負責人哪個時段可以見」。客戶要求見負責人時，客服先把訴求、金額與時限寫成客訴單，祕書核完行事曆與出席人員再回傳時段；兩邊都不能替對方把話說滿。要判斷自己在哪一側，看最後送出去的是處理結論還是行程確認。",
      "roleA": {
        "badgeTitle": "客服專員",
        "riasecLabel": "何倫 前三維 CES",
        "aliases": "職缺常寫「客服人員」「電話客服」「文字客服」「客訴處理專員」。在電商是訂單與退費，在企業服務是依合約處理技術問題，授權範圍差很多。",
        "keywords": "工單分流、退費權限、回覆時限、結案紀錄"
      },
      "roleB": {
        "badgeTitle": "主管祕書與行政助理",
        "riasecLabel": "何倫 前三維 CES",
        "aliases": "常見名稱還有「董事長祕書」「總經理室專員」「高階主管助理」。有人只排行程與會議，有人兼管公文、用印與機密文件。",
        "keywords": "行程安排、會議資料、議程順序、揭露界線"
      },
      "interviewBoundaryTitle": "面談先問三件：誰能給時間、誰能給補償、誰能改期",
      "interviewBoundaryQuestions": [
        "客戶要求見負責人時，客服可以講到哪一句，是否要先開客訴單？",
        "負責人的行事曆由誰維護？已確認的對外會議，誰有權改期？",
        "退費或補償的金額上限是多少，超過由誰簽核？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CES 與 CES。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一句「週三上午」，要先過客訴單與行事曆兩道關",
      "summary": "把客戶訴求拆成兩條線：客服先確認事實與授權，祕書再確認時段與出席人員。兩條線在「哪一句話可以交給客戶」這個節點合流。",
      "ariaLabel": "客戶要求見負責人時，客服與主管祕書的分工與交接",
      "leftZoneTitle": "客服這一側",
      "leftSteps": [
        {
          "title": "核對案件",
          "detail": "查訂單或合約編號、過往聯繫紀錄，確認客戶講的是哪一筆"
        },
        {
          "title": "決定處理路徑",
          "detail": "依客訴類型與急迫度分流，判斷今天能不能給結論"
        },
        {
          "title": "開立客訴單",
          "detail": "寫明訴求、金額、時限與已說過的承諾，交回正確的處理單位"
        }
      ],
      "centerZoneTitle": "同一張客訴單與同一份行事曆",
      "upperBridge": {
        "title": "往下回時段",
        "line1": "已核過的起訖時間",
        "line2": "可對外提供的資料範圍"
      },
      "lowerBridge": {
        "title": "往上送訴求",
        "line1": "只有負責人能決定的事項",
        "line2": "客戶堅持要談的內容"
      },
      "rightZoneTitle": "主管祕書這一側",
      "rightSteps": [
        {
          "title": "讀行事曆",
          "detail": "看空檔、前後行程與出差，判斷能不能給完整的三十分鐘"
        },
        {
          "title": "確認出席人員",
          "detail": "技術或業務同事不在場時，這場會議還能不能產生結論"
        },
        {
          "title": "回寫紀錄",
          "detail": "把確認時段、出席條件與可提供資料寫回客訴單"
        }
      ]
    },
    "matrix": {
      "title": "同一個辦公室，差別在最後署名的那句話",
      "summary": "以下按決定權、紀錄對象、交付物、節奏、越界點、入行查核與可帶走的能力七項對照，前五項預設展開。",
      "roleAColumn": "客服專員",
      "roleBColumn": "主管祕書與行政助理",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "這一案誰決定",
          "roleA": "在授權表內決定處理方式與回覆時限；超過金額或規則邊界必須往上送，不能自行承諾。",
          "roleB": "決定哪個時段可以對外給、哪些文件可以帶出會議；與負責人行程衝突時由本人拍板。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄要留下什麼",
          "roleA": "工單編號、身分核對、承諾時點、退費或補寄的憑證狀態。",
          "roleB": "會議邀請、出席名單、議程順序、文件版本與機密等級標記。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "完成品長什麼樣",
          "roleA": "一份別人隔天可以直接接手、不必再問客戶一次的處理紀錄。",
          "roleB": "一場準時開始、人到位、資料齊的會議，加上會後分工與追蹤清單。",
          "defaultVisible": true
        },
        {
          "id": "pace",
          "dimension": "一天怎麼被打斷",
          "roleA": "依進線量與時限推進，同時可能開著三條對話，新進線優先於手上這通。",
          "roleB": "依負責人行程推進，一場會議改期會連動六封邀請與一趟差旅。",
          "defaultVisible": true
        },
        {
          "id": "overreach",
          "dimension": "最常越界的一步",
          "roleA": "為了安撫客戶先說「一定可以退」，之後再補簽核。",
          "roleB": "為了敲到時段，先把未定稿的資料送出去，或替負責人答應條件。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "學歷要求落差大，多數看打字與系統操作、話術穩定度、輪班配合；無全國一致資格。",
          "roleB": "多要求專科以上與公文、會議經驗；接觸機敏資料者另做背景查核；無全國一致資格。",
          "defaultVisible": false
        },
        {
          "id": "transfer",
          "dimension": "能帶去別處的能力",
          "roleA": "把情緒性描述整理成可執行條目、在時限內結案、依規留下證據。",
          "roleB": "多方時間協調、文件版本控管、在資訊不對稱下守住揭露界線。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "客戶要週三上午，負責人只剩半小時",
      "summary": "紙上情境：一筆 800 元退費爭議升高到要求見負責人。客服當場可核 500 元；負責人週三只有 10:00–10:30，技術同仁 10:30 之後才有空。",
      "triggerLabel": "訴求超出客服權限，時間窗口又很窄：",
      "triggerBody": "客戶在電話裡說：要嘛週三上午見到負責人，要嘛今天就把 800 元退回去。工單顯示商品已簽收第九天，退費申請停在「待審」，沒有簽核時間。客服正在值班，下一次回電的時限是四十分鐘內。",
      "triggerCaveat": "金額、時段與權限都是紙上設定，只用來練習受理與交接順序，不代表任何公司的實際授權規則，也不構成個案處理建議。",
      "rows": [
        {
          "stage": "先確認能講什麼",
          "roleLabel": "客服專員（受理端）",
          "tone": "roleA",
          "verifiedFacts": "訂單與退費紀錄查得到；800 元超過 500 元上限；週三空檔只有 10:00–10:30。",
          "openGaps": "是否已有簽核人接手、何時接手，系統只顯示待審，沒有節點時間。",
          "actionAndApproval": "照實說明退費在處理中、無法承諾今天入帳，把金額與訴求寫進客訴單；電話中不承諾週三見面。"
        },
        {
          "stage": "核時段與出席",
          "roleLabel": "主管祕書（行程端）",
          "tone": "roleB",
          "verifiedFacts": "10:00–10:30 可給完整三十分鐘；技術同仁 10:30 後才有空；此議題沒有技術在場無法回答。",
          "openGaps": "客戶是否接受 10:30 之後、是否願意線上參加，尚未確認。",
          "actionAndApproval": "提供兩個時段並寫明出席條件，回寫客訴單；改期由負責人本人確認，祕書不代為決定。"
        },
        {
          "stage": "對外只留一句",
          "roleLabel": "客服回電（對外說法）",
          "tone": "roleA",
          "verifiedFacts": "時段已核、資料範圍已定、退費仍在簽核中。",
          "openGaps": "簽核結論何時出來未知，客戶是否接受替代時段未知。",
          "actionAndApproval": "只說已確認的時段與退費處理中，並給下一次主動聯繫的時間；補償交由有權限的人決定。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算完成交接",
      "recoveryAcceptanceCriteria": "客訴單上有訴求、金額、時限三個欄位；時段有日期與起訖時間並註明出席條件；客戶收到的是核過的那句話，而不是「應該可以」。三項齊備才算完成，缺一項就退回重寫。",
      "defenseLayerNote": "把「誰能答應」拆成兩題是關鍵：客服答的是處理規則，祕書答的是負責人的時間，任一方都不能借用對方的權限發言。"
    },
    "payAndCerts": {
      "title": "薪資：兩個職稱，落在不同的統計格子裡",
      "summary": "客服在勞動部調查裡有對應職類，主管祕書與行政助理只有職類與行業層級的數字；兩者統計對象不同，不能相減當成職務差距。",
      "salaryHeading": "為什麼不給一個高低結論",
      "salaryBody": "勞動部職類別薪資調查表 3 列出「電話及網路客服人員」平均經常性薪資每月 41,045 元、全年薪資所得平均 57.4 萬元（民國 114 年 7 月與 113 年全年）；同一職類在批發及零售業的表 9 為每月 38,788 元、全年 50.2 萬元。這是職類層級，含不同規模與不同產品線的客服工作。\n\n主管祕書與行政助理在公開表中沒有獨立職稱，只能讀到表 3「專業祕書」職類在工業及服務業平均每月 55,679 元，以及表 16 同一職類在支援服務業平均每月 48,939 元。兩者同屬職類平均、統計期相同，可作粗略參照；但職類內含不同層級與產業的祕書工作，也不含「主管祕書」這個職稱的專屬分佈，因此不據此與客服的職類數字排序。\n\n美國資料分開讀：客服專員年薪中位數 44,770 美元（第 10 分位 31,750、第 90 分位 63,590），主管祕書與行政助理中位數 76,590 美元（50,560 與 109,850）。市場與制度都不同，只能各自參考。 在臺灣談實際待遇，先看聘僱型態：正職按職等與年終，派遣或約聘按契約與續約條件，輪班與延長工時的給付依勞動基準法與勞動契約辦理。問清楚這三件事，比讀平均值有用。",
      "certs": [
        {
          "name": "客服專員：無全國一致資格",
          "officialScope": "公開職業資料沒有與此職稱一一對應的證照；多數企業以學歷、系統操作、話術考核作為篩選，金融與電信等特許行業另設內部訓練與測驗。",
          "workplaceBoundary": "沒有證照不等於沒有門檻：涉及個資、金流與客訴處理的權限，來自公司授權與內部規範，換一家公司就要重新取得。",
          "verificationTips": "問清楚上線前是否有評量、未通過如何處理、內部認證是否影響排班或調薪。"
        },
        {
          "name": "主管祕書與行政助理：以經歷與查核為主",
          "officialScope": "同樣沒有全國一致資格；招募多核公文寫作、會議安排、文書軟體與保密觀念，接觸機敏資料者另做背景查核。",
          "workplaceBoundary": "能看到人事、財務或未公開案件，處理範圍受個人資料保護法與公司內規雙重限制；權限來自職務指派，不來自職稱。",
          "verificationTips": "面談時確認保密協議涵蓋範圍、文件機密等級怎麼標、違反時如何處理。"
        }
      ],
      "interviewChecklistTitle": "談待遇前先核對四行字",
      "interviewChecklistQuestions": [
        {
          "label": "聘僱型態",
          "question": "是公司正職、定期契約，還是派遣？期滿續約的條件是什麼？"
        },
        {
          "label": "薪資結構",
          "question": "本薪、職務加給與年終各占多少？輪班或值班另有加給嗎？"
        },
        {
          "label": "工時安排",
          "question": "班表多久前公布？假日與連假怎麼排？"
        },
        {
          "label": "升遷路徑",
          "question": "這個位置過去兩年有人往哪裡走？需要補什麼條件？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄各勾一次：想練的手藝，和能接受的日常",
      "summary": "技能與條件分開勾。想做案件結案的人，不必接受隨時被打斷的排班；想做高階支援的人，也要先確認自己受不受得了臨時改期。",
      "skillsHeading": "我想練的能力",
      "skillsOptions": [
        {
          "id": "case-note",
          "track": "roleA",
          "label": "把一段爭執寫成三行事實",
          "summary": "願意把客戶的原話壓縮成時間、金額、訴求，讓下一個人不必再問一遍。",
          "interviewQuestions": [
            "工單欄位是固定的嗎？有沒有必填的承諾時點？"
          ]
        },
        {
          "id": "closure",
          "track": "roleA",
          "label": "在時限內把事情推到有結論",
          "summary": "願意盯着服務時限，不是只回一句「已反映」就算交差。",
          "interviewQuestions": [
            "逾時的工單怎麼處理？會不會列入個人考核？"
          ]
        },
        {
          "id": "calendar",
          "track": "roleB",
          "label": "把多方時間排成能執行的表",
          "summary": "願意處理衝突、留緩衝、算進交通與出差，而不是把格子填滿就好。",
          "interviewQuestions": [
            "負責人的行事曆由誰維護？改期最後由誰決定？"
          ]
        },
        {
          "id": "packet",
          "track": "roleB",
          "label": "讓文件在對的時間到對的人手上",
          "summary": "願意管版本、標機密等級、提前一天催齊，而不是開會前十分鐘才發現缺頁。",
          "interviewQuestions": [
            "會議資料有沒有固定的送件期限與格式？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "shift",
          "track": "roleA",
          "label": "輪班與假日值班",
          "summary": "能接受依班表上下班，假日與連假照常輪值，作息不跟着公務機關走。",
          "interviewQuestions": [
            "一個月大約幾個晚班？換班要提前多久提出？"
          ]
        },
        {
          "id": "emotion",
          "track": "roleA",
          "label": "一天裡多次面對情緒",
          "summary": "能接受被指責之後仍照流程把話講清楚，並且把紀錄寫完整。",
          "interviewQuestions": [
            "有沒有話務品質回饋或心理支持的機制？"
          ]
        },
        {
          "id": "interrupt",
          "track": "roleB",
          "label": "計畫隨時被推翻",
          "summary": "能接受上午排好的會議下午改期，並重新協調所有人。",
          "interviewQuestions": [
            "臨時插入的會議多不多？有沒有約定的優先順序？"
          ]
        },
        {
          "id": "confidential",
          "track": "roleB",
          "label": "知道很多但不能說",
          "summary": "能接受掌握未公開訊息卻不對外透露，包括對同事。",
          "interviewQuestions": [
            "機密範圍怎麼界定？離職後義務還有多久？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次「客戶要見主管」的例子說：誰先接、誰核時間、最後由誰對外回話？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用真實的工單紀錄、會議資料清單與班表，判斷這個職務是只符合你的技能興趣，還是連日常節奏也能接受。",
      "offlinePrintHint": "列印後兩欄用不同顏色勾，並在空白處寫下你最不能接受的那一項，面談時先問它。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上練習：一張客訴單加一次排時段",
      "summary": "任選一軌，用下方模擬資料做五分鐘紙上交接。",
      "publicLinksHeading": "可以對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 43-4051.00 任務條目",
          "href": "https://www.onetonline.org/link/details/43-4051.00"
        },
        {
          "label": "O*NET 43-6011.00 任務條目",
          "href": "https://www.onetonline.org/link/details/43-6011.00"
        },
        {
          "label": "勞動部職類別薪資調查表 3",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "客服軌 · 客訴單與第一次回電",
        "instruction": "寫能說的話與不能承諾的事，並列差額、核准人、時限及回電時段。"
      },
      "taskB": {
        "title": "祕書軌 · 時段核實與回傳單",
        "instruction": "寫可約時段、技術負責人無法出席時可談的內容、可發資料及改期權責人。"
      },
      "rubricTitle": "自查：只用題面數字對一遍",
      "rubricHeading": "按所選軌核對",
      "rubricPassRule": "核對兩條共用項及所選軌的那一條。",
      "rubricItems": [
        "共用｜分開已知事項及待確認決定。",
        "共用｜寫核准人及可對外承諾的界線。",
        "客服｜差額 300 元，交主管核准，回電時段正確。",
        "行政｜技術負責人出席時才安排技術決議。"
      ],
      "sampleAnswerALabel": "客服軌樣答：",
      "sampleAnswerA": "退款 800 元申請已登錄待審，不能承諾今天入帳或週三見面。客服權限 500 元，差額 300 元由主管在 24 個工作小時內核准。下個整點起四十分鐘內回電，核准結果另外通知。",
      "sampleAnswerBLabel": "祕書軌樣答：",
      "sampleAnswerB": "可提週三 10:00–10:30 遠端談原則，不做技術決議。有決議需求，另核對兩位都能出席的時段，由主管確認。只發訂單狀態與退款流程頁。改期先獲主管同意，再更新邀請。 退款仍由主管核准，不能承諾何時入帳。",
      "factSummary": "模擬訂單送達九天，客戶要退 800 元、週三上午面談，否則要求當天入帳。申請待審，無核准時間。客服權限 500 元，超額由主管在 24 個工作小時內核准；下個整點起四十分鐘內回電。轉呈單寫訴求、金額、期限。\n\n主管週三 10:00–10:30 有空，技術負責人只在 10:30 後有空，客戶可遠端參加。技術決議須技術負責人出席，改期由主管確認。可發訂單狀態及退款流程頁；內部核准畫面與成本表不外流。\n\n紙上回條另留客戶回電方式。若系統沒有核准時間，就寫核准待查，不從送達日期回推。另確認寄出的資料版本能與案件相對。"
    },
    "tools": {
      "title": "先分清楚手上要給的是哪一種承諾",
      "summary": "一邊在等回覆，一邊在等開會。四個入口依你現在的處境挑一個，不必全開。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "兩職對照",
          "tone": "neutral",
          "title": "兩職任務對照表",
          "description": "挑一個受理類與一個支援類職務，逐項看誰決定、誰留紀錄。",
          "purposeHint": "兩份職缺說明都寫溝通協調，看不出哪一份要背時限時使用。",
          "ctaLabel": "開始對照",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "面談提問工作單",
          "description": "把權限、時限、班表三類問題寫成一頁，面談時照着問。",
          "purposeHint": "怕面談問得太籠統，回來才發現沒問清退費權限。",
          "ctaLabel": "打開工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫六型興趣量表",
          "description": "看你更願意反覆核對流程，還是更願意推動事情落地。",
          "purposeHint": "兩職代碼相同，想確認自己偏好哪一類活動時先做這項。",
          "ctaLabel": "測職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "工作型態與壓力偏好",
          "description": "整理你對輪班、被打斷與保密壓力的耐受度。",
          "purposeHint": "兩個方向都不排斥，但不確定能不能長期上晚班時使用。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職個別檔案",
      "profileLinks": [
        {
          "label": "客服專員",
          "href": "/zh-TW/career/jobs/customer-service-representatives"
        },
        {
          "label": "主管祕書與行政助理",
          "href": "/zh-TW/career/jobs/executive-secretaries-and-executive-administrative-assistants"
        }
      ]
    },
    "faqs": [
      {
        "id": "can-promise",
        "question": "客戶要見負責人，客服可以直接答應時間嗎？",
        "answer": "不行。客服能答的是處理規則與回覆時限，具體時段要由維護負責人行事曆的一方核過空檔與出席人員後才能對外給。可靠順序是客服先開客訴單、祕書回傳可選時段、客服再回覆客戶，中間任何一步都不能跳。"
      },
      {
        "id": "choose",
        "question": "這兩個職務怎麼選？",
        "answer": "看你願意背哪一種壓力。願意依規則把案件推到結案、能接受隨時被打斷與輪班，選客服；願意協調多方時間、管文件版本、守住揭露界線，選主管祕書與行政助理。兩職興趣代碼都是 CES，別只看代碼，要看最後送出去的是處理結論還是行程確認。"
      },
      {
        "id": "tw-entry",
        "question": "在臺灣入行需要什麼條件？",
        "answer": "兩職都沒有全國一致的強制資格。客服多依學歷、打字與系統操作、話術測驗篩選，金融與電信等特許行業另辦內部訓練；主管祕書多要求專科以上與公文、會議經驗，接觸機敏資料者另做背景查核。職缺寫的「相關經驗」要問清年限與產業。"
      },
      {
        "id": "tw-pay",
        "question": "兩職的待遇可以直接比嗎？",
        "answer": "不能直接比。客服在勞動部調查裡有「電話及網路客服人員」職類，每月 41,045 元、全年 57.4 萬元；主管祕書與行政助理只有表 3「專業祕書」職類 55,679 元、表 16 支援服務業 48,939 元，職類內含不同層級，不含該職稱的專屬分佈。實際待遇還取決於聘僱型態與輪班加給。\n\n同縣市同職等先用保證班次及月薪折算，工單獎金、夜間排班和會議加班另計。客服看疑難處理與往上送審，行政看保密和議程協調。若只登打案件而看不到覆核結果，相關成長有限。"
      },
      {
        "id": "ai",
        "question": "智能客服與行程工具能接手哪些工作？",
        "answer": "能接手重複的部分：回覆常見問題、把對話整理成摘要、依條件初排會議、提醒送件期限。不能接手的是判斷與責任：這筆退費能不能核、這個時段能不能給、哪份文件可以帶出會議。工具給的建議要有人對回原件，送出去的話仍由人負責。"
      },
      {
        "id": "switch",
        "question": "從客服轉做行政支援，哪些經驗帶得走？",
        "answer": "帶得走的是紀錄習慣、時限意識與面對情緒的穩定度；要補的是多方行程協調、文件版本控管與機密界線。反向轉則帶得走會議與公文訓練，要補的是系統操作速度、進線節奏與退費規則。轉職前先做一次紙上排時段，看自己能不能長期處理改期衝突。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-wage",
        "title": "臺灣薪資統計出處",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查表 3（工業及服務業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "電話及網路客服人員職類每月 41,045 元、全年 57.4 萬元；同表另有「專業祕書」職類每月 55,679 元，未單列主管祕書。"
          },
          {
            "label": "勞動部｜表 9 批發及零售業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435009.ods",
            "note": "同一客服職類於本業別為每月 38,788 元、全年 50.2 萬元。"
          },
          {
            "label": "勞動部｜表 16 支援服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435016.ods",
            "note": "行業平均每月 48,939 元，為行業層級，非職稱專屬數值。"
          }
        ]
      },
      {
        "id": "onet",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜43-4051.00",
            "href": "https://www.onetonline.org/link/details/43-4051.00",
            "note": "美國客服專員任務與工作情境，不構成臺灣任用依據。"
          },
          {
            "label": "O*NET OnLine｜43-6011.00",
            "href": "https://www.onetonline.org/link/details/43-6011.00",
            "note": "美國主管祕書與行政助理任務條目。"
          },
          {
            "label": "主計總處｜職業標準分類",
            "href": "https://ws.dgbas.gov.tw/001/Upload/463/attachment/11196/90027/141413555071.pdf",
            "note": "職類歸屬與名稱對照用。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪資資料（不可換算）",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，按職業公布中位數與分位。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-marriage-and-family-therapists",
    "locale": "zh",
    "title": "教育指导与职业顾问 vs 婚姻与家庭治疗师：学生说“我不想回家”，谁能把家长叫来",
    "shortTitle": "教育指导与职业顾问 vs 婚姻家庭治疗师",
    "description": "同一句“我不想回家”，在学校是出勤与升学问题，在咨询室是关系与安全问题。本文比较两侧的受理范围、记录归属、家长知情与转介门槛，说明哪一步必须换人接手，并给一份只用题面数字就能做完的纸面练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "学校一侧做的是教育场景内的支持：出勤、学业、升学与生涯选择，记录进学生档案与辅导记录，家长知情范围由学校制度与法律划定。婚姻与家庭治疗师做的是关系系统的评估与干预，需要当事人知情同意，涉及心理治疗与精神障碍判断时只能由具备相应资格的人在法定范围内进行。学生说“不想回家”时，学校先做安全与出勤处置，是否进入治疗由具备资格的机构判断，不由学校代替。",
      "roleA": {
        "badgeTitle": "教育指导与职业顾问",
        "riasecLabel": "霍兰德 前三维 SCE",
        "aliases": "学校里的名称有“心理健康教师”“生涯规划教师”“辅导员”“班主任兼心理老师”；校外的称“升学顾问”“生涯咨询师”。同一职名在校内受学校制度约束，在校外按机构合同办事。",
        "keywords": "出勤跟进、学业预警、升学路径、家长沟通"
      },
      "roleB": {
        "badgeTitle": "婚姻与家庭治疗师",
        "riasecLabel": "霍兰德 前三维 SIA · 档案码 SI",
        "aliases": "常见写法“家庭治疗师”“伴侣咨询师”“婚姻家庭咨询”。在医疗机构、社会服务机构与独立执业三种场景里，能做什么、能不能下诊断，差别很大。",
        "keywords": "关系评估、会谈结构、知情同意、转介判断"
      },
      "interviewBoundaryTitle": "接案前必须问清：谁能看记录、什么情况必须上报",
      "interviewBoundaryQuestions": [
        "学生或家庭的信息，哪些会写进档案，谁能调阅，保留多久？",
        "出现自伤、伤人风险时，机构的处置流程是什么，谁在多久内决定？",
        "涉及需要药物治疗或诊断的情况，转介到哪一类机构，由谁陪同？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SCE 与 SI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一条“不想回家”，先在校内走完安全与出勤，再决定是否转介",
      "summary": "把这件事拆成两条线：学校侧处理出勤、家长沟通与校内支持；专业侧判断是否需要评估与治疗。两条线在“谁接手、接到什么程度”这个节点合流。",
      "ariaLabel": "学生表达不想回家时学校辅导与家庭治疗的职责分工与转介",
      "leftZoneTitle": "学校这一侧",
      "leftSteps": [
        {
          "title": "先看安全与出勤",
          "detail": "核对缺勤天数、缺勤日期、有无自伤或受伤迹象，按校规启动相应流程"
        },
        {
          "title": "做校内支持",
          "detail": "安排补课、调整座位或作息、约定固定谈话时间，先稳住上学的连续性"
        },
        {
          "title": "联系家长并留痕",
          "detail": "说明已观察到的事实与校内安排，避免在电话里给家庭关系下结论"
        }
      ],
      "centerZoneTitle": "同一份辅导记录与同一套转介标准",
      "upperBridge": {
        "title": "接回学校",
        "line1": "是否可以继续上课",
        "line2": "需要哪些校内配合"
      },
      "lowerBridge": {
        "title": "转出判断",
        "line1": "出现需要专业评估的信号",
        "line2": "校内支持已不足以维持安全"
      },
      "rightZoneTitle": "专业这一侧",
      "rightSteps": [
        {
          "title": "说明规则",
          "detail": "讲清保密范围、例外情形、记录方式与费用，取得知情同意"
        },
        {
          "title": "评估关系系统",
          "detail": "看家庭互动、沟通模式与风险因素，不替任何一方定罪"
        },
        {
          "title": "定目标与次数",
          "detail": "写清会谈目标、预计次数与复评节点，超范围即转介"
        }
      ]
    },
    "matrix": {
      "title": "都坐在对面听人说话，权限与记录完全不同",
      "summary": "按服务对象、决定权、记录归属、交付物、风险处置、入行与越界点七项对照。前五项默认展开。",
      "roleAColumn": "教育指导与职业顾问",
      "roleBColumn": "婚姻与家庭治疗师",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "client",
          "dimension": "服务对象是谁",
          "roleA": "在册学生为主，家长与班主任是必要的工作对象，但学生是服务核心。",
          "roleB": "伴侣、家庭或其中的主要成员，谁到场、谁同意，决定这次会谈能不能进行。",
          "defaultVisible": true
        },
        {
          "id": "authority",
          "dimension": "这一次谁决定",
          "roleA": "在学校制度内决定支持方式与跟进频率；停课、处分、转学等处置由学校按程序决定。",
          "roleB": "与当事人共同决定会谈目标与频率；涉及诊断与用药，决定权在具备相应资格的医疗环节。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "记录归谁、谁能看",
          "roleA": "进学校辅导记录与学生档案，班主任、年级组与家长按制度调阅，转学时可随档流转。",
          "roleB": "进机构病历或咨询记录，仅限当事人授权与法定例外；不进入学校档案。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份可执行的上学方案：谁在什么时间做什么，出勤怎么跟，家长配合到哪一步。",
          "roleB": "一份有目标与复评节点的会谈计划，以及阶段性评估结论与转介建议。",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "出现风险时怎么办",
          "roleA": "按校规启动报告与通知，先保安全与到场，再谈原因；不在电话里做临床判断。",
          "roleB": "按执业规范与机构流程处置风险，必要时联系监护人并转介医疗，记录处置时间点。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "校内岗位多要求教师资格，心理或生涯方向另看专业背景与培训；校外顾问以学历与案例为主。",
          "roleB": "涉心理治疗须由具备相应资格者在法定范围执业；仅有培训证书不等于可以执业。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "把“家里有问题”写进档案，或在家长面前替学生下结论。",
          "roleB": "在没有授权的情况下与学校通电话透露会谈内容，或对未到场成员作诊断式判断。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "两周缺勤三天，成绩从 78 掉到 61",
      "summary": "纸面模拟：学生已连续三个上课日上午缺勤，成绩由 78 降到 61。题面无自伤陈述。本题设定连续缺勤满五天，辅导负责人当日放学前登记转介。新增安全陈述径直交指定负责人。",
      "triggerLabel": "缺勤与情绪信号同时出现，但还没到校规门槛：",
      "triggerBody": "班主任把学生带到辅导室。现有材料：两周出勤记录（缺 3 天，均为上午）、两次谈话摘要、一次家长电话记录（母亲回复“家里的事不用学校管”）。学生没有自伤语句，也没有明显外伤。距离下一次月考还有 12 天。",
      "triggerCaveat": "天数、分数、门槛与对话均为纸面设定，只用于练习受理顺序与转介判断，不对应任何真实个案，也不构成心理或医疗建议。",
      "rows": [
        {
          "stage": "先确认事实与门槛",
          "roleLabel": "教育指导与职业顾问（校内）",
          "tone": "roleA",
          "verifiedFacts": "两周缺勤 3 天；成绩由 78 降至 61；无自伤语句；校规门槛为连续缺勤 5 天或出现自伤语句。 在这个模拟记录中，三次缺勤发生在最近连续三个上课日，中间没有到校记录，每次都按触发规则计作一天缺勤。",
          "openGaps": "缺勤当天的具体去向、家庭近期变化，现有记录都没有。",
          "actionAndApproval": "按现有材料做校内支持并约固定谈话；是否启动报告按校规判断，不擅自升级也不压下不报。"
        },
        {
          "stage": "判断能否在校内解决",
          "roleLabel": "学校辅导负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "家属已联系机构。校方可以提供出勤、成绩变化与安全观察，不传会谈笔记和家庭细节。",
          "openGaps": "家长态度是否会变化、学生是否愿意让家长知道谈话内容，均未知。",
          "actionAndApproval": "安排一周两次谈话并记录出勤；若再连续缺勤 2 天即达门槛，届时按程序报告并启动转介。"
        },
        {
          "stage": "转介与信息边界",
          "roleLabel": "婚姻与家庭治疗师（专业侧）",
          "tone": "roleB",
          "verifiedFacts": "家属已联系机构；学生同意参加首次会谈；学校只提供出勤与安全相关事实。",
          "openGaps": "家庭其他成员是否愿意到场、费用由谁承担，尚未确定。",
          "actionAndApproval": "首次会谈说明保密范围与例外并取得同意；只向学校回覆能否正常上课与安全注意事项，不回覆会谈内容。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况下这次交接算站得住",
      "recoveryAcceptanceCriteria": "校内记录列缺勤、成绩变化与已安排支持。转介列门槛和负责人。学校向临床只交出勤、成绩变化和安全观察；临床向学校只回到校能力与安全事项。会谈笔记和家庭细节不交换。",
      "defenseLayerNote": "两侧的分界线不在“谁更懂孩子”，而在权限：学校能决定上学安排但不能做治疗，治疗师能处理关系但不能替学校决定出勤与处分。"
    },
    "payAndCerts": {
      "title": "薪酬：两个职业落在不同行业门类，且都不是职业级数字",
      "summary": "公开工资统计按行业门类发布，教育门类与卫生和社会工作门类各有一个平均数。两个数字行业不同、岗位构成不同，相减得到的是行业差，不是这两个职业的收入差。",
      "salaryHeading": "为什么这里只给行业参照",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，教育门类非私营单位就业人员年平均工资 133,539 元、私营 63,908 元；卫生和社会工作门类非私营 146,266 元、私营 75,631 元；全国城镇非私营单位合计为 129,441 元。三条都是行业或合计口径，含该门类全部岗位，没有分职业。\n\n这意味着一件事：这两个职业的国内职业级工资，本轮没有取得可比数值。把 133,539 与 146,266 相减得到的 12,727 元，是教育门类与卫生门类的行业均值差，不能读成“治疗师比顾问多挣一万二”。\n\n境外资料（美国市场，不能换算成国内待遇）：BLS 2025 年 5 月 OEWS 口径下，教育、指导与职业顾问年薪中位数 64,330 美元，第 10 分位 45,020、第 90 分位 104,770，就业约 353,310 人，2025–2035 年预计增长 2.9%，年均空缺约 27,800 个；婚姻与家庭治疗师中位数 66,940 美元，第 10 分位 44,650、第 90 分位 123,730，OEWS 就业估计为 66,740 人；就业预测系列的 2025 年基期为 76,300 人，预计增长 13.5%，年均空缺约 6,900 个。两岗的美国 OEWS 工资可以在同一统计口径内对照。就业预测基期、工资调查就业估计和中国行业工资须分别阅读。 在国内看实际收入，先看聘用方式：校内岗位按事业单位岗位等级与绩效发放，校外机构按课时或个案分成，独立执业要自己承担场地与督导成本。这三条比行业均值更能解释你到手多少。",
      "certs": [
        {
          "name": "校内教育指导与职业顾问：教师资格为前提",
          "officialScope": "中小学从事心理健康教育或生涯指导的岗位，通常要求相应学段教师资格；心理专业背景与专项培训因地区与学校而异。",
          "workplaceBoundary": "教师资格不等同于心理治疗资格。校内可以做支持、评估与转介，不能替代医疗机构的诊断与治疗。",
          "verificationTips": "问清岗位要求哪一类教师资格、是否要求心理学相关专业、入职后是否有督导。"
        },
        {
          "name": "婚姻与家庭治疗师：执业资格依场景而定",
          "officialScope": "涉及心理治疗与精神障碍判断，须由具备相应资格的人员在法定范围内进行；仅持有培训证书不构成执业资格。",
          "workplaceBoundary": "在医疗机构、社会服务机构与独立执业三种场景，可开展的业务范围不同，须按机构许可与个人注册范围核对。",
          "verificationTips": "核对执业证书的注册范围与有效期，问清督导安排与转介通道。"
        }
      ],
      "interviewChecklistTitle": "入职前核四件事，别只看头衔",
      "interviewChecklistQuestions": [
        {
          "label": "岗位性质",
          "question": "是学校编制、机构聘用还是项目制？考核由谁做？"
        },
        {
          "label": "业务范围",
          "question": "这个岗位能独立开展哪些工作，哪些必须转介？"
        },
        {
          "label": "督导与支持",
          "question": "有没有固定督导？遇到风险个案，多久内能得到支持？"
        },
        {
          "label": "记录责任",
          "question": "记录由谁保管、保存多久、家长或学校能否调阅？"
        }
      ]
    },
    "checklist": {
      "title": "两栏对照：愿意练的对话能力，和能承受的制度约束",
      "summary": "技能与条件分开勾。想做校内支持的人，要接受记录会被多方调阅；想做治疗的人，要接受严格的保密与例外规则。",
      "skillsHeading": "我想练的能力",
      "skillsOptions": [
        {
          "id": "intake",
          "track": "roleA",
          "label": "把一次谈话变成可执行的安排",
          "summary": "愿意把“我不想回家”转成谁在什么时间做什么，而不是停在共情。",
          "interviewQuestions": [
            "辅导记录有哪些必填字段？跟进频率怎么定？"
          ]
        },
        {
          "id": "referral",
          "track": "roleA",
          "label": "判断什么时候该换人接手",
          "summary": "愿意承认校内支持有边界，按标准启动转介而不是硬撑。",
          "interviewQuestions": [
            "学校的转介标准写在哪里？谁签字启动？"
          ]
        },
        {
          "id": "structure",
          "track": "roleB",
          "label": "把会谈结构化",
          "summary": "愿意写清目标、次数与复评节点，而不是一直谈下去。",
          "interviewQuestions": [
            "机构对会谈次数有没有上限或复评要求？"
          ]
        },
        {
          "id": "consent",
          "track": "roleB",
          "label": "把规则讲在开始之前",
          "summary": "愿意在第一次会谈就说明保密范围、例外与费用，并留下同意记录。",
          "interviewQuestions": [
            "知情同意的模板由机构提供还是自拟？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "school-hours",
          "track": "roleA",
          "label": "跟着校历走，也要处理突发",
          "summary": "能接受固定课表加临时危机处理，假期与考试季节奏差别大。",
          "interviewQuestions": [
            "每周固定课时多少？突发事件如何调课？"
          ]
        },
        {
          "id": "multi-party",
          "track": "roleA",
          "label": "同时面对学生、家长与同事",
          "summary": "能接受三方期待不一致，还要把话说到都能执行。",
          "interviewQuestions": [
            "家长与学校意见冲突时，按什么顺序处理？"
          ]
        },
        {
          "id": "evening",
          "track": "roleB",
          "label": "晚间与周末的会谈时段",
          "summary": "能接受家庭只有下班后能到，工作时间向后延。",
          "interviewQuestions": [
            "晚间时段怎么安排？是否有补休？"
          ]
        },
        {
          "id": "limits",
          "track": "roleB",
          "label": "守住保密与例外的界线",
          "summary": "能接受对学校、单位保持沉默，同时在风险出现时按规范报告。",
          "interviewQuestions": [
            "风险报告的流程与记录由谁复核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一个“学生不愿让家长知道”的例子问：学校侧怎么处理，专业侧怎么处理，两边在哪里交接？"
      ],
      "crossTrackNote": "两栏可交叉勾。用真实的辅导记录格式、转介单与知情同意书，判断这个岗位是只符合你的对话兴趣，还是连记录与制度约束也能接受。",
      "offlinePrintHint": "打印后把两栏分别用圈和勾标记，再在空白处写下你最不能接受的约束，面谈时先确认它是否真的存在。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面练习：一次校内跟进加一次转介",
      "summary": "任选一轨，五分钟用下列模拟材料写一张纸面交接单。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 21-1012.00 任务条目",
          "href": "https://www.onetonline.org/link/details/21-1012.00"
        },
        {
          "label": "O*NET 21-1013.00 任务条目",
          "href": "https://www.onetonline.org/link/details/21-1013.00"
        },
        {
          "label": "国家统计局｜2025 年分行业工资公报",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（教学设定）：",
      "taskA": {
        "title": "学校轨 · 一周跟进单",
        "instruction": "算离通报门槛差多少天。自选四十分钟会谈的两个时段，列给家长的事实与支持，并写明触发后由谁何时通报。"
      },
      "taskB": {
        "title": "专业轨 · 首次会谈说明与回覆边界",
        "instruction": "按题面算距学校触发线的缺勤天数。列同意人和保密例外，再写可回学校的两类信息和须保留的内容。"
      },
      "rubricTitle": "自查：数字与权限都对得上题面",
      "rubricHeading": "按所选轨检查",
      "rubricPassRule": "核对两条共用项和你选择的那一轨。",
      "rubricItems": [
        "共用一｜算清楚：门槛 5 天 − 已缺 3 天 = 还差 2 天，且写明这 2 天是连续缺勤才触发。",
        "共用｜校方给出勤、成绩变化及安全观察；临床回到校能力及安全注意事项；均不交会谈笔记和家庭细节。",
        "学校轨｜家长沟通只陈述事实与安排，没有替家庭下结论，也没有承诺“学校会解决”。",
        "专业轨｜首次会谈即说明保密例外并取得同意，回覆学校的内容限于能否上课与安全事项。"
      ],
      "sampleAnswerALabel": "学校轨样答：",
      "sampleAnswerA": "已连缺三天，须再连续缺两天才到五天门槛。建议周二谈到校困难，周五排补课，每次四十分钟。给家长写缺勤和成绩变化，说明会谈和补课安排，只转交出勤、成绩及安全观察。若再连续两天缺勤，辅导负责人在当日放学前通报并启动转介。 目前未记录自伤陈述；本题若另收到安全陈述，径直交指定负责人。 临床回校只给到校能力及安全事项；不交会谈笔记或家庭细节。",
      "sampleAnswerBLabel": "专业轨样答：",
      "sampleAnswerB": "已连缺三天，再连续缺两天才到五天；未触发，题面也未记录自伤陈述。先请到场者签知情同意，未成年人另核监护人同意。本题保密例外为自伤或伤人风险、疑似未成年人受伤害及法定通报事项，交负责人按机构流程处理。只向学校回覆到校能力和安全注意事项，不提供会谈笔记与家庭细节。 校方仅提供出勤、成绩变化和安全观察。",
      "factSummary": "模拟个案：最近三个上课日上午连续缺席，均计缺勤，成绩从 78 降到 61。题面未记录自伤陈述。本题约定缺勤连续满五天，由辅导负责人当日放学前登记转介；若另有安全陈述，径直交指定负责人；本周可约两次各四十分钟。\n\n学校可转交出勤、成绩变化与安全观察，不能转交谈话笔记或家庭细节。临床只回覆到校能力和安全注意事项。到场人员签知情同意，未成年人另核监护人同意。模拟保密例外为自伤或伤人风险、疑似未成年人受伤害及依法通报，交机构负责人处理。"
    },
    "tools": {
      "title": "先分清这是上学问题还是治疗问题",
      "summary": "校内的支持与校外的治疗不是同一条流水线。四个入口按你现在缺的那块信息来选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职责边界对照器",
          "description": "把两个岗位的任务、记录与权限并排放，看哪一步必须换人。",
          "purposeHint": "学校与机构都说“我们会支持”，却分不清谁写记录、谁能下判断时使用。",
          "ctaLabel": "对比职责",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "转介问题清单",
          "description": "把门槛、记录归属、督导安排写成可当面问的几条。",
          "purposeHint": "准备面谈学校岗或机构岗，怕问得太抽象时用。",
          "ctaLabel": "打开清单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德兴趣自评",
          "description": "看你的兴趣更偏组织与帮助，还是偏理解与分析。",
          "purposeHint": "两个方向都想做，想先确认活动偏好时先做这项。",
          "ctaLabel": "做兴趣自评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "职业规划与工作风格",
          "description": "梳理你对制度约束、情绪负荷与记录责任的接受度。",
          "purposeHint": "不排斥助人工作，但不确定能否长期面对风险个案时使用。",
          "ctaLabel": "看工作风格",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案入口",
      "profileLinks": [
        {
          "label": "教育指导与职业顾问",
          "href": "/zh/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "婚姻与家庭治疗师",
          "href": "/zh/career/jobs/marriage-and-family-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-handles",
        "question": "学生说不想回家，学校顾问能直接处理吗？",
        "answer": "能处理的是校内部分：核缺勤与安全、安排支持、联系家长并留下记录。涉及家庭关系评估与治疗，需要由具备相应资格的专业人员在法定范围内进行。学校的责任是判断何时达到转介条件并把人送到对的机构，而不是自己把这部分做完。"
      },
      {
        "id": "difference",
        "question": "这两个职业最关键的差别是什么？",
        "answer": "服务对象与权限。教育指导与职业顾问服务在册学生，决定上学安排与校内支持，记录进学校档案；婚姻与家庭治疗师服务工作对象的关系系统，需要知情同意，涉及治疗与诊断必须在法定执业范围内。判断方法很直接：谁能在文件上签字决定出勤与处分，谁只能在评估报告上签名。"
      },
      {
        "id": "record",
        "question": "两边的记录会互相流通吗？",
        "answer": "不会自动流通。学校辅导记录进学生档案，家长与校内相关人员按制度调阅；治疗记录留在机构，仅当事人授权或法定例外时可提供。两边通常只交换“能否正常上课、有哪些安全注意事项”这类信息，会谈内容不外传。"
      },
      {
        "id": "pay",
        "question": "两个职业的收入能比较吗？",
        "answer": "用公开统计比不出来。教育门类 2025 年非私营单位年平均 133,539 元、私营 63,908 元，卫生和社会工作门类为 146,266 元与 75,631 元，都是行业门类口径，未分职业。两者相减是行业差，不是职业差。实际收入取决于聘用方式、课时或个案分成与督导成本。\n\n同地同级对照保证聘期或有薪课时，督导、锁定课次、取消和自付培训分开。学校侧的分级证据是有记录的支持和转介协调，专业侧看持证范围、受督导责任及正式复核。只做排课录单和宣传不等同有这些职责。"
      },
      {
        "id": "ai",
        "question": "AI 能在这两个岗位做哪些事？",
        "answer": "能接手的是文书与整理：归整谈话要点、生成跟进清单、提醒复评时间、把公开的升学信息整理成对比表。不能接手的是判断与关系：风险评估、转介决定、治疗目标与知情同意，都必须由有资格的人当面完成并承担责任。工具整理的内容也要有人对照原始记录核过。"
      },
      {
        "id": "switch",
        "question": "从学校顾问转做家庭治疗，需要补什么？",
        "answer": "要补的是三块：系统的关系评估训练、法定执业资格、以及严格的保密与记录规范。能带走的是与青少年和家长的沟通经验、对学校系统的理解。反过来从治疗转学校，要补的是班级与校规运作、家长沟通的边界，以及记录会被多方调阅这一现实。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位工资分行业明细",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "教育门类 133,539／63,908 元；卫生和社会工作门类 146,266／75,631 元；全国非私营合计 129,441 元。均为行业口径。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜21-1012.00",
            "href": "https://www.onetonline.org/link/details/21-1012.00",
            "note": "美国教育、指导与职业顾问的任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜21-1013.00",
            "href": "https://www.onetonline.org/link/details/21-1013.00",
            "note": "美国婚姻与家庭治疗师的任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：SCE 与 SI。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪酬与预测（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，按职业发布中位数与分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就业变化与年均空缺，市场为美国。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-marriage-and-family-therapists",
    "locale": "en",
    "title": "School Counselors vs. Marriage and Family Therapists: When a Student Says I Don't Want to Go Home",
    "shortTitle": "School counseling vs. family therapy",
    "description": "The same sentence means attendance and academic risk in a school, and relational safety in a therapy room. This comparison sets out who may assess, who owns the record, when a referral is mandatory, and what each side may legally say to the other.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A school counselor works inside the education system: attendance, course load, graduation paths and referrals, with official school records and referral rules. A marriage and family therapist works with a relational system under informed consent, and any diagnosis or treatment sits with a licensed clinician acting inside a defined scope. When a student says they do not want to go home, the school handles safety and attendance first, and the clinical question is answered by the clinical side, not by the school on its behalf.",
      "roleA": {
        "badgeTitle": "School counselor, K-12",
        "riasecLabel": "Holland top 3 SCE",
        "aliases": "Posted as guidance counselor, school counselor, college and career advisor, or student support specialist. The same title covers a caseload of 200 and a caseload of 600, which changes the job more than the wording does.",
        "keywords": "attendance follow-up, academic warning, postsecondary planning, parent contact"
      },
      "roleB": {
        "badgeTitle": "Family therapist, licensed",
        "riasecLabel": "Holland top 3 SIA · profile code SI",
        "aliases": "Posted as family therapist, couples counselor, or clinical therapist. Practice settings range from a community agency to a group practice to a hospital unit, and scope follows the license and the setting.",
        "keywords": "relational assessment, session structure, informed consent, referral judgment"
      },
      "interviewBoundaryTitle": "Ask before accepting a case: who reads the file, who must be told",
      "interviewBoundaryQuestions": [
        "Which parts of my notes become part of the student record, who can request them, and how long are they kept?",
        "If risk appears, what is the escalation path, and who decides within what window?",
        "When medication or diagnosis may be needed, where do we refer, and who tells the family?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SCE and SI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Attendance and safety first, then a decision about referral",
      "summary": "One track stays inside the school and handles absence, support and parent contact. The other track decides whether assessment or treatment is needed. They meet at the question of who takes over and how far.",
      "ariaLabel": "Division of work between a school counselor and a family therapist when a student refuses to go home",
      "leftZoneTitle": "School side",
      "leftSteps": [
        {
          "title": "Check safety and absence",
          "detail": "Count the absences, list the dates, look for injury or self-harm signals, then follow the district procedure"
        },
        {
          "title": "Stabilize attendance",
          "detail": "Arrange make-up work and a predictable check-in slot so school stays continuous"
        },
        {
          "title": "Contact home and log it",
          "detail": "Report observed facts and school arrangements; do not diagnose the family on the phone"
        }
      ],
      "centerZoneTitle": "One counseling file and one referral threshold",
      "upperBridge": {
        "title": "Return to school",
        "line1": "Whether attendance can continue",
        "line2": "Which accommodations are needed"
      },
      "lowerBridge": {
        "title": "Refer out",
        "line1": "Signals that need clinical assessment",
        "line2": "School support no longer holds safety"
      },
      "rightZoneTitle": "Clinical side",
      "rightSteps": [
        {
          "title": "State the rules",
          "detail": "Cover confidentiality, its limits, record keeping and fees, then obtain consent"
        },
        {
          "title": "Assess the system",
          "detail": "Look at interaction patterns and risk factors rather than assigning blame to one member"
        },
        {
          "title": "Set goals and length",
          "detail": "Write goals, expected number of sessions and a review point; refer out when the case exceeds scope"
        }
      ]
    },
    "matrix": {
      "title": "Both sit and listen, but the paperwork and the authority diverge",
      "summary": "UCLA’s career guide separates secondary school and college advising from marriage and family therapy. A school-facing applicant can discuss what belongs in an attendance plan, college or career guidance, and a referral record. A therapy applicant can discuss the scope of supervised training, the family relationship work and documentation standards. This is a career guidance comparison. Read current state licensing rules and the hiring institution’s role definition separately.\n\nSeven dimensions: who the client is, who holds the pen, where the record lives, what gets delivered, risk handling, entry screening and the step most likely to overreach.",
      "roleAColumn": "School counselor",
      "roleBColumn": "Marriage and family therapist",
      "expandButtonLabel": "Show 2 more: What the hiring screen tests, Where the line usually breaks",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "client",
          "dimension": "Whose problem is being served",
          "roleA": "An enrolled student, with parents and teachers as necessary counterparts rather than the client.",
          "roleB": "A couple, a family, or the members who attend; who shows up and who consents decides whether the session happens.",
          "defaultVisible": true
        },
        {
          "id": "pen",
          "dimension": "Who holds the pen here",
          "roleA": "Decides support type and check-in frequency inside school policy; suspension, placement and discipline follow a separate procedure.",
          "roleB": "Agrees goals and cadence with the client; diagnosis and medication sit with a licensed clinical provider.",
          "defaultVisible": true
        },
        {
          "id": "file",
          "dimension": "Where the record lives",
          "roleA": "Inside the education record; teachers, administrators and parents may access it under policy, and it can follow a transfer.",
          "roleB": "Inside a clinical record held by the practice; released only on authorization or a legal exception, and never merged into school files.",
          "defaultVisible": true
        },
        {
          "id": "product",
          "dimension": "What actually gets delivered",
          "roleA": "A workable attendance plan naming who does what, by when, and where the family fits in.",
          "roleB": "A treatment plan with goals, a review date and a written recommendation when the case needs another level of care.",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "How risk is handled",
          "roleA": "Triggers the district reporting and notification steps, secures immediate safety first and avoids clinical conclusions on a call.",
          "roleB": "Follows the practice protocol, contacts guardians when required, refers to medical care, and timestamps each action.",
          "defaultVisible": true
        },
        {
          "id": "screening",
          "dimension": "What the hiring screen tests",
          "roleA": "State certification or licensure as a school counselor, plus a practicum; private college advising trades that for a caseload record.",
          "roleB": "A graduate clinical degree plus state licensure; a weekend certificate does not authorise practice.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Where the line usually breaks",
          "roleA": "Writing a family judgment into the file, or telling a parent what the student really meant.",
          "roleB": "Discussing session content with a school without a release, or forming diagnostic conclusions about an absent member.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Three absences in two weeks, and a grade that fell from 78 to 61",
      "summary": "The mock case records three consecutive school mornings absent and a grade change from 78 to 61. No statement of self-harm is recorded. Five consecutive absences trigger the mock attendance referral by the counseling lead before dismissal. A new safety disclosure goes straight to the designated lead.",
      "triggerLabel": "Absence and distress appear together, but the threshold is not met: ",
      "triggerBody": "A teacher walks the student to the counseling office. Available material: a two-week attendance sheet with three morning absences, two contact notes, and one call log where the mother says the family situation is not the school's business. The student made no self-harm statement and shows no visible injury. The next exam is 12 days away.",
      "triggerCaveat": "The days, scores, threshold and quoted lines are paper settings used to practise intake order and referral judgment. They describe no real student and are not clinical advice.",
      "rows": [
        {
          "stage": "Facts against the threshold",
          "roleLabel": "Counselor on duty",
          "tone": "roleA",
          "verifiedFacts": "Three absences in two weeks; grade fell from 78 to 61; no self-harm statement; threshold is five consecutive absences or any such statement. For this simulation, the three missed mornings were on the three most recent scheduled school days, with no intervening attendance. Each missed morning counted as an absence for the school’s trigger.",
          "openGaps": "Where the student went on those mornings, and what changed at home, are absent from the file.",
          "actionAndApproval": "Start scheduled check-ins and document attendance; decide reporting against the written threshold rather than on impression."
        },
        {
          "stage": "Can the school hold this",
          "roleLabel": "Counseling lead (paper role)",
          "tone": "roleA",
          "verifiedFacts": "The family has contacted the practice. The school can provide attendance, grade changes and safety observations; notes and household details stay private.",
          "openGaps": "Whether the parent's position shifts, and whether the student consents to sharing session content, are both unknown.",
          "actionAndApproval": "Book two 40-minute sessions this week; if the sequence reaches five consecutive absences, the lead files the report and starts referral the same day."
        },
        {
          "stage": "Referral and information limits",
          "roleLabel": "Marriage and family therapist",
          "tone": "roleB",
          "verifiedFacts": "The family contacted the practice; the student agreed to a first session; the school shared attendance and safety facts only.",
          "openGaps": "Whether other household members attend, and who pays, remain unsettled.",
          "actionAndApproval": "Explain confidentiality and its limits, obtain consent, and reply to the school only about attendance capacity and safety."
        }
      ],
      "recoveryAcceptanceTitle": "What makes this handoff defensible",
      "recoveryAcceptanceCriteria": "The school record lists attendance, grades and support already offered. Name the trigger and lead. The school may pass attendance, grade changes and safety observations. Clinical staff reply only about capacity to attend and safety precautions. Session notes and household details stay private.",
      "defenseLayerNote": "The dividing line is not who understands teenagers better. It is authority: the school can decide what happens at school but cannot treat, and the therapist can work on the relationship but cannot decide attendance or discipline."
    },
    "payAndCerts": {
      "title": "Pay: two occupations, two different published medians",
      "summary": "Federal data separate these occupations, so a numerical comparison is possible here, but the medians describe different employer mixes and different growth paths. Read the percentiles and the projections together rather than ranking two numbers.",
      "salaryHeading": "What the two distributions actually show",
      "salaryBody": "May 2025 OEWS estimates put educational, guidance and career counselors at a median annual wage of $64,330, with the 10th percentile at $45,020 and the 90th at $104,770. May 2025 OEWS counts 353,310 jobs. BLS separately projects employment to grow 2.9% from 2025 to 2035, with roughly 27,800 openings a year including replacement. Marriage and family therapists show a median of $66,940, a 10th percentile of $44,650 and a 90th of $123,730, with an OEWS count of 66,740 jobs. The separate BLS projections series counts 76,300 at its 2025 base, projects 13.5% growth through 2035, and shows about 6,900 annual openings.\n\nThe medians sit within $2,610 of each other, which is not the interesting part. The spread is wider on the therapy side, and projected growth is more than four times higher, at 13.5% against 2.9%, starting from a much smaller employment base. The projection period and the market are the same, so the two rates can be read side by side, but one rate cannot be used to infer demand for the other occupation. The annual 25th and 75th percentiles for Educational, Guidance, and Career Counselors and Advisors are $51,270 and $82,870, respectively. The annual 25th and 75th percentiles for Marriage and Family Therapists are $50,070 and $93,840, respectively.\n\nA district position and a private practice also pay on different structures: the first by a salary schedule with steps, the second by fees and caseload, with room, billing and cancellations carried by the clinician. That is why a comparison of written terms should separate guaranteed pay, employment costs and variable session revenue.",
      "certs": [
        {
          "name": "School counselor: state credential plus a practicum",
          "officialScope": "U.S. public school counseling requirements vary by state. For candidates prepared in California, the clear PPS route includes approved post-baccalaureate preparation and a practicum. New York describes its own school counselor certificate and supervised requirements.",
          "workplaceBoundary": "The school credential covers school counseling assignments. Independent clinical therapy is governed by separate state licensure.",
          "verificationTips": "Confirm which certificate the district requires, whether it is renewable, and what supervision is provided in the first year.",
          "officialLinks": [
            {
              "label": "California PPS school counseling credential",
              "href": "https://www.ctc.ca.gov/credentials/leaflets/cl-606c/",
              "note": "See the school counseling specialization and California-prepared route."
            },
            {
              "label": "New York school counselor certificate requirements",
              "href": "https://www.nysed.gov/teaching-initiatives/school-counselor-certificate-and-content-specialty-test-cst-requirements",
              "note": "See school counseling requirements for credential holders in New York."
            }
          ]
        },
        {
          "name": "Marriage and family therapist: license with a defined scope",
          "officialScope": "States set marriage and family therapy licensing requirements. California distinguishes associate registration and full LMFT licensure. Texas publishes separate associate and full licensure routes and requires approved supervision for associates.",
          "workplaceBoundary": "Check whether the role is an associate appointment and which duties are authorized under supervision. The school and practice control their own records.",
          "verificationTips": "Ask for the license number and status, the supervision arrangement, and how the practice handles after-hours risk.",
          "officialLinks": [
            {
              "label": "California LMFT applicant requirements",
              "href": "https://bbs.ca.gov/applicants/lmft",
              "note": "See the independent licensure and associate registration branches."
            },
            {
              "label": "Texas marriage and family therapist application",
              "href": "https://bhec.texas.gov/texas-state-board-of-examiners-of-marriage-and-family-therapists/applying-for-a-marriage-and-family-therapist-license/",
              "note": "See full licensure and associate supervision."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four items to settle before you sign",
      "interviewChecklistQuestions": [
        {
          "label": "Role definition",
          "question": "Is this a district position, an agency position, or a contract arrangement, and who evaluates the work?"
        },
        {
          "label": "Scope in writing",
          "question": "Which duties can I perform independently, and which require referral or supervision?"
        },
        {
          "label": "Caseload reality",
          "question": "How many students or clients, and how many crisis hours per week does that caseload generate?"
        },
        {
          "label": "Record ownership",
          "question": "Who owns my notes, who can request them, and what is the retention period?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the conversation you want, the constraints you accept",
      "summary": "Mark skills and conditions separately. A school role means your notes can be requested by several parties. A clinical role means confidentiality with narrow, written exceptions. Both are conditions, not preferences.",
      "skillsHeading": "Skills I would practice",
      "skillsOptions": [
        {
          "id": "plan",
          "track": "roleA",
          "label": "Turning a conversation into a schedule",
          "summary": "Converting distress into who does what by when, instead of ending at empathy.",
          "interviewQuestions": [
            "Which fields are mandatory in a counseling note, and how often are check-ins scheduled?"
          ]
        },
        {
          "id": "threshold",
          "track": "roleA",
          "label": "Recognising the handoff point",
          "summary": "Knowing where school support stops and a clinical referral starts, and acting on the written trigger.",
          "interviewQuestions": [
            "Where is the referral threshold written, and who signs off on it?"
          ]
        },
        {
          "id": "structure",
          "track": "roleB",
          "label": "Structuring treatment rather than drifting",
          "summary": "Naming goals, a session count and a review date so the work can be evaluated.",
          "interviewQuestions": [
            "Does the practice require treatment plans and periodic reviews?"
          ]
        },
        {
          "id": "consent",
          "track": "roleB",
          "label": "Saying the rules before the first question",
          "summary": "Explaining confidentiality, its exceptions and fees up front, and documenting agreement.",
          "interviewQuestions": [
            "Is there a standard consent form, and who reviews it with minors?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work under",
      "conditionsOptions": [
        {
          "id": "calendar",
          "track": "roleA",
          "label": "A school calendar with crises inside it",
          "summary": "Fixed bell schedules interrupted by emergencies, with exam season and breaks changing the rhythm.",
          "interviewQuestions": [
            "How many counseling periods per week, and how are crises covered?"
          ]
        },
        {
          "id": "triangle",
          "track": "roleA",
          "label": "Sitting between student, parent and staff",
          "summary": "Holding three sets of expectations that do not match while keeping the plan executable.",
          "interviewQuestions": [
            "When a parent and a teacher disagree, what is the escalation order?"
          ]
        },
        {
          "id": "evenings",
          "track": "roleB",
          "label": "Sessions after working hours",
          "summary": "Families can often only attend in the evening, so the working day stretches.",
          "interviewQuestions": [
            "How are evening slots scheduled, and is there compensatory time?"
          ]
        },
        {
          "id": "secrets",
          "track": "roleB",
          "label": "Confidentiality with written exceptions",
          "summary": "Staying silent toward employers and schools while reporting promptly when risk appears.",
          "interviewQuestions": [
            "Who reviews a risk report, and how is it documented?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take a case where a student refuses to let a parent know: who handles what on the school side, and where does the clinical side take over?"
      ],
      "crossTrackNote": "The columns can be mixed. Use a real note template, a referral form and a consent document to test whether the role fits your interest in the conversation and your tolerance for the paperwork around it.",
      "offlinePrintHint": "Print it, mark skills with a circle and conditions with a tick, then write the constraint you would refuse in the margin and ask about it first."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper exercise: one week of follow-up, one referral",
      "summary": "Choose one track and use the mock record below to write a five-minute handoff.",
      "publicLinksHeading": "Public material to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 21-1012.00 task record",
          "href": "https://www.onetonline.org/link/details/21-1012.00"
        },
        {
          "label": "O*NET 21-1013.00 task record",
          "href": "https://www.onetonline.org/link/details/21-1013.00"
        },
        {
          "label": "BLS OEWS tables index",
          "href": "https://www.bls.gov/oes/tables.htm"
        }
      ],
      "factSummaryHeading": "Exercise material (paper settings): ",
      "taskA": {
        "title": "School track: the one-week follow-up sheet",
        "instruction": "Calculate the attendance gap. Propose two 40-minute slots and a factual parent update, then name the referral owner and deadline."
      },
      "taskB": {
        "title": "Clinical track: first-session framing and reply limits",
        "instruction": "Compute the gap to the school threshold. State who signs consent and the confidentiality exceptions. Specify the two items that can go back to school and what stays private."
      },
      "rubricTitle": "Self-check: numbers and authority must match the material",
      "rubricHeading": "Check the selected track",
      "rubricPassRule": "Check the two shared criteria and the one for your track.",
      "rubricItems": [
        "Shared one | The arithmetic is right: threshold of 5 minus 3 absences leaves 2, and they must be consecutive to trigger the report.",
        "Both | The school may send attendance, grades and safety observations. Clinical replies cover attendance capacity and precautions only. Keep session and household details private.",
        "School track | The parent conversation states facts and arrangements, makes no family judgment and promises no outcome.",
        "Clinical track | Consent is taken at the first session with exceptions named, and the school reply is limited to attendance and safety."
      ],
      "sampleAnswerALabel": "School track sample: ",
      "sampleAnswerA": "Three consecutive absences leave two consecutive days before the five-day threshold. Propose forty minutes Tuesday for attendance obstacles and forty Friday for a return and make-up plan. Tell the parent the count, score change and proposed support without judging the household. Share attendance, grades and safety observations only. If the threshold is reached, the counseling lead starts referral before dismissal. The record contains no self-harm statement. In this mock case, a new safety disclosure goes straight to the designated lead. Clinical staff can reply about attendance capacity and safety only. Neither side shares session notes or household details.",
      "sampleAnswerBLabel": "Clinical track sample: ",
      "sampleAnswerB": "The case is two consecutive days short of the five-day school trigger. No self-harm statement is recorded. Get consent from participants and guardian consent for a minor. In this simulation, safety risks, suspected harm to a minor and mandatory reporting are exceptions to confidentiality. Route any exception through the designated lead. The school reply covers attendance capacity and safety precautions only. Keep session notes and household details private. The school sends attendance, grade changes and safety observations only.",
      "factSummary": "Mock case: three consecutive school mornings missed, each counted as an absence. Score fell from 78 to 61. No self-harm statement is recorded. In this exercise, five consecutive absences trigger a referral by the counseling lead before dismissal. Route any new safety disclosure to that lead immediately. Two 40-minute school slots are available.\n\nThe school may share attendance, grade changes and safety observations. Clinical staff may send back only attendance capacity and safety precautions. Keep session notes and household detail private. Participants sign consent; confirm guardian consent for a minor. In the mock policy, risk of harm, suspected harm to a minor and a legal reporting requirement are exceptions routed to the designated lead."
    },
    "tools": {
      "title": "Decide whether this is a school problem or a treatment problem",
      "summary": "In-school support and clinical treatment are not one pipeline. Pick the entry that matches what you are missing right now.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check scope",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Boundary mapper",
          "description": "Place tasks, records and decision rights side by side and find the step that must change hands.",
          "purposeHint": "Both sides say they will support the student, and nobody can tell who writes the file.",
          "ctaLabel": "Map the boundary",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Referral question sheet",
          "description": "Turn threshold, record ownership and supervision into questions you can ask out loud.",
          "purposeHint": "You are preparing for an interview and do not want to ask something too abstract.",
          "ctaLabel": "Open the sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Six-type interest inventory",
          "description": "See whether your interest leans toward organizing and helping, or understanding and analyzing.",
          "purposeHint": "You want both directions and need evidence about which activities you actually enjoy.",
          "ctaLabel": "Take the inventory",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Planning and work-style profile",
          "description": "Assess how you handle institutional constraint, emotional load and record responsibility.",
          "purposeHint": "You are drawn to helping work but unsure about years of risk cases.",
          "ctaLabel": "See your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single-role profiles",
      "profileLinks": [
        {
          "label": "Educational, guidance and career counselors",
          "href": "/en/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "Marriage and family therapists",
          "href": "/en/career/jobs/marriage-and-family-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "can-school-do-it",
        "question": "Can a school counselor handle a student who refuses to go home?",
        "answer": "The school handles its part: counting absences, checking safety, arranging support, contacting the family and documenting it. Assessing the family system or treating it belongs to a licensed clinician. The school's real job is to notice when the written threshold is met and hand the case to the right setting."
      },
      {
        "id": "key-difference",
        "question": "What is the essential difference between the two roles?",
        "answer": "A school counselor supports an enrolled student’s attendance, education plans and referrals. A marriage and family therapist works within a clinical license and the agreed scope of care. Find who can act for the school and who can sign a clinical assessment."
      },
      {
        "id": "records",
        "question": "Do the two sets of records travel between them?",
        "answer": "Check the record, who keeps it, and who receives it. FERPA generally covers records directly related to the student that the school or its agent maintains. A personal memory aid kept only by its maker and not shared beyond a temporary substitute is excluded. For clinic records, check consent, applicable law and the institution’s disclosure procedure before sending information."
      },
      {
        "id": "pay-diff",
        "question": "Does the small median difference mean the pay is basically the same?",
        "answer": "No. The medians are $64,330 and $66,940, but the 90th percentiles are $104,770 and $123,730, and growth is 2.9% against 13.5%. Read a public school offer against the district salary schedule and paid contract months if applicable. For a private practice, check fee splits, overhead and who bears cancellation risk. OEWS excludes self-employment. The median hides those two structures.\n\nCompare in the same market and at comparable levels, using guaranteed contract months or paid sessions. Keep cancellation terms, supervision and out-of-pocket training separate. School grading can reflect coordinated support and referrals. For licensed work, check independently reviewed responsibility within scope. Scheduling intake alone does not offer that work."
      },
      {
        "id": "ai",
        "question": "What can AI tools actually do in these jobs?",
        "answer": "They organize: summarizing notes, drafting follow-up checklists, flagging review dates, comparing published program requirements. They do not assess risk, make a referral decision, set treatment goals or take consent. Anything a tool drafts must be checked against the original record before it enters a file someone else will rely on."
      },
      {
        "id": "move",
        "question": "What would it take to move from school counseling into therapy?",
        "answer": "A clinical graduate degree, supervised post-degree hours and a state license, plus training in relational assessment. What transfers is the ability to talk with adolescents and parents and a working knowledge of how schools behave. The reverse move needs classroom and policy fluency, and a tolerance for notes that several parties can request."
      }
    ],
    "sourceGroups": [
      {
        "id": "same-market-career-or-employer-originals",
        "title": "U.S. career and credential comparison",
        "links": [
          {
            "label": "UCLA | Careers in the helping professions",
            "href": "https://www.psych.ucla.edu/undergraduate/psychology-undergraduate-advising/graduate-school-careers/careers-in-the-helping-professions/",
            "note": "Same U.S. career guidance separately describes educational counseling and marriage and family therapy."
          }
        ]
      },
      {
        "id": "occupation",
        "title": "Occupational task references",
        "links": [
          {
            "label": "O*NET OnLine | 21-1012.00",
            "href": "https://www.onetonline.org/link/details/21-1012.00",
            "note": "Tasks and work context for educational, guidance and career counselors."
          },
          {
            "label": "O*NET OnLine | 21-1013.00",
            "href": "https://www.onetonline.org/link/details/21-1013.00",
            "note": "Task record for marriage and family therapists."
          },
          {
            "label": "O*NET interest type file",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the RIASEC codes: SCE and SI."
          }
        ]
      },
      {
        "id": "wages",
        "title": "Wage and projection data",
        "links": [
          {
            "label": "BLS OEWS tables index",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates with deciles by occupation."
          },
          {
            "label": "BLS employment projections tables",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 projections with employment change and annual openings."
          },
          {
            "label": "O*NET table: Educational, Guidance, and Career Counselors and Advisors (21-1012.00)",
            "href": "https://www.onetonline.org/link/localwages/21-1012.00",
            "note": "United States annual wage row for Educational, Guidance, and Career Counselors and Advisors, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Marriage and Family Therapists (21-1013.00)",
            "href": "https://www.onetonline.org/link/localwages/21-1013.00",
            "note": "United States annual wage row for Marriage and Family Therapists, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "ferpa-education-record-definition",
        "title": "What counts as an education record",
        "links": [
          {
            "label": "34 CFR 99.3 definition of education records",
            "href": "https://www.ecfr.gov/current/title-34/subtitle-A/part-99/subpart-A/section-99.3",
            "note": "Education records and sole-possession memory aid exception."
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-marriage-and-family-therapists",
    "locale": "zh-TW",
    "title": "學校生涯輔導教師 vs 婚姻家庭諮商人員：學生說「我不想回家」，誰能把家長找來",
    "shortTitle": "生涯輔導 vs 婚姻家庭諮商",
    "description": "同一句「我不想回家」，在學校是出缺席與升學問題，在諮商室是關係與安全問題。本文比較兩邊的受理範圍、紀錄歸屬、家長知情與轉介門檻，說明哪一步必須換手，並附一份只用題面數字就能做完的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "學校這一側做的是教育場域內的支持：出缺席、課業、升學與生涯選擇，紀錄進輔導資料與學生檔案，家長知情範圍依學校規定與相關法規。婚姻家庭諮商做的是關係系統的評估與會談，需要當事人知情同意；涉及心理師業務時，只能由具執業資格者在法定範圍內辦理。學生說「不想回家」時，學校先處理安全與出缺席，要不要進入諮商或醫療由具資格的一方判斷，學校不代為決定。",
      "roleA": {
        "badgeTitle": "學校生涯輔導教師",
        "riasecLabel": "何倫 前三維 SCE",
        "aliases": "校內常見「輔導教師」「生涯規劃教師」「輔導室專任輔導教師」；校外則稱「升學顧問」「職涯顧問」。同一名稱在校內受學校規定約束，在校外依機構契約辦事。",
        "keywords": "出缺席追蹤、課業預警、升學路徑、家長聯繫"
      },
      "roleB": {
        "badgeTitle": "婚姻家庭諮商人員",
        "riasecLabel": "何倫 前三維 SIA · 檔案碼 SI",
        "aliases": "職缺常寫「家事商談員」「伴侶諮商師」「家庭會談人員」。在社福機構、醫療院所與自費諮商所三種場域，能做的事與是否需要心理師資格差別很大。",
        "keywords": "關係評估、會談結構、知情同意、轉介判斷"
      },
      "interviewBoundaryTitle": "接案前先問：誰能看紀錄、什麼情況必須通報",
      "interviewBoundaryQuestions": [
        "會談紀錄的哪些部分會進學生檔案，誰可以調閱，保存多久？",
        "出現自傷或傷人風險時，通報與聯繫家長的流程是什麼，誰在多久內決定？",
        "需要醫療評估或藥物時，轉介到哪一類機構，由誰陪同、誰通知家長？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SCE 與 SI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一句「不想回家」，先在校內走完安全與出缺席",
      "summary": "把這件事拆成兩條線：學校端處理出缺席、家長聯繫與校內支持；專業端判斷是否需要評估與會談。兩條線在「誰接手、接到哪裡」這個節點合流。",
      "ariaLabel": "學生表達不想回家時，學校輔導與家庭諮商的分工與轉介",
      "leftZoneTitle": "學校這一側",
      "leftSteps": [
        {
          "title": "先看安全與出缺席",
          "detail": "核對缺勤日數與日期、有沒有外傷或自傷訊息，依校內規定啟動流程"
        },
        {
          "title": "維持上學連續性",
          "detail": "安排補課、調整座位或作息，約定固定的談話時段"
        },
        {
          "title": "聯繫家長並留紀錄",
          "detail": "說明已觀察到的事實與校內安排，不在電話裡替家庭關係下結論"
        }
      ],
      "centerZoneTitle": "同一份輔導紀錄與同一套轉介標準",
      "upperBridge": {
        "title": "接回學校",
        "line1": "能不能繼續上課",
        "line2": "需要哪些校內配合"
      },
      "lowerBridge": {
        "title": "轉出去",
        "line1": "需要專業評估的訊號",
        "line2": "校內支持已撐不住安全"
      },
      "rightZoneTitle": "專業這一側",
      "rightSteps": [
        {
          "title": "先講規則",
          "detail": "說明保密範圍、例外情形、紀錄方式與費用，取得同意"
        },
        {
          "title": "評估關係系統",
          "detail": "看家庭互動與風險因子，不替任何一方定罪"
        },
        {
          "title": "定目標與次數",
          "detail": "寫清會談目標、預計次數與複評時點，超出範圍即轉介"
        }
      ]
    },
    "matrix": {
      "title": "都坐在對面聽人說話，權限與紀錄完全不同",
      "summary": "依服務對象、決定權、紀錄歸屬、交付物、風險處理、入行查核與越界點七項對照，前五項預設展開。",
      "roleAColumn": "學校生涯輔導教師",
      "roleBColumn": "婚姻家庭諮商人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "client",
          "dimension": "服務對象是誰",
          "roleA": "以在學學生為主，家長與導師是必要的工作對象，但學生是服務核心。",
          "roleB": "伴侶、家庭或其中主要成員；誰到場、誰同意，決定這次會談能不能進行。",
          "defaultVisible": true
        },
        {
          "id": "authority",
          "dimension": "這一次誰決定",
          "roleA": "在校內規定內決定支持方式與追蹤頻率；停課、獎懲、編班等處置由學校依程序決定。",
          "roleB": "與當事人共同決定會談目標與頻率；涉及診斷與用藥，決定權在具資格的醫療端。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "紀錄歸誰、誰能看",
          "roleA": "進輔導紀錄與學生檔案，導師、行政與家長依規定調閱，轉學時可隨檔移轉。",
          "roleB": "進機構的諮商或病歷紀錄，僅當事人授權與法定例外可提供，不進入學校檔案。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一份可執行的上學方案：誰在什麼時間做什麼、出缺席怎麼追、家長配合到哪一步。",
          "roleB": "一份有目標與複評時點的會談計畫，以及階段評估與轉介建議。",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "出現風險怎麼處理",
          "roleA": "依校內規定啟動通報與聯繫，先確保安全與到場，再談原因；不在電話裡做臨床判斷。",
          "roleB": "依執業規範與機構流程處理，必要時聯繫監護人並轉介醫療，記下每個處置時點。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "校內職務多要求教師證與輔導專長，生涯方向另看培訓與實務；校外顧問以學歷與案例為主。",
          "roleB": "涉及心理師業務須由具執業資格者辦理；只有培訓證明不等於可以執業。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最常越界的一步",
          "roleA": "把「家裡有問題」寫進紀錄，或在家長面前替學生下結論。",
          "roleB": "未取得同意就與學校通話透露會談內容，或對未到場成員作診斷式判斷。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "兩週缺勤三天，成績從 78 掉到 61",
      "summary": "紙上個案已連續三個上課日上午缺席，成績由 78 降到 61。題面無自傷陳述。本題設連續缺席滿五天，輔導負責人當天放學前登記轉介。另有安全陳述即交指定權責人。",
      "triggerLabel": "缺勤與情緒訊號同時出現，但還沒到校內門檻：",
      "triggerBody": "導師把學生帶到輔導室。現有資料：兩週出缺席紀錄（缺 3 天，都在上午）、兩次談話摘要、一次家長電話紀錄（母親回覆「家裡的事不用學校管」）。學生沒有自傷語句，也沒有明顯外傷。距離下一次段考還有 12 天。",
      "triggerCaveat": "天數、分數、門檻與對話都是紙上設定，只用來練習受理順序與轉介判斷，不對應任何真實個案，也不構成心理或醫療建議。",
      "rows": [
        {
          "stage": "先對事實與門檻",
          "roleLabel": "學校輔導教師",
          "tone": "roleA",
          "verifiedFacts": "兩週缺勤 3 天；成績由 78 降到 61；沒有自傷語句；校內門檻為連續缺勤 5 天或出現自傷語句。 題內三次缺席集中在最近連續三個上課日，中間無到校紀錄，且各次各算一天。",
          "openGaps": "缺勤當天去了哪裡、家庭近期有什麼變化，現有紀錄都沒有。",
          "actionAndApproval": "依現有資料提供校內支持並約定固定談話；是否通報依校內標準判斷，不自行升級也不壓下不報。"
        },
        {
          "stage": "判斷校內能不能撐住",
          "roleLabel": "輔導室負責人（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "家屬已聯繫機構。校方可提供出席、成績變化與安全觀察，不傳會談筆記或家庭細節。",
          "openGaps": "家長態度是否改變、學生是否願意讓家長知道談話內容，都還未知。",
          "actionAndApproval": "本週安排兩次四十分鐘談話並記錄出缺席；若再連續缺勤 2 天即達門檻，當日由負責人啟動通報與轉介。"
        },
        {
          "stage": "轉介與資訊界線",
          "roleLabel": "婚姻家庭諮商人員",
          "tone": "roleB",
          "verifiedFacts": "家屬已聯繫機構；學生同意參加第一次會談；學校只提供出缺席與安全相關事實。",
          "openGaps": "其他家庭成員是否願意到場、費用由誰負擔，尚未確定。",
          "actionAndApproval": "第一次會談說明保密範圍與例外並取得同意；對學校只回覆能否正常上課與安全注意事項。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算站得住的交接",
      "recoveryAcceptanceCriteria": "校內紀錄列缺席、成績變化及安排過的支持。轉介列門檻與負責人。校方向臨床只交出席、成績變化及安全觀察；臨床回校只談到校能力和安全事項。會談筆記與家庭細節不互傳。",
      "defenseLayerNote": "兩側的分界不在「誰比較懂青少年」，而在權限：學校能決定上學安排但不能治療，諮商端能處理關係但不能替學校決定出缺席與獎懲。"
    },
    "payAndCerts": {
      "title": "薪資：兩個職務，落在不同的統計格子",
      "summary": "學校生涯輔導教師的待遇跟著教師制度走，婚姻家庭諮商人員在勞動部調查裡併在「社工師、心理專業人員」職類；兩者統計對象不同，不能相減當成職務差距。",
      "salaryHeading": "為什麼不給一個高低結論",
      "salaryBody": "勞動部職類別薪資調查表 3 把「社工師、心理專業人員」列為一個職類：平均經常性薪資每月 45,737 元、全年薪資所得平均 64.9 萬元（民國 114 年 7 月與 113 年全年）；同一職類在醫療保健及社會工作服務業為每月 45,716 元、全年 64.8 萬元。這是職類層級，裡面同時包含社工師、諮商心理師、臨床心理師與相關人員。\n\n學校生涯輔導教師若具教師身分，待遇依公立學校教師的薪級與加給制度，或是私立學校的聘約辦理，不在上述職類的單列數值裡。本頁沒有取得這個職稱的專屬月薪，因此不拿職類平均去推估教師薪資。\n\n兩者不能相減的理由很直接：一個是職類平均、一個是另一套待遇制度，相減只會得到制度差。 美國資料分開讀：教育、指導與職業顧問年薪中位數 64,330 美元（第 10 分位 45,020、第 90 分位 104,770），婚姻與家庭治療師中位數 66,940 美元（44,650 與 123,730）。市場與制度都不同，只能各自參考。 在臺灣談實際待遇，先看聘僱型態：公立學校依薪級與年資，私立學校依聘約與招生狀況，社福機構與自費諮商所則按案量或抽成，還要自己負擔督導與場地成本。",
      "certs": [
        {
          "name": "學校生涯輔導教師：教師證為前提",
          "officialScope": "公立學校輔導職務通常要求該教育階段的教師證，並具輔導或諮商專長；生涯規劃課程另有領域專長要求，各校聘任條件不同。",
          "workplaceBoundary": "教師證不等於心理師資格。校內可做支持、評估與轉介，不能取代醫療端的診斷與治療。",
          "verificationTips": "問清聘任要求哪一類教師證、是否要求輔導諮商背景、初任是否有督導或 Mentor 制度。"
        },
        {
          "name": "婚姻家庭諮商人員：資格依場域與業務而定",
          "officialScope": "涉及心理師業務，須由具諮商或臨床心理師資格者在法定範圍內辦理；僅有培訓證明不構成執業資格。",
          "workplaceBoundary": "社福機構的家事商談、醫療院所的治療與自費諮商所的合作模式，可辦理的業務不同，須按機構許可與個人執業範圍核對。",
          "verificationTips": "核對執業執照的登記範圍與有效期限，並問清督導安排與夜間風險處理流程。"
        }
      ],
      "interviewChecklistTitle": "簽約前核對四件事",
      "interviewChecklistQuestions": [
        {
          "label": "聘僱型態",
          "question": "是學校編制、機構聘任，還是按案計酬？考核由誰做、多久一次？"
        },
        {
          "label": "業務範圍",
          "question": "這個位置能獨立辦理哪些業務，哪些一定要轉介？"
        },
        {
          "label": "督導支持",
          "question": "有沒有固定督導？遇到風險個案，多久內能取得支持？"
        },
        {
          "label": "紀錄責任",
          "question": "紀錄由誰保管、保存多久、家長或學校能不能調閱？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的對話能力，和能接受的制度約束",
      "summary": "能力與條件分開勾。想做校內支持的人，要接受紀錄會被多方調閱；想做諮商的人，要接受保密與例外的嚴格界線。",
      "skillsHeading": "我想練的能力",
      "skillsOptions": [
        {
          "id": "plan",
          "track": "roleA",
          "label": "把一次談話變成可執行的安排",
          "summary": "願意把「我不想回家」轉成誰在什麼時間做什麼，而不是停在同理。",
          "interviewQuestions": [
            "輔導紀錄有哪些必填欄位？追蹤頻率怎麼訂？"
          ]
        },
        {
          "id": "threshold",
          "track": "roleA",
          "label": "判斷什麼時候該換手",
          "summary": "願意承認校內支持有界線，依標準啟動轉介而不是硬撐。",
          "interviewQuestions": [
            "校內的轉介標準寫在哪裡？由誰簽核啟動？"
          ]
        },
        {
          "id": "structure",
          "track": "roleB",
          "label": "把會談結構化",
          "summary": "願意寫清目標、次數與複評時點，而不是一直談下去。",
          "interviewQuestions": [
            "機構對會談次數有沒有上限或複評要求？"
          ]
        },
        {
          "id": "consent",
          "track": "roleB",
          "label": "把規則講在開始之前",
          "summary": "願意在第一次會談就說明保密範圍、例外與費用，並留下同意紀錄。",
          "interviewQuestions": [
            "知情同意的範本由機構提供還是自擬？未成年人怎麼處理？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "school-calendar",
          "track": "roleA",
          "label": "跟著校曆走，也要處理突發",
          "summary": "能接受固定課表加上臨時危機處理，段考季與寒暑假節奏差很多。",
          "interviewQuestions": [
            "每週固定幾節課？突發事件怎麼調課？"
          ]
        },
        {
          "id": "three-way",
          "track": "roleA",
          "label": "同時面對學生、家長與同事",
          "summary": "能接受三方期待不一致，還要把話講到都能執行。",
          "interviewQuestions": [
            "家長與學校意見衝突時，處理順序是什麼？"
          ]
        },
        {
          "id": "evening",
          "track": "roleB",
          "label": "晚間與週末的會談時段",
          "summary": "能接受家庭只有下班後能到，工作時間往後延伸。",
          "interviewQuestions": [
            "晚間時段怎麼排？有沒有補休？"
          ]
        },
        {
          "id": "limits",
          "track": "roleB",
          "label": "守住保密與例外的界線",
          "summary": "能接受對學校與單位保持沉默，同時在風險出現時依規定通報。",
          "interviewQuestions": [
            "風險通報由誰複核？紀錄怎麼寫？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一個「學生不願讓家長知道」的例子問：學校端怎麼處理、專業端怎麼處理，兩邊在哪裡交接？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用真實的輔導紀錄格式、轉介單與同意書，判斷這個職務是只符合你的對話興趣，還是連紀錄與制度約束也能接受。",
      "offlinePrintHint": "列印後把兩欄分別用圈與勾標記，並在空白處寫下你最不能接受的約束，面談時先確認它是否真的存在。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上練習：一週追蹤加一次轉介",
      "summary": "任選一軌，用下方模擬資料做五分鐘紙上交接。",
      "publicLinksHeading": "可以對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 21-1012.00 任務條目",
          "href": "https://www.onetonline.org/link/details/21-1012.00"
        },
        {
          "label": "O*NET 21-1013.00 任務條目",
          "href": "https://www.onetonline.org/link/details/21-1013.00"
        },
        {
          "label": "勞動部職類別薪資調查表 3",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "學校軌 · 一週追蹤單",
        "instruction": "算離通報還差幾天。自擬兩次四十分鐘時段，列給家長的事實與支持，再寫觸發後由誰何時通報。"
      },
      "taskB": {
        "title": "專業軌 · 首次會談說明與回覆界線",
        "instruction": "依題面算離校方通報門檻還差幾天。列出同意人與保密例外，再寫可回覆學校的兩類資訊及應保留在會談內的內容。"
      },
      "rubricTitle": "自查：數字與權限都要對得上題面",
      "rubricHeading": "按所選軌核對",
      "rubricPassRule": "核對兩條共用項及所選軌的那一條。",
      "rubricItems": [
        "共用一｜算清楚：門檻 5 天減去已缺 3 天，還差 2 天，且寫明這 2 天必須連續才觸發。",
        "共用｜學校可傳出席、成績及安全觀察；臨床只回覆到校能力及安全事項。雙方均不傳會談筆記和家庭細節。",
        "學校軌｜家長聯繫只陳述事實與安排，沒有替家庭下結論，也沒有承諾「學校會處理好」。",
        "專業軌｜第一次會談即說明保密例外並取得同意，回覆學校限於能否上課與安全事項。"
      ],
      "sampleAnswerALabel": "學校軌樣答：",
      "sampleAnswerA": "已連續缺席三天，須再連續缺兩天才到五天門檻。建議週二談到校困難，週五排補課，各四十分鐘。向家長說明缺席、成績變化和會談安排，僅交接出席、成績及安全觀察。若再連續缺兩天，輔導負責人當日放學前通報並啟動轉介。 目前未記自傷陳述；本題若另收到安全陳述即交指定權責人。 臨床只回覆到校能力及安全注意事項，雙方均不傳會談筆記或家庭細節。",
      "sampleAnswerBLabel": "專業軌樣答：",
      "sampleAnswerB": "已連缺三天，再連續缺兩天才到五天；依題設尚未觸發，也未記自傷陳述。先請到場者簽知情同意，未成年者另核監護人同意。本題保密例外是自傷或傷人風險、疑似兒少受傷害和依法通報，交權責人依機構流程處理。只回覆到校能力及安全注意事項。會談筆記及家庭細節保留。 校方只提供出席、成績變化與安全觀察。",
      "factSummary": "模擬個案：最近連續三個上課日上午未到校，均計缺席，成績由 78 降到 61。題面未記自傷陳述。本題約定連續缺席滿五天，輔導負責人當天放學前登記轉介；另有安全陳述即交指定權責人；本週可約兩次各四十分鐘。\n\n校方可交接出席、成績變化及安全觀察，不傳會談筆記或家庭細節。臨床只回覆到校能力及安全注意事項。到場者簽知情同意，未成年人另核監護人同意。本題保密例外為自傷或傷人風險、疑似兒少受傷害及依法通報，交機構權責人處理。"
    },
    "tools": {
      "title": "先分清這是上學問題還是治療問題",
      "summary": "校內支持與校外諮商不是同一條流程。四個入口依你現在缺的那一塊來挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "兩職對照",
          "tone": "neutral",
          "title": "職責界線對照器",
          "description": "把兩個職務的任務、紀錄與權限並排放，看哪一步必須換手。",
          "purposeHint": "學校與機構都說會支持，卻分不清誰寫紀錄、誰能下判斷時使用。",
          "ctaLabel": "對照職責",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "轉介提問清單",
          "description": "把門檻、紀錄歸屬、督導安排寫成可以當面問的幾條。",
          "purposeHint": "準備面談學校職或機構職，怕問得太抽象時用。",
          "ctaLabel": "打開清單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫興趣自評",
          "description": "看你的興趣偏組織與助人，還是偏理解與分析。",
          "purposeHint": "兩個方向都想做，想先確認活動偏好時先做這項。",
          "ctaLabel": "做興趣自評",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "生涯規劃與工作風格",
          "description": "整理你對制度約束、情緒負荷與紀錄責任的接受度。",
          "purposeHint": "不排斥助人工作，但不確定能不能長期面對風險個案時使用。",
          "ctaLabel": "看工作風格",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職個別檔案",
      "profileLinks": [
        {
          "label": "學校生涯輔導教師與職涯顧問",
          "href": "/zh-TW/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "婚姻家庭諮商相關人員",
          "href": "/zh-TW/career/jobs/marriage-and-family-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-handles",
        "question": "學生說不想回家，學校輔導教師能直接處理嗎？",
        "answer": "能處理的是校內部分：核出缺席與安全、安排支持、聯繫家長並留下紀錄。涉及家庭關係的評估與治療，須由具資格者在法定範圍內辦理。學校的責任是判斷何時達到轉介條件，把人送到對的機構，而不是自己把那一段做完。"
      },
      {
        "id": "difference",
        "question": "這兩個職務最關鍵的差別是什麼？",
        "answer": "服務對象與權限。學校輔導教師服務在學學生，決定上學安排與校內支持，紀錄進學生檔案；婚姻家庭諮商服務當事人的關係系統，需要知情同意，涉及心理師業務必須在法定範圍內。判斷方法很直接：誰能在文件上簽字決定出缺席與獎懲，誰只能在評估紀錄上簽名。"
      },
      {
        "id": "record",
        "question": "兩邊的紀錄會互相流通嗎？",
        "answer": "臺灣《學生輔導法》第 17 條和《心理師法》第 17 條分別規定學校輔導相關人員與心理師端的保密義務。在本頁的紙面案例中，校方交出缺席與安全觀察，機構回覆到校支持與安全事項，各自保存會談筆記。實務中先核對適用規範、分享目的、有效授權和可提供範圍。"
      },
      {
        "id": "tw-pay",
        "question": "兩職的待遇可以直接比嗎？",
        "answer": "不能直接比。婚姻家庭諮商相關人員併在勞動部調查的「社工師、心理專業人員」職類，每月 45,737 元、全年 64.9 萬元；學校輔導教師若具教師身分，依教師薪級與聘約辦理，不在同一個統計格子裡。兩者統計對象不同，相減只會得到制度差。\n\n同地同職等，按有保障的聘期與有薪堂數折算，取消、督導及自付進修費另列。校端看學習支持與轉介的紀錄；專業端看持證範圍內、受複核的個案責任。只排課或登錄個案無法提供同樣歷練。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能做哪些事？",
        "answer": "能接手的是整理：把談話重點歸整、產生追蹤清單、提醒複評時間、把公開的升學資訊整理成對照表。不能接手的是判斷與關係：風險評估、轉介決定、會談目標與知情同意，都必須由具資格的人當面完成並負責。工具整理的內容也要有人對回原始紀錄。"
      },
      {
        "id": "switch",
        "question": "從學校輔導轉做家庭諮商，要補什麼？",
        "answer": "要補三塊：關係系統的評估訓練、心理師相關的執業資格、以及嚴格的保密與紀錄規範。帶得走的是與青少年和家長互動的經驗、對學校運作的理解。反向轉則要補班級與校規運作、家長溝通界線，以及紀錄會被多方調閱這件事。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-counseling-confidentiality-originals",
        "title": "臺灣輔導與心理業務的紀錄界線",
        "links": [
          {
            "label": "學生輔導法｜第 17 條",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070058",
            "note": "第 17 條列保密義務，以及法律另有規定或避免緊急危難的例外。"
          },
          {
            "label": "心理師法｜第 17 條",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
            "note": "第 17 條規範心理師及機構人員不得無故洩漏個案秘密。"
          }
        ]
      },
      {
        "id": "tw-wage",
        "title": "臺灣薪資統計出處",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查表 3（工業及服務業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "社工師、心理專業人員職類：每月 45,737 元、全年 64.9 萬元。職類層級，未單列學校輔導教師。"
          },
          {
            "label": "勞動部｜表 16 支援服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435016.ods",
            "note": "行業層級平均，供比對職類與行業欄位差異用。"
          },
          {
            "label": "主計總處｜職業標準分類",
            "href": "https://ws.dgbas.gov.tw/001/Upload/463/attachment/11196/90027/141413555071.pdf",
            "note": "職類歸屬與名稱對照用。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜21-1012.00",
            "href": "https://www.onetonline.org/link/details/21-1012.00",
            "note": "美國教育、指導與職業顧問任務，不構成臺灣任用依據。"
          },
          {
            "label": "O*NET OnLine｜21-1013.00",
            "href": "https://www.onetonline.org/link/details/21-1013.00",
            "note": "美國婚姻與家庭治療師任務條目。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪資資料（不可換算）",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，按職業公布中位數與分位。"
          }
        ]
      },
      {
        "id": "taiwan-health-profession-table18",
        "title": "臺灣醫療保健及社會工作服務業原表",
        "links": [
          {
            "label": "勞動部表 18 職類調查原表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "表 18 原表用於說明醫療保健及社會工作服務業的相關職類，不能代替婚姻與家族治療師單職薪資。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "insurance-sales-agents-vs-real-estate-sales-agents",
    "locale": "zh",
    "title": "保险销售人员 vs 房地产销售：客户问“这个能办吗”，谁真的能说可以",
    "shortTitle": "保险销售 vs 房地产销售",
    "description": "两个岗位都靠成交吃饭，都不能替公司或买卖双方拍板。本文比较核保与议价分别握在谁手里、佣金怎么算与怎么被追回、说明义务做到哪一步，并给一份含佣金与退保追回的纸面练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "保险销售人员能承诺的是“把这份投保申请如实报上去”，能不能承保、按什么费率承保由保险公司核保决定。房地产销售能承诺的是“把房源真实情况和交易条件讲清并安排带看”，能不能成交、能不能贷款由买卖双方与贷款机构决定。两个岗位都不掌握最终同意权，差别在于被谁否决、以及佣金在什么情况下要退。",
      "roleA": {
        "badgeTitle": "保险销售人员",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "常见名称“保险代理人”“保险经纪人”“银保客户经理”“个险营销员”。代理人代表一家公司，经纪人代表客户，同一句话在两边的法律含义不同。",
        "keywords": "需求分析、条款说明、健康告知、佣金与续期"
      },
      "roleB": {
        "badgeTitle": "房地产销售",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "常见名称“置业顾问”“房产经纪人”“门店经纪”“新房销售”。二手房与新房、买方代理与卖方代理，职责与收费方式都不一样。",
        "keywords": "带看安排、房源核验、议价撮合、签约过户"
      },
      "interviewBoundaryTitle": "入行先问三件事：谁核保、佣金怎么结、退单怎么算",
      "interviewBoundaryQuestions": [
        "这单如果被拒保或被退保，我的佣金怎么处理，会不会追回？",
        "我可以对外承诺到什么程度，哪些话必须由公司或银行出文件？",
        "带看与说明的记录由谁保存，出现纠纷时以哪份为准？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECS 与 ECS。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "把两份客户资料送到不同的决策人手上",
      "summary": "保险申请交保险公司核保，房地产交易的报价与贷款条件分别交当事人和贷款机构确认。两轨都要留证据、权限和回执。",
      "ariaLabel": "保险与房地产销售两条提交与回执流程",
      "leftZoneTitle": "保险业务员",
      "leftSteps": [
        {
          "title": "核对投保事实",
          "detail": "逐项核对投保人的保障需求和应披露信息"
        },
        {
          "title": "提交核保资料",
          "detail": "按客户确认的回答提交，注明需要补充的项目"
        },
        {
          "title": "解释核保回执",
          "detail": "按保险公司书面结果说明条款、除外责任和后续选择"
        }
      ],
      "centerZoneTitle": "已提交、待确认和已核准",
      "upperBridge": {
        "title": "房产侧留存",
        "line1": "报价和产权材料",
        "line2": "买卖双方及贷款机构的待确认项"
      },
      "lowerBridge": {
        "title": "保险侧留存",
        "line1": "投保申请和补件记录",
        "line2": "保险公司核保回执"
      },
      "rightZoneTitle": "房地产销售",
      "rightSteps": [
        {
          "title": "核对房源和预算",
          "detail": "用房源文件和买方材料核实报价依据与约束"
        },
        {
          "title": "转递交易条件",
          "detail": "保存报价、签署和贷款条件，将决定留给有权主体"
        },
        {
          "title": "追踪成交回执",
          "detail": "记录已确认条件、尚未解除的条件和交接负责人"
        }
      ]
    },
    "matrix": {
      "title": "都靠成交吃饭，但否决权不在自己手上",
      "summary": "按否决方、记录、交付物、收入结构、监管强度、入行与摩擦七项对照。前五项默认展开。",
      "roleAColumn": "保险销售人员",
      "roleBColumn": "房地产销售",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "veto",
          "dimension": "谁能否决这一单",
          "roleA": "保险公司核保：健康状况、职业类别、既往理赔都可能加费、除外或拒保。",
          "roleB": "买方、卖方与贷款银行：价格谈不拢、资格不符、评估价不足都会让交易停下。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "必须留下什么记录",
          "roleA": "投保单、健康告知、风险提示语、双录影音、回访记录。",
          "roleB": "带看确认、房源核验资料、重要事项告知、议价过程与合同版本。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份可承保的保障方案，加上客户真正理解的除外责任。",
          "roleB": "一套条件匹配的房源与可执行的交易安排，直到过户完成。",
          "defaultVisible": true
        },
        {
          "id": "income",
          "dimension": "收入怎么构成",
          "roleA": "首年佣金加续期佣金，退保或断缴可能追回；收入随时间摊薄也随时间累积。",
          "roleB": "按成交价比例收服务费，无成交则无收入；带看与维护成本先自己垫。",
          "defaultVisible": true
        },
        {
          "id": "rules",
          "dimension": "受哪套规则约束",
          "roleA": "保险销售行为与产品适当性管理，销售过程须可回溯。",
          "roleB": "经纪服务收费与房源信息发布规范，虚假房源与隐瞒瑕疵是高压线。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "入职须通过公司培训与执业登记，销售资格与产品授权分开管理。",
          "roleB": "多数机构要求实名登记与岗前培训，专业能力以成交与投诉记录体现。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "客户把“我买了”理解成“一定会赔”，而除外责任写在附件里。",
          "roleB": "卖方希望少说瑕疵，买方希望多压价，销售夹在中间做撮合。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "客户第八个月退保，佣金被追回一半以上",
      "summary": "纸面情境：一份年缴保费 12,000 元的保单，首年佣金率 25%。客户在第 8 个月退保，公司按规则追回首年佣金的 60%。同期一位购房客户在签约前发现房源有渗漏记录。",
      "triggerLabel": "同一周里，两单都回到“谁该早说”这个问题：",
      "triggerBody": "保险客户说“当时没人告诉我会亏这么多”；购房客户说“你们早就知道有渗漏”。两份材料都在：保单的现金价值表和房源核验单。销售手上各有一次说明记录，但记录里没有客户确认的签字。",
      "triggerCaveat": "保费、佣金比例、追回比例与渗漏情况均为纸面设定，只用于练习计算与留痕顺序，不代表任何机构的实际佣金政策，也不构成投保或购房建议。",
      "rows": [
        {
          "stage": "先算清自己的账",
          "roleLabel": "保险销售人员",
          "tone": "roleA",
          "verifiedFacts": "年缴保费 12,000 元，首年佣金率 25%，已领 3,000 元；第 8 个月退保，追回比例 60%。",
          "openGaps": "客户是否在犹豫期内收到回访、是否签过风险提示，记录里没有客户签字。",
          "actionAndApproval": "核算应追回 1,800 元、实得 1,200 元；补齐说明记录与客户确认，退保由公司按条款办理。"
        },
        {
          "stage": "再核交易事实",
          "roleLabel": "房地产销售",
          "tone": "roleB",
          "verifiedFacts": "房源核验单已记录渗漏，带看单有客户签字，但告知书未勾选该项。",
          "openGaps": "卖方是否同意书面披露、维修责任由谁承担，尚未落纸。",
          "actionAndApproval": "在签约前补书面告知并让买卖双方签字；价格调整由双方谈，不由销售代替决定。"
        },
        {
          "stage": "把结论交给该签的人",
          "roleLabel": "门店与公司（审批侧）",
          "tone": "roleA",
          "verifiedFacts": "两单都存在说明记录不完整的问题，且都在争议发生后才补。",
          "openGaps": "是否存在系统性漏项，单看这两单看不出来。",
          "actionAndApproval": "由合规与门店负责人复核流程，明确哪一步必须客户签字；销售不自行认定责任归属。"
        }
      ],
      "recoveryAcceptanceTitle": "什么时候这单的说明算做到位",
      "recoveryAcceptanceCriteria": "关键条款有客户签字的确认；带看与核验记录能对上具体房源与日期；佣金与追回按公司规则算得出来且客户事先知道。三项缺一，说明义务就没有完成。",
      "defenseLayerNote": "两个岗位的共同点不是会说，而是留得下证据：说得再好，没有签字与归档，争议时都还原不出当时到底讲了什么。"
    },
    "payAndCerts": {
      "title": "薪酬：行业均值差得远，但那不是这两个职业的工资差",
      "summary": "保险落在金融业，房产落在房地产业，两个行业均值本来就不是同一批岗位构成的。相减得到的是行业差，而两个职业的真实收入又主要来自佣金，波动远大于均值。",
      "salaryHeading": "为什么行业数字解释不了你的收入",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，金融业非私营单位年平均工资 211,164 元、私营 140,451 元；房地产业非私营 89,679 元、私营 53,338 元。规模以上企业房地产业还按岗位类别公布：中层及以上管理人员 189,001 元，办事人员和有关人员 80,163 元，社会生产服务和生活服务人员 55,224 元，全部就业人员 84,100 元。\n\n这两个行业均值不能相减当作职业差距：金融业里包含银行、证券、保险总部等大量非销售岗位；房地产业里包含开发、物业、经纪等不同职能。销售岗的真实收入主要来自佣金，好年份与差年份差几倍，均值反映不出来。\n\n境外资料（美国市场，不能换算）：BLS 2025 年 5 月 OEWS 口径下，保险销售人员年薪中位数 62,280 美元（时薪 29.94 美元），第 10 分位 37,330、第 90 分位 138,140，就业约 572,600 人，2025–2035 年预计增长 3.3%，年均空缺约 43,100 个；房地产销售中位数 52,830 美元，第 10 分位 32,970、第 90 分位 123,590，就业约 427,000 人，预计增长 1.7%，年均空缺约 32,600 个。两边都是年薪口径，但市场不同，只能各自参考。 在国内看这份工作能不能做，先问三件事：有没有底薪、底薪与考核怎么挂钩、前六个月没有成交时公司怎么支持。这三条比行业均值更决定你实际能拿到多少。",
      "certs": [
        {
          "name": "保险销售：执业登记与公司授权",
          "officialScope": "销售保险产品须通过公司培训并完成执业登记，可销售的产品范围由公司授权；不同险种的销售资格分开管理。",
          "workplaceBoundary": "登记不等于可以销售全部产品，也不等于可以代客户签字或代填健康告知；越权销售的行为后果由个人与机构分别承担。",
          "verificationTips": "核对自己的执业登记状态与授权产品清单，问清换公司后登记如何变更。"
        },
        {
          "name": "房地产销售：机构备案与实名从业",
          "officialScope": "通过房地产经纪机构从业通常须实名登记并接受岗前培训；机构本身须按规定备案。",
          "workplaceBoundary": "个人不能脱离机构私自收费；房源信息发布与收费须以机构名义并留存凭证。",
          "verificationTips": "确认机构备案信息、收费主体与开票方式，避免以个人账户收款。"
        }
      ],
      "interviewChecklistTitle": "入职前把这四行问明白",
      "interviewChecklistQuestions": [
        {
          "label": "底薪结构",
          "question": "有没有无责任底薪？考核不达标时底薪怎么变化？"
        },
        {
          "label": "佣金规则",
          "question": "佣金按什么基数算、什么时候发、什么情况下追回？"
        },
        {
          "label": "客户来源",
          "question": "公司给名单还是自己找？名单是否合规、是否需要自费？"
        },
        {
          "label": "合规培训",
          "question": "双录、告知、回访由谁负责？出错时责任怎么划？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：能练的销售功夫，和扛得住的不稳定",
      "summary": "技能与条件分开勾。愿意做销售的人，也要确认自己能不能承受半年没有成交；不愿背业绩的人，可以看同机构的运营或核保岗位。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "needs",
          "track": "roleA",
          "label": "把需求问成一张表",
          "summary": "愿意先问收入、负担与期限，再决定推什么，而不是先拿产品找客户。",
          "interviewQuestions": [
            "公司有没有标准的需求分析表？必须填哪些项？"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "把除外责任讲到客户能复述",
          "summary": "愿意用客户自己的话确认理解，而不是念完条款就算说明。",
          "interviewQuestions": [
            "说明过程要不要录音录像？保存多久？"
          ]
        },
        {
          "id": "verify",
          "track": "roleB",
          "label": "把房源核到能对上证件",
          "summary": "愿意逐项核对产权、抵押、渗漏与欠费，而不是只听卖方说。",
          "interviewQuestions": [
            "核验单由谁填、出现漏项谁负责？"
          ]
        },
        {
          "id": "negotiate",
          "track": "roleB",
          "label": "在两边都不满意时把条件谈成",
          "summary": "愿意把分歧拆成价格、时间、责任三块分别谈。",
          "interviewQuestions": [
            "议价过程要不要留书面记录？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "commission",
          "track": "roleA",
          "label": "收入随成交波动",
          "summary": "能接受某几个月只有底薪，收入要靠续期慢慢累积。",
          "interviewQuestions": [
            "新人前六个月的平均成交单数是多少？"
          ]
        },
        {
          "id": "rejection",
          "track": "roleA",
          "label": "被拒保与被拒绝",
          "summary": "能接受客户体检后被加费或拒保，也要把结论如实说清。",
          "interviewQuestions": [
            "拒保后客户投诉，公司怎么处理？"
          ]
        },
        {
          "id": "weekend",
          "track": "roleB",
          "label": "周末与夜间带看",
          "summary": "能接受客户只有下班和周末有空，休息日被切碎。",
          "interviewQuestions": [
            "带看排班怎么定？有没有调休？"
          ]
        },
        {
          "id": "pressure",
          "track": "roleB",
          "label": "夹在买卖双方之间",
          "summary": "能接受两边都施压，还要把披露义务做完整。",
          "interviewQuestions": [
            "出现隐瞒瑕疵的争议时，公司站在哪一侧？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一单退保或退房的例子问：谁先知道、谁签过字、佣金最后怎么处理？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用真实的投保单、带看单与佣金结算单，判断这份工作是只符合你的说服兴趣，还是连收入波动也能承受。",
      "offlinePrintHint": "打印后两栏用不同符号标记，并在空白处算出你能接受的最低月收入，面谈时直接对照底薪结构。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面练习：两笔佣金，一次追回",
      "summary": "任选一轨，五分钟用下列模拟材料写一张纸面交接单。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 41-3021.00 任务条目",
          "href": "https://www.onetonline.org/link/details/41-3021.00"
        },
        {
          "label": "O*NET 41-9022.00 任务条目",
          "href": "https://www.onetonline.org/link/details/41-9022.00"
        },
        {
          "label": "国家统计局｜2025 年分行业工资公报",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（教学设定）：",
      "taskA": {
        "title": "保险轨 · 佣金核算与退保说明",
        "instruction": "算佣金、追回额、净额和假设续期额，记付款与收取方，再列一项不能承诺的保障。"
      },
      "taskB": {
        "title": "房产轨 · 服务费分成与告知单",
        "instruction": "算服务费、各方负担及个人分成。记下渗痕、首次看见的时间和签署人。"
      },
      "rubricTitle": "自查：四个数字与两条边界",
      "rubricHeading": "按所选轨检查",
      "rubricPassRule": "核对两条共用项和你选择的那一轨。",
      "rubricItems": [
        "共用｜按所选轨资料列应计金额及承担或领取方。",
        "共用｜把明确告知写进记录，避免承诺未确定结果。",
        "保险｜分首年、追回、实得和未失效假设，列不能承诺的保障。",
        "房地产｜区分总服务费、双方份额、经纪分成，记录渗痕出现时点及签署方。"
      ],
      "sampleAnswerALabel": "保险轨样答：",
      "sampleAnswerA": "客户向保险公司缴 12,000 元年保费。下列是公司付给业务员的佣金及公司扣回额。① 首年佣金 12,000 × 25% = 3,000 元。② 第 8 个月退保，追回 3,000 × 60% = 1,800 元，实得 3,000 − 1,800 = 1,200 元；续期佣金因未进入第 2 年而不产生。③ 若客户未退保，第 2 年续期佣金为 12,000 × 5% = 600 元。④ 不能说“这份保险什么都能赔”：除外责任与等待期写在条款里，能否理赔由公司按条款核定，销售只能说明条款并协助报案。 按项说明除外责任及等待期，留客户签字和日期。",
      "sampleAnswerBLabel": "房产轨样答：",
      "sampleAnswerB": "服务费 180 万 × 2%＝3.6 万元，各方 1.8 万元。机构与经纪各分 1.8 万元，扣费前。告知单写明客户第 2 次带看见到渗漏痕迹，具体位置和成因待核；不代双方确认修理责任与费用。买卖双方分别签字并留日期。",
      "factSummary": "保险这一单。 客户向保险公司缴年保费 12,000 元，缴费期 20 年。佣金由公司付给业务员，退保扣回也由公司办理。首年佣金率 25%，第 2 年起续期佣金率 5%。客户在第 8 个月退保，公司规则为：首年佣金按 60% 追回，续期佣金不追回。\n\n房产这一单。 成交价 180 万元，服务费合计 2%，由买卖双方各承担 1%。经纪机构与个人分成比例为 5:5。带看 4 次，其中第 2 次客户已看到渗漏痕迹。\n\n说明要求。 保险：除外责任与等待期须逐条说明并取得客户确认。房产：影响价格的瑕疵须书面告知买卖双方。两份记录都要有日期与签字。"
    },
    "tools": {
      "title": "先确认你要签的是哪一种“同意”",
      "summary": "一个等核保结论，一个等买卖双方点头。四个入口按你卡住的那一步来选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "销售岗任务对照",
          "description": "把两个销售岗的否决方、记录与收入结构并排看。",
          "purposeHint": "两份招聘都写“高提成”，看不出哪一份要背退单时用。",
          "ctaLabel": "对照任务",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "佣金与底薪核对单",
          "description": "把底薪、佣金基数、追回条件写成面谈时能逐条确认的一页。",
          "purposeHint": "准备入职，但还没弄清退单后佣金怎么算时使用。",
          "ctaLabel": "打开核对单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德兴趣测评",
          "description": "看你更愿意说服促成，还是更愿意按流程核对与留痕。",
          "purposeHint": "两岗代码相同，想确认自己是否真的喜欢面对拒绝时先做这项。",
          "ctaLabel": "测兴趣类型",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "收入波动承受度测试",
          "description": "梳理你对无成交月份、周末带看与业绩考核的接受度。",
          "purposeHint": "想做销售，但不确定能不能撑过前半年时用。",
          "ctaLabel": "看承受度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "保险销售人员",
          "href": "/zh/career/jobs/insurance-sales-agents"
        },
        {
          "label": "房地产销售",
          "href": "/zh/career/jobs/real-estate-sales-agents"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-approves",
        "question": "客户问“这个能保吗”，销售能直接回答可以吗？",
        "answer": "不能。销售能做的是把健康告知与投保信息如实提交，是否承保、加费还是除外由保险公司核保决定。可以说的是“按目前资料看需要核保”，不能说“肯定能保”。房产一侧同理：能不能贷款、能贷多少由银行按还款能力与评估价核定，不由销售决定。"
      },
      {
        "id": "choose",
        "question": "这两个销售岗怎么选？",
        "answer": "看你能接受哪一种否决。保险被核保否决，客户可能立刻失去兴趣，收入要等续期慢慢累积；房产被价格与贷款否决，前期带看成本自己先垫。两岗兴趣代码都是 ECS，真正的差别在佣金结构、追回规则与日常节奏。"
      },
      {
        "id": "commission",
        "question": "佣金被追回是正常的吗？",
        "answer": "属于代理合同或佣金制度里可以约定的事项：客户早期退保或未缴，公司可按规则追回部分首年佣金。追回比例、追溯期限与计算基数都要写进书面条款，入职前逐条核对。本页不在此处列具体数额，算法放在桌面练习里。"
      },
      {
        "id": "pay",
        "question": "两个行业的平均工资差很多，说明什么？",
        "answer": "说明两个行业的岗位构成不同，不说明这两个职业的收入差。金融业 2025 年非私营单位年平均 211,164 元、私营 140,451 元，房地产业为 89,679 元与 53,338 元，都是行业口径，包含大量非销售岗位。销售岗收入主要看佣金，均值反映不出成交波动。\n\n同城同级先算保底，不把签单金额当到账。保险分列出单、留存和退保扣回；房产分列签约、交割及分佣。可用于定级的是独立承接客户或合规交件的记录。只转介绍线索的岗位，应核佣金损失和成长约束。"
      },
      {
        "id": "ai",
        "question": "AI 能替销售做哪些事？",
        "answer": "能接手的是准备与整理：按客户条件筛产品、把条款要点转成通俗说明、整理带看路线、提醒回访时间。不能接手的是告知与签字：健康告知必须客户本人确认，瑕疵告知必须书面送达，核保与核贷结论只能由机构出。工具生成的说明要有人对照条款原文核过。"
      },
      {
        "id": "switch",
        "question": "从房产销售转保险销售，哪些经验能带走？",
        "answer": "能带走的是需求访谈、异议处理与客户维护；要补的是条款理解、健康告知的严谨度与长期服务节奏。反过来转，要补房源核验、带看组织与交易流程。转之前先算一遍佣金与追回，看自己能不能接受收入滞后。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年分行业年平均工资（金融业与房地产业）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "金融业 211,164／140,451 元；房地产业 89,679／53,338 元；规模以上房地产业按岗位类别另列。行业口径。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜41-3021.00",
            "href": "https://www.onetonline.org/link/details/41-3021.00",
            "note": "美国保险销售人员任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜41-9022.00",
            "href": "https://www.onetonline.org/link/details/41-9022.00",
            "note": "美国房地产销售代理任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源，两岗均为 ECS。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪酬资料（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，含中位数与五分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就业变化与年均空缺，市场为美国。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "insurance-sales-agents-vs-real-estate-sales-agents",
    "locale": "en",
    "title": "Insurance Agents vs. Real Estate Agents: Who Can Actually Say Yes to the Client",
    "shortTitle": "Insurance vs. real estate sales",
    "description": "Both roles earn on closing, and neither one holds the final yes. This comparison sets out who can veto a deal, how commission is earned and clawed back, what the disclosure record has to contain, and a paper exercise with two commission calculations.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An insurance agent can promise to submit an accurate application; the carrier decides whether to issue, rate or decline it. A real estate agent can promise to present verified property information and negotiate in good faith; the buyer, the seller and the lender decide whether the deal closes. Neither role owns the final approval. The practical difference is who does the vetoing, and when commission has to be paid back.",
      "roleA": {
        "badgeTitle": "Insurance agent",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Posted as insurance producer, account manager, benefits advisor or broker. A captive agent represents one carrier; a broker represents the client, and the same sentence carries different legal weight in each seat.",
        "keywords": "needs analysis, policy language, health disclosure, renewals"
      },
      "roleB": {
        "badgeTitle": "Real estate salesperson",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Posted as salesperson, broker associate, buyer's agent, listing agent or new-home specialist. Buyer-side and seller-side work differ in duty, disclosure and paperwork.",
        "keywords": "showings, property verification, negotiation, closing coordination"
      },
      "interviewBoundaryTitle": "Three questions before you take the seat",
      "interviewBoundaryQuestions": [
        "If a policy lapses or a deal falls apart, how is my commission affected, and is any of it clawed back?",
        "What can I say on my own authority, and what requires a carrier document or a lender letter?",
        "Who keeps the disclosure and showing records, and which version decides a dispute?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECS and ECS. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two customer files go to different decision makers",
      "summary": "An insurance application goes to the carrier. A property offer and its financing conditions go to the transaction parties and the lender. Each track records what was submitted and what is still pending.",
      "ariaLabel": "Insurance and real estate agents’ application, decision and receipt tracks",
      "leftZoneTitle": "Insurance sales agent",
      "leftSteps": [
        {
          "title": "Check the application facts",
          "detail": "Establish coverage needs and confirm the applicant’s disclosures"
        },
        {
          "title": "Send the underwriting file",
          "detail": "Submit the client’s answers as recorded and list outstanding information"
        },
        {
          "title": "Explain the carrier response",
          "detail": "Identify the written decision, exclusions and any remaining choice for the applicant"
        }
      ],
      "centerZoneTitle": "Submitted, pending, and approved",
      "upperBridge": {
        "title": "Property file evidence",
        "line1": "Offer and property records",
        "line2": "Pending party or lender decision"
      },
      "lowerBridge": {
        "title": "Insurance file evidence",
        "line1": "Application and outstanding disclosures",
        "line2": "Carrier’s written underwriting response"
      },
      "rightZoneTitle": "Real estate sales agent",
      "rightSteps": [
        {
          "title": "Check listing and budget",
          "detail": "Use property documents and buyer records to verify the proposed terms"
        },
        {
          "title": "Relay transaction conditions",
          "detail": "Record the offer and financing conditions for the parties and lender to decide"
        },
        {
          "title": "Track the closing record",
          "detail": "Record confirmed conditions, outstanding contingencies and the owner of each handoff"
        }
      ]
    },
    "matrix": {
      "title": "Both live on closing, neither holds the veto",
      "summary": "Seven dimensions: who can stop the deal, what must be documented, what gets delivered, how income is built, which rules bind, what hiring tests, and where the friction hides.",
      "roleAColumn": "Insurance agent",
      "roleBColumn": "Real estate agent",
      "expandButtonLabel": "Show 2 more: What the license gate looks like, Where the friction sits",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "veto",
          "dimension": "Who can stop this deal",
          "roleA": "Carrier underwriting: health history, occupation class and prior claims can produce a rating, an exclusion or a decline.",
          "roleB": "Buyer, seller and lender: a price gap, a failed contingency or a low appraisal ends the transaction.",
          "defaultVisible": true
        },
        {
          "id": "proof",
          "dimension": "What has to be on file",
          "roleA": "Signed application, health answers, disclosure forms, recorded sales conversation, delivery receipt.",
          "roleB": "Showing log, verified listing data, property disclosure, offer history and every contract version.",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "What the client actually receives",
          "roleA": "Coverage that fits the need, plus a client who can restate the exclusions in their own words.",
          "roleB": "A property that matches the brief and a transaction that closes without a surprise at the table.",
          "defaultVisible": true
        },
        {
          "id": "income",
          "dimension": "How the income is built",
          "roleA": "First-year commission plus renewals; early lapse can trigger a chargeback, so income accrues slowly.",
          "roleB": "A percentage of price paid at closing; no closing means no fee, while marketing costs are paid up front.",
          "defaultVisible": true
        },
        {
          "id": "rules",
          "dimension": "Which rules bind the work",
          "roleA": "State licensing plus suitability and disclosure rules; the sales process must be reconstructable.",
          "roleB": "State licensing, fair housing, advertising and property disclosure rules; misrepresenting a listing is a license risk.",
          "defaultVisible": true
        },
        {
          "id": "hiring",
          "dimension": "What the license gate looks like",
          "roleA": "A state producer license with pre-licensing hours and an exam; carrier appointments limit which products you may sell.",
          "roleB": "A state salesperson license sponsored by a brokerage, plus continuing education; the brokerage supervises the file.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Where the friction sits",
          "roleA": "The client hears coverage and assumes payment; the exclusion sits in an attachment nobody reads.",
          "roleB": "The seller wants a short disclosure and the buyer wants a lower price, and the agent stands in between.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A policy lapses in month eight and the commission goes back",
      "summary": "Paper scenario: a $12,000 annual premium with a 25% first-year commission. The client lapses in month eight, and the carrier charges back 60% of first-year commission. In the same week, a buyer discovers a water-intrusion note before signing.",
      "triggerLabel": "Two files return to the same question: who said what, and when: ",
      "triggerBody": "The insurance client says nobody mentioned losing most of the premium. The buyer says the agent knew about the leak. Both files exist: the policy illustration and the property disclosure. Each agent has a note from the conversation, but neither note carries the client's signature.",
      "triggerCaveat": "Premium, commission rate, chargeback rate and the leak are paper settings for practising arithmetic and documentation order. They do not reflect any carrier's compensation schedule and are not advice on buying insurance or property.",
      "rows": [
        {
          "stage": "Do the arithmetic first",
          "roleLabel": "Insurance agent",
          "tone": "roleA",
          "verifiedFacts": "$12,000 annual premium, 25% first-year commission already paid, lapse in month eight, 60% chargeback.",
          "openGaps": "Whether the client received the free-look delivery receipt and signed the disclosure is not in the file.",
          "actionAndApproval": "Compute a $1,800 chargeback against $3,000 earned, leaving $1,200; rebuild the disclosure record; the carrier processes the lapse."
        },
        {
          "stage": "Verify the property facts",
          "roleLabel": "Real estate agent",
          "tone": "roleB",
          "verifiedFacts": "The disclosure form mentions prior water intrusion; the showing log is signed; the acknowledgment box was left blank.",
          "openGaps": "Whether the seller will sign a written disclosure, and who pays for repair, are not settled.",
          "actionAndApproval": "Deliver written disclosure before signing and get both signatures; price stays a negotiation between the parties."
        },
        {
          "stage": "Route the conclusion to the signer",
          "roleLabel": "Broker and compliance (paper roles)",
          "tone": "roleA",
          "verifiedFacts": "Both files show incomplete disclosure, and both were repaired only after a complaint.",
          "openGaps": "Whether this is a pattern across the office cannot be judged from two files.",
          "actionAndApproval": "Compliance reviews the workflow and names the step that requires a client signature; the agent does not assign fault."
        }
      ],
      "recoveryAcceptanceTitle": "When disclosure counts as done",
      "recoveryAcceptanceCriteria": "The expensive terms carry a client signature. Showing and verification records match a specific property and date. Commission and chargeback can be computed on paper and were disclosed before the sale. If one is missing, the disclosure obligation is unfinished.",
      "defenseLayerNote": "What these two roles share is not persuasiveness but evidence. Without a signature and an archived version, no one can reconstruct what was actually said when the complaint arrives."
    },
    "payAndCerts": {
      "title": "Pay: the two medians differ, and neither is a salary",
      "summary": "Federal data separate these occupations, so the figures are comparable in method. Both are commission-driven, which means the median describes a distribution with a long tail, not a paycheck someone can count on.",
      "salaryHeading": "Reading two commission occupations side by side",
      "salaryBody": "May 2025 OEWS estimates put insurance sales agents at a median annual wage of $62,280, or $29.94 per hour, with the 10th percentile at $37,330 and the 90th at $138,140. OEWS counts 479,100 jobs; the separate 2025 projections baseline is about 572,600 jobs, with employment projected to grow 3.3% from 2025 to 2035, with roughly 43,100 openings a year including replacement. Real estate sales agents show a median of $52,830, a 10th percentile of $32,970 and a 90th of $123,590, on employment of about 427,000, projected to grow 1.7%, with about 32,600 openings a year.\n\nThe gap between medians is $9,450, but the more useful comparison is the shape: both distributions run from the low $30,000s to well past $120,000, because both populations include part-time agents, new agents in their first year and high-volume producers. A median in a commission occupation is a midpoint of outcomes, not a starting offer. The annual 25th and 75th percentiles for Insurance Sales Agents are $46,870 and $96,950, respectively. The annual 25th and 75th percentiles for Real Estate Sales Agents are $40,040 and $82,020, respectively.\n\nInsurance income has a renewal tail: a book of business keeps paying if policyholders stay. Real estate income resets with every transaction, and the agent absorbs marketing, photography and mileage before the first check. That structural difference explains more about year-three earnings than the published medians do.",
      "certs": [
        {
          "name": "Insurance producer license",
          "officialScope": "A state-issued producer license with pre-licensing education and a licensing exam; carriers then appoint the agent for specific product lines.",
          "workplaceBoundary": "The license does not authorize every product. Selling a line you are not appointed for, or signing for a client, is a violation regardless of intent.",
          "verificationTips": "Check the license number and lines on the state register, and confirm which carriers have appointed you."
        },
        {
          "name": "Real estate salesperson license",
          "officialScope": "A state license sponsored by a licensed brokerage, with pre-licensing coursework, an exam and continuing education.",
          "workplaceBoundary": "A salesperson works under a brokerage and cannot accept compensation directly from a client; the broker supervises the transaction file.",
          "verificationTips": "Confirm the sponsoring broker, the license status and whether errors-and-omissions coverage applies to your work."
        }
      ],
      "interviewChecklistTitle": "Four lines to settle before the first client",
      "interviewChecklistQuestions": [
        {
          "label": "Compensation floor",
          "question": "Is there a base or draw, and what happens to it if production falls short?"
        },
        {
          "label": "Commission mechanics",
          "question": "What is the split, when is it paid, and what triggers a chargeback?"
        },
        {
          "label": "Lead source",
          "question": "Are leads provided, purchased or self-generated, and who owns the client relationship?"
        },
        {
          "label": "Compliance support",
          "question": "Who reviews disclosures, and who pays if a filing is late or wrong?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the selling skill, and the income shape you can survive",
      "summary": "Separate the craft from the conditions. Someone who wants to advise clients may still need a base salary, and a role that offers one is a different job, not a lesser one.",
      "skillsHeading": "Craft to develop deliberately",
      "skillsOptions": [
        {
          "id": "discovery",
          "track": "roleA",
          "label": "Turning a conversation into a needs sheet",
          "summary": "Asking about obligations and timeline before naming a product.",
          "interviewQuestions": [
            "Is there a required needs-analysis form, and which fields are mandatory?"
          ]
        },
        {
          "id": "exclusions",
          "track": "roleA",
          "label": "Explaining exclusions until the client can repeat them",
          "summary": "Using the client's own words to confirm understanding instead of reading a clause aloud.",
          "interviewQuestions": [
            "Are sales conversations recorded, and how long are they retained?"
          ]
        },
        {
          "id": "verification",
          "track": "roleB",
          "label": "Verifying a property against documents",
          "summary": "Checking title, liens, permits and past repairs rather than trusting the listing sheet.",
          "interviewQuestions": [
            "Who completes the verification form, and who is liable for a missed item?"
          ]
        },
        {
          "id": "negotiation",
          "track": "roleB",
          "label": "Separating price from terms when both sides dig in",
          "summary": "Breaking a deadlock into price, timing and responsibility, then trading across them.",
          "interviewQuestions": [
            "Is the negotiation history documented, and in what form?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work under",
      "conditionsOptions": [
        {
          "id": "volatile",
          "track": "roleA",
          "label": "Income that moves with the book",
          "summary": "Accepting months with no first-year commission while renewals build slowly.",
          "interviewQuestions": [
            "What did a typical first-year agent earn in this office last year?"
          ]
        },
        {
          "id": "declines",
          "track": "roleA",
          "label": "Delivering a decline",
          "summary": "Telling a client the carrier rated or declined the case, without softening it into a maybe.",
          "interviewQuestions": [
            "How does the agency handle a client complaint after a decline?"
          ]
        },
        {
          "id": "weekends",
          "track": "roleB",
          "label": "Evenings and weekends on showings",
          "summary": "Working when buyers are free, which is rarely during business hours.",
          "interviewQuestions": [
            "How are weekend showings rotated, and is there time off in lieu?"
          ]
        },
        {
          "id": "middle",
          "track": "roleB",
          "label": "Standing between two unhappy parties",
          "summary": "Holding the disclosure line when the seller wants it shorter and the buyer wants it cheaper.",
          "interviewQuestions": [
            "When a disclosure dispute arises, whose side does the brokerage take?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take a lapsed policy or a cancelled deal: who knew first, who signed what, and how was commission handled?"
      ],
      "crossTrackNote": "The columns can be mixed. Use a real application, a disclosure form and a commission statement to test whether the role fits your interest in selling and your tolerance for irregular income.",
      "offlinePrintHint": "Print it, mark the two columns differently, and write the minimum monthly income you need in the margin so you can compare it with the base offered."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper exercise: two commissions and one chargeback",
      "summary": "Choose one track and use the mock record below to write a five-minute handoff.",
      "publicLinksHeading": "Public material to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 41-3021.00 tasks",
          "href": "https://www.onetonline.org/link/details/41-3021.00"
        },
        {
          "label": "O*NET 41-9022.00 tasks",
          "href": "https://www.onetonline.org/link/details/41-9022.00"
        },
        {
          "label": "BLS OEWS tables index",
          "href": "https://www.bls.gov/oes/tables.htm"
        }
      ],
      "factSummaryHeading": "Exercise material (paper settings): ",
      "taskA": {
        "title": "Insurance track: commission math and lapse explanation",
        "instruction": "Calculate first-year commission, chargeback, net and hypothetical renewal. Record who pays and receives, then name a coverage promise you cannot make."
      },
      "taskB": {
        "title": "Property track: fee split and disclosure note",
        "instruction": "Compute the fee, each side’s payment and agent share. Record the staining, timing, responsibility and signatures."
      },
      "rubricTitle": "Self-check: four figures and two boundaries",
      "rubricHeading": "Check the selected track",
      "rubricPassRule": "Check the two shared criteria and the one for your track.",
      "rubricItems": [
        "Both | Calculate the applicable amounts and say who pays or receives them.",
        "Both | Record disclosures without promising an unresolved decision.",
        "Insurance | Separate first-year, chargeback, net and hypothetical renewal amounts and name a coverage limit.",
        "Property | Separate total, party payments and agent share, and record the observed staining, timing and signatures."
      ],
      "sampleAnswerALabel": "Insurance track sample: ",
      "sampleAnswerA": "The client pays the carrier $12,000 in annual premium. The amounts below are what the carrier pays the agent and what it charges back. (1) First-year commission $12,000 × 25% = $3,000. (2) Lapse in month eight: chargeback $3,000 × 60% = $1,800, so net earned is $3,000 − $1,800 = $1,200; no renewal commission accrues because year two was never reached. (3) If the policy had stayed in force, year-two renewal would be $12,000 × 5% = $600. (4) I may not say the policy covers everything: exclusions and waiting periods are in the contract, the carrier decides the claim, and my job is to explain the terms and help file the claim. Explain exclusions and waiting periods item by item. Record the date and the customer’s signed acknowledgement.",
      "sampleAnswerBLabel": "Property track sample: ",
      "sampleAnswerB": "Fee: $180,000 × 2% = $3,600, or $1,800 per party. At a 50:50 split the agent receives $1,800 before charges. Record the visible water staining and its second-showing date. Leave repair responsibility and cost to the parties’ written agreement. Both parties sign the dated notice; retain that copy with the file.",
      "factSummary": "The insurance file. The client pays the carrier a $12,000 annual premium over a 20-year payment period. The carrier pays commission to the agent and applies any chargeback. First-year commission 25%, renewals 5% from year two. The client lapses in month eight. Carrier rule: 60% of first-year commission is charged back; renewal commission is not.\n\nThe property file. Sale price $180,000. Total brokerage fee 2%, split evenly between buyer and seller at 1% each. The brokerage and the agent split 50:50. Four showings; water staining was visible at the second.\n\nDisclosure requirements. Insurance: exclusions and waiting periods explained item by item with client acknowledgment. Property: any condition affecting price disclosed in writing to both parties. Both records carry a date and a signature."
    },
    "tools": {
      "title": "Work out which yes you are waiting for",
      "summary": "One deal waits on an underwriter, the other on two parties and a lender. Choose the entry that matches the step you are stuck on.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Sales role task mapper",
          "description": "Line up who can veto, what gets documented and how income is built in each role.",
          "purposeHint": "Both postings advertise high commission and neither explains what happens after a cancellation.",
          "ctaLabel": "Map the roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Commission terms worksheet",
          "description": "Write base, split, payout timing and chargeback triggers into questions you can read aloud.",
          "purposeHint": "You are close to accepting an offer and still do not know how a lapse is billed back.",
          "ctaLabel": "Open the terms sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Six-type interest inventory",
          "description": "See whether you lean toward persuading and closing or toward verifying and documenting.",
          "purposeHint": "The codes match, so you want evidence about how you handle repeated rejection.",
          "ctaLabel": "Take the inventory",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Income-variability tolerance profile",
          "description": "Assess how you handle months without a closing, weekend showings and quota reviews.",
          "purposeHint": "You want the work but are unsure you can survive the first two quarters.",
          "ctaLabel": "See your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single-role profiles",
      "profileLinks": [
        {
          "label": "Insurance sales agents",
          "href": "/en/career/jobs/insurance-sales-agents"
        },
        {
          "label": "Real estate sales agents",
          "href": "/en/career/jobs/real-estate-sales-agents"
        }
      ]
    },
    "faqs": [
      {
        "id": "can-say-yes",
        "question": "Can an agent tell a client the policy will be approved?",
        "answer": "No. The agent submits an accurate application and the carrier decides whether to issue, rate or decline. What the agent can say is that the file will be submitted and what the underwriting factors are. On the property side the equivalent limit is lending: the agent cannot promise a loan amount, because the lender sizes it against income, debts and appraisal."
      },
      {
        "id": "pick",
        "question": "How do I choose between the two?",
        "answer": "Look at which rejection you can absorb. Insurance rejections arrive as underwriting decisions, and income builds slowly through renewals. Property rejections arrive as failed negotiations and financing gaps, with marketing costs paid before any fee. The interest code is the same, so decide on the income shape and the daily rhythm rather than the label."
      },
      {
        "id": "chargeback",
        "question": "Is a commission chargeback normal in insurance?",
        "answer": "It is a term that can be written into an agent contract or compensation schedule: when a policy lapses early, the carrier may recover part of the first-year commission. The rate, the look-back period and the calculation base all belong in the written terms, so read them line by line before signing. No figure is quoted here; the arithmetic sits in the paper exercise."
      },
      {
        "id": "medians",
        "question": "Does the $9,450 median gap mean insurance pays better?",
        "answer": "Not reliably. Both occupations are commission-driven, and both distributions run from the low $30,000s past $120,000. The medians differ by $9,450, but insurance income carries a renewal tail while real estate income resets per transaction and carries up-front costs. Compare the shape of the distribution and the cost structure, not just the midpoint.\n\nAt the same market and level, separate guaranteed base from payments earned only after a policy stays in force or a sale closes. Price possible chargebacks and broker splits separately. Document client responsibility and compliant handoffs for grading. A lead-routing role may offer few completed cases to show."
      },
      {
        "id": "ai",
        "question": "What can AI tools do in these two jobs?",
        "answer": "They prepare: matching products to stated needs, rewriting policy language in plain terms, planning a showing route, drafting follow-up messages. They cannot take a disclosure. Health questions must be answered by the applicant, property defects must be delivered in writing, and underwriting or lending decisions come only from the institution. Draft output still needs a person to check it against the source document."
      },
      {
        "id": "switch",
        "question": "Can I move from real estate into insurance sales?",
        "answer": "The client conversation and follow-up discipline transfer. What you must add is contract literacy, discipline around health disclosures and patience with a slow renewal cycle. The reverse move requires property verification, showing logistics and transaction management. Run the commission and chargeback arithmetic first: if a delayed income curve is unworkable, the move will not hold."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Occupational task references",
        "links": [
          {
            "label": "O*NET OnLine | 41-3021.00",
            "href": "https://www.onetonline.org/link/details/41-3021.00",
            "note": "Tasks and work context for insurance sales agents."
          },
          {
            "label": "O*NET OnLine | 41-9022.00",
            "href": "https://www.onetonline.org/link/details/41-9022.00",
            "note": "Task record for real estate sales agents."
          },
          {
            "label": "O*NET interest type file",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the RIASEC codes; both occupations are ECS."
          }
        ]
      },
      {
        "id": "wages",
        "title": "Wage and projection data",
        "links": [
          {
            "label": "BLS OEWS tables index",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates with deciles by occupation."
          },
          {
            "label": "BLS employment projections tables",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 projections with employment change and annual openings."
          },
          {
            "label": "O*NET table: Insurance Sales Agents (41-3021.00)",
            "href": "https://www.onetonline.org/link/localwages/41-3021.00",
            "note": "United States annual wage row for Insurance Sales Agents, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Real Estate Sales Agents (41-9022.00)",
            "href": "https://www.onetonline.org/link/localwages/41-9022.00",
            "note": "United States annual wage row for Real Estate Sales Agents, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      }
    ]
  },
  {
    "pairId": "insurance-sales-agents-vs-real-estate-sales-agents",
    "locale": "zh-TW",
    "title": "保險業務員 vs 不動產經紀營業員：客戶問「這個可以嗎」，誰真的能點頭",
    "shortTitle": "保險業務 vs 不動產經紀",
    "description": "兩個職務都靠成交吃飯，都不能替公司或買賣雙方拍板。本文比較核保與議價各握在誰手上、報酬怎麼算與何時被追回、說明義務做到哪一步，並附一份含佣金與追回的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "保險業務員能承諾的是「把要保文件如實送出去」，能不能承保、用什麼費率，由保險公司核保決定。不動產經紀營業員能承諾的是「把物件真實狀況講清楚並安排看屋」，能不能成交、能不能貸到款，由買方、賣方與金融機構決定。兩邊都不握最終同意權，差別在被誰否決，以及報酬在什麼情況下要退。",
      "roleA": {
        "badgeTitle": "保險業務員",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "職缺常見「保險業務專員」「壽險顧問」「銀行保險專員」。受一家公司聘任與受多家公司委任，對客戶的說明責任不同。",
        "keywords": "需求訪談、條款說明、告知義務、續期報酬"
      },
      "roleB": {
        "badgeTitle": "不動產經紀營業員",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "常見「不動產營業員」「房仲專員」「代銷業務」。成屋與預售、買方代理與賣方代理，職責與收費方式都不一樣。",
        "keywords": "帶看安排、物件查核、議價撮合、簽約用印"
      },
      "interviewBoundaryTitle": "入行先問三件事：誰核保、報酬怎麼結、解約怎麼算",
      "interviewBoundaryQuestions": [
        "這件如果被婉拒承保或客戶提前解約，我的報酬怎麼處理，會不會追回？",
        "我可以對外講到什麼程度，哪些話必須由公司或銀行出具文件？",
        "帶看與說明的紀錄由誰保存，發生爭議時以哪一份為準？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECS 與 ECS。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "兩份客戶資料，各交給不同的決策人",
      "summary": "投保申請交保險公司核保。房屋交易的要約和貸款條件，分別由交易當事人及貸款機構確認。兩邊都要留下送件與回覆紀錄。",
      "ariaLabel": "保險業務和不動產買賣仲介的交件及回覆流程",
      "leftZoneTitle": "保險業務員",
      "leftSteps": [
        {
          "title": "核對投保資料",
          "detail": "確認保障需求，逐項核對要保人提供的告知事項"
        },
        {
          "title": "提交核保資料",
          "detail": "依當事人確認的資料送件，並登錄待補項目"
        },
        {
          "title": "說明核保回覆",
          "detail": "依保險公司書面回覆說明條件、除外事項及可選方案"
        }
      ],
      "centerZoneTitle": "已送件、待回覆及已核可",
      "upperBridge": {
        "title": "房屋交易留存",
        "line1": "要約與房屋資料",
        "line2": "當事人及貸款機構的待回覆事項"
      },
      "lowerBridge": {
        "title": "保險案件留存",
        "line1": "投保資料和待補紀錄",
        "line2": "保險公司書面核保回覆"
      },
      "rightZoneTitle": "不動產仲介人員",
      "rightSteps": [
        {
          "title": "核對房屋和預算",
          "detail": "使用房屋文件和買方資料，核對出價及限制條件"
        },
        {
          "title": "轉交交易條件",
          "detail": "記錄要約、簽署與融資條件，交由當事人及貸款機構決定"
        },
        {
          "title": "追蹤成交資料",
          "detail": "記下已確認與仍待處理的條件，以及下一步負責人"
        }
      ]
    },
    "matrix": {
      "title": "都靠成交吃飯，但否決權不在自己手上",
      "summary": "依否決方、紀錄、交付物、報酬結構、規範強度、入行查核與摩擦七項對照，前五項預設展開。",
      "roleAColumn": "保險業務員",
      "roleBColumn": "不動產經紀營業員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "veto",
          "dimension": "誰能否決這一件",
          "roleA": "保險公司核保：健康狀況、職業類別與既往理賠都可能加費、除外或婉拒。",
          "roleB": "買方、賣方與金融機構：價格談不攏、資格不符、估價不足都會讓交易停住。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "必須留什麼紀錄",
          "roleA": "要保書、健康告知、風險告知書、招攬過程紀錄與保單簽收。",
          "roleB": "帶看確認、物件查核資料、重要事項告知、議價過程與契約版本。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一份可承保的保障規劃，加上客戶真的理解的除外責任。",
          "roleB": "一組條件相符的物件與可執行的交易安排，直到點交完成。",
          "defaultVisible": true
        },
        {
          "id": "income",
          "dimension": "報酬怎麼構成",
          "roleA": "首年佣金加續期佣金，提前解約可能追回；收入先薄後厚。",
          "roleB": "按成交價比例收服務報酬，沒成交就沒有收入；帶看與廣告成本先自己墊。",
          "defaultVisible": true
        },
        {
          "id": "rules",
          "dimension": "受哪一套規範約束",
          "roleA": "業務員管理規則與商品適合度要求，招攬過程須可回溯。",
          "roleB": "經紀業管理與廣告、說明義務，隱瞞重要事項是絕對不能碰的紅線。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "須由所屬公司報登錄，登錄的保險種類決定能招攬的範圍。",
          "roleB": "須由經紀業者聘任並向主管機關備查，經紀人另須考試及格。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "客戶把「有保」理解成「一定賠」，而除外責任寫在附件裡。",
          "roleB": "賣方希望少講瑕疵、買方希望多殺價，營業員夾在中間撮合。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "客戶第八個月解約，報酬被追回六成",
      "summary": "紙上情境：年繳保費 12,000 元的保單，首年佣金率 25%。客戶在第 8 個月解約，公司依規則追回首年佣金的 60%。同一週，一位買方在簽約前發現物件有滲漏紀錄。",
      "triggerLabel": "同一週裡，兩件都回到「誰該早說」這個問題：",
      "triggerBody": "保險客戶說「當時沒人告訴我會虧這麼多」；購屋客戶說「你們早就知道有滲漏」。兩份資料都在：保單的價值表和物件查核單。業務手上各有一次說明紀錄，但紀錄上沒有客戶簽名。",
      "triggerCaveat": "保費、佣金比例、追回比例與滲漏情況都是紙上設定，只用來練習計算與留痕順序，不代表任何公司的實際佣金制度，也不構成投保或購屋建議。",
      "rows": [
        {
          "stage": "先算清自己的帳",
          "roleLabel": "保險業務員",
          "tone": "roleA",
          "verifiedFacts": "年繳保費 12,000 元，首年佣金率 25%，已領 3,000 元；第 8 個月解約，追回比例 60%。",
          "openGaps": "客戶是否在契約撤銷期間內收到確認、是否簽過風險告知，紀錄上沒有客戶簽名。",
          "actionAndApproval": "核算應追回 1,800 元、實得 1,200 元；補齊說明紀錄與客戶確認，解約由公司依條款辦理。"
        },
        {
          "stage": "再核交易事實",
          "roleLabel": "不動產經紀營業員",
          "tone": "roleB",
          "verifiedFacts": "查核單已記載滲漏，帶看單有客戶簽名，但告知書未勾選該項。",
          "openGaps": "賣方是否同意書面揭露、修繕責任由誰負擔，都還沒寫進文件。",
          "actionAndApproval": "簽約前補書面告知並讓買賣雙方簽名；價格調整由雙方談，不代為決定。"
        },
        {
          "stage": "把結論交給該簽的人",
          "roleLabel": "公司與門市（審核端）",
          "tone": "roleA",
          "verifiedFacts": "兩件都有說明紀錄不完整的問題，且都在爭議發生後才補。",
          "openGaps": "是否是全面性漏項，只看這兩件看不出來。",
          "actionAndApproval": "由法遵與門市主管複核流程，明確哪一步必須客戶簽名；業務不自行認定責任歸屬。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼時候這件的說明算做到位",
      "recoveryAcceptanceCriteria": "重要條款有客戶簽名確認；帶看與查核紀錄能對上具體物件與日期；報酬與追回算得出來且客戶事先知道。三項缺一，說明義務就沒完成。",
      "defenseLayerNote": "兩個職務的共同點不是會講，而是留得下證據：講得再好，沒有簽名與歸檔，爭議時還原不出當時到底說了什麼。"
    },
    "payAndCerts": {
      "title": "薪資：職類平均之外，核對底薪、分潤與給付時點",
      "summary": "勞動部調查把兩個職務分列在不同職類，數字可以並列但不能相減當成職務差距；面談可將固定給付及有條件的佣酬分開核對。",
      "salaryHeading": "為什麼平均數解釋不了你的收入",
      "salaryBody": "勞動部職類別薪資調查表 3 的「保險代理人（含保險業務員）」在 114 年 7 月平均經常性月薪為新臺幣 64,711 元，113 年平均全年所得 101.3 萬元；「不動產經紀人（含房屋仲介）」為每月 43,068 元與全年 68.1 萬元。這是全時受僱員工的職類調查。表 14 的不動產業同職類列為 43,013 元與 68.0 萬元，範圍只涵蓋該行業。\n\n兩個平均涵蓋不同職類，無法替單一職缺報價。看保險職缺可查固定薪、佣酬、續期和追回條件；不動產職缺則核底薪或保障期、成交分潤、付款時點、帶看費用及內部分帳。按書面條件另算，勿把全時受僱的調查平均當成承攬收入。\n\n美國資料分開讀：保險業務員年薪中位數 62,280 美元（時薪 29.94 美元，第 10 分位 37,330、第 90 分位 138,140）；不動產銷售中位數 52,830 美元（32,970 與 123,590）。市場與制度都不同，只能各自參考。 在臺灣談這份工作能不能做，先問三件事：有沒有底薪、底薪與考核怎麼連動、前半年沒有成交時公司怎麼支持。這三條比職類平均更決定你實際領多少。",
      "certs": [
        {
          "name": "保險業務員：登錄與招攬範圍",
          "officialScope": "由所屬公司向產險或壽險的有關公會辦理登錄，領登錄證後才可為公司招攬。招攬種類按公司及特別測驗規則，核保另由保險公司辦理。",
          "workplaceBoundary": "登錄不等於可以賣全部商品，也不能代客戶簽名或代填告知事項；越權招攬的後果由個人與公司分別承擔。",
          "verificationTips": "核對自己的登錄狀態與可招攬種類，換公司時確認登錄如何移轉。"
        },
        {
          "name": "不動產經紀營業員：受聘與備查",
          "officialScope": "須由經紀業者聘任並向主管機關備查；不動產經紀人另須通過考試並取得證書。",
          "workplaceBoundary": "營業員不能脫離經紀業私自收費；廣告與收費須以業者名義辦理並留存憑證。",
          "verificationTips": "確認業者備查字號、收費主體與開立憑證方式，避免以個人帳戶收款。"
        }
      ],
      "interviewChecklistTitle": "報到前把這四行問明白",
      "interviewChecklistQuestions": [
        {
          "label": "底薪結構",
          "question": "有沒有無責任底薪？考核未達標時底薪怎麼變？"
        },
        {
          "label": "報酬規則",
          "question": "佣金按什麼基數算、什麼時候發、什麼情況追回？"
        },
        {
          "label": "客戶來源",
          "question": "公司給名單還是自己找？名單是否合法、要不要自費？"
        },
        {
          "label": "法遵支持",
          "question": "招攬紀錄、告知與確認由誰負責？出錯時責任怎麼分？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：能練的銷售功夫，和撐得住的不穩定",
      "summary": "能力與條件分開勾。願意做業務的人，也要確認自己能不能撐過半年沒有成交；不想背業績的人，可以看同業的核保、營運或客服職務。",
      "skillsHeading": "我想練的能力",
      "skillsOptions": [
        {
          "id": "needs",
          "track": "roleA",
          "label": "把需求問成一張表",
          "summary": "願意先問收入、負擔與期限，再決定談什麼，而不是先拿商品找客戶。",
          "interviewQuestions": [
            "公司有沒有標準的需求分析表？必填哪些欄位？"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "把除外責任講到客戶能複述",
          "summary": "願意用客戶自己的話確認理解，而不是唸完條款就算說明。",
          "interviewQuestions": [
            "招攬過程要不要錄音？紀錄保存多久？"
          ]
        },
        {
          "id": "verify",
          "track": "roleB",
          "label": "把物件查到能對上證件",
          "summary": "願意逐項核對產權、抵押、滲漏與欠費，而不是只聽賣方說。",
          "interviewQuestions": [
            "查核單由誰填？出現漏項誰負責？"
          ]
        },
        {
          "id": "negotiate",
          "track": "roleB",
          "label": "在兩邊都不滿意時把條件談成",
          "summary": "願意把分歧拆成價格、時間、責任三塊分別談。",
          "interviewQuestions": [
            "議價過程要不要留書面紀錄？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "commission",
          "track": "roleA",
          "label": "收入隨成交起伏",
          "summary": "能接受某幾個月只有底薪，收入要靠續期慢慢累積。",
          "interviewQuestions": [
            "新人前六個月平均成交幾件？"
          ]
        },
        {
          "id": "decline",
          "track": "roleA",
          "label": "被婉拒承保",
          "summary": "能接受客戶體檢後被加費或婉拒，也要把結論如實講清。",
          "interviewQuestions": [
            "婉拒承保後客戶申訴，公司怎麼處理？"
          ]
        },
        {
          "id": "weekend",
          "track": "roleB",
          "label": "週末與夜間帶看",
          "summary": "能接受客戶只有下班與週末有空，休息日被切碎。",
          "interviewQuestions": [
            "帶看班表怎麼排？有沒有補休？"
          ]
        },
        {
          "id": "middle",
          "track": "roleB",
          "label": "夾在買賣雙方之間",
          "summary": "能接受兩邊都施壓，還要把揭露義務做完整。",
          "interviewQuestions": [
            "出現隱瞞瑕疵的爭議時，公司站在哪一側？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一件解約或退訂的例子問：誰先知道、誰簽過名、報酬最後怎麼處理？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用真實的要保書、帶看單與報酬結算單，判斷這份工作是只符合你的說服興趣，還是連收入起伏也能承受。",
      "offlinePrintHint": "列印後兩欄用不同符號標記，並在空白處寫下你能接受的最低月收入，面談時直接對照底薪結構。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上練習：兩筆報酬，一次追回",
      "summary": "任選一軌，用下方模擬資料做五分鐘紙上交接。",
      "publicLinksHeading": "可以對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 41-3021.00 任務條目",
          "href": "https://www.onetonline.org/link/details/41-3021.00"
        },
        {
          "label": "O*NET 41-9022.00 任務條目",
          "href": "https://www.onetonline.org/link/details/41-9022.00"
        },
        {
          "label": "勞動部職類別薪資調查表 3",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "保險軌 · 佣金核算與解約說明",
        "instruction": "算佣金、追回額、淨額及假設續期額，記付款與收取方，再列一項不能承諾的保障。"
      },
      "taskB": {
        "title": "不動產軌 · 服務報酬分成與告知單",
        "instruction": "算服務費、雙方負擔及個人分成。記下滲痕、首次見到的時間、責任及簽署人。"
      },
      "rubricTitle": "自查：四個數字與兩條界線",
      "rubricHeading": "按所選軌核對",
      "rubricPassRule": "核對兩條共用項及所選軌的那一條。",
      "rubricItems": [
        "共用｜按所選軌資料算應計金額及付款或收取方。",
        "共用｜寫下明確告知事項，不替待確認結果作承諾。",
        "保險｜分列首年、追回、實得及續保假設，寫出不能保證的保障。",
        "房仲｜分總服務費、雙方負擔及個人分成，載明滲痕時間和簽署人。"
      ],
      "sampleAnswerALabel": "保險軌樣答：",
      "sampleAnswerA": "客戶向保險公司繳 12,000 元年保費。下列分別是公司付給業務員的佣金與公司追回額。① 首年佣金 12,000 × 25% = 3,000 元。② 第 8 個月解約，追回 3,000 × 60% = 1,800 元，實得 3,000 − 1,800 = 1,200 元；續期佣金因未進入第 2 年而不產生。③ 若未解約，第 2 年續期佣金為 12,000 × 5% = 600 元。④ 不能說「這張保單什麼都賠」：除外責任與等待期寫在條款裡，能不能理賠由保險公司依條款核定，業務只能說明條款並協助申請。 逐項說明除外責任及等待期，留客戶簽名與日期。",
      "sampleAnswerBLabel": "不動產軌樣答：",
      "sampleAnswerB": "服務報酬 180 萬 × 2%＝3.6 萬元，買賣雙方各負擔 1.8 萬元。業者與營業員各分 1.8 萬元，未扣費用。告知單記買方在第 2 次帶看見到滲漏痕跡，位置與原因待查；不代雙方承諾修繕。雙方簽名並保留日期。",
      "factSummary": "保險這一件。 客戶向保險公司繳年保費 12,000 元，繳費期 20 年。佣金由公司付給業務員，解約追回由公司辦理。首年佣金率 25%，第 2 年起續期佣金率 5%。客戶在第 8 個月解約，公司規則為：首年佣金追回 60%，續期佣金不追回。\n\n不動產這一件。 成交價 180 萬元，服務報酬合計 2%，由買賣雙方各負擔 1%。經紀業與個人分成比例 5:5。帶看 4 次，第 2 次客戶已看到滲漏痕跡。\n\n說明要求。 保險：除外責任與等待期須逐項說明並取得客戶確認。不動產：影響價格的瑕疵須書面告知買賣雙方。兩份紀錄都要有日期與簽名。"
    },
    "tools": {
      "title": "先確認你在等的是哪一種同意",
      "summary": "一件等核保結論，一件等買賣雙方點頭。四個入口依你卡住的那一步挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "兩職對照",
          "tone": "neutral",
          "title": "業務職任務對照",
          "description": "把兩個業務職的否決方、紀錄與報酬結構並排看。",
          "purposeHint": "兩份招募都寫高獎金，看不出哪一份要背解約追回時使用。",
          "ctaLabel": "對照任務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "底薪與獎金核對單",
          "description": "把底薪、佣金基數、追回條件寫成面談時能逐條確認的一頁。",
          "purposeHint": "準備報到，但還沒弄清解約後報酬怎麼算時使用。",
          "ctaLabel": "打開核對單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫興趣量表",
          "description": "看你更願意說服促成，還是更願意依流程核對與留痕。",
          "purposeHint": "兩職代碼相同，想確認自己是否真的能面對拒絕時先做這項。",
          "ctaLabel": "測興趣類型",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "收入起伏承受度",
          "description": "整理你對無成交月份、週末帶看與業績考核的接受度。",
          "purposeHint": "想做業務，但不確定能不能撐過前半年時用。",
          "ctaLabel": "看承受度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職個別檔案",
      "profileLinks": [
        {
          "label": "保險業務員",
          "href": "/zh-TW/career/jobs/insurance-sales-agents"
        },
        {
          "label": "不動產仲介與經紀營業員",
          "href": "/zh-TW/career/jobs/real-estate-sales-agents"
        }
      ]
    },
    "faqs": [
      {
        "id": "can-say-yes",
        "question": "客戶問「這個可以保嗎」，業務可以直接說可以嗎？",
        "answer": "不行。業務能做的是把健康告知與要保資料如實送出，是否承保、加費還是除外由保險公司核保決定。可以說的是「依目前資料需要核保」，不能說「一定保」。不動產一側同理：能不能貸、能貸多少由金融機構依還款能力與估價核定，不由營業員決定。"
      },
      {
        "id": "choose",
        "question": "這兩個業務職怎麼選？",
        "answer": "看你能接受哪一種否決。保險被核保否決，客戶可能立刻冷掉，收入要靠續期慢慢累積；不動產被價格與貸款否決，前期帶看成本自己先墊。兩職興趣代碼都是 ECS，真正的差別在報酬結構、追回規則與日常節奏。"
      },
      {
        "id": "clawback",
        "question": "報酬被追回是正常的嗎？",
        "answer": "屬於承攬契約或佣金制度裡可以約定的事項：客戶早期解約或未續繳時，公司可依規則追回部分首年佣金。追回比例、追溯期間與計算基數都要寫進書面條款，報到前逐條核對。本頁不在此處列具體數額，計算方式放在桌面練習裡。"
      },
      {
        "id": "tw-pay",
        "question": "兩個職類的平均數字可以直接比嗎？",
        "answer": "可並列兩個較廣職類的平均，不能用差額估算兩個職務的待遇。勞動部表 3 的「保險代理人（含保險業務員）」平均每月 64,711 元、全年 101.3 萬元，「不動產經紀人（含房屋仲介）」平均每月 43,068 元、全年 68.1 萬元。兩列涵蓋全時受僱員工，月薪為 114 年 7 月經常性薪資，全年為 113 年薪資所得，均為新臺幣。實領還需看保障底薪及佣金如何計算。\n\n同縣市同級先算保底，不把保費或成交額當進帳。保險列出單、續保及退保扣回，房仲列簽約、交屋與分潤。定級看是否負責可稽核的客戶交件；只分派名單可能很少累積完整案件。"
      },
      {
        "id": "ai",
        "question": "AI 能替業務做哪些事？",
        "answer": "能接手的是準備與整理：依客戶條件篩商品、把條款轉成白話、整理帶看路線、提醒回訪時間。不能接手的是告知與簽名：健康告知必須客戶本人確認，瑕疵告知必須書面送達，核保與核貸結論只能由機構出具。工具生成的說明要有人對回條款原文。"
      },
      {
        "id": "switch",
        "question": "從不動產轉保險，哪些經驗帶得走？",
        "answer": "帶得走的是需求訪談、異議處理與客戶維護；要補的是條款理解、告知義務的嚴謹度與長期服務節奏。反向轉則要補物件查核、帶看組織與交易流程。轉職前先算一遍佣金與追回，看自己能不能接受收入落後。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-wage",
        "title": "臺灣薪資統計出處",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查表 3（工業及服務業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "以全時受僱員工為範圍，查「保險代理人（含保險業務員）」與「不動產經紀人（含房屋仲介）」兩列。"
          },
          {
            "label": "勞動部｜職類別薪資調查表 14（不動產業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435014.ods",
            "note": "同一房仲職類的產業子表。查 114 年 7 月經常性薪資及 113 年全年所得。"
          },
          {
            "label": "主計總處｜職業標準分類",
            "href": "https://ws.dgbas.gov.tw/001/Upload/463/attachment/11196/90027/141413555071.pdf",
            "note": "職類歸屬與名稱對照用。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜41-3021.00",
            "href": "https://www.onetonline.org/link/details/41-3021.00",
            "note": "美國保險業務人員任務與工作情境，不構成臺灣任用依據。"
          },
          {
            "label": "O*NET OnLine｜41-9022.00",
            "href": "https://www.onetonline.org/link/details/41-9022.00",
            "note": "美國不動產銷售代理任務條目。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪資資料（不可換算）",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，按職業公布中位數與分位。"
          }
        ]
      },
      {
        "id": "insurance-solicitation-registration",
        "title": "臺灣保險業務員招攬登錄",
        "links": [
          {
            "label": "保險業務員管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0390016",
            "note": "第三條規定持登錄證方可招攬，第六條明定由所屬公司向有關公會辦理。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "power-distributors-and-dispatchers-vs-power-plant-operators",
    "locale": "zh",
    "title": "电力调度员 vs 发电厂操作员：一条线路过载，指令从谁嘴里出、由谁的手执行",
    "shortTitle": "电力调度员 vs 发电厂操作员",
    "description": "比较调度与厂站岗位各自负责的记录、批准与回报。从一组虚拟数字算出审核差额，区分桌面提案、批准和结果回执。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "在本页的纸面案例中，调度席提出调度决定并核授权，厂站席整理本次状态和回执。值班调度员按批准的管辖范围行使职责；现场还是远端控制、谁能执行，须查具体单位授权。核这次事件时，分开看调度人员有没有确认指令记录，厂站有没有回报对应时刻与结果。",
      "roleA": {
        "badgeTitle": "电力调度员",
        "riasecLabel": "霍兰德 前三维 RCE · 档案码 RC",
        "aliases": "岗位常写“电网调度员”“值班调度员”“配网调度员”“监控员”。省级调度、地市调度与配网调度，管辖范围和指令权限完全不同。",
        "keywords": "负荷平衡、指令票、复诵、事故限电"
      },
      "roleB": {
        "badgeTitle": "发电厂操作员",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "常见“集控运行值班员”“机组操作员”“锅炉汽机运行”。核电厂的运行人员另需专门执照，与常规火电、水电不是一套资格。",
        "keywords": "机组启停、参数监视、操作票、异常回报"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：谁能改目标值、谁签操作票、异常先报谁",
      "interviewBoundaryQuestions": [
        "调度下达的目标值，现场能不能自行调整？调整要多长时间内回报？",
        "操作票由谁签发、谁监护、谁执行？两人到场是硬性要求吗？",
        "设备出现异常但还没跳闸时，先报调度还是先处理？按哪份规程？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RC 与 RC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一条过载线路，从监盘到复诵再到实测值",
      "summary": "把一次降载拆成两条线：调度侧算出目标与步骤，厂站侧执行并回报。两条线在“实际负荷是否回到限值内”这个节点合流。",
      "ariaLabel": "线路过载时调度指令与厂站操作的分工与交接",
      "leftZoneTitle": "调度这一侧",
      "leftSteps": [
        {
          "title": "判断余度",
          "detail": "看当前负荷与额定容量、联络线支援能力和备用容量，算出要降多少"
        },
        {
          "title": "编指令票",
          "detail": "写目标值、分几步、每步谁执行、多长时间内完成"
        },
        {
          "title": "复诵与跟踪",
          "detail": "要求受令方复诵，记录下令与执行时间，直到实测值回到限值内"
        }
      ],
      "centerZoneTitle": "同一张指令票与同一份操作票",
      "upperBridge": {
        "title": "回报",
        "line1": "实际出力与开关位置",
        "line2": "异常与未完成原因"
      },
      "lowerBridge": {
        "title": "下令",
        "line1": "降载目标与步骤",
        "line2": "完成时限与回报要求"
      },
      "rightZoneTitle": "厂站这一侧",
      "rightSteps": [
        {
          "title": "接令复诵",
          "detail": "逐字复诵目标值与步骤，有疑问当场提出，不复诵不执行"
        },
        {
          "title": "按票操作",
          "detail": "监护人唱票、操作人复诵、逐项打勾，按速率限制分段调整"
        },
        {
          "title": "回报实测",
          "detail": "报实际出力、调整用时与设备状态，异常另报"
        }
      ]
    },
    "matrix": {
      "title": "同一张电网图上，两种完全不同的责任",
      "summary": "按权限、记录、交付物、节奏、越界点、入行与可迁移技能七项对照。前五项默认展开。",
      "roleAColumn": "电力调度员",
      "roleBColumn": "发电厂操作员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "authority",
          "dimension": "谁下这一道令",
          "roleA": "在调度管辖范围内决定目标值、顺序与时限；涉及限制用户负荷时须按批准的事故限电序位执行。",
          "roleB": "按调度指令执行机组调整与开关操作；不得自行改变目标值，设备不允许时可拒绝并说明原因。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "指令票编号、下令与复诵时间、执行回报、限电范围与恢复时间。",
          "roleB": "操作票编号、唱票与复诵、逐项执行时间、实测参数与异常记录。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份能复盘的调度指令链：谁在几点下了什么令，依据是什么。",
          "roleB": "一份可追溯的操作记录：每一步谁做的、设备当时是什么状态。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与压力来源",
          "roleA": "长期盯屏幕，异常时几秒内要判断；夜班与节假日按班表轮值。",
          "roleB": "按班次巡视与监盘，启停和事故处理时体力和注意力同时吃紧。",
          "defaultVisible": true
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "口头让现场“先降一点”，事后补票，导致无人能还原指令依据。",
          "roleB": "为赶时间跳过复诵或监护，单人操作，出问题时说不清是谁的责任。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "多从运行或继保岗位转任，须经调度业务培训与考核后独立值班。",
          "roleB": "多从电力类专业或技校起步，经跟班见习与岗位考核；核电另需专门执照。",
          "defaultVisible": false
        },
        {
          "id": "transfer",
          "dimension": "能带走的能力",
          "roleA": "系统级判断、跨单位协调、在信息不全时按规程决策。",
          "roleB": "设备状态判断、异常早期识别、标准化操作的执行力。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "120 兆瓦的记录超过题设审核线",
      "summary": "纸面审核卡记录额定 130 兆瓦、当前记录值 120 兆瓦，审核线为额定的 85%。另附两项拟议变动，分别为 8 兆瓦和 2 兆瓦。附件仅保留提案，未见批准或完成回执。",
      "triggerLabel": "档案里有提案，缺批准和回执：",
      "triggerBody": "两项提案都写进同一案号，第二项在表边备注由值班主管按客户既有约定审核。批准栏和结果栏未填。审核人先分清有哪些材料和哪些栏不能签。",
      "triggerCaveat": "用模拟数字核纸面档案。两项提案只做表内算术，不能据此推断实际系统状态。",
      "rows": [
        {
          "stage": "核对审核缺口",
          "roleLabel": "值班调度员",
          "tone": "roleA",
          "verifiedFacts": "载录 130 兆瓦和 85% 审核线，表内限值 110.5 兆瓦；记录值 120 兆瓦，比审核线多 9.5 兆瓦。",
          "openGaps": "没有批准附件或可复核的结果记录。",
          "actionAndApproval": "在核对卡写明数值的来源与报告时间，确认差额只对应当前记录。"
        },
        {
          "stage": "核对提案权限",
          "roleLabel": "值班调度员",
          "tone": "roleA",
          "verifiedFacts": "提案两项合计 10 兆瓦，账面覆盖 9.5 兆瓦的差额。第二项的约定审批人是值班主管。",
          "openGaps": "两项各自缺正式批准，不能把拟议意见写成已批准。",
          "actionAndApproval": "按项目分列已提交的提案、批准编号和缺失栏位，提交题设审查人。"
        },
        {
          "stage": "记录回执状态",
          "roleLabel": "厂站值班员",
          "tone": "roleB",
          "verifiedFacts": "厂站档案的结果栏尚未附回执。",
          "openGaps": "缺该案号的结果记录、记录时间和签发人。",
          "actionAndApproval": "在记录清单写待补和接收人，保留原版及时间信息。"
        }
      ],
      "recoveryAcceptanceTitle": "纸面核对何时交件",
      "recoveryAcceptanceCriteria": "同一案号和版本能对齐提案、批准和结果记录。任何一项仍缺便列待补，只有题设档案审查人可结束本次文件核对。",
      "defenseLayerNote": "同一案子的数值可以反复核算。批准与结果要分别有记录，读者能清楚判断哪一步仍缺审查。"
    },
    "payAndCerts": {
      "title": "薪酬：两个职业共用同一个行业均值",
      "summary": "电力、热力、燃气及水生产和供应业统计是两岗共用的行业背景，表里没有调度和运行各自的薪资。",
      "salaryHeading": "为什么这里没有职业级数字",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，电力、热力、燃气及水生产和供应业非私营单位就业人员年平均工资 160,897 元，私营单位 66,451 元，均为税前、含行业内全部岗位。来源没有分列调度员和操作员的薪资，也没有为不同类型用工单位单列这两岗的数值。\n\n境外资料（美国市场，不能换算）：BLS 2025 年 5 月 OEWS 口径下，电力调度员年薪中位数 106,730 美元，第 10 分位 72,440、第 90 分位 154,270，2025–2035 年预计增长 1.2%，年均空缺约 700 个；发电厂操作员中位数 102,040 美元，第 10 分位 61,790、第 90 分位 131,940，预计下降 5.1%，年均空缺约 2,300 个。两边统计量一致，但市场不同，只能各自参考。\n\n在国内看实际收入，关键在企业性质与班制：电网与发电集团的运行岗按岗位等级、班次补贴与安全生产考核计发；地方配售电公司与自备电厂差异更大。问清倒班方式、夜班补贴与安全奖占比，比看行业均值有用。",
      "certs": [
        {
          "name": "电力调度员：培训考核后独立值班",
          "officialScope": "调度岗位人员须经调度业务培训与考核，取得独立值班资格；具体条件与考核内容依调度机构规程。",
          "workplaceBoundary": "值班资格与调度管辖范围绑定，调往其他调度机构须重新考核；资格不构成对设备的操作权。",
          "verificationTips": "确认培训时长、考核方式与独立值班的授权文件，问清实习期是否有人监护。"
        },
        {
          "name": "发电厂操作员：岗位资格与特种作业",
          "officialScope": "运行岗位多以企业内部资格认证与见习考核为主；涉及电工作业等特种作业时，须持相应特种作业操作证。",
          "workplaceBoundary": "常规火电、水电与核电的运行资格不通用：核电厂运行人员另须取得专门执照方可操作反应堆。",
          "verificationTips": "问清岗位资格的有效期与复训周期，以及跨机组、跨厂是否重新认定。"
        }
      ],
      "interviewChecklistTitle": "入职前问清四行字",
      "interviewChecklistQuestions": [
        {
          "label": "班制与休息",
          "question": "几班几运转？夜班后休息多久？法定节假日怎么排？"
        },
        {
          "label": "授权边界",
          "question": "独立值班前要跟班多久？授权文件由谁签发？"
        },
        {
          "label": "考核与安全",
          "question": "安全考核怎么计分？出现异常未上报如何处理？"
        },
        {
          "label": "晋升路径",
          "question": "从值班员到值班长通常要几年？需要哪些资格？"
        }
      ]
    },
    "checklist": {
      "title": "两栏各勾：愿意练的判断力，和扛得住的班",
      "summary": "技能与条件分开勾。想做调度的人，要接受长时间盯屏与夜班；想做运行的人，要接受现场噪声与启停强度。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "margin",
          "track": "roleA",
          "label": "把余度算成一个数",
          "summary": "愿意用额定值、限值与当前值算出缺口，而不是凭经验说“差不多”。",
          "interviewQuestions": [
            "调度台的限值是怎么设定与更新的？"
          ]
        },
        {
          "id": "order",
          "track": "roleA",
          "label": "把指令下成可复诵的句子",
          "summary": "愿意一句话说清对象、目标、时限，并要求对方复诵。",
          "interviewQuestions": [
            "指令票是纸面还是系统内？复诵怎么记录？"
          ]
        },
        {
          "id": "ticket",
          "track": "roleB",
          "label": "把操作票执行到每一项都有时间",
          "summary": "愿意逐项唱票、复诵、打勾，不凭记忆跳步。",
          "interviewQuestions": [
            "操作票的监护人与操作人怎么指定？"
          ]
        },
        {
          "id": "abnormal",
          "track": "roleB",
          "label": "在异常早期就认出来",
          "summary": "愿意从振动、温度、声音的细微变化里提前判断，而不是等跳闸。",
          "interviewQuestions": [
            "异常判据写在哪份规程里？谁有权决定停机？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "shift",
          "track": "roleA",
          "label": "倒班与长时间盯屏",
          "summary": "能接受夜班、节假日值班，以及连续数小时高度集中。",
          "interviewQuestions": [
            "一个轮班周期多少天？夜班补贴怎么算？"
          ]
        },
        {
          "id": "responsibility",
          "track": "roleA",
          "label": "一次判断影响很大范围",
          "summary": "能接受自己的决定会影响一片用户，也能承受事后复盘。",
          "interviewQuestions": [
            "事故复盘由谁组织？个人会被如何评价？"
          ]
        },
        {
          "id": "noise",
          "track": "roleB",
          "label": "现场噪声与高温",
          "summary": "能接受厂房环境、防护装备与夏季高温。",
          "interviewQuestions": [
            "巡检路线多长？夏季有哪些防暑安排？"
          ]
        },
        {
          "id": "startup",
          "track": "roleB",
          "label": "启停与检修期的强度",
          "summary": "能接受机组启停、检修后试运期间连续加班。",
          "interviewQuestions": [
            "一年大概几次大修？检修期怎么排班？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次过载或机组异常的例子问：谁先发现、谁下令、谁执行、记录在哪？"
      ],
      "crossTrackNote": "两栏可交叉勾。用真实的指令票、操作票与班表，判断这份工作是只符合你对设备的兴趣，还是连倒班节奏也能接受。",
      "offlinePrintHint": "打印后把两栏用不同符号标记，并在空白处画出你熟悉的一次倒班周期，面谈时对照对方的班制。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面练习：核提案或结果回执",
      "summary": "任选一轨，五分钟用下列模拟材料写一张纸面交接单。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 51-8012.00 任务条目",
          "href": "https://www.onetonline.org/link/details/51-8012.00"
        },
        {
          "label": "O*NET 51-8013.00 任务条目",
          "href": "https://www.onetonline.org/link/details/51-8013.00"
        },
        {
          "label": "国家统计局｜2025 年分行业工资公报",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（教学设定）：",
      "taskA": {
        "title": "调度轨 · 提案与批准核对单",
        "instruction": "算审核线和缺口，检查纸面提案的加总、审批及完成凭证。"
      },
      "taskB": {
        "title": "厂站轨 · 结果回执核对单",
        "instruction": "独立复算审核线和缺口，写回执校对要件及此刻能确认什么。"
      },
      "rubricTitle": "自查：四个数字与两票衔接",
      "rubricHeading": "按所选轨检查",
      "rubricPassRule": "核对两条共用项和你选择的那一轨。",
      "rubricItems": [
        "共用 | 审核线和缺口可从额定与记录值复算。",
        "共用 | 提案不是完成记录，维持待核。",
        "调度轨 | 合计 10 MW，点名值班主管及协议条件。",
        "运行记录轨 | 核案号、时间、责任人及结果凭证。"
      ],
      "sampleAnswerALabel": "调度轨样答：",
      "sampleAnswerA": "审核线 130×85%=110.5 MW，缺口 120−110.5=9.5 MW。提案合计 10 MW，纸面比缺口多 0.5 MW。尚缺 2 MW 项的值班主管批准及既有协议依据，也无执行结果。建议补齐案号、时间与责任人，挂起审核，不把预算变动写成已有结果。",
      "sampleAnswerBLabel": "厂站轨样答：",
      "sampleAnswerB": "以同一资料复算，110.5 MW 是审核线，距记录值差 9.5 MW。审批与结果都没附，无法确认变化。回执分别对照两个栏位的案号、时间、责任人，结果要另有凭证；暂记已核计划数字，实际状态待核。",
      "factSummary": "模拟审核单仅用于核纸面数字。档案列额定 130 MW、记载值 120 MW、审核线为额定的 85%。桌面提案写两项变动 8 MW 和 2 MW，后者备注需值班主管按客户既有协议审批。原提案未附批准和完成记录。\n\n校对卡：计划栏和结果栏各自填编号、时间、责任人。报告仅能记所见材料与待补件；不能据拟议数字认定系统已变化，也不出运行指令。两轨可用计算器。\n\n核对同一案号下的计划版本与结果附件。有两个数字来源却只有一份审批时，逐项写缺谁的复核、缺哪一页，别将两项合在一起标为完成。可在回执上另列接收日期与用途。"
    },
    "tools": {
      "title": "先看你在这一行里站的是哪一侧",
      "summary": "下令与执行是两套权限。四个入口按你现在缺的那块来选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "调度与运行对照",
          "description": "把两个岗位的权限、记录与节奏并排看，找出交接点。",
          "purposeHint": "两份岗位说明都写“倒班运行”，看不出哪一份要下令时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "班制与授权核对页",
          "description": "把班制、授权文件、复训周期写成面谈时能逐条确认的一页。",
          "purposeHint": "准备面试运行岗，但还没弄清独立值班要跟班多久时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意面对系统做判断，还是面对设备做执行。",
          "purposeHint": "两类工作都想试，想先确认活动偏好时做这项。",
          "ctaLabel": "测兴趣代码",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "倒班适应性测试",
          "description": "梳理你对夜班、连续集中与安全责任的承受度。",
          "purposeHint": "想进电力行业，但不确定自己能不能长期倒班时用。",
          "ctaLabel": "看适应性",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "电力调度员",
          "href": "/zh/career/jobs/power-distributors-and-dispatchers"
        },
        {
          "label": "发电厂操作员",
          "href": "/zh/career/jobs/power-plant-operators"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-commands",
        "question": "线路过载时，是调度员操作设备吗？",
        "answer": "本例由调度席核目标与授权，厂站席提供设备状态和回执。一般岗位的控制边界由批准的管辖范围、岗位授权和单位规程决定。面谈可要求雇主说明哪些事项由调度席或现场值班席负责，以便按各自记录追查。"
      },
      {
        "id": "choose",
        "question": "这两个岗位怎么选？",
        "answer": "看你想面对什么。愿意盯系统、算余度、在几秒内做判断，并能承受决定影响一片用户，选调度；愿意与设备打交道、按票执行、从振动和温度里提前看出异常，选运行。原职业资料的兴趣简码均为 RC。本站展示前三项分别为 RCE 与 RCI；权限及责任要看实际岗位。"
      },
      {
        "id": "entry",
        "question": "入行需要什么资格？",
        "answer": "调度岗多从运行或继保岗位转任，须经调度业务培训与考核后才能独立值班；运行岗多从电力类专业或技校起步，经跟班见习与岗位考核，涉及电工作业等特种作业须持特种作业操作证。核电厂运行人员另须取得专门执照。"
      },
      {
        "id": "pay",
        "question": "两岗的收入能比较吗？",
        "answer": "国内表以电力、热力、燃气及水生产和供应业合列，非私营年平均 160,897 元、私营 66,451 元。它覆盖行业内不同岗位，不能用来算调度与发电运行的职业差。美国两职中位 106,730 和 102,040 美元，只对应美国受雇调查。\n\n如同城同级都有书面保证班数，用保证工时 × 基础时薪比较底薪；轮班、临时出勤、培训及交通另外算。调度定级查获准参与调度核对的范围，厂端查班组交接和异常记录。只录表不能等同独立值班责任。"
      },
      {
        "id": "ai",
        "question": "AI 与自动化能替这两岗做哪些事？",
        "answer": "能接手的是监测与建议：负荷预测、越限预警、按规则生成调整方案、自动记录运行数据。不能接手的是下令与担责：改变目标值、限制用户负荷、判断设备是否可继续运行，都必须由有权限的人在规程内决定并留名。工具给出的方案要有人对照实时数据核过。"
      },
      {
        "id": "switch",
        "question": "从运行转调度，需要补什么？",
        "answer": "要补系统视角：从看一台机组变成看一张网，理解潮流、备用与联络线约束；还要补跨单位协调与指令表达。能带走的是设备状态判断与异常识别。反过来从调度转运行，要重新熟悉现场操作与设备手感，并通过岗位考核。"
      }
    ],
    "sourceGroups": [
      {
        "id": "dispatch-authority-by-employer",
        "title": "国家能源局",
        "links": [
          {
            "label": "国家能源局｜电网调度管理条例实施办法第七条",
            "href": "https://xbj.nea.gov.cn/xxgk/zcfg/bmgz/202311/t20231102_193765.html",
            "note": "值班调度员按批准的调度管辖范围行使职责。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局 2025 年年平均工资公报（电力等门类）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "电力、热力、燃气及水生产和供应业：非私营 160,897 元、私营 66,451 元。行业口径，未分职业。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜51-8012.00",
            "href": "https://www.onetonline.org/link/details/51-8012.00",
            "note": "美国电力调度与配电人员任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜51-8013.00",
            "href": "https://www.onetonline.org/link/details/51-8013.00",
            "note": "美国发电厂操作员任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源，两岗均为 RC。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪酬与预测（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，含中位数与五分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就业变化与年均空缺，市场为美国。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "power-distributors-and-dispatchers-vs-power-plant-operators",
    "locale": "en",
    "title": "Power Dispatchers vs. Plant Operators: Who Gives the Overload Order and Who Turns the Valve",
    "shortTitle": "Dispatch vs. plant operations",
    "description": "Compare the records that dispatch and plant staff each own. A mock file lets you calculate a review gap and distinguish a proposal, an approval and a recorded result.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A dispatcher decides the target, the sequence and the deadline inside the control area, then issues it as an order that must be repeated back. A plant operator executes that order on equipment and reports the measured output. A dispatcher’s assigned control duties can include switching. In this paper case the dispatch approver and the plant equipment owner are separate. Read the order acknowledgment and the plant record before establishing what happened.",
      "roleA": {
        "badgeTitle": "System dispatcher",
        "riasecLabel": "Holland top 3 RCE · profile code RC",
        "aliases": "Posted as transmission dispatcher, distribution dispatcher, system operator or control room operator. Balancing authority, transmission and distribution desks carry very different authority.",
        "keywords": "load balance, switching orders, read-back, curtailment sequence"
      },
      "roleB": {
        "badgeTitle": "Plant control operator",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Posted as control room operator, unit operator, auxiliary operator or operations technician. Nuclear plants add a separate federal licence that thermal and hydro units do not require.",
        "keywords": "unit start-up, parameter monitoring, switching sheets, abnormal reporting"
      },
      "interviewBoundaryTitle": "Three questions before you take a shift",
      "interviewBoundaryQuestions": [
        "Can the field change a dispatched setpoint, and within what time must a deviation be reported?",
        "Who issues, who witnesses and who performs a switching order, and is two-person coverage mandatory?",
        "When equipment shows an abnormality but has not tripped, does the field call the desk first or act first, and under which procedure?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RC and RC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From a screen reading to a read-back to a measured value",
      "summary": "Split one overload into two tracks: the desk computes target and sequence, the field executes and reports. They rejoin at the question of whether measured load is back under the limit.",
      "ariaLabel": "Division of work between a dispatch desk and a plant crew during a line overload",
      "leftZoneTitle": "Desk side",
      "leftSteps": [
        {
          "title": "Quantify the margin",
          "detail": "Compare current flow with the rating, check tie support and reserves, then compute the reduction"
        },
        {
          "title": "Write the order",
          "detail": "State the target, the steps, who executes each, and the completion deadline"
        },
        {
          "title": "Track the read-back",
          "detail": "Require a verbatim repeat, log issue and execution times, and stay on it until the measured value complies"
        }
      ],
      "centerZoneTitle": "One order sheet and one switching sheet",
      "upperBridge": {
        "title": "Report",
        "line1": "Measured output and breaker status",
        "line2": "Abnormalities and reasons for delay"
      },
      "lowerBridge": {
        "title": "Issue",
        "line1": "Reduction target and steps",
        "line2": "Deadline and reporting requirement"
      },
      "rightZoneTitle": "Field side",
      "rightSteps": [
        {
          "title": "Repeat it back",
          "detail": "Read the target and steps back word for word and raise any conflict before touching anything"
        },
        {
          "title": "Work the sheet",
          "detail": "One reads, one repeats, each step is ticked, and the ramp rate is respected"
        },
        {
          "title": "Report the measurement",
          "detail": "Give actual output, elapsed time and equipment condition, with exceptions reported separately"
        }
      ]
    },
    "matrix": {
      "title": "One system diagram, two incompatible signatures",
      "summary": "Seven dimensions: who issues the order, what the record must hold, what gets delivered, what breaks the day, where people cut corners, what the credential gate is, and what transfers.",
      "roleAColumn": "Power distributor or dispatcher",
      "roleBColumn": "Power plant operator",
      "expandButtonLabel": "Show 2 more: What the credential gate is, What carries to another role",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "order",
          "dimension": "Who issues this order",
          "roleA": "Sets target, sequence and deadline inside the control area; curtailing customers follows an approved sequence rather than an ad hoc choice.",
          "roleB": "Executes unit adjustments and switching on instruction; may refuse and explain when equipment cannot comply, but cannot rewrite the target.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "What the record must hold",
          "roleA": "Order number, issue and read-back times, execution reports, curtailment scope and restoration time.",
          "roleB": "Switching sheet number, the reading and repeating of each step, execution times, measured parameters, exception notes.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Shape of the completed work",
          "roleA": "A reconstructable chain of orders: who directed what, at what time, on which basis.",
          "roleB": "A traceable execution record: who did each step, and what the equipment state was at that moment.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Where the pressure comes from",
          "roleA": "Long screen watches with seconds to decide when something moves; nights and holidays on rotation.",
          "roleB": "Rounds and monitoring by shift, with start-ups and trips demanding physical and mental effort at once.",
          "defaultVisible": true
        },
        {
          "id": "overreach",
          "dimension": "Where the line usually breaks",
          "roleA": "Telling the field to take a little off and writing the order afterwards, leaving no basis to reconstruct.",
          "roleB": "Skipping the read-back or the witness to save time, then being unable to show who did what.",
          "defaultVisible": true
        },
        {
          "id": "credential",
          "dimension": "What the credential gate is",
          "roleA": "Internal desk training plus supervised shifts; reliability roles add a NERC system operator certification.",
          "roleB": "Site qualification and examination; nuclear units require a federal reactor operator license tied to that unit.",
          "defaultVisible": false
        },
        {
          "id": "transfer",
          "dimension": "What carries to another role",
          "roleA": "System-level judgment, cross-utility coordination, deciding under incomplete information.",
          "roleB": "Equipment diagnosis, early detection of drift, disciplined execution of a written procedure.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The 120 MW entry exceeds the review ceiling",
      "summary": "The mock record lists a 130 MW rating, a recorded value of 120 MW and a review ceiling of 85 percent of rating. A proposal lists changes of 8 MW and 2 MW. The file has no approval or completion receipt.",
      "triggerLabel": "The proposal exists. The approvals and receipt are missing: ",
      "triggerBody": "Both figures have the same file reference. A note says the duty supervisor reviews the second proposal under an existing customer agreement. The approval and result fields are blank.",
      "triggerCaveat": "Read the numbers as entries in a simulated file. The arithmetic can show what the proposal adds up to on paper. It cannot establish a change to the state of any equipment.",
      "rows": [
        {
          "stage": "Check the review gap",
          "roleLabel": "Control room dispatcher",
          "tone": "roleA",
          "verifiedFacts": "The ceiling is 85 percent of 130 MW, or 110.5 MW. The file entry is 120 MW, 9.5 MW above that figure.",
          "openGaps": "The file has no signed approval or verifiable result.",
          "actionAndApproval": "List the source and reported time of each entry. Show which difference you can calculate from the records."
        },
        {
          "stage": "Check the proposal and sign-off",
          "roleLabel": "Control room dispatcher",
          "tone": "roleA",
          "verifiedFacts": "The proposals total 10 MW on paper against a gap of 9.5 MW. The existing agreement names the duty supervisor for the second review.",
          "openGaps": "The separate approval entries are missing.",
          "actionAndApproval": "Record each proposal and mark its approval as pending. Send the list to the mock file reviewer."
        },
        {
          "stage": "Check the receipt",
          "roleLabel": "Plant shift operator",
          "tone": "roleB",
          "verifiedFacts": "The plant portion of the file has no results receipt.",
          "openGaps": "Its record identifier, time and owner are missing.",
          "actionAndApproval": "Retain the current file version and list the missing entries in the handoff."
        }
      ],
      "recoveryAcceptanceTitle": "When the document review can close",
      "recoveryAcceptanceCriteria": "Match the proposal, approval and results by file reference and version. Keep missing items open. The assigned file reviewer closes the document check.",
      "defenseLayerNote": "Each number can be traced to an entry. A separate approval and completion receipt let the reviewer see which of the proposed items remains unverified."
    },
    "payAndCerts": {
      "title": "Pay: two medians, one occupation shrinking and one growing slightly",
      "summary": "Federal data separate these occupations, so the numbers can be read side by side. The more consequential difference is direction: dispatcher employment is projected to grow slightly while plant operator employment is projected to fall.",
      "salaryHeading": "What the two distributions say beyond the median",
      "salaryBody": "May 2025 OEWS estimates put power distributors and dispatchers at a median annual wage of $106,730, with the 10th percentile at $72,440 and the 90th at $154,270. Projected change is +1.2% for 2025–2035, with about 700 openings a year including replacement. Power plant operators show a median of $102,040, a 10th percentile of $61,790 and a 90th of $131,940, with projected change of −5.1% and about 2,300 openings a year.\n\nThe medians are $4,690 apart, which is small relative to the spread inside each occupation. The dispatcher P90 is $154,270; the plant operator P90 is $131,940. OEWS does not report how seniority or plant type contributes to that spread. The separate projections show different employment directions and include replacement openings. The annual 25th and 75th percentiles for Power Distributors and Dispatchers are $90,200 and $130,940, respectively. The annual 25th and 75th percentiles for Power Plant Operators are $79,690 and $119,080, respectively.\n\nFor an offer, set scheduled straight-time pay beside any separately stated shift differential, holiday pay or outage overtime. OEWS excludes shift differentials and overtime premiums. Ask how rotating days, nights and coverage duties affect the hours you will actually work.",
      "certs": [
        {
          "name": "Dispatcher: employer certification plus NERC credential",
          "officialScope": "Most desks require an internal training program and a period of supervised shifts before independent duty; reliability coordinators and balancing authorities typically require a NERC system operator certification.",
          "workplaceBoundary": "Certification travels with the person, but authority does not: a dispatcher qualified on one desk needs new authorization to issue orders on another.",
          "verificationTips": "Ask which certification the desk requires, how long the supervised period lasts, and how requalification is handled."
        },
        {
          "name": "Plant operator: site qualification, federal licence in nuclear",
          "officialScope": "Fossil and hydro plants qualify operators through site-specific training and examination. Nuclear plants require a federal reactor operator licence issued after written and operating tests.",
          "workplaceBoundary": "A licence covers a specific unit and facility. Moving to another plant means requalification, not a transfer of authority.",
          "verificationTips": "Confirm whether the posting is nuclear or conventional, and ask how simulator requalification is scheduled."
        }
      ],
      "interviewChecklistTitle": "Four items to settle before your first shift",
      "interviewChecklistQuestions": [
        {
          "label": "Rotation",
          "question": "What is the shift pattern, how much notice is given, and how is recovery time after nights handled?"
        },
        {
          "label": "Authority",
          "question": "How long is the supervised period, and who signs the authorization to work independently?"
        },
        {
          "label": "Accountability",
          "question": "How are events reviewed, and what happens to an operator who reports an abnormality early?"
        },
        {
          "label": "Progression",
          "question": "What does the path from operator to lead or from dispatcher to senior desk require?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the judgment you want to build, the roster you can absorb",
      "summary": "Keep skill and condition separate. A desk role means hours of screen attention and night shifts; a field role means noise, heat and start-up intensity. Neither is a personality test.",
      "skillsHeading": "Judgment worth building",
      "skillsOptions": [
        {
          "id": "margin",
          "track": "roleA",
          "label": "Turning margin into one number",
          "summary": "Computing the gap from rating, limit and current value instead of estimating it.",
          "interviewQuestions": [
            "How are line limits set and updated on the desk?"
          ]
        },
        {
          "id": "orders",
          "track": "roleA",
          "label": "Issuing an order someone can repeat",
          "summary": "Naming the object, target and deadline in one sentence and requiring a read-back.",
          "interviewQuestions": [
            "Are orders written on paper or in a system, and how is the read-back captured?"
          ]
        },
        {
          "id": "sheets",
          "track": "roleB",
          "label": "Executing a switching sheet step by step",
          "summary": "One reads, one repeats, every step carries a time, and nobody works from memory.",
          "interviewQuestions": [
            "How are the operator and the witness assigned for a switching order?"
          ]
        },
        {
          "id": "abnormal",
          "track": "roleB",
          "label": "Catching an abnormality early",
          "summary": "Reading vibration, temperature and sound before a trip makes the decision for you.",
          "interviewQuestions": [
            "Where are the abnormal-condition criteria written, and who can order a shutdown?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work under",
      "conditionsOptions": [
        {
          "id": "rotation",
          "track": "roleA",
          "label": "Rotating shifts and long screen hours",
          "summary": "Nights, holidays and stretches of sustained attention with little movement.",
          "interviewQuestions": [
            "How long is one rotation cycle, and how is the night differential calculated?"
          ]
        },
        {
          "id": "consequence",
          "track": "roleA",
          "label": "Decisions that reach many customers",
          "summary": "Accepting that one call can affect a whole feeder, and that it will be reviewed afterwards.",
          "interviewQuestions": [
            "Who runs the post-event review, and how is individual performance assessed?"
          ]
        },
        {
          "id": "environment",
          "track": "roleB",
          "label": "Noise, heat and protective equipment",
          "summary": "Plant floors in summer, hearing protection and a fixed walking route every shift.",
          "interviewQuestions": [
            "How long is the inspection route, and what heat precautions apply in summer?"
          ]
        },
        {
          "id": "outage",
          "track": "roleB",
          "label": "Outage and start-up intensity",
          "summary": "Long days during overhauls and commissioning, with little schedule control.",
          "interviewQuestions": [
            "How many major outages per year, and how are crews rostered during them?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take one overload or unit abnormality: who saw it first, who ordered, who executed, and where is it recorded?"
      ],
      "crossTrackNote": "The columns can be mixed. Use a real order sheet, switching sheet and shift roster to test whether the role fits your interest in equipment and your tolerance for the roster.",
      "offlinePrintHint": "Print it, mark both columns, and sketch your current weekly rhythm in the margin so you can compare it with the rotation on offer."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper exercise: review a proposal or its results receipt",
      "summary": "Choose one track and use the mock record below to write a five-minute handoff.",
      "publicLinksHeading": "Public material to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 51-8012.00 task record",
          "href": "https://www.onetonline.org/link/details/51-8012.00"
        },
        {
          "label": "O*NET 51-8013.00 task record",
          "href": "https://www.onetonline.org/link/details/51-8013.00"
        },
        {
          "label": "BLS OEWS tables index",
          "href": "https://www.bls.gov/oes/tables.htm"
        }
      ],
      "factSummaryHeading": "Exercise material (paper settings): ",
      "taskA": {
        "title": "Desk track: proposal and approval check",
        "instruction": "Compute the review ceiling and gap. Reconcile the proposed total and identify missing approval and evidence."
      },
      "taskB": {
        "title": "Plant track: check the results receipt",
        "instruction": "Independently calculate the ceiling and gap, then draft the receipt check and what you can confirm."
      },
      "rubricTitle": "Self-check: four figures and two sheets that line up",
      "rubricHeading": "Check the selected track",
      "rubricPassRule": "Check the two shared criteria and the one for your track.",
      "rubricItems": [
        "Both | Calculate the ceiling and gap from the stated rating and entry.",
        "Both | Distinguish a proposal from a completed or verified record.",
        "Dispatch records | Check the 10 MW sum, duty supervisor and customer agreement.",
        "Plant records | Check ID, timestamp, responsible owner and evidence of completion."
      ],
      "sampleAnswerALabel": "Desk track sample: ",
      "sampleAnswerA": "The ceiling is 130 × 85% = 110.5 MW. The gap is 120 − 110.5 = 9.5 MW. The two proposals add to 10 MW, or 0.5 above the gap on paper. Evidence is missing for the supervisor’s approval under the customer agreement and for completion. Keep the file pending and ask for the dated decision attached to the same record ID.",
      "sampleAnswerBLabel": "Field track sample: ",
      "sampleAnswerB": "The ceiling is 110.5 MW. The 120 MW entry is 9.5 MW above it. Confirm the arithmetic only. Check IDs, timestamps and responsible owners on the plan and the results separately. I can record that the proposal was received, but it lacks a completion entry of its own, so the observed outcome remains pending.",
      "factSummary": "Mock document audit only. The sheet records a 130 MW rating, a 120 MW entry and a review ceiling of 85% of rating. Two proposed changes list 8 MW and 2 MW. The smaller one is subject to the duty supervisor’s approval under the existing customer agreement. No approval or completion record is attached.\n\nFor document review, both the plan and results need a record ID, time and responsible owner. Keep observed paperwork separate from proposed totals. Do not issue instructions or infer the state of any equipment. You can use a calculator."
    },
    "tools": {
      "title": "First work out which side of the order you stand on",
      "summary": "Ordering and executing are separate authorities. Pick the entry that matches what you are missing now.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Dispatch versus operations mapper",
          "description": "Place authority, records and rhythm side by side and mark the handoff.",
          "purposeHint": "Both postings say rotating shift operations, and neither shows who issues orders.",
          "ctaLabel": "Map both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Shift and authorization checklist",
          "description": "Write the roster, the authorization document and the requalification cycle into questions.",
          "purposeHint": "You are interviewing for an operations role and do not know how long supervision lasts.",
          "ctaLabel": "Open the checklist",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Six-type interest inventory",
          "description": "See whether you prefer judging a system or executing on equipment.",
          "purposeHint": "You would try either side and want evidence about which activities hold your attention.",
          "ctaLabel": "Take the inventory",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Shift-work tolerance profile",
          "description": "Assess how you handle nights, sustained attention and safety accountability.",
          "purposeHint": "You want into the industry but are unsure about years of rotating shifts.",
          "ctaLabel": "See your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single-role profiles",
      "profileLinks": [
        {
          "label": "Power distributors and dispatchers",
          "href": "/en/career/jobs/power-distributors-and-dispatchers"
        },
        {
          "label": "Power plant operators",
          "href": "/en/career/jobs/power-plant-operators"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-acts",
        "question": "Does the dispatcher operate the equipment during an overload?",
        "answer": "In this paper case, the dispatch desk approves the order and the plant desk provides its own equipment record and acknowledgment. A dispatcher’s assigned control duties can include switching in other settings. For an actual job, ask which equipment and records fall under the desk’s written authority. Compare the acknowledgment with the plant record before drawing a conclusion."
      },
      {
        "id": "choose",
        "question": "How do I choose between dispatch and plant operations?",
        "answer": "Choose the object of attention. A desk role means watching a system, computing margin and deciding within seconds, with consequences spread across many customers. A field role means reading one machine, working from a sheet and catching vibration or temperature drift early. The interest code is the same, so decide on authority and daily rhythm."
      },
      {
        "id": "entry",
        "question": "What credentials are actually required?",
        "answer": "Dispatchers usually come from operations or protection roles and complete an internal training program before independent duty; reliability coordinators typically need a NERC system operator certification. Plant operators qualify through site training and examination, and nuclear units require a federal reactor operator licence. Authority is tied to a specific desk or unit."
      },
      {
        "id": "outlook",
        "question": "Why does the outlook differ so much between the two?",
        "answer": "Projected change is +1.2% for dispatchers and −5.1% for plant operators over 2025–2035. The operator population is larger and contracting, so most of its 2,300 annual openings come from replacement. The dispatcher population is small at roughly 8,500, so a small absolute change moves the percentage."
      },
      {
        "id": "ai",
        "question": "What can automation and AI take over here?",
        "answer": "Monitoring and proposals: load forecasting, limit alerts, generating a candidate switching sequence, logging operating data automatically. What stays with people is issuing the order, curtailing customers and deciding whether equipment may keep running. A proposed sequence still needs a human to check it against live conditions before it becomes an order."
      },
      {
        "id": "switch",
        "question": "What does it take to move from a plant into dispatch?",
        "answer": "A system view: currents, reserves and tie constraints instead of one unit's behaviour, plus the discipline of issuing orders to peers. What transfers is equipment judgment and early abnormality detection. The reverse move requires relearning field work and passing the site qualification again."
      },
      {
        "id": "pay-offer",
        "question": "How should I compare dispatch and plant operations offers?",
        "answer": "Compare terms for the same region and grade. Start with the guaranteed rate and paid hours, then list shift premiums, dispatch or plant callout terms, training pay and travel separately. Check whether a dispatch grade credits independent schedule and incident review and whether a plant grade credits sign-off within training and employer authorization. A role centered on copying logs without feedback or a route into supervised responsibility can provide little evidence for advancement. Annualize guaranteed compensation from the written roster, model only documented premiums and deduct recurring costs before comparing."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Occupational task references",
        "links": [
          {
            "label": "O*NET OnLine | 51-8012.00",
            "href": "https://www.onetonline.org/link/details/51-8012.00",
            "note": "Tasks and work context for power distributors and dispatchers."
          },
          {
            "label": "O*NET OnLine | 51-8013.00",
            "href": "https://www.onetonline.org/link/details/51-8013.00",
            "note": "Task record for power plant operators."
          },
          {
            "label": "O*NET interest type file",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the RIASEC codes; both occupations are RC."
          }
        ]
      },
      {
        "id": "wages",
        "title": "Wage and projection data",
        "links": [
          {
            "label": "BLS OEWS tables index",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates with deciles by occupation."
          },
          {
            "label": "BLS employment projections tables",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 projections with employment change and annual openings."
          },
          {
            "label": "O*NET table: Power Distributors and Dispatchers (51-8012.00)",
            "href": "https://www.onetonline.org/link/localwages/51-8012.00",
            "note": "United States annual wage row for Power Distributors and Dispatchers, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Power Plant Operators (51-8013.00)",
            "href": "https://www.onetonline.org/link/localwages/51-8013.00",
            "note": "United States annual wage row for Power Plant Operators, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      }
    ]
  },
  {
    "pairId": "power-distributors-and-dispatchers-vs-power-plant-operators",
    "locale": "zh-TW",
    "title": "電力排程人員 vs 發電廠運轉人員：線路過載時，指令從誰口中出、由誰的手執行",
    "shortTitle": "電力排程 vs 發電廠運轉",
    "description": "比較值班調度與廠站人員各自負責的紀錄、核准和回報。用模擬資料算審查差額，區分紙上提案、核准及結果回條。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "在本頁的紙面案例中，調度席負責確認指令與核可，廠站席負責核對設備紀錄和回報結果。實際職務範圍要看授權。台電嘉義區營業處公開職掌就把配電調度與轄內開關遙控都列在配電調度一側。核對本次事件時，分開看指令確認、廠站狀態和回報時點。",
      "roleA": {
        "badgeTitle": "電力排程人員",
        "riasecLabel": "何倫 前三維 RCE · 檔案碼 RC",
        "aliases": "職缺常寫「調度員」「值班調度員」「配電調度員」「監控值班人員」。中央調度、區域調度與配電調度，管轄範圍與指令權限完全不同。",
        "keywords": "負載平衡、指令單、複誦、限電序位"
      },
      "roleB": {
        "badgeTitle": "發電廠運轉人員",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "常見「集控運轉值班員」「機組運轉員」「鍋爐汽機運轉」。核能機組的運轉人員另須取得專門執照，與火力、水力不是同一套資格。",
        "keywords": "機組啟停、參數監視、操作單、異常回報"
      },
      "interviewBoundaryTitle": "上值班前問清三件事：誰能改目標值、誰簽操作單、異常先報誰",
      "interviewBoundaryQuestions": [
        "調度下達的目標值，現場能不能自行調整？調整後要在多久內回報？",
        "操作單由誰簽發、誰監護、誰執行？兩人到場是硬性要求嗎？",
        "設備出現異常但還沒跳脫時，先報調度還是先處理？依哪一份規程？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RC 與 RC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一條過載線路，從監看、複誦到實測值",
      "summary": "把一次降載拆成兩條線：調度端算出目標與步驟，廠站端執行並回報。兩條線在「實際負載是否回到限值內」這個節點合流。",
      "ariaLabel": "線路過載時調度指令與廠站操作的分工與交接",
      "leftZoneTitle": "調度這一側",
      "leftSteps": [
        {
          "title": "判斷餘裕",
          "detail": "看目前負載、額定容量、聯絡線支援與備轉容量，算出要降多少"
        },
        {
          "title": "編指令單",
          "detail": "寫目標值、分幾步、每步誰執行、多久內完成"
        },
        {
          "title": "複誦與追蹤",
          "detail": "要求受令方複誦，記下下令與執行時間，直到實測值回到限值內"
        }
      ],
      "centerZoneTitle": "同一張指令單與同一份操作單",
      "upperBridge": {
        "title": "回報",
        "line1": "實際出力與開關位置",
        "line2": "異常與未完成原因"
      },
      "lowerBridge": {
        "title": "下令",
        "line1": "降載目標與步驟",
        "line2": "完成時限與回報要求"
      },
      "rightZoneTitle": "廠站這一側",
      "rightSteps": [
        {
          "title": "接令複誦",
          "detail": "逐字複誦目標值與步驟，有疑問當場提出，不複誦不執行"
        },
        {
          "title": "依單操作",
          "detail": "監護人唱票、操作人複誦、逐項打勾，依速率限制分段調整"
        },
        {
          "title": "回報實測",
          "detail": "報實際出力、調整用時與設備狀態，異常另外回報"
        }
      ]
    },
    "matrix": {
      "title": "同一張電網圖上，兩種完全不同的責任",
      "summary": "依權限、紀錄、交付物、節奏、越界點、入行查核與可帶走的能力七項對照，前五項預設展開。",
      "roleAColumn": "電力排程人員",
      "roleBColumn": "發電廠運轉人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "誰下這一道令",
          "roleA": "在調度管轄範圍內決定目標值、順序與時限；涉及限制用戶用電時，須依核定的限電序位執行。",
          "roleB": "依調度指令執行機組調整與開關操作；不得自行改變目標值，設備不允許時可拒絕並說明原因。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "指令單編號、下令與複誦時間、執行回報、限電範圍與復電時間。",
          "roleB": "操作單編號、唱票與複誦、逐項執行時間、實測參數與異常紀錄。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一條能回溯的指令鏈：誰在幾點下了什麼令、依據是什麼。",
          "roleB": "一份可追溯的操作紀錄：每一步誰做的、設備當時是什麼狀態。",
          "defaultVisible": true
        },
        {
          "id": "pace",
          "dimension": "節奏與壓力來源",
          "roleA": "長時間盯螢幕，異常時幾秒內要判斷；夜班與假日依班表輪值。",
          "roleB": "依班別巡視與監看，啟停與事故處理時體力與注意力同時吃緊。",
          "defaultVisible": true
        },
        {
          "id": "overreach",
          "dimension": "最常越界的一步",
          "roleA": "口頭要現場「先降一點」，事後才補單，導致無人能還原指令依據。",
          "roleB": "為趕時間跳過複誦或監護，單人操作，出問題時說不清是誰的責任。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "多由運轉或保護電驛職務轉任，須經調度業務訓練與考核後才能獨立值班。",
          "roleB": "多由電機相關科系或技職體系起步，經跟班見習與職務考核；核能機組另須專門執照。",
          "defaultVisible": false
        },
        {
          "id": "transfer",
          "dimension": "能帶走的能力",
          "roleA": "系統層判斷、跨單位協調、在資訊不全時依規程決策。",
          "roleB": "設備狀態判斷、異常早期辨識、標準化操作的執行力。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "紀錄是 120 兆瓦，高於審查線",
      "summary": "模擬審查單寫額定 130 兆瓦、紀錄 120 兆瓦，審查線為額定的 85%。另有兩項提案，分別為 8 兆瓦與 2 兆瓦。附件沒有核准及完成回條。",
      "triggerLabel": "檔案有提案，尚未有核准與回條：",
      "triggerBody": "兩項提案記同一案號。第二項備註由值班主管按既有客戶契約審查。核准與結果欄未填，題目要求核對欄位。",
      "triggerCaveat": "所有容量與數字均為核對紙本的設定。表內算術只能用來比較紀錄，不代表設備狀態變化。",
      "rows": [
        {
          "stage": "核對審查差額",
          "roleLabel": "值班調度員",
          "tone": "roleA",
          "verifiedFacts": "額定 130 兆瓦的 85% 為 110.5 兆瓦。紀錄 120 兆瓦，高於審查線 9.5 兆瓦。",
          "openGaps": "沒有核准附件或可查的結果紀錄。",
          "actionAndApproval": "把各數值的來源與時間登在審查單，寫明差額只對應這次紀錄。"
        },
        {
          "stage": "核對提案與權責",
          "roleLabel": "值班調度員",
          "tone": "roleA",
          "verifiedFacts": "提案帳面合計 10 兆瓦，涵蓋 9.5 兆瓦的差額。既有契約下第二項由值班主管審查。",
          "openGaps": "兩項的簽核都還沒附，不能視為已核准。",
          "actionAndApproval": "分項登記提案及待補的核准資料，交本題指定審查人。"
        },
        {
          "stage": "核對結果回條",
          "roleLabel": "廠站值班員",
          "tone": "roleB",
          "verifiedFacts": "廠站結果欄尚未附回條。",
          "openGaps": "缺少本案的結果紀錄、記錄時間及簽發人。",
          "actionAndApproval": "保留原版本及時間資訊，將缺件分項列在交班單。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼時候可以完成紙本審查",
      "recoveryAcceptanceCriteria": "比對同案號及版本的提案、核准及結果。仍缺的資料保持待補，由題設審查人確認本次文件審查是否完成。",
      "defenseLayerNote": "數字各有可回查來源。將核准與完成回條分開，題設審查人就看得出哪些提案還無法結案。"
    },
    "payAndCerts": {
      "title": "薪資：這兩個職稱在公開調查裡沒有單列數值",
      "summary": "勞動部職類別薪資調查以職類與行業為單位，電力排程與發電廠運轉沒有獨立職稱的月薪。本頁不拿職類平均去推估，改為說明實際待遇由哪些項目構成。",
      "salaryHeading": "為什麼這一頁沒有月薪數字",
      "salaryBody": "勞動部職類別薪資調查表 3 為工業及服務業全體，表 6 為電力及燃氣供應業，兩表均按全時受僱員工的職類分列。表 6 的電力供應業有「技藝、機械設備操作及組裝人員」等合併列，未分開刊載電力排程與發電廠運轉兩個職稱，不能用合併值推算個別職缺。\n\n實際待遇主要由四塊組成：本薪與職等、班別津貼（夜班、假日、輪班）、危險或現場津貼，以及加班與搶修費。台電等事業、民營電廠與自備電廠的聘用條件應看各自簡章。此處無法估計雇主與年資各自造成的待遇差距。要以公開招募簡章的待遇項目為準，並問清輪班加給怎麼算。\n\n美國資料分開讀：電力調度員年薪中位數 106,730 美元（第 10 分位 72,440、第 90 分位 154,270），2025–2035 年預估成長 1.2%；發電廠運轉人員中位數 102,040 美元（61,790 與 131,940），預估減少 5.1%。市場與制度都不同，只能各自參考。 要判斷這份工作划不划得來，先算三件事：一個月幾個夜班、夜班後休息多久、搶修與大修的加班頻率。這三項比任何平均值都更決定你的實際時薪。",
      "certs": [
        {
          "name": "電力排程人員：訓練考核後獨立值班",
          "officialScope": "調度職務須經調度業務訓練與考核，取得獨立值班資格；條件與考核內容依各調度中心規程。",
          "workplaceBoundary": "值班資格與管轄範圍綁定，調往其他調度中心須重新考核；資格不構成對設備的操作權。",
          "verificationTips": "問清訓練時長、考核方式與獨立值班的授權文件，以及見習期間是否有監護。"
        },
        {
          "name": "發電廠運轉人員：職務資格與設備操作及職安訓練",
          "officialScope": "運轉職務多以事業內部資格認證與見習考核為主；涉及電氣作業時，依雇主規定須具備相應技術士資格或完成內部認證與監護訓練。",
          "workplaceBoundary": "火力、水力與核能的運轉資格不通用；核能機組運轉人員另須取得專門執照方可操作反應爐。",
          "verificationTips": "問清職務資格的有效期與複訓週期，以及跨機組、跨廠是否重新認定。"
        }
      ],
      "interviewChecklistTitle": "報到前問清四行字",
      "interviewChecklistQuestions": [
        {
          "label": "班別與休息",
          "question": "幾班幾輪？夜班後休息多久？國定假日怎麼排？"
        },
        {
          "label": "授權範圍",
          "question": "獨立值班前要跟班多久？授權文件由誰簽發？"
        },
        {
          "label": "考核與安全",
          "question": "安全考核怎麼計分？異常未回報如何處理？"
        },
        {
          "label": "陞遷路徑",
          "question": "從值班員到值班長通常要幾年？需要哪些資格？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄各勾：願意練的判斷力，和撐得住的班",
      "summary": "能力與條件分開勾。想做調度的人，要接受長時間盯螢幕與夜班；想做運轉的人，要接受現場噪音與啟停強度。",
      "skillsHeading": "我想練的能力",
      "skillsOptions": [
        {
          "id": "margin",
          "track": "roleA",
          "label": "把餘裕算成一個數",
          "summary": "願意用額定值、限值與目前值算出缺口，而不是憑經驗說「差不多」。",
          "interviewQuestions": [
            "調度台的限值怎麼設定與更新？"
          ]
        },
        {
          "id": "order",
          "track": "roleA",
          "label": "把指令下成可複誦的句子",
          "summary": "願意一句話講清對象、目標、時限，並要求對方複誦。",
          "interviewQuestions": [
            "指令單是紙本還是系統內？複誦怎麼記錄？"
          ]
        },
        {
          "id": "ticket",
          "track": "roleB",
          "label": "把操作單執行到每一項都有時間",
          "summary": "願意逐項唱票、複誦、打勾，不憑記憶跳步。",
          "interviewQuestions": [
            "監護人與操作人怎麼指定？"
          ]
        },
        {
          "id": "abnormal",
          "track": "roleB",
          "label": "在異常早期就看出來",
          "summary": "願意從振動、溫度、聲音的細微變化提前判斷，而不是等跳脫。",
          "interviewQuestions": [
            "異常判據寫在哪份規程？誰有權決定停機？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "shift",
          "track": "roleA",
          "label": "輪班與長時間盯螢幕",
          "summary": "能接受夜班、假日值班，以及連續數小時高度集中。",
          "interviewQuestions": [
            "一個輪班週期幾天？夜班津貼怎麼算？"
          ]
        },
        {
          "id": "responsibility",
          "track": "roleA",
          "label": "一次判斷影響很大範圍",
          "summary": "能接受自己的決定會影響一片用戶，也能承受事後檢討。",
          "interviewQuestions": [
            "事故檢討由誰主持？個人如何被評價？"
          ]
        },
        {
          "id": "noise",
          "track": "roleB",
          "label": "現場噪音與高溫",
          "summary": "能接受廠房環境、防護裝備與夏季高溫。",
          "interviewQuestions": [
            "巡檢路線多長？夏季有哪些防暑安排？"
          ]
        },
        {
          "id": "startup",
          "track": "roleB",
          "label": "啟停與檢修期的強度",
          "summary": "能接受機組啟停、檢修後試運期間連續加班。",
          "interviewQuestions": [
            "一年大概幾次大修？檢修期怎麼排班？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次過載或機組異常的例子問：誰先發現、誰下令、誰執行、紀錄在哪？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用真實的指令單、操作單與班表，判斷這份工作是只符合你對設備的興趣，還是連輪班節奏也能接受。",
      "offlinePrintHint": "列印後兩欄用不同符號標記，並在空白處畫出你熟悉的一次輪班週期，面談時對照對方的班別。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上練習：核提案或結果回條",
      "summary": "任選一軌，用下方模擬資料做五分鐘紙上交接。",
      "publicLinksHeading": "可以對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 51-8012.00 任務條目",
          "href": "https://www.onetonline.org/link/details/51-8012.00"
        },
        {
          "label": "O*NET 51-8013.00 任務條目",
          "href": "https://www.onetonline.org/link/details/51-8013.00"
        },
        {
          "label": "主計總處｜職業標準分類",
          "href": "https://ws.dgbas.gov.tw/001/Upload/463/attachment/11196/90027/141413555071.pdf"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "調度軌 · 提案與核准核對",
        "instruction": "算審查線及缺口，核對紙上提案加總、核准及完成證據。"
      },
      "taskB": {
        "title": "廠站軌 · 結果回條核對",
        "instruction": "獨立複算審查線及缺口，寫回條要件及目前能確認的事項。"
      },
      "rubricTitle": "自查：四個數字與兩單銜接",
      "rubricHeading": "按所選軌核對",
      "rubricPassRule": "核對兩條共用項及所選軌的那一條。",
      "rubricItems": [
        "共用｜審查線及缺口由額定與記錄值複算。",
        "共用｜提案不是完成紀錄，維持待核。",
        "調度軌｜合計 10 MW，寫出值班主管及契約條件。",
        "運轉紀錄軌｜核案號、時間、權責人及結果證據。"
      ],
      "sampleAnswerALabel": "調度軌樣答：",
      "sampleAnswerA": "審查線 130×85%=110.5 MW，缺口 120−110.5=9.5 MW。提案合計 10 MW，紙上多出 0.5 MW。2 MW 項缺值班主管核准及既有契約依據，也沒有完成紀錄。依案號補上時間及權責人，審查保留待核。",
      "sampleAnswerBLabel": "廠站軌樣答：",
      "sampleAnswerB": "複算審查線為 110.5 MW，與紀錄值相差 9.5 MW。核准及結果都未附，不能確認變動。回條分開對案號、時間及權責人，另索結果憑證。可寫已收到提案，實際結果仍待核。",
      "factSummary": "模擬審查單只用來核紙上數字。資料寫額定 130 MW、紀錄 120 MW、審查線為額定的 85%。紙上提案列 8 MW 及 2 MW 兩項，後者須由值班主管依既有客戶契約核准。未附核准或完成紀錄。\n\n校對卡：計畫欄及結果欄都須有案號、時間與權責人。報告只列所見與待補件，不能根據提案數字確認運作狀態，也不發出操作指示。可用計算機。\n\n核對同一案號的計畫版次及結果附件。若有兩個數字來源卻只見一份核准紀錄，應逐項寫明缺少哪一份，而非把兩項合併勾成完成。可在回條另列接收日期與用途。回覆對象是檔案審查人，無須自行安排任何作業，也不用補寫未記載的執行時段。"
    },
    "tools": {
      "title": "先看你在這一體系裡站的是哪一側",
      "summary": "下令與執行是兩套權限。四個入口依你現在缺的那一塊來挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "兩職對照",
          "tone": "neutral",
          "title": "調度與運轉對照",
          "description": "把兩個職務的權限、紀錄與節奏並排看，找出交接點。",
          "purposeHint": "兩份職缺說明都寫輪班運轉，看不出哪一份要下令時使用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "班別與授權核對頁",
          "description": "把班別、授權文件、複訓週期寫成面談時能逐條確認的一頁。",
          "purposeHint": "準備面談運轉職，但還沒弄清獨立值班要跟班多久時使用。",
          "ctaLabel": "打開核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫職業興趣量表",
          "description": "看你更願意面對系統做判斷，還是面對設備做執行。",
          "purposeHint": "兩類工作都想試，想先確認活動偏好時做這項。",
          "ctaLabel": "測興趣代碼",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "輪班適應度測試",
          "description": "整理你對夜班、連續集中與安全責任的承受度。",
          "purposeHint": "想進電力產業，但不確定自己能不能長期輪班時使用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職個別檔案",
      "profileLinks": [
        {
          "label": "電力排程人員",
          "href": "/zh-TW/career/jobs/power-distributors-and-dispatchers"
        },
        {
          "label": "發電廠運轉人員",
          "href": "/zh-TW/career/jobs/power-plant-operators"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-acts",
        "question": "線路過載時，是調度員操作設備嗎？",
        "answer": "本例由調度席確認調度決定與核可，廠站席提交設備紀錄與回報。實際工作要分清配電與發電廠範圍，部分配電調度職掌包含轄內遙控。面談時核對權責與應留存的紀錄，再判斷這份職缺負責哪一段。"
      },
      {
        "id": "choose",
        "question": "這兩個職務怎麼選？",
        "answer": "看你想面對什麼。願意盯系統、算餘裕、在幾秒內做判斷，並能承受決定影響一片用戶，選調度；願意與設備打交道、依單執行、從振動與溫度提前看出異常，選運轉。原職業資料的興趣簡碼同為 RC。本站展示的前三項分別為 RCE 與 RCI，兩職權責仍依實際職缺。"
      },
      {
        "id": "tw-pay",
        "question": "為什麼這一頁沒有月薪數字？",
        "answer": "勞動部職類別薪資調查以職類與行業為單位，沒有單列「電力排程人員」與「發電廠運轉人員」。為避免拿職類平均冒充職務薪資，本頁不引用未核對的數字，改為說明待遇由本薪、班別津貼、現場津貼與加班搶修費四塊組成，實際以招募簡章為準。\n\n同地同職等先用保證工時乘基本時薪，輪值、臨時出勤及訓練另列。調度看獲授權的調度核對，廠端看值班交接與異常紀錄。若工作只是抄表、未參與複核，不能當成可獨立值班的經歷。"
      },
      {
        "id": "entry",
        "question": "入行需要什麼資格？",
        "answer": "調度職多由運轉或保護電驛職務轉任，須經調度業務訓練與考核後才能獨立值班；運轉職多由電機相關科系或技職體系起步，經跟班見習與職務考核，涉及電氣作業者依雇主規定須具備相應技術士資格或完成內部認證。核能機組運轉人員另須取得專門執照。"
      },
      {
        "id": "ai",
        "question": "AI 與自動化能替這兩職做哪些事？",
        "answer": "能接手的是監視與建議：負載預測、越限警示、依規則產生調整方案、自動記錄運轉資料。不能接手的是下令與擔責：改變目標值、限制用戶用電、判斷設備能否繼續運轉，都必須由有權限的人在規程內決定並留名。工具產生的方案要有人對照即時資料核過。"
      },
      {
        "id": "switch",
        "question": "從運轉轉調度，需要補什麼？",
        "answer": "要補系統視角：從看一台機組變成看一張電網，理解潮流、備轉與聯絡線限制；還要補跨單位協調與指令表達。帶得走的是設備狀態判斷與異常辨識。反向從調度轉運轉，要重新熟悉現場操作與設備手感，並通過職務考核。"
      }
    ],
    "sourceGroups": [
      {
        "id": "dispatch-authority-by-employer",
        "title": "台灣電力公司嘉義區營業處",
        "links": [
          {
            "label": "台灣電力公司嘉義區營業處｜配電調度職掌",
            "href": "https://service.taipower.com.tw/branch/d107/xmdoc/cont?xsmsid=0M242581311491982560",
            "note": "配電調度職掌包括轄區內配電調度與開關遙控，限該營業處職務說明。"
          }
        ]
      },
      {
        "id": "tw-wage",
        "title": "臺灣薪資與職類出處",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查表 3（工業及服務業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "工業及服務業全體，按全時受僱員工職類分列。"
          },
          {
            "label": "勞動部｜職類別薪資調查表 6（電力及燃氣供應業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435006.ods",
            "note": "電力供應業子欄刊載合併職類，無兩職各自的薪資列。"
          },
          {
            "label": "主計總處｜職業標準分類",
            "href": "https://ws.dgbas.gov.tw/001/Upload/463/attachment/11196/90027/141413555071.pdf",
            "note": "職類歸屬與名稱對照用。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜51-8012.00",
            "href": "https://www.onetonline.org/link/details/51-8012.00",
            "note": "美國電力調度與配電人員任務與工作情境，不構成臺灣任用依據。"
          },
          {
            "label": "O*NET OnLine｜51-8013.00",
            "href": "https://www.onetonline.org/link/details/51-8013.00",
            "note": "美國發電廠運轉人員任務條目。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪資資料（不可換算）",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，按職業公布中位數與分位。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "agricultural-inspectors-vs-precision-agriculture-technicians",
    "locale": "zh",
    "title": "农业检查员 vs 精准农业技术员：一批货检出超标，田间传感器却说没问题",
    "shortTitle": "农业检查员 vs 精准农业技术员",
    "description": "同一批货，一边是抽样检验结果，一边是地块传感记录。两个岗位看的都是农业数据，但只有一方能判定与处置。本文比较取样与封存的权限、数据缺测怎么标注、复检门槛怎么算，并给一份含抽样比例与覆盖率的纸面练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "农业检查员按标准取样、送检、判定，并在权限内决定封存、复检或放行；精准农业技术员负责让设备与数据说得清——哪个点缺测、探头什么时候校准过、这段数据能不能用来解释田间情况。技术员的数据可以解释“为什么会这样”，但不能替代法定检验结论，也不能决定这批货能不能走。",
      "roleA": {
        "badgeTitle": "农业检查员",
        "riasecLabel": "霍兰德 前三维 RCI",
        "aliases": "常见“农产品质量安全监管员”“检验员”“执法辅助人员”“产地检疫员”。行政执法与受托检测是两种身份，能做的事不一样。",
        "keywords": "抽样方案、批号追溯、复检判定、封存处置"
      },
      "roleB": {
        "badgeTitle": "精准农业技术员",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "常见“农业物联网技术员”“智慧农业运维”“田间数据采集员”。在农服公司、合作社与农场自建团队里，职责范围差别很大。",
        "keywords": "传感器布点、设备校准、数据完整性、作业建议"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：谁能判、数据归谁、出错怎么追",
      "interviewBoundaryQuestions": [
        "判定与处置的签字权在谁手上？技术岗能不能出具结论性意见？",
        "田间数据归农场、合作社还是服务商？出现争议时谁能调取原始记录？",
        "抽样或设备记录出错，责任怎么划分，有没有复核环节？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RCI 与 RIC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一批货从田间到判定，要过取样与数据两道关",
      "summary": "两条线并行：一条按抽样方案取货送检，一条核对地块数据能不能支撑解释。两条线在“这份结论由谁签”这个节点合流。",
      "ariaLabel": "农产品抽检与田间数据核对的分工与交接",
      "leftZoneTitle": "检查这一侧",
      "leftSteps": [
        {
          "title": "定抽样方案",
          "detail": "按批次、箱数与风险等级定抽样数量，写清抽样位置与方法"
        },
        {
          "title": "封样送检",
          "detail": "现场封样、编号、留影像，确保样品能追回具体批次"
        },
        {
          "title": "判定与处置",
          "detail": "依限量标准判定，决定复检、封存还是放行，并通知相关方"
        }
      ],
      "centerZoneTitle": "同一批号与同一份检测报告",
      "upperBridge": {
        "title": "取样送检",
        "line1": "抽样单与封样编号",
        "line2": "检测项目与限量标准"
      },
      "lowerBridge": {
        "title": "结果落地",
        "line1": "合格或不合格的结论",
        "line2": "封存、复检或放行的处置"
      },
      "rightZoneTitle": "数据这一侧",
      "rightSteps": [
        {
          "title": "核设备状态",
          "detail": "查探头校准时间、漂移情况与供电通信是否正常"
        },
        {
          "title": "标数据缺口",
          "detail": "写明哪些点位缺测、缺了多久，覆盖率是多少"
        },
        {
          "title": "给解释不给结论",
          "detail": "说明数据能支持什么推断，明确不能替代检验判定"
        }
      ]
    },
    "matrix": {
      "title": "都在田里看数据，一个能判、一个只能说清",
      "summary": "按判定权、记录对象、交付物、出错后果、节奏、入行与越界点七项对照。前五项默认展开。",
      "roleAColumn": "农业检查员",
      "roleBColumn": "精准农业技术员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "verdict",
          "dimension": "谁能下这个结论",
          "roleA": "在授权范围内依限量标准判定，决定复检、封存或放行；超出权限须报批。",
          "roleB": "只能说明数据是否可用、指向什么可能原因，不能出具合格与否的结论。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "抽样单、封样编号与影像、检测报告、处置决定与送达记录。",
          "roleB": "布点图、校准与维护日志、缺测清单、数据导出时间与版本。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份能追到批次的判定与处置记录，经得起复核。",
          "roleB": "一份数据可用性说明，让人知道这段数据能推什么、不能推什么。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "判定错误会直接影响货物流通与经营者权益，须有复核与救济渠道。",
          "roleB": "数据错误会误导灌溉、施肥或采收决策，损失体现在产量与成本上。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "按抽检计划跑市场、产地与冷库，旺季连续外出，现场等待时间长。",
          "roleB": "在田间、机房与办公室之间切换，播种与采收期最忙，故障要随叫随到。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "多通过主管部门招录或检测机构聘用，须掌握抽样与判定标准。",
          "roleB": "多要求农业、电气或物联网相关专业背景，以设备与数据实战能力为主。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "样品编号与批次对不上，却先出结论再补记录。",
          "roleB": "用缺测严重的数据下结论，或在口头沟通中把推测说成检验结果。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "抽 3 箱检出 1 箱超标，12 个传感点缺了 2 个",
      "summary": "纸面情境：一批 200 箱的叶菜抽检 3 箱，其中 1 箱检出 0.08 毫克/千克，限量 0.05 毫克/千克。同批地块 12 个传感点有 2 个已缺测三天，最近一次校准在 5 天前。",
      "triggerLabel": "检验结果与田间记录指向不一致：",
      "triggerBody": "检测报告已出，超限量 0.03 毫克/千克。农场主张“系统一直显示正常”。技术员手上的数据：12 个点中 10 个有记录，缺测的 2 个正好在抽检箱对应的地块东侧。复检规则写明：同批加倍抽样 6 箱，仍不合格则整批封存。",
      "triggerCaveat": "箱数、检出值、限量与缺测情况均为纸面设定，只用于练习判定顺序与数据说明，不代表任何真实检测结果或监管处理。",
      "rows": [
        {
          "stage": "先核样品能不能追",
          "roleLabel": "农业检查员",
          "tone": "roleA",
          "verifiedFacts": "抽样 3 箱、封样编号与批号一致；检出 0.08 毫克/千克，限量 0.05；抽样比例 3/200 = 1.5%。",
          "openGaps": "这 3 箱是否覆盖地块东侧，抽样单只写了箱号，没有写方位。",
          "actionAndApproval": "确认样品可追后按规则启动复检：加倍抽样 6 箱，复检期间该批暂不放行。"
        },
        {
          "stage": "说明数据能不能用",
          "roleLabel": "精准农业技术员",
          "tone": "roleB",
          "verifiedFacts": "12 个点中 10 个有记录，覆盖率 10/12 ≈ 83.3%；东侧 2 点缺测三天；校准在 5 天前。",
          "openGaps": "缺测是否由供电或通信故障引起，日志里只有“离线”标记，没有原因。",
          "actionAndApproval": "出具数据可用性说明：东侧三天无数据，不能据此判断该区域用药情况，建议补测。"
        },
        {
          "stage": "把结论与解释分开写",
          "roleLabel": "复核与通知（模拟）",
          "tone": "roleA",
          "verifiedFacts": "复检 6 箱结果已出，仍为 1 箱不合格；技术说明已附卷。",
          "openGaps": "经营者是否申请复检或陈述申辩，尚未发生。",
          "actionAndApproval": "依规则整批封存并送达通知，写明救济渠道；技术说明作为背景材料附卷，不作为判定依据。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这批处置站得住",
      "recoveryAcceptanceCriteria": "样品与批次能一一对应；复检按规则加倍抽样并有报告；数据说明写清缺测范围与覆盖率，且明确不替代检验结论；处置通知有送达记录与救济说明。四件齐了才算完成。",
      "defenseLayerNote": "关键不是谁更懂农业，而是两种证据不能互相顶替：检验报告回答“这批合不合格”，传感数据回答“这块地当时可能发生了什么”。"
    },
    "payAndCerts": {
      "title": "薪酬：只有行业均值，两岗暂无职业级数值",
      "summary": "公开工资统计把农、林、牧、渔业作为一个行业发布。两岗共用行业背景，职业级数据仍未知。",
      "salaryHeading": "为什么不给职业级结论",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，农、林、牧、渔业非私营单位就业人员年平均工资 74,424 元，私营单位 46,552 元，均为税前、含行业全部岗位。这组行业背景没有区分农业检查和精准农业技术岗位，也没有为各类单位单列这两份职业薪资。\n\n境外资料（美国市场，不能换算）：BLS 2025 年 5 月 OEWS 口径下，农业检查员年薪中位数 49,940 美元，第 10 分位 37,020、第 90 分位 79,580，同月 OEWS 就业 14,410 人。十年预测另用 2025 年 17,800 人为基期，至 2035 年预计增长 2.3%，年均空缺约 2,500 个；精准农业技术员没有单列工资；其所属的农业技术员组（19-4012）中位数为 49,630 美元，第 10 和第 90 分位为 35,980 和 76,480 美元。该组预计增长 5.4%，年均空缺约 2,800 个。\n\n比较实际职缺时，先核单位、聘用性质和合同约定。检查岗可问固定工资里是否包含外勤；农服岗可问按月或按项目结算、旺季工时和交通由谁承担。有条件的项目奖、季节奖金和差旅补贴单列，不计入保底。",
      "certs": [
        {
          "name": "农业检查员：执法或检测身份决定权限",
          "officialScope": "承担行政执法的检查岗位须具备相应执法资格与培训记录；受托检测机构的检验人员按检测标准与内部授权开展工作。",
          "workplaceBoundary": "检测人员可以出具检测数据，但是否行政处罚由执法主体决定；两者身份不能混用。",
          "verificationTips": "问清岗位是执法编制、事业编制还是检测机构聘用，签字权限分别到哪一步。"
        },
        {
          "name": "精准农业技术员：以设备与数据能力为主",
          "officialScope": "无统一强制资格；多数以农业、电气、物联网相关专业背景与设备调试经验为筛选条件。",
          "workplaceBoundary": "技术员可以出具数据说明，但不能替代法定检验；涉及农药使用建议时，还须遵守农药管理规定。",
          "verificationTips": "确认设备厂商认证是否被认可、校准记录由谁保存、数据所有权归谁。"
        }
      ],
      "interviewChecklistTitle": "入职前问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "岗位身份",
          "question": "是执法、检测还是技术服务？签字权限到哪一步？"
        },
        {
          "label": "数据归属",
          "question": "田间数据归谁？离职后还能不能带走或使用？"
        },
        {
          "label": "季节节奏",
          "question": "一年中最忙的是哪几个月？淡季做什么？"
        },
        {
          "label": "责任边界",
          "question": "判定或数据出错时，复核由谁做？个人承担什么？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的手上功夫，和能接受的季节",
      "summary": "技能与条件分开勾。愿意做判定的人，要接受被复核与申辩；愿意做数据的人，要接受设备故障随叫随到。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "sampling",
          "track": "roleA",
          "label": "把抽样做成能追的链条",
          "summary": "愿意按方案取样、编号、留影像，让样品能回到具体批次。",
          "interviewQuestions": [
            "抽样单有哪些必填项？影像留存多久？"
          ]
        },
        {
          "id": "judgment",
          "track": "roleA",
          "label": "把标准读成可执行的判定",
          "summary": "愿意逐条对照限量与检验方法，不凭经验放宽或加严。",
          "interviewQuestions": [
            "判定依据的标准版本怎么更新？"
          ]
        },
        {
          "id": "calibration",
          "track": "roleB",
          "label": "把校准与维护做成日志",
          "summary": "愿意记录每次校准、漂移与更换，让数据可被追溯。",
          "interviewQuestions": [
            "校准周期怎么定？漂移多少要重新标定？"
          ]
        },
        {
          "id": "gap",
          "track": "roleB",
          "label": "把缺测说清楚而不是绕过去",
          "summary": "愿意在报告首页写明缺测点位与覆盖率，而不是只报平均值。",
          "interviewQuestions": [
            "缺测超过多久算数据不可用？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "fieldwork",
          "track": "roleA",
          "label": "旺季连续外出",
          "summary": "能接受在市场、产地与冷库之间奔波，等待与抽样时间不固定。",
          "interviewQuestions": [
            "一个月大概几天在外？差旅怎么报？"
          ]
        },
        {
          "id": "conflict",
          "track": "roleA",
          "label": "面对经营者情绪",
          "summary": "能接受判定后被质疑，仍按程序说明与送达。",
          "interviewQuestions": [
            "遇到拒签或围堵，按什么流程处理？"
          ]
        },
        {
          "id": "oncall",
          "track": "roleB",
          "label": "设备故障随叫随到",
          "summary": "能接受灌溉与采收关键期夜间处理故障。",
          "interviewQuestions": [
            "故障响应时间有要求吗？夜间出勤怎么算？"
          ]
        },
        {
          "id": "season",
          "track": "roleB",
          "label": "忙闲差很大的季节",
          "summary": "能接受播种与采收期密集出差，冬季相对清闲。",
          "interviewQuestions": [
            "淡季主要做哪些工作？会不会被安排其他项目？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次“检验说超标、系统说正常”的例子问：谁判定、谁解释、两份材料怎么归档？"
      ],
      "crossTrackNote": "两栏可以交叉勾。用真实的抽样单、检测报告与数据导出文件，判断这份工作是只符合你对农业的兴趣，还是连季节节奏也能接受。",
      "offlinePrintHint": "打印后在空白处标出你所在地区的主要采收月份，面谈时对照对方的忙季安排。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面练习：算一次抽样，写一份数据说明",
      "summary": "任选一轨，五分钟用下列模拟材料写一张纸面交接单。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 45-2011.00 任务条目",
          "href": "https://www.onetonline.org/link/details/45-2011.00"
        },
        {
          "label": "O*NET 19-4012.01 任务条目",
          "href": "https://www.onetonline.org/link/details/19-4012.01"
        },
        {
          "label": "国家统计局｜2025 年分行业工资公报",
          "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html"
        }
      ],
      "factSummaryHeading": "题面材料（教学设定）：",
      "taskA": {
        "title": "检查轨 · 判定与处置单",
        "instruction": "算初抽比例和超限差，列复检规模、暂缓条件、通知和陈述时限。"
      },
      "taskB": {
        "title": "数据轨 · 可用性说明",
        "instruction": "算覆盖，记缺点、时段和漂移，给一条可用范围与不得下的结论。"
      },
      "rubricTitle": "自查：三个比例与一条边界",
      "rubricHeading": "按所选轨检查",
      "rubricPassRule": "核对两条共用项和你选择的那一轨。",
      "rubricItems": [
        "共用｜写清分子和分母，并保留记录范围。",
        "共用｜不把田间点位信息当抽检合规结论。",
        "抽检｜算两次抽检比例和超限值，写暂缓、通知对象和七日时限。",
        "田间｜算覆盖率，保留缺点时段及原样漂移记录，不造修正值。"
      ],
      "sampleAnswerALabel": "检查轨样答：",
      "sampleAnswerA": "初抽 3/200=1.5%，0.08−0.05=0.03 mg/kg。按题面复检 6 箱即 3%，期间暂不放行。再次失败时暂停整批放行，书面通知经营者，写明可在七日内申请复检或提交陈述。田间缺数单列，不作为本批抽检依据。",
      "sampleAnswerBLabel": "数据轨样答：",
      "sampleAnswerB": "覆盖 10/12，约 83.3%。东侧两点三天无信号，不能代填。标记五日前已校准和后续 +8% 漂移，修正方法题面未给，先交校准资料复核。其余十点可列回传覆盖和描述观察，未核漂移前不报修正读数；不能判产品合规或归咎操作人，抽检由检查员按报告处理。",
      "factSummary": "模拟记录：某批共 200 箱，初抽 3 箱，一项 0.08 mg/kg，限值 0.05。模拟规则：加倍复检至 6 箱，复检期间暂缓放行；再有失败则整批暂扣，书面通知经营者，并标明七日内可申请复检或提交陈述。\n\n另有田间记录：十二点位十个连续回传，东侧两点已三日无信号，五日前校准，此后记录漂移 +8%。题面未给校准定义或修正值，技术员不据此作整批合规判定。\n\n记录使用两个附件分别存档，田间缺测不改变抽样分母，也不补造检测值。"
    },
    "tools": {
      "title": "先分清你要给的是判定还是解释",
      "summary": "判定有签字权，解释只有说明义务。四个入口按你手上的材料来选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "判定与运维对照",
          "description": "把两个岗位的权限、记录与出错后果并排看。",
          "purposeHint": "两份岗位说明都写“农业数据”，看不出谁能签字时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "抽样与数据核对页",
          "description": "把抽样必填项、数据归属与复核流程写成面谈时能问的几条。",
          "purposeHint": "准备面试检测岗或农服岗，怕问不清签字权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德兴趣自评",
          "description": "看你更愿意按规程判定，还是更愿意分析数据找原因。",
          "purposeHint": "两个方向都沾边，想先确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "季节与现场适应测试",
          "description": "梳理你对旺季出差、现场冲突与随叫随到的接受度。",
          "purposeHint": "想进农业相关岗位，但不清楚自己受不受得了季节强度时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "农业检查员",
          "href": "/zh/career/jobs/agricultural-inspectors"
        },
        {
          "label": "精准农业技术员",
          "href": "/zh/career/jobs/precision-agriculture-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "传感数据显示正常，能说明这批货合格吗？",
        "answer": "不能。传感数据说明田间当时的环境与作业情况，检验报告才回答这批货合不合格。技术员可以指出哪段数据缺测、漂移多少、能不能支撑解释，但不能出具合格结论，也不能判断农户是否违规用药；那两项属于检查与执法环节。"
      },
      {
        "id": "choose",
        "question": "这两个岗位怎么选？",
        "answer": "看你要不要签字权。愿意按标准判定、承担被复核与申辩的压力，选检查；愿意把设备与数据弄准确、接受随叫随到与季节强度，选技术运维。两岗兴趣代码前三位相同、顺序不同，说明活动偏好接近，但权限不能互换。"
      },
      {
        "id": "entry",
        "question": "入行需要什么条件？",
        "answer": "检查岗多通过主管部门招录或检测机构聘用，须掌握抽样方法与判定标准；执法岗另需执法资格。技术岗没有统一强制资格，多要求农业、电气或物联网相关背景与设备调试经验。两头都更看重实操记录而不是证书数量。"
      },
      {
        "id": "pay",
        "question": "两岗的收入能比较吗？",
        "answer": "国内农、林、牧、渔业年平均工资为非私营 74,424 元、私营 46,552 元。该行只说明行业样本，不能分出农业检查与精准农业技术。美方 49,940 美元是检查员职业中位，49,630 美元为技术岗对应的父组中位。\n\n同地区同级把有保障工作月数乘固定待遇，旺季出差、样品或田间补助和报销单列。检查岗定级看能否写可审查的认定记录，技术侧看图层校验与现场验证交件。只跑路线或录点的岗位难累积这些实绩。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能做什么？",
        "answer": "能接手的是整理与预警：把抽样记录结构化、比对历史检测结果、从传感数据里找异常时段、生成补测建议。不能接手的是判定与签名：合格与否、是否封存、是否处罚，必须由有权限的人依标准作出。算法给出的异常点也要有人回到原始读数核对。"
      },
      {
        "id": "switch",
        "question": "从技术员转检查员，要补什么？",
        "answer": "要补标准与程序：抽样方法、限量标准、封样与送达、复检与救济流程。能带走的是对田间实际的理解，知道数据在哪些环节容易失真。反过来从检查转技术，要补设备原理、校准与故障排查，还要适应没有判定权的角色。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位工资（农林牧渔门类）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "农、林、牧、渔业：非私营 74,424 元、私营 46,552 元。行业口径，未分职业。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜45-2011.00",
            "href": "https://www.onetonline.org/link/details/45-2011.00",
            "note": "美国农业检查员任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜19-4012.01",
            "href": "https://www.onetonline.org/link/details/19-4012.01",
            "note": "美国精准农业技术员任务条目；工资与就业按 19-4012 组口径发布。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：RCI 与 RIC。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪酬与预测（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计，含中位数与五分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就业变化与年均空缺，市场为美国。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "agricultural-inspectors-vs-precision-agriculture-technicians",
    "locale": "en",
    "title": "Agricultural Inspectors vs. Precision Agriculture Technicians: When the Lab Finds a Residue and the Sensors Saw Nothing",
    "shortTitle": "Inspection vs. precision ag tech",
    "description": "One role samples, tests and decides whether a lot may move; the other proves whether field data can explain anything at all. This comparison covers sampling authority, data gaps and calibration drift, plus an exercise with sampling ratios and coverage.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An agricultural inspector samples against a plan, submits the sample for testing, and within delegated authority decides whether the lot is held, retested or released. A precision agriculture technician makes the data auditable: which points were offline, when the probe was last calibrated, and whether the readings can support any inference at all. Field data can explain why something may have happened. It cannot replace a regulatory test result, and it cannot release a lot.",
      "roleA": {
        "badgeTitle": "Produce inspector",
        "riasecLabel": "Holland top 3 RCI",
        "aliases": "Posted as produce inspector, grading inspector, compliance officer or field auditor. A regulatory inspector and a third-party auditor carry different authority even when the sampling work looks identical.",
        "keywords": "sampling plan, lot traceability, retest criteria, hold orders"
      },
      "roleB": {
        "badgeTitle": "Precision ag technician",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Posted as ag technology specialist, IoT field technician, data collection technician or agronomy support. Working for a cooperative, an ag service company or a farm's own team changes the job.",
        "keywords": "sensor placement, calibration logs, data completeness, operational advice"
      },
      "interviewBoundaryTitle": "Three questions before the first field day",
      "interviewBoundaryQuestions": [
        "Who holds signature authority for a determination, and may a technical role issue a conclusion at all?",
        "Who owns the field data, and who can retrieve the raw record when a result is disputed?",
        "If a sample or a log turns out wrong, who reviews it and what does the individual carry?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RCI and RIC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From field to determination, two gates and one signature",
      "summary": "A sampling track builds a traceable sample and a testing result. A data track establishes whether the field record can support any explanation. They meet at the question of who signs the conclusion.",
      "ariaLabel": "Division of work between produce inspection and field data verification",
      "leftZoneTitle": "Inspection side",
      "leftSteps": [
        {
          "title": "Set the sampling plan",
          "detail": "Fix the number of units from lot size and risk tier, and record where each unit came from"
        },
        {
          "title": "Seal and submit",
          "detail": "Seal, number and photograph the sample so it traces back to one lot"
        },
        {
          "title": "Determine and act",
          "detail": "Compare against the tolerance, then hold, retest or release, and notify the parties"
        }
      ],
      "centerZoneTitle": "One lot number and one laboratory report",
      "upperBridge": {
        "title": "Sample up",
        "line1": "Sampling form and seal number",
        "line2": "Test panel and tolerance"
      },
      "lowerBridge": {
        "title": "Result down",
        "line1": "Pass or fail determination",
        "line2": "Hold, retest or release action"
      },
      "rightZoneTitle": "Data side",
      "rightSteps": [
        {
          "title": "Check the instrument",
          "detail": "Review calibration date, drift and whether power or communications failed"
        },
        {
          "title": "Mark the gaps",
          "detail": "Name which points were offline, for how long, and what share of the network reported"
        },
        {
          "title": "Explain, do not conclude",
          "detail": "State what the data can support and that it cannot substitute for a test result"
        }
      ]
    },
    "matrix": {
      "title": "Both read field data, only one may rule on the lot",
      "summary": "Seven dimensions: who determines, what gets recorded, what is delivered, what an error costs, the rhythm, the hiring gate and the usual overreach.",
      "roleAColumn": "Agricultural inspector",
      "roleBColumn": "Precision agriculture technician",
      "expandButtonLabel": "Show 2 more: What the hiring gate is, Where people overstep",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "determine",
          "dimension": "Who rules on this lot",
          "roleA": "Determines against the tolerance within delegated authority and decides hold, retest or release; anything above that level goes up.",
          "roleB": "States whether the data is usable and what it may indicate; issues no pass or fail conclusion.",
          "defaultVisible": true
        },
        {
          "id": "evidence",
          "dimension": "What the record must hold",
          "roleA": "Sampling form, seal numbers and photographs, laboratory report, hold notice and proof of delivery.",
          "roleB": "Sensor map, calibration and maintenance log, offline list, export timestamp and data version.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What gets delivered",
          "roleA": "A determination traceable to one lot that survives an appeal.",
          "roleB": "A data-usability note that tells a grower what the readings can and cannot support.",
          "defaultVisible": true
        },
        {
          "id": "cost",
          "dimension": "What an error costs",
          "roleA": "A wrong determination blocks commerce and affects a business's livelihood, so review and appeal paths exist.",
          "roleB": "Bad data misdirects irrigation, spraying or harvest timing, and the cost shows up in yield and inputs.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Where the week goes",
          "roleA": "Packing houses, markets and cold storage during peak season, with long waits on site.",
          "roleB": "Split between fields, equipment rooms and a desk, with call-outs during planting and harvest.",
          "defaultVisible": true
        },
        {
          "id": "hiring",
          "dimension": "What the hiring gate is",
          "roleA": "Agency appointment or third-party laboratory hiring, with demonstrated command of sampling and grading standards.",
          "roleB": "A background in agriculture, electronics or networked systems, judged mainly on commissioning and troubleshooting experience.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Where people overstep",
          "roleA": "Reaching a conclusion before the sample number matches the lot, then repairing the paperwork afterwards.",
          "roleB": "Drawing a conclusion from data with large gaps, or letting a verbal guess sound like a test result.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One crate in three fails, and two of twelve sensors are dark",
      "summary": "Paper scenario: a 200-crate leafy green lot is sampled at three crates, and one tests 0.08 mg/kg against a 0.05 mg/kg tolerance. Two of twelve field sensors have been offline for three days, and the last calibration was five days ago.",
      "triggerLabel": "The laboratory result and the field record point in different directions: ",
      "triggerBody": "The report is in, exceeding the tolerance by 0.03 mg/kg. The grower says the monitoring system showed nothing unusual. The technician's export shows ten of twelve points reporting; the two missing points sit on the east side, where the sampled crates were harvested. The retest rule requires doubling the sample to six crates, and a second failure holds the entire lot.",
      "triggerCaveat": "Crate counts, residue values, tolerances and offline periods are paper settings for practising determination order and data disclosure. They do not represent any real laboratory result or regulatory action.",
      "rows": [
        {
          "stage": "Confirm the sample traces",
          "roleLabel": "Agricultural inspector",
          "tone": "roleA",
          "verifiedFacts": "Three crates sampled, seal numbers match the lot; 0.08 mg/kg against a 0.05 tolerance; sampling ratio 3 of 200 = 1.5%.",
          "openGaps": "Whether the three crates covered the east side is not recorded; the form lists crate numbers only.",
          "actionAndApproval": "Once traceability is confirmed, start the retest at six crates; the lot stays on hold while testing runs."
        },
        {
          "stage": "State what the data can carry",
          "roleLabel": "Precision agriculture technician",
          "tone": "roleB",
          "verifiedFacts": "Ten of twelve points reporting, coverage 10/12 ≈ 83.3%; east side offline three days; calibration five days ago with +8% drift since.",
          "openGaps": "Whether the outage came from power or communications is not in the log, which only marks offline.",
          "actionAndApproval": "Issue a usability note: three days of no data on the east side, no basis to describe spraying there, recommend redeployment before the next block."
        },
        {
          "stage": "Keep conclusion and explanation apart",
          "roleLabel": "Review and notification (paper roles)",
          "tone": "roleA",
          "verifiedFacts": "The six-crate retest also returns one failure; the usability note is attached to the file.",
          "openGaps": "Whether the operator appeals or submits a statement has not happened yet.",
          "actionAndApproval": "Hold the lot and serve notice with the appeal path stated; the technical note stays as background, not as a basis for the determination."
        }
      ],
      "recoveryAcceptanceTitle": "When this lot's handling holds up",
      "recoveryAcceptanceCriteria": "Every sample maps to the lot. The retest doubled the sample and produced a report. The data note states the gap and the coverage and disclaims any substitution for testing. The notice was delivered with the appeal route recorded. Four items, or the file is incomplete.",
      "defenseLayerNote": "The point is not who understands farming better. It is that two kinds of evidence cannot substitute for each other: the report answers whether the lot complies, the sensor record answers what may have happened in that block."
    },
    "payAndCerts": {
      "title": "Pay: two medians almost identical, two very different outlooks",
      "summary": "The median estimates differ by $310. The $49,630 figure and the projected 5.4% growth both refer to the broader 19-4012 group used for precision agriculture technicians. Read them alongside the agricultural inspector figures with that difference in coverage in view.",
      "salaryHeading": "Reading two nearly equal medians",
      "salaryBody": "May 2025 OEWS estimates put agricultural inspectors at a median annual wage of $49,940, with the 10th percentile at $37,020 and the 90th at $79,580. OEWS counts 14,410 jobs; the separate 2025 projections baseline is about 17,800 jobs, with employment projected to grow 2.3% from 2025 to 2035, with roughly 2,500 openings a year including replacement. For precision agriculture technicians, the published BLS figures come from the broader Agricultural Technicians group (19-4012): a median of $49,630, 10th and 90th percentiles of $35,980 and $76,480, and separate group projections of 5.4% growth and about 2,800 annual openings.\n\nOne caveat matters for anyone quoting the second figure: BLS publishes wages and employment for precision agriculture technicians within the broader 19-4012 group rather than as a standalone occupation. The task data comes from the 19-4012.01 detail; the statistics do not. Treat the number as group-level. The annual 25th and 75th percentiles for Agricultural Inspectors are $42,330 and $64,500, respectively. The annual 25th and 75th percentiles for Agricultural Technicians (the broader series used for precision agriculture technicians) are $40,950 and $63,630, respectively.\n\nInspection pay tends to follow a public agency grade or a laboratory's internal band, which makes it predictable and slow-moving. Technician pay varies with the employer: a cooperative may pay a flat salary, while an ag service company may tie part of it to acres serviced or uptime. Ask about seasonality and on-call pay before comparing offers, because both roles concentrate work into the same weeks.",
      "certs": [
        {
          "name": "Agricultural inspector: appointment plus standards",
          "officialScope": "Regulatory inspectors are appointed by an agency and trained on grading and sampling standards; third-party auditors work under accreditation and client contracts.",
          "workplaceBoundary": "A laboratory technician may produce the data, but the enforcement decision belongs to the agency. The two roles cannot be merged in one signature.",
          "verificationTips": "Ask whether the position is agency, laboratory or contract, and where the signature authority stops."
        },
        {
          "name": "Precision agriculture technician: competence, not licensure",
          "officialScope": "No national license. Employers screen on commissioning, calibration and troubleshooting experience, often with a two-year technical degree or vendor certification.",
          "workplaceBoundary": "The technician can document data quality but cannot certify a lot. Pesticide recommendations also fall under restricted-use rules that require a separate applicator credential.",
          "verificationTips": "Ask whether vendor certifications are recognized, who retains calibration records, and who owns the data."
        }
      ],
      "interviewChecklistTitle": "Four questions to settle before the season starts",
      "interviewChecklistQuestions": [
        {
          "label": "Role type",
          "question": "Is this an agency appointment, a laboratory position or a service contract, and where does signature authority stop?"
        },
        {
          "label": "Data ownership",
          "question": "Who owns the field data, and may I keep or reuse it after leaving?"
        },
        {
          "label": "Season shape",
          "question": "Which months are heaviest, and what does the role do in the off-season?"
        },
        {
          "label": "Review path",
          "question": "When a determination or a dataset is challenged, who reviews it and what is the individual's exposure?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the field craft, and the season you can absorb",
      "summary": "Keep technique and conditions separate. A determination role means being reviewed and appealed; a data role means call-outs at the worst possible hour.",
      "skillsHeading": "Field craft to develop",
      "skillsOptions": [
        {
          "id": "sampling",
          "track": "roleA",
          "label": "Building a sample that traces back",
          "summary": "Collecting, sealing, numbering and photographing so the sample leads to exactly one lot.",
          "interviewQuestions": [
            "Which fields on the sampling form are mandatory, and how long are photographs retained?"
          ]
        },
        {
          "id": "standards",
          "track": "roleA",
          "label": "Reading a standard into a decision",
          "summary": "Working through tolerance and method line by line instead of applying personal judgment.",
          "interviewQuestions": [
            "How are standard revisions communicated and dated?"
          ]
        },
        {
          "id": "calibration",
          "track": "roleB",
          "label": "Keeping a calibration trail",
          "summary": "Logging every calibration, drift reading and probe replacement so a number can be defended later.",
          "interviewQuestions": [
            "What is the calibration interval, and at what drift is a probe retired?"
          ]
        },
        {
          "id": "gaps",
          "track": "roleB",
          "label": "Reporting the gap instead of averaging it away",
          "summary": "Putting missing points and coverage on the first page rather than hiding them behind a mean.",
          "interviewQuestions": [
            "How long can a point be offline before the dataset is treated as unusable?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work under",
      "conditionsOptions": [
        {
          "id": "travel",
          "track": "roleA",
          "label": "Peak-season travel",
          "summary": "Moving between packing houses, markets and cold storage with unpredictable waiting time.",
          "interviewQuestions": [
            "How many nights per month away, and how is travel reimbursed?"
          ]
        },
        {
          "id": "pushback",
          "track": "roleA",
          "label": "Delivering an unwelcome finding",
          "summary": "Facing a grower or shipper who disputes the result, while following the notification procedure.",
          "interviewQuestions": [
            "What is the procedure when a party refuses to sign or becomes hostile?"
          ]
        },
        {
          "id": "oncall",
          "track": "roleB",
          "label": "Call-outs during irrigation and harvest",
          "summary": "Fixing a failed node at night so the next morning's irrigation decision has data behind it.",
          "interviewQuestions": [
            "Is there a response-time requirement, and how is night work compensated?"
          ]
        },
        {
          "id": "seasonality",
          "track": "roleB",
          "label": "A workload that swings by season",
          "summary": "Dense travel during planting and harvest, then a slower winter with different tasks.",
          "interviewQuestions": [
            "What fills the off-season, and could I be reassigned to another project?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take a case where the lab found a residue and the system showed nothing: who determines, who explains, and how are both records filed?"
      ],
      "crossTrackNote": "The columns can be mixed. Use a real sampling form, a laboratory report and a raw data export to test whether the role fits your interest in the field and your tolerance for the season.",
      "offlinePrintHint": "Print it, mark both columns, and write your region's harvest months in the margin so you can compare them with the employer's peak plan."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper exercise: one sampling round, one data note",
      "summary": "Choose one track and use the mock record below to write a five-minute handoff.",
      "publicLinksHeading": "Public material to check against: ",
      "publicLinks": [
        {
          "label": "O*NET 45-2011.00 task record",
          "href": "https://www.onetonline.org/link/details/45-2011.00"
        },
        {
          "label": "O*NET 19-4012.01 task record",
          "href": "https://www.onetonline.org/link/details/19-4012.01"
        },
        {
          "label": "BLS OEWS tables index",
          "href": "https://www.bls.gov/oes/tables.htm"
        }
      ],
      "factSummaryHeading": "Exercise material (paper settings): ",
      "taskA": {
        "title": "Inspection track: determination and hold notice",
        "instruction": "Calculate the sample share and excess above the limit. State the retest size, pending status, notice and time window."
      },
      "taskB": {
        "title": "Data track: usability note",
        "instruction": "Calculate coverage. Separate missing points, outage period and drift from the lot compliance decision."
      },
      "rubricTitle": "Self-check: three ratios and one boundary",
      "rubricHeading": "Check the selected track",
      "rubricPassRule": "Check the two shared criteria and the one for your track.",
      "rubricItems": [
        "Both | State a numerator and denominator and keep the scope of the record clear.",
        "Both | Do not use field coverage to decide inspection compliance.",
        "Inspection | Compute the sample ratios and difference above the limit, then state the hold, recipient and seven-day window.",
        "Field | Compute coverage and retain the gaps and drift without inventing a correction."
      ],
      "sampleAnswerALabel": "Inspection track sample: ",
      "sampleAnswerA": "Three of 200 is 1.5%. The reading exceeds the limit by 0.03 mg/kg. Retest six crates, or 3% of the lot, with release pending. On a second failure hold the lot. Send the operator a dated written notice stating the seven-day option to request retest or submit a statement. Field gaps do not decide the sampling outcome.",
      "sampleAnswerBLabel": "Data track sample: ",
      "sampleAnswerB": "Coverage is 10/12, about 83.3%. Mark the two east points missing for three days. Record calibration five days earlier and the logged +8% drift. With no correction method in the packet, give no corrected reading. Use the ten reporting points to describe coverage and the observations actually recorded. Send the gaps to the data reviewer. The inspector decides compliance from the inspection record; missing field data do not establish what the operator did.",
      "factSummary": "Mock file: 200 crates, with three sampled. One result was 0.08 mg/kg against a limit of 0.05. The mock rule doubles the sample to six and pauses release pending retest. A second failure holds the lot. Notify the operator in writing and state the seven-day option to request a retest or submit a statement.\n\nThe field file has twelve points. Ten reported; two east-side points were silent for three days. Calibration was five days ago and a +8% drift was logged. There is no calibration definition or correction value. Lot compliance is for the inspector."
    },
    "tools": {
      "title": "Decide whether you owe a determination or an explanation",
      "summary": "A determination carries signature authority; an explanation carries only a duty to disclose. Choose the entry that matches the material in your hand.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Determination versus data mapper",
          "description": "Place authority, records and the cost of error side by side.",
          "purposeHint": "Both postings mention agricultural data and neither shows who signs.",
          "ctaLabel": "Map both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Sampling and data audit sheet",
          "description": "Turn required fields, data ownership and review paths into questions you can ask.",
          "purposeHint": "You are interviewing for a lab or ag service role and cannot tell where signature authority stops.",
          "ctaLabel": "Open the audit sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Six-type interest inventory",
          "description": "See whether you prefer applying a standard or analyzing why a reading moved.",
          "purposeHint": "Both directions appeal to you and you want evidence before choosing.",
          "ctaLabel": "Take the inventory",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Season and field-readiness profile",
          "description": "Assess how you handle peak travel, confrontation and night call-outs.",
          "purposeHint": "You want into agricultural work but are unsure about the seasonal intensity.",
          "ctaLabel": "See your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single-role profiles",
      "profileLinks": [
        {
          "label": "Agricultural inspectors",
          "href": "/en/career/jobs/agricultural-inspectors"
        },
        {
          "label": "Precision agriculture technicians",
          "href": "/en/career/jobs/precision-agriculture-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "sensors-clear",
        "question": "If the sensors showed nothing unusual, does that clear the lot?",
        "answer": "No. Sensor data describes conditions and operations in the field; only a laboratory result speaks to whether the lot complies. The technician can report that part of the block was offline, how much the probe had drifted and what the data can support. Whether the lot may move is a determination made by an inspector on the report."
      },
      {
        "id": "pick",
        "question": "How do I choose between inspection and technical work?",
        "answer": "Decide whether you want signature authority. Inspection means applying a standard, being reviewed and facing appeals from people whose livelihood the decision affects. Technical work means making equipment and data trustworthy, with call-outs at bad hours and no authority to rule on a lot. The interest codes share the same three letters, so the authority question settles it better than the label."
      },
      {
        "id": "entry",
        "question": "What does entry actually require?",
        "answer": "Inspectors are appointed by an agency or hired by an accredited laboratory and must demonstrate command of sampling and grading standards. Technicians come from agriculture, electronics or networked systems backgrounds and are judged on commissioning and troubleshooting. Both are hired more on documented field work than on certificates."
      },
      {
        "id": "stats-scope",
        "question": "Are the technician wages really for that exact job?",
        "answer": "Not exactly. BLS publishes wages and employment for precision agriculture technicians inside the broader 19-4012 group, while the task detail sits at 19-4012.01. The $49,630 median is therefore a group figure. Cite it as group-level, and do not present it as a figure for the narrow title.\n\nCompare the same region and level using guaranteed months or paid weeks. Keep field allowances, seasonal travel and per diems separate. Inspection grading can reflect responsibility for a documented finding. Precision agriculture grading can require map verification and field evidence. A route-only or data-entry role may contribute little to either."
      },
      {
        "id": "ai",
        "question": "What can AI do in these two roles?",
        "answer": "It organizes and flags: structuring sampling records, comparing results across seasons, locating abnormal periods in sensor streams, proposing where to redeploy a probe. It cannot determine or sign: pass or fail, hold or release, penalty or no penalty all require an authorized person applying the standard. Any anomaly a model surfaces still needs someone to check the raw readings."
      },
      {
        "id": "switch",
        "question": "What would it take to move from field data into inspection?",
        "answer": "Standards and procedure: sampling methods, tolerances, sealing, delivery, retest and appeal. What transfers is a realistic sense of where field data distorts, which makes sampling design easier to reason about. The reverse move needs instrument theory, calibration and troubleshooting, plus accepting a role with no authority to rule."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Occupational task references",
        "links": [
          {
            "label": "O*NET OnLine | 45-2011.00",
            "href": "https://www.onetonline.org/link/details/45-2011.00",
            "note": "Tasks and work context for agricultural inspectors."
          },
          {
            "label": "O*NET OnLine | 19-4012.01",
            "href": "https://www.onetonline.org/link/details/19-4012.01",
            "note": "Task detail for precision agriculture technicians; statistics are published at 19-4012 group level."
          },
          {
            "label": "O*NET interest type file",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "Source of the RIASEC codes: RCI and RIC."
          }
        ]
      },
      {
        "id": "wages",
        "title": "Wage and projection data",
        "links": [
          {
            "label": "BLS OEWS tables index",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates with deciles by occupation."
          },
          {
            "label": "BLS employment projections tables",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 projections with employment change and annual openings."
          },
          {
            "label": "O*NET table: Agricultural Inspectors (45-2011.00)",
            "href": "https://www.onetonline.org/link/localwages/45-2011.00",
            "note": "United States annual wage row for Agricultural Inspectors, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Precision Agriculture Technicians (19-4012.01)",
            "href": "https://www.onetonline.org/link/localwages/19-4012.01",
            "note": "United States annual wage row for Agricultural Technicians, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      }
    ]
  },
  {
    "pairId": "agricultural-inspectors-vs-precision-agriculture-technicians",
    "locale": "zh-TW",
    "title": "農產品查驗人員 vs 智慧農業技術人員：一批貨驗出超標，田間感測器卻說沒事",
    "shortTitle": "農產查驗 vs 智慧農業技術",
    "description": "同一批貨，一邊是抽樣檢驗結果，一邊是田區感測紀錄。兩個職務看的都是農業資料，但只有一方能判定與處置。本文比較取樣與封存的權限、缺測怎麼標註、複驗門檻怎麼算，並附一份含抽樣比例與覆蓋率的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "農產品查驗人員依標準取樣、送驗、判定，並在權限內決定封存、複驗或放行；智慧農業技術人員負責讓設備與資料說得清——哪個點缺測、探頭什麼時候校正過、這段資料能不能用來解釋田區狀況。技術人員的資料可以解釋「為什麼會這樣」，但不能取代法定檢驗結論，也不能決定這批貨能不能出。",
      "roleA": {
        "badgeTitle": "農產品查驗人員",
        "riasecLabel": "何倫 前三維 RCI",
        "aliases": "常見「農藥殘留檢驗人員」「產銷履歷查核員」「集貨場品管」「產地查驗人員」。行政稽查與受託檢驗是兩種身分，能做的事不一樣。",
        "keywords": "取樣方案、批號追溯、複驗判定、封存處置"
      },
      "roleB": {
        "badgeTitle": "智慧農業技術人員",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "常見「農業物聯網技術員」「智慧農業維運」「田間資料蒐集人員」。在農服公司、合作社與農場自建團隊裡，職責範圍差很多。",
        "keywords": "感測布點、設備校正、資料完整性、作業建議"
      },
      "interviewBoundaryTitle": "上工前問清三件事：誰能判、資料歸誰、出錯怎麼追",
      "interviewBoundaryQuestions": [
        "判定與處置的簽核權在誰手上？技術職能不能出具結論性意見？",
        "田間資料歸農場、合作社還是服務商？發生爭議時誰能調閱原始紀錄？",
        "取樣或設備紀錄出錯，責任怎麼劃分，有沒有複核環節？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RCI 與 RIC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一批貨從田區到判定，要過取樣與資料兩道關",
      "summary": "兩條線並行：一條依取樣方案取貨送驗，一條核對田區資料能不能支撐解釋。兩條線在「這份結論由誰簽」這個節點合流。",
      "ariaLabel": "農產品抽驗與田間資料核對的分工與交接",
      "leftZoneTitle": "查驗這一側",
      "leftSteps": [
        {
          "title": "定取樣方案",
          "detail": "依批次、箱數與風險等級定取樣數量，寫清取樣位置與方法"
        },
        {
          "title": "封樣送驗",
          "detail": "現場封樣、編號、留影像，確保樣品能追回具體批次"
        },
        {
          "title": "判定與處置",
          "detail": "依限量標準判定，決定複驗、封存還是放行，並通知相關方"
        }
      ],
      "centerZoneTitle": "同一批號與同一份檢驗報告",
      "upperBridge": {
        "title": "取樣送驗",
        "line1": "取樣單與封樣編號",
        "line2": "檢驗項目與限量標準"
      },
      "lowerBridge": {
        "title": "結果落地",
        "line1": "合格或不合格的結論",
        "line2": "封存、複驗或放行的處置"
      },
      "rightZoneTitle": "資料這一側",
      "rightSteps": [
        {
          "title": "核設備狀態",
          "detail": "查探頭校正時間、漂移情況與供電通訊是否正常"
        },
        {
          "title": "標出資料缺口",
          "detail": "寫明哪些點位缺測、缺了多久，覆蓋率是多少"
        },
        {
          "title": "給解釋不給結論",
          "detail": "說明資料能支撐什麼推論，並明確不能取代檢驗判定"
        }
      ]
    },
    "matrix": {
      "title": "都在田裡看資料，一個能判、一個只能說清",
      "summary": "依判定權、紀錄對象、交付物、出錯後果、節奏、入行查核與越界點七項對照，前五項預設展開。",
      "roleAColumn": "農產品查驗人員",
      "roleBColumn": "智慧農業技術人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "verdict",
          "dimension": "誰能下這個結論",
          "roleA": "在授權範圍內依限量標準判定，決定複驗、封存或放行；超出權限須報核。",
          "roleB": "只能說明資料是否可用、指向什麼可能原因，不能出具合格與否的結論。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "取樣單、封樣編號與影像、檢驗報告、處置決定與送達紀錄。",
          "roleB": "布點圖、校正與維護紀錄、缺測清單、資料匯出時間與版本。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一份能追到批次的判定與處置紀錄，經得起複核。",
          "roleB": "一份資料可用性說明，讓人知道這段資料能推什麼、不能推什麼。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "判定錯誤會直接影響貨物流通與經營者權益，須有複核與救濟管道。",
          "roleB": "資料錯誤會誤導灌溉、施肥或採收決策，損失反映在產量與成本上。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "依抽驗計畫跑集貨場、產地與冷藏庫，旺季連續外出，現場等待時間長。",
          "roleB": "在田區、機房與辦公室之間切換，播種與採收期最忙，故障要隨叫隨到。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "多由主管機關進用或檢驗機構聘任，須熟悉取樣與判定標準。",
          "roleB": "多要求農業、電機或物聯網相關背景，以設備與資料實作能力為主。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "樣品編號與批次對不上，卻先出結論再補紀錄。",
          "roleB": "用缺測嚴重的資料下結論，或在口頭溝通中把推測說成檢驗結果。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "抽 3 箱檢出 1 箱超標，12 個感測點缺了 2 個",
      "summary": "紙上情境：一批 200 箱的葉菜抽驗 3 箱，其中 1 箱檢出 0.08 毫克／公斤，限量 0.05 毫克／公斤。同批田區 12 個感測點有 2 個已缺測三天，最近一次校正在前五天。",
      "triggerLabel": "檢驗結果與田間紀錄指向不一致：",
      "triggerBody": "檢驗報告已出，超出限量 0.03 毫克／公斤。農民主張「系統一直顯示正常」。技術人員手上的資料：12 個點中 10 個有紀錄，缺測的 2 個正好在抽驗箱對應的田區東側。複驗規則寫明：同批加倍取樣 6 箱，仍不合格則整批封存。",
      "triggerCaveat": "箱數、檢出值、限量與缺測情況都是紙上設定，只用來練習判定順序與資料說明，不代表任何真實檢驗結果或主管機關處理。",
      "rows": [
        {
          "stage": "先核樣品能不能追",
          "roleLabel": "農產品查驗人員",
          "tone": "roleA",
          "verifiedFacts": "取樣 3 箱、封樣編號與批號一致；檢出 0.08 毫克／公斤，限量 0.05；抽樣比例 3/200 = 1.5%。",
          "openGaps": "這 3 箱是否涵蓋田區東側，取樣單只寫箱號，沒有寫方位。",
          "actionAndApproval": "確認樣品可追後依規則啟動複驗：加倍取樣 6 箱，複驗期間該批暫不放行。"
        },
        {
          "stage": "說明資料能不能用",
          "roleLabel": "智慧農業技術人員",
          "tone": "roleB",
          "verifiedFacts": "12 個點中 10 個有紀錄，覆蓋率 10/12 ≈ 83.3%；東側 2 點缺測三天；校正在前五天，校正後漂移 +8%。",
          "openGaps": "缺測是否由供電或通訊故障引起，紀錄只有「離線」標記，沒有原因。",
          "actionAndApproval": "出具資料可用性說明：東側三天無資料，不能據此判斷該區用藥情況，建議重新布點補測。"
        },
        {
          "stage": "把結論與解釋分開寫",
          "roleLabel": "複核與通知（紙上角色）",
          "tone": "roleA",
          "verifiedFacts": "複驗 6 箱結果已出，仍為 1 箱不合格；技術說明已附卷。",
          "openGaps": "經營者是否申請複驗或陳述意見，尚未發生。",
          "actionAndApproval": "依規則整批封存並送達通知，寫明救濟管道；技術說明作為背景資料附卷，不作為判定依據。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這批處置站得住",
      "recoveryAcceptanceCriteria": "樣品與批次能一一對應；複驗依規則加倍取樣並有報告；資料說明寫清缺測範圍與覆蓋率，且明確不取代檢驗結論；處置通知有送達紀錄與救濟說明。四件齊了才算完成。",
      "defenseLayerNote": "關鍵不是誰更懂農業，而是兩種證據不能互相頂替：檢驗報告回答「這批合不合格」，感測資料回答「這塊田當時可能發生什麼」。"
    },
    "payAndCerts": {
      "title": "薪資：公表沒有這個職稱的單列數字",
      "summary": "勞動部職類別薪資調查以職類與行業為單位，沒有單列農產品查驗人員與智慧農業技術人員。本頁不拿職類平均冒充職務薪資，改為說明待遇由哪些項目構成。",
      "salaryHeading": "為什麼這一頁沒有月薪數字",
      "salaryBody": "勞動部職類別薪資調查表 3 的「農業技術及農業推廣人員」職類，在工業及服務業的 114 年 7 月平均經常性薪資為新臺幣 50,177 元、113 年平均全年薪資所得為 77.8 萬元。表 15 專業、科學及技術服務業的同名職類在相同期間分別為 37,605 元及 49.4 萬元。兩列可作相近職類背景，無法辨識所比較的兩個職稱各自的薪資。\n\n智慧農業技術人員更要注意一件事：農、林、漁、牧業不在這份職類別薪資調查的範圍內，就算有職稱也查不到對應欄位。逐一查農業服務公司、合作社或農場的實際職缺，確認契約工時與案量如何計酬。\n\n實際待遇主要由四塊組成：本薪、季節獎金或案量獎金、差旅與駐點津貼，以及旺季加班。查驗職務若屬公部門進用，另依職等與專業加給辦理。要以公開招募簡章或聘約為準，並問清旺季加班怎麼算。 美國資料分開讀：農業檢查員年薪中位數 49,940 美元（第 10 分位 37,020、第 90 分位 79,580），2025–2035 年預估成長 2.3%；精準農業技術員中位數 49,630 美元（35,980 與 76,480），預估成長 5.4%，但統計以 19-4012 組口徑發布，不是單列職稱。",
      "certs": [
        {
          "name": "農產品查驗人員：身分決定權限",
          "officialScope": "執行行政稽查者須具備相應訓練與授權；受託檢驗機構的檢驗人員依檢驗方法與內部授權出具結果。",
          "workplaceBoundary": "檢驗人員可以出具檢驗結果，但是否處分由主管機關決定；兩種身分不能混用。",
          "verificationTips": "問清職務是主管機關進用、機構聘任還是委外承攬，簽核權限分別到哪一步。"
        },
        {
          "name": "智慧農業技術人員：以設備與資料能力為主",
          "officialScope": "無全國一致資格；多數學歷與實作並看，農業、電機或物聯網背景較常見。",
          "workplaceBoundary": "技術人員可以出具資料說明，但不能取代法定檢驗；涉及農藥使用建議時，另受農藥管理相關規定限制。",
          "verificationTips": "確認設備廠商認證是否被承認、校正紀錄由誰保存、資料所有權歸誰。"
        }
      ],
      "interviewChecklistTitle": "報到前問清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "職務身分",
          "question": "是稽查、檢驗還是技術服務？簽核權限到哪一步？"
        },
        {
          "label": "資料歸屬",
          "question": "田間資料歸誰？離職後能不能帶走或再用？"
        },
        {
          "label": "季節節奏",
          "question": "一年中最忙是哪幾個月？淡季做什麼？"
        },
        {
          "label": "責任界線",
          "question": "判定或資料出錯時，複核由誰做？個人承擔什麼？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄照勾：想練的田間功夫，和能接受的季節",
      "summary": "能力與條件分開勾。願意做判定的人，要接受被複核與陳述意見；願意做資料的人，要接受設備故障隨叫隨到。",
      "skillsHeading": "我想練的能力",
      "skillsOptions": [
        {
          "id": "sampling",
          "track": "roleA",
          "label": "把取樣做成能追的鏈條",
          "summary": "願意依方案取樣、編號、留影像，讓樣品能回到具體批次。",
          "interviewQuestions": [
            "取樣單有哪些必填項？影像留存多久？"
          ]
        },
        {
          "id": "judgment",
          "track": "roleA",
          "label": "把標準讀成可執行的判定",
          "summary": "願意逐條對照限量與檢驗方法，不憑經驗放寬或加嚴。",
          "interviewQuestions": [
            "判定依據的標準版本怎麼更新？"
          ]
        },
        {
          "id": "calibration",
          "track": "roleB",
          "label": "把校正與維護做成紀錄",
          "summary": "願意記下每次校正、漂移與更換，讓資料可以被追溯。",
          "interviewQuestions": [
            "校正週期怎麼定？漂移多少要重新標定？"
          ]
        },
        {
          "id": "gap",
          "track": "roleB",
          "label": "把缺測說清楚而不是繞過去",
          "summary": "願意在報告首頁寫明缺測點位與覆蓋率，而不是只報平均值。",
          "interviewQuestions": [
            "缺測超過多久算資料不可用？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "fieldwork",
          "track": "roleA",
          "label": "旺季連續外出",
          "summary": "能接受在集貨場、產地與冷藏庫之間奔波，等待與取樣時間不固定。",
          "interviewQuestions": [
            "一個月大概幾天在外？差旅怎麼報？"
          ]
        },
        {
          "id": "conflict",
          "track": "roleA",
          "label": "面對經營者情緒",
          "summary": "能接受判定後被質疑，仍依程序說明與送達。",
          "interviewQuestions": [
            "遇到拒簽或圍堵，依什麼流程處理？"
          ]
        },
        {
          "id": "oncall",
          "track": "roleB",
          "label": "設備故障隨叫隨到",
          "summary": "能接受灌溉與採收關鍵期夜間處理故障。",
          "interviewQuestions": [
            "故障回應時間有要求嗎？夜間出勤怎麼算？"
          ]
        },
        {
          "id": "season",
          "track": "roleB",
          "label": "忙閒差很大的季節",
          "summary": "能接受播種與採收期密集出差，冬季相對清閒。",
          "interviewQuestions": [
            "淡季主要做哪些工作？會不會被安排其他專案？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「檢驗說超標、系統說正常」的例子問：誰判定、誰解釋、兩份資料怎麼歸檔？"
      ],
      "crossTrackNote": "兩欄可以交叉勾。用真實的取樣單、檢驗報告與資料匯出檔，判斷這份工作是只符合你對農業的興趣，還是連季節節奏也能接受。",
      "offlinePrintHint": "列印後在空白處標出你所在地區的主要採收月份，面談時對照對方的忙季安排。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上練習：算一次抽樣，寫一份資料說明",
      "summary": "任選一軌，用下方模擬資料做五分鐘紙上交接。",
      "publicLinksHeading": "可以對照的公開原件：",
      "publicLinks": [
        {
          "label": "O*NET 45-2011.00 任務條目",
          "href": "https://www.onetonline.org/link/details/45-2011.00"
        },
        {
          "label": "O*NET 19-4012.01 任務條目",
          "href": "https://www.onetonline.org/link/details/19-4012.01"
        },
        {
          "label": "勞動部｜職類別薪資調查表 3（工業及服務業）",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "查驗軌 · 判定與處置單",
        "instruction": "算初抽比例和超限差，寫複驗規模、暫緩條件、通知及陳述時限。"
      },
      "taskB": {
        "title": "資料軌 · 可用性說明",
        "instruction": "算覆蓋率，記欠缺點位、時段和漂移，分開資料可用性與整批合規判定。"
      },
      "rubricTitle": "自查：三個比例與一條界線",
      "rubricHeading": "按所選軌核對",
      "rubricPassRule": "核對兩條共用項及所選軌的那一條。",
      "rubricItems": [
        "共用｜列分子及分母，保留紀錄涵蓋範圍。",
        "共用｜不把田間涵蓋率當成抽驗合規結論。",
        "抽驗｜算兩次抽驗比例和超限值，寫暫緩、通知對象及七日流程。",
        "田間｜算覆蓋率，保留缺值時段及原始漂移，不自行填修正值。"
      ],
      "sampleAnswerALabel": "查驗軌樣答：",
      "sampleAnswerA": "初抽 3/200=1.5%，超過限值 0.03 mg/kg。按本題複驗 6 箱，占 3%，期間不放行。若再次不合格，整批暫扣並書面通知業者，註明七日內可申請複驗或提交陳述。田間缺值另列，不當作抽驗結果。",
      "sampleAnswerBLabel": "資料軌樣答：",
      "sampleAnswerB": "覆蓋 10/12，約 83.3%。東側兩點三天無訊號，維持缺值。保留五日前校正及後續 +8% 漂移；修正方式未附，送原資料複核。其餘十點只能報回傳覆蓋和已記的觀察，未核漂移前不報修正讀值；抽驗及合規仍由查驗人員判定。",
      "factSummary": "模擬紀錄：某批共 200 箱，初抽 3 箱，有一項達 0.08 mg/kg，限值 0.05。模擬規則為加倍複驗至 6 箱，複驗期間暫緩放行；再有不合格則整批暫扣，書面通知業者，並註明七日內可申請複驗或提交陳述。\n\n另有田間紀錄：十二點中十點連續回傳，東側兩點已三天無訊號，五日前校正，此後記漂移 +8%。題面無校正定義或修正數值，技術人員不據此判整批合規。\n\n兩份附件各自存檔。田間缺值不影響抽樣分母，也不補造讀值或沿用鄰近資料。"
    },
    "tools": {
      "title": "先分清你要給的是判定還是解釋",
      "summary": "判定有簽核權，解釋只有說明義務。四個入口依你手上的材料來挑。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "兩職對照",
          "tone": "neutral",
          "title": "判定與維運對照",
          "description": "把兩個職務的權限、紀錄與出錯後果並排看。",
          "purposeHint": "兩份職缺說明都寫農業資料，看不出誰能簽核時使用。",
          "ctaLabel": "對照兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "取樣與資料核對頁",
          "description": "把取樣必填項、資料歸屬與複核流程寫成面談時能問的幾條。",
          "purposeHint": "準備面談檢驗職或農服職，怕問不清簽核權限時使用。",
          "ctaLabel": "打開核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫興趣自評",
          "description": "看你更願意依規程判定，還是更願意分析資料找原因。",
          "purposeHint": "兩個方向都沾邊，想先確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "季節與現場適應度",
          "description": "整理你對旺季出差、現場衝突與隨叫隨到的接受度。",
          "purposeHint": "想進農業相關職務，但不清楚自己受不受得了季節強度時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩職個別檔案",
      "profileLinks": [
        {
          "label": "農產品查驗與稽查人員",
          "href": "/zh-TW/career/jobs/agricultural-inspectors"
        },
        {
          "label": "智慧農業技術人員",
          "href": "/zh-TW/career/jobs/precision-agriculture-technicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "sensors-clear",
        "question": "感測資料顯示正常，能說明這批貨合格嗎？",
        "answer": "不能。感測資料說明田間當時的環境與作業情況，檢驗報告才回答這批貨合不合格。技術人員可以指出哪段資料缺測、漂移多少、能不能支撐解釋，但不能出具合格結論，也不能判斷農民是否違規用藥；那兩項屬於查驗與稽查環節。"
      },
      {
        "id": "choose",
        "question": "這兩個職務怎麼選？",
        "answer": "看你要不要簽核權。願意依標準判定、承擔被複核與陳述意見的壓力，選查驗；願意把設備與資料弄準確、接受隨叫隨到與季節強度，選技術維運。兩職興趣代碼前三位相同、順序不同，說明活動偏好接近，但權限不能互換。"
      },
      {
        "id": "entry",
        "question": "入行需要什麼條件？",
        "answer": "查驗職多由主管機關進用或檢驗機構聘任，須熟悉取樣方法與判定標準；執行稽查者另須具備相應訓練與授權。技術職沒有全國一致資格，多要求農業、電機或物聯網背景與設備實作經驗。兩邊都更看實際紀錄而不是證書數量。"
      },
      {
        "id": "tw-pay",
        "question": "為什麼找不到這兩個職稱各自的月薪？",
        "answer": "勞動部職類別薪資調查以職類與行業為單位，沒有單列農產品查驗人員與智慧農業技術人員；表 3「農業技術及農業推廣人員」職類為每月 50,177 元、表 15 同一職類為 37,605 元，均是相近職類的 114 年 7 月平均經常性薪資，無法辨識兩個職稱的個別薪資。另外農、林、漁、牧業不在這份調查範圍，這張表無法判讀該行業的田間技術職務薪資。\n\n同縣市同等級，按保證月數折算本薪，有條件的旺季出勤、樣本交通及外勤津貼另列。檢查職查是否負責可複核的認定紀錄，技術職查圖層及田間驗證。單做路線抄錄或輸入定位點，難有這兩類實績。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能做什麼？",
        "answer": "能接手的是整理與預警：把取樣紀錄結構化、比對歷年檢驗結果、從感測資料裡找異常時段、產生補測建議。不能接手的是判定與簽核：合格與否、是否封存、是否處分，都必須由有權限的人依標準作出。工具指出的異常點也要有人回到原始讀值核對。"
      },
      {
        "id": "switch",
        "question": "從技術人員轉查驗，要補什麼？",
        "answer": "要補標準與程序：取樣方法、限量標準、封樣與送達、複驗與救濟流程。帶得走的是對田間實況的理解，知道資料在哪些環節容易失真。反向從查驗轉技術，要補設備原理、校正與故障排除，還要適應沒有判定權的角色。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-wage",
        "title": "臺灣薪資與職類出處",
        "links": [
          {
            "label": "勞動部｜職類別薪資調查表 3（工業及服務業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "「農業技術及農業推廣人員」職類每月 50,177 元、全年 77.8 萬元；相近職類背景，無兩個個別職稱分列。"
          },
          {
            "label": "勞動部｜表 15 專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "行業層級平均，供比對職類與行業欄位差異用。"
          },
          {
            "label": "主計總處｜職業標準分類",
            "href": "https://ws.dgbas.gov.tw/001/Upload/463/attachment/11196/90027/141413555071.pdf",
            "note": "職類歸屬與名稱對照用。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜45-2011.00",
            "href": "https://www.onetonline.org/link/details/45-2011.00",
            "note": "美國農業檢查人員任務與工作情境，不構成臺灣任用依據。"
          },
          {
            "label": "O*NET OnLine｜19-4012.01",
            "href": "https://www.onetonline.org/link/details/19-4012.01",
            "note": "美國精準農業技術人員任務條目；統計為 19-4012 組口徑。"
          }
        ]
      },
      {
        "id": "us-wage",
        "title": "境外薪資資料（不可換算）",
        "links": [
          {
            "label": "BLS｜OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，按職業公布中位數與分位。"
          }
        ]
      }
    ]
  }
];
