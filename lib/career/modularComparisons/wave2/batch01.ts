import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch01: readonly ModularComparisonSpec[] = [
  {
    "pairId": "acupuncturists-vs-physical-therapists",
    "locale": "zh",
    "title": "针灸师 vs 物理治疗师：复诊时谁记录、谁决定继续",
    "shortTitle": "针灸师 vs 物理治疗师",
    "description": "同一位术后患者的复诊卡上，一边要写针刺后的反应与是否继续，一边要写功能基线、训练量与复测结果。本文比较两个职业的决策权限、记录对象、入行资格与薪酬口径。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一张复诊卡上，一个人要写下“这次针刺后反应如何、下次还做不做”，另一个人要写下“这次训练耐受多少、目标要不要调”。前者在注册执业范围内做医疗判断，后者用功能评估和训练计划推进康复。想进针灸科，先确认你的注册类别能不能覆盖针刺；想做康复训练，先确认目标机构把这个岗位放在哪个科室、由谁签训练计划。",
      "roleA": {
        "badgeTitle": "针灸师",
        "riasecLabel": "霍兰德 前三维 SIR",
        "aliases": "招聘里可见“针灸科医师”“中医师（针灸方向）”；取得中医类别医师资格并按注册范围执业是前提，“中医（专长）医师”走的是另一条考核注册路径。",
        "keywords": "问诊、针刺方案、治疗反应、复诊频次"
      },
      "roleB": {
        "badgeTitle": "物理治疗师",
        "riasecLabel": "霍兰德 前三维 SIR",
        "aliases": "医院多写“康复治疗师”“物理治疗师”，科室可能在康复医学科、骨科或运动医学；岗名相同也要看是否要求独立出评估报告。",
        "keywords": "功能评估、目标设定、训练量、复测记录"
      },
      "interviewBoundaryTitle": "面试时先问清两件事：谁签字、交什么表",
      "interviewBoundaryQuestions": [
        "这次复诊如果我判断需要停下来，是我签字决定，还是要上级医师或康复主管医师确认？",
        "交班时我留下的是治疗记录、功能评估表，还是两份都要写？谁来复核？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SIR 与 SIR。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一次复诊，从评估走到谁签字",
      "summary": "把同一名术后患者的复诊拆成两条线：一条决定这次治疗做不做、怎么做；一条决定训练量加到哪、下次测什么。两条线在同一份病历里交汇，但签字的人不同。",
      "ariaLabel": "针灸与物理治疗在同一名复诊患者身上的分工与交接",
      "leftZoneTitle": "针灸师这一侧",
      "leftSteps": [
        {
          "title": "问诊与风险识别",
          "detail": "收主诉、既往与本次反应，识别需要暂停或转诊的情形"
        },
        {
          "title": "定本次处置",
          "detail": "在注册范围内定取穴方案、频次与观察点"
        },
        {
          "title": "记录与交班",
          "detail": "写治疗反应、未解问题与下次复查条件"
        }
      ],
      "centerZoneTitle": "同一份复诊记录",
      "upperBridge": {
        "title": "回交反应记录",
        "line1": "治疗反应与不适",
        "line2": "训练后疼痛与依从"
      },
      "lowerBridge": {
        "title": "交评估结论",
        "line1": "功能基线与禁忌",
        "line2": "本次可耐受范围"
      },
      "rightZoneTitle": "物理治疗师这一侧",
      "rightSteps": [
        {
          "title": "功能评估",
          "detail": "测关节活动度、肌力与步态，留下可比的基线"
        },
        {
          "title": "定目标与训练量",
          "detail": "按基线设本周目标、组次与家庭作业"
        },
        {
          "title": "复测与调整",
          "detail": "按复测结果加减量，写清未达标项"
        }
      ]
    },
    "matrix": {
      "title": "选方向前，把两条复诊线的差别摆开",
      "summary": "两岗都可能出现在康复门诊，但一个做医疗判断，一个做功能训练。下表按决策、记录、交付物、节奏、负荷、资格、工具与摩擦八项对照；提到的岗位样本只证明这种分工存在，不代表行业比例。",
      "roleAColumn": "针灸师",
      "roleBColumn": "物理治疗师",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "这一次谁决定",
          "roleA": "针刺做不做、做几次、这次是否继续，由具备相应资格的医师在注册范围内判断；出现超出范围的情形要停止并转交。",
          "roleB": "训练量、目标与是否进阶由治疗师按功能评估定；涉及手术、用药或影像判断时回到医师。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "主诉、取穴与手法、留针时间、即时反应、下次复查条件。",
          "roleB": "关节活动度、肌力、步态、疼痛评分、本周目标完成度与家庭训练执行情况。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份能追溯到本次判断的治疗记录，加上对患者的注意事项交代。",
          "roleB": "一份功能评估表加训练处方，患者带走的是可自己做的动作清单。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "门诊按预约时段排，单次时间短、复诊间隔按疗程定；也有住院会诊。",
          "roleB": "门诊治疗按次排，住院康复按日排；一个疗程内要多次复测。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与情绪负荷",
          "roleA": "坐站交替、手部精细操作；要处理慢性疼痛患者对“调理”的期待。",
          "roleB": "需要辅助转移、扶抱与示范动作，体力消耗更直接；进步慢时要解释预期。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行资格怎么核",
          "roleA": "中医类别医师资格与注册范围是硬门槛，专长路径另走考核注册。",
          "roleB": "看目标机构公告要求的专业、学历与院内授权；公开职业资料没有给出与该职业一一对应的注册路径，须逐条核公告。",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "工具与 2026 年的自动化",
          "roleA": "病历模板、预约系统、检验与影像调阅；文书助手能整理公开资料，判断与操作仍由医师本人完成。",
          "roleB": "量角器、肌力测试、步态观察、训练器械与随访表；软件能生成训练计划草稿，负荷加不加仍要看当场反应。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "患者把“调理”期待带进门诊，需要反复说明疗程与边界。",
          "roleB": "依从性差时进步归因困难，家庭作业没做常被记成治疗无效。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "复诊卡上写着“加针后头晕”，下一步谁签",
      "summary": "纸面情境：一名膝关节术后患者在康复门诊同时接受针刺与训练。两份记录相隔一天，是否指同一次事件待核。先核对记录，再交给本题指定的复核人。",
      "triggerLabel": "两份记录对不上：",
      "triggerBody": "针刺记录写“留针 20 分钟，无不适”；训练记录写“患者诉针刺后头晕约十分钟，训练时不敢负重”。两次记录相隔一天，患者自述记不清具体时间。",
      "triggerCaveat": "人物、时间与数值均为纸面设定，只用于练习交接，不构成诊疗建议，也不代表任何机构的真实流程。",
      "rows": [
        {
          "stage": "先核事实",
          "roleLabel": "针灸师",
          "tone": "roleA",
          "verifiedFacts": "一份记录写留针二十分钟和无不适；头晕约十分钟来自另一份记录的患者自述。",
          "openGaps": "两份记录日期与具体时刻未给，尚不能确认是否指同一事件。",
          "actionAndApproval": "将当日观察和患者自述分开记。自述时间留待核，记录交本题指定的接诊医师复核。"
        },
        {
          "stage": "评估耐受",
          "roleLabel": "物理治疗师",
          "tone": "roleB",
          "verifiedFacts": "今日负重测试未做，关节活动度与上周持平；患者主观不敢负重。",
          "openGaps": "头晕原因未知，不能据此推断与针刺或训练相关。",
          "actionAndApproval": "在交班卡写明今天未做负重测试、原因待核，转交本题指定的接诊医师。"
        },
        {
          "stage": "合并决定",
          "roleLabel": "接诊医师（模拟）",
          "tone": "roleA",
          "verifiedFacts": "两份记录属于同一患者，不能确认是否指同一次复诊。",
          "openGaps": "缺少当日生命体征与用药情况，不能排除其他原因。",
          "actionAndApproval": "本题指定的接诊医师复核时间与缺项；两岗各自签署交班记录，尚未核实的观察保留原文。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下可以更新交班记录",
      "recoveryAcceptanceCriteria": "补齐当日观察，对齐两份记录时间，再由本题指定的接诊医师确认更新内容。未核明的原因保留“待核”标记。",
      "defenseLayerNote": "同一个人可能同时接受两种治疗，但责任不能合并：谁能做、谁能停、谁签字，按各自资格与机构授权分开记。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：先分清行业口径和岗位口径",
      "summary": "两个职业在公开工资统计里都落进“卫生和社会工作”这个行业大类，没有单列职业数字。能比较的是行业均值，不能比较的是你手上那份 Offer。",
      "salaryHeading": "行业均值能说明什么，不能说明什么",
      "salaryBody": "国家统计局 2025 年城镇单位工资表把“卫生和社会工作”作为一个行业公布：非私营单位年平均 146,266 元，私营单位 75,631 元，均为税前、含行业内各类岗位。同一张表没有单列针灸师或物理治疗师，用它推算某个岗位的收入会失真。\n\n两个职业的差别不在行业均值，而在计价方式。公立医院多按岗位等级与绩效发放，针刺与康复治疗可能计入科室工作量；民营诊所与康复机构可能用底薪加治疗人次提成，或按自费项目结算。谈 Offer 时把固定月薪、绩效计提口径、门诊量或治疗人次、夜班与驻场补贴分列，再问清试用期与考核周期。\n\n如果目标是编制内岗位，还要看公告写的是哪一类岗位、有没有对应的职称序列；合同制岗位则要问清合同期限与续签条件。行业均值只能当背景，不能当谈判依据。",
      "certs": [
        {
          "name": "中医类别医师资格与执业注册",
          "officialScope": "《医师法》要求医师经注册后按注册的执业地点、类别和范围执业；《中医药法》规定中医医师资格的取得方式。",
          "workplaceBoundary": "资格与注册范围决定能不能做针刺；机构的科室设置与备案科目另有约束，有证不等于可以在任何场所开展任何中医技术。",
          "verificationTips": "在医师执业注册信息查询中核对本人注册信息，再看目标机构公告对科室与岗位的要求。",
          "officialLinks": [
            {
              "label": "医师法：注册与执业范围条款",
              "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992842.html",
              "note": "第十三、十四条：注册与按注册范围执业。"
            },
            {
              "label": "中华人民共和国中医药法",
              "href": "https://ypjg.ln.gov.cn/ypjg/ztzl/ypyfcxxxfw/zcfgzq/flfg/2026071920371740720/index.shtml",
              "note": "中医医师资格与执业范围相关条款。"
            }
          ]
        },
        {
          "name": "中医（专长）医师资格考核",
          "officialScope": "按《中医医术确有专长人员医师资格考核注册管理暂行办法》，经考核取得资格后按核准范围执业。",
          "workplaceBoundary": "考核内容与核准范围绑定，跨省执业另有规定；不能据此扩展到未核准的技术。",
          "verificationTips": "看省级卫生健康部门当年考核公告与本人核准范围，别只看机构宣传。",
          "officialLinks": [
            {
              "label": "中医医术确有专长人员医师资格考核注册管理暂行办法",
              "href": "https://www.nhc.gov.cn/wjw/c100221/202201/5912c6fa2690485a935edbb7fab58d4e/files/6ee6f782be0b48aa81e707706785eaea.pdf",
              "note": "考核、注册与核准范围。"
            },
            {
              "label": "北京市中医医术确有专长人员考核注册实施细则",
              "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2024/202405/t20240514_3681540.html",
              "note": "地方实施口径示例，其他省份按当地规定核。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "谈薪之前先问清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "岗位性质",
          "question": "这个岗位是编制内、合同制还是劳务派遣？合同覆盖几个月，试用期怎么算？"
        },
        {
          "label": "绩效口径",
          "question": "绩效按门诊量、治疗人次还是科室收入计提？计提基数含不含自费项目？"
        },
        {
          "label": "资格要求",
          "question": "公告要求的资格与注册类别具体是哪一类？院内授权范围到哪里？"
        }
      ]
    },
    "checklist": {
      "title": "用两栏清单判断你愿意练什么、能接受什么",
      "summary": "技能与工作条件分开勾。愿意做医疗判断的人，也可以要求机构给足复诊时间；喜欢训练设计的人，不必接受所有体力辅助工作。",
      "skillsHeading": "我想练的技能",
      "skillsOptions": [
        {
          "id": "explain-treatment",
          "track": "roleA",
          "label": "把一次治疗讲成患者能复述的话",
          "summary": "愿意用患者听得懂的句子说明这次做什么、观察到什么、什么时候要回来。",
          "interviewQuestions": [
            "初诊沟通一般给多长时间？有没有固定的话术或告知模板？"
          ]
        },
        {
          "id": "decide-stop",
          "track": "roleA",
          "label": "在范围内判断“今天不做”",
          "summary": "愿意为停止或转诊承担判断责任，并把理由写进记录。",
          "interviewQuestions": [
            "遇到患者坚持要做但你认为不适合，科室的处理流程是什么？"
          ]
        },
        {
          "id": "measure-function",
          "track": "roleB",
          "label": "用数字讲清功能进步",
          "summary": "愿意每次治疗前测同一组指标，让进步可比较而不是凭感觉。",
          "interviewQuestions": [
            "科室有没有统一的评估表和复测节点？新人由谁带教评第一次？"
          ]
        },
        {
          "id": "home-program",
          "track": "roleB",
          "label": "把家庭训练写成可执行清单",
          "summary": "愿意把动作、次数和禁忌写清楚，下次逐条核对执行情况。",
          "interviewQuestions": [
            "家庭训练的执行情况记在哪里？没做时怎么调整计划？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "course-rhythm",
          "track": "roleA",
          "label": "疗程式复诊与期待管理",
          "summary": "能接受同一批患者反复复诊，也要反复解释疗程与边界。",
          "interviewQuestions": [
            "平均一个疗程几次复诊？患者流失或中途停药时谁跟进？"
          ]
        },
        {
          "id": "clinic-pace",
          "track": "roleA",
          "label": "门诊节奏与文书",
          "summary": "能接受按预约时段连排，并在每诊次后完成记录。",
          "interviewQuestions": [
            "每半天排多少号？记录是在诊间写还是下班补？"
          ]
        },
        {
          "id": "physical-assist",
          "track": "roleB",
          "label": "体力辅助与站立工作",
          "summary": "能接受扶抱、转移与长时间站立示范，也要注意自身防护。",
          "interviewQuestions": [
            "一位治疗师同时带几位患者？有没有转移辅助设备？"
          ]
        },
        {
          "id": "slow-progress",
          "track": "roleB",
          "label": "长期个案与缓慢进步",
          "summary": "能接受几个月才看到一点变化，并把这种节奏讲给患者听。",
          "interviewQuestions": [
            "长期个案占多少？进步停滞时科室怎么复盘方案？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一位复诊患者举例：谁做的判断、记录写在哪、出问题时谁复核？"
      ],
      "crossTrackNote": "两栏分属不同岗位也有用。用具体机构的首份交付、复诊节奏与签字权限，判断这个岗位是否同时满足你的技能兴趣和工作条件。",
      "offlinePrintHint": "打印后用两种记号分别勾选技能与条件，再记下雇主给出的文件名称或实例。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：同一张复诊卡，两种写法",
      "summary": "任选一轨，按下面的摘录写一份复诊记录。全程纸面，不需要任何设备。",
      "publicLinksHeading": "可查的公开原件：",
      "publicLinks": [
        {
          "label": "中华人民共和国医师法（北京市卫生健康委转载）",
          "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992842.html",
          "note": "第十三、十四条：注册与执业范围。"
        },
        {
          "label": "O*NET 29-1291.00 针灸师任务条目",
          "href": "https://www.onetonline.org/link/details/29-1291.00",
          "note": "用于对照职责，不代表中国大陆准入。"
        }
      ],
      "factSummaryHeading": "原件口径与模拟数据：",
      "taskA": {
        "title": "针灸轨 · 两份记录核对卡",
        "instruction": "写两份记录的已知内容、时间缺项、患者自述与待核项，将核对卡交接诊医师。"
      },
      "taskB": {
        "title": "康复轨 · 观察交班单",
        "instruction": "写题面基线、当日可核观察、未做或缺时间的项目，列出交班对象和目前记录状态。"
      },
      "rubricTitle": "对照样答",
      "rubricHeading": "每轨三项",
      "rubricPassRule": "两项共用加所选一轨，逐条核对。",
      "rubricItems": [
        "共用一｜写清记录时间，并把患者自述与待核项分开。",
        "共用二｜不把头晕归因于针刺或训练，写明原因未明。",
        "针灸轨｜分列针灸记录与自述，写明核对卡交接诊医师。",
        "康复轨｜注明已有活动度、负重未测，交接诊医师复核记录。"
      ],
      "sampleAnswerALabel": "针灸轨样答：",
      "sampleAnswerA": "今日九时核对：按针灸记录登记留针二十分钟、未记录不适。复健记录另有患者自述头晕约十分钟。两份记录相隔一天，具体看诊与头晕时刻仍待核，原因未知。原文留在各自栏目，将核对卡交接诊医师复核。",
      "sampleAnswerBLabel": "康复轨样答：",
      "sampleAnswerB": "今日九时核对：活动度 0–95 度，与上周持平。疼痛 4/10 和头晕约十分钟是自述。负重未测试，确切时点与原因待核。把数值和缺项交接诊医师，交班单状态待复核，显示已记录事项及未完成栏位。",
      "showPublicLinkNotes": true,
      "factSummary": "原件口径。 医师须按注册的执业地点、类别和范围执业。\n\n模拟数据。 患者 62 岁，膝关节术后第 6 周。上周针刺 2 次，本周训练 2 次。今日自诉训练后膝前痛 4 分（0–10），活动度 0–95 度，与上周持平，负重测试未做。针刺记录写“留针 20 分钟，无不适”，训练记录写“患者诉加针后头晕约十分钟”，两次记录相隔一天，原记录的具体日期和时刻未提供。今天九时为模拟资料核对时间。两轨均把纸面结果交接诊医师复核。"
    },
    "tools": {
      "title": "从你卡住的那一步选一个入口",
      "summary": "先圈出你正在看的那份招聘说明。卡在兴趣、工作条件、岗位任务还是行动记录，四个入口各解决一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "手动选针灸相关职位和另一个康复类职业，逐项看任务与工作环境。",
          "purposeHint": "两份招聘都写着“康复”，却分不清谁做判断、谁做训练时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把面试要问的签字权限、复测节点和带教安排写成一页清单。",
          "purposeHint": "试做之后想追问机构的具体流程，但怕现场问漏。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意长期做哪类活动：与人沟通、分析判断，还是动手操作。",
          "purposeHint": "还没定方向，只知道不想纯坐办公室时先做这一项。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的排班、体力负荷与患者沟通强度。",
          "purposeHint": "两个方向都不排斥，但想知道自己受不受得了门诊节奏或体力辅助。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "针灸师",
          "href": "/zh/career/jobs/acupuncturists"
        },
        {
          "label": "物理治疗师",
          "href": "/zh/career/jobs/physical-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "针灸师和物理治疗师怎么选？",
        "answer": "先看你想要哪一种责任。愿意为“这次做不做、做几次”承担医疗判断，并接受注册范围的约束，就看针灸方向；更想用测量、目标与训练量推动功能变化，就看康复治疗方向。两个岗位都可能出现在同一间康复门诊，但签字的人不同，用首份交付物就能分辨。"
      },
      {
        "id": "cn-license",
        "question": "在中国大陆做针灸，需要什么资格？",
        "answer": "核心是中医类别医师资格与执业注册。《医师法》要求按注册的执业地点、类别和范围执业，《中医药法》规定中医医师资格的取得方式。另有中医医术确有专长的考核注册路径，核准范围与考核内容绑定，不能随意扩展。机构的科室设置和备案科目是第二道约束。"
      },
      {
        "id": "cn-pt-entry",
        "question": "物理治疗师在中国大陆怎么入行？",
        "answer": "公开职业资料没有给出与该职业一一对应的注册路径，招聘要求由用人单位公告决定。实际投递时逐条核对公告写的专业、学历、是否需要相关专业技术资格，以及院内授权到什么程度。看到“康复治疗师”岗名时，先确认它对应哪一类岗位与职称序列，再判断与你的学历是否匹配。"
      },
      {
        "id": "pay",
        "question": "两个职业的工资能直接比吗？",
        "answer": "公开统计只到行业层：2025 年城镇非私营单位“卫生和社会工作”年平均 146,266 元，私营 75,631 元，都没有单列这两个职业。所以能比的是行业背景，不能比岗位收入。比较聘书时，分别核对岗位等级、绩效条款、诊次与自费项目是否影响计酬。谈的时候把固定月薪、绩效基数、补贴和合同期分列，再问考核周期。\n\n同城同级比较，把门诊底薪和保证诊次折成年额；按次奖金、取消、进修及自付器材分开。诊疗方案的记录与审核可作为定级证据。若实际工作仅排号和录入，难以积累这些职责。"
      },
      {
        "id": "records",
        "question": "复诊记录为什么两边写法差这么多？",
        "answer": "因为要回答的问题不同。针灸侧要留的是这次判断的依据：主诉、取穴、留针时间、即时反应和复查条件；康复侧要留的是可比较的功能数据：活动度、肌力、疼痛评分和目标完成度。前者服务于医疗决策的追溯，后者服务于训练方案的调整，硬套同一张表会丢信息。"
      },
      {
        "id": "automation",
        "question": "2026 年，软件或 AI 能替这两个岗位做哪些事？",
        "answer": "规则清楚、结果可复核的环节最容易被工具接手：按模板整理病史、生成记录草稿、把评估数据画成趋势、提醒复诊时间。不能接手的是当场判断：针刺要不要继续、训练量加不加、出现异常时先停哪一项。这类判断依赖现场观察和资格授权，工具只能提供草稿，签字仍由人完成，也没有证据支持用某个百分比描述替代程度。"
      },
      {
        "id": "switch",
        "question": "从其中一个方向转到另一个，哪些经历能带走？",
        "answer": "解剖与病理基础、问诊沟通、疼痛评估、病历书写和患者教育都可以迁移。带不走的是权限：针灸侧需要医师资格与注册，康复侧的岗位授权也要重新核。转向前先做一件事——用目标岗位的真实评估表做一次纸面记录，看自己是否愿意长期写这类表格。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-licensure",
        "title": "中国大陆资格、注册与执业范围",
        "links": [
          {
            "label": "中华人民共和国医师法（北京市卫生健康委转载）",
            "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992842.html",
            "note": "第十三、十四条：注册与按注册的执业地点、类别、范围执业。"
          },
          {
            "label": "中华人民共和国中医药法",
            "href": "https://ypjg.ln.gov.cn/ypjg/ztzl/ypyfcxxxfw/zcfgzq/flfg/2026071920371740720/index.shtml",
            "note": "中医医师资格及对应登记的执业范围。"
          },
          {
            "label": "中医医术确有专长人员医师资格考核注册管理暂行办法",
            "href": "https://www.nhc.gov.cn/wjw/c100221/202201/5912c6fa2690485a935edbb7fab58d4e/files/6ee6f782be0b48aa81e707706785eaea.pdf",
            "note": "专长资格、核准范围及跨省管理。"
          },
          {
            "label": "中医诊所备案管理暂行办法",
            "href": "https://www.nhc.gov.cn/wjw/c100221/202201/ae1fa198f00e424a873a13b3818c21c8/files/%E4%B8%AD%E5%8C%BB%E8%AF%8A%E6%89%80%E5%A4%87%E6%A1%88%E7%AE%A1%E7%90%86%E6%9A%82%E8%A1%8C%E5%8A%9E%E6%B3%95.pdf",
            "note": "诊所按备案科目和技术开展业务，机构层面的第二道约束。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计口径",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "表 2 与表 5：卫生和社会工作行业，非私营 146,266 元、私营 75,631 元，税前年平均，未单列本两职业。"
          },
          {
            "label": "国家统计局｜2025 年城镇单位工资数据解读",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "说明统计范围与可比口径，用于判断行业均值能否替代岗位工资。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜Acupuncturists 29-1291.00",
            "href": "https://www.onetonline.org/link/details/29-1291.00",
            "note": "美国职业任务条目，用于对照职责；不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜Physical Therapists 29-1123.00",
            "href": "https://www.onetonline.org/link/details/29-1123.00",
            "note": "美国职业任务条目，用于对照功能评估与训练职责。"
          },
          {
            "label": "BLS｜Occupational Employment and Wage Statistics 数据表",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "美国 OEWS 调查入口，仅作方法参考，不能套用为中国大陆工资。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "acupuncturists-vs-physical-therapists",
    "locale": "en",
    "title": "Acupuncturists vs. Physical Therapists: Who Decides Whether the Next Visit Happens",
    "shortTitle": "Acupuncturists vs. Physical Therapists",
    "description": "One clinician decides whether a needling course continues; the other decides how much load a rehab plan adds. A comparison of scope, documentation, licensure routes and the 2025 wage bands behind both roles.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Walk into a rehab suite after knee surgery and two people write in the same chart. The acupuncturist records what happened during needling and whether the course continues; the physical therapist records baseline function, the load added this week and what gets retested. If you want to own the decision to stop a treatment, look at the licensed-clinician route. If you want to own progression of load and function, look at the PT route. Both jobs look similar on a clinic schedule and are legally different underneath.",
      "roleA": {
        "badgeTitle": "Acupuncturist",
        "riasecLabel": "Holland top 3 SIR",
        "aliases": "Federal postings title the role clinical acupuncturist, as in the Veterans Health Administration team in Stockton; solo practitioners usually run an owner-operated clinic and carry the office costs.",
        "keywords": "intake, needling plan, treatment response, course length"
      },
      "roleB": {
        "badgeTitle": "Physical therapist",
        "riasecLabel": "Holland top 3 SIR",
        "aliases": "Postings split between outpatient rehab staff, hospital inpatient coverage and home health visits; the same title can hide very different caseloads and schedules, so ask for the daily patient count.",
        "keywords": "functional testing, goal setting, load progression, retest"
      },
      "interviewBoundaryTitle": "Two questions that separate the roles in an interview",
      "interviewBoundaryQuestions": [
        "If I decide a session should stop, do I sign that decision, or does a supervising clinician sign it?",
        "At handoff, am I filing a treatment note, a functional assessment, or both, and who reviews each?",
        "Does this position require an active state license in the state where I will actually treat patients?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SIR and SIR. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One follow-up visit, two signatures",
      "summary": "Follow one post-surgical patient through a shared chart. One track decides whether today's needling happens; the other decides how much load the knee tolerates this week. The tracks meet in the same record and diverge at the signature line.",
      "ariaLabel": "How acupuncture and physical therapy divide a single follow-up visit",
      "leftZoneTitle": "Acupuncturist track",
      "leftSteps": [
        {
          "title": "Screen the intake",
          "detail": "History, current response and anything that argues for stopping"
        },
        {
          "title": "Set today's plan",
          "detail": "Points, retention time, observation window within state scope"
        },
        {
          "title": "Document and hand off",
          "detail": "Response, open questions, conditions for the next visit"
        }
      ],
      "centerZoneTitle": "The shared chart",
      "upperBridge": {
        "title": "Return the response log",
        "line1": "Adverse response, if any",
        "line2": "Post-session pain and adherence"
      },
      "lowerBridge": {
        "title": "Hand over the baseline",
        "line1": "Range of motion and precautions",
        "line2": "What the patient tolerated"
      },
      "rightZoneTitle": "Physical therapist track",
      "rightSteps": [
        {
          "title": "Test function",
          "detail": "Range of motion, strength, gait, a repeatable baseline"
        },
        {
          "title": "Set load and goals",
          "detail": "This week's target, sets and reps, home program"
        },
        {
          "title": "Retest and adjust",
          "detail": "Progress or hold, with the unmet item named"
        }
      ]
    },
    "matrix": {
      "title": "Eight differences that change the decision",
      "summary": "Both roles appear on a rehab schedule. One carries a treatment decision inside a licensed scope; the other carries progression of load and function. Rows below compare decision rights, records, deliverables, rhythm, physical load, entry routes, tools and the friction people underestimate.",
      "roleAColumn": "Acupuncturist",
      "roleBColumn": "Physical therapist",
      "expandButtonLabel": "Show 3 more: How entry is verified, Tools and 2026 automation, The friction nobody warns you about",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "decision",
          "dimension": "Who decides this visit",
          "roleA": "Whether to needle today, how long the course runs and when to stop sit with the licensed practitioner, bounded by state scope and any referral requirement.",
          "roleB": "Load, goals and progression belong to the PT's clinical judgment; questions about surgery, medication or imaging go back to the physician.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "What the note actually holds",
          "roleA": "Chief complaint, points and technique, retention time, immediate response, and the conditions that would end the course.",
          "roleB": "Range of motion, strength, gait, pain rating, goal attainment and whether the home program was performed.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What the patient leaves with",
          "roleA": "A treatment record that traces the decision, plus aftercare instructions the patient can repeat back.",
          "roleB": "An assessment plus a movement prescription the patient performs without equipment at home.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Schedule and setting",
          "roleA": "Booked appointments, short sessions, intervals set by the course; some hospital consults happen bedside.",
          "roleB": "Per-visit outpatient slots or daily inpatient sessions, with retesting built into the episode of care.",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "Physical and emotional load",
          "roleA": "Fine hand work with sustained standing; much of the strain is managing expectations about a slow, cumulative process.",
          "roleB": "Transfers, guarding and demonstration mean real physical demand, plus explaining why progress stalled.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is verified",
          "roleA": "State licensure plus national certification in most markets; California runs its own licensing exam, and New York separates a license from current registration.",
          "roleB": "State licensure through the state board, from an accredited program; requirements vary, so confirm with the board that will license you.",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "Tools and 2026 automation",
          "roleA": "Scheduling, charting templates and records access. Ambient documentation tools can draft a note from an authorized encounter; the practitioner still confirms it.",
          "roleB": "Goniometers, strength testing, gait observation and exercise equipment. Software can propose a program; whether to add load is read off the patient that day.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "The friction nobody warns you about",
          "roleA": "Patients arrive expecting a cure-all and need a clear explanation of what a course can and cannot do.",
          "roleB": "Non-adherence gets recorded as treatment failure, and the therapist absorbs that attribution.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The chart says dizziness after needling. Who signs next?",
      "summary": "A paper scenario: one post-surgical patient receives both needling and rehab in the same clinic. Two notes were written a day apart. It is unclear whether they refer to the same event, so compare them for the mock handoff.",
      "triggerLabel": "Two notes, with the times still to check: ",
      "triggerBody": "The acupuncture note reads '20 minutes retention, no adverse response.' The therapy note reads 'patient reports about ten minutes of dizziness after needling and would not load at the therapy visit.' The notes were written a day apart; the patient cannot place the timing.",
      "triggerCaveat": "People, times and values are a paper exercise for handoff practice. Nothing here is medical advice or a description of a real clinic's protocol.",
      "rows": [
        {
          "stage": "Establish what is known",
          "roleLabel": "Acupuncturist",
          "tone": "roleA",
          "verifiedFacts": "The acupuncture note gives the retention time and recorded response. The other note reports dizziness in the patient’s own account.",
          "openGaps": "The original dates and times are absent. The notes may refer to different visits.",
          "actionAndApproval": "Keep the same-day observation separate from the patient report. Flag the reported time as unverified and send the handoff to the designated treating physician."
        },
        {
          "stage": "Assess tolerance",
          "roleLabel": "Physical therapist (PT)",
          "tone": "roleB",
          "verifiedFacts": "Loading was not tested today; range of motion is unchanged from last week; the patient declines to bear weight.",
          "openGaps": "The cause of the dizziness is unknown, so it cannot be attributed to needling or to exercise.",
          "actionAndApproval": "Record that the loading test was not performed and that the cause remains unknown. Send the handoff to the designated treating physician."
        },
        {
          "stage": "Reconcile and sign",
          "roleLabel": "Treating physician (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The notes describe the same patient. It is unclear whether they refer to the same visit.",
          "openGaps": "Vitals and medication changes for the day are missing from the record.",
          "actionAndApproval": "The assigned physician reviews the times and missing entries in this scenario. Each clinician signs their own handoff note and keeps unverified observations marked as such."
        }
      ],
      "recoveryAcceptanceTitle": "When the handoff record can be updated",
      "recoveryAcceptanceCriteria": "Align the timestamps and complete the same-day observation before the assigned physician confirms the updated handoff. Keep any unresolved cause labeled as unverified.",
      "defenseLayerNote": "One patient can receive both treatments in one afternoon, but accountability does not merge. Who may perform, who may stop and who signs follow each license and each organization's delegated authority."
    },
    "payAndCerts": {
      "title": "Wage bands and licenses: read the percentile before the average",
      "summary": "Both occupations are measured by the same federal survey in the same period, which makes the comparison legitimate. It also shows something the averages hide: the physical therapy 10th percentile is above the acupuncture median.",
      "salaryHeading": "Five wage bands, one overlap worth noticing",
      "salaryBody": "May 2025 OEWS data put acupuncturists at a median of $76,040 and physical therapists at $102,760. The bands overlap in a way worth pausing on: the 10th percentile for physical therapists, $77,140, is already above the acupuncture median. At the tenth percentile an acupuncturist earns $38,830; at the twenty-fifth, $55,380. The top of the acupuncture distribution runs higher than the therapy top at the 90th percentile, $161,470 against $135,140. The survey does not show which job duties explain that percentile, and it excludes self-employment.\n\nIndustry rows describe estimates by employer setting. Acupuncturists in offices of physicians have a $186,300 median, in outpatient care centers $119,750, in hospitals $108,070, and in offices of other health practitioners $66,300. Physical therapists range from $114,740 in home health and $110,460 in nursing and residential care to $106,800 in hospitals and $97,160 in therapist offices. These are industry medians for the occupation, not offers; the survey covers wage and salary workers rather than total compensation. The annual 75th percentile for Acupuncturists is $102,280. The annual 25th and 75th percentiles for Physical Therapists are $86,160 and $121,160, respectively.\n\nCompare employment terms separately from a decision to open a practice. A staff offer can have guaranteed hours, an hourly or salary rate and benefits. A per-visit arrangement instead depends on the written rate and cancellation policy. In a self-owned practice, compare projected receipts with rent, staffing and unpaid administrative time. Those receipts are outside the employee wage survey.",
      "certs": [
        {
          "name": "State acupuncture license",
          "officialScope": "Licensure is granted by state boards; California administers its own licensing examination, and New York issues a license plus a separate registration that must stay current.",
          "workplaceBoundary": "A license covers treatment within that state's scope. It does not transfer automatically, and a national certification alone does not authorize practice.",
          "verificationTips": "Check the license through the state board's public lookup, then read the posting for anything the employer adds, such as current board certification.",
          "officialLinks": [
            {
              "label": "California Acupuncture Board: licensing examination",
              "href": "https://www.acupuncture.ca.gov/students/exam_require.shtml",
              "note": "State exam and separate California requirements."
            },
            {
              "label": "New York acupuncture license requirements",
              "href": "https://www.op.nysed.gov/professions/acupuncture/license-requirements",
              "note": "License and registration are distinct; verify both."
            }
          ]
        },
        {
          "name": "State physical therapy license",
          "officialScope": "Physical therapists practice under state licensure obtained through the state board after completing an accredited program.",
          "workplaceBoundary": "Scope, supervision rules and direct-access conditions differ by state; a license in one state does not authorize practice in another.",
          "verificationTips": "Confirm the license type the posting requires and check the board record for the state where you will treat, not where the employer is headquartered.",
          "officialLinks": [
            {
              "label": "O*NET: Physical Therapists, licensure and credentials",
              "href": "https://www.onetonline.org/link/details/29-1123.00",
              "note": "Occupation profile listing licensure as an entry requirement; the issuing board is named in each state's rules."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Three items to settle before the salary conversation",
      "interviewChecklistQuestions": [
        {
          "label": "Pay structure",
          "question": "Is this salary, hourly, or per treatment? What is the guaranteed monthly figure, and which bonus has actually been paid out in the last two cycles?"
        },
        {
          "label": "Caseload and documentation",
          "question": "How many patients per day, and is documentation time inside the schedule or added on top of it?"
        },
        {
          "label": "License and supervision",
          "question": "Which state license does the role require, and who signs when I decide a session should stop?"
        }
      ]
    },
    "checklist": {
      "title": "Separate what you want to practice from what you can tolerate",
      "summary": "Skills and conditions are checked independently. Wanting clinical authority does not oblige you to accept a schedule with no documentation time, and enjoying exercise design does not mean accepting every transfer-heavy caseload.",
      "skillsHeading": "Skills I want to build",
      "skillsOptions": [
        {
          "id": "explain-course",
          "track": "roleA",
          "label": "Explaining a course of treatment in plain words",
          "summary": "Translating what this session does and what would make you stop into language a patient can repeat at home.",
          "interviewQuestions": [
            "How long is a new-patient consult, and is there a standard consent conversation?"
          ]
        },
        {
          "id": "stop-decision",
          "track": "roleA",
          "label": "Deciding not to treat today",
          "summary": "Being willing to own a stop decision and record the reasoning rather than deferring to the patient's preference.",
          "interviewQuestions": [
            "When a patient insists on treatment you consider inappropriate, what does the clinic's escalation path look like?"
          ]
        },
        {
          "id": "measure-function",
          "track": "roleB",
          "label": "Making progress measurable",
          "summary": "Testing the same measures each visit so improvement is a number rather than an impression.",
          "interviewQuestions": [
            "Is there a standard assessment battery, and who supervises a new hire's first evaluation?"
          ]
        },
        {
          "id": "home-program",
          "track": "roleB",
          "label": "Writing a home program people actually do",
          "summary": "Specifying dose, position and precautions, then reviewing adherence item by item next visit.",
          "interviewQuestions": [
            "Where is adherence recorded, and what changes when a patient has not done the program?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work in",
      "conditionsOptions": [
        {
          "id": "course-rhythm",
          "track": "roleA",
          "label": "Repeat visits and expectation management",
          "summary": "Seeing the same patients across a course, and re-explaining the limits each time.",
          "interviewQuestions": [
            "How many visits does a typical course run, and who follows up when a patient drops out?"
          ]
        },
        {
          "id": "clinic-pace",
          "track": "roleA",
          "label": "Booked slots with charting between them",
          "summary": "Working a full appointment column and finishing notes the same day.",
          "interviewQuestions": [
            "How many patients per half day, and is charting done between visits or after close?"
          ]
        },
        {
          "id": "physical-assist",
          "track": "roleB",
          "label": "Hands-on transfers and standing work",
          "summary": "Guarding, lifting and demonstrating for hours, with attention to your own body mechanics.",
          "interviewQuestions": [
            "How many patients are on the floor per therapist, and is lift equipment available?"
          ]
        },
        {
          "id": "slow-progress",
          "track": "roleB",
          "label": "Long episodes with slow gains",
          "summary": "Accepting that some patients improve over months and saying so plainly.",
          "interviewQuestions": [
            "What share of the caseload is long-term, and how does the team review a plateau?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Walk me through the last patient whose plan changed: who made the call, where it was recorded, and who reviewed it?"
      ],
      "crossTrackNote": "The two columns also work across roles. Use the first deliverable, the visit rhythm and the signature authority of a specific employer to test whether the job fits both your skills and your conditions.",
      "offlinePrintHint": "Print this page, mark skills and conditions with two different symbols, then write down the document name or example the employer gave you."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: one chart, two notes",
      "summary": "Pick one track and write the note from the supplied excerpt. Paper only; no software needed.",
      "publicLinksHeading": "Public sources you can check: ",
      "publicLinks": [
        {
          "label": "BLS OEWS: how percentiles are defined",
          "href": "https://www.bls.gov/oes/oes_perc.htm",
          "note": "Read this before quoting any wage band."
        },
        {
          "label": "O*NET: Acupuncturists task statements",
          "href": "https://www.onetonline.org/link/details/29-1291.00",
          "note": "For comparing duties, not for state scope rules."
        }
      ],
      "factSummaryHeading": "Source wording and simulated data: ",
      "taskA": {
        "title": "Acupuncture track: record reconciliation",
        "instruction": "Record the time of this review, the two accounts, the missing timing and their status. Separate the patient report from documented observations. Name the designated treating physician receiving the reconciliation note."
      },
      "taskB": {
        "title": "Therapy track: observation handoff",
        "instruction": "Record the baseline and documented observation. Identify the unperformed check and missing time. Send the handoff to the treating physician named in the scenario."
      },
      "rubricTitle": "Compare against the samples",
      "rubricHeading": "Two shared items plus one per track",
      "rubricPassRule": "Meet the two shared checks and the one check for your chosen track.",
      "rubricItems": [
        "Shared one: the note is timestamped and separates patient report from verified findings.",
        "Shared two: dizziness is not attributed to either treatment; the cause is marked unknown.",
        "Acupuncture track: separates both records and names the treating physician who receives the note.",
        "Therapy track: distinguishes the range-of-motion record from the unperformed loading check and names the treating physician as the handoff recipient."
      ],
      "sampleAnswerALabel": "Acupuncture track sample: ",
      "sampleAnswerA": "At the 09:00 simulated review, the acupuncture note records twenty minutes and no adverse response. The therapy note contains a patient report of about ten minutes of dizziness. The dates and exact symptom timing are pending. Neither note establishes cause. Keep both original entries separate, save the reconciliation as pending review, and send it to the treating physician.",
      "sampleAnswerBLabel": "Therapy track sample: ",
      "sampleAnswerB": "At the 09:00 simulated review, range of motion is recorded as unchanged at 0–95 degrees. Pain four out of ten and about ten minutes of dizziness are patient reports. The loading check was not performed. The symptom time and cause remain unverified. Send these facts and missing entries to the treating physician and record the handoff as awaiting review.",
      "showPublicLinkNotes": true,
      "factSummary": "Source wording. A license authorizes treatment only within the issuing state's scope.\n\nSimulated data. Patient, 62, week six after knee surgery. Two needling sessions last week, two therapy sessions this week. Today: anterior knee pain 4/10 after exercise, range of motion 0-95 degrees, unchanged from last week, loading not tested. The acupuncture note says 20 minutes retention with no adverse response. The therapy note says the patient reported about ten minutes of dizziness after needling. The notes are one day apart; their dates and times were not supplied. The simulated review starts at 09:00 today. Both notes go to the treating physician for record review. Open questions remain in the pending fields."
    },
    "tools": {
      "title": "Start where you are actually stuck",
      "summary": "Circle the sentence in the job posting you cannot answer. Interest, working conditions, task overlap and next actions each have a separate entry point.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Career comparison tool",
          "description": "Pick an acupuncture role and a rehab role, then compare duties and settings side by side.",
          "purposeHint": "Use when two postings both say rehab and you cannot tell who holds the treatment decision.",
          "ctaLabel": "Choose two roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Capture next steps",
          "meta": "Action log",
          "tone": "accent",
          "title": "Career exploration worksheet",
          "description": "Turn signature authority, retest intervals and supervision into a one-page question list.",
          "purposeHint": "Use after the exercise, before an interview you do not want to leave half-asked.",
          "ctaLabel": "Open the worksheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Holland career interest test",
          "description": "See whether you prefer people-facing conversation, analysis, or hands-on work across a career.",
          "purposeHint": "Use first when the only thing you know is that a desk job is not the answer.",
          "ctaLabel": "Explore interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check conditions",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Career planning and work style test",
          "description": "Map the schedules, physical demands and patient-contact intensity you can sustain.",
          "purposeHint": "Use when both directions appeal and you need to test the daily grind, not the title.",
          "ctaLabel": "Check work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Role profiles",
      "profileLinks": [
        {
          "label": "Acupuncturists",
          "href": "/en/career/jobs/acupuncturists"
        },
        {
          "label": "Physical therapists",
          "href": "/en/career/jobs/physical-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between acupuncture and physical therapy?",
        "answer": "Decide which decision you want to own. If you want to judge whether a treatment course continues, and you accept the licensing burden that comes with it, the acupuncture route fits. If you want to test function and progress load, the PT route fits. Both can work in the same building on the same patient, so ask each employer what the first independent deliverable is."
      },
      {
        "id": "license",
        "question": "Do I need a separate license in every state?",
        "answer": "Yes for both occupations. Acupuncture licensure runs through state boards; California administers its own exam and New York keeps a license and a registration as separate items. Physical therapists are licensed by the board in the state where they treat, and direct-access and supervision rules vary. A national certification is not a substitute for the state credential."
      },
      {
        "id": "pay",
        "question": "How does the physical therapy 10th percentile compare with the acupuncture median?",
        "answer": "The lower end of one national distribution can be above the other occupation’s middle, while the upper ends still overlap. For comparable roles in the same metro, annualize guaranteed pay and paid hours. Review shift or visit incentives, benefits and cancellation terms separately. Ask whether the grade changes when you take on independent documentation, complex cases or supervisory review. If a role consists largely of appointment turnover without access to review or training, check how you would make progress toward the level you want. Deduct unreimbursed costs and avoid counting unguaranteed visits at full capacity."
      },
      {
        "id": "ownership",
        "question": "Does owning a practice change the math?",
        "answer": "It changes what the number means. An owner's revenue is not a wage: rent, scheduling staff, malpractice coverage, equipment and unpaid administrative hours come out of it, and slow weeks are absorbed personally. Before comparing an ownership offer with a staff salary, subtract those costs and the hours you would not bill, then compare what is left per month."
      },
      {
        "id": "documents",
        "question": "Why are the two notes so different if the patient is the same?",
        "answer": "Each note answers a different question. The acupuncture record has to justify a clinical decision, so it carries points, retention, response and stop conditions. The therapy record has to justify a load decision, so it carries range of motion, strength, pain and goal attainment. Forcing both into one template loses the information that would let another clinician review the call."
      },
      {
        "id": "automation",
        "question": "What can software actually take over in 2026?",
        "answer": "Documentation drafting, scheduling, and turning assessment numbers into a trend line are the realistic candidates; ambient note tools exist and are marketed for clinical settings. They do not decide whether to needle today or whether to add load, and no study here supports attaching a replacement percentage to either job. The practitioner still verifies and signs, and privacy rules still constrain who may use the tool."
      },
      {
        "id": "transfer",
        "question": "What transfers if I switch directions?",
        "answer": "Anatomy, pain assessment, patient communication and charting discipline carry over. Authority does not: the acupuncture route needs the clinical license, and the therapy route needs its own state license and employer credentialing. A cheap test before switching is to complete one paper note using the target role's real form and see whether you would want to write it daily."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage-data",
        "title": "Federal wage data used on this page",
        "links": [
          {
            "label": "BLS OEWS: acupuncturists median annual wage",
            "href": "https://data.bls.gov/timeseries/OEUN000000000000029129113",
            "note": "May 2025 national estimate, SOC 29-1291; $76,040."
          },
          {
            "label": "BLS OEWS: acupuncturists employment",
            "href": "https://data.bls.gov/timeseries/OEUN000000000000029129101",
            "note": "May 2025 wage and salary employment, 7,830."
          },
          {
            "label": "BLS OEWS: acupuncturists 10th percentile",
            "href": "https://data.bls.gov/timeseries/OEUN000000000000029129111",
            "note": "$38,830; the 25th, 75th and 90th percentile series are linked from the same table."
          },
          {
            "label": "BLS OEWS: full survey tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Source of the physical therapist estimates and industry rows cited here."
          },
          {
            "label": "O*NET table: Acupuncturists (29-1291.00)",
            "href": "https://www.onetonline.org/link/localwages/29-1291.00",
            "note": "United States annual wage row for Acupuncturists, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Physical Therapists (29-1123.00)",
            "href": "https://www.onetonline.org/link/localwages/29-1123.00",
            "note": "United States annual wage row for Physical Therapists, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "projections",
        "title": "Employment projections",
        "links": [
          {
            "label": "BLS occupational projections and characteristics",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025-35 rows: acupuncturists 8.6% growth and about 800 annual openings; physical therapists 11.9% and about 13,400 annual openings."
          },
          {
            "label": "O*NET: Physical Therapists 29-1123.00",
            "href": "https://www.onetonline.org/link/details/29-1123.00",
            "note": "Task and requirement profile; licensure details remain state-specific."
          }
        ]
      },
      {
        "id": "licensure",
        "title": "Licensure and workplace rules",
        "links": [
          {
            "label": "California Acupuncture Board: exam requirements",
            "href": "https://www.acupuncture.ca.gov/students/exam_require.shtml",
            "note": "State-specific exam route; not transferable to other states."
          },
          {
            "label": "New York State: acupuncture license requirements",
            "href": "https://www.op.nysed.gov/professions/acupuncture/license-requirements",
            "note": "License and registration are separate; both must be current."
          },
          {
            "label": "VHA acupuncturist qualification standard",
            "href": "https://department.va.gov/employees/wp-content/uploads/sites/63/2025/09/0601-Acupuncturist.pdf",
            "note": "Federal hiring standard, including licensure and board certification."
          },
          {
            "label": "Stockton acupuncturist vacancy, GS-9 and GS-11",
            "href": "https://www.usajobs.gov/job/894296300",
            "note": "November 2026 interdisciplinary team posting; a single sample, not a market rate."
          },
          {
            "label": "HHS: HIPAA covered entities",
            "href": "https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html?locale=us",
            "note": "Defines which organizations the privacy rules bind, relevant to any documentation tool."
          }
        ]
      }
    ]
  },
  {
    "pairId": "acupuncturists-vs-physical-therapists",
    "locale": "zh-TW",
    "title": "中醫針灸 vs 物理治療師：複診時誰記錄、誰決定繼續",
    "shortTitle": "中醫針灸 vs 物理治療師",
    "description": "同一張複診紀錄上，一邊寫針灸後反應與療程要不要繼續，一邊寫功能基線、訓練量與複測結果。本文比較兩者的執行資格、紀錄對象、簽核權限與院所核薪方式。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "復健科門診裡，同一位膝關節術後的病人，上午做針灸、下午做復健。針灸那一側要寫下這次留針多久、當場有沒有不良反應、療程還要不要排；復健那一側要寫下關節活動度、本週加了多少阻力、下次複測哪一項。在臺灣，針灸屬醫療業務，須由中醫師或受過針灸訓練的西醫師、牙醫師執行；物理治療則須由領有物理治療師證書者執行。兩張紀錄寫在同一份病歷裡，簽名的人不同。",
      "roleA": {
        "badgeTitle": "中醫針灸（中醫師執行）",
        "riasecLabel": "何倫 前三維 SIR",
        "aliases": "中醫院的針灸科、中醫診所的門診職缺多寫「中醫師」，註明需具備中醫師資格；民俗調理相關職缺名稱相近，但不能執行針灸醫療業務。",
        "keywords": "問診、取穴、留針、療程安排"
      },
      "roleB": {
        "badgeTitle": "物理治療師",
        "riasecLabel": "何倫 前三維 SIR",
        "aliases": "醫院復健科、骨科診所與自費物理治療所都會開缺，職稱多為物理治療師；診所端可能同時要求掛照與獨立排療程。",
        "keywords": "功能評估、目標設定、訓練劑量、複測"
      },
      "interviewBoundaryTitle": "面談時先問清楚：誰簽、交哪一份",
      "interviewBoundaryQuestions": [
        "如果我在複診判斷今天不適合做，是我簽核，還是要主治醫師確認？",
        "交班時我留的是治療紀錄、功能評估表，還是兩份都要寫？由誰複核？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SIR 與 SIR。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一次複診，從評估走到誰簽名",
      "summary": "把同一位術後病人的複診拆成兩條線：一條決定今天做不做、劑量怎麼調；一條決定本週訓練加到哪裡、下次測什麼。兩條線在同一份病歷交會，簽核的人不同。",
      "ariaLabel": "中醫針灸與物理治療在同一名複診病人身上的分工與交接",
      "leftZoneTitle": "針灸這一側",
      "leftSteps": [
        {
          "title": "問診與風險辨識",
          "detail": "收主訴、過去病史與這次反應，找出需要暫停或轉診的情況"
        },
        {
          "title": "定這次處置",
          "detail": "在業務範圍內定取穴、留針時間與觀察重點"
        },
        {
          "title": "記錄與交班",
          "detail": "寫下反應、未解問題與下次複診條件"
        }
      ],
      "centerZoneTitle": "同一份病歷",
      "upperBridge": {
        "title": "回報反應紀錄",
        "line1": "治療後不良反應",
        "line2": "訓練後疼痛與配合度"
      },
      "lowerBridge": {
        "title": "交付評估結論",
        "line1": "功能基線與禁忌",
        "line2": "這次可耐受範圍"
      },
      "rightZoneTitle": "物理治療這一側",
      "rightSteps": [
        {
          "title": "功能評估",
          "detail": "測關節活動度、肌力與步態，留下可比的基線"
        },
        {
          "title": "定目標與劑量",
          "detail": "依基線排本週目標、組數與居家運動"
        },
        {
          "title": "複測與調整",
          "detail": "依複測結果加減量，寫出未達標項目"
        }
      ]
    },
    "matrix": {
      "title": "選方向前，把兩條複診線攤開看",
      "summary": "兩者都出現在復健門診，但一個做醫療處置判斷，一個做功能訓練安排。下表依決策、紀錄、交付物、節奏、負荷、資格、工具與摩擦八項對照；文中提到的院所樣本只證明這種分工存在，不代表普遍比例。",
      "roleAColumn": "中醫針灸",
      "roleBColumn": "物理治療師",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "decision",
          "dimension": "這一次誰決定",
          "roleA": "今天要不要針、療程排幾次、何時收尾，由具中醫師資格者在業務範圍內判斷；超出範圍要停止並轉交。",
          "roleB": "訓練劑量、目標與是否進階由物理治療師依功能評估決定；涉及手術、用藥或影像判讀時回到醫師。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄寫的是什麼",
          "roleA": "主訴、取穴與手法、留針時間、當場反應、下次複診條件。",
          "roleB": "關節活動度、肌力、步態、疼痛分數、目標達成度與居家運動執行情形。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物長什麼樣",
          "roleA": "一份能追溯這次判斷的治療紀錄，加上病人帶得走的注意事項。",
          "roleB": "一份功能評估表加運動處方，病人帶走的是自己在家做得到的動作清單。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場域",
          "roleA": "門診按掛號時段排，單次時間短、複診間隔依療程決定；住院另有會診。",
          "roleB": "門診按次排療程，住院按日排；一個療程內要多次複測。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與情緒負荷",
          "roleA": "久站與精細手部操作並存；要處理病人對「調身體」的期待。",
          "roleB": "需要移位、扶持與示範動作，體力消耗直接；進步慢時要說明原因。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "資格怎麼核",
          "roleA": "須具中醫師資格並依規定執行；曾受針灸訓練的西醫師、牙醫師在特定範圍內亦可執行，實際以主管機關說明為準。",
          "roleB": "依物理治療師法須領有物理治療師證書始得執行業務；證書與執業登記是兩件事，換院所或跨縣市要重新辦理，投考前以考選部與地方衛生局現行公告為準。",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "工具與 2026 年的自動化",
          "roleA": "病歷系統、掛號排程、檢驗與影像調閱；文書工具能整理資料，取穴與留針仍由醫師本人判斷。",
          "roleB": "量角器、肌力測試、步態觀察、運動器材與追蹤表；軟體能產出運動處方草稿，劑量加不加仍看當場反應。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最常被低估的摩擦",
          "roleA": "病人期待一次見效，需要反覆說明療程長度與界線。",
          "roleB": "居家運動沒做，進步停滯常被記成療效不佳，治療師要吸收這個歸因。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "病歷寫著「針灸後頭暈」，下一步誰簽",
      "summary": "紙面情境：一位膝關節術後病人在同一家院所接受針灸與復健。兩份紀錄相隔一天，是否指向同一次事件仍待查。兩軌均做紙面核對並交接診醫師。",
      "triggerLabel": "兩份紀錄對不上：",
      "triggerBody": "針灸紀錄寫「留針 20 分鐘，無不適」；復健紀錄寫「病人主訴針灸後頭暈約十分鐘，復健時不敢負重」。兩份紀錄相隔一天，病人自己記不清時間。",
      "triggerCaveat": "人物、時間與數值皆為紙面設定，只用來練習交接，不構成醫療建議，也不代表任何院所的實際流程。",
      "rows": [
        {
          "stage": "先確認事實",
          "roleLabel": "中醫師",
          "tone": "roleA",
          "verifiedFacts": "針灸紀錄載留針二十分鐘及無不適。復健紀錄載病人自述頭暈約十分鐘。",
          "openGaps": "兩份原始紀錄日期與時點未給，不能判斷是否為同一次事件。",
          "actionAndApproval": "把當日觀察與病人自述分開記。自述時間列待查，交本題指定的接診醫師複核。"
        },
        {
          "stage": "評估耐受度",
          "roleLabel": "物理治療師",
          "tone": "roleB",
          "verifiedFacts": "今天沒有做負重測試，關節活動度與上週相同；病人主觀不願負重。",
          "openGaps": "頭暈原因未知，不能推論與針灸或訓練有關。",
          "actionAndApproval": "在交班單記下今天未做負重測試，頭暈原因待查，交本題指定的接診醫師複核。"
        },
        {
          "stage": "合併決定",
          "roleLabel": "接診醫師（模擬）",
          "tone": "roleA",
          "verifiedFacts": "兩份紀錄屬同一位病人，是否為同一次複診尚待查。",
          "openGaps": "缺少當日生命徵象與用藥異動，無法排除其他原因。",
          "actionAndApproval": "由題設接診醫師複核時間與缺漏。各自簽署交班紀錄，保留尚未確認的觀察。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下可以更新交班紀錄",
      "recoveryAcceptanceCriteria": "對齊兩份紀錄時間並補齊當日觀察，再由題設接診醫師確認更新內容。原因未明就保留「待查」。",
      "defenseLayerNote": "同一位病人可能同時接受兩種處置，但責任不能合併：誰能做、誰能停、誰簽名，依各自資格與院所授權分開記錄。"
    },
    "payAndCerts": {
      "title": "核薪與資格：先分清楚統計口徑和職缺口徑",
      "summary": "臺灣勞動部調查在表 3、表 18 都單列物理治療師。現有資料沒有與針灸臨床工作同範圍的職類數字，無法用兩個職業均值推薪差。院所的書面待遇仍須按職責、工時與給付方式比較。",
      "salaryHeading": "院所怎麼算錢，比平均值更能決定你的收入",
      "salaryBody": "勞動部職類別薪資調查有物理治療師職類。表 3 工業及服務業列 114 年 7 月平均經常性薪資 46,928 元，以及 113 年全年薪資所得 66.1 萬元。表 18 醫療保健業的同職類平均為 46,846 元及 66.0 萬元，統計期間與表 3 相同。月薪與全年所得是兩個統計量，不直接互算。\n\n同一份調查中，本頁沒有取得與中醫針灸臨床工作完全同範圍的一對一職類資料。物理治療師場域的平均值無法代表單一診所的開價，也不能拿來推算醫師工作或自行開業的收入。面試時先看固定給付、按次或條件獎勵、實際排班與受僱條件，開業的租金、人事和設備則另算。\n\n談薪水時把本薪、績效基數、掛照費、自費抽成、夜診與假日加給分列，再問試用期與考核週期。勞動部職類別薪資調查提供的是職類層級的參考值，不能直接換算成某家院所的起薪；若招募說明只寫「面議」，就要求對方提供書面計薪方式再比較。",
      "certs": [
        {
          "name": "中醫師資格與執業登記",
          "officialScope": "依醫師法與相關規定，中醫師須經考試及格取得資格並辦理執業登記；針灸屬醫療業務，由中醫師或受過針灸訓練的西醫師、牙醫師執行。",
          "workplaceBoundary": "資格與登記所在地決定可執業的場所；民俗調理業者可從事的範圍與醫療業務不同，不能以調理名義執行針灸。",
          "verificationTips": "向地方衛生局核對執業登記，並確認院所的科別與業務範圍；職缺寫「針灸相關」時，先問清楚是否需要中醫師資格。",
          "officialLinks": [
            {
              "label": "衛生福利部：針灸業務執行範圍說明",
              "href": "https://www.mohw.gov.tw/cp-16-74382-1.html",
              "note": "說明得執行針灸醫療業務的人員資格。"
            },
            {
              "label": "衛生福利部：民俗調理與醫療業務問答",
              "href": "https://www.mohw.gov.tw/dl-98338-43534d73-dd6a-497b-8d10-efcaab0dfe45.html",
              "note": "區分民俗調理服務與針灸醫療業務。"
            }
          ]
        },
        {
          "name": "物理治療師證書",
          "officialScope": "依物理治療師法，物理治療業務須由領有物理治療師證書者執行；證書取得須經國家考試及格。",
          "workplaceBoundary": "證書與執業登記是兩件事，換院所或跨縣市執業要重新辦理；自費治療所的業務範圍與醫院編制不同。",
          "verificationTips": "核對考選部考試及格資料與地方衛生局執業登記，再看職缺要求的是掛照、專任還是兼任。",
          "officialLinks": [
            {
              "label": "物理治療師法（全國法規資料庫）",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020044",
              "note": "物理治療業務須由領有物理治療師證書者執行。"
            },
            {
              "label": "O*NET：Physical Therapists 29-1123.00",
              "href": "https://www.onetonline.org/link/details/29-1123.00",
              "note": "美國職業任務對照，資格規定仍以臺灣法規為準。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "談薪水前先問三件事",
      "interviewChecklistQuestions": [
        {
          "label": "計薪方式",
          "question": "本薪多少、績效怎麼算？自費療程與健保給付的抽成基數一樣嗎？"
        },
        {
          "label": "排班與掛照",
          "question": "一週幾診、幾小時？掛照費另計還是含在本薪？夜診與假日怎麼加給？"
        },
        {
          "label": "資格要求",
          "question": "職缺要求的是中醫師資格還是物理治療師證書？院所有沒有指定科別或次專長？"
        }
      ]
    },
    "checklist": {
      "title": "用兩欄清單判斷你想練什麼、能接受什麼",
      "summary": "技能與工作條件分開勾。想做醫療判斷的人，也可以要求院所給足複診時間；喜歡設計運動處方的人，不必接受所有需要大量扶持的班別。",
      "skillsHeading": "我想練的技能",
      "skillsOptions": [
        {
          "id": "explain-course",
          "track": "roleA",
          "label": "把療程講成病人聽得懂的話",
          "summary": "願意用日常語言說明這次做什麼、觀察什麼、什麼情況要回診。",
          "interviewQuestions": [
            "初診通常給多少時間？院所有沒有固定的告知流程？"
          ]
        },
        {
          "id": "stop-decision",
          "track": "roleA",
          "label": "在範圍內判斷「今天不做」",
          "summary": "願意為暫停或轉診負判斷責任，並把理由寫進病歷。",
          "interviewQuestions": [
            "病人堅持要做但你認為不適合時，院所的處理流程是什麼？"
          ]
        },
        {
          "id": "measure-function",
          "track": "roleB",
          "label": "用數字說明功能進步",
          "summary": "願意每次治療前量同一組指標，讓進步可以被比較。",
          "interviewQuestions": [
            "院所有沒有統一的評估表與複測時間點？新人第一次評估由誰帶？"
          ]
        },
        {
          "id": "home-program",
          "track": "roleB",
          "label": "把居家運動寫成做得到的清單",
          "summary": "願意寫清楚動作、次數與注意事項，下次逐項確認執行情形。",
          "interviewQuestions": [
            "居家運動的執行情形記在哪裡？沒做時怎麼調整處方？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "course-rhythm",
          "track": "roleA",
          "label": "療程式複診與期待管理",
          "summary": "能接受同一批病人反覆回診，也要反覆說明療程長度與界線。",
          "interviewQuestions": [
            "平均一個療程幾次？病人中途停止時誰追蹤？"
          ]
        },
        {
          "id": "clinic-pace",
          "track": "roleA",
          "label": "門診節奏與病歷書寫",
          "summary": "能接受按診次連排，並在每診結束前完成紀錄。",
          "interviewQuestions": [
            "一節門診排幾位？病歷是看診間寫還是下班補？"
          ]
        },
        {
          "id": "physical-assist",
          "track": "roleB",
          "label": "大量扶持與站立工作",
          "summary": "能接受移位、扶持與長時間站立示範，也要注意自己的身體負荷。",
          "interviewQuestions": [
            "一位治療師同時帶幾位病人？有沒有移位輔助設備？"
          ]
        },
        {
          "id": "slow-progress",
          "track": "roleB",
          "label": "長期個案與緩慢進步",
          "summary": "能接受幾個月才看到一點變化，並把這種節奏說給病人聽。",
          "interviewQuestions": [
            "長期個案占多少？進步停滯時團隊怎麼重新檢視處方？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一位複診病人舉例：誰做的判斷、紀錄寫在哪、出問題時誰複核？"
      ],
      "crossTrackNote": "兩欄分屬不同職務也有用。用特定院所的第一份交付、複診節奏與簽核權限，判斷這個職缺是否同時滿足你的技能興趣與工作條件。",
      "offlinePrintHint": "列印後用兩種記號分別勾選技能與條件，再把雇主提供的文件名稱或實例寫在旁邊。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙面試做：同一張複診紀錄，兩種寫法",
      "summary": "任選一軌，依下面的摘錄寫一份複診紀錄。全程紙面，不需要任何設備。",
      "publicLinksHeading": "可查的公開資料：",
      "publicLinks": [
        {
          "label": "衛生福利部：針灸業務執行範圍",
          "href": "https://www.mohw.gov.tw/cp-16-74382-1.html",
          "note": "確認誰可以執行針灸醫療業務。"
        },
        {
          "label": "O*NET：針灸師任務條目",
          "href": "https://www.onetonline.org/link/details/29-1291.00",
          "note": "用於對照職責，不代表臺灣的執行資格。"
        }
      ],
      "factSummaryHeading": "法規口徑與模擬資料：",
      "taskA": {
        "title": "針灸軌・兩份紀錄核對卡",
        "instruction": "寫這次核對的時間、兩份紀錄和缺漏。分開記病人自述與原始觀察，將核對卡交接診醫師。"
      },
      "taskB": {
        "title": "復健軌・觀察交班單",
        "instruction": "寫題面基線、可核的紀錄、未做的檢查和缺少的時點，註明交班對象及單據的目前狀態。"
      },
      "rubricTitle": "對照樣答",
      "rubricHeading": "每軌三項",
      "rubricPassRule": "兩項共用加所選一軌，逐條核對。",
      "rubricItems": [
        "共用一｜寫清楚紀錄時間，並把病人自述與待核項分開。",
        "共用二｜不把頭暈歸因於針灸或訓練，註明原因未明。",
        "針灸軌｜分列針灸紀錄和病人自述，註明核對卡交接診醫師。",
        "復健軌｜記下活動度與未做負重測試，交接診醫師複核紀錄。"
      ],
      "sampleAnswerALabel": "針灸軌樣答：",
      "sampleAnswerA": "今天九時核對：針灸紀錄寫留針二十分鐘，當次未記不適。復健紀錄另有病人自述頭暈約十分鐘。兩份紀錄間隔一天，原始日期和時點未給，原因待查。保留兩份紀錄原樣，將核對卡交接診醫師複核。",
      "sampleAnswerBLabel": "復健軌樣答：",
      "sampleAnswerB": "今天九時核對：活動度 0–95 度，與上週相同。疼痛 4/10、頭暈約十分鐘均為病人自述。負重未測，頭暈時點與原因待查。把觀察與缺漏分欄交接診醫師，交班單登錄待複核。",
      "showPublicLinkNotes": true,
      "factSummary": "法規口徑。 針灸屬醫療業務，須由中醫師或受過針灸訓練的西醫師、牙醫師執行。\n\n模擬資料。 病人 62 歲，膝關節術後第 6 週。上週針灸 2 次，本週復健 2 次。今天主訴運動後膝前痛 4 分（0–10），活動度 0–95 度，與上週相同，負重測試未做。針灸紀錄寫「留針 20 分鐘，無不適」，復健紀錄寫「病人主訴針灸後頭暈約十分鐘」。兩份紀錄相隔一天，原始日期和時間未提供。今天九時是模擬核對時間。兩軌各交紙本資料給接診醫師複核。"
    },
    "tools": {
      "title": "從你現在卡住的那一步開始",
      "summary": "先把招募說明裡你答不出來的那句圈起來。卡在興趣、工作條件、職務內容還是行動紀錄，四個入口各解決一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核職務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "手動選一個中醫相關職務與另一個復健類職業，逐項對照任務與工作環境。",
          "purposeHint": "兩份職缺都寫「復健」，卻分不清誰做判斷、誰排訓練時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把面談要問的簽核權限、複測時間點與帶訓安排整理成一頁清單。",
          "purposeHint": "試做之後想追問院所流程，但怕現場問漏。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "霍蘭德職業興趣測驗",
          "description": "看你更願意長期做哪類活動：與人溝通、分析判斷，還是動手操作。",
          "purposeHint": "還沒定方向，只知道不想純坐辦公室時先做這一項。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的排班、體力負荷與病人溝通強度。",
          "purposeHint": "兩個方向都不排斥，但想知道自己受不受得了門診節奏或大量扶持。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "中醫針灸",
          "href": "/zh-TW/career/jobs/acupuncturists"
        },
        {
          "label": "物理治療師",
          "href": "/zh-TW/career/jobs/physical-therapists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "中醫針灸和物理治療師怎麼選？",
        "answer": "先看你想要哪一種責任。願意為「這次做不做、療程排幾次」負醫療判斷責任，且能取得中醫師資格，就看針灸這條路；更想用測量、目標與訓練劑量推動功能改變，就看物理治療。兩者可能在同一家院所的同一層樓工作，但執行資格與簽核權限不同，看第一份交付物就能分辨。"
      },
      {
        "id": "scope",
        "question": "在臺灣，誰可以執行針灸？",
        "answer": "針灸屬醫療業務。依衛生福利部說明，中醫師及曾接受針灸訓練的西醫師、牙醫師可以執行；民俗調理業者從事的服務不屬於針灸醫療業務。求職時看到「針灸相關」的職缺，先確認它要求的是中醫師資格，還是調理服務人員，兩者的訓練與可執行範圍不同。"
      },
      {
        "id": "pt-license",
        "question": "物理治療師一定要有證書嗎？",
        "answer": "是。物理治療業務須由領有物理治療師證書者執行，證書須經國家考試及格取得。證書與執業登記是兩件事，換院所或跨縣市執業要重新辦理登記。診所端常見「掛照」安排，掛照費與本薪通常分開計算，談條件時要問清楚。"
      },
      {
        "id": "pay",
        "question": "兩者的薪水可以直接比嗎？",
        "answer": "物理治療師有表 3 及表 18 的受僱職類平均。中醫針灸端缺同口徑資料，不能從物理治療的平均外推。比較同縣市同職等聘書，先將固定給付按發薪月數折算為保底年額，另列按次計酬、加班、津貼與必要支出。核對獨立個案紀錄、跨專業合作及覆核責任是否列入升等或調薪；若只接重複排程而沒有可回看的紀錄與指導，需考量對進階的幫助。"
      },
      {
        "id": "records",
        "question": "為什麼兩邊的複診紀錄差這麼多？",
        "answer": "因為要回答的問題不同。針灸側要留下這次判斷的依據：主訴、取穴、留針時間、當場反應與回診條件；復健側要留下可比較的功能資料：活動度、肌力、疼痛分數與目標達成度。前者服務醫療決策的追溯，後者服務訓練劑量的調整，硬套同一張表會漏掉關鍵資訊。"
      },
      {
        "id": "automation",
        "question": "2026 年，軟體或 AI 能接手哪些環節？",
        "answer": "規則明確、結果可複核的環節最容易被工具接手：依範本整理病史、產生紀錄草稿、把評估數值畫成趨勢、提醒回診時間。不能接手的是當場判斷：今天要不要針、劑量加不加、出現異常先停哪一項。這些判斷依賴現場觀察與資格授權，工具只能提供草稿，簽名仍由人完成；目前也沒有研究支持用某個百分比描述替代程度。"
      },
      {
        "id": "transfer",
        "question": "從其中一邊轉到另一邊，哪些經歷帶得走？",
        "answer": "解剖與病理基礎、問診溝通、疼痛評估、病歷書寫與病人衛教都能帶走。帶不走的是權限：針灸需要中醫師資格，物理治療需要物理治療師證書，兩者都要重新取得。轉向前先做一件事：用目標職務的真實評估表寫一份紙面紀錄，看自己是否願意每天寫這類表格。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-scope",
        "title": "臺灣執行資格與業務範圍",
        "links": [
          {
            "label": "衛生福利部：針灸業務執行範圍說明",
            "href": "https://www.mohw.gov.tw/cp-16-74382-1.html",
            "note": "中醫師及受過針灸訓練的西醫師、牙醫師得執行針灸醫療業務。"
          },
          {
            "label": "衛生福利部：民俗調理問答",
            "href": "https://www.mohw.gov.tw/dl-98338-43534d73-dd6a-497b-8d10-efcaab0dfe45.html",
            "note": "區分民俗調理服務與醫療業務，避免以調理名義執行針灸。"
          }
        ]
      },
      {
        "id": "tw-wage",
        "title": "薪資統計與核薪參考",
        "links": [
          {
            "label": "勞動部：114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "職類與行業層級統計，不能直接換算單一院所的起薪。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "職務內容對照",
        "links": [
          {
            "label": "O*NET：Acupuncturists 29-1291.00",
            "href": "https://www.onetonline.org/link/details/29-1291.00",
            "note": "美國職務任務條目，用於對照職責，不構成臺灣的執行資格。"
          },
          {
            "label": "O*NET：Physical Therapists 29-1123.00",
            "href": "https://www.onetonline.org/link/details/29-1123.00",
            "note": "美國職務任務條目，用於對照功能評估與訓練職責。"
          }
        ]
      },
      {
        "id": "tw-pt-wage-tables",
        "title": "臺灣物理治療師職類薪資原表",
        "links": [
          {
            "label": "勞動部表 3｜工業及服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods"
          },
          {
            "label": "勞動部表 18｜醫療保健業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods"
          }
        ]
      }
    ]
  },
  {
    "pairId": "administrative-services-managers-vs-compliance-managers",
    "locale": "zh",
    "title": "行政服务经理 vs 合规经理：同一份外包合同，谁签、谁查",
    "shortTitle": "行政服务经理 vs 合规经理",
    "description": "一份保洁外包续签，行政服务经理盯响应时限、单价与验收单，合规经理盯利益冲突、审批链与整改证据。本文比较两个管理岗的交付物、决策权、考核口径与入行路径。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一份外包合同摆上桌，一个人问“这个价能不能换来每天两次清扫、两小时响应”，另一个人问“这家供应商和高管有没有关系、审批走没走完、留痕够不够”。行政服务经理对服务交付和预算负责，合规经理对制度落地和证据链负责。两条线都会签意见，但签的性质不同：一个签验收，一个签“是否符合规则”。",
      "roleA": {
        "badgeTitle": "行政服务经理",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "招聘里常见“行政经理”“综合管理部经理”“设施经理”“总务主管”；同一岗位在制造业管厂务后勤，在写字楼管租约与物业服务，在园区管餐饮与班车。",
        "keywords": "服务范围、响应时限、验收单、预算执行"
      },
      "roleB": {
        "badgeTitle": "合规经理",
        "riasecLabel": "霍兰德 前三维 CES · 档案码 CE",
        "aliases": "金融与医药行业多写“合规经理”“合规总监”，制造业写“法务合规经理”，外企常见“Compliance Manager”；不同行业的合规重点差别很大。",
        "keywords": "控制点、审批链、留痕、整改验证"
      },
      "interviewBoundaryTitle": "面试先分清：你签的是验收还是合规意见",
      "interviewBoundaryQuestions": [
        "这份合同最后是谁签字生效？我的签字属于业务验收，还是合规审查意见？",
        "发现供应商与内部人员可能存在关联时，我有权暂停执行吗，还是要先报给谁？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECS 与 CE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份合同从需求到归档，经过两道关口",
      "summary": "左边是服务怎么交付，右边是规则怎么被证明遵守。两条线在“能不能签”这个点上交汇：行政给出可交付的报价，合规给出可放行的判断。",
      "ariaLabel": "行政服务与合规审查在同一份外包合同上的分工",
      "leftZoneTitle": "行政服务这一侧",
      "leftSteps": [
        {
          "title": "定服务标准",
          "detail": "写清区域、频次、响应时限与不合格的处理方式"
        },
        {
          "title": "核报价与预算",
          "detail": "拆人工、耗材与管理费，对照预算额度"
        },
        {
          "title": "验收与结算",
          "detail": "按检查记录扣减或确认付款"
        }
      ],
      "centerZoneTitle": "合同与审批单",
      "upperBridge": {
        "title": "回交审查意见",
        "line1": "利益冲突申报",
        "line2": "审批与留痕要求"
      },
      "lowerBridge": {
        "title": "交服务口径",
        "line1": "频次与响应时限",
        "line2": "验收不合格的处理"
      },
      "rightZoneTitle": "合规这一侧",
      "rightSteps": [
        {
          "title": "识别控制点",
          "detail": "找出必须审批、必须留痕、必须回避的环节"
        },
        {
          "title": "核证据",
          "detail": "查申报表、比价记录与审批时间顺序"
        },
        {
          "title": "跟踪整改",
          "detail": "写问题清单，验证整改是否真的完成"
        }
      ]
    },
    "matrix": {
      "title": "八项对照：谁定标准，谁定能不能做",
      "summary": "两个岗位都叫经理，考核对象完全不同。下表把交付物、签字性质、指标、证据、节奏、冲突处理、入行与工具放在一起，便于判断你更适合哪一种压力。",
      "roleAColumn": "行政服务经理",
      "roleBColumn": "合规经理",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "deliverable",
          "dimension": "交付物",
          "roleA": "服务标准、预算执行表、验收记录与供应商考核结果。",
          "roleB": "控制点清单、审查意见、调查报告与整改验证结论。",
          "defaultVisible": true
        },
        {
          "id": "signature",
          "dimension": "签字意味着什么",
          "roleA": "确认服务达到约定标准，可以付款或续约。",
          "roleB": "确认流程与证据满足规则要求，可以放行或必须整改。",
          "defaultVisible": true
        },
        {
          "id": "metrics",
          "dimension": "被什么指标考核",
          "roleA": "单位面积成本、响应及时率、投诉量、预算偏差。",
          "roleB": "问题整改完成率、审查覆盖率、监管检查发现数、举报处理时效。",
          "defaultVisible": true
        },
        {
          "id": "evidence",
          "dimension": "证据要求",
          "roleA": "检查表、照片、工单记录，能证明服务做过。",
          "roleB": "申报表、比价记录、会议纪要与时间顺序，能证明决策过程合规。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏",
          "roleA": "以月度结算和突发报修为主，事情碎、打断多。",
          "roleB": "以项目制审查和监管节点为主，忙闲不均、截止日硬。",
          "defaultVisible": true
        },
        {
          "id": "conflict",
          "dimension": "遇到利益冲突",
          "roleA": "先看服务能不能保住，再上报；容易被迫在合规结论出来前承诺交付时间。",
          "roleB": "先停流程、留证据，再谈业务影响；要承受“耽误事”的压力。",
          "defaultVisible": false
        },
        {
          "id": "entry",
          "dimension": "入行路径",
          "roleA": "多从行政专员、采购或物业服务转上来，看的是管过多少面积、多少供应商。",
          "roleB": "多从法务、审计、风控或业务条线转来，看的是做过哪类监管检查或整改项目。",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "工具与自动化",
          "roleA": "工单系统、合同台账、预算表；工具能自动派单和统计响应时长，服务质量判断仍靠现场。",
          "roleB": "制度库、审批流、审查清单；工具能检索条款和比对申报，是否构成违规仍要人判断。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "报价低了三成，合同还能不能签",
      "summary": "纸面情境：一份保洁外包续签，报价比上一期低三成。行政侧算完发现低于成本线，合规侧查到投标方法定代表人与本公司一位部门负责人同名。两份材料指向同一个决定：先签还是先查。",
      "triggerLabel": "报价异常与关联线索同时出现：",
      "triggerBody": "行政核算显示，按现有频次与人数，报价比人工成本估算低约 10.1%。合规在供应商登记信息里看到，投标方法定代表人与本公司一位部门负责人姓名相同，但尚未确认是否存在亲属关系。合同原定本周五签署。",
      "triggerCaveat": "企业与人物均为纸面设定，金额与比例用于练习判断，不对应任何真实招投标案例。",
      "rows": [
        {
          "stage": "核服务与成本",
          "roleLabel": "行政服务经理",
          "tone": "roleA",
          "verifiedFacts": "按现行频次、面积与人数测算，报价比人工成本估算低约 10.1%；服务范围未缩减。",
          "openGaps": "供应商是否打算通过减少频次或降低人员社保来压成本，尚未核实。",
          "actionAndApproval": "出具成本测算与风险提示，建议暂缓签署；是否调整服务范围由业务负责人决定。"
        },
        {
          "stage": "核关联与流程",
          "roleLabel": "合规经理",
          "tone": "roleB",
          "verifiedFacts": "供应商登记信息中的法定代表人与本公司一名负责人同名；该负责人未提交关联关系申报。",
          "openGaps": "同名不等于亲属关系，需本人申报与人事资料核对后才能定性。",
          "actionAndApproval": "要求相关人员在签署前完成利益冲突申报，并暂停比价流程直至核实；若确认关联，按回避规则更换评审人。"
        },
        {
          "stage": "决定是否放行",
          "roleLabel": "分管负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "成本测算与关联线索均已成文，两份意见都指向暂缓。",
          "openGaps": "替代供应商的报价尚未取得，延期可能影响下月服务衔接。",
          "actionAndApproval": "签署延后，先完成关联核实与补充比价；两件事都闭环后由分管负责人批准，行政与合规各自留档。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下合同可以进入签署",
      "recoveryAcceptanceCriteria": "关联关系有明确结论（确认或排除）、评审人回避安排已记录、成本测算与补充比价齐备，并且两份意见都写入审批单后，才进入签署。任何一项缺失就维持暂缓，不得以口头同意替代。",
      "defenseLayerNote": "低成本本身不是问题，说不清成本怎么来的才是问题；同名本身也不是结论，没有申报和核对才是问题。两个岗位各自守住一段，才有完整的证据链。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：统计口径不同，别把两组数字硬比",
      "summary": "两个岗位在公开统计里的可得程度不同：行政服务经理有单列职业数据，合规经理的公开工资多按“其他经理”大类展示。口径不一致时，比较结构比比较数字更可靠。",
      "salaryHeading": "先看数字覆盖谁，再谈高低",
      "salaryBody": "美国 2025 年 5 月的职业工资统计里，行政服务经理（11-3012）有单列中位数，合规经理（11-9199.02）公开页面显示的工资则标注为“其他经理”大类口径。一个是精确职业，一个是父组，直接相减会得出错误结论——这正是很多对比文章出问题的地方。\n\n中国大陆方面，公开工资统计没有单列这两个职业。查找过程中能拿到的只是行业或岗位大类均值，把它们当成“行政经理工资”“合规经理工资”会失真。可用的做法是拆结构：行政岗看管理面积、外包合同额与团队人数对应的岗位等级；合规岗看所在行业（金融、医药、制造差异明显）、是否向董事会或总部报告、是否带团队。\n\n谈 offer 时把固定月薪、绩效基数、年终奖发放条件与补贴分列。管理岗还要问清签字权限：能独立批准多少金额的合同、能否否决业务决定，这两项通常比职级名称更能解释收入差距。",
      "certs": [
        {
          "name": "岗位要求的资格以招聘公告为准",
          "officialScope": "企业合规与行政服务管理都没有统一的执业许可；是否要求法律职业资格、行业任职资格或特定培训，由用人单位与所在行业的主管规定决定。",
          "workplaceBoundary": "企业内部的合规审查权限来自公司制度与任命文件，不来自任何一张通用证书。",
          "verificationTips": "逐条读招聘公告写的是“必须”还是“优先”，再向对方确认由哪个部门认定该项资格。"
        },
        {
          "name": "法律职业资格（若公告要求）",
          "officialScope": "部分受管制岗位会要求法律职业资格；是否属于准入条件，以招聘公告与主管机关规定为准，本页不代为认定。",
          "workplaceBoundary": "有资格不等于能独立出具合规结论；企业合规岗的授权来自公司制度与任命文件。",
          "verificationTips": "看公告写的是“优先”还是“必须”，再向用人单位确认由哪个部门核验。"
        }
      ],
      "interviewChecklistTitle": "三个书面条件，先落到纸上",
      "interviewChecklistQuestions": [
        {
          "label": "签字权限",
          "question": "这个岗位能独立批准多大金额的合同？哪些事项必须上报？"
        },
        {
          "label": "报告线",
          "question": "合规岗向谁报告？业务负责人能否修改我的审查结论？"
        },
        {
          "label": "考核口径",
          "question": "我的绩效按成本节约、整改完成率还是检查发现数计算？权重各是多少？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：你想练的能力与你受得了的压力",
      "summary": "行政岗的成就感来自事情办成，合规岗的成就感来自风险被挡住。两种成就感的代价不同，先分开确认再选。",
      "skillsHeading": "我想练的能力",
      "skillsOptions": [
        {
          "id": "service-spec",
          "track": "roleA",
          "label": "把模糊需求写成可验收的条款",
          "summary": "愿意为“每天两次”“两小时响应”这类表述找到可检查的证据。",
          "interviewQuestions": [
            "现有合同里，服务不合格时怎么扣款？由谁认定？"
          ]
        },
        {
          "id": "cost-model",
          "track": "roleA",
          "label": "算清一份报价的真实成本",
          "summary": "愿意拆人工、耗材、管理费，判断低价是不是靠减配换来的。",
          "interviewQuestions": [
            "有没有历史单价或成本测算模板可以看？"
          ]
        },
        {
          "id": "control-design",
          "track": "roleB",
          "label": "把一个流程拆成控制点",
          "summary": "愿意找出必须审批、必须回避、必须留痕的节点。",
          "interviewQuestions": [
            "合规审查在业务流程的哪一步介入？能不能前置？"
          ]
        },
        {
          "id": "evidence-review",
          "track": "roleB",
          "label": "用证据说话而不是用印象",
          "summary": "愿意核对申报表、时间顺序与比价记录，再下结论。",
          "interviewQuestions": [
            "审查结论需要哪些附件？谁复核？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "fragmented",
          "track": "roleA",
          "label": "被打断的日常",
          "summary": "能接受一天里反复处理报修、投诉与临时需求，计划常被打乱。",
          "interviewQuestions": [
            "一天大概处理多少件临时工单？有没有值班轮换？"
          ]
        },
        {
          "id": "vendor-pressure",
          "track": "roleA",
          "label": "与供应商反复拉扯",
          "summary": "能接受为价格与服务标准来回谈判，也要顶住内部催办。",
          "interviewQuestions": [
            "供应商考核结果会真的影响续约吗？"
          ]
        },
        {
          "id": "block-pressure",
          "track": "roleB",
          "label": "挡住业务进度的压力",
          "summary": "能接受在业务催促下坚持先补齐证据，并承担被抱怨的效率责任。",
          "interviewQuestions": [
            "如果我否掉一个项目，业务方能否直接找我的上级推翻？"
          ]
        },
        {
          "id": "regulatory-cycle",
          "track": "roleB",
          "label": "监管节点与集中加班",
          "summary": "能接受检查前的集中准备与截止日压力，也能承受平时相对安静的节奏。",
          "interviewQuestions": [
            "一年大概有几次外部检查？准备期多长？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次供应商续签举例：谁定的标准、谁签的字、出问题时谁负责？"
      ],
      "crossTrackNote": "两栏也可以跨岗使用。用具体公司的签字权限、报告线与考核指标，判断这个管理岗是不是你以为的那个管理岗。",
      "offlinePrintHint": "打印后分别勾选能力与条件，再把雇主提到的制度名称或审批流程写在空白处。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：一份报价，两种意见",
      "summary": "任选一轨，按下面的材料写一份意见。纸面完成，不需要系统权限。",
      "publicLinksHeading": "可查的公开资料：",
      "publicLinks": [
        {
          "label": "O*NET：行政服务经理 11-3012.00",
          "href": "https://www.onetonline.org/link/details/11-3012.00",
          "note": "任务条目，用于对照职责，不代表中国大陆准入。"
        },
        {
          "label": "O*NET：合规经理 11-9199.02",
          "href": "https://www.onetonline.org/link/details/11-9199.02",
          "note": "任务条目，用于对照审查与调查职责。"
        }
      ],
      "factSummaryHeading": "口径说明与模拟数据：",
      "taskA": {
        "title": "行政轨 · 成本与交付意见",
        "instruction": "写报价与成本的差额、可能被压缩的环节，以及你建议签还是缓，附一条验证条件。"
      },
      "taskB": {
        "title": "合规轨 · 审查意见",
        "instruction": "写需要补的申报、应回避的人、放行前必须完成的动作，以及留档要求。"
      },
      "rubricTitle": "对照样答",
      "rubricHeading": "每轨三项",
      "rubricPassRule": "两项共用加所选一轨，逐条核对。",
      "rubricItems": [
        "共用一｜算出差额并说明依据，不用“感觉偏低”代替数字。",
        "共用二｜把同名写成待核线索，不直接定性为关联关系。",
        "行政轨｜给出暂缓或签署的建议，并写明需要供应商补充的证明。",
        "合规轨｜列出回避安排与放行条件，说明留档材料。"
      ],
      "sampleAnswerALabel": "行政轨样答：",
      "sampleAnswerA": "本期报价 151 万元，估算人工 168 万元，151−168＝−17 万元；与上一期合同报价的降幅另算。同名是待核线索，不能认定关联。建议暂缓签署；要供应方补人员配置、工资或投保原件及成本差说明，并补比价记录。",
      "sampleAnswerBLabel": "合规轨样答：",
      "sampleAnswerB": "151−168＝−17 万元，报价低于模型人工估算。审查意见（纸面模拟）：投标方法定代表人与本方部门负责人同名，属待核线索，需本人书面申报并由人事核对。核实前该负责人不得参与评审，须更换评审人并记录回避。放行条件：申报完成、关联结论明确、比价记录齐备。以上材料归入合同档案。",
      "showPublicLinkNotes": true,
      "factSummary": "口径说明。 行政服务经理有单列职业工资；合规经理公开工资按“其他经理”大类展示，两者不可直接相减。\n\n模拟数据。 某写字楼保洁外包续签，面积 1.8 万平方米，上一期年费 216 万元，本期报价 151 万元。服务范围未变：公共区域每日两次清扫、两小时响应。按现行人数与当地最低工资测算，人工成本约 168 万元。投标方法定代表人与本方一名部门负责人同名，该负责人未提交关联申报。合同原定周五签署。"
    },
    "tools": {
      "title": "先定位你卡在哪一步",
      "summary": "管理岗的困惑常常不是“选哪个职业”，而是“这个岗位到底管什么”。四个入口分别对应兴趣、条件、任务与行动。",
      "cards": [
        {
          "id": "compare",
          "badge": "核权限",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "把行政管理和合规管理放在一起，看任务、权限与工作环境的差别。",
          "purposeHint": "两个岗位都写“经理”，却看不出谁有否决权时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记问题",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把签字金额、报告线和考核权重写成一页追问清单。",
          "purposeHint": "面试时想问权限，但不想显得咄咄逼人。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你对规则、协调、说服与数据处理的活动偏好。",
          "purposeHint": "还没决定走业务支持还是走监督条线。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核条件",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "整理你能接受的加班节奏、冲突强度与责任压力。",
          "purposeHint": "担心自己受不了合规岗“挡人”的压力。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "行政服务经理",
          "href": "/zh/career/jobs/administrative-services-managers"
        },
        {
          "label": "合规经理",
          "href": "/zh/career/jobs/compliance-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "行政服务经理和合规经理怎么选？",
        "answer": "看你更愿意为哪种结果负责。愿意为服务按时交付、成本不超预算负责，选行政方向；愿意为流程有据可查、风险被提前挡住负责，选合规方向。判断方法很直接：看这个岗位的第一份独立产出是验收单还是审查意见，再看它的签字能不能让业务停下来。"
      },
      {
        "id": "salary-scope",
        "question": "为什么这两个岗位的工资不能直接比？",
        "answer": "因为统计覆盖范围不同。美国 2025 年 5 月数据里，行政服务经理有单列职业中位数；合规经理在公开页面显示的工资标注为“其他经理”大类，属于父组口径。中国大陆的公开统计也没有单列这两个职业。口径不同就相减，得到的差额没有意义。\n\n比较同城同级的书面待遇，按保证发薪月数折全年底薪，审计期值班与达标奖金另列。行政看预算、供应商验收与变更权限；合规看是否负责控制测试与整改闭环。只排会或转发审批不等同于负责风险或合同。"
      },
      {
        "id": "entry",
        "question": "没有法律背景能做合规吗？",
        "answer": "可以，但要看行业。制造业的环境、安全与商业行为合规，常由工程、生产或审计背景的人转入；金融与医药的监管合规更看重规则文本能力。转岗时最有效的准备不是考证，而是拿一份真实的监管检查清单，逐条对照自己做过的事情，看能覆盖几条。"
      },
      {
        "id": "conflict",
        "question": "发现供应商可能和内部人有关系，该先做什么？",
        "answer": "先固定事实，再谈结论。需要做的是：记录你看到的登记信息、要求相关人员书面申报、确认评审是否需要回避、把过程写入审批单。同名只是线索，不能直接认定关联；但也不能因为“可能同名”就不记录。顺序错了，后面再补材料也很难说清。"
      },
      {
        "id": "authority",
        "question": "合规经理能直接否掉一个项目吗？",
        "answer": "取决于公司制度给不给这个权限。多数企业的合规岗有“暂停建议权”，最终决定权在分管负责人或合规委员会；少数受强监管的行业，合规负责人对特定事项有否决权。面试时问清楚：我的意见是建议还是必须执行，被推翻时要不要留书面记录。"
      },
      {
        "id": "automation",
        "question": "2026 年，工具能替这两个岗位做哪些事？",
        "answer": "行政侧，工单系统能自动派单、统计响应时长、生成月度报表；合规侧，工具能检索制度条款、比对申报信息、提醒审批超时。两边的共同点是：工具把“记录和比对”做得更快，但“这家供应商能不能签”“这个行为算不算违规”仍要人判断并签字。目前没有可靠数据支持用某个比例描述替代程度。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "职业任务与工资口径",
        "links": [
          {
            "label": "O*NET：Administrative Services Managers 11-3012.00",
            "href": "https://www.onetonline.org/link/details/11-3012.00",
            "note": "任务与工作要求条目；工资单列至该职业。"
          },
          {
            "label": "O*NET：Compliance Managers 11-9199.02",
            "href": "https://www.onetonline.org/link/details/11-9199.02",
            "note": "任务条目；页面显示的工资标注为“其他经理”大类口径。"
          },
          {
            "label": "BLS：OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月职业工资估计来源，含分位与行业表。"
          }
        ]
      },
      {
        "id": "projections",
        "title": "就业预测",
        "links": [
          {
            "label": "BLS：职业预测与特征表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "行政服务经理 2025–2035 增长 5.2%、净增 14,400 人、年均空缺 22,000；合规经理所属大类增长 4.9%。"
          },
          {
            "label": "BLS：工资分位定义",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "解释第 10、25、75、90 分位的含义，避免把分位当平均值。"
          }
        ]
      },
      {
        "id": "cn-context",
        "title": "中国大陆背景资料",
        "links": [
          {
            "label": "国家统计局：2025 年城镇单位就业人员年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "行业大类均值，未单列本两职业；不能替代岗位工资。"
          },
          {
            "label": "人力资源社会保障部：2022 年版职业分类大典",
            "href": "https://www.mohrss.gov.cn/wap/xw/rsxw/202209/t20220929_487969.html",
            "note": "职业名称与分类来源，用于核对岗位名称。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "administrative-services-managers-vs-compliance-managers",
    "locale": "en",
    "title": "Administrative Services Managers vs. Compliance Managers: Who Signs, Who Clears",
    "shortTitle": "Administrative Services vs. Compliance Managers",
    "description": "One manager owns the service level and the budget; the other owns the control evidence and the sign-off. A comparison of deliverables, signature authority, metrics and the wage data that is often compared incorrectly.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The same janitorial renewal lands on two desks. The administrative services manager asks whether the price buys twice-daily cleaning and a two-hour response; the compliance manager asks whether the vendor is connected to an executive, whether the approval trail is complete and whether the file would survive an audit. Both write an opinion. One certifies delivery, the other certifies process. If you want to be judged on cost and uptime, take the first. If you want to be judged on whether the decision can be defended, take the second.",
      "roleA": {
        "badgeTitle": "Administrative services manager",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Posted as facilities manager, office services manager, administrative manager or site services lead; the same title covers a leased office tower, a manufacturing campus and a multi-site portfolio.",
        "keywords": "service levels, vendor cost, acceptance records, budget variance"
      },
      "roleB": {
        "badgeTitle": "Compliance manager",
        "riasecLabel": "Holland top 3 CES · profile code CE",
        "aliases": "Common in banking, insurance, healthcare and life sciences; industrial employers may title it compliance and ethics manager or legal compliance manager.",
        "keywords": "control points, approval trail, evidence, remediation"
      },
      "interviewBoundaryTitle": "Ask which signature you actually hold",
      "interviewBoundaryQuestions": [
        "When this contract is executed, is my signature a business acceptance or a compliance clearance?",
        "If I find a possible relationship between the vendor and an employee, can I pause the process myself, or does that go to someone else?",
        "Who can overrule my recommendation, and is the override documented?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECS and CE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From request to file copy, two gates",
      "summary": "The left track decides what gets delivered and at what price. The right track decides whether the decision can be defended. They meet at a single question: may this be signed?",
      "ariaLabel": "How service delivery and compliance review divide one vendor contract",
      "leftZoneTitle": "Service delivery track",
      "leftSteps": [
        {
          "title": "Write the specification",
          "detail": "Scope, frequency, response window, remedy for missed service"
        },
        {
          "title": "Test the price",
          "detail": "Labor, consumables, management fee against the budget line"
        },
        {
          "title": "Accept and settle",
          "detail": "Deduct or approve payment from inspection records"
        }
      ],
      "centerZoneTitle": "Contract and approval form",
      "upperBridge": {
        "title": "Return the clearance",
        "line1": "Conflict disclosure",
        "line2": "Approval sequence and retention"
      },
      "lowerBridge": {
        "title": "Hand over the service terms",
        "line1": "Frequency and response time",
        "line2": "What counts as a failure"
      },
      "rightZoneTitle": "Compliance track",
      "rightSteps": [
        {
          "title": "Map the control points",
          "detail": "What needs approval, recusal or a written record"
        },
        {
          "title": "Test the evidence",
          "detail": "Disclosures, bid records, the order of approvals"
        },
        {
          "title": "Track remediation",
          "detail": "Issue list, owner, verification that it closed"
        }
      ]
    },
    "matrix": {
      "title": "Eight differences that decide the fit",
      "summary": "Both roles carry the word manager and are measured on completely different outputs. The rows below separate deliverables, what a signature means, the metrics attached to each job, evidence standards, rhythm, conflict handling, entry routes and tools.",
      "roleAColumn": "Administrative services manager",
      "roleBColumn": "Compliance manager",
      "expandButtonLabel": "Show 3 more: When a conflict appears, How people get in, Tools and automation",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "deliverable",
          "dimension": "Deliverable",
          "roleA": "Service specification, budget execution report, acceptance log and vendor scorecard.",
          "roleB": "Control inventory, review memo, investigation report and remediation verification.",
          "defaultVisible": true
        },
        {
          "id": "signature",
          "dimension": "What the signature means",
          "roleA": "The service met the agreed standard, so payment or renewal can proceed.",
          "roleB": "The process and evidence meet the rule, so the activity may proceed or must be remediated.",
          "defaultVisible": true
        },
        {
          "id": "metrics",
          "dimension": "How performance is measured",
          "roleA": "Cost per square foot, response-time compliance, complaint volume, budget variance.",
          "roleB": "Remediation closure rate, review coverage, examiner findings, case cycle time.",
          "defaultVisible": true
        },
        {
          "id": "evidence",
          "dimension": "Evidence standard",
          "roleA": "Inspection sheets, photos and work orders proving the service happened.",
          "roleB": "Disclosures, bid records, minutes and timestamps proving the decision was proper.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Weekly rhythm",
          "roleA": "Monthly settlement plus constant interruption from repairs and escalations.",
          "roleB": "Project-based reviews with hard regulatory deadlines and uneven load.",
          "defaultVisible": true
        },
        {
          "id": "conflict",
          "dimension": "When a conflict appears",
          "roleA": "Protect service continuity first, then escalate, often while being pushed to commit to a date before the review closes.",
          "roleB": "Stop the process, preserve the record, absorb the complaint that you are slowing the business down.",
          "defaultVisible": false
        },
        {
          "id": "entry",
          "dimension": "How people get in",
          "roleA": "From office administration, procurement or facilities services; hiring looks at square footage and vendor volume managed.",
          "roleB": "From legal, audit, risk or a business line; hiring looks at the examinations or remediation programs handled.",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "Tools and automation",
          "roleA": "Work-order systems, contract registers, budget models; software dispatches and times the work, judgment about quality stays on site.",
          "roleB": "Policy libraries, workflow approvals, review checklists; software retrieves clauses and flags missing disclosures, the violation call stays human.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The bid came in 30% low. Can it be signed Friday?",
      "summary": "A paper scenario: a janitorial renewal arrives 30% under the prior year. The administrative review finds it below labor cost; the compliance review finds a name match on the vendor's registration. Both point at the same decision.",
      "triggerLabel": "An anomalous price and a possible conflict at once: ",
      "triggerBody": "The cost model shows the bid is about 10.1% below modeled labor cost at the stated headcount and frequency. Vendor registration lists a legal representative with the same name as a company department head, who has filed no conflict disclosure. The contract is scheduled for signature Friday.",
      "triggerCaveat": "The company, people and figures are a paper exercise for practicing judgment. They do not correspond to any real procurement.",
      "rows": [
        {
          "stage": "Test the cost",
          "roleLabel": "Administrative services manager (site)",
          "tone": "roleA",
          "verifiedFacts": "At current frequency, area and headcount, the bid sits about 10.1% below modeled labor cost with no reduction in scope.",
          "openGaps": "Whether the vendor intends to cut frequency or reduce staffing is not documented.",
          "actionAndApproval": "Issue the cost analysis and a risk note, recommend holding signature; scope changes are the business owner's call."
        },
        {
          "stage": "Test the process",
          "roleLabel": "Compliance manager (review)",
          "tone": "roleB",
          "verifiedFacts": "Registration shows the same name as an internal department head; no disclosure is on file.",
          "openGaps": "A name match is not a relationship. It needs a written disclosure and an HR check before anyone characterizes it.",
          "actionAndApproval": "Require disclosure before signature and pause the bid review; if a relationship is confirmed, reassign the evaluator under the recusal rule."
        },
        {
          "stage": "Decide whether to release",
          "roleLabel": "Division head (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Both the cost analysis and the conflict lead are documented and both recommend delay.",
          "openGaps": "No alternative bid has been obtained, and a delay may disrupt next month's service.",
          "actionAndApproval": "Signature moves; complete the conflict check and a second bid first. Once both close, the division head approves and each function retains its own record."
        }
      ],
      "recoveryAcceptanceTitle": "What must be true before the contract moves to signature",
      "recoveryAcceptanceCriteria": "The relationship question has a conclusion, the recusal decision is recorded, the cost model and a second bid are on file, and both opinions appear in the approval form. If any item is missing, the hold stands and verbal approval does not substitute for it.",
      "defenseLayerNote": "A low price is not itself a problem; an unexplained low price is. A name match is not a finding; an undisclosed name match is. Each function holds one segment of the chain, and only together do they produce a file that can be defended."
    },
    "payAndCerts": {
      "title": "Wages: check the scope before you subtract",
      "summary": "The two occupations are not measured at the same level in public data, which is where most comparisons go wrong. One has its own wage row; the other is published at a broader parent group.",
      "salaryHeading": "Same survey, different statistical scope",
      "salaryBody": "In the May 2025 federal wage estimates, administrative services managers (SOC 11-3012) have a median of $114,130, with $86,460 at the 25th percentile and $157,420 at the 75th. The wage table gives $67,100 at the 10th percentile and $207,720 at the 90th percentile. These are points in the distribution. The occupation has about 279,000 jobs, projected growth of 5.2% and roughly 22,000 openings a year.\n\nCompliance managers are published only inside the parent group Managers, all other (SOC 11-9199), where the median is $141,900, with $74,300 at the 10th percentile and $238,270 at the 90th. That parent group covers 1.34 million jobs, 4.9% projected growth and about 100,900 openings a year. The page displays the parent scope explicitly. Subtracting the two medians and calling the difference a compliance premium is a category error: one number describes a single occupation, the other an aggregate. The annual 25th and 75th percentiles for Managers, All Other (the broader series used for compliance managers) are $102,880 and $186,300, respectively.\n\nWhat the data does support is a structural read. The published wage bands are wide. OEWS does not show how tenure, team size or delegated signature authority contributes to those bands. When comparing offers, ask what the role may approve without escalation, whether it reports to the head of the function or to a business unit, and how much of the bonus depends on events outside your control.",
      "certs": [
        {
          "name": "No single mandatory credential",
          "officialScope": "Neither occupation has a universal federal license. Entry requirements are set by the employer and, for regulated industries, by the supervisory regime that applies to the firm.",
          "workplaceBoundary": "Industry-specific credentials may be required by a regulator or expected by an employer, but they do not transfer across sectors automatically.",
          "verificationTips": "Read the posting for 'required' versus 'preferred', then confirm any regulator-mandated qualification with the firm's compliance or HR function.",
          "officialLinks": [
            {
              "label": "O*NET: Compliance Managers, tasks and requirements",
              "href": "https://www.onetonline.org/link/details/11-9199.02",
              "note": "Occupation profile; wage shown at parent-group scope."
            },
            {
              "label": "O*NET: Administrative Services Managers",
              "href": "https://www.onetonline.org/link/details/11-3012.00",
              "note": "Task and requirement profile for the exact occupation."
            }
          ]
        },
        {
          "name": "Sector-specific compliance credentials",
          "officialScope": "Banking, insurance, healthcare and securities each impose their own qualification and training expectations on the compliance function.",
          "workplaceBoundary": "A credential earned for one sector does not satisfy another sector's supervisory expectations, and none of them confers approval authority inside a firm.",
          "verificationTips": "Ask which regulator examines the entity and what that regulator requires of the compliance function, rather than assuming a certificate is the gate. This page does not certify which credential a sector requires."
        }
      ],
      "interviewChecklistTitle": "Three items that predict the job more than the title",
      "interviewChecklistQuestions": [
        {
          "label": "Approval authority",
          "question": "What contract value can I approve alone, and what must be escalated?"
        },
        {
          "label": "Reporting line",
          "question": "For the compliance role, who do I report to, and can a business leader change my written conclusion?"
        },
        {
          "label": "Incentive design",
          "question": "Is the bonus tied to cost savings, closure rates, or examination outcomes, and what weight does each carry?"
        }
      ]
    },
    "checklist": {
      "title": "What you want to build versus what you can absorb",
      "summary": "The administrative role rewards getting things delivered; the compliance role rewards stopping the wrong thing. Both are satisfying and both have a cost. Check them separately.",
      "skillsHeading": "Skills I want to build",
      "skillsOptions": [
        {
          "id": "spec-writing",
          "track": "roleA",
          "label": "Turning a vague request into an inspectable clause",
          "summary": "Defining what 'twice daily' and 'two-hour response' mean in terms someone can actually check.",
          "interviewQuestions": [
            "In the current contract, how is a service failure documented and priced?"
          ]
        },
        {
          "id": "cost-model",
          "track": "roleA",
          "label": "Rebuilding a bid from its inputs",
          "summary": "Splitting labor, consumables and overhead to see whether a low price is really a reduced scope.",
          "interviewQuestions": [
            "Is there a historical unit-cost model I can review before renewal season?"
          ]
        },
        {
          "id": "control-design",
          "track": "roleB",
          "label": "Breaking a process into control points",
          "summary": "Identifying which step needs approval, which needs recusal, and which needs a retained record.",
          "interviewQuestions": [
            "Where in the business process does compliance review attach, and can it move earlier?"
          ]
        },
        {
          "id": "evidence-review",
          "track": "roleB",
          "label": "Concluding from documents, not impressions",
          "summary": "Reading disclosures, bid files and timestamps before forming a view.",
          "interviewQuestions": [
            "What attachments are required for a review memo, and who countersigns it?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work in",
      "conditionsOptions": [
        {
          "id": "fragmented-day",
          "track": "roleA",
          "label": "A day full of interruptions",
          "summary": "Absorbing repairs, complaints and last-minute requests while the plan keeps moving.",
          "interviewQuestions": [
            "How many reactive work orders land per day, and is there an on-call rotation?"
          ]
        },
        {
          "id": "vendor-negotiation",
          "track": "roleA",
          "label": "Repeated vendor negotiation",
          "summary": "Pushing on price and service terms while internal colleagues push you for speed.",
          "interviewQuestions": [
            "Do scorecard results actually affect renewal, or is it a paper exercise?"
          ]
        },
        {
          "id": "blocking-pressure",
          "track": "roleB",
          "label": "Being the person who slows things down",
          "summary": "Holding a process until evidence arrives, and taking the efficiency complaint that follows.",
          "interviewQuestions": [
            "If I decline to clear a project, can the business unit go over my head, and is that recorded?"
          ]
        },
        {
          "id": "regulatory-cycle",
          "track": "roleB",
          "label": "Exam cycles and concentrated overtime",
          "summary": "Long quiet stretches punctuated by deadline-driven preparation.",
          "interviewQuestions": [
            "How many external examinations occur per year, and how long is the prep window?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take the last vendor renewal: who set the standard, who signed, and who owned the outcome when service failed?"
      ],
      "crossTrackNote": "The two columns also work across roles. Approval limits, reporting lines and incentive weights tell you more about a management job than its title does.",
      "offlinePrintHint": "Print the page, mark skills and conditions with different symbols, then write the policy name or approval step the interviewer mentions."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: one bid, two opinions",
      "summary": "Choose one track and write the memo from the supplied facts. Paper only; no system access required.",
      "publicLinksHeading": "Public sources to check: ",
      "publicLinks": [
        {
          "label": "O*NET: Administrative Services Managers",
          "href": "https://www.onetonline.org/link/details/11-3012.00",
          "note": "Task profile for the exact occupation."
        },
        {
          "label": "O*NET: Compliance Managers",
          "href": "https://www.onetonline.org/link/details/11-9199.02",
          "note": "Task profile; wage shown at parent-group scope."
        }
      ],
      "factSummaryHeading": "Scope note and simulated data: ",
      "taskA": {
        "title": "Administrative track: cost and delivery memo",
        "instruction": "State the gap between price and modeled cost, which inputs would have to be cut, and whether you recommend signing or holding, with one verification condition."
      },
      "taskB": {
        "title": "Compliance track: clearance memo",
        "instruction": "Name the disclosure required, who should be recused, what must close before release, and what gets retained."
      },
      "rubricTitle": "Compare against the samples",
      "rubricHeading": "Two shared checks and one chosen-track check",
      "rubricPassRule": "Meet the two shared checks and the one check for your chosen track.",
      "rubricItems": [
        "Shared one: the gap is computed and the arithmetic is shown, not described as feeling low.",
        "Shared two: the name match is recorded as an unresolved lead, not converted into a finding.",
        "Administrative track: a hold or sign recommendation with the evidence the vendor must supply.",
        "Compliance track: a recusal step, release conditions, and the retained record named."
      ],
      "sampleAnswerALabel": "Administrative track sample: ",
      "sampleAnswerA": "The $1.51 million bid is $170,000 below modeled labor of $1.68 million. A shared name is an unresolved lead. It does not establish a relationship. Hold the signature. Request the staffing schedule, supporting payroll or insurance records and a written explanation of the estimate, then document the comparison bid.",
      "sampleAnswerBLabel": "Compliance track sample: ",
      "sampleAnswerB": "The modeled gap is $1.51 million minus $1.68 million, or minus $170,000. Clearance memo, paper exercise. The shared name is an unresolved lead requiring a written disclosure and an HR check. Until resolved, that individual is recused from evaluation and a replacement evaluator is recorded. Release requires the disclosure, a documented conclusion, and the bid file. All three go into the contract record.",
      "showPublicLinkNotes": true,
      "factSummary": "Scope note. Administrative services managers have their own wage row; compliance managers are published within a parent group, so the two medians are not subtractable.\n\nSimulated data. An office janitorial renewal: 180,000 square feet, prior-year fee $2.16 million, new bid $1.51 million. Scope unchanged: public areas cleaned twice daily, two-hour response. At current headcount and local minimum wage, labor cost is about $1.68 million. The vendor's legal representative shares a name with an internal department head who filed no disclosure. Signature is set for Friday."
    },
    "tools": {
      "title": "Find the step you are stuck on",
      "summary": "With management titles, the confusion is rarely which occupation to pick. It is what the job actually controls. Four entries cover interest, conditions, tasks and next actions.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check authority",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Career comparison tool",
          "description": "Put an administrative role against a compliance role and compare duties, authority and setting.",
          "purposeHint": "Use when both postings say manager and you cannot tell who can stop a deal.",
          "ctaLabel": "Choose two roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Capture questions",
          "meta": "Action log",
          "tone": "accent",
          "title": "Career exploration worksheet",
          "description": "Turn approval limits, reporting lines and bonus weights into a one-page question list.",
          "purposeHint": "Use before an interview where you want to ask about authority without sounding confrontational.",
          "ctaLabel": "Open the worksheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Holland career interest test",
          "description": "See how you weigh rule-following, coordination, persuasion and data work across a career.",
          "purposeHint": "Use when you have not decided between business support and a control function.",
          "ctaLabel": "Explore interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check conditions",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Career planning and work style test",
          "description": "Map the overtime pattern, conflict intensity and responsibility load you can sustain.",
          "purposeHint": "Use when the compliance route appeals but you are unsure about being the blocker.",
          "ctaLabel": "Check work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Role profiles",
      "profileLinks": [
        {
          "label": "Administrative services managers",
          "href": "/en/career/jobs/administrative-services-managers"
        },
        {
          "label": "Compliance managers",
          "href": "/en/career/jobs/compliance-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "Which role fits someone who likes fixing operations?",
        "answer": "The administrative services route, if the satisfaction comes from a service running on time and a budget landing where you planned it. The compliance route suits people who get satisfaction from a decision being defensible. A quick test: read the last two paragraphs of a vendor contract and notice whether you want to fix the service description or the approval trail."
      },
      {
        "id": "scope",
        "question": "Why can't I compare the two median wages directly?",
        "answer": "Because the rows cover different populations. Administrative services managers are published as their own occupation, with a median of $114,130. Compliance managers are published within Managers, all other, which covers 1.34 million jobs and shows $141,900. Subtracting them produces a number that describes neither job. Use the data for order of magnitude and use offer structure for the actual decision.\n\nUse the same metro and responsibility level. Multiply base by guaranteed pay periods and leave bonuses and on-call work on separate lines. Scope for administration includes vendor acceptance and budget authority. Compliance grading may reflect responsibility for testing and follow-through. A coordinator who only forwards requests has less independent work to show."
      },
      {
        "id": "no-law-degree",
        "question": "Can I move into compliance without a law degree?",
        "answer": "Frequently, yes, especially in manufacturing, energy and operations-heavy sectors where environmental, safety and ethics programs need people who understand the process. Financial services and healthcare lean harder on regulatory text skills. The useful preparation is not a certificate; it is taking a real examination checklist and marking which items you have personally handled."
      },
      {
        "id": "conflict",
        "question": "What do I do first when a vendor looks connected to an employee?",
        "answer": "Fix the facts before forming a conclusion: record what the registry shows, request a written disclosure, decide whether evaluation needs to be reassigned, and put all of it in the approval file. A shared name is a lead, not a finding, and treating it as a finding creates its own liability. Treating it as nothing creates a worse one."
      },
      {
        "id": "override",
        "question": "Can a compliance manager block a deal outright?",
        "answer": "It depends on the mandate the firm has given the function. Many compliance roles hold a right to recommend a pause while the division head or a committee decides; in heavily supervised sectors, specific matters may require compliance sign-off before proceeding. Ask in the interview whether your conclusion is advisory or binding, and whether an override must be documented."
      },
      {
        "id": "automation",
        "question": "What can software take over in these two jobs by 2026?",
        "answer": "On the administrative side, dispatch, response-time tracking and monthly reporting are already automated. On the compliance side, clause retrieval, disclosure completeness checks and approval-age alerts are realistic. Neither tool decides whether a vendor is acceptable or whether conduct violates a rule: that call requires judgment and a signature. No credible figure here supports attaching a replacement percentage to either role."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation-data",
        "title": "Occupation and wage scope",
        "links": [
          {
            "label": "O*NET: Administrative Services Managers 11-3012.00",
            "href": "https://www.onetonline.org/link/details/11-3012.00",
            "note": "Exact-occupation tasks; wage row published for this occupation."
          },
          {
            "label": "O*NET: Compliance Managers 11-9199.02",
            "href": "https://www.onetonline.org/link/details/11-9199.02",
            "note": "Tasks for the sub-occupation; wage displayed at parent-group scope."
          },
          {
            "label": "BLS: OEWS tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 estimates, including percentile and industry rows."
          },
          {
            "label": "O*NET table: Compliance Managers (11-9199.02)",
            "href": "https://www.onetonline.org/link/localwages/11-9199.02",
            "note": "United States annual wage row for Managers, All Other, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "method",
        "title": "How to read the numbers",
        "links": [
          {
            "label": "BLS: wage percentile definitions",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "Explains what the 10th, 25th, 75th and 90th percentile mean."
          },
          {
            "label": "BLS: OEWS methods",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "Survey design, scope and limitations behind the estimates."
          }
        ]
      },
      {
        "id": "projections",
        "title": "Employment projections",
        "links": [
          {
            "label": "BLS: occupational projections and characteristics",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Administrative services managers: 5.2% growth, 14,400 net change, 22,000 annual openings. Managers, all other: 4.9%, 65,600, 100,900."
          }
        ]
      }
    ]
  },
  {
    "pairId": "administrative-services-managers-vs-compliance-managers",
    "locale": "zh-TW",
    "title": "行政服務經理 vs 法遵經理：同一份外包合約，誰簽核、誰審查",
    "shortTitle": "行政服務經理 vs 法遵經理",
    "description": "一份清潔外包續約，行政服務經理看服務頻率、單價與驗收紀錄，法遵經理看利益衝突、簽核層級與留存證據。本文比較兩個管理職務的交付物、權限、考核方式與入行路徑。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一份外包合約送到兩張桌上，一個人問「這個價格換得到每天兩次清潔、兩小時到場嗎」，另一個人問「這家承攬商和高層有沒有關係、簽核層級走完了嗎、留存下來的資料夠不夠」。行政服務經理對服務交付與預算負責，法遵經理對制度落實與證據鏈負責。兩邊都會簽意見，但一個簽的是驗收，一個簽的是「是否符合規定」。",
      "roleA": {
        "badgeTitle": "行政服務經理",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "職缺常見「行政管理經理」「總務主管」「設施管理主管」；辦公大樓管物業與租約，工廠管廠務與團膳，多據點則管承攬商組合。",
        "keywords": "服務範圍、到場時限、驗收單、預算執行"
      },
      "roleB": {
        "badgeTitle": "法遵經理（法令遵循）",
        "riasecLabel": "何倫 前三維 CES · 檔案碼 CE",
        "aliases": "金融業多寫「法令遵循主管」「法遵經理」，製造業寫「法務暨法遵經理」；同一職稱在銀行、保險與電子業的工作重心差很多。",
        "keywords": "控制點、簽核流程、留存證據、缺失改善"
      },
      "interviewBoundaryTitle": "面談先問清楚：你簽的是驗收還是審查意見",
      "interviewBoundaryQuestions": [
        "這份合約最後由誰簽核生效？我的簽章屬於業務驗收，還是法遵審查意見？",
        "如果發現承攬商與內部人員可能有關係，我可以先暫停流程嗎，還是必須往上報？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECS 與 CE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一份合約從需求到歸檔，經過兩道關卡",
      "summary": "左邊管服務怎麼交付，右邊管規定怎麼被證明遵守。兩條線在「可不可以簽」這一點交會：行政給出可交付的報價，法遵給出可放行的判斷。",
      "ariaLabel": "行政服務與法遵審查在同一份外包合約上的分工",
      "leftZoneTitle": "行政服務這一側",
      "leftSteps": [
        {
          "title": "訂服務標準",
          "detail": "寫清楚區域、頻率、到場時限與不合格的處理方式"
        },
        {
          "title": "核報價與預算",
          "detail": "拆人工、耗材與管理費，對照年度預算"
        },
        {
          "title": "驗收與請款",
          "detail": "依檢查紀錄扣款或確認付款"
        }
      ],
      "centerZoneTitle": "合約與簽核單",
      "upperBridge": {
        "title": "回報審查意見",
        "line1": "利益衝突申報",
        "line2": "簽核層級與留存"
      },
      "lowerBridge": {
        "title": "交付服務口徑",
        "line1": "頻率與到場時限",
        "line2": "驗收不合格怎麼扣"
      },
      "rightZoneTitle": "法遵這一側",
      "rightSteps": [
        {
          "title": "找出控制點",
          "detail": "哪些環節必須簽核、必須迴避、必須留紀錄"
        },
        {
          "title": "核對證據",
          "detail": "查申報表、比價紀錄與簽核時間順序"
        },
        {
          "title": "追蹤改善",
          "detail": "列缺失清單，確認改善是真的完成"
        }
      ]
    },
    "matrix": {
      "title": "八項對照：誰訂標準，誰決定能不能做",
      "summary": "兩個職稱都叫經理，考核對象卻完全不同。下表把交付物、簽核意義、指標、證據、節奏、衝突處理、入行與工具並列，幫你判斷自己適合哪一種壓力。",
      "roleAColumn": "行政服務經理",
      "roleBColumn": "法遵經理",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "deliverable",
          "dimension": "交付物",
          "roleA": "服務標準、預算執行表、驗收紀錄與承攬商考核結果。",
          "roleB": "控制點清單、審查意見、調查報告與改善驗證結論。",
          "defaultVisible": true
        },
        {
          "id": "signature",
          "dimension": "簽核代表什麼",
          "roleA": "確認服務達到約定標準，可以請款或續約。",
          "roleB": "確認流程與證據符合規定，可以放行或必須改善。",
          "defaultVisible": true
        },
        {
          "id": "metrics",
          "dimension": "被什麼指標考核",
          "roleA": "每坪成本、到場及時率、客訴件數、預算差異。",
          "roleB": "缺失改善完成率、審查覆蓋率、主管機關檢查缺失數、申訴處理時效。",
          "defaultVisible": true
        },
        {
          "id": "evidence",
          "dimension": "證據要求",
          "roleA": "檢查表、照片、工單紀錄，能證明服務真的做過。",
          "roleB": "申報表、比價紀錄、會議紀錄與時間順序，能證明決策過程正當。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "工作節奏",
          "roleA": "以按月請款與臨時報修為主，事情零碎、被打斷多。",
          "roleB": "以專案審查與檢查節點為主，忙閒不均、期限硬。",
          "defaultVisible": true
        },
        {
          "id": "conflict",
          "dimension": "遇到利益衝突",
          "roleA": "先想辦法保住服務，再往上報；常被要求在審查結論出來前先承諾時程。",
          "roleB": "先暫停流程、保全證據，再談業務影響；要承受「拖延」的抱怨。",
          "defaultVisible": false
        },
        {
          "id": "entry",
          "dimension": "入行路徑",
          "roleA": "多從行政專員、採購或物業管理轉上來，看的是管過多少坪數與多少家承攬商。",
          "roleB": "多從法務、內部稽核、風控或業務單位轉來，看的是處理過哪類檢查或改善專案。",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "工具與自動化",
          "roleA": "工單系統、合約台帳、預算表；工具能自動派工與統計到場時間，服務品質仍要現場判斷。",
          "roleB": "制度庫、簽核流程、審查清單；工具能檢索條文與比對申報，是否構成違規仍由人判斷。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "報價低了三成，合約能不能在週五簽",
      "summary": "紙面情境：一份清潔外包續約，報價比上期低三成。行政端算完發現低於人工成本，法遵端查到承攬商登記的代表人與公司一位主管同名。兩份意見指向同一個決定。",
      "triggerLabel": "異常報價與可能關聯同時出現：",
      "triggerBody": "行政依現行頻率與人數核算，報價比人工成本估算低約 10.1%，服務範圍沒有縮減。法遵在承攬商登記資料看到，代表人與公司一位部門主管同名，該主管尚未提出關係申報。合約原訂週五簽核。",
      "triggerCaveat": "公司、人物與數字皆為紙面設定，只用來練習判斷，不對應任何真實採購案。",
      "rows": [
        {
          "stage": "核服務與成本",
          "roleLabel": "行政服務經理",
          "tone": "roleA",
          "verifiedFacts": "依現行頻率、坪數與人數估算，報價比人工成本估算低約 10.1%；服務範圍未縮減。",
          "openGaps": "承攬商是否打算減少頻率或降低人力來壓成本，尚未確認。",
          "actionAndApproval": "出具成本分析與風險提示，建議暫緩簽核；是否調整服務範圍由業務主管決定。"
        },
        {
          "stage": "核關聯與流程",
          "roleLabel": "法遵經理",
          "tone": "roleB",
          "verifiedFacts": "承攬商登記資料中的代表人與公司一位主管同名；該主管未提出關係申報。",
          "openGaps": "同名不等於親屬關係，需本人申報並比對人事資料才能認定。",
          "actionAndApproval": "要求相關人員在簽核前完成申報，並暫停比價流程直到釐清；若確認關聯，依迴避規定更換評審人。"
        },
        {
          "stage": "決定是否放行",
          "roleLabel": "分管主管（模擬）",
          "tone": "roleA",
          "verifiedFacts": "成本分析與關聯線索都已完成書面紀錄，兩份意見都建議暫緩。",
          "openGaps": "備選承攬商的報價還沒取得，延期可能影響下個月的服務銜接。",
          "actionAndApproval": "簽核延後，先完成關聯釐清與補充比價；兩件事都結案後由分管主管核准，行政與法遵各自留存紀錄。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下合約可以進入簽核",
      "recoveryAcceptanceCriteria": "關聯關係有明確結論（確認或排除）、迴避安排已記錄、成本分析與補充比價齊備，且兩份意見都寫進簽核單後，才進入簽核。任一項缺漏就維持暫緩，不得以口頭同意取代。",
      "defenseLayerNote": "低價本身不是問題，說不清成本怎麼來的才是問題；同名本身也不是結論，沒有申報與比對才是問題。兩個職務各守住一段，證據鏈才完整。"
    },
    "payAndCerts": {
      "title": "核薪與資格：統計口徑不同，別把兩組數字硬減",
      "summary": "兩個職務在公開統計裡的可得程度不同：行政服務經理有單列職業資料，法遵經理的公開工資多以「其他經理」大類呈現。口徑不一致時，比結構比數字可靠。",
      "salaryHeading": "先看數字涵蓋誰，再談高低",
      "salaryBody": "美國 2025 年 5 月的職業工資統計中，行政服務經理（11-3012）有單列中位數；法遵經理（11-9199.02）在公開頁面顯示的工資則標註為「其他經理」大類，屬於父組口徑。一個是精確職業，一個是母體，直接相減會得出錯誤結論。\n\n臺灣方面，勞動部職類別薪資調查以職類與行業分類統計，兩個職務都沒有可直接對照的單一職稱數字。可用的做法是拆結構：行政端看管理坪數、承攬合約金額與帶多少人；法遵端看所在行業（銀行、保險、電子業差異明顯）、是否直接向董事會或總機構報告、是否帶團隊。\n\n談薪水時把本薪、績效基數、年終發放條件與各項加給分列。管理職還要問簽核權限：能獨立核准多少金額的合約、能否否決業務決定，這兩項通常比職級名稱更能解釋收入差距。",
      "certs": [
        {
          "name": "法令遵循相關專業訓練",
          "officialScope": "金融業對法令遵循人員的資格條件與在職訓練另有主管機關要求，其他行業多由企業自行規定；本頁未附主管機關連結，投考前以金管會現行公告為準。",
          "workplaceBoundary": "訓練時數與資格條件不等於簽核權限，實際授權來自公司內部規定與任命文件。",
          "verificationTips": "確認職缺要求的是主管機關規定的資格條件，還是公司自訂的加分項，兩者查核方式不同。",
          "officialLinks": [
            {
              "label": "勞動部：114 年職類別薪資調查",
              "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
              "note": "職類層級薪資參考，非單一職缺起薪。"
            },
            {
              "label": "O*NET：Compliance Managers 11-9199.02",
              "href": "https://www.onetonline.org/link/details/11-9199.02",
              "note": "美國職務任務對照；工資為父組口徑，不代表臺灣行情。"
            }
          ]
        },
        {
          "name": "採購與承攬相關作業規範",
          "officialScope": "民間企業的採購依內部採購辦法與核決權限表辦理；承攬公部門標案時，履約與分包另受契約與相關規定拘束。",
          "workplaceBoundary": "任職民間企業時，政府採購法不當然適用；但若承攬政府標案，履約與分包仍受契約與相關規定拘束。",
          "verificationTips": "看公司核決權限表寫的金額級距，確認自己的簽核位置，再問採購案是否需要法遵或稽核會簽。",
          "officialLinks": [
            {
              "label": "O*NET：Administrative Services Managers 11-3012.00",
              "href": "https://www.onetonline.org/link/details/11-3012.00",
              "note": "美國職務任務對照，用於理解設施與承攬管理的職責範圍。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "談薪水前先問三件事",
      "interviewChecklistQuestions": [
        {
          "label": "簽核權限",
          "question": "這個職務能獨立核准多少金額的合約？哪些事項必須往上簽？"
        },
        {
          "label": "報告線",
          "question": "法遵職務向誰報告？業務主管能不能修改我的審查結論？"
        },
        {
          "label": "考核方式",
          "question": "績效按成本節省、缺失改善完成率還是檢查缺失數計算？權重各是多少？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：你想練的能力與你受得了的壓力",
      "summary": "行政的成就感來自事情辦成，法遵的成就感來自風險被擋下。兩種成就感的代價不同，先分開確認再選。",
      "skillsHeading": "我想練的能力",
      "skillsOptions": [
        {
          "id": "spec-writing",
          "track": "roleA",
          "label": "把模糊需求寫成可驗收的條款",
          "summary": "願意為「每天兩次」「兩小時到場」找到可以被檢查的證據。",
          "interviewQuestions": [
            "現行合約裡，服務不合格怎麼扣款？由誰認定？"
          ]
        },
        {
          "id": "cost-model",
          "track": "roleA",
          "label": "拆解一份報價的真實成本",
          "summary": "願意拆人工、耗材與管理費，判斷低價是不是靠減配換來的。",
          "interviewQuestions": [
            "有沒有歷史單價或成本估算表可以參考？"
          ]
        },
        {
          "id": "control-design",
          "track": "roleB",
          "label": "把流程拆成控制點",
          "summary": "願意找出必須簽核、必須迴避、必須留紀錄的環節。",
          "interviewQuestions": [
            "法遵審查在業務流程的哪一步介入？能不能提前？"
          ]
        },
        {
          "id": "evidence-review",
          "track": "roleB",
          "label": "用證據下結論而不是憑印象",
          "summary": "願意核對申報表、時間順序與比價紀錄，再形成意見。",
          "interviewQuestions": [
            "審查意見需要哪些附件？由誰覆核？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "fragmented",
          "track": "roleA",
          "label": "被打斷的日常",
          "summary": "能接受一天裡反覆處理報修、客訴與臨時需求，計畫常被打亂。",
          "interviewQuestions": [
            "一天大約處理多少件臨時工單？有沒有值班輪替？"
          ]
        },
        {
          "id": "vendor-pressure",
          "track": "roleA",
          "label": "與承攬商反覆協商",
          "summary": "能接受為價格與服務標準來回談，也要頂住內部催辦。",
          "interviewQuestions": [
            "承攬商考核結果真的會影響續約嗎？"
          ]
        },
        {
          "id": "block-pressure",
          "track": "roleB",
          "label": "擋住業務進度的壓力",
          "summary": "能接受在業務催促下堅持先補齊證據，並承受被抱怨效率的責任。",
          "interviewQuestions": [
            "如果我不同意放行，業務單位能不能直接找我的上級推翻？"
          ]
        },
        {
          "id": "regulatory-cycle",
          "track": "roleB",
          "label": "檢查節點與集中加班",
          "summary": "能接受檢查前的集中準備與期限壓力，也能適應平時相對安靜的節奏。",
          "interviewQuestions": [
            "一年大約幾次外部檢查？準備期多長？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次承攬商續約舉例：誰訂的標準、誰簽核、出問題時誰負責？"
      ],
      "crossTrackNote": "兩欄也可以跨職務使用。用特定公司的簽核權限、報告線與考核指標，判斷這個管理職缺是不是你以為的那種管理職。",
      "offlinePrintHint": "列印後分別勾選能力與條件，再把雇主提到的規定名稱或簽核流程寫在空白處。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙面試做：一份報價，兩種意見",
      "summary": "任選一軌，依下面資料寫一份意見。全程紙面，不需要系統權限。",
      "publicLinksHeading": "可查的公開資料：",
      "publicLinks": [
        {
          "label": "O*NET：行政服務經理 11-3012.00",
          "href": "https://www.onetonline.org/link/details/11-3012.00",
          "note": "任務條目，用於對照職責，不代表臺灣的任用資格。"
        },
        {
          "label": "O*NET：法遵經理 11-9199.02",
          "href": "https://www.onetonline.org/link/details/11-9199.02",
          "note": "任務條目，用於對照審查與調查職責。"
        }
      ],
      "factSummaryHeading": "口徑說明與模擬資料：",
      "taskA": {
        "title": "行政軌・成本與交付意見",
        "instruction": "寫出報價與成本的差額、可能被壓縮的環節，以及你建議簽或緩，附一項查證條件。"
      },
      "taskB": {
        "title": "法遵軌・審查意見",
        "instruction": "寫出要補的申報、應迴避的人、放行前必須完成的動作，以及留存資料。"
      },
      "rubricTitle": "對照樣答",
      "rubricHeading": "每軌三項",
      "rubricPassRule": "兩項共用加所選一軌，逐條核對。",
      "rubricItems": [
        "共用一｜算出差額並寫出依據，不用「感覺偏低」代替數字。",
        "共用二｜把同名寫成待查線索，不直接認定為關聯關係。",
        "行政軌｜寫出暫緩或簽核的建議，並列承攬商須補的證明。",
        "法遵軌｜列出迴避安排與放行條件，說明留存哪些資料。"
      ],
      "sampleAnswerALabel": "行政軌樣答：",
      "sampleAnswerA": "本期報價 151 萬元，估計人工 168 萬元，151−168＝−17 萬元；較上期的降幅另算。同名是待查線索，還不能認定關係。建議暫緩簽約，請承攬商補人力配置、投保或工資紀錄及成本差說明，再補比價。",
      "sampleAnswerBLabel": "法遵軌樣答：",
      "sampleAnswerB": "151−168＝−17 萬元，報價低於估計人工。審查意見（紙面模擬）：承攬商代表人與公司部門主管同名，屬待查線索，需本人書面申報並由人事比對。查清前該主管不得參與評審，須更換評審人並記錄迴避。放行條件：申報完成、關聯結論明確、比價紀錄齊備。以上資料歸入合約檔案。",
      "showPublicLinkNotes": true,
      "factSummary": "口徑說明。 行政服務經理有單列職業工資；法遵經理公開工資以「其他經理」大類呈現，兩者不能直接相減。\n\n模擬資料。 某辦公大樓清潔外包續約，面積 1.8 萬平方公尺，上期年費 216 萬元，本期報價 151 萬元。服務範圍未變：公共區域每日兩次清潔、兩小時到場。依現行人力與基本工資估算，人工成本約 168 萬元。承攬商代表人與公司一位部門主管同名，該主管未提出關係申報。合約原訂週五簽核。"
    },
    "tools": {
      "title": "先定位你卡在哪一步",
      "summary": "管理職的困惑常常不是「選哪個職業」，而是「這個職缺到底管什麼」。四個入口分別對應興趣、條件、職務內容與行動紀錄。",
      "cards": [
        {
          "id": "compare",
          "badge": "核權限",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "把行政管理與法遵管理放在一起，看任務、權限與工作環境的差別。",
          "purposeHint": "兩個職缺都寫「經理」，卻看不出誰有否決權時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記問題",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把簽核金額、報告線與考核權重整理成一頁追問清單。",
          "purposeHint": "面談時想問權限，但不想顯得太強勢。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "霍蘭德職業興趣測驗",
          "description": "看你對規則、協調、說服與資料處理的活動偏好。",
          "purposeHint": "還沒決定走業務支援還是走監督條線。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核條件",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的加班節奏、衝突強度與責任壓力。",
          "purposeHint": "擔心自己受不了法遵「擋人」的壓力。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "行政服務經理",
          "href": "/zh-TW/career/jobs/administrative-services-managers"
        },
        {
          "label": "法遵經理",
          "href": "/zh-TW/career/jobs/compliance-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "行政服務經理和法遵經理怎麼選？",
        "answer": "看你更願意為哪種結果負責。願意為服務準時交付、成本不超預算負責，選行政方向；願意為流程有據可查、風險被提前擋下負責，選法遵方向。判斷方法很直接：看這個職缺第一份獨立產出是驗收單還是審查意見，再看它的簽章能不能讓業務停下來。"
      },
      {
        "id": "salary-scope",
        "question": "為什麼這兩個職務的工資不能直接比？",
        "answer": "因為統計涵蓋範圍不同。美國 2025 年 5 月資料中，行政服務經理有單列職業中位數；法遵經理在公開頁面顯示的工資標註為「其他經理」大類，屬母體口徑。臺灣的職類別薪資調查也沒有可直接對照的單一職稱數字。口徑不同就相減，得到的差額沒有意義。\n\n同縣市同職等，以保證發薪月數換算底薪，稽核期的值勤與績效另列。行政看採購與廠商驗收，法遵看控制測試與改善追蹤。如果職務只有排會或轉寄核可單，難留下可呈現的責任實績。"
      },
      {
        "id": "entry",
        "question": "沒有法律背景可以做法遵嗎？",
        "answer": "可以，但要看行業。製造業的環境、安全與商業行為法遵，常由工程、生產或稽核背景的人轉入；金融與醫藥的監管法遵更看重條文能力。轉職時最有效的準備不是考證，而是拿一份真實的檢查清單，逐條對照自己做過的事，看能覆蓋幾項。"
      },
      {
        "id": "conflict",
        "question": "發現承攬商可能和內部人有關係，該先做什麼？",
        "answer": "先固定事實，再談結論。要做的是：記錄你看到的登記資料、要求相關人員書面申報、確認評審是否需要迴避、把過程寫進簽核單。同名只是線索，不能直接認定關聯；但也不能因為「可能只是同名」就不記錄。順序錯了，後面再補資料也很難說清楚。"
      },
      {
        "id": "authority",
        "question": "法遵經理能直接否掉一個專案嗎？",
        "answer": "取決於公司給這個職務的授權。多數企業的法遵有「暫停建議權」，最終決定權在分管主管或法遵委員會；受高度監理的行業，特定事項可能須經法遵簽核才能辦理。面談時問清楚：我的意見是建議還是必須執行，被推翻時要不要留下書面紀錄。"
      },
      {
        "id": "automation",
        "question": "2026 年，工具能替這兩個職務做哪些事？",
        "answer": "行政端，工單系統能自動派工、統計到場時間、產出月報；法遵端，工具能檢索制度條文、比對申報資料、提醒簽核逾時。兩邊的共同點是：工具讓「記錄與比對」變快，但「這家承攬商能不能簽」「這個行為算不算違規」仍要人判斷並簽章。目前沒有可靠資料支持用某個比例描述替代程度。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "職務內容與工資口徑",
        "links": [
          {
            "label": "O*NET：Administrative Services Managers 11-3012.00",
            "href": "https://www.onetonline.org/link/details/11-3012.00",
            "note": "任務與工作要求條目；工資單列至該職業。"
          },
          {
            "label": "O*NET：Compliance Managers 11-9199.02",
            "href": "https://www.onetonline.org/link/details/11-9199.02",
            "note": "任務條目；頁面顯示的工資標註為「其他經理」大類口徑。"
          },
          {
            "label": "勞動部：114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "職類與行業層級統計，不能直接換算單一職缺起薪。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎麼讀這些數字",
        "links": [
          {
            "label": "BLS：工資分位定義",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "說明第 10、25、75、90 分位的意義，避免把分位當平均值。"
          },
          {
            "label": "BLS：OEWS 調查方法",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "調查設計、涵蓋範圍與限制。"
          }
        ]
      },
      {
        "id": "projections",
        "title": "就業預測",
        "links": [
          {
            "label": "BLS：職業預測與特徵表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "行政服務經理 2025–2035 成長 5.2%、淨增 14,400 人、年均空缺 22,000；法遵經理所屬大類成長 4.9%。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "agents-and-business-managers-of-artists-performers-and-athletes-vs-meeting-convention-and-event-planners",
    "locale": "zh",
    "title": "演艺经纪 vs 会展策划：一场年会，谁签档期、谁签场地",
    "shortTitle": "演艺经纪 vs 会展策划",
    "description": "同一场八百人的企业年会，经纪谈的是艺人档期、演出费与分成，策划谈的是场地、流程、供应商与安全许可。本文比较两个岗位的合约对象、风险归属与收入结构。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "年会前两周，一边在电话里谈艺人能不能提前一天到场彩排，一边在核对场地的消防核定人数和搭建时间。经纪卖的是“谁能来、来多久、多少钱”，要对艺人档期和合约负责；策划卖的是“这场活动能不能按时、按预算、按安全要求落地”，要对场地、供应商和现场负责。同一张演出合同，一个签的是演出方，一个签的是承办方。",
      "roleA": {
        "badgeTitle": "演艺经纪（经纪及业务经理）",
        "riasecLabel": "霍兰德 前三维 ESC",
        "aliases": "常见叫法有“艺人经纪”“演员经纪人”“演出经纪”；招聘里也写“艺人统筹”“经纪助理”。体育方向另有“运动员经纪人”，赛事代理的规则与演艺不同。",
        "keywords": "档期、合约条款、演出费、分成与结算"
      },
      "roleB": {
        "badgeTitle": "会展与活动策划经理",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "招聘常见“活动策划经理”“会展项目经理”“会务主管”；甲方市场部、公关公司与场馆运营方都有类似岗位，侧重点不同。",
        "keywords": "方案、预算、供应商、现场执行与安全"
      },
      "interviewBoundaryTitle": "面试先问：你签的是哪一头",
      "interviewBoundaryQuestions": [
        "这份合同里，我代表的是艺人一方还是承办一方？出问题时由谁对外承担？",
        "临时变更（改期、加节目、超时）由谁批准，费用怎么算进结算单？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ESC 与 ECS。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一场演出从邀约到结算，中间隔着两份合同",
      "summary": "左边把艺人带到现场，右边把现场准备好。两条线在一份演出确认单上交接：谁到场、几点到场、唱几首、超时怎么算，都要在同一张纸上写清楚。",
      "ariaLabel": "演艺经纪与活动策划在同一场演出中的分工与交接",
      "leftZoneTitle": "经纪这一侧",
      "leftSteps": [
        {
          "title": "谈档期与报价",
          "detail": "确认日期、场次、时长与是否含彩排"
        },
        {
          "title": "落合约条款",
          "detail": "写清演出内容、付款节点与违约处理"
        },
        {
          "title": "跟场与结算",
          "detail": "核对实际演出与合约是否一致，再走结算"
        }
      ],
      "centerZoneTitle": "演出确认单",
      "upperBridge": {
        "title": "回交现场条件",
        "line1": "场地核定与流程表",
        "line2": "超时与加项的费用"
      },
      "lowerBridge": {
        "title": "交艺人需求",
        "line1": "到场时间与彩排时长",
        "line2": "舞台与后台条件"
      },
      "rightZoneTitle": "策划这一侧",
      "rightSteps": [
        {
          "title": "定方案与预算",
          "detail": "排流程、定场地、拆供应商报价"
        },
        {
          "title": "办许可与报批",
          "detail": "按活动规模确认安全许可与场地要求"
        },
        {
          "title": "现场执行与复盘",
          "detail": "按流程表推进，记录变更与超支"
        }
      ]
    },
    "matrix": {
      "title": "七项对照：卖人还是卖场",
      "summary": "两个岗位都在“活动”这条产业链上，但交易对象完全不同。下表把合约对象、收入结构、风险承担、工作节奏、体力消耗、入行门槛与工具放在一起。",
      "roleAColumn": "演艺经纪",
      "roleBColumn": "会展与活动策划",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "counterparty",
          "dimension": "跟谁签、签什么",
          "roleA": "与演出方、主办方或艺人本人签经纪或演出合约，核心条款是档期、场次、报酬与分成。",
          "roleB": "与场地方、搭建商、餐饮、安保等多家供应商签服务合同，核心条款是交付时间、验收标准与违约责任。",
          "defaultVisible": true
        },
        {
          "id": "income",
          "dimension": "收入怎么来",
          "roleA": "多为底薪加佣金，佣金按演出费比例提取；头部与新人差距极大，收入波动明显。",
          "roleB": "多为固定薪资加项目奖金，奖金与项目毛利或客户满意度挂钩；收入相对平稳。",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "主要风险落在谁身上",
          "roleA": "艺人临时解约、舆情、档期冲突，损失往往体现为违约金与关系破裂。",
          "roleB": "场地变更、审批未过、天气与安全事故，损失体现为超支与现场事故责任。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏",
          "roleA": "以项目周期为单位，谈成前密集沟通，谈成后进入执行与跟场。",
          "roleB": "以活动日期为硬节点，前期筹备长、现场几天高强度。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与情绪负荷",
          "roleA": "大量电话与饭局式沟通，要处理艺人情绪与家属意见。",
          "roleB": "现场长时间站立、搬物料、协调突发，活动结束常连夜撤场。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行门槛",
          "roleA": "演出经纪业务按规定需具备演出经纪人员资格；行业更看重人脉与带过哪些艺人。",
          "roleB": "多从执行、会务或市场岗做起，看的是独立办过多大规模的活动；大型活动还涉及安全许可。",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "工具与自动化",
          "roleA": "档期表、合约模板、结算单；工具能整理条款与提醒节点，判断艺人价值仍靠人。",
          "roleB": "预算表、流程表、供应商清单、现场对讲；工具能排期与比价，现场应变仍靠人。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "艺人要加唱两首，超时谁付钱",
      "summary": "纸面情境：一场八百人的企业年会，演出合同写明四首歌、四十分钟。现场气氛好，主办方希望加唱两首，场馆按小时收超时费。经纪、策划与主办三方要在十分钟内做决定。",
      "triggerLabel": "现场加项与场馆时限冲突：",
      "triggerBody": "演出已进行三十五分钟，主办方口头要求加唱两首。场馆规定二十二点三十分后按每小时计收超时费，安保与保洁需同步延时。合同未约定加唱条款，只写“演出内容以确认单为准”。",
      "triggerCaveat": "活动、金额与人物均为纸面设定，用于练习现场判断，不对应任何真实演出。",
      "rows": [
        {
          "stage": "确认能不能加",
          "roleLabel": "演艺经纪",
          "tone": "roleA",
          "verifiedFacts": "合同约定四首、四十分钟，未含加唱；艺人本人愿意加唱两首。",
          "openGaps": "加唱是否影响次日行程、是否涉及额外授权，现场无法确认。",
          "actionAndApproval": "口头同意不构成变更；由经纪出具书面加项确认，注明曲目、时长与费用，由买方、经纪方和场地方三方签字。"
        },
        {
          "stage": "算清现场成本",
          "roleLabel": "会展与活动策划",
          "tone": "roleB",
          "verifiedFacts": "场馆二十二点三十分后按小时计费；安保与保洁需延时，费用按合同单价加收。",
          "openGaps": "加唱时长未定，超时费无法估算到具体金额。",
          "actionAndApproval": "给出两种方案：加唱一首控制在时限内，或加唱两首并承担一小时超时费；由主办方书面确认。"
        },
        {
          "stage": "决定并留痕",
          "roleLabel": "主办方代表（模拟）",
          "tone": "roleA",
          "verifiedFacts": "加项费用与超时费均可估算，三方对事实无争议。",
          "openGaps": "预算是否还有余量未核，需财务次日确认。",
          "actionAndApproval": "主办方选择加唱两首并承担超时费，三方在变更单上签字；费用计入结算，次日补财务确认。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下这场加项算结清",
      "recoveryAcceptanceCriteria": "变更单写明曲目、时长、加项费用与超时费承担方，三方签字齐全，且结算单与变更单金额一致，才算结清。只有口头同意或微信记录而未落到变更单的，按原合同执行。",
      "defenseLayerNote": "现场的热度不是合约，口头同意也不是。经纪守的是艺人权益与合约边界，策划守的是现场成本与安全时限，两边都留痕，事后才不用各说各话。"
    },
    "payAndCerts": {
      "title": "收入结构与资格：一个靠分成，一个靠项目",
      "summary": "两个岗位在中国大陆都没有单列的官方职业工资。可比的是计价方式：经纪看佣金比例与艺人量级，策划看项目规模与毛利。",
      "salaryHeading": "先看钱怎么算，再看能拿多少",
      "salaryBody": "公开工资统计没有单列“演艺经纪”或“会展策划”，行业大类均值不能替代岗位收入。境外可比数据能提供结构参考：美国 2025 年 5 月的职业统计里，演艺经纪（13-1011）中位年薪约 82,890 美元，第 90 分位约 284,570 美元；会展策划（13-1121）中位约 61,160 美元，第 90 分位约 101,700 美元。前者分布极散，后者相对集中，这反映的是佣金制与固定薪资的差别，不是能力高低。\n\n国内的经纪岗常见“底薪加提成”，提成基数是演出费、代言费还是净收入，必须在合同里写清；带新人与带成熟艺人的分成比例差别很大。策划岗常见“月薪加项目奖金”，奖金与项目毛利挂钩时，要问清毛利怎么算、垫资谁承担、尾款回收周期多长。\n\n两类岗位都有隐性成本：经纪要自付大量社交与差旅；策划在活动期要连续熬夜，且垫付物料款的情况并不少见。谈 offer 时把这些折算成现金再比较。",
      "certs": [
        {
          "name": "演出经纪人员资格",
          "officialScope": "按《演出经纪人员管理办法》，从事演出经纪活动的人员需取得演出经纪人员资格，并按规定办理注册。",
          "workplaceBoundary": "资格是行业准入条件，不等于可以代理任何艺人；具体代理关系仍以书面经纪合同为准。",
          "verificationTips": "核对当年资格认定考试公告与注册信息，再看招聘公告写的是“需持证”还是“优先”。",
          "officialLinks": [
            {
              "label": "O*NET：Agents and Business Managers 13-1011.00",
              "href": "https://www.onetonline.org/link/details/13-1011.00",
              "note": "美国职业任务对照，不代表中国大陆准入。"
            },
            {
              "label": "国家统计局：2025 年城镇单位就业人员年平均工资",
              "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
              "note": "行业大类均值，未单列本两职业。"
            }
          ]
        },
        {
          "name": "大型群众性活动安全许可",
          "officialScope": "按《大型群众性活动安全管理条例》，预计参加人数达到规定规模的活动，承办者须依法申请安全许可。",
          "workplaceBoundary": "许可由承办者申请，场馆、搭建与安保各自承担相应责任；有策划经验不等于自动具备申请资格。",
          "verificationTips": "看活动规模是否达到许可门槛、承办主体是谁，再确认场地的核定人数与消防要求。",
          "officialLinks": [
            {
              "label": "O*NET：Meeting, Convention and Event Planners 13-1121.00",
              "href": "https://www.onetonline.org/link/details/13-1121.00",
              "note": "美国职业任务对照，许可要求以中国大陆法规为准。"
            },
            {
              "label": "BLS：OEWS 数据表入口",
              "href": "https://www.bls.gov/oes/tables.htm",
              "note": "境外工资对照来源，仅作结构参考。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "谈条件前先问三件事",
      "interviewChecklistQuestions": [
        {
          "label": "提成或奖金口径",
          "question": "提成基数是合同额还是净收入？项目奖金的毛利怎么算？"
        },
        {
          "label": "垫资与报销",
          "question": "差旅、物料、场地方定金由谁先垫？报销周期多久？"
        },
        {
          "label": "责任边界",
          "question": "现场出事故或艺人违约时，我的责任到哪里？公司有没有相应保险？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：你想练的本事与你受得了的生活",
      "summary": "经纪的本事在人和合约，策划的本事在流程和现场。两种生活节奏差别很大，先分开确认。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "negotiate",
          "track": "roleA",
          "label": "把一单生意谈到双方能签",
          "summary": "愿意在价格、档期与独家条款之间找平衡，并把口头共识变成文字。",
          "interviewQuestions": [
            "新人的第一单一般由谁带谈？有没有合约模板可用？"
          ]
        },
        {
          "id": "artist-care",
          "track": "roleA",
          "label": "处理艺人的情绪与预期",
          "summary": "愿意在艺人和主办方之间做缓冲，也要能说不。",
          "interviewQuestions": [
            "艺人临时改需求时，公司一般怎么处理？"
          ]
        },
        {
          "id": "budget-control",
          "track": "roleB",
          "label": "把预算控制在可解释的范围",
          "summary": "愿意逐项拆供应商报价，并记录每一次变更带来的费用变化。",
          "interviewQuestions": [
            "项目超支时怎么复盘？责任怎么划分？"
          ]
        },
        {
          "id": "run-of-show",
          "track": "roleB",
          "label": "写出别人能执行的流程表",
          "summary": "愿意把时间、人员、物料与应急方案写到分钟级。",
          "interviewQuestions": [
            "流程表由谁最终确认？现场变更谁有权决定？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的生活",
      "conditionsOptions": [
        {
          "id": "social-load",
          "track": "roleA",
          "label": "大量社交与应酬",
          "summary": "能接受下班后仍在维护关系，也接受这类时间不都算加班。",
          "interviewQuestions": [
            "应酬费用怎么报？有没有明确的接待标准？"
          ]
        },
        {
          "id": "income-swing",
          "track": "roleA",
          "label": "收入随项目波动",
          "summary": "能接受淡季收入低、旺季连轴转，并为这种波动留出现金缓冲。",
          "interviewQuestions": [
            "提成什么时候结算？艺人解约后已谈成的项目怎么算？"
          ]
        },
        {
          "id": "onsite-days",
          "track": "roleB",
          "label": "连续现场与撤场",
          "summary": "能接受活动期长时间站立、搬物料和通宵撤场。",
          "interviewQuestions": [
            "一场活动通常配几名执行？撤场到几点？"
          ]
        },
        {
          "id": "client-change",
          "track": "roleB",
          "label": "客户反复改需求",
          "summary": "能接受方案改到最后一刻，并用变更单保护自己。",
          "interviewQuestions": [
            "客户临时加需求时，加价流程是什么？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一场活动举例：谁定的预算、谁签的场地、现场出问题时谁拍的板？"
      ],
      "crossTrackNote": "两栏也能跨岗用。用具体公司的提成规则、垫资安排与现场授权，判断这份工作是不是你想的那种“热闹”。",
      "offlinePrintHint": "打印后分别勾选本事与生活，再把面试官提到的合同名称或流程节点记在旁边。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：加唱两首，钱谁出",
      "summary": "任选一轨，按下面的材料写一份现场意见。纸面完成，不需要任何系统。",
      "publicLinksHeading": "可查的公开资料：",
      "publicLinks": [
        {
          "label": "O*NET：演艺经纪 13-1011.00",
          "href": "https://www.onetonline.org/link/details/13-1011.00",
          "note": "任务条目，用于对照职责。"
        },
        {
          "label": "O*NET：会展策划 13-1121.00",
          "href": "https://www.onetonline.org/link/details/13-1121.00",
          "note": "任务条目，用于对照现场执行职责。"
        }
      ],
      "factSummaryHeading": "口径说明与模拟数据：",
      "taskA": {
        "title": "经纪轨 · 变更确认",
        "instruction": "写加唱是否同意、费用与付款方式，谁签字，以及不签字的后果。"
      },
      "taskB": {
        "title": "策划轨 · 现场成本意见",
        "instruction": "写超时与延时的成本、两个可选方案，以及需要谁书面确认。"
      },
      "rubricTitle": "对照样答",
      "rubricHeading": "每轨三项",
      "rubricPassRule": "两项共用加所选一轨，逐条核对。",
      "rubricItems": [
        "共用一｜指出合同未约定加唱，口头同意不构成变更。",
        "共用二｜把加项费用与超时费用分开列，不混成一个数。",
        "经纪轨｜给出加唱条件与签字方，写明未签则按原合同执行。",
        "策划轨｜给出两个方案并标明时限，写明由主办方书面确认。"
      ],
      "sampleAnswerALabel": "经纪轨样答：",
      "sampleAnswerA": "两首加唱共十分钟，22:34 结束。每首 2 万元，共 4 万元，活动后七个工作日内支付；场地超时另计。原合同没加唱条款，口头不算变更。主办、经纪和场馆代表各签变更单才生效；未签按原合同四首，次日行程不变。",
      "sampleAnswerBLabel": "策划轨样答：",
      "sampleAnswerB": "一首 22:29 结束，艺人费 2 万元，场地加价 0；两首 22:34 结束，艺人费 4 万元，场租超时 8,000 加安保保洁 3,000 元。过 22:30 的第一小时由主办承担。原合同没加唱条款，口头不算。主办书面选方案，经纪与场馆代表同签后执行。",
      "showPublicLinkNotes": true,
      "factSummary": "口径说明。 演出内容以书面确认单为准，口头同意不构成变更。\n\n模拟数据。 八百人企业年会，演出合同写明四首歌、四十分钟，演出费 30 万元。已演三十五分钟，主办方要求加唱两首。场馆二十二点三十分后按每小时 8,000 元收超时费，安保与保洁同步延时，合计约 3,000 元。合同未约定加唱条款。\n\n22:24 四首原定节目全部唱完，四十分钟是预留上限，实际用时三十五分钟。每首加唱五分钟，22:30 后场租按启用一小时计，安保与保洁加价仅在超时后发生。艺人加项每首 2 万元，活动后七个工作日内付。主办、经纪与场馆代表在同一张变更单分别签核；次日行程不变。"
    },
    "tools": {
      "title": "先看你卡在哪一步",
      "summary": "活动行业的岗位名称很杂，先把“谈人”和“办事”分开，再决定往哪边走。四个入口对应四种卡点。",
      "cards": [
        {
          "id": "compare",
          "badge": "核分工",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "把演艺经纪与活动策划放在一起，对照任务、客户与工作环境。",
          "purposeHint": "两份招聘都写“活动”，却分不清谁对合约负责时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记条件",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把提成口径、垫资安排与现场授权写成一页追问清单。",
          "purposeHint": "面试时想问钱怎么算，但不知道怎么开口。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你对说服、组织活动与人际协调的偏好强度。",
          "purposeHint": "喜欢热闹但不确定自己适合谈人还是办事。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核节奏",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的不规律作息、应酬强度与现场压力。",
          "purposeHint": "担心自己受不了通宵撤场或长期应酬。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "演艺经纪",
          "href": "/zh/career/jobs/agents-and-business-managers-of-artists-performers-and-athletes"
        },
        {
          "label": "会展与活动策划",
          "href": "/zh/career/jobs/meeting-convention-and-event-planners"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "演艺经纪和会展策划怎么选？",
        "answer": "看你更愿意对什么负责。愿意为一个人的职业选择和合约负责，也能承受关系波动，选经纪方向；愿意为一场活动的落地、预算和安全负责，选策划方向。最简单的判断：看这份工作的第一份产出是合约还是流程表。"
      },
      {
        "id": "license",
        "question": "做演艺经纪一定要考证吗？",
        "answer": "按《演出经纪人员管理办法》，从事演出经纪活动需取得演出经纪人员资格并按规定注册。资格是行业准入条件，但不等于可以代理任何艺人，具体代理关系仍以书面经纪合同为准。招聘写“优先”时也要问清楚：是没有证也能做执行，还是必须持证才能签合约。"
      },
      {
        "id": "pay",
        "question": "两个岗位的收入能直接比吗？",
        "answer": "不能。国内公开统计没有单列这两个职业，行业均值替代不了岗位收入。境外数据能看分布：美国 2025 年 5 月，演艺经纪中位年薪约 82,890 美元、第 90 分位约 284,570 美元；会展策划中位约 61,160 美元、第 90 分位约 101,700 美元。两组的中位数到第 90 分位间距不同；该统计不能按职业拆出固定薪资、佣金或项目奖金各占多少。\n\n同城同资历可按保证月数算底薪；经纪应查提成基数是否扣除经纪成本和项目实际回款，策划查加场、搭建、交通谁付。等级应看能谈合约或能管理预算，而非仅接电话排期。"
      },
      {
        "id": "safety",
        "question": "办一场大型活动，安全许可谁负责？",
        "answer": "按《大型群众性活动安全管理条例》，达到规定规模的活动由承办者依法申请安全许可。策划岗通常负责准备材料与对接，但申请主体是承办者。入职前要确认：公司是承办方还是执行方，场地核定人数是多少，超员时谁有权停止入场。"
      },
      {
        "id": "change",
        "question": "现场临时加项，怎么避免扯皮？",
        "answer": "把口头变成书面。加项单至少要写清：加什么、加多久、多少钱、谁承担、什么时候付。金额可以后补，但签字不能后补。经纪与策划各自保留一份，结算时以加项单为准，而不是以现场谁声音大为准。"
      },
      {
        "id": "automation",
        "question": "2026 年，工具能替这两个岗位做什么？",
        "answer": "经纪侧，工具能整理合约条款、提醒档期冲突、生成结算单草稿；策划侧，工具能排流程、比价、做预算表与签到统计。两边都无法替代的是判断：这个艺人值不值这个价、这场活动要不要为安全缩减规模。工具给的是草稿和清单，签字与拍板仍由人承担。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "职业任务与工资对照",
        "links": [
          {
            "label": "O*NET：Agents and Business Managers of Artists, Performers, and Athletes",
            "href": "https://www.onetonline.org/link/details/13-1011.00",
            "note": "2025 年 5 月中位年薪 82,890 美元，就业 12,620 人。"
          },
          {
            "label": "O*NET：Meeting, Convention, and Event Planners",
            "href": "https://www.onetonline.org/link/details/13-1121.00",
            "note": "2025 年 5 月工资中位 61,160 美元；172,100 为另列预测就业基期。"
          },
          {
            "label": "BLS：OEWS 数据表",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "分位与行业表来源；用于结构对照，不是中国大陆工资。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎么读这些数字",
        "links": [
          {
            "label": "BLS：工资分位定义",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "解释第 10、25、75、90 分位，避免把分位当平均。"
          },
          {
            "label": "BLS：就业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "会展策划 2025–2035 增长 5.8%、年均空缺约 16,800。"
          }
        ]
      },
      {
        "id": "cn-context",
        "title": "中国大陆背景",
        "links": [
          {
            "label": "国家统计局：2025 年城镇单位就业人员年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "行业大类均值，未单列本两职业。"
          },
          {
            "label": "人力资源社会保障部：2022 年版职业分类大典",
            "href": "https://www.mohrss.gov.cn/wap/xw/rsxw/202209/t20220929_487969.html",
            "note": "职业名称与分类来源，用于核对岗位名称。"
          }
        ]
      },
      {
        "id": "us-oews-job-count",
        "title": "美国两岗同表就业",
        "links": [
          {
            "label": "BLS May 2025 OEWS national release",
            "href": "https://www.bls.gov/news.release/archives/ocwage_05152026.htm",
            "note": "同一雇员调查中的两岗就业行。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "agents-and-business-managers-of-artists-performers-and-athletes-vs-meeting-convention-and-event-planners",
    "locale": "en",
    "title": "Talent Agents vs. Event Planners: Who Books the Artist and Who Books the Room",
    "shortTitle": "Talent Agents vs. Event Planners",
    "description": "On one corporate gala, the agent owns the artist's calendar and fee while the planner owns the venue, the permit and the run of show. A comparison of contracts, risk, pay shape and the two very different licenses involved.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Two weeks before an 800-person gala, one person is on the phone about whether the act can rehearse a day early, and the other is checking the venue's posted occupancy and load-in window. The agent sells who is available, for how long, at what price, and answers for the artist's calendar. The planner sells whether the event can happen on time, on budget and within the fire code, and answers for the room. Same performance contract, opposite sides of it.",
      "roleA": {
        "badgeTitle": "Talent agent",
        "riasecLabel": "Holland top 3 ESC",
        "aliases": "Titles include talent agent, booking agent, artist manager and, in sports, athlete agent or contract advisor; California licenses talent agencies and New York City licenses employment agencies, so the legal wrapper changes with the market.",
        "keywords": "availability, contract terms, commission, settlement"
      },
      "roleB": {
        "badgeTitle": "Event planner",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Posted as meeting planner, event manager, convention services manager or special events coordinator; corporate, association, hotel and agency roles differ in who carries the contract.",
        "keywords": "budget, run of show, vendors, permits and safety"
      },
      "interviewBoundaryTitle": "Ask which side of the contract you represent",
      "interviewBoundaryQuestions": [
        "In this deal, do I represent the talent or the buyer, and who absorbs the loss if it falls apart?",
        "Who approves a scope change on site, and how does the added cost reach the final invoice?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ESC and ECS. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From hold to settlement, two contracts in the middle",
      "summary": "The left track gets the act to the stage; the right track gets the room ready. They meet on a single performance confirmation sheet: arrival time, set length, rehearsal access, overtime rate.",
      "ariaLabel": "How a talent agent and an event planner divide one performance",
      "leftZoneTitle": "Talent side",
      "leftSteps": [
        {
          "title": "Place the hold",
          "detail": "Date, set length, rehearsal access, fee and commission"
        },
        {
          "title": "Paper the deal",
          "detail": "Deliverables, payment schedule, cancellation terms"
        },
        {
          "title": "Attend and settle",
          "detail": "Confirm what was performed, then invoice"
        }
      ],
      "centerZoneTitle": "Performance confirmation",
      "upperBridge": {
        "title": "Return venue constraints",
        "line1": "Occupancy and curfew",
        "line2": "Overtime and added-cost rates"
      },
      "lowerBridge": {
        "title": "Hand over artist needs",
        "line1": "Arrival and rehearsal time",
        "line2": "Stage and backstage requirements"
      },
      "rightZoneTitle": "Event side",
      "rightSteps": [
        {
          "title": "Build the budget",
          "detail": "Program, venue, vendor quotes, contingency"
        },
        {
          "title": "Clear the permits",
          "detail": "Occupancy, fire, security and street closures"
        },
        {
          "title": "Run and reconcile",
          "detail": "Execute the show, log changes, close the invoice"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences between selling a person and selling a room",
      "summary": "Both jobs sit in the same industry and are measured on completely different failures. The rows compare counterparties, pay shape, risk, rhythm, physical load, entry requirements and tools.",
      "roleAColumn": "Talent agent",
      "roleBColumn": "Event planner",
      "expandButtonLabel": "Show 2 more: Entry requirements, Tools and automation",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "counterparty",
          "dimension": "Who you contract with",
          "roleA": "Artists, managers and buyers; the core terms are exclusivity, commission, territory and term.",
          "roleB": "Venue, production, catering, security and AV vendors; the core terms are delivery deadlines, acceptance standards and penalties.",
          "defaultVisible": true
        },
        {
          "id": "income",
          "dimension": "How the money arrives",
          "roleA": "Commission on what the client earns, at the rate written into the agency agreement; union-covered work follows the applicable union agreement, and whether a base salary exists depends on the agency.",
          "roleB": "Salary plus project bonus, sometimes tied to margin or client satisfaction; steadier month to month.",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "Where the risk lands",
          "roleA": "A cancelled tour, a client leaving, or a reputational hit shows up as lost commission and a damaged roster.",
          "roleB": "A permit denial, a venue change, weather or a safety incident shows up as overrun and liability on site.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Weekly rhythm",
          "roleA": "Deal-driven: intense courtship, then execution during the run, with long dry spells between.",
          "roleB": "Date-driven: months of preparation compressed into a few days of high-intensity execution.",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "Physical and emotional load",
          "roleA": "Phone-heavy, relationship-heavy, and much of the work is managing the client's expectations and family.",
          "roleB": "Standing, lifting, walking a venue for twelve hours, then striking the room at midnight.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "Entry requirements",
          "roleA": "California requires talent agency licensure and New York City licenses employment agencies; athlete agents face separate state and union registration.",
          "roleB": "No universal license; credibility comes from events run, and large public events trigger permit and safety review.",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "Tools and automation",
          "roleA": "Availability grids, contract templates, commission statements; software flags conflicts, the valuation call stays human.",
          "roleB": "Budget models, run-of-show documents, vendor trackers and radios; software schedules and compares quotes, the on-site call stays human.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The artist wants two more songs. Who pays the overtime?",
      "summary": "A paper scenario: an 800-person gala, a contract for four songs and forty minutes, and a room that charges after 10:30 p.m. The crowd is warm, the buyer wants an encore, and three parties have ten minutes to decide.",
      "triggerLabel": "An on-site addition meets a venue curfew: ",
      "triggerBody": "Thirty-five minutes into the set, the buyer asks for two more songs. The venue bills overtime by the hour after 10:30 p.m., and security and cleaning crews must extend. The contract specifies four songs and says nothing about encores.",
      "triggerCaveat": "The event, figures and people are a paper exercise for practicing on-site judgment. No real performance is described.",
      "rows": [
        {
          "stage": "Establish what was sold",
          "roleLabel": "Talent agent",
          "tone": "roleA",
          "verifiedFacts": "The contract covers four songs and forty minutes, with no encore clause; the artist is willing.",
          "openGaps": "Whether the addition conflicts with the next day's schedule is not documented here.",
          "actionAndApproval": "Verbal agreement is not a change. Issue a written addendum naming songs, minutes and fee, signed by both sides before the set continues."
        },
        {
          "stage": "Price the room",
          "roleLabel": "Event planner",
          "tone": "roleB",
          "verifiedFacts": "Overtime starts at 10:30 p.m.; security and cleaning extend at contracted rates.",
          "openGaps": "The length of the requested extension is unconfirmed, so the overtime cannot be quantified yet.",
          "actionAndApproval": "Present two options: one song inside the curfew, or two songs with the overtime billed to the buyer, confirmed in writing."
        },
        {
          "stage": "Decide and document",
          "roleLabel": "Buyer representative (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Both the addendum fee and the overtime exposure can be estimated; the facts are not disputed.",
          "openGaps": "Budget remaining is unconfirmed until finance reviews the next morning.",
          "actionAndApproval": "The buyer chooses two songs and accepts the overtime; all three parties sign the change sheet, and the cost enters the final invoice."
        }
      ],
      "recoveryAcceptanceTitle": "What closes this change",
      "recoveryAcceptanceCriteria": "A change sheet states the songs, minutes, added fee and who carries the overtime; all three signatures are present; and the invoice matches the sheet. Without that sheet, the original contract governs, whatever was agreed verbally.",
      "defenseLayerNote": "A warm crowd is not a contract and a verbal yes is not an amendment. The agent protects the artist's terms, the planner protects the room's cost and curfew, and both keep the paper trail that prevents a later dispute."
    },
    "payAndCerts": {
      "title": "Pay shape: commission versus project",
      "summary": "The federal data makes the structural difference visible. One occupation is tiny with a very long upper tail; the other is large and comparatively compressed.",
      "salaryHeading": "Two distributions that look nothing alike",
      "salaryBody": "May 2025 U.S. OEWS employment was 12,620 for agents and business managers of artists, performers, and athletes (SOC 13-1011). Annual wages were $48,010 at the 10th percentile, $82,890 at the median and $284,570 at the 90th.\n\nThe same survey estimated 142,860 meeting, convention, and event planner jobs (13-1121). Their three wage points were $36,830, $61,160 and $101,700. The separately published 2025 employment projections base is 172,100 and should not replace the OEWS count. The wage distributions alone do not establish what produced their different spreads. The annual 25th and 75th percentiles for Agents and Business Managers of Artists, Performers, and Athletes are $63,670 and $146,430, respectively. The annual 25th and 75th percentiles for Meeting, Convention, and Event Planners are $46,970 and $78,790, respectively.\n\nCompare guaranteed first-year cash with qualifying event or commission payments alongside any prep and standby time. An agency offer may split base and commission or use a guarantee. Ask what fees enter that formula. Event planning offers can pay a base salary, a project fee or a bonus, with different treatment of travel and setup hours.",
      "certs": [
        {
          "name": "Talent agency or employment agency license",
          "officialScope": "California licenses talent agencies and regulates their contracts and fees; New York City licenses employment agencies, including theatrical agencies, and inspects them.",
          "workplaceBoundary": "A license covers agency activity in that jurisdiction. It does not authorize practicing as an athlete agent, which has separate state and players-association registration.",
          "verificationTips": "Check the licensing authority's public record for the agency you would join, then confirm whether the role requires the individual to be named on the license.",
          "officialLinks": [
            {
              "label": "O*NET: Agents and Business Managers 13-1011.00",
              "href": "https://www.onetonline.org/link/details/13-1011.00",
              "note": "Occupation profile with May 2025 wage data."
            },
            {
              "label": "BLS: OEWS survey methods",
              "href": "https://www.bls.gov/oes/methods_25.pdf",
              "note": "How the estimates and percentiles are produced."
            }
          ]
        },
        {
          "name": "Certified Meeting Professional (CMP)",
          "officialScope": "A voluntary credential administered by the Events Industry Council, requiring documented experience and an examination.",
          "workplaceBoundary": "It signals experience to employers; it does not replace a permit, a venue contract or the legal responsibility of the event organizer.",
          "verificationTips": "Confirm the credential is current and ask whether the employer requires it or merely lists it as preferred.",
          "officialLinks": [
            {
              "label": "O*NET: Meeting, Convention, and Event Planners 13-1121.00",
              "href": "https://www.onetonline.org/link/details/13-1121.00",
              "note": "Tasks and requirements; permits remain local."
            },
            {
              "label": "BLS: employment projections table",
              "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
              "note": "2025-35 growth and openings for this occupation."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Three things to settle before the offer",
      "interviewChecklistQuestions": [
        {
          "label": "Commission or bonus basis",
          "question": "Is commission calculated on gross bookings or net receipts, and when is it paid?"
        },
        {
          "label": "Float and expenses",
          "question": "Who fronts deposits, travel and production costs, and how long does reimbursement take?"
        },
        {
          "label": "Liability",
          "question": "If something goes wrong on site, where does my responsibility end, and what insurance covers the entity?"
        }
      ]
    },
    "checklist": {
      "title": "What you want to learn versus what you can live with",
      "summary": "The agent's craft is people and paper; the planner's is sequence and site. The daily life differs more than the job titles suggest, so check the two columns separately.",
      "skillsHeading": "Skills I want to build",
      "skillsOptions": [
        {
          "id": "close-deal",
          "track": "roleA",
          "label": "Closing a deal both sides will sign",
          "summary": "Balancing fee, exclusivity and dates, then putting the verbal agreement into enforceable language.",
          "interviewQuestions": [
            "Who supervises a first deal, and is there a standard contract template?"
          ]
        },
        {
          "id": "client-management",
          "track": "roleA",
          "label": "Holding a client's expectations",
          "summary": "Buffering between artist and buyer, and being willing to say no on the client's behalf.",
          "interviewQuestions": [
            "When a client changes direction mid-project, how does the agency handle it?"
          ]
        },
        {
          "id": "budget-control",
          "track": "roleB",
          "label": "Keeping a budget explainable",
          "summary": "Breaking down vendor quotes and logging the cost of every change order.",
          "interviewQuestions": [
            "How is an overrun reviewed afterwards, and who owns the variance?"
          ]
        },
        {
          "id": "run-of-show",
          "track": "roleB",
          "label": "Writing a show someone else can run",
          "summary": "Specifying time, staff, materials and contingency to the minute.",
          "interviewQuestions": [
            "Who signs off the final run of show, and who can change it on site?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work in",
      "conditionsOptions": [
        {
          "id": "social-load",
          "track": "roleA",
          "label": "Constant relationship maintenance",
          "summary": "Accepting that evenings and dinners are part of the job and not always counted as overtime.",
          "interviewQuestions": [
            "Are entertainment expenses reimbursed, and is there a written cap?"
          ]
        },
        {
          "id": "income-swing",
          "track": "roleA",
          "label": "Income that swings with the roster",
          "summary": "Planning cash around quarters when nothing closes.",
          "interviewQuestions": [
            "When is commission paid, and what happens to deals in progress if a client leaves?"
          ]
        },
        {
          "id": "onsite-days",
          "track": "roleB",
          "label": "Long days and midnight strikes",
          "summary": "Standing for hours, moving cases, and clearing a room after the guests leave.",
          "interviewQuestions": [
            "How many staff run a typical event, and how late does strike usually go?"
          ]
        },
        {
          "id": "client-change",
          "track": "roleB",
          "label": "Requirements that change late",
          "summary": "Absorbing last-minute client changes while protecting the budget with a change order.",
          "interviewQuestions": [
            "What is the process, and the price, when a client adds scope after approval?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take the last event: who set the budget, who signed the venue, and who made the call when something broke on site?"
      ],
      "crossTrackNote": "The two columns work across roles as well. Commission terms, float arrangements and on-site authority tell you more about the job than the word events in the title.",
      "offlinePrintHint": "Print the page, mark the two columns with different symbols, then write down the contract name or approval step the interviewer mentions."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: two more songs, who pays?",
      "summary": "Choose one track and write the on-site document from the facts provided. Paper only.",
      "publicLinksHeading": "Public sources to check: ",
      "publicLinks": [
        {
          "label": "O*NET: task profile for agents",
          "href": "https://www.onetonline.org/link/details/13-1011.00",
          "note": "Task profile for the representation role."
        },
        {
          "label": "O*NET: Meeting, Convention, and Event Planners",
          "href": "https://www.onetonline.org/link/details/13-1121.00",
          "note": "Task profile for the event role."
        }
      ],
      "factSummaryHeading": "Scope note and simulated data: ",
      "taskA": {
        "title": "Agent track: change confirmation",
        "instruction": "State whether the addition is accepted, the fee and payment timing, who signs, and what happens without a signature."
      },
      "taskB": {
        "title": "Planner track: on-site cost memo",
        "instruction": "Quantify overtime and extended labor, offer two options, and name who must confirm in writing."
      },
      "rubricTitle": "Compare against the samples",
      "rubricHeading": "Two shared checks and one track check",
      "rubricPassRule": "Check both shared items and the item for your selected track.",
      "rubricItems": [
        "Shared one: notes that the contract has no encore clause and that verbal agreement is not an amendment.",
        "Shared two: separates the artist fee from the venue overtime instead of merging them.",
        "Agent track: an acceptance condition, the signing parties, and the default if unsigned.",
        "Planner track: two priced options with the 10:30 p.m. overtime threshold stated and all three signatures required."
      ],
      "sampleAnswerALabel": "Agent track sample: ",
      "sampleAnswerA": "Two added songs end at 10:34. Price the artist at $40,000, due within seven business days. List venue overtime separately. The original contract has no encore clause, so a verbal request leaves it unchanged. The buyer, agency and venue representative each sign the change sheet before it takes effect. The next day’s call stands.",
      "sampleAnswerBLabel": "Planner track sample: ",
      "sampleAnswerB": "One addition ends at 10:29: $20,000 in artist fees, no venue overtime. Two end at 10:34: $40,000 in artist fees and $11,000 in separate venue costs, $8,000 overtime plus $3,000 labor. The original contract has no encore clause and a verbal request changes nothing. Overtime begins after 10:30 p.m. Ask the buyer to choose an option in writing. The buyer, agency and venue representative then sign before it takes effect.",
      "showPublicLinkNotes": true,
      "factSummary": "Scope note. The performance is defined by a written confirmation sheet; a verbal request is not an amendment.\n\nSimulated data. An 800-person gala. Contract: four songs, forty minutes, $300,000 fee. Thirty-five minutes elapsed; the buyer asks for two more songs. The venue bills $8,000 per hour after 10:30 p.m.; extended security and cleaning add about $3,000. The contract has no encore clause.\n\nAll four contracted songs are finished at 10:24 p.m. The forty-minute slot was an allowance, and the songs took thirty-five minutes. Each add-on takes five minutes. Once 10:30 passes, bill the full first overtime hour plus extended labor. The fee payable to the artist is $20,000 per song, due in seven business days. Buyer, agency and venue representative each sign the change sheet. The next day’s call is unchanged."
    },
    "tools": {
      "title": "Start with the step you are stuck on",
      "summary": "Event-industry titles overlap heavily. Separate selling a person from running a room, then use the entry that matches your question.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check the split",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Career comparison tool",
          "description": "Set a representation role against an event role and compare duties, clients and settings.",
          "purposeHint": "Use when both postings say events and you cannot tell who owns the contract.",
          "ctaLabel": "Choose two roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Capture terms",
          "meta": "Action log",
          "tone": "accent",
          "title": "Career exploration worksheet",
          "description": "Turn commission basis, expense float and on-site authority into a one-page question list.",
          "purposeHint": "Use before an interview where you need to ask about money without sounding difficult.",
          "ctaLabel": "Open the worksheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Holland career interest test",
          "description": "See how strongly you lean toward persuasion, organizing and coordinating people.",
          "purposeHint": "Use when you like the atmosphere but cannot tell whether you want the deal or the logistics.",
          "ctaLabel": "Explore interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check rhythm",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Career planning and work style test",
          "description": "Map the irregular hours, hosting load and on-site pressure you can sustain.",
          "purposeHint": "Use when you are worried about midnight strikes or a calendar full of dinners.",
          "ctaLabel": "Check work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Role profiles",
      "profileLinks": [
        {
          "label": "Agents and business managers",
          "href": "/en/career/jobs/agents-and-business-managers-of-artists-performers-and-athletes"
        },
        {
          "label": "Meeting and event planners",
          "href": "/en/career/jobs/meeting-convention-and-event-planners"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I know whether I want to be an agent or a planner?",
        "answer": "Look at what you want to be accountable for. An agent is accountable for a person's calendar and income, and lives with the consequence of a client's decisions. A planner is accountable for a date, a budget and a room full of people. A fast test: read a contract and notice whether you focus on the exclusivity clause or the delivery schedule."
      },
      {
        "id": "license",
        "question": "Do agents need a license?",
        "answer": "In California, talent agencies must be licensed, and the state regulates agency contracts and fees. New York City licenses employment agencies, including theatrical ones, and inspects them. Athlete agents face separate state registration and players-association requirements. A license belongs to the agency in some cases and to the individual in others, so ask which one the job requires."
      },
      {
        "id": "commission",
        "question": "How is commission usually set?",
        "answer": "Commission is set in the agency agreement, and union-covered work follows the applicable union agreement rather than one national number. What matters practically is the base: commission on gross bookings is not the same as commission on net receipts after expenses. Ask for the calculation against a real statement before signing."
      },
      {
        "id": "pay",
        "question": "Why is the agent median higher than the planner median?",
        "answer": "The same May 2025 survey estimated 12,620 agency jobs and 142,860 planner jobs, with 90th-percentile annual wages of $284,570 and $101,700. It does not identify a first-year salary or establish why the distributions differ. Compare equivalent written offers and separate any contingent commissions or event bonus.\n\nCompare the same city and level, with guaranteed pay calculated before commissions or completion bonuses. Ask whether earnings are triggered by signing, delivery or actual collection. Contract negotiation and budget ownership are useful grading evidence. A scheduling-only role may expose you to neither."
      },
      {
        "id": "permits",
        "question": "Who is legally responsible when a large event goes wrong?",
        "answer": "Usually the entity that holds the permits and signs the venue agreement, which is often the organizer rather than the planning vendor. That is why the contract matters more than the job title. Ask who the licensee is, what insurance limits apply, and who has authority to stop admission if occupancy is exceeded."
      },
      {
        "id": "automation",
        "question": "What can software do in these jobs by 2026?",
        "answer": "On the agency side, availability tracking, contract drafting and commission statements are already partly automated. On the event side, scheduling, quote comparison and budget tracking are routine. Neither tool decides whether a client is worth the slot or whether a show should be cut for safety. Those calls carry a signature, and no reliable figure supports attaching a replacement percentage to either role."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Occupation and wage comparison",
        "links": [
          {
            "label": "O*NET: Agents and Business Managers 13-1011.00",
            "href": "https://www.onetonline.org/link/details/13-1011.00",
            "note": "May 2025 median $82,890; employment 12,620."
          },
          {
            "label": "O*NET: Meeting, Convention, and Event Planners",
            "href": "https://www.onetonline.org/link/details/13-1121.00",
            "note": "May 2025 median $61,160. 172,100 is the separate 2025 employment projections baseline."
          },
          {
            "label": "BLS: OEWS tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Source of percentile and industry rows."
          },
          {
            "label": "O*NET table: Agents and Business Managers of Artists, Performers, and Athletes (13-1011.00)",
            "href": "https://www.onetonline.org/link/localwages/13-1011.00",
            "note": "United States annual wage row for Agents and Business Managers of Artists, Performers, and Athletes, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Meeting, Convention, and Event Planners (13-1121.00)",
            "href": "https://www.onetonline.org/link/localwages/13-1121.00",
            "note": "United States annual wage row for Meeting, Convention, and Event Planners, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "method",
        "title": "Reading the numbers",
        "links": [
          {
            "label": "BLS: wage percentile definitions",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "What each band means before you quote it."
          },
          {
            "label": "BLS: projections and characteristics",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Planners: 5.8% growth, about 16,800 openings a year."
          }
        ]
      },
      {
        "id": "regulation",
        "title": "Licensing and workplace rules",
        "links": [
          {
            "label": "BLS: OEWS methods",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "Survey scope and limitations behind the wage figures."
          }
        ]
      },
      {
        "id": "us-oews-job-count",
        "title": "U.S. employee counts for both occupations",
        "links": [
          {
            "label": "BLS May 2025 OEWS national release",
            "href": "https://www.bls.gov/news.release/archives/ocwage_05152026.htm",
            "note": "Both employments are listed in the same wage and salary survey."
          }
        ]
      }
    ]
  },
  {
    "pairId": "agents-and-business-managers-of-artists-performers-and-athletes-vs-meeting-convention-and-event-planners",
    "locale": "zh-TW",
    "title": "演藝經紀 vs 活動企劃：一場尾牙，誰談藝人、誰顧場地",
    "shortTitle": "演藝經紀 vs 活動企劃",
    "description": "同一場八百人尾牙，經紀談的是藝人檔期、演出費與抽成，企劃談的是場地、流程、協力廠商與消防安檢。本文比較兩個職務的簽約對象、風險歸屬與計薪方式。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "尾牙前兩週，一邊在電話裡談藝人能不能提前一天進場彩排，一邊在核對場地的容留人數與搭台時間。經紀賣的是「誰能來、來多久、多少錢」，要對藝人檔期與合約負責；企劃賣的是「這場活動能不能準時、在預算內、符合安檢要求地辦完」，要對場地、協力廠商與現場負責。同一張演出合約，一邊簽的是演出方，一邊簽的是承辦方。",
      "roleA": {
        "badgeTitle": "演藝經紀",
        "riasecLabel": "何倫 前三維 ESC",
        "aliases": "職缺常見「藝人經紀」「演員經紀」「演出經紀」，也有寫「藝人統籌」「經紀助理」；運動員經紀的規範與演藝不同，不能直接套用。",
        "keywords": "檔期、合約條款、演出費、抽成與結算"
      },
      "roleB": {
        "badgeTitle": "活動企劃",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "職缺常見「活動企劃」「會展專案經理」「會務主管」；品牌端、公關公司與場館各有類似職務，負責的範圍不一樣。",
        "keywords": "企劃書、預算、協力廠商、現場執行與安全"
      },
      "interviewBoundaryTitle": "面談先問清楚：你代表哪一方",
      "interviewBoundaryQuestions": [
        "這份合約裡，我代表藝人還是承辦方？出事時由誰對外負責？",
        "臨時變更（改期、加節目、超時）由誰核准，費用怎麼進結算單？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ESC 與 ECS。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一場演出從邀約到結案，中間隔著兩份合約",
      "summary": "左邊把藝人帶到現場，右邊把現場準備好。兩條線在一張演出確認單上交會：誰到場、幾點到、唱幾首、超時怎麼算，都要寫在同一張紙上。",
      "ariaLabel": "演藝經紀與活動企劃在同一場演出中的分工與交接",
      "leftZoneTitle": "經紀這一側",
      "leftSteps": [
        {
          "title": "談檔期與報價",
          "detail": "確認日期、場次、時長與是否含彩排"
        },
        {
          "title": "談定合約條款",
          "detail": "寫清楚演出內容、付款節點與違約處理"
        },
        {
          "title": "跟場與結案",
          "detail": "核對實際演出與合約是否一致，再走請款"
        }
      ],
      "centerZoneTitle": "演出確認單",
      "upperBridge": {
        "title": "回報場地條件",
        "line1": "容留人數與流程表",
        "line2": "超時與加項費用"
      },
      "lowerBridge": {
        "title": "交付藝人需求",
        "line1": "到場時間與彩排長度",
        "line2": "舞台與後台條件"
      },
      "rightZoneTitle": "企劃這一側",
      "rightSteps": [
        {
          "title": "寫企劃與預算",
          "detail": "排流程、選場地、拆協力廠商報價"
        },
        {
          "title": "辦許可與送審",
          "detail": "依活動規模確認容留人數與消防要求"
        },
        {
          "title": "現場執行與檢討",
          "detail": "照流程表推進，記錄變更與超支"
        }
      ]
    },
    "matrix": {
      "title": "七項對照：賣人還是賣場",
      "summary": "兩個職務都在活動產業鏈上，但交易對象完全不同。下表把簽約對象、計薪方式、風險、節奏、體力負荷、入行條件與工具並列。",
      "roleAColumn": "演藝經紀",
      "roleBColumn": "活動企劃",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "counterparty",
          "dimension": "跟誰簽、簽什麼",
          "roleA": "與藝人、經紀公司或主辦方簽經紀或演出合約，重點是獨家範圍、檔期、報酬與抽成。",
          "roleB": "與場地、搭台、餐飲、保全等多家協力廠商簽承攬合約，重點是交付時間、驗收標準與違約責任。",
          "defaultVisible": true
        },
        {
          "id": "income",
          "dimension": "錢怎麼來",
          "roleA": "多為底薪加抽成，抽成按演出費比例計算；頭部與新人差距極大，收入起伏明顯。",
          "roleB": "多為固定薪資加專案獎金，獎金與毛利或客戶滿意度連動；收入相對平穩。",
          "defaultVisible": true
        },
        {
          "id": "risk",
          "dimension": "風險落在誰身上",
          "roleA": "藝人臨時解約、負面新聞、檔期衝突，損失多為違約金與關係破裂。",
          "roleB": "場地變更、送審未過、天候與安全事故，損失多為超支與現場責任。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏",
          "roleA": "以案子為單位，談成前密集溝通，談成後進入執行與跟場。",
          "roleB": "以活動日為硬節點，前期籌備長、現場幾天高強度。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與情緒負荷",
          "roleA": "大量電話與飯局式溝通，要處理藝人情緒與家屬意見。",
          "roleB": "現場久站、搬物料、協調突發，活動結束常連夜撤場。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行條件",
          "roleA": "中國大陸的演出經紀業務須具備演出經紀人員資格；臺灣沒有對應的專門職業證照，經紀關係以契約處理。業界看的是人脈與帶過哪些藝人。",
          "roleB": "多從執行、會務或行銷做起，看的是獨立辦過多大規模的活動；大型活動另涉及安全許可。",
          "defaultVisible": false
        },
        {
          "id": "tools",
          "dimension": "工具與自動化",
          "roleA": "檔期表、合約範本、結算單；工具能整理條款與提醒節點，判斷藝人價值仍靠人。",
          "roleB": "預算表、流程表、協力廠商清單、現場對講機；工具能排程與比價，現場應變仍靠人。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "藝人要加唱兩首，超時費誰付",
      "summary": "紙面情境：一場八百人尾牙，演出合約寫明四首歌、四十分鐘。現場氣氛熱，主辦方希望加唱兩首，場地按小時收超時費。經紀、企劃與主辦三方要在十分鐘內決定。",
      "triggerLabel": "現場加項與場地時限衝突：",
      "triggerBody": "演出已進行三十五分鐘，主辦方口頭要求加唱兩首。場地規定二十二時三十分後按小時計收超時費，保全與清潔須同步延時。合約未約定加唱條款，只寫「演出內容以確認單為準」。",
      "triggerCaveat": "活動、金額與人物皆為紙面設定，用來練習現場判斷，不對應任何真實演出。",
      "rows": [
        {
          "stage": "確認能不能加",
          "roleLabel": "演藝經紀",
          "tone": "roleA",
          "verifiedFacts": "合約約定四首、四十分鐘，未含加唱；藝人本人願意加唱兩首。",
          "openGaps": "加唱是否影響隔日行程、是否涉及其他授權，現場無法確認。",
          "actionAndApproval": "口頭同意不構成變更；由經紀出具書面加項確認，註明曲目、時長與費用，由買方、經紀方與場地方三方簽名。"
        },
        {
          "stage": "算清現場成本",
          "roleLabel": "活動企劃",
          "tone": "roleB",
          "verifiedFacts": "場地二十二時三十分後按小時計費；保全與清潔須延時，費用依合約單價加收。",
          "openGaps": "加唱時長未定，超時費無法估算到具體金額。",
          "actionAndApproval": "提出兩個方案：加唱一首控制在時限內，或加唱兩首並由主辦方負擔一小時超時費；須書面確認。"
        },
        {
          "stage": "決定並留存",
          "roleLabel": "主辦方代表（模擬）",
          "tone": "roleA",
          "verifiedFacts": "加項費用與超時費都可估算，三方對事實沒有爭議。",
          "openGaps": "預算是否還有餘裕未核，需財務隔日確認。",
          "actionAndApproval": "主辦方選擇加唱兩首並負擔超時費，三方在變更單上簽名；費用計入結算，隔日補財務確認。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下這個加項算結清",
      "recoveryAcceptanceCriteria": "變更單寫明曲目、時長、加項費用與超時費負擔方，三方簽名齊備，且結算單與變更單金額一致，才算結清。只有口頭同意或通訊軟體訊息而沒有變更單的，依原合約執行。",
      "defenseLayerNote": "現場的熱度不是合約，口頭同意也不是。經紀守住藝人權益與合約界線，企劃守住現場成本與安全時限，兩邊都留紀錄，事後才不用各說各話。"
    },
    "payAndCerts": {
      "title": "計薪與資格：一個靠抽成，一個靠專案",
      "summary": "兩個職務在臺灣都沒有可直接對照的單一職稱薪資。能比的是計價方式：經紀看抽成比例與藝人量級，企劃看專案規模與毛利。",
      "salaryHeading": "先看錢怎麼算，再看能拿多少",
      "salaryBody": "勞動部職類別薪資調查以職類與行業分類統計，演藝經紀與活動企劃都沒有單列職稱數字，行業層級的平均值不能替代個別職缺的待遇。境外的職業統計可以提供結構參考：美國 2025 年 5 月的資料中，演藝經紀（13-1011）中位年薪約 82,890 美元，第 90 分位約 284,570 美元；活動企劃（13-1121）中位約 61,160 美元，第 90 分位約 101,700 美元。前者分布極散，後者相對集中。\n\n國內外經紀職缺常見「底薪加抽成」，抽成基數是演出費、代言費還是淨收入，必須寫進合約；帶新人與帶成熟藝人的比例差很多。企劃職缺常見「月薪加專案獎金」，獎金若與毛利連動，要問清楚毛利怎麼算、墊付款誰先出、尾款回收期多長。\n\n兩類職務都有隱形成本：經紀要自付大量社交與差旅費用；企劃在活動期常連續熬夜，墊付物料款的情況也不少見。談條件時把這些折算成現金再比較。",
      "certs": [
        {
          "name": "演藝經紀在臺無專門職業證照",
          "officialScope": "臺灣沒有「演藝經紀人」專門職業證照，經紀關係以委任或居間契約處理，權利義務依契約與民法相關規定。",
          "workplaceBoundary": "沒有證照不等於沒有責任：代收報酬、代理簽約與佣金計算都要寫進契約；安排外籍藝人演出另涉及工作許可。",
          "verificationTips": "查公司登記與契約範本，確認佣金比例、代收代付與解約條款；職缺若寫「需經紀人證照」，先問是哪個機關核發。",
          "officialLinks": [
            {
              "label": "O*NET：演藝經紀 13-1011.00",
              "href": "https://www.onetonline.org/link/details/13-1011.00",
              "note": "美國職務任務對照，不代表臺灣的資格規定。"
            },
            {
              "label": "勞動部：114 年職類別薪資調查",
              "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
              "note": "職類層級統計，非單一職缺起薪。"
            }
          ]
        },
        {
          "name": "大型活動安全與場地容留",
          "officialScope": "大型群聚活動涉及消防、容留人數與安全維護計畫，主辦與場地各自負擔通報與管理責任。",
          "workplaceBoundary": "企劃通常負責準備資料與現場執行，但送審與通報的主體是主辦單位或場地管理人，不是企劃個人。",
          "verificationTips": "確認公司在這場活動中是主辦、承辦還是執行；再核場地容留人數與逃生計算是否相符。",
          "officialLinks": [
            {
              "label": "O*NET：活動企劃 13-1121.00",
              "href": "https://www.onetonline.org/link/details/13-1121.00",
              "note": "美國職務任務對照；安全規範以臺灣法規為準。"
            },
            {
              "label": "內政部消防署：大型群聚活動安全管理要點",
              "href": "https://www.nfa.gov.tw/cht/index.php?code=list&ids=905",
              "note": "消防署官網入口，查現行要點與活動安全維護規定。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "談條件前先問三件事",
      "interviewChecklistQuestions": [
        {
          "label": "抽成或獎金基數",
          "question": "抽成基數是合約金額還是淨收入？專案獎金的毛利怎麼算？"
        },
        {
          "label": "墊付與核銷",
          "question": "差旅、物料、場地訂金由誰先墊？核銷要多久？"
        },
        {
          "label": "責任界線",
          "question": "現場出事故或藝人違約時，我的責任到哪裡？公司有沒有投保？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：你想練的本事與你受得了的生活",
      "summary": "經紀的本事在人和合約，企劃的本事在流程和現場。兩種生活節奏差很多，先分開確認。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "negotiate",
          "track": "roleA",
          "label": "把一筆生意談到雙方願意簽",
          "summary": "願意在價格、檔期與獨家條款之間找平衡，並把口頭共識變成文字。",
          "interviewQuestions": [
            "新人的第一筆案子由誰帶談？有沒有合約範本可用？"
          ]
        },
        {
          "id": "artist-care",
          "track": "roleA",
          "label": "處理藝人情緒與期待",
          "summary": "願意在藝人與主辦方之間緩衝，也要能說不。",
          "interviewQuestions": [
            "藝人臨時改需求時，公司通常怎麼處理？"
          ]
        },
        {
          "id": "budget-control",
          "track": "roleB",
          "label": "把預算控制在說得通的範圍",
          "summary": "願意逐項拆協力廠商報價，並記錄每次變更帶來的費用變化。",
          "interviewQuestions": [
            "專案超支時怎麼檢討？責任怎麼劃分？"
          ]
        },
        {
          "id": "run-of-show",
          "track": "roleB",
          "label": "寫出別人能執行的流程表",
          "summary": "願意把時間、人力、物料與備案寫到以分鐘為單位。",
          "interviewQuestions": [
            "流程表由誰最終確認？現場變更誰有權決定？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的生活",
      "conditionsOptions": [
        {
          "id": "social-load",
          "track": "roleA",
          "label": "大量社交與應酬",
          "summary": "能接受下班後仍在維護關係，也接受這類時間不一定算加班。",
          "interviewQuestions": [
            "應酬費用怎麼核銷？有沒有明確的接待標準？"
          ]
        },
        {
          "id": "income-swing",
          "track": "roleA",
          "label": "收入隨案子起伏",
          "summary": "能接受淡季收入低、旺季連著跑，並為這種起伏留現金緩衝。",
          "interviewQuestions": [
            "抽成什麼時候結算？藝人解約後已談成的案子怎麼算？"
          ]
        },
        {
          "id": "onsite-days",
          "track": "roleB",
          "label": "連續現場與連夜撤場",
          "summary": "能接受活動期久站、搬物料與半夜撤場。",
          "interviewQuestions": [
            "一場活動通常配幾名執行？撤場到幾點？"
          ]
        },
        {
          "id": "client-change",
          "track": "roleB",
          "label": "客戶反覆改需求",
          "summary": "能接受企劃改到最後一刻，並用變更單保護自己。",
          "interviewQuestions": [
            "客戶臨時加需求時，加價流程是什麼？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一場活動舉例：誰訂的預算、誰簽的場地、現場出問題時誰拍的板？"
      ],
      "crossTrackNote": "兩欄也能跨職務使用。用特定公司的抽成規則、墊付安排與現場授權，判斷這份工作是不是你想像中的那種熱鬧。",
      "offlinePrintHint": "列印後分別勾選本事與生活，再把面談主管提到的合約名稱或流程節點記在旁邊。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙面試做：加唱兩首，錢誰出",
      "summary": "任選一軌，依下面資料寫一份現場意見。全程紙面，不需要任何系統。",
      "publicLinksHeading": "可查的公開資料：",
      "publicLinks": [
        {
          "label": "O*NET：演藝經紀 13-1011.00",
          "href": "https://www.onetonline.org/link/details/13-1011.00",
          "note": "任務條目，用於對照職責。"
        },
        {
          "label": "O*NET：活動企劃 13-1121.00",
          "href": "https://www.onetonline.org/link/details/13-1121.00",
          "note": "任務條目，用於對照現場執行職責。"
        }
      ],
      "factSummaryHeading": "口徑說明與模擬資料：",
      "taskA": {
        "title": "經紀軌・變更確認",
        "instruction": "寫加唱是否同意、費用與付款方式、誰簽名，以及未簽名的後果。"
      },
      "taskB": {
        "title": "企劃軌・現場成本意見",
        "instruction": "寫超時與延時成本、兩個可選方案，以及需要誰書面確認。"
      },
      "rubricTitle": "對照樣答",
      "rubricHeading": "每軌三項",
      "rubricPassRule": "兩項共用加所選一軌，逐條核對。",
      "rubricItems": [
        "共用一｜指出合約未約定加唱，口頭同意不構成變更。",
        "共用二｜把加項費用與超時費用分開列，不混成一個數字。",
        "經紀軌｜寫出加唱條件與簽名方，註明未簽則依原合約。",
        "企劃軌｜寫出兩個方案與時限，註明須主辦方書面確認。"
      ],
      "sampleAnswerALabel": "經紀軌樣答：",
      "sampleAnswerA": "加演兩首共十分鐘，22:34 結束。藝人費每首 2 萬，共 4 萬元，活動後七個工作日內付；場租及延長工時另計。原約未列加演，口頭不改約。主辦、經紀及場館代表各簽變更單後方生效，未簽仍按四首，隔日行程不變。",
      "sampleAnswerBLabel": "企劃軌樣答：",
      "sampleAnswerB": "一首 22:29 結束，藝人費 2 萬，場地不加價。兩首 22:34，藝人費 4 萬，場租超時 8,000 加保全清潔 3,000 元，場地共 11,000 元由主辦負擔。原約未含加演。主辦書面選定，經紀與場館代表同簽，口頭請求不改約。",
      "showPublicLinkNotes": true,
      "factSummary": "口徑說明。 演出內容以書面確認單為準，口頭同意不構成變更。\n\n模擬資料。 八百人尾牙，演出合約寫明四首歌、四十分鐘，演出費 30 萬元。已演出三十五分鐘，主辦方要求加唱兩首。場地二十二時三十分後按每小時 8,000 元收超時費，保全與清潔同步延時，合計約 3,000 元。合約未約定加唱條款。\n\n22:24 四首原訂節目全部唱完，四十分鐘是預留上限，實際唱了三十五分鐘。每首加演五分鐘，22:30 之後場租以啟用一小時計，超時才加收保全與清潔。藝人加項每首 2 萬元，活動後七個工作日內付。主辦、經紀及場館代表各簽變更單；隔日行程不變。"
    },
    "tools": {
      "title": "先看你卡在哪一步",
      "summary": "活動產業的職稱很雜，先把「談人」與「辦事」分開，再決定往哪邊走。四個入口對應四種卡點。",
      "cards": [
        {
          "id": "compare",
          "badge": "核分工",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "把演藝經紀與活動企劃放在一起，對照任務、客戶與工作環境。",
          "purposeHint": "兩份職缺都寫「活動」，卻分不清誰對合約負責時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記條件",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把抽成口徑、墊付安排與現場授權整理成一頁追問清單。",
          "purposeHint": "面談時想問錢怎麼算，但不知道怎麼開口。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "霍蘭德職業興趣測驗",
          "description": "看你對說服、組織活動與人際協調的偏好強度。",
          "purposeHint": "喜歡熱鬧，但不確定自己適合談人還是辦事。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核節奏",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的不規律作息、應酬強度與現場壓力。",
          "purposeHint": "擔心自己受不了連夜撤場或長期應酬。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "演藝經紀",
          "href": "/zh-TW/career/jobs/agents-and-business-managers-of-artists-performers-and-athletes"
        },
        {
          "label": "活動企劃",
          "href": "/zh-TW/career/jobs/meeting-convention-and-event-planners"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "演藝經紀和活動企劃怎麼選？",
        "answer": "看你更願意對什麼負責。願意為一個人的職涯選擇與合約負責，也能承受關係起伏，選經紀；願意為一場活動的落地、預算與安全負責，選企劃。最簡單的判斷：看這份工作第一份產出是合約還是流程表。"
      },
      {
        "id": "license",
        "question": "做演藝經紀一定要有證照嗎？",
        "answer": "臺灣沒有「演藝經紀人」專門職業證照，經紀關係靠契約而非資格證書成立。真正要核的是契約條款：佣金比例與計算基數、代收代付範圍、解約與競業限制。若有職缺寫「需經紀人證照」，先問清楚是哪個機關核發；安排外籍藝人來臺演出，另涉及工作許可與入境規定。"
      },
      {
        "id": "pay",
        "question": "兩個職務的薪水可以直接比嗎？",
        "answer": "不能。臺灣的職類別薪資調查沒有單列這兩個職稱，行業平均值替代不了個別職缺。境外資料能看分布：美國 2025 年 5 月，演藝經紀中位年薪約 82,890 美元、第 90 分位約 284,570 美元；活動企劃中位約 61,160 美元、第 90 分位約 101,700 美元。兩組的中位數到第 90 分位間距不同；這份統計無法拆出各職類的固定薪資、抽成及專案獎金占比。\n\n同地同職等先算保證底薪及固定案數，落款、演出後或入帳後才計抽成要問清。企劃另列搭撤、交通與超時。若工作僅排時段、無合約或預算責任，別按能談案的程度估待遇。"
      },
      {
        "id": "safety",
        "question": "辦大型活動，安全與容留人數誰負責？",
        "answer": "大型群聚活動涉及消防、容留人數與安全維護計畫，送審與通報的主體通常是主辦單位或場地管理人，企劃負責準備資料與現場執行。到職前要確認：公司在這場活動中是主辦、承辦還是執行，場地容留人數怎麼算，超額時誰有權停止入場。"
      },
      {
        "id": "change",
        "question": "現場臨時加項，怎麼避免爭議？",
        "answer": "把口頭變成書面。變更單至少要寫清楚：加什麼、加多久、多少錢、誰負擔、什麼時候付。金額可以後補，簽名不能後補。經紀與企劃各留一份，結算時以變更單為準，而不是以現場誰聲音大為準。"
      },
      {
        "id": "automation",
        "question": "2026 年，工具能替這兩個職務做什麼？",
        "answer": "經紀端，工具能整理合約條款、提醒檔期衝突、產生結算單草稿；企劃端，工具能排流程、比價、做預算表與報到統計。兩邊都無法取代的是判斷：這位藝人值不值得這個價、這場活動要不要為了安全縮減規模。工具給的是草稿與清單，簽名與拍板仍由人承擔。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "職務內容與薪資對照",
        "links": [
          {
            "label": "O*NET：Agents and Business Managers of Artists, Performers, and Athletes",
            "href": "https://www.onetonline.org/link/details/13-1011.00",
            "note": "2025 年 5 月中位年薪 82,890 美元，就業 12,620 人。"
          },
          {
            "label": "O*NET：Meeting, Convention, and Event Planners",
            "href": "https://www.onetonline.org/link/details/13-1121.00",
            "note": "2025 年 5 月中位薪資 61,160 美元；172,100 為另一項就業推估的基期。"
          },
          {
            "label": "勞動部：114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "職類與行業層級統計，不能直接換算單一職缺起薪。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎麼讀這些數字",
        "links": [
          {
            "label": "BLS：工資分位定義",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "說明第 10、25、75、90 分位的意義。"
          },
          {
            "label": "BLS：就業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "活動企劃 2025–2035 成長 5.8%、年均空缺約 16,800。"
          }
        ]
      },
      {
        "id": "safety",
        "title": "活動安全與場地管理",
        "links": [
          {
            "label": "內政部消防署：大型群聚活動安全管理要點",
            "href": "https://www.nfa.gov.tw/cht/index.php?code=list&ids=905",
            "note": "查現行大型群聚活動安全管理要點與場地容留規定。"
          },
          {
            "label": "BLS：OEWS 調查方法",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "薪資估計的調查範圍與限制。"
          }
        ]
      },
      {
        "id": "us-oews-job-count",
        "title": "美國兩職同表就業統計",
        "links": [
          {
            "label": "BLS May 2025 OEWS national release",
            "href": "https://www.bls.gov/news.release/archives/ocwage_05152026.htm",
            "note": "兩職均為同一受僱薪資調查。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "astronomers-vs-atmospheric-and-space-scientists",
    "locale": "zh",
    "title": "天文学家 vs 大气与空间科学家：同一份数据，谁有资格下结论",
    "shortTitle": "天文学家 vs 大气与空间科学家",
    "description": "一个用望远镜和公开档案研究天体，一个用观测与模式研究大气和近地空间。本文比较两个研究岗的观测对象、数据链条、任职单位与发表压力。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一台设备的一段异常读数，一个人先问“这是仪器漂移还是天体本身的变化”，另一个人先问“这是探测器的噪声还是大气过程真的变了”。两者都用观测和数据，但一个的对象在地球之外，一个的对象是地球大气与近地空间。想清楚你更愿意追哪一种不确定性，比比较岗位名称更有用。",
      "roleA": {
        "badgeTitle": "天文学家",
        "riasecLabel": "霍兰德 前三维 IRC · 档案码 IR",
        "aliases": "招聘多写“天文研究岗”“助理研究员”“博士后”，单位是天文台、高校院系或空间科学机构；观测岗位还会写“望远镜运行”“数据处理”。",
        "keywords": "观测申请、数据处理、光谱分析、论文"
      },
      "roleB": {
        "badgeTitle": "大气与空间科学家",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "常见“气象科研岗”“大气环境研究”“空间天气预报”；单位包括气象部门、科研院所、民航与航天相关机构。",
        "keywords": "模式模拟、探空与卫星资料、预报检验"
      },
      "interviewBoundaryTitle": "面试先问：你的数据从哪里来，谁有权发布",
      "interviewBoundaryQuestions": [
        "这个岗位用的是自有观测、共享档案还是模式输出？数据使用有没有排他期？",
        "结论对外发布前要经过谁审核？出现争议时由谁裁定？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IR 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份数据从采集到结论，经过三道检查",
      "summary": "左边把原始信号变成可分析的产品，右边把观测与模式变成可检验的判断。两条线在同一份数据说明上交会：单位、标定、时间戳和不确定度写不清，后面的结论都不成立。",
      "ariaLabel": "天文观测与大气研究在同一份数据上的分工",
      "leftZoneTitle": "天文这一侧",
      "leftSteps": [
        {
          "title": "申请与采集",
          "detail": "写观测提案，争取望远镜时间或使用公开档案"
        },
        {
          "title": "定标与归算",
          "detail": "扣除仪器响应，标出系统误差来源"
        },
        {
          "title": "建模与发表",
          "detail": "把信号与物理模型对照，写清适用范围"
        }
      ],
      "centerZoneTitle": "数据说明与不确定度",
      "upperBridge": {
        "title": "交数据产品",
        "line1": "标定方法与版本",
        "line2": "已知系统误差"
      },
      "lowerBridge": {
        "title": "回交检验结果",
        "line1": "独立复算结论",
        "line2": "异常是否可复现"
      },
      "rightZoneTitle": "大气与空间这一侧",
      "rightSteps": [
        {
          "title": "选观测与模式",
          "detail": "确定探空、卫星或再分析资料，说明分辨率"
        },
        {
          "title": "做同化与检验",
          "detail": "与独立观测比对，报告误差指标"
        },
        {
          "title": "形成判断",
          "detail": "区分可预报部分与不可预报部分"
        }
      ]
    },
    "matrix": {
      "title": "七项对照：看天还是看大气",
      "summary": "两个岗位都属于研究序列，日常却差在很多细节上。下表把研究对象、数据来源、工具、成果形式、节奏、任职单位与入行门槛并列。\n\n同一观测晚上的仪器帧与气象廓线各有时间、地点和分辨率。选天文岗可看是否要持续维护原数据、间接证据及由他人复算的定标说明；选大气方向可看会不会结合观测和数值模式核不同层结，给预报或环境报告说明取值限制。",
      "roleAColumn": "天文学家",
      "roleBColumn": "大气与空间科学家",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "object",
          "dimension": "研究对象",
          "roleA": "恒星、星系、星际介质与宇宙学；也有太阳物理与系外行星方向。",
          "roleB": "大气环流、云与降水、大气化学，以及电离层与空间天气。",
          "defaultVisible": true
        },
        {
          "id": "data",
          "dimension": "数据从哪来",
          "roleA": "望远镜观测、巡天档案与实验室光谱；观测时间要靠提案竞争。",
          "roleB": "探空、雷达、卫星与再分析资料；模式输出与实测要交叉检验。",
          "defaultVisible": true
        },
        {
          "id": "method",
          "dimension": "主要方法",
          "roleA": "成像、测光、光谱与轨道拟合；大量时间花在数据处理与误差分析。",
          "roleB": "数值模式、资料同化与统计检验；要评估初值误差如何放大。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "成果形式",
          "roleA": "论文与数据产品为主，重大发现依赖长期观测积累。",
          "roleB": "论文、预报产品与检验报告并存，业务单位还看预报准确率。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏",
          "roleA": "以观测季和论文周期为主，夜间观测与远程值班并存。",
          "roleB": "以天气过程和项目节点为主，汛期与重大活动保障期强度陡增。",
          "defaultVisible": true
        },
        {
          "id": "employer",
          "dimension": "任职单位",
          "roleA": "天文台、高校院系、空间科学机构；岗位数量少，流动依赖项目与基金。",
          "roleB": "气象部门、科研院所、民航与航天单位；业务岗与研究岗分工明确。",
          "defaultVisible": false
        },
        {
          "id": "entry",
          "dimension": "入行门槛",
          "roleA": "博士是主流起点，之后多为博士后或项目聘用；编制岗位竞争激烈。",
          "roleB": "研究岗同样以博士为主，业务岗接受硕士；部分岗位要求通过事业单位招聘考试。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一段异常信号，谁来判断是不是噪声",
      "summary": "纸面情境：一份共享数据集里出现一段无法解释的异常。天文组认为是仪器漂移，大气组怀疑是高空过程干扰。两边都要在同一周内给出对外说明。",
      "triggerLabel": "异常信号的归属争议：",
      "triggerBody": "数据集包含连续七十二小时的观测记录。第 41 小时出现约 20 分钟的幅值抬升，天文组在原始帧里找不到对应天体事件，大气组在同期探空资料里看到逆温层。双方都没有独立复现。",
      "triggerCaveat": "数据、时间与数值均为纸面设定，用于练习跨组判断，不对应任何真实观测任务。",
      "rows": [
        {
          "stage": "核仪器状态",
          "roleLabel": "天文学家",
          "tone": "roleA",
          "verifiedFacts": "原始帧中没有对应源，探测器温度记录有 0.3 度波动，时间点与异常部分重合。",
          "openGaps": "温度波动是否足以造成该幅值变化，尚未用标定数据验证。",
          "actionAndApproval": "调取同期定标文件复算，暂不下结论；对外说明只写“原因待查”，由项目负责人签发。"
        },
        {
          "stage": "核环境条件",
          "roleLabel": "大气与空间科学家",
          "tone": "roleB",
          "verifiedFacts": "同期探空显示近地面逆温，但逆温高度与信号路径不重合。",
          "openGaps": "缺少更高时间分辨率的边界层资料，无法排除短时扰动。",
          "actionAndApproval": "补充资料比对并出具检验意见；是否修改数据集说明，由数据管理组决定。"
        },
        {
          "stage": "合并说明",
          "roleLabel": "项目负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "两方都未能独立复现异常，也都提出了可检验的替代解释。",
          "openGaps": "缺少独立数据集交叉验证，结论无法定论。",
          "actionAndApproval": "对外说明标注“未定论”并附两种解释；两周内完成交叉验证，逾期不改用其他数据填补。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下可以给出确定结论",
      "recoveryAcceptanceCriteria": "用独立数据或重复观测判断异常能否复现。能够复现只确认观测结果，成因仍须用定标或环境证据单独验证。数据说明保留原始记录、处理版本及仍待核的解释。",
      "defenseLayerNote": "不确定度不是免责话术，是要写清楚的东西。谁采集、谁标定、谁检验、谁签发，四件事分开记录，争议才有落点。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：项目制与编制制的两套算法",
      "summary": "在中国大陆可分别查看高校、科研单位和气象服务机构等雇主的聘书。公开统计缺少单列职业工资，书面聘用等级、期限与地区需另核。",
      "salaryHeading": "先看聘用形式，再看数字",
      "salaryBody": "公开工资统计没有单列天文学家或大气与空间科学家。可查的是行业与岗位大类均值，不能替代具体岗位；真正决定收入的是聘用形式：编制内按岗位等级与薪级工资，项目聘用按合同约定，博士后按年薪包干。\n\n境外数据可作结构参考：美国 2025 年 5 月，天文学家（19-2011）中位年薪 128,820 美元，第 10 分位 78,010 美元，第 90 分位 195,190 美元，从业约 2,120 人；大气与空间科学家（19-2021）中位 99,070 美元，第 10 分位 53,060 美元，第 90 分位 161,890 美元，从业约 10,000 人。天文学家的第 25 分位（99,920 美元）几乎等于大气科学家的中位数，两组工资分布存在交叠；不能据此推断抽样规模、雇主组成或工资差异的原因。\n\n谈条件时问清三件事：聘期几年、考核指标是论文还是项目、安家费与科研启动费是否写入合同。把书面承诺的个人给付、研究经费和差旅报销分别列出。",
      "certs": [
        {
          "name": "博士学位与博士后经历",
          "officialScope": "研究岗普遍要求相关专业博士；博士后是常见的过渡阶段，期限与待遇由设站单位规定。",
          "workplaceBoundary": "学历是应聘门槛，不等于能独立申请项目；申请国家自然科学基金等需要依托单位与资格条件。",
          "verificationTips": "核目标单位当年招聘公告的学历与年龄要求，再确认博士后出站条件与留用比例。",
          "officialLinks": [
            {
              "label": "O*NET：Astronomers 19-2011.00",
              "href": "https://www.onetonline.org/link/details/19-2011.00",
              "note": "美国职业任务与工资对照，不代表中国大陆岗位条件。"
            },
            {
              "label": "国家统计局：2025 年城镇单位就业人员年平均工资",
              "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
              "note": "行业大类均值，未单列本两职业。"
            }
          ]
        },
        {
          "name": "观测与数据使用权限",
          "officialScope": "望远镜时间通过提案评审分配；部分巡天数据设有排他期，卫星资料按机构规定分级使用。",
          "workplaceBoundary": "能访问数据不等于能对外发布结论；署名与致谢规则由合作组和数据提供方约定。",
          "verificationTips": "入职前确认数据使用协议、排他期长度与署名惯例，避免做出成果却无法署名。",
          "officialLinks": [
            {
              "label": "O*NET：Atmospheric and Space Scientists 19-2021.00",
              "href": "https://www.onetonline.org/link/details/19-2021.00",
              "note": "美国职业任务对照；数据权限以实际机构规定为准。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "谈条件前先问三件事",
      "interviewChecklistQuestions": [
        {
          "label": "聘期与考核",
          "question": "首聘几年？考核看论文数量、项目经费还是观测任务完成度？"
        },
        {
          "label": "数据与署名",
          "question": "我能用哪些数据？排他期多长？成果署名按什么规则？"
        },
        {
          "label": "启动经费",
          "question": "科研启动费、计算资源与差旅预算各多少，是否写入合同？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：你想练的本事与你受得了的条件",
      "summary": "两个岗位都要求长期坐得住，但一个等观测窗口，一个等天气过程。先确认你受得了哪种等待。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "data-reduction",
          "track": "roleA",
          "label": "把原始信号处理成可分析的成果",
          "summary": "愿意花大量时间做定标、扣背景与误差分析，而不是只看图。",
          "interviewQuestions": [
            "组里的数据处理流程有文档吗？新人由谁带？"
          ]
        },
        {
          "id": "proposal",
          "track": "roleA",
          "label": "写出能争到观测时间的提案",
          "summary": "愿意把科学问题压缩成两页说明，并接受评审淘汰。",
          "interviewQuestions": [
            "组里一年提交几份提案？命中率大概多少？"
          ]
        },
        {
          "id": "model-eval",
          "track": "roleB",
          "label": "判断模式结果能不能用",
          "summary": "愿意用独立观测检验模式，而不是只看输出好不好看。",
          "interviewQuestions": [
            "检验指标怎么选？由谁认定预报改进？"
          ]
        },
        {
          "id": "operational",
          "track": "roleB",
          "label": "在时限内给出可用判断",
          "summary": "愿意在资料不全时给出带不确定度的结论，并为它负责。",
          "interviewQuestions": [
            "汛期值班怎么排？判断失误如何复盘？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的条件",
      "conditionsOptions": [
        {
          "id": "night-shift",
          "track": "roleA",
          "label": "夜间观测与远程值班",
          "summary": "能接受连续夜间工作，也接受天气原因导致整晚白等。",
          "interviewQuestions": [
            "一年大概有多少观测夜？失败率多高？"
          ]
        },
        {
          "id": "long-cycle",
          "track": "roleA",
          "label": "长周期成果",
          "summary": "能接受一篇论文做三年，中间没有明显产出。",
          "interviewQuestions": [
            "考核周期多长？中期不合格会怎样？"
          ]
        },
        {
          "id": "flood-season",
          "track": "roleB",
          "label": "汛期与保障期高强度",
          "summary": "能接受连续值班与临时任务，节假日也可能被叫回。",
          "interviewQuestions": [
            "汛期加班怎么补休？有没有值班补贴？"
          ]
        },
        {
          "id": "public-facing",
          "track": "roleB",
          "label": "对公众解释不确定性",
          "summary": "能接受媒体与公众追问“到底下不下雨”，并用概率语言回答。",
          "interviewQuestions": [
            "对外发布由谁审定？一线科研人员要不要出面？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次结论被推翻的经历举例：谁发现的、怎么复核、最后怎么改？"
      ],
      "crossTrackNote": "两栏也能跨岗用。用具体单位的聘期、数据权限与考核指标，判断这个研究岗是长期岗位还是项目过渡。",
      "offlinePrintHint": "打印后分别勾选本事与条件，再把招聘公告里的聘期与考核条款抄在空白处。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：这段异常该写进结论吗",
      "summary": "任选一轨，按下面的材料写一份数据说明。纸面完成，不需要任何设备。",
      "publicLinksHeading": "可查的公开资料：",
      "publicLinks": [
        {
          "label": "O*NET：天文学家 19-2011.00",
          "href": "https://www.onetonline.org/link/details/19-2011.00",
          "note": "任务条目，用于对照职责。"
        },
        {
          "label": "O*NET：大气与空间科学家 19-2021.00",
          "href": "https://www.onetonline.org/link/details/19-2021.00",
          "note": "任务条目，用于对照观测与模式职责。"
        }
      ],
      "factSummaryHeading": "口径说明与模拟数据：",
      "taskA": {
        "title": "天文轨 · 数据说明",
        "instruction": "写异常描述，区分已观察到的结果、尚不能排除的解释，以及可公开的表述。"
      },
      "taskB": {
        "title": "大气轨 · 检验意见",
        "instruction": "写你核对了哪些资料、还缺什么、结论能说到哪一步。"
      },
      "rubricTitle": "对照样答",
      "rubricHeading": "每轨三项",
      "rubricPassRule": "核对两项共用评分，以及所选一轨对应的一项评分。",
      "rubricItems": [
        "共用一｜注明时间和时长，并明确变化量与版本未知。",
        "共用二｜不把未复现的异常写成确定结论。",
        "天文轨｜指出温度波动与异常时间部分重合，提出用定标数据验证。",
        "大气轨｜指出逆温高度与路径不重合，说明缺边界层资料。"
      ],
      "sampleAnswerALabel": "天文轨样答：",
      "sampleAnswerA": "数据说明（纸面模拟）：第 41 小时出现约二十分钟幅值抬升，原始帧无对应源。探测器温度同期有 0.3 度波动，时间部分重合，但幅度是否足以解释尚未验证。这份原始帧只能说明未见对应源，已知天体事件或仪器漂移都还不能排除。两组都未独立复现。建议对外写“原因待查”。取得定标数据后再复算，题面未给复算日期。 数据版本：题面未提供。 幅值增加量未给。",
      "sampleAnswerBLabel": "大气轨样答：",
      "sampleAnswerB": "检验意见（纸面模拟）：同期探空显示逆温，但逆温高度与信号路径不重合，不能作为解释。缺边界层高分辨率资料，无法排除短时扰动。结论只能写到“环境因素未能排除”。两组都未独立复现。建议补充资料后复核，暂不修改数据集说明。 资料版本待补。 第 41 小时时段约二十分钟，幅值变化量未列。",
      "showPublicLinkNotes": true,
      "factSummary": "口径说明。 不确定度与数据版本必须写进说明，未复现的异常不得写成结论。\n\n模拟数据。 连续七十二小时记录，第 41 小时出现约二十分钟幅值抬升。原始帧无对应源，探测器温度有 0.3 度波动，时间部分重合。同期探空显示逆温，但高度与信号路径不重合。两组均未独立复现。\n\n幅值只记录了上升，未提供变化量或数据版本。题面也无高分辨率边界层资料。"
    },
    "tools": {
      "title": "先看你卡在哪一步",
      "summary": "研究岗的选择常常卡在“我能不能忍受这种等待”。四个入口对应兴趣、条件、任务与行动。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "把天文研究与大气研究放在一起，对照任务、方法与工作环境。",
          "purposeHint": "两个方向都喜欢，但不知道日常差别在哪。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记条件",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把聘期、考核指标与数据权限写成一页追问清单。",
          "purposeHint": "面试时想问编制与项目，但怕问得太直接。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你对分析、研究与动手操作的偏好排序。",
          "purposeHint": "不确定自己适合纯分析还是要有现场任务。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核耐受",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的夜班、长周期与不确定性。",
          "purposeHint": "担心自己受不了长期没有成果的阶段。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "天文学家",
          "href": "/zh/career/jobs/astronomers"
        },
        {
          "label": "大气与空间科学家",
          "href": "/zh/career/jobs/atmospheric-and-space-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "天文学家和大气科学家怎么选？",
        "answer": "看你想追哪一类不确定性。愿意为一段遥远信号的物理来源反复验证，接受观测窗口由天气和评审决定，选天文；愿意为一次天气过程的演变负责，接受结论要在时限内给出，选大气。两者都做数据，但一个的截止日来自论文，一个的截止日来自天气。"
      },
      {
        "id": "entry",
        "question": "一定要读博才能做这两个职业吗？",
        "answer": "研究岗基本要求博士，之后常有一段博士后或项目聘用期。大气方向的业务岗接受硕士，走事业单位招聘考试，工作内容是预报、检验与保障，不是纯研究。看清公告写的是“科研岗”还是“业务岗”，两者考核方式完全不同。"
      },
      {
        "id": "pay",
        "question": "两个职业的收入能比吗？",
        "answer": "国内公开统计没有单列，行业均值替代不了岗位收入。境外数据能看结构：美国 2025 年 5 月，天文学家中位年薪 128,820 美元、从业约 2,120 人；大气与空间科学家中位 99,070 美元、从业约 10,000 人。天文学家的第 25 分位几乎等于大气科学家的中位数，这反映两个分布中的位置。就业规模是岗位估计数，调查并未说明它如何影响工资差异。\n\n同城市比较保底聘期与同一职级，把保底月薪乘书面保证月份；项目津贴、差旅和自行承担的观测成本另记。职级证据可看对标定、数据发布或产品检验承担什么责任。只出图、没有检查原记录的权限，难积累研究或业务判断。"
      },
      {
        "id": "data",
        "question": "数据权限会影响出成果吗？",
        "answer": "会。望远镜时间要提案竞争，巡天数据常有排他期，卫星资料分级使用。入职前问清楚：能用哪些数据、排他期多长、署名按什么规则。做出分析却无法署名，是这类岗位最常见的隐性损失。"
      },
      {
        "id": "publication",
        "question": "论文数量是唯一的考核标准吗？",
        "answer": "不是。研究岗看论文与项目，业务岗看预报准确率、产品可用性与保障任务完成情况。谈条件时要问考核指标的具体权重，以及中期不合格的后果。只写“完成领导交办任务”的岗位，往往意味着考核标准不透明。"
      },
      {
        "id": "automation",
        "question": "2026 年，AI 能替这两个岗位做什么？",
        "answer": "能接手的是重复性处理：图像分类、异常初筛、资料格式转换、文献与代码检索。不能接手的是判断：这段信号是否可信、这次预报偏差是模式问题还是初值问题、结论能不能对外发布。工具可以提速，署名与责任仍落在具体研究者身上。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "职业任务与工资对照",
        "links": [
          {
            "label": "O*NET：Astronomers",
            "href": "https://www.onetonline.org/link/details/19-2011.00",
            "note": "2025 年 5 月中位年薪 128,820 美元，就业 2,120 人。"
          },
          {
            "label": "O*NET：Atmospheric and Space Scientists",
            "href": "https://www.onetonline.org/link/details/19-2021.00",
            "note": "2025 年 5 月中位年薪 99,070 美元，就业 10,000 人。"
          },
          {
            "label": "BLS：OEWS 数据表",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "分位与行业表来源，用于结构对照。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎么读这些数字",
        "links": [
          {
            "label": "BLS：工资分位定义",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "第 10、25、75、90 分位的含义。"
          },
          {
            "label": "BLS：OEWS 调查方法",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "样本、覆盖范围与限制。"
          }
        ]
      },
      {
        "id": "cn-context",
        "title": "中国大陆背景",
        "links": [
          {
            "label": "国家统计局：2025 年城镇单位就业人员年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "行业大类均值，未单列本两职业。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "astronomers-vs-atmospheric-and-space-scientists",
    "locale": "en",
    "title": "Astronomers vs. Atmospheric and Space Scientists: Who Gets to Call the Anomaly",
    "shortTitle": "Astronomers vs. Atmospheric Scientists",
    "description": "One reads a signal from outside the atmosphere, the other reads a signal inside it. A comparison of observation chains, uncertainty, employment settings and two very different job markets.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An odd reading appears in a shared dataset. The astronomer asks whether the instrument drifted or the source changed; the atmospheric scientist asks whether the boundary layer moved or the sensor is noisy. For this shared reading, each team would need independent evidence before treating its explanation as established. Astronomers study celestial objects and phenomena. Atmospheric and space scientists may study weather and climate, or near-Earth space and its interactions with the atmosphere.",
      "roleA": {
        "badgeTitle": "Astronomer",
        "riasecLabel": "Holland top 3 IRC · profile code IR",
        "aliases": "Posted as postdoctoral researcher, staff scientist, observatory support scientist or data analyst; university departments, national observatories and space science institutes all hire, often on soft money.",
        "keywords": "proposal, calibration, spectroscopy, publication"
      },
      "roleB": {
        "badgeTitle": "Atmospheric and space scientist",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Titles include research meteorologist, atmospheric scientist, space weather analyst and model developer; employers range from the national weather service to universities, aviation and defense contractors.",
        "keywords": "reanalysis, model verification, forecasting, uncertainty"
      },
      "interviewBoundaryTitle": "Ask where the data comes from and who can publish it",
      "interviewBoundaryQuestions": [
        "Will I work with proprietary observations, a shared archive, or model output, and is there an embargo?",
        "Who signs off before a result goes public, and who arbitrates if two groups disagree?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IR and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One dataset, three checkpoints before a claim",
      "summary": "The left track turns raw signal into an analysable product; the right turns observations and model output into a testable statement. They meet on a data description where units, calibration and uncertainty decide whether anything downstream is credible.",
      "ariaLabel": "How astronomy and atmospheric science divide one shared dataset",
      "leftZoneTitle": "Astronomy track",
      "leftSteps": [
        {
          "title": "Win the time",
          "detail": "Write a proposal or use a public archive"
        },
        {
          "title": "Calibrate and reduce",
          "detail": "Remove instrument response, name systematic error"
        },
        {
          "title": "Model and publish",
          "detail": "Compare signal to physics, state the limits"
        }
      ],
      "centerZoneTitle": "Data description and uncertainty",
      "upperBridge": {
        "title": "Hand over the product",
        "line1": "Calibration version",
        "line2": "Known systematics"
      },
      "lowerBridge": {
        "title": "Return the verification",
        "line1": "Independent recomputation",
        "line2": "Whether it reproduces"
      },
      "rightZoneTitle": "Atmosphere track",
      "rightSteps": [
        {
          "title": "Choose the record",
          "detail": "Soundings, satellite or reanalysis, with resolution stated"
        },
        {
          "title": "Assimilate and verify",
          "detail": "Compare to independent observations, report error metrics"
        },
        {
          "title": "State the forecast",
          "detail": "Separate what is predictable from what is not"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences between looking up and looking around",
      "summary": "Both are research jobs with long timelines and heavy data work. What changes is the object, the instrument chain, the deliverable and who pays for it.\n\nThe working record starts with a documented time, instrument or observation scope. In astronomy, an applicant can practice describing a feature in the raw observation and separating it from instrument behavior that has not been confirmed. An atmospheric role can use a comparable record to ask whether a profile, altitude range or forecast observation applies at the relevant place and hour. Ask the hiring team who checks calibration or model inputs and whether a new worker can follow a finding back to the original evidence. A useful sample explains what remains open, rather than treating a line on a plot as a settled mechanism.",
      "roleAColumn": "Astronomer",
      "roleBColumn": "Atmospheric and space scientist",
      "expandButtonLabel": "Show 2 more: Who employs you, Entry route",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "object",
          "dimension": "What you study",
          "roleA": "Stars, galaxies, the interstellar medium and cosmology, plus solar physics and exoplanets.",
          "roleB": "Circulation, clouds and precipitation, atmospheric chemistry, the ionosphere and space weather.",
          "defaultVisible": true
        },
        {
          "id": "data",
          "dimension": "Where data comes from",
          "roleA": "Telescope time won by proposal, public survey archives, and laboratory spectra for comparison.",
          "roleB": "Soundings, radar, satellite products and reanalysis, cross-checked against model output.",
          "defaultVisible": true
        },
        {
          "id": "method",
          "dimension": "Daily method",
          "roleA": "Imaging, photometry, spectroscopy and orbital fitting; most hours go into reduction and error analysis.",
          "roleB": "Numerical models, data assimilation and statistical verification; initial-condition error is the core problem.",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "What counts as output",
          "roleA": "Papers and data products, with major results depending on years of accumulated observation.",
          "roleB": "Papers alongside forecast products and verification reports; operational roles are scored on accuracy.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm",
          "roleA": "Observing seasons and publication cycles, including night shifts and remote runs.",
          "roleB": "Weather events and project milestones, with intensity spiking during severe season and event support.",
          "defaultVisible": true
        },
        {
          "id": "employer",
          "dimension": "Who employs you",
          "roleA": "Observatories, universities and space science institutes; few positions, often tied to grants.",
          "roleB": "Weather services, research institutes, aviation and defense; operational and research tracks are separate.",
          "defaultVisible": false
        },
        {
          "id": "entry",
          "dimension": "Entry route",
          "roleA": "A doctorate is typical for research positions. Some graduates begin with a postdoctoral appointment.",
          "roleB": "Research roles expect a PhD; operational roles hire at master's level and use civil service hiring.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "An unexplained spike: instrument drift or atmosphere?",
      "summary": "A paper scenario. A shared dataset contains a twenty-minute amplitude rise that neither group can reproduce. Both must publish a note the same week.",
      "triggerLabel": "Two explanations, no reproduction: ",
      "triggerBody": "Seventy-two hours of records; at hour 41 the amplitude rises for about twenty minutes. The astronomy group finds no counterpart source in the raw frames but sees a 0.3-degree detector temperature swing overlapping the window. The atmosphere group finds a low-level inversion in the same period, at a height that does not match the signal path.",
      "triggerCaveat": "The dataset, timings and values are a paper exercise for practicing cross-group judgment. No real observation is described.",
      "rows": [
        {
          "stage": "Check the instrument",
          "roleLabel": "Astronomer",
          "tone": "roleA",
          "verifiedFacts": "No source in the raw frames; a 0.3-degree temperature swing overlaps the anomaly window.",
          "openGaps": "Whether that swing can produce an amplitude change of this size has not been tested against calibration files.",
          "actionAndApproval": "Recompute with the same-night calibration set and withhold a cause; the release note says unresolved and is signed by the project lead."
        },
        {
          "stage": "Check the environment",
          "roleLabel": "Atmospheric scientist",
          "tone": "roleB",
          "verifiedFacts": "The sounding shows an inversion, but its height does not intersect the signal path.",
          "openGaps": "Higher-resolution boundary layer data are missing, so a short-lived disturbance cannot be excluded.",
          "actionAndApproval": "Submit a verification memo; any change to the dataset description is decided by the data management group, not by the analyst."
        },
        {
          "stage": "Reconcile",
          "roleLabel": "Project lead (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Neither group reproduced the feature, and both offered testable alternatives.",
          "openGaps": "No independent dataset has been checked, so no conclusion is available.",
          "actionAndApproval": "The public note states unresolved with both explanations attached; cross-verification is due in two weeks, with no substitution of other data in the meantime."
        }
      ],
      "recoveryAcceptanceTitle": "What allows a firm conclusion",
      "recoveryAcceptanceCriteria": "An independent dataset or repeat observation can establish whether the feature recurs. Explaining the cause requires separate calibration or environmental evidence. Preserve the original records, processing version and unresolved explanations.",
      "defenseLayerNote": "Uncertainty is not a disclaimer, it is a deliverable. Who collected, who calibrated, who verified and who signed are four separate records, and that separation is what makes a dispute resolvable."
    },
    "payAndCerts": {
      "title": "Two small job markets with very different floors",
      "summary": "Both occupations are measured in the same survey, which makes the comparison legitimate — and shows a structural gap that the medians alone hide.",
      "salaryHeading": "Read the quartiles, not just the middle",
      "salaryBody": "May 2025 estimates put astronomers (SOC 19-2011) at a median of $128,820 across roughly 2,120 jobs, with $78,010 at the 10th percentile, $99,920 at the 25th, $166,000 at the 75th and $195,190 at the 90th. Atmospheric and space scientists (SOC 19-2021) show a median of $99,070 across about 10,000 jobs, with $53,060 at the 10th percentile, $73,350 at the 25th, $129,960 at the 75th and $161,890 at the 90th.\n\nThe detail worth pausing on is the overlap: the astronomer 25th percentile, $99,920, sits almost exactly on the atmospheric scientist median. The published distributions overlap despite different medians. Their employment counts describe the estimated jobs in each occupation. The figures do not establish what funding or employer mix explains the overlap.\n\nFor a research offer, separate the fixed term, stipend or salary, and any written funding commitment. For an operational role, check the contracted pay grade, shift pay and change in grade if the appointment is renewed. Compare guaranteed pay and covered time across the same first three years, using only written terms.",
      "certs": [
        {
          "name": "Doctoral degree and postdoctoral appointment",
          "officialScope": "BLS lists a doctorate as typical for astronomy research and says some graduates start in postdoctoral appointments. Atmospheric science typically starts with a bachelor's degree; research posts generally call for a master's or doctorate.",
          "workplaceBoundary": "A degree establishes eligibility, not independent research authority; grant applications and publication rights depend on the institution and the collaboration.",
          "verificationTips": "Read the posting for whether the role is soft-money or permanent, and ask what fraction of salary is covered by existing grants.",
          "officialLinks": [
            {
              "label": "BLS: entry into atmospheric science",
              "href": "https://www.bls.gov/ooh/life-physical-and-social-science/atmospheric-scientists-including-meteorologists.htm#tab-4",
              "note": "Distinguishes the typical entry degree from degrees for research."
            },
            {
              "label": "BLS: education for physicists and astronomers",
              "href": "https://www.bls.gov/ooh/life-physical-and-social-science/physicists-and-astronomers.htm#tab-4",
              "note": "Research and academic degree requirements, with a possible postdoctoral path."
            },
            {
              "label": "O*NET: Astronomers 19-2011.00",
              "href": "https://www.onetonline.org/link/details/19-2011.00",
              "note": "Occupation profile with May 2025 wage data."
            },
            {
              "label": "BLS: OEWS survey methods",
              "href": "https://www.bls.gov/oes/methods_25.pdf",
              "note": "How these estimates are constructed."
            }
          ]
        },
        {
          "name": "Data access and authorship rights",
          "officialScope": "Telescope time is allocated by proposal review; survey data often carry an embargo, and satellite products are tiered by agreement.",
          "workplaceBoundary": "Access to data is not permission to publish. Authorship and acknowledgement rules are set by the collaboration and the data provider.",
          "verificationTips": "Ask for the data use agreement and the embargo length before accepting, and confirm how authorship is assigned on team papers.",
          "officialLinks": [
            {
              "label": "O*NET: Atmospheric and Space Scientists",
              "href": "https://www.onetonline.org/link/details/19-2021.00",
              "note": "Task profile; data rules remain institutional."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Three terms to settle first",
      "interviewChecklistQuestions": [
        {
          "label": "Funding and term",
          "question": "Is this position grant-funded, and what happens to it if the grant is not renewed?"
        },
        {
          "label": "Data and credit",
          "question": "Which datasets can I use, how long is the embargo, and how is authorship decided?"
        },
        {
          "label": "Evaluation",
          "question": "Am I evaluated on papers, grant dollars, instrument uptime or forecast accuracy, and in what proportion?"
        }
      ]
    },
    "checklist": {
      "title": "What you want to learn versus what you can wait for",
      "summary": "Both jobs require sitting with data for years. One waits for a clear night and a proposal cycle; the other waits for a weather event and a model run.",
      "skillsHeading": "Skills I want to build",
      "skillsOptions": [
        {
          "id": "reduction",
          "track": "roleA",
          "label": "Turning raw signal into evidence",
          "summary": "Spending weeks on calibration, background subtraction and error budget rather than on the plot.",
          "interviewQuestions": [
            "Is the reduction pipeline documented, and who trains a new postdoc on it?"
          ]
        },
        {
          "id": "proposal",
          "track": "roleA",
          "label": "Writing a proposal that wins time",
          "summary": "Compressing a science case into two pages and accepting a rejection rate above 50%.",
          "interviewQuestions": [
            "How many proposals does the group submit a year, and what is the success rate?"
          ]
        },
        {
          "id": "verification",
          "track": "roleB",
          "label": "Testing a model against reality",
          "summary": "Using independent observations to judge output instead of trusting a plausible-looking map.",
          "interviewQuestions": [
            "Which verification metrics are used, and who decides a forecast improved?"
          ]
        },
        {
          "id": "operational-call",
          "track": "roleB",
          "label": "Making a call under deadline",
          "summary": "Issuing a probabilistic judgment with incomplete data and owning the outcome.",
          "interviewQuestions": [
            "How is severe-weather shift work scheduled, and how are misses reviewed?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can work in",
      "conditionsOptions": [
        {
          "id": "night-runs",
          "track": "roleA",
          "label": "Night shifts and lost nights",
          "summary": "Working overnight and accepting that weather can waste an entire allocated run.",
          "interviewQuestions": [
            "How many observing nights per year, and what is the weather loss rate?"
          ]
        },
        {
          "id": "long-cycle",
          "track": "roleA",
          "label": "Multi-year timelines",
          "summary": "Going three years on one paper with little visible output in between.",
          "interviewQuestions": [
            "How long is the review cycle, and what happens at a failed mid-term review?"
          ]
        },
        {
          "id": "severe-season",
          "track": "roleB",
          "label": "Seasonal intensity",
          "summary": "Long shifts during severe weather and event support, including holidays.",
          "interviewQuestions": [
            "Is there compensatory time for season overtime, and a shift differential?"
          ]
        },
        {
          "id": "public-facing",
          "track": "roleB",
          "label": "Explaining odds to the public",
          "summary": "Answering 'will it rain' with probabilities and standing behind the number.",
          "interviewQuestions": [
            "Who approves public messaging, and do researchers speak directly?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Tell me about the last result your group had to walk back: who caught it, how was it checked, and what changed?"
      ],
      "crossTrackNote": "The columns work across roles too. Funding structure, data rights and evaluation criteria tell you whether a research job is a career or a grant cycle.",
      "offlinePrintHint": "Print the page, mark both columns with different symbols, and copy the term and evaluation clauses from the posting into the margin."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: does the spike belong in the note?",
      "summary": "Choose one track and write the data note from the facts given. Paper only; no software.",
      "publicLinksHeading": "Public sources to check: ",
      "publicLinks": [
        {
          "label": "O*NET: astronomer task profile",
          "href": "https://www.onetonline.org/link/details/19-2011.00",
          "note": "Task list for the observational role."
        },
        {
          "label": "O*NET: atmospheric scientist task profile",
          "href": "https://www.onetonline.org/link/details/19-2021.00",
          "note": "Task list for the modelling and forecasting role."
        }
      ],
      "factSummaryHeading": "Scope note and simulated data: ",
      "taskA": {
        "title": "Astronomy track: data note",
        "instruction": "Describe the feature, distinguish observations from explanations the record cannot rule out, and propose public wording."
      },
      "taskB": {
        "title": "Atmosphere track: verification memo",
        "instruction": "State which records you checked, what is missing, and how far the conclusion can go."
      },
      "rubricTitle": "Compare against the samples",
      "rubricHeading": "Two shared checks and one check for your track",
      "rubricPassRule": "Check the two shared criteria and the one criterion for your selected track.",
      "rubricItems": [
        "Shared one: report hour and duration, and identify the missing magnitude and revision.",
        "Shared two: identify the feature as an unreplicated observation and leave its cause open.",
        "Astronomy track: notes the temperature overlap and proposes a calibration-based test.",
        "Atmosphere track: notes the height mismatch and names the missing boundary layer data."
      ],
      "sampleAnswerALabel": "Astronomy track sample: ",
      "sampleAnswerA": "Data note, paper exercise. About twenty minutes of elevated amplitude at hour 41, no counterpart source in the raw frames. Detector temperature moved 0.3 degrees over part of that window; whether the magnitude explains the signal is untested. The raw frames show no counterpart. This record does not rule out a known astrophysical event or instrument drift. Neither team reproduced it independently. Public wording: cause unresolved. Recalculate when calibration records are available. No review deadline is given. Data version: absent from this packet. The increase is qualitative, with no recorded size.",
      "sampleAnswerBLabel": "Atmosphere track sample: ",
      "sampleAnswerB": "Verification memo, paper exercise. The sounding inversion does not intersect the signal path, so it cannot serve as the explanation. Higher-resolution boundary layer data are absent, so a short disturbance cannot be ruled out. The conclusion stops at 'environmental cause not excluded'. Recommend rechecking before any change to the dataset description. Data revision unknown. At hour 41 the increase lasted approximately twenty minutes; the magnitude was not supplied. Neither team reproduced the feature independently.",
      "showPublicLinkNotes": true,
      "factSummary": "Scope note. Include the version or its absence and the uncertainty. Report the feature as an unreplicated observation, with its cause unresolved.\n\nSimulated data. Seventy-two hours of records. At hour 41, amplitude rises for about twenty minutes. No counterpart source in the raw frames. Detector temperature swings 0.3 degrees, partly overlapping. A sounding shows an inversion at a height that does not match the signal path. Neither group reproduced the feature.\n\nThe rise has no numeric magnitude or revision ID. The packet has no high-resolution boundary layer record."
    },
    "tools": {
      "title": "Start where the doubt is",
      "summary": "Research careers are chosen on tolerance as much as interest. Use the entry that matches your question.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check the work",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Career comparison tool",
          "description": "Set an astronomy post against an atmospheric science post and compare methods and settings.",
          "purposeHint": "Use when both fields appeal and the daily difference is unclear.",
          "ctaLabel": "Choose two roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Capture terms",
          "meta": "Action log",
          "tone": "accent",
          "title": "Career exploration worksheet",
          "description": "Turn funding term, data rights and evaluation criteria into a one-page list.",
          "purposeHint": "Use before a campus visit, when asking about money feels awkward.",
          "ctaLabel": "Open the worksheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Holland career interest test",
          "description": "See how you rank analysis, investigation and hands-on instrument work.",
          "purposeHint": "Use when you cannot tell whether you want a pure analysis role or field work.",
          "ctaLabel": "Explore interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check tolerance",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Career planning and work style test",
          "description": "Map your tolerance for night work, long silences and uncertain outcomes.",
          "purposeHint": "Use when the worry is three years without a result.",
          "ctaLabel": "Check work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Role profiles",
      "profileLinks": [
        {
          "label": "Astronomers",
          "href": "/en/career/jobs/astronomers"
        },
        {
          "label": "Atmospheric and space scientists",
          "href": "/en/career/jobs/atmospheric-and-space-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between astronomy and atmospheric science?",
        "answer": "Decide which uncertainty you want to live with. Astronomy means competing for telescope time and defending a result for years against a small community. Atmospheric science means producing a judgment on a deadline and being scored on whether it verified. Read one proposal call and one verification report; whichever you would rather write is a strong signal."
      },
      {
        "id": "entry",
        "question": "Is a PhD required for both?",
        "answer": "A doctorate is typical for astronomy research, and some graduates begin with a postdoctoral appointment. BLS lists a bachelor's degree as typical for atmospheric science entry and a master's or doctorate for research positions. Read the individual posting to see whether it asks you to produce forecasts, verify them, or conduct research."
      },
      {
        "id": "pay",
        "question": "Why does the astronomer median sit so much higher?",
        "answer": "May 2025 OEWS estimates 2,120 astronomer jobs and 10,000 atmospheric and space scientist jobs. The annual medians are $128,820 and $99,070. The astronomy 25th percentile of $99,920 is close to the atmospheric median. These are positions within two distributions. They do not explain the gap through funding, employer mix or market size.\n\nCompare the same location and level. Annualize guaranteed contract months instead of assuming a grant renewal. Keep travel, field support and shift supplements outside base. Grading evidence includes responsibility for a calibration release or a verified forecast product. A role confined to exporting figures offers limited evidence of either."
      },
      {
        "id": "data-rights",
        "question": "Can data access limit what I can publish?",
        "answer": "Yes. Telescope time is allocated competitively, survey data often carry an embargo, and satellite products are tiered by agreement. Ask three things before accepting: which datasets you may use, how long the embargo runs, and how authorship is assigned on collaboration papers. Producing an analysis you cannot sign is the most common hidden cost in these jobs."
      },
      {
        "id": "evaluation",
        "question": "Are publications the only measure of success?",
        "answer": "No. Research posts weigh papers and grant funding; operational posts weigh forecast accuracy, product usability and whether support commitments were met. Ask for the weighting explicitly and what happens at a failed mid-term review. A posting that says only 'other duties as assigned' usually means the evaluation criteria are not written down."
      },
      {
        "id": "automation",
        "question": "What can machine learning actually do here by 2026?",
        "answer": "It can accelerate the repetitive layer: source classification, anomaly triage, format conversion, literature and code search, and emulation of expensive model components. It cannot decide whether a feature is real, whether a forecast error came from the model or the initial condition, or whether a result may be released. Those judgments carry a signature."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Occupation and wage comparison",
        "links": [
          {
            "label": "O*NET: Astronomers",
            "href": "https://www.onetonline.org/link/details/19-2011.00",
            "note": "May 2025 median $128,820; employment 2,120."
          },
          {
            "label": "O*NET: Atmospheric and Space Scientists",
            "href": "https://www.onetonline.org/link/details/19-2021.00",
            "note": "May 2025 median $99,070; employment 10,000."
          },
          {
            "label": "BLS: OEWS tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Percentile and industry rows."
          }
        ]
      },
      {
        "id": "method",
        "title": "Reading the estimates",
        "links": [
          {
            "label": "BLS: wage percentile definitions",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "What each band means."
          },
          {
            "label": "BLS: OEWS methods",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "Sample design and limitations."
          }
        ]
      },
      {
        "id": "context",
        "title": "Funding and career context",
        "links": [
          {
            "label": "BLS: occupational projections",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Projection table covering both occupations."
          }
        ]
      }
    ]
  },
  {
    "pairId": "astronomers-vs-atmospheric-and-space-scientists",
    "locale": "zh-TW",
    "title": "天文學家 vs 大氣與太空科學家：同一筆資料，誰能下定論",
    "shortTitle": "天文學家 vs 大氣與太空科學家",
    "description": "一個用望遠鏡與公開檔案研究天體，一個用觀測與模式研究大氣與近地太空。本文比較兩個研究職務的觀測對象、資料鏈、任職單位與考核方式。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一筆異常讀值，一個人先問「這是儀器漂移還是天體本身變了」，另一個人先問「這是感測器雜訊還是大氣過程真的變了」。在這筆紀錄裡，一邊查天體訊號，另一邊查大氣及近地空間的影響。想清楚你願意追哪一種不確定性，比比較職稱有用。",
      "roleA": {
        "badgeTitle": "天文學家",
        "riasecLabel": "何倫 前三維 IRC · 檔案碼 IR",
        "aliases": "職缺多寫「助理研究員」「博士後研究」「研究助理」，單位是中央研究院、大學系所或太空科學機構；觀測職務另會註明望遠鏡操作與資料處理。",
        "keywords": "觀測提案、資料處理、光譜分析、論文"
      },
      "roleB": {
        "badgeTitle": "大氣與太空科學家",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "常見「氣象研究員」「大氣環境研究」「太空天氣分析」；單位包括中央氣象署、大學大氣系所、民航與太空相關機構。",
        "keywords": "模式模擬、探空與衛星資料、預報檢驗"
      },
      "interviewBoundaryTitle": "面談先問：資料從哪來、誰有權發布",
      "interviewBoundaryQuestions": [
        "這個職務用的是自有觀測、共享檔案還是模式輸出？資料有沒有專屬使用期？",
        "結論對外發布前要經過誰審核？出現爭議時由誰裁定？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IR 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一筆資料從蒐集到結論，經過三道檢查",
      "summary": "左邊把原始訊號變成可分析的產品，右邊把觀測與模式變成可檢驗的判斷。兩條線在同一份資料說明上交會：單位、標定、時間戳與不確定度寫不清楚，後面的結論都不成立。",
      "ariaLabel": "天文觀測與大氣研究在同一筆資料上的分工",
      "leftZoneTitle": "天文這一側",
      "leftSteps": [
        {
          "title": "申請與觀測",
          "detail": "寫觀測提案，爭取望遠鏡時間或使用公開檔案"
        },
        {
          "title": "標定與歸算",
          "detail": "扣除儀器響應，標出系統誤差來源"
        },
        {
          "title": "建模與發表",
          "detail": "把訊號與物理模型對照，寫清適用範圍"
        }
      ],
      "centerZoneTitle": "資料說明與不確定度",
      "upperBridge": {
        "title": "交付資料產品",
        "line1": "標定方法與版本",
        "line2": "已知系統誤差"
      },
      "lowerBridge": {
        "title": "回報檢驗結果",
        "line1": "獨立複算結論",
        "line2": "異常能否重現"
      },
      "rightZoneTitle": "大氣與太空這一側",
      "rightSteps": [
        {
          "title": "選觀測與模式",
          "detail": "確定探空、衛星或再分析資料，說明解析度"
        },
        {
          "title": "同化與檢驗",
          "detail": "與獨立觀測比對，報告誤差指標"
        },
        {
          "title": "形成判斷",
          "detail": "區分可預報與不可預報的部分"
        }
      ]
    },
    "matrix": {
      "title": "七項對照：看天還是看大氣",
      "summary": "兩個職務都屬研究序列，日常卻差在很多細節。下表把研究對象、資料來源、方法、成果形式、節奏、任職單位與入行條件並列。\n\n面談可看兩組何時動用觀測原件。天文側要對照資料版次、可覆算的校正及器材記錄；大氣側要核地區、時段、觀測解析度和適用的預報或環境資料。從以往公開成果可以查調查的是哪個問題、還有哪些範圍不能由單一資料判定。",
      "roleAColumn": "天文學家",
      "roleBColumn": "大氣與太空科學家",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "object",
          "dimension": "研究對象",
          "roleA": "恆星、星系、星際介質與宇宙學，也有太陽物理與系外行星方向。",
          "roleB": "大氣環流、雲與降水、大氣化學，以及電離層與太空天氣。",
          "defaultVisible": true
        },
        {
          "id": "data",
          "dimension": "資料從哪來",
          "roleA": "望遠鏡觀測、巡天檔案與實驗室光譜；觀測時間要靠提案競爭。",
          "roleB": "探空、雷達、衛星與再分析資料；模式輸出要與實測交叉檢驗。",
          "defaultVisible": true
        },
        {
          "id": "method",
          "dimension": "主要方法",
          "roleA": "成像、測光、光譜與軌道擬合；大量時間花在資料處理與誤差分析。",
          "roleB": "數值模式、資料同化與統計檢驗；要評估初始誤差如何放大。",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "成果形式",
          "roleA": "以論文與資料產品為主，重要發現常靠長期觀測累積。",
          "roleB": "論文之外還有預報產品與檢驗報告，業務單位看預報準確度。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏",
          "roleA": "以觀測季與論文週期為主，夜間觀測與遠端值班並存。",
          "roleB": "以天氣過程與計畫節點為主，颱風季與重大活動保障期強度陡增。",
          "defaultVisible": true
        },
        {
          "id": "employer",
          "dimension": "任職單位",
          "roleA": "中研院、大學系所與太空科學機構；職缺數少，流動依賴計畫與經費。",
          "roleB": "氣象署、研究機構、民航與太空單位；業務職與研究職分工明確。",
          "defaultVisible": false
        },
        {
          "id": "entry",
          "dimension": "入行條件",
          "roleA": "博士是主流起點，之後多為博士後或計畫聘用；編制職競爭激烈。",
          "roleB": "研究職同樣以博士為主，業務職接受碩士；部分職缺須經考試任用。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一段異常訊號，誰來判定是不是雜訊",
      "summary": "紙面情境：一份共享資料集出現一段無法解釋的異常。天文組認為是儀器漂移，大氣組懷疑是高空過程干擾。兩邊都要在同一週給出對外說明。",
      "triggerLabel": "異常訊號的歸屬爭議：",
      "triggerBody": "資料涵蓋連續七十二小時。第 41 小時出現約二十分鐘的振幅抬升，天文組在原始檔中找不到對應天體事件，大氣組在同期探空資料看到逆溫層。雙方都沒有獨立重現。",
      "triggerCaveat": "資料、時間與數值皆為紙面設定，用來練習跨組判斷，不對應任何真實觀測任務。",
      "rows": [
        {
          "stage": "核儀器狀態",
          "roleLabel": "天文學家",
          "tone": "roleA",
          "verifiedFacts": "原始檔沒有對應源，感測器溫度有 0.3 度波動，時間點與異常部分重疊。",
          "openGaps": "溫度波動是否足以造成該振幅變化，尚未用標定資料驗證。",
          "actionAndApproval": "調閱同期標定檔複算，暫不下結論；對外說明只寫「原因待查」，由計畫主持人簽核。"
        },
        {
          "stage": "核環境條件",
          "roleLabel": "大氣與太空科學家",
          "tone": "roleB",
          "verifiedFacts": "同期探空顯示近地逆溫，但逆溫高度與訊號路徑不重合。",
          "openGaps": "缺少更高時間解析度的邊界層資料，無法排除短時擾動。",
          "actionAndApproval": "補充資料比對並出具檢驗意見；是否修改資料集說明，由資料管理組決定。"
        },
        {
          "stage": "合併說明",
          "roleLabel": "計畫主持人（模擬）",
          "tone": "roleA",
          "verifiedFacts": "兩方都未能獨立重現異常，也都提出可檢驗的替代解釋。",
          "openGaps": "缺少獨立資料集交叉驗證，結論無法確定。",
          "actionAndApproval": "對外說明標註「未定論」並附兩種解釋；兩週內完成交叉驗證，逾期不以其他資料填補。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下可以給出確定結論",
      "recoveryAcceptanceCriteria": "先以獨立資料或重複觀測確認異常能否重現。重現只支持觀測結果，成因須另以標定或環境證據查核。保留原始紀錄、處理版次和待查的解釋。",
      "defenseLayerNote": "不確定度不是免責話術，是要寫清楚的東西。誰蒐集、誰標定、誰檢驗、誰簽核，四件事分開記錄，爭議才有落點。"
    },
    "payAndCerts": {
      "title": "核薪與資格：計畫制與編制成的兩套計薪邏輯",
      "summary": "職類別薪資調查未單列兩個職稱。看到大學或研究機構的職缺時，可從公告查職級、經費來源、聘期與年資採計方式。",
      "salaryHeading": "先看聘用形式，再看數字",
      "salaryBody": "臺灣的職類別薪資調查以職類與行業分類統計，天文與大氣研究職都沒有單列職稱數字。真正決定待遇的是聘用形式：編制內依職等與年資，計畫聘用依核定薪資標準，博士後依各機構規定。同名職缺仍須核聘任職等與契約期間。\n\n境外資料可作結構參考：美國 2025 年 5 月，天文學家（19-2011）中位年薪 128,820 美元，第 10 分位 78,010 美元，第 90 分位 195,190 美元，從業約 2,120 人；大氣與太空科學家（19-2021）中位 99,070 美元，第 10 分位 53,060 美元，第 90 分位 161,890 美元，從業約 10,000 人（同一 OEWS 調查）。天文學家的第 25 分位幾乎等於大氣科學家的中位數，這是分布位置，不能由此推定原因。\n\n談條件時問清三件事：聘期幾年、考核看論文還是計畫、研究經費與差旅是否寫進聘約。將個人保障、研究經費與差旅報支分開。",
      "certs": [
        {
          "name": "博士學位與博士後經歷",
          "officialScope": "臺灣研究職依用人單位公告。像中央研究院曾開出大氣研究博士後職缺，該門檻僅適用該職缺；聘期與待遇也按各機構規定。",
          "workplaceBoundary": "學歷是應徵門檻，不等於能獨立申請計畫；申請研究計畫需依機構與規定辦理。",
          "verificationTips": "核對目標單位當年度招募公告的學歷與年齡條件，再確認博士後出站條件與留用比例。",
          "officialLinks": [
            {
              "label": "中央研究院環境變遷研究中心：大氣研究博士後徵才",
              "href": "https://www.sinica.edu.tw/recruitment_content/53/10242",
              "note": "適用公告所列職缺，查學歷、研究題目與聘用條件。"
            },
            {
              "label": "O*NET：天文學家 19-2011.00",
              "href": "https://www.onetonline.org/link/details/19-2011.00",
              "note": "美國職務任務與薪資對照，不代表臺灣的任用條件。"
            },
            {
              "label": "勞動部：114 年職類別薪資調查",
              "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
              "note": "職類層級統計，非單一職缺起薪。"
            }
          ]
        },
        {
          "name": "觀測與資料使用權限",
          "officialScope": "望遠鏡時間由提案審查分配；部分巡天資料設有專屬使用期，衛星資料依機構規定分級使用。",
          "workplaceBoundary": "能存取資料不等於能對外發布結論；署名與致謝規則由合作團隊與資料提供方約定。",
          "verificationTips": "到職前確認資料使用協議、專屬期長度與署名慣例，避免做出成果卻無法具名。",
          "officialLinks": [
            {
              "label": "O*NET：大氣與太空科學家 19-2021.00",
              "href": "https://www.onetonline.org/link/details/19-2021.00",
              "note": "美國職務任務對照；資料權限以實際機構規定為準。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "談條件前先問三件事",
      "interviewChecklistQuestions": [
        {
          "label": "聘期與考核",
          "question": "首聘幾年？考核看論文數、計畫經費還是觀測任務完成度？"
        },
        {
          "label": "資料與署名",
          "question": "我能用哪些資料？專屬期多長？成果署名依什麼規則？"
        },
        {
          "label": "研究經費",
          "question": "研究經費、計算資源與差旅預算各多少，是否寫進聘約？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：你想練的本事與你受得了的條件",
      "summary": "兩個職務都要求長期坐得住，但一個等觀測窗口，一個等天氣過程。先確認你受得了哪一種等待。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "reduction",
          "track": "roleA",
          "label": "把原始訊號處理成可分析的成果",
          "summary": "願意花大量時間做標定、扣背景與誤差分析，而不是只看圖。",
          "interviewQuestions": [
            "團隊的資料處理流程有文件嗎？新人由誰帶？"
          ]
        },
        {
          "id": "proposal",
          "track": "roleA",
          "label": "寫出能搶到觀測時間的提案",
          "summary": "願意把科學問題壓縮成兩頁說明，並接受審查淘汰。",
          "interviewQuestions": [
            "團隊一年送幾件提案？通過率大概多少？"
          ]
        },
        {
          "id": "verification",
          "track": "roleB",
          "label": "判斷模式結果能不能用",
          "summary": "願意用獨立觀測檢驗模式，而不是只看輸出順不順眼。",
          "interviewQuestions": [
            "檢驗指標怎麼選？由誰認定預報有改善？"
          ]
        },
        {
          "id": "operational",
          "track": "roleB",
          "label": "在時限內給出可用判斷",
          "summary": "願意在資料不全時給出帶不確定度的結論，並為它負責。",
          "interviewQuestions": [
            "颱風季值班怎麼排？判斷失誤如何檢討？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的條件",
      "conditionsOptions": [
        {
          "id": "night-shift",
          "track": "roleA",
          "label": "夜間觀測與遠端值班",
          "summary": "能接受連續夜間工作，也接受天候因素導致整晚空等。",
          "interviewQuestions": [
            "一年大概有多少觀測夜？因天候取消的比例多高？"
          ]
        },
        {
          "id": "long-cycle",
          "track": "roleA",
          "label": "長週期成果",
          "summary": "能接受一篇論文做三年，中間沒有明顯產出。",
          "interviewQuestions": [
            "考核週期多長？期中不合格會怎樣？"
          ]
        },
        {
          "id": "typhoon-season",
          "track": "roleB",
          "label": "颱風季與保障期高強度",
          "summary": "能接受連續值班與臨時任務，假日也可能被召回。",
          "interviewQuestions": [
            "值班加班怎麼補休？有沒有值班津貼？"
          ]
        },
        {
          "id": "public-facing",
          "track": "roleB",
          "label": "對公眾解釋不確定性",
          "summary": "能接受媒體與民眾追問「到底會不會下雨」，並用機率語言回答。",
          "interviewQuestions": [
            "對外發布由誰審定？研究人員要不要出面？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次結論被推翻的經驗舉例：誰發現的、怎麼複核、最後怎麼改？"
      ],
      "crossTrackNote": "兩欄也能跨職務使用。用特定機構的聘期、資料權限與考核指標，判斷這個研究職是長期職位還是計畫過渡。",
      "offlinePrintHint": "列印後分別勾選本事與條件，再把招募公告裡的聘期與考核條款抄在空白處。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙面試做：這段異常該寫進結論嗎",
      "summary": "任選一軌，依下面資料寫一份資料說明。全程紙面，不需要任何設備。",
      "publicLinksHeading": "可查的公開資料：",
      "publicLinks": [
        {
          "label": "O*NET：天文學家 19-2011.00",
          "href": "https://www.onetonline.org/link/details/19-2011.00",
          "note": "任務條目，用於對照職責。"
        },
        {
          "label": "O*NET：大氣與太空科學家 19-2021.00",
          "href": "https://www.onetonline.org/link/details/19-2021.00",
          "note": "任務條目，用於對照觀測與模式職責。"
        }
      ],
      "factSummaryHeading": "口徑說明與模擬資料：",
      "taskA": {
        "title": "天文軌・資料說明",
        "instruction": "寫異常描述，區分已觀察到的結果、還不能排除的解釋，以及可公開的說法。"
      },
      "taskB": {
        "title": "大氣軌・檢驗意見",
        "instruction": "寫你核對了哪些資料、還缺什麼、結論能說到哪一步。"
      },
      "rubricTitle": "對照樣答",
      "rubricHeading": "每軌三項",
      "rubricPassRule": "核對兩項共用評分，以及所選一軌對應的一項評分。",
      "rubricItems": [
        "共用一｜寫明時間與長度，振幅增加量及版次未提供。",
        "共用二｜不把未重現的異常寫成確定結論。",
        "天文軌｜指出溫度波動與異常時間部分重疊，提出用標定資料驗證。",
        "大氣軌｜指出逆溫高度與路徑不重合，說明缺邊界層資料。"
      ],
      "sampleAnswerALabel": "天文軌樣答：",
      "sampleAnswerA": "資料說明（紙面模擬）：第 41 小時出現約二十分鐘振幅抬升，原始檔無對應源。感測器溫度同期有 0.3 度波動，時間部分重疊，但幅度是否足以解釋尚未驗證。原始檔只能確認未見對應源，已知天體事件與儀器漂移都還不能排除。兩組均未獨立重現。建議對外寫「原因待查」。取得標定紀錄後再複算，題目未訂完成日期。 資料版次：題面未提供。 量測未列振幅增加量。",
      "sampleAnswerBLabel": "大氣軌樣答：",
      "sampleAnswerB": "檢驗意見（紙面模擬）：同期探空顯示逆溫，但逆溫高度與訊號路徑不重合，不能作為解釋。缺邊界層高解析度資料，無法排除短時擾動。結論只能寫到「環境因素未能排除」。兩組均未獨立重現。建議補資料後複核，暫不修改資料集說明。 本紀錄的版次待補。 第 41 小時出現約二十分鐘上升，幅值差仍待補。",
      "showPublicLinkNotes": true,
      "factSummary": "口徑說明。 不確定度與資料版本必須寫進說明，未重現的異常不得寫成結論。\n\n模擬資料。 連續七十二小時紀錄，第 41 小時出現約二十分鐘振幅抬升。原始檔無對應源，感測器溫度有 0.3 度波動，時間部分重疊。同期探空顯示逆溫，但高度與訊號路徑不重合。兩組均未獨立重現。\n\n資料只記振幅上升，未給增加量或檔案版次，也沒有高解析度邊界層紀錄。"
    },
    "tools": {
      "title": "先看你卡在哪一步",
      "summary": "研究職的選擇常常卡在「我能不能忍受這種等待」。四個入口對應興趣、條件、任務與行動。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "把天文研究與大氣研究放在一起，對照任務、方法與工作環境。",
          "purposeHint": "兩個方向都喜歡，但不知道日常差別在哪。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記條件",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把聘期、考核指標與資料權限整理成一頁追問清單。",
          "purposeHint": "面談時想問編制與計畫，但怕問得太直接。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "霍蘭德職業興趣測驗",
          "description": "看你對分析、研究與動手操作的偏好排序。",
          "purposeHint": "不確定自己適合純分析還是要有現場任務。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核耐受",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的夜班、長週期與不確定性。",
          "purposeHint": "擔心自己受不了長期沒有成果的階段。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "天文學家",
          "href": "/zh-TW/career/jobs/astronomers"
        },
        {
          "label": "大氣與太空科學家",
          "href": "/zh-TW/career/jobs/atmospheric-and-space-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "天文學家和大氣科學家怎麼選？",
        "answer": "看你想追哪一種不確定性。願意為一段遙遠訊號的物理來源反覆驗證，接受觀測窗口由天候與審查決定，選天文；願意為一次天氣過程的演變負責，接受結論要在時限內給出，選大氣。兩者都做資料，但一個的截止日來自論文，一個的截止日來自天氣。"
      },
      {
        "id": "entry",
        "question": "一定要讀博士才能做這兩個職務嗎？",
        "answer": "先看臺灣用人單位的公告。中研院大氣博士後公告只證明該職缺要博士。供境外參考，美國 BLS 將博士列為天文研究典型門檻，大氣研究可為碩士或博士，大氣領域一般入門典型為學士。"
      },
      {
        "id": "pay",
        "question": "兩個職務的收入能比嗎？",
        "answer": "臺灣的職類別薪資調查沒有單列，行業平均值替代不了個別職缺。境外資料能看結構：美國 2025 年 5 月，天文學家中位年薪 128,820 美元、從業約 2,120 人；大氣與太空科學家中位 99,070 美元、從業約 10,000 人（同一 OEWS 調查）。天文學家的第 25 分位幾乎等於大氣科學家的中位數，調查未說明造成兩種薪資分布的原因。\n\n同地同職等，以書面保證聘期算本薪，田野津貼、觀測差旅與加班另外列。定級可查校正決定、資料發佈或預報驗證權責；若只負責把圖表輸出且看不到原紀錄，較難累積研究或業務判斷。"
      },
      {
        "id": "data",
        "question": "資料權限會影響出成果嗎？",
        "answer": "會。望遠鏡時間要提案競爭，部分巡天計畫設有資料專屬期，衛星資料分級使用。到職前問清楚：能用哪些資料、專屬期多長、署名依什麼規則。若職缺沒有說明署名方式，可先查手上的工作會回到哪個成果、能否在約定範圍內留下可用的工作紀錄。"
      },
      {
        "id": "evaluation",
        "question": "論文數量是唯一的考核標準嗎？",
        "answer": "不是。研究職看論文與計畫經費，業務職看預報準確度、產品可用性與保障任務完成情況。談條件時要問考核指標的權重，以及期中不合格的後果。只寫「其他交辦事項」的職缺，往往意味著考核標準沒有寫清楚。"
      },
      {
        "id": "automation",
        "question": "2026 年，AI 能替這兩個職務做什麼？",
        "answer": "能接手的是重複性處理：影像分類、異常初篩、資料格式轉換、文獻與程式碼檢索，以及昂貴模式元件的替代計算。不能接手的是判斷：這段訊號是否可信、預報偏差來自模式還是初始場、結論能不能對外發布。工具可以加速，署名與責任仍落在研究者身上。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "職務內容與薪資對照",
        "links": [
          {
            "label": "O*NET：Astronomers",
            "href": "https://www.onetonline.org/link/details/19-2011.00",
            "note": "2025 年 5 月中位年薪 128,820 美元，就業 2,120 人。"
          },
          {
            "label": "O*NET：Atmospheric and Space Scientists",
            "href": "https://www.onetonline.org/link/details/19-2021.00",
            "note": "2025 年 5 月中位年薪 99,070 美元；就業 10,000 人（2025 年 5 月 OEWS）。"
          },
          {
            "label": "勞動部：114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "職類與行業層級統計，不能直接換算單一職缺起薪。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎麼讀這些數字",
        "links": [
          {
            "label": "BLS：工資分位定義",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "第 10、25、75、90 分位的意義。"
          },
          {
            "label": "BLS：OEWS 調查方法",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "樣本、涵蓋範圍與限制。"
          }
        ]
      },
      {
        "id": "context",
        "title": "研究環境背景",
        "links": [
          {
            "label": "BLS：職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "涵蓋兩個職業的就業預測。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "biostatisticians-vs-clinical-data-managers",
    "locale": "zh",
    "title": "生物统计师 vs 临床数据管理员：同一个试验，谁定分析、谁定数据能不能用",
    "shortTitle": "生物统计师 vs 临床数据管理员",
    "description": "一份临床试验数据从录入到锁库，数据管理员负责它能用，生物统计师负责它怎么分析。本文比较两个岗位的交付物、判断权限、工具链与入行路径。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一条不良事件记录，一个人问“这条编码对不对、日期有没有矛盾、能不能进分析集”，另一个人问“进了分析集以后，这组差异该用什么方法检验、结果能解释到什么程度”。数据管理员决定数据能不能用，生物统计师决定数据怎么被解释。锁库那天的分歧，多半就出在这两句话的边界上。",
      "roleA": {
        "badgeTitle": "生物统计师",
        "riasecLabel": "霍兰德 前三维 ICS · 档案码 IC",
        "aliases": "药企与 CRO 常写“生物统计师”“统计师”“统计程序员”，医院临床研究中心写“统计分析师”；同一公司里，写分析计划的与写程序的可能分属两个岗。",
        "keywords": "分析计划、统计方法、结果解释、报告"
      },
      "roleB": {
        "badgeTitle": "临床数据管理员",
        "riasecLabel": "霍兰德 前三维 CIE · 档案码 CI",
        "aliases": "招聘多写“临床数据管理员”“数据管理专员”“临床数据经理”；CRO 会把建库、录入、核查、锁库拆成不同岗位。",
        "keywords": "建库、数据核查、质疑管理、锁库"
      },
      "interviewBoundaryTitle": "面试先问：锁库谁签、分析集谁定",
      "interviewBoundaryQuestions": [
        "数据库锁定由谁签字？统计这边提出数据问题时，走什么流程回到数据管理？",
        "分析人群的定义由谁起草、谁批准？数据管理员能否参与讨论排除标准？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IC 与 CI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份数据从录入到锁库，经过两道关口",
      "summary": "左边把数据变干净，右边把干净的数据变成可解释的结果。两条线在同一份锁库清单上交会：哪些质疑已关闭、哪些偏离已记录、分析集怎么定，都要在同一版文件里说清楚。",
      "ariaLabel": "临床数据管理与生物统计在同一试验数据链上的分工",
      "leftZoneTitle": "生物统计这一侧",
      "leftSteps": [
        {
          "title": "写分析计划",
          "detail": "定人群、终点、方法与缺失处理"
        },
        {
          "title": "编程与核对",
          "detail": "生成表图，双人复核关键输出"
        },
        {
          "title": "解释与报告",
          "detail": "写清结果边界与偏离影响"
        }
      ],
      "centerZoneTitle": "锁库清单与版本",
      "upperBridge": {
        "title": "交可用数据",
        "line1": "已关闭质疑与偏离",
        "line2": "数据版本与说明"
      },
      "lowerBridge": {
        "title": "回交分析需求",
        "line1": "分析集与派生变量",
        "line2": "需补查的字段"
      },
      "rightZoneTitle": "数据管理这一侧",
      "rightSteps": [
        {
          "title": "建库与录入",
          "detail": "按方案建 eCRF，设必填、范围与逻辑核查"
        },
        {
          "title": "清理与质疑",
          "detail": "发质疑、追回复、核对源数据"
        },
        {
          "title": "锁库与归档",
          "detail": "确认质疑关闭，冻结版本并留痕"
        }
      ]
    },
    "matrix": {
      "title": "七项对照：谁能用，怎么解释",
      "summary": "两个岗位在同一条数据链上，但一个对数据完整性负责，一个对推断合理性负责。下表把交付物、签字权、工具、时间点、出错后果、入行与协作方式并列。\n\n接临床研究时可以从登记、核疑与统计表对照。数据管理员保留原始描述、修改记录、审核与锁库状态；统计师跟踪分析人群、可用版本和从旧结果到新结果的依据。个人岗位须按授权，作品可用匿名或自制数据，不以练习进行临床判断。",
      "roleAColumn": "生物统计师",
      "roleBColumn": "临床数据管理员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "deliverable",
          "dimension": "交付物",
          "roleA": "统计分析计划、分析数据集说明、表图与统计报告。",
          "roleB": "数据管理计划、eCRF、质疑清单、锁库报告与数据说明。",
          "defaultVisible": true
        },
        {
          "id": "authority",
          "dimension": "谁能签字",
          "roleA": "确认分析方法与结果解释，对统计结论负责。",
          "roleB": "确认数据完整、质疑关闭，对锁库版本负责。",
          "defaultVisible": true
        },
        {
          "id": "tools",
          "dimension": "工具链",
          "roleA": "SAS、R 与 CDISC 标准（SDTM、ADaM）；要能读程序也能核对输出。",
          "roleB": "EDC 系统、项目约定的编码词典、质疑管理工具。",
          "defaultVisible": true
        },
        {
          "id": "timing",
          "dimension": "忙在什么时候",
          "roleA": "方案与计划阶段定规则，锁库后集中出结果，递交前最紧。",
          "roleB": "首例入组前建库，试验期间持续清理，锁库前最紧。",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "出错会怎样",
          "roleA": "方法选错或解释越界，整份报告的可信度受损，可能需要重分析。",
          "roleB": "漏查或错码进入锁库，可能触发稽查发现，严重时要重新开库。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行路径",
          "roleA": "统计学、生物统计或流行病学硕博为主，补 SAS 与 CDISC 实操。",
          "roleB": "药学、护理、生物相关专业本科可入行，从录入与核查做起，逐步学建库与标准。",
          "defaultVisible": false
        },
        {
          "id": "collaboration",
          "dimension": "怎么互相拉扯",
          "roleA": "需要数据管理解释字段含义、偏离原因，才能决定分析集。",
          "roleB": "需要统计提前说明派生变量需求，否则锁库后还要补字段。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "锁库前一天，二十条不良事件编码对不上",
      "summary": "纸面情境：某试验计划周五锁库，数据管理在最后一次核查中发现二十条不良事件的编码与原始描述不一致。统计已按原编码生成过一版汇总表。",
      "triggerLabel": "编码与原始描述冲突：",
      "triggerBody": "二十条记录的原始描述指向“肝功能异常”，编码却落在“一般性疾病”。数据管理认为应改码后重跑核查；统计担心重跑会影响已提交的安全性汇总。锁库会按计划在周五进行。",
      "triggerCaveat": "试验、编码与时间均为纸面设定，用于练习锁库判断，不涉及任何真实临床试验数据。",
      "rows": [
        {
          "stage": "确认差异范围",
          "roleLabel": "临床数据管理员",
          "tone": "roleB",
          "verifiedFacts": "二十条记录的原始描述与编码不一致，涉及三个中心；源数据可查。",
          "openGaps": "是否还有其他中心存在同类问题，尚未完成全库扫描。",
          "actionAndApproval": "完成全库扫描并出具差异清单；改码由数据管理与医学审核共同确认，锁库延后。"
        },
        {
          "stage": "评估分析影响",
          "roleLabel": "生物统计师",
          "tone": "roleA",
          "verifiedFacts": "已生成的汇总表基于原编码，改码会改变安全性事件的分类计数。",
          "openGaps": "改码后是否影响主要终点，需重跑后比对。",
          "actionAndApproval": "按新编码重跑汇总并保留旧版；在报告中记录改码原因与影响范围。"
        },
        {
          "stage": "决定是否锁库",
          "roleLabel": "项目负责人（模拟）",
          "tone": "roleB",
          "verifiedFacts": "差异清单与影响评估均已成文，两方意见一致指向延后。",
          "openGaps": "延后是否影响递交时间表，需项目经理确认。",
          "actionAndApproval": "锁库延后至差异关闭；由数据管理签锁库，统计确认重跑结果，两者分别留档。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下可以重新锁库",
      "recoveryAcceptanceCriteria": "全库扫描完成、差异逐条关闭并有医学审核记录、统计按新版本重跑且旧版留存、两份说明都进入项目文件，才可重新锁库。任何一项缺失就维持未锁定状态。",
      "defenseLayerNote": "数据管理的责任是“这条记录是否忠实于源数据”，统计的责任是“这组数据能支持什么结论”。两件事不能互相替代，也不能由一方替另一方签字。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：两组公开数字都属于父组代理",
      "summary": "两个职业在公开统计里都没有独立工资行，能查到的是父组代理值。把两组代理值相减，是这类对比最常见的错误。",
      "salaryHeading": "先看数字代表谁，再看差多少",
      "salaryBody": "美国 2025 年 5 月的职业工资统计中，生物统计师没有单列行，公开页面用的是统计师大类（SOC 15-2041）作为代理，中位年薪约 105,650 美元；临床数据管理员同样没有单列行，页面显示的是数据科学家大类（15-2051）的中位数，约 120,230 美元。两个数字都不是本职业的独立估计，直接相减没有意义。\n\n中国大陆方面，公开统计没有单列这两个职业。行业均值与岗位大类均值不能替代具体岗位，可核的是结构：药企与 CRO 的薪酬通常由职级、项目数量与是否驻点决定；数据管理岗在 CRO 里常按项目计费，加班与锁库期强度直接相关；统计岗在递交期集中加班，项目奖金与里程碑挂钩。\n\n谈 offer 时把固定月薪、项目奖金、驻点补贴与加班安排分列，并问清晋升通道：数据管理往数据管理负责人或标准与培训方向走，统计往项目统计负责人或方法学方向走。",
      "certs": [
        {
          "name": "GCP 培训与项目授权",
          "officialScope": "参与药物临床试验的人员需接受 GCP 培训，并在项目层面获得授权；具体培训要求由申办者与机构规定。",
          "workplaceBoundary": "培训记录不等于可以独立签署分析或锁库；签字权限来自项目授权表与岗位职责。",
          "verificationTips": "入职时确认培训记录归档在哪里，以及授权表上列了哪些可签署事项。",
          "officialLinks": [
            {
              "label": "O*NET：Statisticians 15-2041.00",
              "href": "https://www.onetonline.org/link/details/15-2041.00",
              "note": "生物统计师的父组代理职业，工资为统计师口径。"
            },
            {
              "label": "O*NET：Clinical Data Managers 15-2051.02",
              "href": "https://www.onetonline.org/link/details/15-2051.02",
              "note": "数据管理职业条目，工资为数据科学家口径。"
            }
          ]
        },
        {
          "name": "CDISC 标准与编码规范",
          "officialScope": "SDTM 规范提交数据的结构，ADaM 规范分析数据集；不良事件与用药编码依项目约定的编码词典与版本执行。",
          "workplaceBoundary": "会用标准不等于能决定标准版本；版本选择要与监管要求和申办者约定一致。",
          "verificationTips": "问清项目使用哪一版 SDTM IG 与哪套编码词典，再看岗位是否需要独立做映射决策。"
        }
      ],
      "interviewChecklistTitle": "谈条件前先问三件事",
      "interviewChecklistQuestions": [
        {
          "label": "职级与项目",
          "question": "这个职级对应几个并行项目？锁库期与递交期的加班怎么安排？"
        },
        {
          "label": "签字权限",
          "question": "授权表上我能签哪些文件？分析计划与锁库报告分别由谁签？"
        },
        {
          "label": "成长路径",
          "question": "上一任这个岗位的人去了哪里？公司有没有统计或数据标准的专门序列？"
        }
      ]
    },
    "checklist": {
      "title": "两栏分开勾：你想练的本事与你受得了的节奏",
      "summary": "一个岗位的成就感来自“数据干净”，一个来自“结论站得住”。两种成就感对应不同的加班曲线。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "sap",
          "track": "roleA",
          "label": "把研究问题写成可执行的分析规则",
          "summary": "愿意为人群、终点、缺失处理逐条写下判断，而不是留给事后解释。",
          "interviewQuestions": [
            "分析计划由谁起草、谁审阅？新人能写到哪一部分？"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "把统计结论讲给非统计的人听",
          "summary": "愿意用一句人话说明结果能支持什么、不能支持什么。",
          "interviewQuestions": [
            "报告里的局限段落由谁写？会不会有第二位统计复核？"
          ]
        },
        {
          "id": "query",
          "track": "roleB",
          "label": "写出让人看得懂的质疑",
          "summary": "愿意把问题定位到字段与记录，并追到源数据。",
          "interviewQuestions": [
            "质疑回复率怎么考核？长期不回复的怎么处理？"
          ]
        },
        {
          "id": "lock",
          "track": "roleB",
          "label": "在锁库前把清单核干净",
          "summary": "愿意逐条确认质疑关闭、偏离记录与版本一致。",
          "interviewQuestions": [
            "锁库前有没有固定的核对清单？由谁复核？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的节奏",
      "conditionsOptions": [
        {
          "id": "submission-crunch",
          "track": "roleA",
          "label": "递交期集中加班",
          "summary": "能接受几个月的高强度，也接受计划变更导致的返工。",
          "interviewQuestions": [
            "一年大概几个递交节点？返工时怎么排优先级？"
          ]
        },
        {
          "id": "method-debate",
          "track": "roleA",
          "label": "反复讨论方法",
          "summary": "能接受为一个人群定义开三次会，并把结论写进文件。",
          "interviewQuestions": [
            "方法争议最后由谁拍板？有没有先例文件可查？"
          ]
        },
        {
          "id": "detail-heavy",
          "track": "roleB",
          "label": "大量细节核对",
          "summary": "能接受每天看几百条记录，找出日期矛盾与单位错误。",
          "interviewQuestions": [
            "每人同时管几个项目？核查工作量怎么分配？"
          ]
        },
        {
          "id": "lock-pressure",
          "track": "roleB",
          "label": "锁库期的时间压力",
          "summary": "能接受在固定日期前把问题清完，也要敢说“还不能锁”。",
          "interviewQuestions": [
            "锁库日期由谁定？数据没清完时能不能推迟？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次锁库延期举例：谁发现的、怎么处理、最后谁签字？"
      ],
      "crossTrackNote": "两栏也能跨岗用。用具体公司的授权表、锁库流程与晋升序列，判断这个岗位是执行岗还是有判断空间。",
      "offlinePrintHint": "打印后分别勾选本事与节奏，再把面试官提到的系统名称或标准版本记在旁边。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：锁库前发现编码不一致",
      "summary": "任选一轨，按下面的材料写一份处理意见。纸面完成，不需要任何系统。",
      "publicLinksHeading": "可查的公开资料：",
      "publicLinks": [
        {
          "label": "O*NET：统计师 15-2041.00",
          "href": "https://www.onetonline.org/link/details/15-2041.00",
          "note": "生物统计的父组职业条目。"
        },
        {
          "label": "O*NET：临床数据管理员 15-2051.02",
          "href": "https://www.onetonline.org/link/details/15-2051.02",
          "note": "数据管理职业条目。"
        }
      ],
      "factSummaryHeading": "口径说明与模拟数据：",
      "taskA": {
        "title": "统计轨 · 影响评估",
        "instruction": "写改码会影响哪些输出、如何处理旧版，以及报告里要说明什么。"
      },
      "taskB": {
        "title": "数据管理轨 · 差异处理单",
        "instruction": "写差异范围、需要谁确认改码、锁库是否延后，以及关闭条件。"
      },
      "rubricTitle": "对照样答",
      "rubricHeading": "每轨三项",
      "rubricPassRule": "两项共用加所选一轨，逐条核对。",
      "rubricItems": [
        "共用一｜写清差异条数、涉及中心与原始描述依据。",
        "共用二｜指出全库未扫描，不能只处理已知的二十条。",
        "统计轨｜说明重跑范围与旧版留存，提出报告中要写的说明。",
        "数据管理轨｜给出改码确认方与锁库延后建议，写明关闭条件。"
      ],
      "sampleAnswerALabel": "统计轨样答：",
      "sampleAnswerA": "三中心共 20 条，原始描述指向肝功能异常，却归入一般性疾病。全库未扫描，不能只改已知记录。确认范围后，按获准编码重跑安全性分类汇总，保留旧版；主要终点影响待核。报告注明原因、版本、扫描范围及重跑结果。",
      "sampleAnswerBLabel": "数据管理轨样答：",
      "sampleAnswerB": "差异处理单（纸面模拟）：二十条记录原始描述指向肝功能异常，编码落在一般性疾病，涉及三个中心。改码需数据管理与医学审核共同确认，并在扫描全库后一并处理。建议锁库延后，关闭条件为差异全部关闭且有审核记录，由数据管理签锁库。",
      "showPublicLinkNotes": true,
      "factSummary": "口径说明。 生物统计与临床数据管理的公开工资都是父组代理值，不能直接相减。\n\n模拟数据。 某试验计划周五锁库。最后一次核查发现二十条不良事件的原始描述指向肝功能异常，编码却落在一般性疾病，涉及三个中心。统计已按原编码生成过一版安全性汇总表。全库尚未扫描。 模拟试验规定：数据管理和医学审核共同确认改码，数据管理负责人在全部差异关闭并留下审核记录后签锁库。锁库前仍须核全库范围。"
    },
    "tools": {
      "title": "先看你卡在哪一步",
      "summary": "两个岗位都在临床试验链条上，选择时先分清你想对数据负责还是对解释负责。",
      "cards": [
        {
          "id": "compare",
          "badge": "核分工",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "把生物统计与数据管理放在一起，对照任务、签字权限与工作节奏。",
          "purposeHint": "两份招聘都写“临床”，却分不清谁定分析集时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记问题",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把授权表、锁库流程与晋升序列写成一页追问清单。",
          "purposeHint": "面试时想问签字权，但不知道怎么问才专业。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你对分析、规则与细节核查的偏好排序。",
          "purposeHint": "两个方向都不排斥，想先确认自己更耐得住哪一种。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核节奏",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的加班曲线、细节密度与责任压力。",
          "purposeHint": "担心自己受不了锁库期的集中加班。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "生物统计师",
          "href": "/zh/career/jobs/biostatisticians"
        },
        {
          "label": "临床数据管理员",
          "href": "/zh/career/jobs/clinical-data-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "生物统计师和临床数据管理员怎么选？",
        "answer": "看你想对什么负责。愿意为“用什么方法、结果能解释到什么程度”负责，选生物统计；愿意为“这条记录是否忠实于源数据、能不能锁库”负责，选数据管理。一个最实用的判断：看这个岗位的第一份独立产出是分析计划还是差异处理单。"
      },
      {
        "id": "major",
        "question": "不是统计专业能做生物统计吗？",
        "answer": "可以，但要看补课成本。常见路径是流行病学、数学或计算机背景补统计方法与 SAS、CDISC 实操。转岗最有效的准备不是再读一个学位，而是拿一份公开的 CDISC 说明，自己把一份模拟数据从原始表做成分析数据集，再看能不能解释每一步。"
      },
      {
        "id": "pay",
        "question": "两个岗位的工资能直接比吗？",
        "answer": "不能。公开数据里两边都是父组代理：生物统计用统计师大类（中位约 105,650 美元），数据管理用数据科学家大类（约 120,230 美元），都不是本职业独立估计。中国大陆也没有单列。要比就比结构：职级、并行项目数、驻点补贴与锁库期加班安排。\n\n同城同职级以保证月份折算底薪，项目奖金、试验值班和出差报销另算。统计侧的定级证据是签订或审查分析方案，数据侧是字典变更、质疑与锁库交接。只收表或复制结果的岗位，少了这些可核责任。"
      },
      {
        "id": "shift",
        "question": "数据管理能转生物统计吗？",
        "answer": "有路径但不容易。数据管理熟悉数据结构和质疑逻辑，转统计要补方法学与编程，通常需要内部转岗或再读学位。反过来，统计转数据管理较常见，但要接受大量细节核对与固定节点压力。转之前先做一次真实的锁库清单核对，看自己受不受得了那种重复密度。"
      },
      {
        "id": "lock",
        "question": "锁库到底锁的是什么？",
        "answer": "锁的是某一版数据不再改动。锁之前要确认质疑已关闭、偏离已记录、编码已核对、分析集定义已确定。锁之后如果发现错误，要走重新开库流程并留下记录。所以锁库签字不是形式，是对“这一版可以用”的承诺。"
      },
      {
        "id": "automation",
        "question": "2026 年，工具能替这两个岗位做什么？",
        "answer": "数据管理侧，工具能做逻辑核查、重复值识别、质疑自动生成与编码建议；统计侧，工具能按模板生成表图、跑标准化检验、检查输出一致性。不能替代的是判断：这条质疑要不要发、这个分析集该怎么定、结果能不能这样解释。工具提速，签字仍由人承担。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "职业条目与工资口径",
        "links": [
          {
            "label": "O*NET：Statisticians 15-2041.00",
            "href": "https://www.onetonline.org/link/details/15-2041.00",
            "note": "生物统计的父组代理职业；中位年薪约 105,650 美元，非本职业独立估计。"
          },
          {
            "label": "O*NET：Clinical Data Managers 15-2051.02",
            "href": "https://www.onetonline.org/link/details/15-2051.02",
            "note": "数据管理条目；工资按数据科学家大类展示，约 120,230 美元。"
          },
          {
            "label": "BLS：OEWS 数据表",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "核对父组口径与分位数据的来源表。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎么读这些数字",
        "links": [
          {
            "label": "BLS：工资分位定义",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "分位不是平均值，也不能跨职业直接比。"
          },
          {
            "label": "BLS：OEWS 调查方法",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "样本设计与代理口径的限制。"
          }
        ]
      },
      {
        "id": "cn-context",
        "title": "中国大陆背景",
        "links": [
          {
            "label": "国家统计局：2025 年城镇单位就业人员年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "行业大类均值，未单列本两职业。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "biostatisticians-vs-clinical-data-managers",
    "locale": "en",
    "title": "Biostatisticians vs. Clinical Data Managers: Who Decides What the Data Means",
    "shortTitle": "Biostatisticians vs. Clinical Data Managers",
    "description": "One professional decides whether the database can be locked; the other decides what the locked data can support. A comparison of deliverables, signature authority, toolchains and two wage figures that are both proxies.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Take one adverse event record. The data manager asks whether the coded term matches the narrative, whether the dates reconcile, and whether this row can enter the analysis. The biostatistician asks what test the comparison requires and how far the result can be pushed in a report. One owns whether the data can be used, the other owns what the data means. Most lock disputes are an argument about exactly that line.",
      "roleA": {
        "badgeTitle": "Biostatistician",
        "riasecLabel": "Holland top 3 ICS · profile code IC",
        "aliases": "Posted as biostatistician, statistician, statistical programmer or statistical analyst; in CROs the person who writes the analysis plan and the person who writes the program are often separate roles.",
        "keywords": "analysis plan, statistical method, interpretation, report"
      },
      "roleB": {
        "badgeTitle": "Clinical data manager",
        "riasecLabel": "Holland top 3 CIE · profile code CI",
        "aliases": "Posted as clinical data manager, data management associate or data team lead; large sponsors split database build, review and lock into different positions.",
        "keywords": "database build, edit checks, queries, database lock"
      },
      "interviewBoundaryTitle": "Ask who signs the lock and who defines the analysis set",
      "interviewBoundaryQuestions": [
        "Who signs the database lock, and what is the route for a statistics question that requires a data change?",
        "Who drafts the analysis population definitions, and can data management challenge them before lock?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IC and CI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From entry to lock, two gates on one dataset",
      "summary": "The left track makes the data clean; the right turns clean data into an interpretable result. They meet on a lock checklist: which queries closed, which deviations were logged, how the analysis set is defined.",
      "ariaLabel": "How data management and biostatistics divide one clinical dataset",
      "leftZoneTitle": "Biostatistics track",
      "leftSteps": [
        {
          "title": "Write the plan",
          "detail": "Populations, endpoints, methods, missing data"
        },
        {
          "title": "Program and verify",
          "detail": "Produce tables, double-program key outputs"
        },
        {
          "title": "Interpret",
          "detail": "State limits and the effect of deviations"
        }
      ],
      "centerZoneTitle": "Lock checklist and version",
      "upperBridge": {
        "title": "Hand over usable data",
        "line1": "Closed queries and deviations",
        "line2": "Dataset version and notes"
      },
      "lowerBridge": {
        "title": "Return analysis needs",
        "line1": "Populations and derived variables",
        "line2": "Fields that must be rechecked"
      },
      "rightZoneTitle": "Data management track",
      "rightSteps": [
        {
          "title": "Build and enter",
          "detail": "eCRF design, required fields, range and logic checks"
        },
        {
          "title": "Clean and query",
          "detail": "Issue queries, chase replies, verify against source"
        },
        {
          "title": "Lock and archive",
          "detail": "Confirm closures, freeze the version, keep the trail"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences between usable and meaningful",
      "summary": "Both roles sit on the same data chain. One is accountable for completeness, the other for inference. The rows compare deliverables, signatures, tools, timing, failure modes, entry and the way the two roles pull on each other.\n\nCareer planning can follow a paper correction from its original description to the analysis set. The data management record documents which site reported the issue, the existing coding, the review state and who can authorize the next version. The statistical work needs the definition of a population, a confirmed analysis input and a record of how the tables would be compared. Discrepancy closure and changes in an analysis are two separate responsibilities. Ask in an interview which output you will own, which item is reviewed and what time is paid for a repeat analysis. If a role mainly transfers entries, check whether there is access to reviewed results and a legitimate chance to learn either the data release or the statistical work. A simulated portfolio can describe the handoff and its limits without exposing real clinical records.",
      "roleAColumn": "Biostatistician",
      "roleBColumn": "Clinical data manager",
      "expandButtonLabel": "Show 2 more: Entry route, Where they pull",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "deliverable",
          "dimension": "Deliverable",
          "roleA": "Statistical analysis plan, analysis dataset specifications, tables and the statistical report.",
          "roleB": "Data management plan, eCRF, query log, lock report and data notes.",
          "defaultVisible": true
        },
        {
          "id": "signature",
          "dimension": "What you sign",
          "roleA": "The method and the interpretation; you answer for the statistical conclusion.",
          "roleB": "The completeness of the data and closure of queries; you answer for the locked version.",
          "defaultVisible": true
        },
        {
          "id": "tools",
          "dimension": "Toolchain",
          "roleA": "SAS or R with CDISC standards (SDTM, ADaM); reading code matters as much as writing it.",
          "roleB": "EDC platforms, the study's coding dictionaries, and query management tools.",
          "defaultVisible": true
        },
        {
          "id": "timing",
          "dimension": "When it hurts",
          "roleA": "Rules are set at protocol stage; output clusters after lock and peaks before submission.",
          "roleB": "Database build precedes first patient in; cleaning runs continuously; lock week is the crunch.",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "Cost of a mistake",
          "roleA": "A wrong method or an overreach in interpretation damages the whole report and can force a reanalysis.",
          "roleB": "A missed check or a wrong code entering the lock can become an inspection finding and reopen the database.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "Entry route",
          "roleA": "Master's or doctorate in statistics, biostatistics or epidemiology, plus practical SAS and CDISC.",
          "roleB": "Bachelor's in pharmacy, nursing or life sciences, starting in entry and review, then learning build and standards.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Where they pull",
          "roleA": "Needs data management to explain field meaning and deviation causes before defining populations.",
          "roleB": "Needs statistics to specify derived variables early, or the lock reopens for a missing field.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Twenty adverse events coded wrong, one day before lock",
      "summary": "A paper scenario. A trial is scheduled to lock Friday. A final review finds twenty adverse events whose coded term does not match the narrative, and statistics has already produced a safety summary from the old coding.",
      "triggerLabel": "Coding contradicts the narrative: ",
      "triggerBody": "Twenty records describe hepatic abnormality in the narrative but are coded to a general disorders term across three sites. Data management wants recoding and a repeat of the checks; statistics worries about disturbing a summary already circulated. The lock is still on the calendar for Friday.",
      "triggerCaveat": "The trial, codes and dates are a paper exercise for practicing lock judgment. No real clinical data are involved.",
      "rows": [
        {
          "stage": "Establish the scope",
          "roleLabel": "Clinical data manager (lead)",
          "tone": "roleB",
          "verifiedFacts": "Twenty records mismatch across three sites, and source documents are retrievable.",
          "openGaps": "Whether other sites share the pattern is unknown until the full database is scanned.",
          "actionAndApproval": "Scan the full database and issue a discrepancy list; recoding requires data management plus medical review, and the lock moves."
        },
        {
          "stage": "Assess the analysis impact",
          "roleLabel": "Biostatistician (study team)",
          "tone": "roleA",
          "verifiedFacts": "The existing summary was built on the original codes; recoding changes the category counts for safety events.",
          "openGaps": "Whether the primary endpoint is affected can only be confirmed after re-running.",
          "actionAndApproval": "Re-run the summaries under the new coding, retain the prior version, and document the reason and scope of the change."
        },
        {
          "stage": "Decide on the lock",
          "roleLabel": "Study lead (simulated)",
          "tone": "roleB",
          "verifiedFacts": "The discrepancy list and impact assessment are both documented and both point to delay.",
          "openGaps": "Whether the delay threatens the submission timeline is a program management question.",
          "actionAndApproval": "Lock is deferred until discrepancies close; data management signs the lock and statistics confirms the re-run, each retaining their own record."
        }
      ],
      "recoveryAcceptanceTitle": "What allows the lock to be re-attempted",
      "recoveryAcceptanceCriteria": "The full scan is complete, every discrepancy is closed with a medical review record, statistics has re-run on the new version with the old version retained, and both notes are filed. If any element is missing, the database stays unlocked.",
      "defenseLayerNote": "Data management answers one question: is this record faithful to the source? Statistics answers another: what can this dataset support? Neither can sign for the other, and substituting one for the other is how a lock becomes indefensible."
    },
    "payAndCerts": {
      "title": "Two proxy wages, and why subtracting them is wrong",
      "summary": "Neither occupation has its own federal wage row. The published figures are parent-category proxies, which makes the usual comparison meaningless.",
      "salaryHeading": "Check what the number describes before comparing",
      "salaryBody": "In the May 2025 estimates, biostatisticians have no separate wage row; the public profile uses statisticians (SOC 15-2041) as a proxy, with a median of about $105,650 and roughly 31,300 jobs in that parent category. Clinical data managers also lack a separate row; the figure shown is the data scientist parent group (15-2051) median, about $120,230, across 275,600 jobs.\n\nNeither number describes the occupation on the page. Subtracting one from the other produces a gap that belongs to two different parent categories, not to these two jobs. Use the two ranges to recognize what the sources cover. An employer’s role, hours and pay grade still need independent evidence. BLS reports the national annual 10th, 25th, 50th, 75th and 90th percentiles for Statisticians (the broader series used for biostatisticians) at $64,000, $82,220, $105,650, $141,490, $174,050, respectively. BLS reports the national annual 10th, 25th, 50th, 75th and 90th percentiles for Data Scientists (the broader series used for clinical data managers) at $67,240, $85,660, $120,230, $158,880, $199,130, respectively.\n\nOn a data management offer, ask how concurrent studies and a lock deadline affect staffing and paid time. On a statistics offer, check base pay and any written milestone bonus separately. Ask how many studies run in parallel, who absorbs rework after a lock reopens, and whether on-site assignment changes the pay band.",
      "certs": [
        {
          "name": "GCP training and delegation log",
          "officialScope": "Personnel working on drug trials complete GCP training and receive task delegation documented by the sponsor and site.",
          "workplaceBoundary": "A training record is not signing authority. What you may sign comes from the delegation log and the role description.",
          "verificationTips": "Ask where training records are filed and read the delegation log for the specific tasks you would be authorized to sign.",
          "officialLinks": [
            {
              "label": "O*NET: Statisticians 15-2041.00",
              "href": "https://www.onetonline.org/link/details/15-2041.00",
              "note": "Parent proxy for biostatisticians; wage is the statistician figure."
            },
            {
              "label": "O*NET: Clinical Data Managers 15-2051.02",
              "href": "https://www.onetonline.org/link/details/15-2051.02",
              "note": "Occupation profile; wage shown at data scientist scope."
            }
          ]
        },
        {
          "name": "CDISC standards and coding conventions",
          "officialScope": "SDTM structures submission data and ADaM structures analysis datasets; event and medication coding follows the dictionary and version named in the study's data management plan.",
          "workplaceBoundary": "Knowing a standard is not authority to choose its version; version selection follows regulatory expectation and sponsor agreement.",
          "verificationTips": "Ask which SDTM IG and which coding dictionary version the study uses, and whether the role makes mapping decisions or executes them."
        }
      ],
      "interviewChecklistTitle": "Three questions before the offer",
      "interviewChecklistQuestions": [
        {
          "label": "Study load",
          "question": "How many studies run in parallel at this level, and how is lock-week overtime handled?"
        },
        {
          "label": "Authority",
          "question": "Which documents can I sign under the delegation log, and who signs the analysis plan and the lock?"
        },
        {
          "label": "Progression",
          "question": "Where did the last person in this role go, and is there a separate statistics or standards career track?"
        }
      ]
    },
    "checklist": {
      "title": "What you want to own versus what you can absorb",
      "summary": "One role gets satisfaction from a clean database, the other from a defensible conclusion. The overtime curves differ accordingly.",
      "skillsHeading": "Skills I want to build",
      "skillsOptions": [
        {
          "id": "sap",
          "track": "roleA",
          "label": "Turning a question into an executable rule",
          "summary": "Writing down the population, endpoint, method and missing-data handling instead of deciding later.",
          "interviewQuestions": [
            "Who drafts the analysis plan, and which sections can a new hire own?"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "Explaining a result to non-statisticians",
          "summary": "Saying in one sentence what the data support and what they do not.",
          "interviewQuestions": [
            "Who writes the limitations section, and does a second statistician review it?"
          ]
        },
        {
          "id": "query",
          "track": "roleB",
          "label": "Writing a query someone can answer",
          "summary": "Locating the issue to a field and a record, then tracing it to source.",
          "interviewQuestions": [
            "Is query response rate measured, and what happens when a site does not reply?"
          ]
        },
        {
          "id": "lock",
          "track": "roleB",
          "label": "Clearing the checklist before lock",
          "summary": "Confirming closures, deviations and version consistency item by item.",
          "interviewQuestions": [
            "Is there a standard pre-lock checklist, and who countersigns it?"
          ]
        }
      ],
      "conditionsHeading": "Rhythms I can work in",
      "conditionsOptions": [
        {
          "id": "submission-crunch",
          "track": "roleA",
          "label": "Submission-season intensity",
          "summary": "Months of high pressure and rework when a plan changes.",
          "interviewQuestions": [
            "How many submission milestones a year, and how is rework prioritized?"
          ]
        },
        {
          "id": "method-debate",
          "track": "roleA",
          "label": "Repeated method arguments",
          "summary": "Three meetings to settle one population definition, then writing it down.",
          "interviewQuestions": [
            "Who breaks a methodological tie, and is there a precedent file?"
          ]
        },
        {
          "id": "detail-heavy",
          "track": "roleB",
          "label": "Heavy detail review",
          "summary": "Hundreds of records a day, hunting date conflicts and unit errors.",
          "interviewQuestions": [
            "How many studies per person, and how is review workload allocated?"
          ]
        },
        {
          "id": "lock-pressure",
          "track": "roleB",
          "label": "Lock-date pressure",
          "summary": "Clearing issues against a fixed date, and being willing to say the database is not ready.",
          "interviewQuestions": [
            "Who sets the lock date, and can it move when data are not clean?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Tell me about the last lock that slipped: who caught it, how was it handled, and who signed in the end?"
      ],
      "crossTrackNote": "The columns work across roles too. The delegation log, the lock process and the promotion track tell you whether a job has judgment in it or only execution.",
      "offlinePrintHint": "Print the page, mark both columns, and note the system name or standard version the interviewer mentions."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: coding mismatch before lock",
      "summary": "Choose one track and write the handling note from the facts given. Paper only; no systems.",
      "publicLinksHeading": "Public sources to check: ",
      "publicLinks": [
        {
          "label": "O*NET: statistician parent profile",
          "href": "https://www.onetonline.org/link/details/15-2041.00",
          "note": "Parent occupation used as the biostatistics proxy."
        },
        {
          "label": "O*NET: clinical data manager profile",
          "href": "https://www.onetonline.org/link/details/15-2051.02",
          "note": "Occupation profile for the data management role."
        }
      ],
      "factSummaryHeading": "Scope note and simulated data: ",
      "taskA": {
        "title": "Biostatistics track: impact assessment",
        "instruction": "State which outputs change, how the prior version is handled, and what the report must disclose."
      },
      "taskB": {
        "title": "Data management track: discrepancy note",
        "instruction": "State the scope, who must confirm recoding, whether lock moves, and what closes the issue."
      },
      "rubricTitle": "Compare against the samples",
      "rubricHeading": "Three checks per track",
      "rubricPassRule": "Check both shared criteria and the one criterion for the track you chose.",
      "rubricItems": [
        "Shared one: the count, sites and narrative basis are stated.",
        "Shared two: notes that the full database is unscanned and the known twenty are not the whole problem.",
        "Biostatistics track: the re-run scope, retention of the old version, and disclosure in the report.",
        "Data management track: a recoding approver, a lock deferral, and closure conditions."
      ],
      "sampleAnswerALabel": "Biostatistics track sample: ",
      "sampleAnswerA": "Twenty records from three sites describe liver-function abnormalities but were coded as general disorders. The full database has not been scanned. Once the discrepancy scope and approved coding are documented, rerun the safety category tables and retain the earlier version. Primary endpoint effects remain open. Report the reason, scan scope and rerun version.",
      "sampleAnswerBLabel": "Data management track sample: ",
      "sampleAnswerB": "Discrepancy note, paper exercise. Twenty records across three sites describe hepatic abnormality while coded to a general disorders term. Recoding requires data management and medical review, and should be applied after a full database scan. Recommend deferring the lock. Closure requires every discrepancy closed with an audit record, then data management signs the lock. Keep the twenty flagged records across three centers linked to their original descriptions before debating the coding decision.",
      "showPublicLinkNotes": true,
      "factSummary": "Scope note. Both published wages are parent-category proxies and cannot be subtracted from each other.\n\nSimulated data. A trial is scheduled to lock Friday. A final review finds twenty adverse events whose narrative describes hepatic abnormality but whose code sits under general disorders, across three sites. Statistics has already produced a safety summary on the old coding. The full database has not been scanned. The mock trial assigns recoding approval to data management and medical review together. The data management lead signs the lock only once every discrepancy is closed and the review is logged."
    },
    "tools": {
      "title": "Start where the confusion is",
      "summary": "Both roles sit in clinical development. Decide whether you want to answer for the data or for the inference.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check the split",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Career comparison tool",
          "description": "Put a biostatistics role against a data management role and compare tasks, signatures and timing.",
          "purposeHint": "Use when both postings say clinical and you cannot tell who defines the analysis set.",
          "ctaLabel": "Choose two roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Capture authority",
          "meta": "Action log",
          "tone": "accent",
          "title": "Career exploration worksheet",
          "description": "Turn the delegation log, lock process and promotion track into a one-page question list.",
          "purposeHint": "Use before an interview where you need to ask about signing authority credibly.",
          "ctaLabel": "Open the worksheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interest",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Holland career interest test",
          "description": "See how you rank analysis, rule-following and detail checking across a career.",
          "purposeHint": "Use when neither direction is off-putting and you need a tiebreaker.",
          "ctaLabel": "Explore interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check rhythm",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Career planning and work style test",
          "description": "Map the overtime curve, detail density and responsibility pressure you can sustain.",
          "purposeHint": "Use when lock-week intensity is the thing you are unsure about.",
          "ctaLabel": "Check work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Role profiles",
      "profileLinks": [
        {
          "label": "Biostatisticians",
          "href": "/en/career/jobs/biostatisticians"
        },
        {
          "label": "Clinical data managers",
          "href": "/en/career/jobs/clinical-data-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between the two?",
        "answer": "Decide which failure you would rather own. A biostatistician owns a wrong method or an overreaching conclusion; a data manager owns a database that locked with an error in it. A quick test: read a lock checklist and notice whether you want to close the open items or argue about the analysis plan that follows."
      },
      {
        "id": "major",
        "question": "Can I become a biostatistician without a statistics degree?",
        "answer": "Yes, with a real cost in coursework. Epidemiology, mathematics and computer science backgrounds commonly move in by adding statistical methods plus SAS and CDISC practice. The cheapest test is to take a public SDTM description and build an analysis dataset from a synthetic table, then explain every derivation. If that is tedious rather than interesting, the fit is questionable."
      },
      {
        "id": "pay",
        "question": "Why can't the two medians be compared?",
        "answer": "Because both are proxies. The biostatistics page shows the statistician parent category, about $105,650; the data management page shows the data scientist parent category, about $120,230. Neither is an estimate for the occupation in the title. Subtracting them compares two parent groups, not two jobs.\n\nCompare base at the same grade and location using guaranteed months. Track study-completion bonuses, after-hours queries and travel separately. Grade the statistician on reviewable analysis decisions and the data manager on query resolution and clean handoffs. If the role only transcribes cases, it may offer little opportunity to demonstrate either."
      },
      {
        "id": "transfer",
        "question": "Can a data manager move into biostatistics?",
        "answer": "There is a path but it is not a lateral step. Data management gives you structure and query logic; statistics requires methods and programming, usually through an internal transfer, a master's, or both. The reverse move is more common and comes with a real drop in variety: the work becomes checking rather than interpreting."
      },
      {
        "id": "lock",
        "question": "What does a database lock actually commit to?",
        "answer": "That this version will not change. Before lock, queries must be closed, deviations logged, coding verified and analysis populations defined. After lock, a correction requires reopening with a documented reason. That is why the signature is a commitment about usability, not a formality."
      },
      {
        "id": "automation",
        "question": "What can software take over by 2026?",
        "answer": "On the data side, edit checks, duplicate detection, query generation and coding suggestions are already automated. On the statistics side, template-driven table generation, standardized tests and output consistency checks are routine. What stays human is judgment: whether a query is worth raising, how a population should be defined, whether a result may be phrased that way. The signature stays with a person."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Occupation entries and wage scope",
        "links": [
          {
            "label": "O*NET: Statisticians 15-2041.00",
            "href": "https://www.onetonline.org/link/details/15-2041.00",
            "note": "Parent proxy for biostatistics; median about $105,650, not an occupation-specific estimate."
          },
          {
            "label": "O*NET: Clinical Data Managers 15-2051.02",
            "href": "https://www.onetonline.org/link/details/15-2051.02",
            "note": "Occupation profile; wage displayed at data scientist scope, about $120,230."
          },
          {
            "label": "BLS: OEWS tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Source tables behind both parent-category figures."
          },
          {
            "label": "O*NET table: Biostatisticians (15-2041.01)",
            "href": "https://www.onetonline.org/link/localwages/15-2041.01",
            "note": "United States annual wage row for Statisticians, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Clinical Data Managers (15-2051.02)",
            "href": "https://www.onetonline.org/link/localwages/15-2051.02",
            "note": "United States annual wage row for Data Scientists, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "method",
        "title": "Reading the numbers",
        "links": [
          {
            "label": "BLS: wage percentile definitions",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "Percentiles are not averages, and they are not cross-occupation comparisons."
          },
          {
            "label": "BLS: OEWS methods",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "Sample design and the limits of proxy categories."
          }
        ]
      },
      {
        "id": "context",
        "title": "Employment outlook",
        "links": [
          {
            "label": "BLS: occupational projections",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Projection table covering the parent categories used here."
          }
        ]
      }
    ]
  },
  {
    "pairId": "biostatisticians-vs-clinical-data-managers",
    "locale": "zh-TW",
    "title": "生物統計師 vs 臨床資料管理員：同一個試驗，誰定分析、誰定資料能不能用",
    "shortTitle": "生物統計師 vs 臨床資料管理員",
    "description": "一份臨床試驗資料從登錄到資料庫鎖定，資料管理員負責它可用，生物統計師負責它怎麼被分析。本文比較兩個職務的交付物、簽核權限、工具鏈與入行路徑。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一筆不良事件紀錄，一個人問「這筆編碼對不對、日期有沒有矛盾、能不能進分析集」，另一個人問「進了分析集之後，這組差異該用什麼方法檢定、結果能解釋到什麼程度」。資料管理員決定資料能不能用，生物統計師決定資料怎麼被解釋。鎖定那天的爭執，多半就出在這兩句話的界線上。",
      "roleA": {
        "badgeTitle": "生物統計師",
        "riasecLabel": "何倫 前三維 ICS · 檔案碼 IC",
        "aliases": "藥廠與受託研究機構常寫「生物統計師」「統計師」「統計程式設計師」，醫院臨床試驗中心寫「統計分析師」；同一家公司裡，寫分析計畫與寫程式的可能是兩個職務。",
        "keywords": "分析計畫、統計方法、結果解釋、報告"
      },
      "roleB": {
        "badgeTitle": "臨床資料管理員",
        "riasecLabel": "何倫 前三維 CIE · 檔案碼 CI",
        "aliases": "職缺多寫「臨床資料管理員」「資料管理專員」「臨床資料經理」；大型試驗會把建庫、登錄、核查與鎖定拆成不同職務。",
        "keywords": "建庫、資料核查、疑問單、資料庫鎖定"
      },
      "interviewBoundaryTitle": "面談先問：鎖定誰簽、分析集誰定",
      "interviewBoundaryQuestions": [
        "資料庫鎖定由誰簽核？統計端提出資料問題時，走什麼流程回到資料管理？",
        "分析族群的定義由誰起草、誰核准？資料管理員能不能參與討論排除條件？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IC 與 CI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一份資料從登錄到鎖定，經過兩道關卡",
      "summary": "左邊把資料變乾淨，右邊把乾淨的資料變成可解釋的結果。兩條線在同一份鎖定清單上交會：哪些疑問單已關閉、哪些偏差已記錄、分析集怎麼定，都要在同一版文件裡說清楚。",
      "ariaLabel": "臨床資料管理與生物統計在同一試驗資料鏈上的分工",
      "leftZoneTitle": "生物統計這一側",
      "leftSteps": [
        {
          "title": "寫分析計畫",
          "detail": "定族群、終點、方法與缺失值處理"
        },
        {
          "title": "撰寫程式與核對",
          "detail": "產生表圖，關鍵輸出雙人複核"
        },
        {
          "title": "解釋與報告",
          "detail": "寫清結果界線與偏差影響"
        }
      ],
      "centerZoneTitle": "鎖定清單與版本",
      "upperBridge": {
        "title": "交付可用資料",
        "line1": "已關閉疑問與偏差",
        "line2": "資料版本與說明"
      },
      "lowerBridge": {
        "title": "回報分析需求",
        "line1": "分析集與衍生變數",
        "line2": "需補查的欄位"
      },
      "rightZoneTitle": "資料管理這一側",
      "rightSteps": [
        {
          "title": "建庫與登錄",
          "detail": "依計畫書建 eCRF，設必填、範圍與邏輯查核"
        },
        {
          "title": "清理與疑問單",
          "detail": "發疑問單、追回覆、核對源頭資料"
        },
        {
          "title": "鎖定與歸檔",
          "detail": "確認疑問關閉，凍結版本並留痕"
        }
      ]
    },
    "matrix": {
      "title": "七項對照：誰能用，怎麼解釋",
      "summary": "兩個職務在同一條資料鏈上，但一個對資料完整性負責，一個對推論合理性負責。下表把交付物、簽核權、工具、時間點、出錯後果、入行與協作方式並列。\n\n入行可跟一份差異回件來核責任。資料管理端保留來源、錯誤、修改要求和核定版次；統計端核分析需要哪些族群及適用版次，收到核准的修正才歸到應重跑的表。保留舊稿與如何重現的依據，兩邊可有獨立交件。",
      "roleAColumn": "生物統計師",
      "roleBColumn": "臨床資料管理員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "deliverable",
          "dimension": "交付物",
          "roleA": "統計分析計畫、分析資料集說明、表圖與統計報告。",
          "roleB": "資料管理計畫、eCRF、疑問單清單、鎖定報告與資料說明。",
          "defaultVisible": true
        },
        {
          "id": "authority",
          "dimension": "誰能簽核",
          "roleA": "確認分析方法和結果解釋，對統計結論負責。",
          "roleB": "確認資料完整、疑問關閉，對鎖定版本負責。",
          "defaultVisible": true
        },
        {
          "id": "tools",
          "dimension": "工具鏈",
          "roleA": "SAS、R 與 CDISC 標準（SDTM、ADaM）；要能讀程式也能核對輸出。",
          "roleB": "EDC 系統、試驗約定的編碼詞典、疑問單管理工具。",
          "defaultVisible": true
        },
        {
          "id": "timing",
          "dimension": "忙在什麼時候",
          "roleA": "計畫階段定規則，鎖定後集中出結果，送件前最緊。",
          "roleB": "首位受試者納入前建庫，試驗期間持續清理，鎖定前最緊。",
          "defaultVisible": true
        },
        {
          "id": "failure",
          "dimension": "出錯會怎樣",
          "roleA": "方法選錯或解釋越界，整份報告的可信度受損，可能需要重分析。",
          "roleB": "漏查或錯碼進入鎖定，可能成為稽核缺失，嚴重時要重新開庫。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行路徑",
          "roleA": "統計、生物統計或流行病學碩博士為主，另補 SAS 與 CDISC 實作。",
          "roleB": "藥學、護理、生物相關科系學士可入行，從登錄與核查做起，再學建庫與標準。",
          "defaultVisible": false
        },
        {
          "id": "collaboration",
          "dimension": "怎麼互相拉扯",
          "roleA": "需要資料管理說明欄位含義與偏差原因，才能決定分析集。",
          "roleB": "需要統計提前說明衍生變數需求，否則鎖定後還要補欄位。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "鎖定前一天，二十筆不良事件編碼對不上",
      "summary": "紙面情境：某試驗預計週五鎖定資料庫，資料管理在最後一次核查發現二十筆不良事件的編碼與原始描述不一致。統計已依原編碼產生過一版安全性彙總表。",
      "triggerLabel": "編碼與原始描述衝突：",
      "triggerBody": "二十筆紀錄的原始描述指向肝功能異常，編碼卻落在一般性疾病。資料管理認為應改碼後重跑核查；統計擔心重跑會影響已送出的安全性彙總。鎖定仍排在週五。",
      "triggerCaveat": "試驗、編碼與日期皆為紙面設定，用來練習鎖定判斷，不涉及任何真實臨床試驗資料。",
      "rows": [
        {
          "stage": "確認差異範圍",
          "roleLabel": "臨床資料管理員",
          "tone": "roleB",
          "verifiedFacts": "二十筆紀錄的原始描述與編碼不一致，涉及三個中心；源頭資料可查。",
          "openGaps": "其他中心是否有同類問題，尚未完成全庫掃描。",
          "actionAndApproval": "完成全庫掃描並出具差異清單；改碼由資料管理與醫學審核共同確認，鎖定延後。"
        },
        {
          "stage": "評估分析影響",
          "roleLabel": "生物統計師",
          "tone": "roleA",
          "verifiedFacts": "已產生的彙總表依原編碼製作，改碼會改變安全性事件的分類計數。",
          "openGaps": "改碼後是否影響主要終點，需重跑後比對。",
          "actionAndApproval": "依新編碼重跑彙總並保留舊版；在報告中記錄改碼原因與影響範圍。"
        },
        {
          "stage": "決定是否鎖定",
          "roleLabel": "計畫主持人（模擬）",
          "tone": "roleB",
          "verifiedFacts": "差異清單與影響評估都已完成書面紀錄，兩方意見一致指向延後。",
          "openGaps": "延後是否影響送件時程，需計畫經理確認。",
          "actionAndApproval": "鎖定延後至差異關閉；由資料管理簽鎖定，統計確認重跑結果，兩者分別留存紀錄。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下可以重新鎖定",
      "recoveryAcceptanceCriteria": "全庫掃描完成、差異逐筆關閉並有醫學審核紀錄、統計依新版本重跑且舊版留存、兩份說明都進入試驗文件，才可重新鎖定。任一項缺漏就維持未鎖定狀態。",
      "defenseLayerNote": "資料管理的責任是「這筆紀錄是否忠於源頭」，統計的責任是「這組資料能支持什麼結論」。兩件事不能互相替代，也不能由一方替另一方簽名。"
    },
    "payAndCerts": {
      "title": "核薪與資格：兩組公開數字都是父組代理",
      "summary": "兩個職務在公開統計裡都沒有獨立薪資列，查得到的是父組代理值。把兩組代理值相減，是這類對比最常見的錯誤。",
      "salaryHeading": "先看數字代表誰，再看差多少",
      "salaryBody": "美國 2025 年 5 月的職業薪資統計中，生物統計師沒有單獨列，公開頁面以統計師大類（SOC 15-2041）作為代理，中位年薪約 105,650 美元；臨床資料管理員同樣沒有單獨列，頁面顯示的是資料科學家大類（15-2051）的中位數，約 120,230 美元。兩個數字都不是本職務的獨立估計，直接相減沒有意義。\n\n臺灣方面，職類別薪資調查以職類與行業分類統計，兩個職務都沒有可直接對照的單一職稱數字。可核的是結構：藥廠與受託研究機構的待遇通常由職級、同時進行的試驗數與是否駐點決定；資料管理常按試驗計費，鎖定期強度直接反映在工作量；統計在送件期集中加班，專案獎金與里程碑連動。\n\n談條件時把本薪、專案獎金、駐點津貼與加班安排分列，並問清晉升通道：資料管理往資料管理主管或標準與訓練方向，統計往專案統計負責人或方法學方向。",
      "certs": [
        {
          "name": "GCP 訓練與授權表",
          "officialScope": "參與藥物臨床試驗的人員需接受 GCP 訓練，並在試驗層級取得授權；訓練要求由委託者與機構規定。",
          "workplaceBoundary": "訓練紀錄不等於可以獨立簽署分析或鎖定；簽核權限來自授權表與職務說明。",
          "verificationTips": "到職時確認訓練紀錄歸檔位置，並看清授權表列出哪些可簽署事項。",
          "officialLinks": [
            {
              "label": "O*NET：統計師 15-2041.00",
              "href": "https://www.onetonline.org/link/details/15-2041.00",
              "note": "生物統計的父組代理職務，薪資為統計師口徑。"
            },
            {
              "label": "O*NET：臨床資料管理員 15-2051.02",
              "href": "https://www.onetonline.org/link/details/15-2051.02",
              "note": "資料管理職務條目，薪資為資料科學家口徑。"
            }
          ]
        },
        {
          "name": "CDISC 標準與編碼規範",
          "officialScope": "SDTM 規範送件資料結構，ADaM 規範分析資料集；不良事件與用藥編碼依試驗文件約定的編碼詞典與版本執行。",
          "workplaceBoundary": "會用標準不等於能決定標準版本；版本選擇要與法規要求及委託者約定一致。",
          "verificationTips": "問清試驗使用哪一版 SDTM IG 與哪一套編碼詞典，再看職務是否需要獨立做對應決策。"
        }
      ],
      "interviewChecklistTitle": "談條件前先問三件事",
      "interviewChecklistQuestions": [
        {
          "label": "職級與試驗數",
          "question": "這個職級同時對應幾個試驗？鎖定期與送件期的加班怎麼安排？"
        },
        {
          "label": "簽核權限",
          "question": "授權表上我能簽哪些文件？分析計畫與鎖定報告分別由誰簽？"
        },
        {
          "label": "成長路徑",
          "question": "前一位這個職務的人去了哪裡？公司有沒有統計或資料標準的專門序列？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：你想練的本事與你受得了的節奏",
      "summary": "一個職務的成就感來自「資料乾淨」，一個來自「結論站得住」。兩種成就感對應不同的加班曲線。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "sap",
          "track": "roleA",
          "label": "把研究問題寫成可執行規則",
          "summary": "願意為族群、終點、缺失值處理逐條寫下判斷，而不是留給事後解釋。",
          "interviewQuestions": [
            "分析計畫由誰起草、誰審閱？新人能寫到哪一部分？"
          ]
        },
        {
          "id": "explain",
          "track": "roleA",
          "label": "把統計結論講給非統計的人聽",
          "summary": "願意用一句人話說明結果能支持什麼、不能支持什麼。",
          "interviewQuestions": [
            "報告裡的局限段落由誰寫？會不會有第二位統計複核？"
          ]
        },
        {
          "id": "query",
          "track": "roleB",
          "label": "寫出讓人看得懂的疑問單",
          "summary": "願意把問題定位到欄位與紀錄，並追到源頭資料。",
          "interviewQuestions": [
            "疑問單回覆率怎麼考核？長期不回覆的怎麼處理？"
          ]
        },
        {
          "id": "lock",
          "track": "roleB",
          "label": "在鎖定前把清單核乾淨",
          "summary": "願意逐筆確認疑問關閉、偏差記錄與版本一致。",
          "interviewQuestions": [
            "鎖定前有沒有固定的核對清單？由誰複核？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的節奏",
      "conditionsOptions": [
        {
          "id": "submission-crunch",
          "track": "roleA",
          "label": "送件期集中加班",
          "summary": "能接受幾個月的高強度，也接受計畫變更導致的重做。",
          "interviewQuestions": [
            "一年大概幾個送件節點？重做時怎麼排優先順序？"
          ]
        },
        {
          "id": "method-debate",
          "track": "roleA",
          "label": "反覆討論方法",
          "summary": "能接受為一個族群定義開三次會，並把結論寫進文件。",
          "interviewQuestions": [
            "方法爭議最後由誰拍板？有沒有先例文件可查？"
          ]
        },
        {
          "id": "detail-heavy",
          "track": "roleB",
          "label": "大量細節核對",
          "summary": "能接受每天看幾百筆紀錄，找出日期矛盾與單位錯誤。",
          "interviewQuestions": [
            "每人同時管幾個試驗？核查工作量怎麼分配？"
          ]
        },
        {
          "id": "lock-pressure",
          "track": "roleB",
          "label": "鎖定期的時間壓力",
          "summary": "能接受在固定日期前把問題清完，也要敢說「還不能鎖」。",
          "interviewQuestions": [
            "鎖定日期由誰定？資料沒清完時能不能延後？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次鎖定延期舉例：誰發現的、怎麼處理、最後誰簽核？"
      ],
      "crossTrackNote": "兩欄也能跨職務使用。用特定公司的授權表、鎖定流程與晉升序列，判斷這個職缺是執行職還是有判斷空間。",
      "offlinePrintHint": "列印後分別勾選本事與節奏，再把面談主管提到的系統名稱或標準版本記在旁邊。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙面試做：鎖定前發現編碼不一致",
      "summary": "任選一軌，依下面資料寫一份處理意見。全程紙面，不需要任何系統。",
      "publicLinksHeading": "可查的公開資料：",
      "publicLinks": [
        {
          "label": "O*NET：統計師 15-2041.00",
          "href": "https://www.onetonline.org/link/details/15-2041.00",
          "note": "生物統計的父組職務條目。"
        },
        {
          "label": "O*NET：臨床資料管理員 15-2051.02",
          "href": "https://www.onetonline.org/link/details/15-2051.02",
          "note": "資料管理職務條目。"
        }
      ],
      "factSummaryHeading": "口徑說明與模擬資料：",
      "taskA": {
        "title": "統計軌・影響評估",
        "instruction": "寫改碼會影響哪些輸出、如何處理舊版，以及報告裡要說明什麼。"
      },
      "taskB": {
        "title": "資料管理軌・差異處理單",
        "instruction": "寫差異範圍、需要誰確認改碼、鎖定是否延後，以及關閉條件。"
      },
      "rubricTitle": "對照樣答",
      "rubricHeading": "每軌三項",
      "rubricPassRule": "兩項共用加所選一軌，逐條核對。",
      "rubricItems": [
        "共用一｜寫清差異筆數、涉及中心與原始描述依據。",
        "共用二｜指出全庫未掃描，不能只處理已知的二十筆。",
        "統計軌｜說明重跑範圍與舊版留存，提出報告中要寫的說明。",
        "資料管理軌｜寫出改碼確認方與鎖定延後建議，並列關閉條件。"
      ],
      "sampleAnswerALabel": "統計軌樣答：",
      "sampleAnswerA": "三中心共 20 筆，原描述指向肝功能異常，卻編在一般性疾病。全庫尚未掃描，不能只處理這 20 筆。待範圍與核准編碼確定，重跑安全性分類表並留存舊版；主要終點影響待查。報告列原因、掃描範圍及重跑版次。",
      "sampleAnswerBLabel": "資料管理軌樣答：",
      "sampleAnswerB": "差異處理單（紙面模擬）：二十筆紀錄原始描述指向肝功能異常，編碼落在一般性疾病，涉及三個中心。改碼需資料管理與醫學審核共同確認，並在全庫掃描後一併處理。建議鎖定延後，關閉條件為差異全部關閉且有審核紀錄，由資料管理簽鎖定。",
      "showPublicLinkNotes": true,
      "factSummary": "口徑說明。 生物統計與臨床資料管理的公開薪資都是父組代理值，不能直接相減。\n\n模擬資料。 某試驗預計週五鎖定。最後一次核查發現二十筆不良事件的原始描述指向肝功能異常，編碼卻落在一般性疾病，涉及三個中心。統計已依原編碼產生一版安全性彙總表。全庫尚未掃描。 模擬試驗規定，資料管理與醫學審核共同確認改碼；資料管理負責人須等全部差異結清並留存審核紀錄，才能簽核鎖庫。"
    },
    "tools": {
      "title": "先看你卡在哪一步",
      "summary": "兩個職務都在臨床試驗鏈上，選擇時先分清你想對資料負責還是對解釋負責。",
      "cards": [
        {
          "id": "compare",
          "badge": "核分工",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "把生物統計與資料管理放在一起，對照任務、簽核權限與工作節奏。",
          "purposeHint": "兩份職缺都寫「臨床」，卻分不清誰定分析集時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記問題",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把授權表、鎖定流程與晉升序列整理成一頁追問清單。",
          "purposeHint": "面談時想問簽核權，但不知道怎麼問才專業。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "霍蘭德職業興趣測驗",
          "description": "看你對分析、規則與細節核查的偏好排序。",
          "purposeHint": "兩個方向都不排斥，想先確認自己更耐得住哪一種。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核節奏",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的加班曲線、細節密度與責任壓力。",
          "purposeHint": "擔心自己受不了鎖定期的集中加班。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "生物統計師",
          "href": "/zh-TW/career/jobs/biostatisticians"
        },
        {
          "label": "臨床資料管理員",
          "href": "/zh-TW/career/jobs/clinical-data-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "生物統計師和臨床資料管理員怎麼選？",
        "answer": "看你想對什麼負責。願意為「用什麼方法、結果能解釋到什麼程度」負責，選生物統計；願意為「這筆紀錄是否忠於源頭、能不能鎖定」負責，選資料管理。最實用的判斷：看這個職缺第一份獨立產出是分析計畫還是差異處理單。"
      },
      {
        "id": "major",
        "question": "不是統計背景能做生物統計嗎？",
        "answer": "可以，但要算清補課成本。常見路徑是流行病學、數學或資訊背景補統計方法與 SAS、CDISC 實作。轉職最有效的準備不是再讀一個學位，而是拿一份公開的 CDISC 說明，自己把一份模擬資料從原始表做成分析資料集，再看能不能解釋每一步。"
      },
      {
        "id": "pay",
        "question": "兩個職務的薪水能直接比嗎？",
        "answer": "不能。公開資料裡兩邊都是父組代理：生物統計用統計師大類（中位約 105,650 美元），資料管理用資料科學家大類（約 120,230 美元），都不是本職務的獨立估計。臺灣也沒有單列。要比就比結構：職級、同時進行的試驗數、駐點津貼與鎖定期加班安排。\n\n同縣市同職等用保證月份折算本薪，試驗獎金、加班與出差分列。統計側看分析計畫的署名及覆核；資料側看疑義單、欄位版次與資料庫鎖定交接。若只登錄欄位，不易累積上述責任。"
      },
      {
        "id": "shift",
        "question": "資料管理能轉生物統計嗎？",
        "answer": "有路徑但不容易。資料管理熟悉資料結構與疑問邏輯，轉統計要補方法學與程式，通常需要內部轉調或再進修。反過來，統計轉資料管理較常見，但要接受大量細節核對與固定節點壓力。轉之前先做一次真實的鎖定清單核對，看自己受不受得了那種重複密度。"
      },
      {
        "id": "lock",
        "question": "資料庫鎖定到底鎖的是什麼？",
        "answer": "鎖的是某一版資料不再更動。鎖之前要確認疑問已關閉、偏差已記錄、編碼已核對、分析集定義已確定。鎖之後若發現錯誤，要走重新開庫流程並留下紀錄。所以鎖定簽核不是形式，而是對「這一版可以用」的承諾。"
      },
      {
        "id": "automation",
        "question": "2026 年，工具能替這兩個職務做什麼？",
        "answer": "資料管理端，工具能做邏輯查核、重複值辨識、疑問單自動產生與編碼建議；統計端，工具能依範本產生表圖、執行標準化檢定、檢查輸出一致性。不能取代的是判斷：這張疑問單要不要發、這個分析集該怎麼定、結果能不能這樣解釋。工具提速，簽核仍由人承擔。"
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "職務條目與薪資口徑",
        "links": [
          {
            "label": "O*NET：Statisticians 15-2041.00",
            "href": "https://www.onetonline.org/link/details/15-2041.00",
            "note": "生物統計的父組代理職務；中位年薪約 105,650 美元，非本職務獨立估計。"
          },
          {
            "label": "O*NET：Clinical Data Managers 15-2051.02",
            "href": "https://www.onetonline.org/link/details/15-2051.02",
            "note": "資料管理條目；薪資以資料科學家大類呈現，約 120,230 美元。"
          },
          {
            "label": "勞動部：114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "職類與行業層級統計，不能直接換算單一職缺起薪。"
          }
        ]
      },
      {
        "id": "method",
        "title": "怎麼讀這些數字",
        "links": [
          {
            "label": "BLS：工資分位定義",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "分位不是平均值，也不能跨職務直接比。"
          },
          {
            "label": "BLS：OEWS 調查方法",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "樣本設計與代理口徑的限制。"
          }
        ]
      },
      {
        "id": "context",
        "title": "就業展望",
        "links": [
          {
            "label": "BLS：職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "涵蓋本文所用父組大類的就業預測。"
          }
        ]
      }
    ]
  }
];
