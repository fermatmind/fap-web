import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch14: readonly ModularComparisonSpec[] = [
  {
    "pairId": "mathematicians-vs-statisticians",
    "locale": "zh",
    "title": "数学研究人员 vs 统计师：定理和样本怎么选",
    "description": "喜欢把命题的成立条件说清，先试数学研究。喜欢用调查回答实际问题并解释误差，先试统计。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "学校研究组在追问一个推导何时成立，调查团队在核为什么同一批资料会算出两种比例。数学岗建模、给出条件和论证；统计岗定义要描述的人群、估计方法及结果限制。选岗可以先找你更愿意解释的那类证据。",
      "roleA": {
        "badgeTitle": "数学研究人员",
        "riasecLabel": "霍兰德 前三维 ICA · 档案码 IC",
        "aliases": "数学岗",
        "keywords": "命题、模型、反例"
      },
      "roleB": {
        "badgeTitle": "统计师",
        "riasecLabel": "霍兰德 前三维 ICR · 档案码 IC",
        "aliases": "统计岗",
        "keywords": "抽样、估计、偏差"
      },
      "interviewBoundaryTitle": "定理和样本怎么选",
      "interviewBoundaryQuestions": [
        "这份岗位主要要写证明、讲课还是做运筹模型？",
        "我会参与抽样设计，还是只接已经清洗的汇总？",
        "你更愿意复核命题边界，还是解释样本为什么有偏？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IC 与 IC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "从假设表交到数据说明",
      "summary": "先过命题边界，再看数据能回答什么",
      "ariaLabel": "数学岗 / 统计岗",
      "leftZoneTitle": "数学岗",
      "leftSteps": [
        {
          "title": "列假设",
          "detail": "假设与初步结论。"
        },
        {
          "title": "找反例",
          "detail": "把可证明的部分和待证部分拆开。"
        },
        {
          "title": "交论证",
          "detail": "条件标注、论证页。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "把结果交回写作",
        "line1": "统计岗交回可引用的人群和局限。",
        "line2": "变更人群就要重查。"
      },
      "lowerBridge": {
        "title": "把假设交给分析",
        "line1": "数学岗交出成立条件及反例。",
        "line2": "标出条件编号。"
      },
      "rightZoneTitle": "统计岗",
      "rightSteps": [
        {
          "title": "定人群",
          "detail": "样本筛选和答卷台账。"
        },
        {
          "title": "核分母",
          "detail": "计算符合本次人群的比例，标出潜在偏差。"
        },
        {
          "title": "交口径",
          "detail": "有限定的估计和数据说明。"
        }
      ]
    },
    "matrix": {
      "title": "两岗的审查对象",
      "summary": "从假设表交到数据说明\n\n读工作样本时，数学端可以从一条条件改变前后的论证查看是否有漏掉的反例；统计端可以从调查追到谁在样本里、结果用的是哪个分母、会如何收录未回应记录。若两个团队都出图表，仍可按谁负责更改命题、谁负责数据定义，判断第一份可独立交出的结果。\n\n数学证明先确定研究对象和适用范围。如果结论只适用于满足某个条件的对象，就把条件写在结论前，并说明它在论证的哪一步用到了。检验反例是定位错误的办法，随机挑出的成功例不能替代证明。统计报告则看观测对象是怎样进入资料的，记录是行政全数登记、抽样调查还是主动回应，以及是否有缺失。再核模型误差、抽样变异和不同分组的覆盖。把结论带进下一轮讨论时，数学稿需要让别人追到假设与推导，统计稿需要让别人追到来源、估计对象与可报告范围。偏好哪个职业，可以先看自己更愿意反复验证哪一种证据。\n\n数学岗位在高校、研究和行业建模中交付物并不一样。理论工作要让同行沿定义和假设复核结论，应用团队还常要解释近似范围、成本和如何给工程判断提供材料。如果有人把一个通过测试的例子推广到所有输入，提出异议的人应说清楚缺的是哪一步推导。你可以对照现有团队的评审周期和返修方式，估计工作中会留给抽象建模、讨论及维护的时间。愿意在定义没有定稿之前保留多种路线的人，会比希望每天都见到固定指标的人更适应前一类工作。",
      "roleAColumn": "数学岗",
      "roleBColumn": "统计岗",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "假设与初步结论。",
          "roleB": "样本筛选和答卷台账。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "把可证明的部分和待证部分拆开。",
          "roleB": "计算符合本次人群的比例，标出潜在偏差。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "由项目组织者审定研究表述。",
          "roleB": "发布与明细查看按授权。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "条件标注、论证页。",
          "roleB": "有限定的估计和数据说明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "把试算结果写成一般规律。",
          "roleB": "忘记剔除条件而错用分母。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "典型工作材料",
          "roleA": "证明笔记与反例表",
          "roleB": "抽样框、回收表和变量字典",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "岗位实际场景",
          "roleA": "高校教研与企业运筹用不同成果衡量工作：前者看研究与教学，后者看优化成果。",
          "roleB": "调查分析需跟着采集、清洗和发布周期。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一份试点结论面对两个受众",
      "summary": "一个试点结论准备进入全员简报。假设在建模记录，答卷在汇总表。",
      "triggerLabel": "触发条件：",
      "triggerBody": "试点范围已记入台账。",
      "triggerCaveat": "只用模拟汇总。经办可以起草建议，由发布负责人批准简报。",
      "rows": [
        {
          "stage": "先验材料",
          "roleLabel": "数学岗",
          "tone": "roleA",
          "verifiedFacts": "试点范围已记入台账。",
          "openGaps": "原结论默认适用于所有人。",
          "actionAndApproval": "先写清模型条件。"
        },
        {
          "stage": "再交接",
          "roleLabel": "统计岗",
          "tone": "roleB",
          "verifiedFacts": "试点回收数可复算。",
          "openGaps": "全体抽样与未回复情况待核。",
          "actionAndApproval": "在简报说明覆盖范围。"
        }
      ],
      "recoveryAcceptanceTitle": "交件标准",
      "recoveryAcceptanceCriteria": "交出有条件的结论和样本说明，保留可复查项。",
      "defenseLayerNote": "由发布负责人签发，统计员保留分母和版本。"
    },
    "payAndCerts": {
      "title": "数学与统计的工资证据",
      "summary": "本地数字只用于了解单位行业背景。",
      "salaryHeading": "教育行业与美国职业口径",
      "salaryBody": "国家统计局 2025 年中国大陆城镇教育行业单位就业人员年平均工资为非私营 133,539 元、私营 63,908 元。\n\n两数属于教育行业两个统计总体，只用于数学教研环境参考。\n\n统计师大陆没有同条件的职业级数字可在这页配对。冻结的美国统计师 2025 年 5 月职业年薪中位数 105,650 美元另属美国市场。 大陆行业数只描述所覆盖单位的年平均，不用于给数学研究人员定价。把高校、科研院所、统计调查或企业分析聘书中的固定额和变动额分开。若一份约定包含教学工作，先核教学与研究的有薪时段；若另一份按项目计酬，再核从定稿到付款之间由谁负责修改。把培训费用、搬迁与通勤，以及续聘未确定时的间隔各列成一项。找同城市、相同经验档和同聘期的对照，才能计算实际保底差。还可检查职等晋升需要独立交付哪些材料，例如独立主持推导评审或能说明统计调查的可重复性。谈薪时请对方说明职等如何评定与复核。行业分类和学历均不能替代书面聘任条件。",
      "certs": [
        {
          "name": "统计专业技术资格",
          "officialScope": "按国家统计局年度通知核报名条件和评价层次。",
          "workplaceBoundary": "资格评价与访问数据、发布材料权限分开。",
          "verificationTips": "查报考通知和单位职责书。",
          "officialLinks": [
            {
              "label": "统计专业技术资格考试通知",
              "href": "https://www.stats.gov.cn/xw/tjxw/tzgg/202504/t20250411_1959282.html",
              "note": "2025 年考试通知样本，另查适用年度。"
            }
          ]
        },
        {
          "name": "数学教研岗位的博士及研究材料",
          "officialScope": "南开大学数学科学学院的招聘材料是高校教研入口实例，博士后和教师岗位分别按各自招聘条件核学历、研究方向等材料。",
          "workplaceBoundary": "这一院系的招录要求不代表企业建模岗的统一条件。比较岗位时先问首年成果按论文、教学还是模型交付考核。",
          "verificationTips": "查看申请材料和评审周期，用论文或技术报告展示自己的推导和验证部分。",
          "officialLinks": [
            {
              "label": "南开大学数学科学学院人才招聘",
              "href": "https://math.nankai.edu.cn/33142/list.htm",
              "note": "见院系各类岗位及申请材料。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "定理和样本怎么选 待遇提问",
      "interviewChecklistQuestions": [
        {
          "label": "数学岗",
          "question": "给的是教育行业平均还是岗位报价？"
        },
        {
          "label": "统计岗",
          "question": "工资说明是否来自国内同一职业口径？"
        }
      ]
    },
    "checklist": {
      "title": "看成果再选训练",
      "summary": "按用人单位需要的两种产物评估。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "列假设",
          "summary": "用极端情形找出边界。",
          "interviewQuestions": [
            "这份岗位主要要写证明、讲课还是做运筹模型？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "定人群",
          "summary": "核对纳入规则。",
          "interviewQuestions": [
            "我会参与抽样设计，还是只接已经清洗的汇总？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "找反例",
          "summary": "高校聘任和企业运筹要求分别核对。",
          "interviewQuestions": [
            "招聘、聘任和教师资格会分别核什么？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核分母",
          "summary": "调查设计、质量监看及定期简报的工作节奏不同。",
          "interviewQuestions": [
            "原始数据访问和结果公开由谁批准？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你更愿意复核命题边界，还是解释样本为什么有偏？"
      ],
      "crossTrackNote": "带同一情境的证明页与统计说明去访谈。",
      "offlinePrintHint": "简历样件只留许可的聚合数据。"
    },
    "desktopExercise": {
      "sectionTitle": "桌面试做：编辑一页论证",
      "summary": "两条结论等着简报负责人检查。",
      "publicLinks": [
        {
          "label": "统计分析的工作任务",
          "href": "https://www.onetonline.org/link/details/15-2041.00",
          "note": "任务原证；题面为模拟。"
        },
        {
          "href": "https://www.census.gov/programs-surveys/acs/methodology/design-and-methodology.html",
          "label": "美国人口普查局抽样与应答方法",
          "note": "章节 4 和 15 是抽样、误差和回收调查的行业背景。练习的员工数据与 ACS 无关。"
        },
        {
          "label": "Google OR-Tools: assignment with task sizes",
          "href": "https://developers.google.com/optimization/assignment/assignment_cp",
          "note": "任务不可拆分和容量约束的示例。练习用自拟纸面记录。"
        }
      ],
      "factSummary": "R4 甲张是分拣线的验收条件：「任意一批 n 件货都能等分到两条线，每件不拆且不留尾件」。试单为 4 件和 5 件；两条线的容量允许这些试单。乙张记录邀请试点组 40 人、收到 30 份、18 份支持。未提供公司抽样或未回复者意见。\n\n甲用已有取值检验。乙的支持率以答卷为分母。经办只交草稿，报告负责人审批。\n\n做甲线记录时分两栏，一栏记原命题和整数范围，一栏记原命题怎样被反例推翻，再写修改后成立的条件。乙线先对齐邀请、回复和支持的三项人数，给两个百分比各写一句读者能懂的话。写出全员意见为何待核，交摘要时附分母。\n\n本次模拟审阅单分数学命题与调查说明。命题栏可登记一个已违反原句的输入、相应输出和一条更窄的适用条件。另做一行能核对改写后条件的例子，例子不自动等于一般证明。调查栏须分别登记受邀者、完成答复者及支持者，不把未答者填为反对。题面没有发现抽样框、分组代表性和未回复者意见的资料。因此报告应把分母和读者范围写明，若打算覆盖全员先向调查管理者索样本定义并请报告负责人复核。",
      "taskA": {
        "title": "甲线 · 反例与成立条件",
        "instruction": "用五件卡给反例和可成立的限制，交报告负责人。"
      },
      "taskB": {
        "title": "乙线 · 回收率与支持率",
        "instruction": "求回收率、答卷支持率，写一个待核范围，交报告负责人。"
      },
      "rubricTitle": "评分",
      "rubricPassRule": "任选一轨。完成共用项及该轨各项，按题面保留待核。",
      "rubricItems": [
        "甲：反例反驳原全称命题。",
        "甲：写清偶整数的成立限制。",
        "乙：准确区分受邀和回收的分母。",
        "共用：留存各自结论限制，交报告负责人。"
      ],
      "sampleAnswerA": "5 件不能等分到两条线，至少一条线要多一件，故原验收条件被反例推翻。改为：容量足够且件数为偶数时，两线各收一半。因为偶数是二的整数倍。保留旧命题和失败输入，交报告负责人核准新版。 对照行：4 件是 2+2。",
      "sampleAnswerB": "回收率 30/40=75%，答卷支持率 18/30=60%。试用者怎么选、未回者怎么想均未知，全员支持率待核，交报告负责人。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "桌面题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "给纸面研究建档",
      "summary": "把同一次审查的材料留成作品。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "去职业对比目录继续看 · 推导验证与调查估计",
          "description": "进入固定职业对比目录，接着查与推导验证与调查估计相邻的两岗关系。",
          "purposeHint": "要多比较一组职责、入行条件和实际交件时使用。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "在职业工作单记下下一步 · 推导验证与调查估计",
          "description": "用职业兴趣工作单记下自己想练的能力、准备核实的条件和推导验证与调查估计的面谈问题。",
          "purposeHint": "适合把读过的职业判断整理成自己的行动记录。 可结合算式与调查计划选择入口。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "做霍兰德职业兴趣测评 · 推导验证与调查估计",
          "description": "用霍兰德 60 题探索你对推导验证与调查估计相关活动的偏好。",
          "purposeHint": "想比较活动兴趣时使用，岗位资格另查。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "做 Career94 职业工作风格测评 · 推导验证与调查估计",
          "description": "用 Career94 了解自己在推导验证与调查估计这类工作中偏好的节奏和协作方式。",
          "purposeHint": "适合比较长期工作条件，结果不能替代任用与资质。",
          "ctaLabel": "做 Career94",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "数学岗",
          "href": "/zh/career/jobs/mathematicians"
        },
        {
          "label": "统计岗",
          "href": "/zh/career/jobs/statisticians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "都在做算式，核心分工哪里不同？",
        "answer": "数学研究交论证或模型，统计岗位交带人群、口径和不确定性的估计。"
      },
      {
        "id": "question-2",
        "question": "统计专业资格等于发布授权吗？",
        "answer": "专业评价看考试通知，发布批准和数据访问由机构按职责安排。"
      },
      {
        "id": "question-3",
        "question": "数学和统计职缺怎样比工资？",
        "answer": "同城同级对齐固定月薪、课酬或项目奖金与实际计薪工时。看定级是否考核建模证明、研究成果或抽样设计。如果职责只更新既有表格，确认能否参与方法和数据质量复核。 看书面聘书时，把固定聘期、研究补贴、外部项目和发表时间分列。可以逐项核查推导和数值验证的边界与复核，以及调查设计、代码复算和统计审查是否列入职责、评审和调薪书面条款。只代跑已有脚本、看不到假设或审查的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "该先练什么？",
        "answer": "试一页假设明确的短论证，再写一页抽样和分母说明。\n\n数学写作时至少留一条能够复核的定理或算法前提，并说明数值检验覆盖哪类输入。统计写作时至少留总体定义、样本进入方式、缺失状态和局限。如果面谈拿到的是团队已定好的模型，问你能否修改假设、看到原始测量，还是维护使用示例；前两类责任才便于证明独立研究判断。"
      },
      {
        "id": "question-5",
        "question": "学校和企业会看同一套经历吗？",
        "answer": "拿具体岗位核工作产物、聘任条件和审查链条。"
      },
      {
        "id": "question-6",
        "question": "计算工具能代替论证和抽样判断吗？",
        "answer": "工具能重复算式或给出待审的反例。成立条件、样本代表性及发布范围仍由负责人核。"
      },
      {
        "id": "career-decision-2",
        "question": "转岗时拿交过的什么作品，才不会只剩“会用软件”？",
        "answer": "申请数学方向时，可以选一份公开问题的推导：用词定义、什么边界下成立、什么时候可找到反例，并写明算法或模拟只承担哪一步。申请统计方向时，可以用国家统计局公开数据制作一张图，再另附数据字典、口径变化、缺失处理和图注，解释结论为什么只覆盖这张表定义的人群。不要把连续几个年份的相关性写成一项政策造成的变化。面谈时请对方说清最先交的是数学建模、研究报告、指标维护还是分析脚本，成果由理论同行、项目方或业务读者中的谁来审。工作难度取决于实际交件，而不是招聘页写了多少工具。\n\n做调查的统计岗位需要复核资料不是从全体自动得到的。国家统计局对住户调查的解释提供一个可查的例子：抽样需要界定所代表的人群，样本轮换后又要区分调查制度与两期实际样本。市场或业务团队未必使用同一种方案，候选人应先看来源、覆盖和估计对象。找到公众会直接用的统计结果后，回查说明表上的单位、范围和有无修订。想承担方法工作的人，可查自己是否会参与估计与误差解释，还是主要回填固定报表。"
      },
      {
        "id": "career-decision-3",
        "question": "模型团队和业务团队的工作节奏一样吗？",
        "answer": "关键看结果哪天需要被用到。理论或研究团队可能为一个假设停下来补定义和证明，后续成果按研究安排评审；指标和调查团队常要在资料截止后出一版结果，并清楚说明哪里仍不稳定。两类安排会在同一个机构里同时存在。核职位时不要把学术头衔直接等同每天做理论，也不要把统计解释误读成只生成报表。可查前三份实际交付的名称、期望复核的粒度，以及改版由谁维护。愿意独立推演但不喜欢常态改指标，应核数学或建模岗位真正给出的研究时间。更愿意解释指标给使用方的人应核统计岗位是否有方法讨论权。\n\n初级岗位的价值取决于学习和交件。数学职缺若主要把别人的模型转成代码，要问可否参与假设选择或者算法评审；统计岗位若先做编码、清洗或重复报表，要问有无机会接触调查设计、估计和结果讨论。导师或复核人更换时，确认下一步由谁接，避免经验只掌握在单个项目里。对固定聘期把保障发薪、缺口和进修分别计入，再看哪份工作能给出下一次求职时可以陈述的承担范围。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "证明、抽样与任用依据",
        "links": [
          {
            "label": "统计分析的工作任务",
            "href": "https://www.onetonline.org/link/details/15-2041.00",
            "note": "任务原证；题面为模拟。"
          },
          {
            "label": "数学研究任务",
            "href": "https://www.onetonline.org/link/details/15-2021.00",
            "note": "核对论证和模式分析。"
          },
          {
            "href": "https://math.nankai.edu.cn/2025/0928/c33101a602548/page.htm",
            "label": "南开数学教研岗位样本",
            "note": "说明一个高校招聘场景。"
          },
          {
            "href": "https://career.cuhk.edu.cn/attachment/careercuhk/ueditor/file/20260324/2252_%E6%9D%89%E6%95%B0%E7%A7%91%E6%8A%802026%E5%B1%8A%E6%A0%A1%E5%9B%AD%E6%8B%9B%E8%81%98%E5%AE%9E%E4%B9%A0%E7%94%9F%E6%8B%9B%E8%81%98.pdf",
            "label": "企业运筹校园岗位样本",
            "note": "说明另一个建模就业方向。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "教育行业与美国职业口径",
        "links": [
          {
            "label": "教育门类单位年均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "查教育行与两种单位总体。"
          },
          {
            "label": "美国统计师中位数",
            "href": "https://www.bls.gov/oes/2025/may/oes152041.htm",
            "note": "只代表对应美国职业。"
          }
        ]
      },
      {
        "id": "worksheet-reference",
        "title": "试做参照的公开原件",
        "links": [
          {
            "href": "https://www.census.gov/programs-surveys/acs/methodology/design-and-methodology.html",
            "label": "美国人口普查局抽样与应答方法",
            "note": "章节 4 和 15 是抽样、误差和回收调查的行业背景。练习的员工数据与 ACS 无关。"
          }
        ]
      },
      {
        "id": "market-practice-sources",
        "title": "可追溯的公开工作资料",
        "links": [
          {
            "label": "国家统计局｜住户调查方法常见问题",
            "href": "https://www.stats.gov.cn/hd/cjwtjd/202302/t20230207_1902268.html",
            "note": "对照抽样、调查对象和具体统计口径。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆高校数学与统计招聘样本",
        "links": [
          {
            "label": "中国矿业大学北京理学院数学与统计学招聘",
            "href": "https://lxy.cumtb.edu.cn/info/1048/8156.htm",
            "note": "同一学院公告列数学与统计相关方向。概率、数理统计存在重叠，岗位选择应看研究课题和交付，不能仅按专业名分两边。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "mathematicians-vs-statisticians",
    "locale": "en",
    "title": "Mathematician vs. Statisticians: Proof or estimate?",
    "description": "Choose mathematics if you want to find the conditions under which a claim must hold. Choose statistics if you want to estimate how well a claim holds in observed data and how uncertain the estimate is.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A research group needs to know where a model stops being valid. A survey team has two percentages and needs to explain who each one represents. A mathematician may build the model and defend its assumptions; a statistician may design the estimate and explain its uncertainty. Look for which result the team expects you to own.",
      "roleA": {
        "badgeTitle": "Mathematician",
        "riasecLabel": "Holland top 3 ICA · profile code IC",
        "aliases": "Math role",
        "keywords": "theory, conditions, modeling"
      },
      "roleB": {
        "badgeTitle": "Statisticians",
        "riasecLabel": "Holland top 3 ICR · profile code IC",
        "aliases": "Stats role",
        "keywords": "sampling, inference, diagnostics"
      },
      "interviewBoundaryTitle": "Proof or estimate?",
      "interviewBoundaryQuestions": [
        "Which assumptions must a new hire defend in writing?",
        "Do I design the sample, analyze the responses, or both?",
        "Which deliverable would you prefer to defend at review?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IC and IC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two ways to test a claim",
      "summary": "Follow a single report through a proof check and a sampling check",
      "ariaLabel": "Math role / Stats role",
      "leftZoneTitle": "Math role",
      "leftSteps": [
        {
          "title": "State scope",
          "detail": "A claim with explicit assumptions."
        },
        {
          "title": "Test formally",
          "detail": "Prove the bounded case or show where it breaks."
        },
        {
          "title": "Log proof",
          "detail": "An annotated proof or counterexample."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Back to the claim",
        "line1": "The statistical reviewer returns the observed population and uncertainty caveats.",
        "line2": "A new population needs its own evidence."
      },
      "lowerBridge": {
        "title": "From claim to test",
        "line1": "The math reviewer supplies assumptions and a counterexample.",
        "line2": "Carry the assumption identifiers with the note."
      },
      "rightZoneTitle": "Stats role",
      "rightSteps": [
        {
          "title": "Check sample",
          "detail": "Pilot counts with a collection note."
        },
        {
          "title": "Estimate rate",
          "detail": "Estimate within the observed population and document its coverage."
        },
        {
          "title": "Log limits",
          "detail": "An estimate with denominator and coverage note."
        }
      ]
    },
    "matrix": {
      "title": "Research inputs and sign-off",
      "summary": "Two ways to test a claim\n\nAn employer can use both kinds of work in one decision memo. Ask who must defend the assumptions and who must justify the sample. Follow a changed number back to the calculation before deciding whether the question needs a narrower claim, a different population or a fresh record.\n\nStart by identifying the obligation to the reader. A mathematical result should state the objects it covers, the assumptions it needs and the reason the conclusion follows. A counterexample refutes a universal claim but does not prove any proposed replacement. A statistical estimate starts with a target population or process. The reviewer needs to know what was observed, how a unit became part of the data and what uncertainty remains after analysis. The American Statistical Association guidance asks practitioners to communicate limitations, assumptions and important sources of error. AAPOR’s transparency standards make survey disclosure concrete. In a proposal or interview, one good test is to show the reviewer what would make you change the claim: a counterexample or missing hypothesis on the mathematical side, different coverage or measurement on the statistical side.\n\nA mathematical job in a research group may prioritize a written argument and time to revise it. An applied team may treat a derivation as one component of a maintained numerical method. Where decisions depend on the output, ask whether the role is responsible for documenting approximation limits and how reviewers handle inputs outside them. Ask to see a public or sanitized example of what success looks like. A role that hands you already chosen equations and asks you to maintain a codebase can still be technical, but it gives you a different kind of judgment to demonstrate later.\n\nPick a public, nonproprietary problem. For a mathematics role, show a precise formulation and a derivation that a second person can follow. Say whether simulations check a conjecture, test a numerical approximation, or supply an example. Where possible, state why the approximation or inference needs an assumption and show the edge case that breaks it. For statistics, show a question whose answer changes depending on which units are counted. Give the source documentation, a short data dictionary, the denominator and how you handle missing records. Include enough context for someone to understand why an alternative measure was discarded. A hiring team can then distinguish coding fluency from ownership of the method. A graph, attractive notebook, or package list is weaker evidence when the reader cannot tell which choices were yours.\n\nA statistical team can inherit fixed collection deadlines or work from data collected by another group. Check whether the role can change an instrument or only analyze the incoming records. If you would own a published figure, ask who is expected to answer for changed definitions, weak coverage and disclosure limits. The public documentation for a Census survey offers an example: the sampling and estimation notes provide a separate layer of evidence from a published distribution. A candidate who enjoys explanation can ask whether the job includes that layer or mainly produces each scheduled table.",
      "roleAColumn": "Math role",
      "roleBColumn": "Stats role",
      "expandButtonLabel": "Show 3 more: Limits, Working tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "A claim with explicit assumptions.",
          "roleB": "Pilot counts with a collection note.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Prove the bounded case or show where it breaks.",
          "roleB": "Estimate within the observed population and document its coverage.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "The review lead approves the conclusion used in the memo.",
          "roleB": "Report release belongs to the designated data steward.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "An annotated proof or counterexample.",
          "roleB": "An estimate with denominator and coverage note.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "One valid example cannot establish a universal claim.",
          "roleB": "Convenience data may miss whole groups.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Working tools",
          "roleA": "Proof notebook and counterexample table",
          "roleB": "Sampling frame, response summary and codebook",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "A university role might combine research and instruction. Ask about teaching load.",
          "roleB": "Government survey work has a collection cycle and documented release deadlines.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A rate survives only in one population",
      "summary": "A workplace analyst wants to use a result from one team in a company-wide memo. The model note and the data note cover different populations.",
      "triggerLabel": "Decision: ",
      "triggerBody": "The counterexample is in the assumption log.",
      "triggerCaveat": "Use simulated aggregates. Treat access to a workbook and permission to circulate its results as separate decisions.",
      "rows": [
        {
          "stage": "First check",
          "roleLabel": "Math role",
          "tone": "roleA",
          "verifiedFacts": "The counterexample is in the assumption log.",
          "openGaps": "The proposed general statement exceeds the tested conditions.",
          "actionAndApproval": "Narrow the statement and name the assumption to verify."
        },
        {
          "stage": "Next reader",
          "roleLabel": "Stats role",
          "tone": "roleB",
          "verifiedFacts": "The numerator and denominator refer to the pilot records.",
          "openGaps": "Nothing establishes that the pilot represents the company.",
          "actionAndApproval": "Put the population in the caption and ask the report owner to approve any wider use."
        }
      ],
      "recoveryAcceptanceTitle": "Close",
      "recoveryAcceptanceCriteria": "Keep one proof note and one population note with separate limits.",
      "defenseLayerNote": "The report owner decides whether a revised caption can be circulated."
    },
    "payAndCerts": {
      "title": "Pay for mathematical and statistical work",
      "summary": "Same survey and statistic allow one national comparison.",
      "salaryHeading": "May 2025 wage rows for 15-2021 and 15-2041",
      "salaryBody": "In U.S. May 2025 BLS OEWS, the annual occupational median is USD 126,710 for Mathematicians (15-2021) and USD 105,650 for Statisticians (15-2041), a difference of USD 21,060. The medians describe surveyed employee jobs. They do not set offers for a specialty or capture self-employed income. The statistician P75 ($141,490) is above the mathematician median ($126,710). OEWS records straight-time gross employee pay and excludes overtime premiums and employer benefit costs.\n\nUSD 69,240 / 88,570 / 126,710 / 157,020 / 195,190 and USD 64,000 / 82,220 / 105,650 / 141,490 / 174,050 are the two national P10/P25/median/P75/P90 sequences. The statistician P75 exceeds the mathematician median. OEWS reflects regular gross wages rather than benefit costs or overtime premiums. The California and New York O*NET statistical wage rows are separate state estimates for statisticians. A state statistician row is useful when comparing a local offer against a national distribution; it does not establish the corresponding mathematician wage.\n\nCompare actual research or analysis appointments by pay band, contract term and allocated time for writing versus production. Ask whether the job owns methodology or primarily prepares reports. For hourly offers, multiply the guaranteed rate by compensated hours on the same calendar basis.",
      "certs": [
        {
          "name": "Federal mathematics and statistics hiring series",
          "officialScope": "OPM applies separate qualification standards to Mathematics (1520), Mathematical Statistics (1529), and Statistics (1530), with education or qualifying combinations specified for these series.",
          "workplaceBoundary": "The federal series is a hiring classification. A private modeling job can ask for a different degree, work sample, or review process.",
          "verificationTips": "Locate the series and grade in the announcement and compare its transcript and experience requirements before applying.",
          "officialLinks": [
            {
              "label": "OPM General Schedule qualification standards",
              "href": "https://www.opm.gov/policy-data-oversight/classification-qualifications/general-schedule-qualification-standards/",
              "note": "See the Mathematics and Statistics occupational series."
            }
          ]
        },
        {
          "name": "ASA voluntary statistical accreditation",
          "officialScope": "The ASA offers graduate and professional accreditation for statisticians. Its professional designation recognizes demonstrated training, applied experience and continuing professional development.",
          "workplaceBoundary": "This designation is voluntary. The employer sets the role’s education requirements and decides who may approve or publish a study.",
          "verificationTips": "Check which level fits your experience and bring an example of how you documented assumptions and obtained review.",
          "officialLinks": [
            {
              "label": "American Statistical Association accreditation",
              "href": "https://www.amstat.org/your-career/accreditation",
              "note": "See the PStat and GStat accreditation tracks."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Proof or estimate? pay prompts",
      "interviewChecklistQuestions": [
        {
          "label": "Math role",
          "question": "What part of this compensation is tied to senior research duties?"
        },
        {
          "label": "Stats role",
          "question": "How much of the job sits in survey design versus recurring reporting?"
        }
      ]
    },
    "checklist": {
      "title": "Check the research remit",
      "summary": "Compare the written work product before comparing degree titles.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "State scope",
          "summary": "Write a counterexample with the failed assumption labeled. For example, a quantitative model for an operations team may need a test of which assumptions survive a change in scale, a clear description of what the model predicts and one counterexample that has a practical effect. An academic reader may turn the same issue into a missing condition in a proof. A public-sector statistics reader will look for the reporting population, release definitions and a replicable estimate. Ask which reviewer this role must persuade and what tool or documentation they actually read.",
          "interviewQuestions": [
            "Which assumptions must a new hire defend in writing?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Check sample",
          "summary": "Compare the selection rule to the stated population.",
          "interviewQuestions": [
            "Do I design the sample, analyze the responses, or both?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Test formally",
          "summary": "Ask how much time is set aside for proof, modeling and peer review.",
          "interviewQuestions": [
            "How is a proof or model checked before adoption?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Estimate rate",
          "summary": "Ask how access approvals and recurring reporting deadlines are managed.",
          "interviewQuestions": [
            "Who can approve datasets and publication?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Which deliverable would you prefer to defend at review?"
      ],
      "crossTrackNote": "Bring a proof note and a sample-coverage note to compare how you work.",
      "offlinePrintHint": "Keep only aggregate practice data in the portfolio."
    },
    "desktopExercise": {
      "sectionTitle": "Desk file R4: exact versus observed",
      "summary": "A simulated claims desk holds one exact rule and one observed rate.",
      "publicLinks": [
        {
          "label": "ACS methodology and population",
          "href": "https://www.census.gov/programs-surveys/acs/methodology.html",
          "note": "Context for population labels. R4 is a practice file."
        },
        {
          "href": "https://www.census.gov/programs-surveys/acs/methodology/design-and-methodology.html",
          "label": "U.S. Census ACS sample design and methodology",
          "note": "Chapters 4 and 15 give examples of sample design and nonsampling error. The invited staff in R4 are simulated and unrelated to ACS."
        },
        {
          "label": "Google OR-Tools: assignment with task sizes",
          "href": "https://developers.google.com/optimization/assignment/assignment_cp",
          "note": "Published task-assignment and capacity example. The acceptance record is a simulation."
        }
      ],
      "factSummary": "R4-A, routing model acceptance: any batch of n indivisible packages can be split equally between two sorting lines with no leftover. Test records contain batches of 4 and 5. Both lines have capacity for these checks. R4-B: 30 of 40 invited pilot staff replied; 18 replies favored the change. Company-wide selection and nonresponse are unverified.\n\nFor R4, the desk may suggest wording. Only the report owner can approve the memo. Use replies as the denominator for the observed preference.\n\nFor the proof note, use the test cards as counterexamples or checks, then state which property makes the written condition work. For the data note, make separate boxes for people invited, people who replied and people who favored the change. Report one uncertainty that could still change a company-wide interpretation.\n\nKeep a compact test log for the written claim. Record an input, resulting value and whether the claim holds there. A failed check is enough to reject the universal claim. A corrected condition, by contrast, needs a reason it works for all allowed inputs. In the survey log, record three different groups: invited, returned and supportive. Include the denominator next to the rate. Report what respondents said separately from the question of who was reachable. Leave the result pending until reviewed by the report owner.",
      "taskA": {
        "title": "Track A: write a bounded claim",
        "instruction": "Use the five-package card to give a counterexample and a corrected bounded claim. Submit the amended claim to the report owner."
      },
      "taskB": {
        "title": "Track B: separate the two rates",
        "instruction": "Report the response rate, observed preference and one unresolved limit. Submit the amended wording to the report owner."
      },
      "rubricTitle": "Score",
      "rubricPassRule": "Choose one track. Meet the common criterion and the checks marked for that track.",
      "rubricItems": [
        "A: A counterexample refutes the all-integers claim.",
        "A: State the even-integer restriction.",
        "B: Use invitees for response and respondents for observed preference.",
        "Common: Submit to the report owner and state what the record does not establish."
      ],
      "sampleAnswerA": "A five-package batch refutes the rule: two equal whole-number loads cannot sum to five. With sufficient capacity, an even load can be divided into two integer halves. Record the failed five-package check, keep the narrower rule in the proposed version and send it to the report owner for approval. Check card: four packages split 2 and 2.",
      "sampleAnswerB": "30/40=75% replied and 18/30=60% of respondents favored it. Pilot selection and nonresponse are unknown, so company-wide support remains open. Send to the report owner.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk file: ",
      "sampleAnswerALabel": "Sample A: ",
      "sampleAnswerBLabel": "Sample B: ",
      "rubricHeading": "Check the shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Four ways to show your reasoning",
      "summary": "Try short work samples tied to the two review steps.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Explore the career comparison library · proof and estimation",
          "description": "Open the comparison library to find other role pairs connected to proof and estimation.",
          "purposeHint": "Use it when you have another pair of career options to evaluate.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Record next steps in your career worksheet · proof and estimation",
          "description": "Use the career worksheet to save questions about proof and estimation, skills to try and job conditions to check.",
          "purposeHint": "Use when you want a written follow-through for upcoming interviews. Refer to a proof or survey report when choosing this step.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Take the Holland career interest assessment · proof and estimation",
          "description": "Explore which activities around proof and estimation you might prefer with the 60-item Holland assessment.",
          "purposeHint": "Use to compare work interests before researching requirements.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Explore work style with Career94 · proof and estimation",
          "description": "Use Career94 to reflect on the work rhythm and collaboration you would prefer in proof and estimation.",
          "purposeHint": "Use it to compare how the jobs might fit the way you work.",
          "ctaLabel": "Take Career94",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Math role",
          "href": "/en/career/jobs/mathematicians"
        },
        {
          "label": "Stats role",
          "href": "/en/career/jobs/statisticians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "Why do the original short codes match while the displayed interests differ?",
        "answer": "The source uses the abbreviated IC code for both. The site ranks the full interest profiles as ICA and ICR. The contrast is proving a statement with stated conditions versus estimating one from data."
      },
      {
        "id": "question-2",
        "question": "How do I compare research and statistics offers?",
        "answer": "For the same city and level, compare guaranteed salary plus documented incentive pay across the same period, then check paid hours and teaching or reporting load. Ask whether pay grade reflects method ownership and review. A job that only refreshes dashboards will build different evidence from one that designs the sample. Put guaranteed appointment months, salary, project awards and publication time on separate lines. For one role, check whether formal reasoning, error checks and model review are credited in the written grade. For the other, ask how study design, reproducible analysis and review count. If the position amounts to running established scripts without seeing assumptions or review, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-3",
        "question": "Can a proof replace a survey?",
        "answer": "A proof can establish a property of a stated model. A survey addresses a population defined by the data collection."
      },
      {
        "id": "question-4",
        "question": "What should a portfolio show?",
        "answer": "Bring a short conditions-and-proof note or an estimate with a population definition and the limits of the data.\n\nAn applied mathematics sample can include a note for another researcher who will reuse the model. State where the numerical method is reliable, and show what changes if an input assumption is violated. For a statistics opening, include enough information to verify the estimate with the data actually available. A team might use a survey instrument, a versioned analysis notebook or a table with footnotes. The tool is secondary to the question the reviewer can answer: how do I know this mathematical result follows, or how do I know this estimate describes the stated population?"
      },
      {
        "id": "question-5",
        "question": "Where should I check entry requirements?",
        "answer": "BLS lists a master’s degree as typical for entry to mathematics and statistics. Research and academic roles may ask for more education; some government posts list distinct degree and coursework requirements. Check the relevant posting."
      },
      {
        "id": "question-6",
        "question": "Can a calculation notebook check all of the reasoning?",
        "answer": "It can check arithmetic, rerun an estimate or reveal a counterexample. A person still documents the assumptions, intended population and which conclusion is publishable."
      },
      {
        "id": "career-decision-3",
        "question": "Will both kinds of jobs let me spend most of my time on technical work?",
        "answer": "Read the deliverable and the deadlines attached to it. A research team may need a proof sketch to withstand seminar questions, a derivation to guide engineering design, or a prototype that checks an approximation. A statistics team may support recurring survey rounds, product measurement, or evaluation and may spend substantial time reconciling definitions before any model is fit. Either job can include meetings, writing and maintenance. Ask who chooses new questions, what deliverable is expected in the first month, which results another team relies on and whether the code or report also has to be maintained after handoff. If the interview cannot identify an artifact you would own, treat the technical depth as an open hiring question."
      },
      {
        "id": "career-decision-4",
        "question": "How do I compare a theoretical job, a government statistician opening and an industry analysis offer?",
        "answer": "Compare the actual conditions before treating a national occupation median as a target. A university appointment may allocate formal research time and teaching duties. A government announcement may specify a grade or work location. An industry offer may use a base and a bonus plan with a different review calendar. Read the posting or contract for the first independent deliverable, time expected for technical work, publication or disclosure restrictions and mentorship. Put guaranteed annual pay next to relocation, travel or training costs and separate any variable award. On a fixed-term appointment, count the months the contract guarantees instead of assuming it renews. Then ask whether the next role values the specific work you would deliver in this one."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Research methods and authority",
        "links": [
          {
            "label": "ACS methodology and population",
            "href": "https://www.census.gov/programs-surveys/acs/methodology.html",
            "note": "Context for population labels. R4 is a practice file."
          },
          {
            "label": "BLS entry and work settings",
            "href": "https://www.bls.gov/ooh/math/mathematicians-and-statisticians.htm",
            "note": "Shared profile describes different training paths."
          },
          {
            "label": "Department of Energy research opening",
            "href": "https://content.govdelivery.com/accounts/USDOEOS/bulletins/430b469",
            "note": "Senior recruitment example, not a universal hiring rule."
          },
          {
            "label": "NIST statistical handbook",
            "href": "https://www.itl.nist.gov/div898/handbook/",
            "note": "Methods reference for statistical work."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 wage rows for 15-2021 and 15-2041",
        "links": [
          {
            "label": "Mathematicians, 15-2021 wage profile",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=150000&measure=13&occupation=152021&year=2025",
            "note": "May 2025 U.S. median."
          },
          {
            "label": "Statisticians, 15-2041 occupation detail",
            "href": "https://www.onetonline.org/link/localwages/15-2041.00",
            "note": "Same survey and month."
          }
        ]
      },
      {
        "id": "worksheet-reference",
        "title": "Public reference for the exercise",
        "links": [
          {
            "href": "https://www.census.gov/programs-surveys/acs/methodology/design-and-methodology.html",
            "label": "U.S. Census ACS sample design and methodology",
            "note": "Chapters 4 and 15 give examples of sample design and nonsampling error. The invited staff in R4 are simulated and unrelated to ACS."
          }
        ]
      },
      {
        "id": "practice-and-scope-sources",
        "title": "Work samples and professional scope",
        "links": [
          {
            "label": "ASA Ethical Guidelines for Statistical Practice",
            "href": "https://www.amstat.org/your-career/ethical-guidelines-for-statistical-practice",
            "note": "See transparency, communication of limitations and responsibilities to data subjects."
          },
          {
            "label": "AAPOR Transparency Initiative",
            "href": "https://aapor.org/standards-and-ethics/transparency-initiative/",
            "note": "Method and coverage disclosure for survey results."
          }
        ]
      },
      {
        "id": "statistics-state-wage-rows",
        "title": "State estimates for statisticians",
        "links": [
          {
            "label": "California statisticians wage row",
            "href": "https://www.onetonline.org/link/localwages/15-2041.00?st=CA",
            "note": "State BLS wage estimates republished in the O*NET occupational wage profile."
          },
          {
            "label": "New York statisticians wage row",
            "href": "https://www.onetonline.org/link/localwages/15-2041.00?st=NY",
            "note": "State BLS wage estimates republished in the O*NET occupational wage profile."
          }
        ]
      }
    ]
  },
  {
    "pairId": "mathematicians-vs-statisticians",
    "locale": "zh-TW",
    "title": "數學研究員 vs 統計師：命題與抽樣怎麼選",
    "description": "數學研究重在提出、檢驗和證明命題。統計工作重在釐清資料涵蓋誰，估計後說明偏差。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "研究小組要知道模型在哪一種條件下才成立，調查團隊要說明為何同份資料會出現兩個比率。數學研究重推導及條件，統計工作重估計對象、資料與限制。先從能具體交出的成果選方向。",
      "roleA": {
        "badgeTitle": "數學研究員",
        "riasecLabel": "何倫 前三維 ICA · 檔案碼 IC",
        "aliases": "數學線",
        "keywords": "假設、證明、反例"
      },
      "roleB": {
        "badgeTitle": "統計師",
        "riasecLabel": "何倫 前三維 ICR · 檔案碼 IC",
        "aliases": "統計線",
        "keywords": "抽樣、估計、複核"
      },
      "interviewBoundaryTitle": "命題與抽樣怎麼選",
      "interviewBoundaryQuestions": [
        "徵才要的是理論、教學，還是建模專案？",
        "職缺負責問卷設計，還是後續資料處理？",
        "你想多花時間找反例，還是整理抽樣的限制？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IC 與 IC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "研究備註交到資料端",
      "summary": "一份試辦結論先核邏輯，再核代表性",
      "ariaLabel": "數學線 / 統計線",
      "leftZoneTitle": "數學線",
      "leftSteps": [
        {
          "title": "寫限定",
          "detail": "問題與可使用的前提。"
        },
        {
          "title": "查反例",
          "detail": "界定命題，必要時用反例縮限。"
        },
        {
          "title": "交短稿",
          "detail": "整理過的論證頁。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "核資料能支持的說法",
        "line1": "回填回覆者範圍與不確定性。",
        "line2": "有新對象便另找資料。"
      },
      "lowerBridge": {
        "title": "核命題的適用條件",
        "line1": "標記可重做的論證與條件。",
        "line2": "交給統計線時保留限定語。"
      },
      "rightZoneTitle": "統計線",
      "rightSteps": [
        {
          "title": "查邀請",
          "detail": "試辦回覆摘要與納入說明。"
        },
        {
          "title": "分分母",
          "detail": "算出觀察到的比率，列出偏差來源。"
        },
        {
          "title": "註涵蓋",
          "detail": "含分母及涵蓋對象的摘要。"
        }
      ]
    },
    "matrix": {
      "title": "兩種研究的交件",
      "summary": "研究備註交到資料端\n\n應徵時可請對方說明最近一份有修正的公開成果。數學端追的是原假設如何改、反例會使哪個結論不再成立；統計端追樣本框、資料定義和有無可覆核的分母。若兩邊都寫報告，再問誰對說法負責、誰能核准對外使用，便能分出下一步要練證明、調查還是結果說明。\n\n數學工作先定義對象、條件及欲證明的結論。遇到反例時，要指出失效的是哪個結論或假設；若改寫條件，就要說明改寫後為何對範圍內所有情形都成立。統計工作從欲了解的人群出發，寫清誰有機會被抽到、哪些個案實際提供資料、缺漏怎麼處理。對外說明時，再把結果限制和檢核方式交代給讀者。兩種職缺都可能用程式，但數學模擬是否足以支持猜想、統計資料是否足以描述目標人群，各需要不同判斷。找到兩份作品的審稿重點，可以幫你決定想走哪一類工作。\n\n在數學研究職缺，工作可能包含讀文獻、定義問題、整理論證和接受同行追問。應用數學職缺則可能把既有模型變成可檢查的工具，遇到輸入超出假設時要說明結果為何不能直接使用。招募內容都可能只寫研究與建模。看專案進度前，要能找到誰核推導、誰要結果以及哪一種文件必須維護。有時工作自由度高但會承擔多輪返修，有時有明確交件日卻只負責其中一個模組。問清楚哪一種比較符合自己對研究時間的期待。\n\n選一份不含個資的公開材料。數學方向可用一個界線明確的推導，列前提、推理、反例和哪一段值得做數值檢查。若要展示數值方法，附上可以反覆核對的例子，說明計算結果支援了什麼判斷。統計方向可取主計總處的公開調查表，先寫報告期、單位與抽樣範圍，再選一個讀者常誤解的指標，試著把分母和限制寫進圖說。讓別人能從你的結論回到表格或方法，會比只放一張視覺化更能看出你能獨立做到哪一步。\n\n主計總處的人力資源調查可作公開的材料來源。看統計編製方法時，先查調查涵蓋哪些人、多久一次和分母如何定義。機關、學校或企業的統計工作會有不同的調查和使用目的，不能直接套用政府調查的設計。履歷可以列出你曾整理的對象、時間與列的資料，說明誰會依這個數值安排下一步。若用人端希望你獨立回覆查詢，就要確認你能否看到定義與來源及有無人協助覆核，而不只是能從儀表板匯出結果。\n\n中央研究院的兩份徵才說明可做臺北研究職的對照。數學研究所 2026 年徵才列出研究員及數學博士後的不同聘期，並看研究成果與發展潛力。統計科學研究所的陳君厚團隊公告則明列統計或資料科學研究、研究成果報告以及 R、Python 等工具能力。到了面談，先問數學研究是否以獨立論證與發表為主，或統計任務是否須交分析程式、成果報告與供團隊複核的資料說明。兩份樣本的職級與聘任條件應各自查，避免拿一個研究所的聘期或給付代表整體職類。",
      "roleAColumn": "數學線",
      "roleBColumn": "統計線",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "問題與可使用的前提。",
          "roleB": "試辦回覆摘要與納入說明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "界定命題，必要時用反例縮限。",
          "roleB": "算出觀察到的比率，列出偏差來源。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "採用範圍由研究團隊複核。",
          "roleB": "有權窗口確認欄位用途。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "整理過的論證頁。",
          "roleB": "含分母及涵蓋對象的摘要。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "把個案當通則。",
          "roleB": "遺漏未回覆群體。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作原始工具",
          "roleA": "證明筆記和反例表",
          "roleB": "抽樣架構、回覆摘要與欄位說明",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作樣態",
          "roleA": "學研職務查教學、研究及專案敘薪。",
          "roleB": "調查工作留意蒐集時程與發布複核。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一份試辦報告要改標題",
      "summary": "試辦案的摘要準備送主管，命題寫得太廣，回覆資料也只來自試辦組。",
      "triggerLabel": "何時停下：",
      "triggerBody": "假設限定在內部試辦。",
      "triggerCaveat": "只用彙整資料。研究助理可交摘要草稿，對外使用另依授權。",
      "rows": [
        {
          "stage": "第一手",
          "roleLabel": "數學線",
          "tone": "roleA",
          "verifiedFacts": "假設限定在內部試辦。",
          "openGaps": "命題原句用了所有整數。",
          "actionAndApproval": "附反例與條件限制。"
        },
        {
          "stage": "下一手",
          "roleLabel": "統計線",
          "tone": "roleB",
          "verifiedFacts": "出席與支持的人數有彙總。",
          "openGaps": "未回覆者的意見無法由此判斷。",
          "actionAndApproval": "把分母、適用對象寫在圖說。"
        }
      ],
      "recoveryAcceptanceTitle": "交接標準",
      "recoveryAcceptanceCriteria": "同一個摘要附上命題條件與問卷涵蓋對象。",
      "defenseLayerNote": "草稿交報告窗口，由有權人核定。"
    },
    "payAndCerts": {
      "title": "數學與統計職涯的待遇",
      "summary": "有統計及精算職類，缺可配對的數學研究員獨立列。",
      "salaryHeading": "統計與精算職類調查列",
      "salaryBody": "臺灣勞動部職類別薪資調查表 3 的統計及精算專業人員，民國 114 年 7 月經常性薪資平均為新臺幣 80,937 元，113 年全年薪資所得平均約 128.9 萬元。\n\n表 15 研究發展服務業同職類為 62,044 元與 73.8 萬元。職類與行業切法各自有範圍，均含統計以外的人員，數學研究員缺可配對的職業數。\n\n先對齊地區、職等、聘期、年資採計與有薪工時，再比書面保證年額。大學研究職另核結案、兼課及成果維護，企業統計職查報表覆核、更新時點和臨時排班。續聘與獎勵未寫入合約時先分列。",
      "certs": [
        {
          "name": "個人資料使用範圍",
          "officialScope": "個人資料利用按適用法規核定目的、欄位及存取權限。",
          "workplaceBoundary": "識別資料使用依目的及授權。",
          "verificationTips": "公務統計任用另依機關當期簡章核對。",
          "officialLinks": [
            {
              "label": "全國法規資料庫個資法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021",
              "note": "工作紀錄使用的法源。"
            }
          ]
        },
        {
          "name": "大學數學教研的系所甄聘",
          "officialScope": "臺大數學系暨應用數學科學研究所公布專任教師徵聘，並有系所教師評審作業規定。",
          "workplaceBoundary": "大學教研職缺由校方依職缺及評審程序辦理。企業或調查單位若徵統計人員，則核對職缺資格與實際資料權限。",
          "verificationTips": "準備可說明個人貢獻的研究材料，確認職缺是否同時要求教學能力。",
          "officialLinks": [
            {
              "label": "臺大數學系專任教師徵聘",
              "href": "https://www.math.ntu.edu.tw/hiring",
              "note": "檢視本系與應數所職缺條件；以公告當期要求為準。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "命題與抽樣怎麼選 待遇提問",
      "interviewChecklistQuestions": [
        {
          "label": "數學線",
          "question": "聘用條件採學研薪級還是專案敘薪？"
        },
        {
          "label": "統計線",
          "question": "這份數字屬哪種職類、行業和受僱身分？"
        }
      ]
    },
    "checklist": {
      "title": "研究訓練和任用要看什麼",
      "summary": "以交件形式和團隊分工挑職缺。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "寫限定",
          "summary": "核對每結論的前提。 把可以驗證的例子與尚待證明的結論分開。在講解模型時交代變項的範圍及成立條件，遇到例外可回到最初的定義。",
          "interviewQuestions": [
            "徵才要的是理論、教學，還是建模專案？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查邀請",
          "summary": "用一張涵蓋表核對母體。",
          "interviewQuestions": [
            "職缺負責問卷設計，還是後續資料處理？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "查反例",
          "summary": "查敘薪方式與研究成果要求。",
          "interviewQuestions": [
            "研究成果須經誰複核才能採用？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "分分母",
          "summary": "查資料納入標準、發表週期與授權。",
          "interviewQuestions": [
            "能否接觸個別紀錄，誰核可對外發布？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你想多花時間找反例，還是整理抽樣的限制？"
      ],
      "crossTrackNote": "可以帶兩份匿名作品看主管如何回饋。",
      "offlinePrintHint": "僅留模擬或許可資料。"
    },
    "desktopExercise": {
      "sectionTitle": "桌面題：限定一則研究摘要",
      "summary": "一份模擬內部摘要有兩處要改。",
      "publicLinks": [
        {
          "label": "數學學研方向",
          "href": "https://www.nstc.gov.tw/folksonomy/detail/a3d54af6-1504-4375-88ae-aa51e873df03?l=ch",
          "note": "臺灣學研脈絡，試做採模擬資料。"
        },
        {
          "href": "https://www2.ios.sinica.edu.tw/sc/cht/download-tscs20.pdf",
          "label": "中研院｜臺灣社會變遷調查的完訪率",
          "note": "調查執行的訪問結果統計區分抽出樣本和完訪，R4 使用不同的模擬員工母體。"
        },
        {
          "label": "Google OR-Tools: assignment with task sizes",
          "href": "https://developers.google.com/optimization/assignment/assignment_cp",
          "note": "公開的任務分派與容量範例；試做紀錄為紙上模擬。"
        }
      ],
      "factSummary": "R4 甲為分揀規則驗收：「任一批 n 件貨都能分成兩條線相同件數，不拆件，也沒有尾件」。本次試單為 4 件與 5 件，兩線皆可容納。乙有 40 名試辦組受邀、30 人回覆、18 人同意。沒有全公司抽樣或未回覆意見。\n\n甲依題面舉證。乙分別用受邀和回覆人數為分母。對外版本由報告窗口核定。\n\n甲線把原句、適用條件、反例的取值及結果分開填，備註需要改動的字眼。乙線分開 40 位受邀者及其中 30 位回覆者兩個分母，不把未回覆者一律歸為不同意。將兩個百分比註記在各自的欄位，再把適用對象交報告窗口。\n\n模擬審閱單分命題與調查兩張。命題單寫一個反例的輸入、輸出與違反原句的地方，接著給更窄的條件並解釋為何成立。可以再列一個檢查例，不能只因通過一例便當作完整證明。調查單分受邀、回覆及支持三群，不自行將未答者列成反對。題面沒有抽樣架構、分組代表性或未回覆者意見。交件清楚列已知分母、能描述的人及待補抽樣紀錄，交報告權責人確認後再使用。\n\n交件的欄位請寫計數來源、分母與讀值限制。整份資料只供本次紙上練習，不能用來推算其他人群。",
      "taskA": {
        "title": "甲線 · 反例與成立條件",
        "instruction": "用五件卡寫反例和可成立的限制，交報告負責人。"
      },
      "taskB": {
        "title": "乙線 · 回覆率與支持率",
        "instruction": "寫回覆率、回覆者同意比率與一項待查，交報告負責人。"
      },
      "rubricTitle": "評分",
      "rubricPassRule": "任選一軌。符合共用項及所選軌的檢核項目，缺資料便保留待查。",
      "rubricItems": [
        "甲線：反例可反駁原來的命題。",
        "甲線：列出偶整數條件。",
        "乙線：區分受邀與回覆者兩個分母。",
        "共用：寫出限制並交報告窗口。"
      ],
      "sampleAnswerA": "5 件不能完整等分兩線，至少一線多一件，推翻原全稱規則。限兩線容量足夠且件數為偶數時，可各收一半，因偶數是二的整數倍。保留未通過的試單及原版，改寫交報告權責人核可。 對照一列：四件可各分兩件。",
      "sampleAnswerB": "30/40=75% 回覆，18/30=60% 的回覆者同意。試用者如何選出、未回覆者意見皆未知，全公司意見待查，對外前交報告窗口。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "桌面題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "留存兩種複核憑據",
      "summary": "把複核前後的差別留在樣本作品。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "回職務對照目錄 · 推導與估計",
          "description": "到固定職務對照目錄，再找與推導與估計相近的工作。",
          "purposeHint": "想再看一組任用條件及交件差別時打開。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "用職涯工作單記下面談問題 · 推導與估計",
          "description": "把推導與估計的興趣、想核的條件及下一步記到職涯工作單。",
          "purposeHint": "已讀完對照，想把待查項留起來時使用。 可先想想證明與調查報告再使用。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "做何倫職業興趣測驗 · 推導與估計",
          "description": "透過何倫 60 題測驗探索與推導與估計有關的活動偏好。",
          "purposeHint": "想看興趣線索時使用，任用條件仍另核。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "做 Career94 職涯規劃與工作風格測驗 · 推導與估計",
          "description": "用 Career94 了解自己在推導與估計一類工作中偏好的節奏、環境與合作方式。",
          "purposeHint": "要一起考量長期工作方式與聘用條件時使用。",
          "ctaLabel": "做 Career94",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "數學線",
          "href": "/zh-TW/career/jobs/mathematicians"
        },
        {
          "label": "統計線",
          "href": "/zh-TW/career/jobs/statisticians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "兩個 IC 怎麼做職涯選擇？",
        "answer": "比較你較願意處理命題和反例，或抽樣、偏差和資料說明。"
      },
      {
        "id": "question-2",
        "question": "數學教研與統計職缺待遇怎麼比？",
        "answer": "同縣市同職等對照底薪、授課鐘點或專案獎金及實際計薪時數。問職等是否採計獨立論證、抽樣設計或發表責任。若只維護既有報表，確認能否參與資料定義和方法複核。 把固定聘期、研究津貼、專案款及發表時間分開。依兩個職務實際責任，核對推導和數值驗證的複核責任、調查設計、程式複算與統計審查是否進職等及調薪條件。只代跑既有程式而無法接觸假設或審查的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-3",
        "question": "公務統計與一般職缺怎麼分？",
        "answer": "依機關當期類科任用條件核對，一般職缺看該團隊列出的工作與資格。"
      },
      {
        "id": "question-4",
        "question": "面談要問資料權限嗎？",
        "answer": "可以問用途、取用核可、發布複核和留存範圍。"
      },
      {
        "id": "question-5",
        "question": "作品集中最少呈現什麼？",
        "answer": "寫出一頁有前提的論證，或一頁有母體和分母的資料摘要。\n\n實際拿到職務說明可從產出名稱追查工作內容。從事模型研究時核論證、數值測試與軟體維護各占多少；統計分析則核能否參與題目設計、資料整理及發表方法。若需共同送件，先查誰覆核以及你的報告可否保留。"
      },
      {
        "id": "question-6",
        "question": "計算工具可代替研究判斷嗎？",
        "answer": "工具可重算或提示一個反例，研究人員仍須查論證前提、資料涵蓋範圍和發布權限。"
      },
      {
        "id": "career-decision-3",
        "question": "兩個職稱都會用模型，怎麼看工作會落在哪個環節？",
        "answer": "拿工作交件順序來比。數學建模職缺可能先寫問題、做推導、交模型和可核查條件；統計分析先清對象、拿資料、核抽樣或缺漏，再交估計與說明。有些金融與科技團隊把其中幾步拆給不同職等，有些研究單位由同一人負責從設計到發表。面談可問模型由誰提出、誰會拿它做決定、交件以後還有無修改責任。別把「具博士佳」想成日常工作一定包含提出新定理，也別把例行表想成完全沒有方法責任。先用實際成果和覆核方式判斷。\n\n有人先從研究助理或資料處理做起，另外有人一開始就要設計分析。面談時請對方提出第一個可獨立完成的交件與一個需由資深人員核可的交件，再看可投入的培訓或回饋時間是否寫得清楚。職稱與待遇可按同縣市、同工時、同年資層次比較。研習或研究聘期要列出給付期限，跨院校工作另核通勤、交通支出和保險等當期條款。若比較的是兩個職類表的平均，只把資料當成職場背景。"
      },
      {
        "id": "career-decision-4",
        "question": "研究約聘、機關統計職缺、企業分析職缺怎麼合併比較？",
        "answer": "各自列出多久才開始給付、每年保證發薪月數、研究或教學時數及職等調整依據。研究經費支持的聘期與機關正式或約聘的給付條件，應以文件上的期間和續聘程序為準。企業職缺則可拆固定薪、績效、教育訓練和專案收入。再問你能否保留經許可的作品說明，用於下次求職；完全不能對外說明的工作，較難轉成作品集。最後把平常要維護的資料、圖表或模型列出，評估長期對研究深度及工作節奏的影響。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "研究職務與勞動統計",
        "links": [
          {
            "label": "數學學研方向",
            "href": "https://www.nstc.gov.tw/folksonomy/detail/a3d54af6-1504-4375-88ae-aa51e873df03?l=ch",
            "note": "臺灣學研脈絡，試做採模擬資料。"
          },
          {
            "label": "職類薪資調查彙編",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "對照職類、資料期間。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "統計與精算職類調查列",
        "links": [
          {
            "label": "表 3 統計及精算專業人員",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "職類調查全體。"
          },
          {
            "label": "表 15 研發服務業列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "同職類的行業切片。"
          }
        ]
      },
      {
        "id": "worksheet-reference",
        "title": "試做參考原件",
        "links": [
          {
            "href": "https://www.census.gov/programs-surveys/acs/methodology/design-and-methodology.html",
            "label": "美國人口普查局抽樣與回覆方法",
            "note": "第 4、15 章提供抽樣與回覆誤差的背景。R4 模擬員工資料和 ACS 無關。"
          }
        ]
      },
      {
        "id": "market-practice-sources",
        "title": "可回查的工作原文",
        "links": [
          {
            "label": "主計總處｜人力資源調查統計編製方法",
            "href": "https://www.dgbas.gov.tw/public/data/41124135112j204gci5.pdf",
            "note": "核調查對象、定義與抽樣設計。"
          }
        ]
      },
      {
        "id": "local-employer-records",
        "title": "同市場的職缺原件",
        "links": [
          {
            "label": "中研院數學研究所 2026 年徵才公告",
            "href": "https://www.tms.org.tw/tw/modules/info/article.php?storyid=334",
            "note": "中華民國數學會刊載數學所署名公告，附原始徵才文件。"
          },
          {
            "label": "中研院統計科學研究所具名研究人員招募",
            "href": "https://www.stat.sinica.edu.tw/cht/index.php?act=announcement_recruit&code=view&dataid=59",
            "note": "工作內容列統計或資料科學研究及成果報告，應徵條件列 R、Python 或其他相關軟體。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "interpreters-and-translators-vs-proofreaders-and-copy-markers",
    "locale": "zh",
    "title": "口译与笔译人员 vs 校对员与校样标注员：看原意还是看版样",
    "description": "同一份双语指引进印厂前，译员查原意有没有走样，校对岗查批准稿的门号有没有排错。两岗都重细节，拿来比对的原件不同。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "主办方刚改了集合地点，口译或笔译人员必须查哪份指示有效，校对人员须核正在排版的页是否忠于批准稿。前一份交件把信息转换到新语言，后一份让制作端准确找到已批准的文字和待修差异。",
      "roleA": {
        "badgeTitle": "口译与笔译人员",
        "riasecLabel": "霍兰德 前三维 CAS",
        "aliases": "译员",
        "keywords": "术语、语向、口译"
      },
      "roleB": {
        "badgeTitle": "校对员与校样标注员",
        "riasecLabel": "霍兰德 前三维 CAI · 档案码 CA",
        "aliases": "校样岗",
        "keywords": "校样、版面、改样单"
      },
      "interviewBoundaryTitle": "看原意还是看版样",
      "interviewBoundaryQuestions": [
        "职位提供术语表及原始记录吗？",
        "校样优先按文字稿还是体例表？",
        "你更想解释译法，还是逐页查找排版差异？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CAS 与 CA。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "来宾指引交接链",
      "summary": "同一张指引用两种记录顺序交接",
      "ariaLabel": "译员 / 校样岗",
      "leftZoneTitle": "译员",
      "leftSteps": [
        {
          "title": "读来源",
          "detail": "现场话语或正式原稿。"
        },
        {
          "title": "核译意",
          "detail": "转述含义并标注待核来源。"
        },
        {
          "title": "交疑问",
          "detail": "带版本和疑问的译稿。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "变更回执给编辑",
        "line1": "校对岗用批准版定位数字。",
        "line2": "有版本争议先提请核准。"
      },
      "lowerBridge": {
        "title": "术语在排版前定",
        "line1": "译员随稿交双方文件里的冲突点。",
        "line2": "保留两处原文位置。"
      },
      "rightZoneTitle": "校样岗",
      "rightSteps": [
        {
          "title": "看批准稿",
          "detail": "获批稿、版样以及体例表。"
        },
        {
          "title": "钉位置",
          "detail": "逐行比对，复核改样。"
        },
        {
          "title": "复校样",
          "detail": "带页行定位的改样单。"
        }
      ]
    },
    "matrix": {
      "title": "译员和校样岗各看什么",
      "summary": "来宾指引交接链\n\n工作示例可以用整页自行编写的练习稿。译员选一句与语域或来宾动线有关的源句，保留旧定稿和可讨论的选项；校对端在版样上标出字形、页行位置和批准原文，回版后再核。两个成果都要留下手头版本与尚无答复的问题。\n\n同一项目里还可能有编辑和制作协调。面谈可问查到术语冲突后谁答复，译员接触哪种刊发材料，校对员是否只核标点还是会接再版和数字复核。样张只有最后效果时难判断你负责的工序；保留一个经过允许的版本差异与复核依据，作品能够说明得更清楚。\n\n可以把语言判断作为共同起点，再分别证明现场表达和版样核对。口译要在说话持续进行时保留信息，并听出话者需要澄清的称谓、数字和专有名词。笔译可以管理术语、依据原稿判断何时暂停交付；校对则要按核定版本标出字词、数字、页码和版式的差异。出版专业资格与责任校对要求只适用相应出版制度和岗位，不能由任何双语岗位的经验代替。拿招聘要求时，确认对方是在招会议口译、技术笔译、责任编辑助理还是版样校对。每种岗位试做要求不同：会议看即时交接，笔译看可追溯的译稿，校对看标记是否容易复核。\n\n口译正式开始前，要理解议题、讲者和听众。会议、陪同或专业服务有不同的表达习惯。真正的工作可能包括读文件、与组织者核专业词或等待开始，也可能包括现场加时和交通。遇到同时有书面资料的任务，请对方说明口译和后续翻译稿是否分别交付。笔译职位则常用查词依据、版本和来回沟通控制难度。别只看现场时段或计费字数，去问任务安排能不能留出准备和复核的时间。有人喜欢现场反馈，也有人需要稳定的材料和有节奏的审阅。",
      "roleAColumn": "译员",
      "roleBColumn": "校样岗",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "现场话语或正式原稿。",
          "roleB": "获批稿、版样以及体例表。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "转述含义并标注待核来源。",
          "roleB": "逐行比对，复核改样。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "项目编辑确认互相冲突的原始事实。",
          "roleB": "文字实质变更和放行由责任编辑把关。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "带版本和疑问的译稿。",
          "roleB": "带页行定位的改样单。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "流畅表述会掩盖原稿冲突。",
          "roleB": "排版错字可能看起来像刻意修订。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "典型工作材料",
          "roleA": "术语库、双语对照和源文疑问单",
          "roleB": "样张、修订记录和出版体例",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "岗位实际场景",
          "roleA": "口译工作分现场时段、候场和准备。",
          "roleB": "校样工作在定稿和出片间留复核时间。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "排版时门号变了",
      "summary": "一份模拟来宾指引有两道审查。",
      "triggerLabel": "触发条件：",
      "triggerBody": "正式记录有原始门号。",
      "triggerCaveat": "模拟项目由源文件编辑裁定并批准放行。",
      "rows": [
        {
          "stage": "先验材料",
          "roleLabel": "译员",
          "tone": "roleA",
          "verifiedFacts": "正式记录有原始门号。",
          "openGaps": "便笺是否授权未确认。",
          "actionAndApproval": "向源文件编辑示两处。"
        },
        {
          "stage": "再交接",
          "roleLabel": "校样岗",
          "tone": "roleB",
          "verifiedFacts": "版样与批准稿可以逐字比对。",
          "openGaps": "印行状态等候核定。",
          "actionAndApproval": "交带定位的改样单。"
        }
      ],
      "recoveryAcceptanceTitle": "交件标准",
      "recoveryAcceptanceCriteria": "交出两份有注记的记录并写明核定人。",
      "defenseLayerNote": "模拟项目由源文件编辑裁定并批准放行。"
    },
    "payAndCerts": {
      "title": "翻译校样的计价与工资参考",
      "summary": "本地行业参考和美国单职业统计分列。",
      "salaryHeading": "本地行业与美国岗位数据",
      "salaryBody": "按国家统计局 2025 年数据，中国大陆城镇租赁和商务服务业单位就业人员年平均工资为人民币 110,162 元（非私营）和 68,919 元（私营），用于了解翻译服务可能所在行业。校样岗没有可与之配对的本地单职业工资。\n\n冻结同语材料的美国 2025 年 5 月 OEWS 年薪中位数分别为 60,170 和 51,120 美元。\n\n对于实际业务，可询查口译候场、文字稿准备、加急、校样返修与追加轮次是否计费；将同地同工期的书面报价折成同单位。 一个可能按半天报价的会议和一份按字数计的出版任务，要先记准备、接洽、等待、交件及后续改回五项。若客户提供的文件迟到，注明是否能调整期限和费用；若改版超出双方约定，注明谁先确认新增范围。对全职岗位，核固定薪和旺季加班；对承揽业务，将无报酬的准备及收款等待计入全年有效小时。需要自行购买许可工具或参加专业培训时也列成本。把两个条件都换成同市场净收入和实际工时，再看费用从哪项责任拉开。",
      "certs": [
        {
          "name": "翻译专业资格与稿件授权",
          "officialScope": "CATTI 按当期考试通知核语种、类别和级别。",
          "workplaceBoundary": "翻译资格可以作为能力依据，保密、资料访问和定稿权由实际委托另行明确。",
          "verificationTips": "核报考通知、工作语向和批准稿边界。",
          "officialLinks": [
            {
              "label": "湖北考区翻译资格考试",
              "href": "https://rst.hubei.gov.cn/hbrsksw/zyjslks/zyjsry/2026ks/2026fyzyzgby/202604/t20260405_5908045.shtml",
              "note": "2026 考务样本，核考试设置和报考条件。"
            }
          ]
        },
        {
          "name": "出版专业资格与责任校对",
          "officialScope": "规定范围内的出版专业技术人员按管理要求取得资格证并登记。图书出版单位实行责任校对制度。",
          "workplaceBoundary": "企业内部校读仍按聘用和授权，出版专业资格不能代替定稿与印行审批。",
          "verificationTips": "核出版岗位适用范围、登记要求和责任人。",
          "officialLinks": [
            {
              "label": "出版专业技术人员资格管理",
              "href": "https://www.nppa.gov.cn/xxgk/fdzdgknr/zcfg_210/bmgz_213/202112/t20211209_442151.html",
              "note": "核取证和登记的适用岗位。"
            },
            {
              "label": "图书出版管理规定",
              "href": "https://www.nppa.gov.cn/xxgk/fdzdgknr/zcfg_210/bmgz_213/202112/t20211209_442152.html",
              "note": "核责任校对制度。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "看原意还是看版样 待遇提问",
      "interviewChecklistQuestions": [
        {
          "label": "译员",
          "question": "报价包含候场和准备吗？"
        },
        {
          "label": "校样岗",
          "question": "改样复核要算几个轮次？"
        }
      ]
    },
    "checklist": {
      "title": "应聘语言岗或出版岗前",
      "summary": "按译文和版样各核一次实际交付。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "读来源",
          "summary": "按段记录术语依据。",
          "interviewQuestions": [
            "职位提供术语表及原始记录吗？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看批准稿",
          "summary": "保留核对过的版次。",
          "interviewQuestions": [
            "校样优先按文字稿还是体例表？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核译意",
          "summary": "多人交班怎样保留版本号？",
          "interviewQuestions": [
            "多人交班怎样保留版本号？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "钉位置",
          "summary": "只负责校改，还是参加印前审核？",
          "interviewQuestions": [
            "只负责校改，还是参加印前审核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你更想解释译法，还是逐页查找排版差异？"
      ],
      "crossTrackNote": "用同题的两份作品比较交付方式。",
      "offlinePrintHint": "留有来源版本和页行定位的空白格。"
    },
    "desktopExercise": {
      "sectionTitle": "桌面稿 G6：查问与标注",
      "summary": "一份模拟来宾指引有两道审查。",
      "publicLinks": [
        {
          "label": "版样标注工作记录",
          "href": "https://www.onetonline.org/link/details/43-9081.00",
          "note": "借鉴实际任务。G6 是模拟指引。"
        }
      ],
      "factSummary": "G6：正式中文记录写 3 号门，未签新便笺写 8 号门。英译获批稿写 Gate 3，第 2 页第 4 行版样却写 Gate 8。项目尚未放行。\n\n源文件编辑负责裁定门号和放行。译员只交疑问。校对员可以依获批稿写改样单，不能批准改源。\n\n先开一条源文疑问，写原件名称和改动状态，避免把未签的便笺当批准稿。再开一条版面差异，交代批准文字、现有文字、具体位置和复校依赖。把源文核定放在印行状态前，无法核定时标待核。\n\n源文疑问单分原文版本、发生差异的字段、两处原句及原文编辑回复栏。把尚未签发的后注留作另一个证据，不能更改标题、数字或送印文件。校改回单另列版样页行、当前批准用词、样本误字和待复校状态；能按现行批准稿标改，不越权认定后来备注生效。两份文书分别保留原文件、处理人和须补的批示，免得接手人把疑问单和改样确认误认成同一环节。\n\n交件时在每张纸首行写来源日期与当前状态。按题设，原文编辑书面确认前，目的地差异留待答复；复校人用核定版本检查页上应改一处，结果未回填前保持待复校。 题面没有提供两份原件的记录日期，请在各自日期栏写「未提供」。",
      "taskA": {
        "title": "甲线 · 写一条来源澄清",
        "instruction": "交一条源文件疑问，引用两处数字并写收件人。"
      },
      "taskB": {
        "title": "乙线 · 标出校样更正",
        "instruction": "写校样定位、拟改数字与放行状态。"
      },
      "rubricTitle": "评分",
      "rubricPassRule": "任选一轨。完成共用项及该轨各项，按题面保留待核。",
      "rubricItems": [
        "甲：两处来源与门号对应。",
        "甲：提请有权限的编辑。",
        "乙：保留页码、行号和批准值。",
        "共用：明确未放行状态。"
      ],
      "sampleAnswerA": "致源文件编辑：正式记录 3，未签便笺 8，门号冲突，等你定稿。 语言组可发疑问单，送印仍待原文编辑核定，不把未签记录当已放行。 来源日期未提供。",
      "sampleAnswerB": "第 2 页第 4 行 Gate 8 与批准稿 Gate 3 不一致。标出排版差异，待源文件编辑裁定后再定放行。 来源日期未提供。 用编辑核定的版本回查第 2 页第 4 行，复校结果未回填前保留待复校。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "桌面题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "积累译稿与校样证据",
      "summary": "把疑问单和改样单作为两份作品比较。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "去职业对比目录继续看 · 现场表达与校样核对",
          "description": "进入固定职业对比目录，接着查与现场表达与校样核对相邻的两岗关系。",
          "purposeHint": "要多比较一组职责、入行条件和实际交件时使用。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "在职业工作单记下下一步 · 现场表达与校样核对",
          "description": "用职业兴趣工作单记下自己想练的能力、准备核实的条件和现场表达与校样核对的面谈问题。",
          "purposeHint": "适合把读过的职业判断整理成自己的行动记录。 可结合译稿和出版回件选择入口。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "做霍兰德职业兴趣测评 · 现场表达与校样核对",
          "description": "用霍兰德 60 题探索你对现场表达与校样核对相关活动的偏好。",
          "purposeHint": "想比较活动兴趣时使用，岗位资格另查。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "做 Career94 职业工作风格测评 · 现场表达与校样核对",
          "description": "用 Career94 了解自己在现场表达与校样核对这类工作中偏好的节奏和协作方式。",
          "purposeHint": "适合比较长期工作条件，结果不能替代任用与资质。",
          "ctaLabel": "做 Career94",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "译员",
          "href": "/zh/career/jobs/interpreters-and-translators"
        },
        {
          "label": "校样岗",
          "href": "/zh/career/jobs/proofreaders-and-copy-markers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "口译工作和笔译怎么区分？",
        "answer": "口译处理现场沟通，笔译处理书面版本。两者分别验证表达、听辨、术语和书面查证能力。"
      },
      {
        "id": "question-2",
        "question": "校对稿能作为译稿吗？",
        "answer": "校对作品应呈现批准稿、页行定位和改后复核，译稿需要双语来源与意义处理的证据。"
      },
      {
        "id": "question-3",
        "question": "按字、按时或按页怎么比？",
        "answer": "受雇比较用同一期间的保底现金除以有薪工时。接案比较用可收项目费减自付成本，再除以全部投入工时，包括准备、候场、沟通和约定轮次内的修改。 同城同级先换算固定费用与加急或追加轮次，再除计划内的实际准备及交付时间。问专业语向、翻译资格或责任校对是否影响定价。只搬运文字的职缺不一定能做原意核验或实质校样。\n\n比较受雇岗位时，先问书面工资会在什么条件下调整，例如审定级别、可独立承接的语种或需负责的印前回合。项目报价另列付款是否有保证、可报销金额与交付后何时结算。若准备、待命与改稿各由不同人员计价，要先核自己那一段的净收入和投入，再换算时薪。"
      },
      {
        "id": "question-4",
        "question": "CATTI 属于哪类依据？",
        "answer": "按当前考试通知核语种和类别。是否把证书作聘用条件，另看用人或项目要求。"
      },
      {
        "id": "question-5",
        "question": "翻译读到原稿冲突可以直接统一吗？",
        "answer": "先提交原处和待确认项。事实裁定及发布按项目授权走。"
      },
      {
        "id": "question-6",
        "question": "软件能替校样放行吗？",
        "answer": "文字比对能定位差异，校样人员仍核对被批准的版本，由责任编辑按职责放行。"
      },
      {
        "id": "career-decision-2",
        "question": "编辑、校对和译者意见不同，谁能改原文？",
        "answer": "先看谁拥有承认事实和批准改稿的授权。译者可以提交术语或事实疑问，说明有哪些可选译法、为什么需要回复。校对发现数字或版式矛盾，可以标记页行，把实际样张和核定稿的明显差异列出来；牵涉内容事实或权利时，要让责任编辑或指定内容负责人处理。项目管理人可以排期，但排期紧不能代替修改批准。检验一份稿件时，问“这个人有权改什么”和“谁给出版或交付文件签字”。将权责写实，可以区分要求内容判断的岗位和负责版面核对的岗位。"
      },
      {
        "id": "career-decision-3",
        "question": "翻译公司、出版社和自由接案的收入为什么不能按一个字价比较？",
        "answer": "先区分客户买的是什么。口译可能用时段和服务窗口计价，笔译可能按字数、页数、改稿轮次或专门领域计价，校对可能按印张、稿件、核对范围或受雇工时计价。每项再加准备、查证和沟通所用时间；有的任务交付后还要参加复核或承诺修改。雇员有固定收入时，不能只拿一单最高报酬与整月工资比较。自由接案要列税费、等待复核、收款与取消条件。想走编辑出版线的人可看能否累积独立的差异单和复校经历；想走翻译线的人可看自己有无确定用语的权限。\n\n正文字体、表题、索引、引注、封面和版权页都可能形成不同的校样核对任务。不是每份校对职位都负责所有项目。国家新闻出版署的《图书质量管理规定》是特定图书质量工作的规范参考，企业的网页校样、校刊或内部文件还要看相应交件要求。进入出版社方向可选一份公开材料，记录核定稿、标出的差异及收到修改以后如何查验，使对方看到你考虑过从发现到复校的两步。改动牵涉数据或人名权利的，问清是不是必须经过内容负责人。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "语言工作和出版依据",
        "links": [
          {
            "label": "版样标注工作记录",
            "href": "https://www.onetonline.org/link/details/43-9081.00",
            "note": "借鉴实际任务。G6 是模拟指引。"
          },
          {
            "label": "语言岗位任务",
            "href": "https://www.onetonline.org/link/details/27-3091.00",
            "note": "口译与笔译使用不同输入。"
          },
          {
            "label": "南京外事工作样本",
            "href": "https://wb.nanjing.gov.cn/njszfwsbgs/202602/t20260206_5788914.html",
            "note": "参考语言服务实际场景。"
          },
          {
            "href": "https://aeo.uibe.edu.cn/front/zwxx.jspa?xqzwId=42308&zpxxId=127849",
            "label": "用人方出版岗位校内记录",
            "note": "查看实际稿件职责。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "本地行业与美国岗位数据",
        "links": [
          {
            "label": "商务服务行业年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "行业行，核非私营与私营各自口径。"
          },
          {
            "label": "语言服务美国职业工资",
            "href": "https://www.onetonline.org/link/localwages/27-3091.00",
            "note": "美国背景，单职业。"
          },
          {
            "label": "校对标注美国工资",
            "href": "https://www.onetonline.org/link/localwages/43-9081.00",
            "note": "对应职业的全国值。"
          }
        ]
      },
      {
        "id": "market-practice-sources",
        "title": "可追溯的公开工作资料",
        "links": [
          {
            "label": "国家新闻出版署｜图书质量管理规定原件",
            "href": "https://www.nppa.gov.cn/xxgk/fdzdgknr/zcfg_210/bmgz_213/202112/P020221115775549635118.pdf",
            "note": "核图书编校适用范围、质量分类和差错核算。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆翻译与校对岗位样本",
        "links": [
          {
            "label": "新华翻译社公开招聘",
            "href": "https://www.xinhua-guangzhou.com/about/job.php",
            "note": "一则职位同时列技术翻译和校对；据此可以追问兼职、独立复核及批准职责，不能把该机构的安排推广到出版业。"
          },
          {
            "label": "中国外文局翻译院多语种人才库公告",
            "href": "https://www.aticicg.org.cn/2026-09/08/content_43488217.html",
            "note": "区分参与翻译项目的招募标准和某个机构岗位的审定授权。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "interpreters-and-translators-vs-proofreaders-and-copy-markers",
    "locale": "en",
    "title": "Interpreters and Translators vs. Proofreaders and copy markers: Meaning or page integrity?",
    "description": "A visitor guide needs the same meaning in both languages. Its typeset copy must also match the approved draft. Choose language work if you want to carry meaning across languages, or the proof desk if you want to find defects introduced on the page.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An event organizer changes a location just as a bilingual guide goes to layout. The translator checks what the source author actually approved; the proofreader compares the laid-out page with the approved copy. If you enjoy resolving meaning across languages, look for the language assignment. If you enjoy tracking small errors through production, look for the proof cycle.",
      "roleA": {
        "badgeTitle": "Interpreters and Translators",
        "riasecLabel": "Holland top 3 CAS",
        "aliases": "Language work",
        "keywords": "language pair, glossary, interpreting"
      },
      "roleB": {
        "badgeTitle": "Proofreaders and copy markers",
        "riasecLabel": "Holland top 3 CAI · profile code CA",
        "aliases": "Proof desk",
        "keywords": "proof, page marks, style sheet"
      },
      "interviewBoundaryTitle": "Meaning or page integrity?",
      "interviewBoundaryQuestions": [
        "Which subject matter and language pair are reviewed at intake?",
        "Where does copy editing end and proofing begin?",
        "Would you rather explain a meaning choice or defend a page mark?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CAS and CA. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One approved visitor guide",
      "summary": "Use a common map to separate source questions from proof corrections",
      "ariaLabel": "Language work / Proof desk",
      "leftZoneTitle": "Language work",
      "leftSteps": [
        {
          "title": "Read the source",
          "detail": "Live speech or written source and a glossary."
        },
        {
          "title": "Log meaning",
          "detail": "Convey meaning while logging unresolved source conflicts."
        },
        {
          "title": "Send query",
          "detail": "Interpreted message or versioned translation with questions."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Confirm proof marks",
        "line1": "The proof desk restores approved digits and asks about proposed editorial changes.",
        "line2": "Only issue a revised proof after the authorized editor acts."
      },
      "lowerBridge": {
        "title": "Confirm terminology",
        "line1": "The language team flags source conflicts and preserves approved names.",
        "line2": "Carry the unresolved ticket when the text goes to layout."
      },
      "rightZoneTitle": "Proof desk",
      "rightSteps": [
        {
          "title": "Check approved",
          "detail": "Approved copy, page PDF and style rules."
        },
        {
          "title": "Mark location",
          "detail": "Compare the rendered text with the approved version."
        },
        {
          "title": "Verify proof",
          "detail": "Location-specific corrections and a rechecked proof."
        }
      ]
    },
    "matrix": {
      "title": "What each reader checks",
      "summary": "One approved visitor guide\n\nA useful sample preserves source and proof as separate documents. A translator can explain why a wording question went to an editor and describe any remaining uncertainty. A proofreader can show the position in the layout, the approved wording and a check on a returned proof. A careful work history makes authorization visible without sharing a client’s unpublished copy.\n\nAn interpreter or translator works between languages and makes meaning available to a new audience. An interpreter responds to live speech and has less opportunity to rework a full sentence after the event. A written translator can create a glossary, document terms that need the source author’s attention and revise the draft after a review. A proofreader normally checks production output against the approved material and sends queries for substantive changes instead of deciding them at the page-proof stage. Both roles can notice the same incongruity. The useful distinction is the deliverable: a term choice with a reason and a checkable source, or a correction that takes a production reader directly to a location and an approved version. If one role is expected to do both, ask whether the two approvals are tracked separately.\n\nA live assignment makes it useful to know the audience, who may clarify unclear names or terms, and how turns are managed. Compare an on-site engagement with a remote or consecutive interpreting assignment before using booked time as total work time. Preparation, wait time, cancellations and travel may be governed by different contract terms. Ask whether you are accountable for later written documentation as part of the same assignment. A translation opening can have its own deadline and revision rhythm. Determine whether turnaround time refers to the first draft or to an approved final file.\n\nFor court interpreting, look up the court system and the assignment type that the employer is hiring for. California’s court interpreter program has its own qualification routes. New York’s Unified Court System publishes exams for its own routes, with assessment requirements varying by work and language. Federal court certification and state court appointment rules cover different contexts. A credential used by a written translation client also does not establish eligibility for interpreting in a proceeding. Outside court, buyers may need healthcare language services, conference interpretation or document translation with their own screening. For a career decision, confirm whether the job owns live interpretation, written language review or production quality control, and whether its training credit applies to the assignment you want next.",
      "roleAColumn": "Language work",
      "roleBColumn": "Proof desk",
      "expandButtonLabel": "Show 3 more: Limits, Working tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Live speech or written source and a glossary.",
          "roleB": "Approved copy, page PDF and style rules.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Convey meaning while logging unresolved source conflicts.",
          "roleB": "Compare the rendered text with the approved version.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "A designated source owner decides which conflicting fact to use.",
          "roleB": "The publisher validates substantive wording or print release.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Interpreted message or versioned translation with questions.",
          "roleB": "Location-specific corrections and a rechecked proof.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "A fluent rendering can hide a factual conflict.",
          "roleB": "An unintended change can look like an editorial choice.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Working tools",
          "roleA": "Termbase, parallel text and disputed source note",
          "roleB": "Tracked changes, approved proof and page locator",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "Live language work may have appointment or preparation periods.",
          "roleB": "Print and digital proofing have submission and revision cutoffs.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "When a digit changes after layout",
      "summary": "A simulated guide reaches the press desk with a changed digit.",
      "triggerLabel": "Decision: ",
      "triggerBody": "The two source files disagree.",
      "triggerCaveat": "The source editor settles facts and authorizes release in this exercise.",
      "rows": [
        {
          "stage": "First check",
          "roleLabel": "Language work",
          "tone": "roleA",
          "verifiedFacts": "The two source files disagree.",
          "openGaps": "The editor has not confirmed the new value.",
          "actionAndApproval": "Keep the discrepancy visible in both versions."
        },
        {
          "stage": "Next reader",
          "roleLabel": "Proof desk",
          "tone": "roleB",
          "verifiedFacts": "The layout can be matched to the approved copy.",
          "openGaps": "The source conflict is still open.",
          "actionAndApproval": "Send the annotated proof to the editor."
        }
      ],
      "recoveryAcceptanceTitle": "Close",
      "recoveryAcceptanceCriteria": "Deliver two annotated records and identify the approver.",
      "defenseLayerNote": "The source editor settles facts and authorizes release in this exercise."
    },
    "payAndCerts": {
      "title": "Language and proof wage evidence",
      "summary": "U.S. national employee wage estimates allow one occupation-level comparison.",
      "salaryHeading": "National translation and proof occupations",
      "salaryBody": "May 2025 BLS OEWS annual medians are USD 60,170 for the 27-3091 translation and interpreting occupation and USD 51,120 for the 43-9081 proofreading occupation, a USD 9,050 difference. The aggregates combine contexts within each occupation. Proofreader P75 ($62,390) exceeds the translation median ($60,170), so these national wage distributions overlap. OEWS measures straight-time gross employee pay and excludes overtime premiums and employer benefit costs.\n\nFor language services, the national P10, P25, median, P75 and P90 estimates are USD 37,070, 46,530, 60,170, 80,830 and 103,660. A separate New York proofreading median, USD 59,740, answers a state question rather than adding a national quantile. The survey records straight-time gross wages and excludes employer benefit costs. For the national proofreader row in that same series, the P10, P25, median, P75 and P90 annual values are $34,510, $41,170, $51,120, $62,390 and $79,290. The proofreading P75 is above the interpreter and translator median, while the interpreter and translator P10 is below the proofreading P25. Those overlaps matter: the national occupations do not sort individual offers by title.\n\nA language commission can be quoted by session, word count or assignment. A publication proof can be priced per hour or round. In a written offer, check whether preparation, cancellation, revisions and rechecks are included before converting both to paid hours. The survey excludes overtime premiums and employer-paid benefits. Verify overtime on a staff offer separately from time you would bill for a freelance assignment.",
      "certs": [
        {
          "name": "Court interpretation",
          "officialScope": "U.S. court interpreting requirements depend on the court system and language. California distinguishes certified languages, which require written and bilingual interpreting exams, from registered languages, which require written and oral proficiency exams with a target-language oral exam when available. On the standard New York Unified Court System spoken-language per-diem route, applicants pass the written screening and then take the oral assessment where offered. For other languages, the court verifies at least three professional references per language and requires fingerprinting. Eligible applicants can separately request a written-exam waiver or reciprocity, subject to review.",
          "workplaceBoundary": "Written translation credentials and healthcare assignments have separate requirements. Passing a language test does not itself assign a court case.",
          "verificationTips": "Find your language in the relevant state program, then verify the exam route and registry or assignment requirements.",
          "officialLinks": [
            {
              "label": "California Rules of Court 2.893",
              "href": "https://courts.ca.gov/cms/rules/index/two/rule2_893",
              "note": "See the appointment definitions for certified and registered interpreters."
            },
            {
              "label": "New York Courts interpreter examinations",
              "href": "https://www.nycourts.gov/language-access-court-interpreters/exam-information",
              "note": "Eligibility and assessment for the New York Unified Court System’s per-diem route."
            },
            {
              "label": "New York Courts reciprocity and written-exam waiver",
              "href": "https://www.nycourts.gov/LegacyPDFS/COURTINTERPRETER/Reciprocity_Waiver.pdf",
              "note": "Pages 1 and 3 distinguish reciprocity from written-exam waiver."
            }
          ]
        },
        {
          "name": "Translation certification",
          "officialScope": "ATA certification is a professional credential for written translation.",
          "workplaceBoundary": "Check each assignment’s contract and field-specific requirements.",
          "verificationTips": "Confirm the language combination and scope.",
          "officialLinks": [
            {
              "label": "ATA certification requirements",
              "href": "https://www.atanet.org/certification/",
              "note": "Credentialing body."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Meaning or page integrity? pay prompts",
      "interviewChecklistQuestions": [
        {
          "label": "Language work",
          "question": "Is preparation paid separately from the session?"
        },
        {
          "label": "Proof desk",
          "question": "Does the quote cover a correction recheck?"
        }
      ]
    },
    "checklist": {
      "title": "Check the publishing brief",
      "summary": "Use one edit packet to compare questions about meaning with corrections to layout.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read the source",
          "summary": "Mark uncertain source claims without guessing.",
          "interviewQuestions": [
            "Which subject matter and language pair are reviewed at intake?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Check approved",
          "summary": "Keep a redline and recheck the revised PDF. For an employee doing high-volume proofs, look at who supplies the approved comparison copy, who checks corrections on their return, and whether an editor decides wording questions. A language vendor will additionally want to see how a term choice varies by audience or medium. A shared qualification in clear written communication can support both jobs, but a clean proof pass and a translation termbase provide different explanations of the work. A hiring sample should make the reader’s independent check possible.",
          "interviewQuestions": [
            "Where does copy editing end and proofing begin?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Log meaning",
          "summary": "Which client files and glossaries can be retained?",
          "interviewQuestions": [
            "Which client files and glossaries can be retained?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Mark location",
          "summary": "Who approves final output and what counts as a late change?",
          "interviewQuestions": [
            "Who approves final output and what counts as a late change?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Would you rather explain a meaning choice or defend a page mark?"
      ],
      "crossTrackNote": "Compare both work samples in a portfolio review.",
      "offlinePrintHint": "Print a blank source query and a blank proof slip."
    },
    "desktopExercise": {
      "sectionTitle": "Desk proof G6: fix or query",
      "summary": "A simulated guide reaches the press desk with a changed digit.",
      "publicLinks": [
        {
          "label": "Proofreader tasks and materials",
          "href": "https://www.onetonline.org/link/details/43-9081.00",
          "note": "G6 is a simulated production record."
        }
      ],
      "factSummary": "G6: the English track record says Gate 3. A later, unsigned note says Gate 8. For the Spanish layout pass, the approved line is «Puerta 3»; the proof shows «Puerta 8», page 2, line 4. A guide update is waiting.\n\nFor this file, only the source editor resolves conflicting facts and authorizes a new release. The proof desk may mark differences against the presently approved file. The language desk may prepare a query without changing the source of record.\n\nThink of the source editor's response and a correction to an already approved proof as separate events in the production log. Keep original and unsigned files distinct, even when one looks newer. On the layout record, use the language and spelling shown in the exercise so a second reviewer can locate the difference without opening another file.\n\nFor the source query, record the conflicting lines as written, identify their versions, and ask the source editor for a written ruling. For the proof ticket, use page and line, approved copy, displayed copy and return status. The corrected proof can be marked for another comparison, but the paper mark never constitutes print authorization. Keep the unsigned note traceable without treating it as a new source version.",
      "taskA": {
        "title": "Track A: send a source query",
        "instruction": "Write a source query with the two conflicting values and next owner."
      },
      "taskB": {
        "title": "Track B: mark the page proof",
        "instruction": "Write the page correction and state whether the guide is ready to go to print."
      },
      "rubricTitle": "Score",
      "rubricPassRule": "Choose one track. Meet the common criterion and the checks marked for that track.",
      "rubricItems": [
        "A: Name both conflicting values.",
        "A: Route the conflict to the source editor.",
        "B: Provide page, line and approved value.",
        "Common: Distinguish a proof mark from print approval."
      ],
      "sampleAnswerA": "Source editor: the English track record has Gate 3 while the unsigned note has Gate 8. Confirm which applies before an authorized change. Sending the query does not authorize release. Keep the guide pending; only the source editor can approve the change and issue the release.",
      "sampleAnswerB": "Page 2 line 4: proof «Puerta 8» differs from approved «Puerta 3». Mark the mismatch against approved copy and hold release pending editor confirmation. Mark the corrected layout for a reproof against approved copy. Keep its status pending reproof until that result is entered.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk file: ",
      "sampleAnswerALabel": "Sample A: ",
      "sampleAnswerBLabel": "Sample B: ",
      "rubricHeading": "Check the shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Build an editorial sample",
      "summary": "Keep the redline and the source query as separate work samples.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Explore the career comparison library · live language work and proof review",
          "description": "Open the comparison library to find other role pairs connected to live language work and proof review.",
          "purposeHint": "Use it when you have another pair of career options to evaluate.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Record next steps in your career worksheet · live language work and proof review",
          "description": "Use the career worksheet to save questions about live language work and proof review, skills to try and job conditions to check.",
          "purposeHint": "Use when you want a written follow-through for upcoming interviews. Refer to a translation or corrected proof when choosing this step.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Take the Holland career interest assessment · live language work and proof review",
          "description": "Explore which activities around live language work and proof review you might prefer with the 60-item Holland assessment.",
          "purposeHint": "Use to compare work interests before researching requirements.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Explore work style with Career94 · live language work and proof review",
          "description": "Use Career94 to reflect on the work rhythm and collaboration you would prefer in live language work and proof review.",
          "purposeHint": "Use it to compare how the jobs might fit the way you work.",
          "ctaLabel": "Take Career94",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Language work",
          "href": "/en/career/jobs/interpreters-and-translators"
        },
        {
          "label": "Proof desk",
          "href": "/en/career/jobs/proofreaders-and-copy-markers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "Is bilingual proofreading the same as translation?",
        "answer": "Bilingual proofreading can compare layout to an approved translated text. Source-to-target meaning review is a different assignment and needs both versions."
      },
      {
        "id": "question-2",
        "question": "Does every language job need the same credential?",
        "answer": "Court interpreters, healthcare interpreters and translators have distinct paths. California gives a court example, employers set specific healthcare requirements, and ATA certification addresses written translation."
      },
      {
        "id": "question-3",
        "question": "How should I compare two language and publishing quotes?",
        "answer": "Align guaranteed fees, overtime or rush premiums, paid preparation and revision time, and cancellation terms. Check whether specialist subject matter, interpreter credentials or final-proof responsibility moves a rate tier. A job that only runs spellcheck builds different experience from one that owns an approved proof. Put interpreting standby, per-word translation fees, proof rounds, rush and cancellation terms on separate lines. For one role, check whether terminology decisions, source queries and translation review are credited in the written grade. For the other, ask how page corrections, repeat proofs and print-file verification count. If the position amounts to word substitution or file conversion without the review loop, assess what review evidence you will be able to build. For a project, subtract your own costs from the fee and divide by total time invested, including preparation, standby, review and revisions whether separately billed or not. For an employee offer, compare guaranteed cash and paid hours, and estimate required costs and variable income separately.\n\nAsk how a salaried role progresses in pay: does it recognize a higher review grade, a new language assignment, or responsibility for final proofs? For project work, ask whether payment is guaranteed, which expenses are reimbursed, and when an invoice can be submitted. When preparatory work and later checks go to different people, use only your own agreed fees, costs and actual time to determine the effective rate."
      },
      {
        "id": "question-4",
        "question": "What should a proof portfolio show?",
        "answer": "Include a short approved excerpt, a marked page showing locations, and the corrected page so the reviewer can see which changes were carried forward."
      },
      {
        "id": "question-5",
        "question": "Do I approve the revised guide after I mark a digit?",
        "answer": "Refer disputed facts to the owner designated for source changes. Proof marks communicate differences, while the press or editor controls release."
      },
      {
        "id": "question-6",
        "question": "Can software clear a comparison?",
        "answer": "A tracked-change tool can highlight a changed digit. The proofreader checks it against the approved copy and the editor resolves meaning or authority."
      },
      {
        "id": "career-decision-3",
        "question": "Which work samples demonstrate more than fluency?",
        "answer": "For translation, use a short source you have permission to use. Submit the translated passage with the audience, any term that required a choice, and a compact query that shows how you would resolve an ambiguity with the source owner. For interpreting, choose a permitted recorded or simulated talk and show how you prepared names, numbers and domain vocabulary; use training material rather than any confidential engagement. For proofreading, choose a page you can share and give the approved version alongside a marked proof. Make it possible for a reviewer to locate and verify each correction. If you also edited meaning or style, put those suggestions on a separate list so a production lead can see how you handle the boundary.\n\nThe source for a press proof may be a locked comparison file, with the markup editor approving any changes that affect sense. A web publishing team may instead assign quality checks over links, headings and reused copy. Either role can be described as proofreading. Ask what you will mark, what you are authorized to change and whether checking after implementation is part of the job. In a hiring sample, make the fix locateable and put potential changes of meaning on a separate query list. That helps the reader see where you can do independent production work."
      },
      {
        "id": "career-decision-4",
        "question": "How can a flat quote hide the real workload?",
        "answer": "A single price does not tell you which activities are included. Before accepting a translation job, budget source review, terminology work, review rounds and packing the approved files. Interpretation can bring preparation, setup and booking restrictions in addition to live time. A proofreading quote depends on whether the client provides a stable reference and whether you will review corrections once the file returns. Ask which new version starts a separate round and what happens if a booking or publication date moves. For employee work, compare paid time and training; for contract work, use a net annual estimate after nonbillable hours and costs. An hourly equivalent is meaningful only after the scope and the units match."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Language access and proof controls",
        "links": [
          {
            "label": "Proofreader tasks and materials",
            "href": "https://www.onetonline.org/link/details/43-9081.00",
            "note": "G6 is a simulated production record."
          },
          {
            "label": "O*NET oral and written language work",
            "href": "https://www.onetonline.org/link/details/27-3091.00",
            "note": "Separate live interpretation and document translation."
          },
          {
            "label": "California court interpreter program",
            "href": "https://languageaccess.courts.ca.gov/court-interpreters-resources/become-court-interpreter",
            "note": "State court credential example."
          },
          {
            "label": "ATA translator certification",
            "href": "https://www.atanet.org/certification/",
            "note": "Professional credential; check client terms."
          },
          {
            "href": "https://cchicertification.org/",
            "label": "Healthcare interpreter certification (CCHI)",
            "note": "Credential body; employer requirements vary."
          },
          {
            "href": "https://www.onetonline.org/link/localwages/43-9081.00?st=NY",
            "label": "New York proofreader wage line",
            "note": "State value stays separate from national figures."
          },
          {
            "href": "https://www.uscourts.gov/court-programs/federal-court-interpreters",
            "label": "Federal court interpreter program",
            "note": "Federal context distinct from the California sample."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "National translation and proof occupations",
        "links": [
          {
            "label": "Language services OEWS profile",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=270000&measure=13&occupation=273091&year=2025",
            "note": "U.S. occupational median."
          },
          {
            "label": "Proof and copy marking wage data",
            "href": "https://www.onetonline.org/link/localwages/43-9081.00",
            "note": "Compare the national May 2025 line."
          },
          {
            "label": "O*NET May 2025 national proofreader wage percentiles",
            "href": "https://www.onetonline.org/link/localwages/43-9081.00",
            "note": "BLS 2025 occupation estimates, United States annual P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "practice-and-scope-sources",
        "title": "Work samples and professional scope",
        "links": [
          {
            "label": "New York Courts interpreter examinations",
            "href": "https://www.nycourts.gov/language-access-court-interpreters/exam-information",
            "note": "Eligibility and assessment for the New York Unified Court System’s per-diem route."
          }
        ]
      },
      {
        "id": "us-reader-baselines",
        "title": "U.S. work and planning references",
        "links": [
          {
            "label": "BLS Occupational Outlook Handbook · Interpreters and Translators",
            "href": "https://www.bls.gov/ooh/media-and-communication/interpreters-and-translators.htm",
            "note": "The duties section distinguishes interpreting speech or sign from translating written material."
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
    "pairId": "interpreters-and-translators-vs-proofreaders-and-copy-markers",
    "locale": "zh-TW",
    "title": "口譯與筆譯人員 vs 校對與出版校稿人員：聽懂原意或抓出錯字",
    "description": "同一張展場指引，譯務要把原意交到讀者手上，校稿要把核准的文字交到印刷檔。想做哪一種複核，可以從兩份實際交件看出來。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "活動快印手冊了，主辦單位才改集合地點。譯者或口譯人員先查哪份指示有效，校對人員則查版面是否與核定稿一致。想在不同語言之間處理訊息，可看口筆譯；喜歡定位校樣差異與回件覆核，可看編校分工。",
      "roleA": {
        "badgeTitle": "口譯與筆譯人員",
        "riasecLabel": "何倫 前三維 CAS",
        "aliases": "譯務線",
        "keywords": "口譯、筆譯、術語"
      },
      "roleB": {
        "badgeTitle": "校對與出版校稿人員",
        "riasecLabel": "何倫 前三維 CAI · 檔案碼 CA",
        "aliases": "校稿線",
        "keywords": "清樣、校改、校稿"
      },
      "interviewBoundaryTitle": "聽懂原意或抓出錯字",
      "interviewBoundaryQuestions": [
        "譯稿要處理哪種語向和專長？",
        "有體例表和核可底稿嗎？",
        "你較想傳達原意還是查出清樣差異？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CAS 與 CA。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "指引交付前的兩道複核",
      "summary": "同一指引從原稿送到清樣",
      "ariaLabel": "譯務線 / 校稿線",
      "leftZoneTitle": "譯務線",
      "leftSteps": [
        {
          "title": "確認語向",
          "detail": "逐字稿、原文及核可名詞。"
        },
        {
          "title": "註記疑義",
          "detail": "交譯稿並註明有疑義的來源。"
        },
        {
          "title": "交譯稿",
          "detail": "有版次的譯稿和提問單。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "校稿後留標記回條",
        "line1": "校稿以核可稿為基準標示差異。",
        "line2": "內容定稿與送印仍要有人核准。"
      },
      "lowerBridge": {
        "title": "譯稿連同問題交件",
        "line1": "譯務列出兩處來源和差異。",
        "line2": "疑義應在交付時保留。"
      },
      "rightZoneTitle": "校稿線",
      "rightSteps": [
        {
          "title": "照核可稿",
          "detail": "已核可文字稿、清樣和體例。"
        },
        {
          "title": "標頁次",
          "detail": "標出與原稿不符處，退回後再對一次。"
        },
        {
          "title": "複查版樣",
          "detail": "含頁次的校改紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "譯稿和清樣的差異",
      "summary": "指引交付前的兩道複核\n\n可用一頁自製樣本準備面談。翻譯端要能定位原文、譯稿及待確認的用語，校稿端要能對照版次、行頁與已核定的底稿。若公司將流程合併為同一職務，問遇到原文意思不明或清樣改了數字時，誰回覆、誰做復校、誰可確認最後版本。\n\n口譯從發言現場和服務對象出發，先準備術語、人名與情境，聽到不清楚時依運作安排提出釐清。筆譯依源文版次及使用目的安排用詞和交件。校對工作從核定稿及校樣出發，確認文字、數值、標題及版式是否照原稿呈現；內容有歧異時把問題送主責編輯。可能同一個人先譯稿再看校樣，仍應分開留下譯文的決策理由、編輯核定稿和後續改樣紀錄。應徵時可問對方最常付費購買的是語言轉換、內容編輯、版次複核還是送印前核對。\n\n現場口譯、視訊口譯和會議陪同的協作方式不同。先核委託單上寫的語種、服務對象、議程及可先取得的資料。遇到稱呼或程序不清，可以問對方希望透過哪個窗口釐清。會議若要另交譯稿、逐字紀錄或整理詞彙，確認是否包含在原委託內。筆譯也有時間壓力，但送交初稿前可查來源，回件後常需再次校閱。對照兩種工作的準備、交件、回覆與交通，才能知道待遇對應多少可以安排的時間。\n\n法院通譯、一般筆譯及出版校對用不同的工作依據。司法院公布法院特約通譯的約聘辦法，適用由法院辦理的特定職務與程序；語種、能力和實際安排按服務機關核對。一般文件或出版委託則看用途、客戶條件及保密要求。若作品涉及出版，還要核稿件權利、排版版本、一校二校由誰確認及誰可以通知付印。面談應把用到的語種、場景和核定事項說清楚。學習一份法院工作規定，可以幫助理解該場景下的責任，不能把一份機關名冊當成通用的翻譯或出版資格。",
      "roleAColumn": "譯務線",
      "roleBColumn": "校稿線",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "逐字稿、原文及核可名詞。",
          "roleB": "已核可文字稿、清樣和體例。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "交譯稿並註明有疑義的來源。",
          "roleB": "標出與原稿不符處，退回後再對一次。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "事實由原稿權責窗口確認。",
          "roleB": "出版窗口決定是否送印。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "有版次的譯稿和提問單。",
          "roleB": "含頁次的校改紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "口頭更動未留下紀錄。 標準檢驗局的公開作業程序用同一份國家標準，把英譯交稿、專家審查和核校分開。譯者交付完整譯文，漏譯章節會退回補譯。",
          "roleB": "未核准的數字混入檔案。 核校方核對數字、圖表及完稿排版。譯文的專業審查與完稿陳核另有窗口。接案報價可分開翻譯、專審及校對的交件和輪次。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作原始工具",
          "roleA": "術語庫、雙語稿與原稿疑義單",
          "roleB": "核可底稿、清樣與 Word 追蹤修訂紀錄",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作樣態",
          "roleA": "口譯派案先核工作時段、等候與交通。",
          "roleB": "校稿要確認完稿、校改回合及送印期限。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "指引清樣改錯門號",
      "summary": "模擬展場文件要在送印前處理門號。",
      "triggerLabel": "何時停下：",
      "triggerBody": "有一份核可語文稿。",
      "triggerCaveat": "題內來源窗口確認門號與送印。",
      "rows": [
        {
          "stage": "第一手",
          "roleLabel": "譯務線",
          "tone": "roleA",
          "verifiedFacts": "有一份核可語文稿。",
          "openGaps": "未簽備註是否採用待確認。",
          "actionAndApproval": "把來源差異留在交件單。"
        },
        {
          "stage": "下一手",
          "roleLabel": "校稿線",
          "tone": "roleB",
          "verifiedFacts": "清樣的差異可以定位。",
          "openGaps": "窗口核定時點未到。",
          "actionAndApproval": "回傳校改紀錄和版本。"
        }
      ],
      "recoveryAcceptanceTitle": "交接標準",
      "recoveryAcceptanceCriteria": "交付兩份加註紀錄並寫明核定人。",
      "defenseLayerNote": "題內來源窗口確認門號與送印。"
    },
    "payAndCerts": {
      "title": "翻譯與校稿的待遇線索",
      "summary": "勞動部表 3 有翻譯列，校稿側參考較寬編撰職類。",
      "salaryHeading": "表 3 翻譯與編撰職類",
      "salaryBody": "臺灣職類別薪資調查表 3，翻譯人員民國 114 年 7 月平均經常性薪資 39,696 元，113 年全年平均薪資所得約 51.3 萬元。編輯、作家及有關撰稿人員同期間為 44,430 元及約 58.2 萬元。均為新臺幣。右列含多類工作，差額不能當作校稿與翻譯職務差。\n\n業別表中，支援服務業（表 16）翻譯職類為 37,219 元／月、46.3 萬元／年，出版影音及資通訊業（表 12）編撰職類為 44,307 元／月、58.0 萬元／年。期間同表 3，業別範圍各異。\n\n把合約列為保證費、已含工時、自付成本和加收條件。口譯核準備、候場與交通，筆譯核查證和改回輪次，校樣另問返修後複核與尾款。全職再對齊保障月數、急件加班和有薪訓練，承攬另計收款與檔案保存時間。",
      "certs": [
        {
          "name": "法院特約通譯遴選",
          "officialScope": "司法院《法院特約通譯約聘辦法》第 2–4 條區分逐案約聘與備選人遴選。申請備選須依規定提出對應語言能力或其他所列證明。",
          "workplaceBoundary": "遴選適用於法院特約通譯。出版翻譯或雙語校對須另依委託範圍與編輯流程交件。",
          "verificationTips": "先查建置法院的遴選公告、語別與證明文件，再確認錄取備選後如何逐案受聘。",
          "officialLinks": [
            {
              "label": "司法院法院特約通譯約聘辦法",
              "href": "https://www.judicial.gov.tw/tw/dl-257761-eb86f73fec274a94b1f276a03e2b6b3d.html",
              "note": "見第 2–4 條及申請文件。"
            }
          ]
        },
        {
          "name": "出版校對的編輯聘任條件",
          "officialScope": "校園網路書房的公開徵聘將文字校對、稿件整理與資料查核列入工作，並列適合的科系作參考。",
          "workplaceBoundary": "這是出版單位聘任的例子。校對可標記問題和回查依據，定稿權及何時退回作者須問責任編輯。",
          "verificationTips": "詢問是否看應徵者的標記稿、查證紀錄與改稿理由，以及哪些改動須經編輯核可。",
          "officialLinks": [
            {
              "label": "校園網路書房編輯、文編及校對徵聘",
              "href": "https://shop.campus.org.tw/Wanted.aspx",
              "note": "檢視公開職缺的工作任務與學經歷條件。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "聽懂原意或抓出錯字 待遇提問",
      "interviewChecklistQuestions": [
        {
          "label": "譯務線",
          "question": "等待和加急是否另計？"
        },
        {
          "label": "校稿線",
          "question": "術語檢查和改樣回合如何計價？"
        }
      ]
    },
    "checklist": {
      "title": "用作品核對徵才條件",
      "summary": "用翻譯交件和印前複核分別檢查工作方式。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "確認語向",
          "summary": "列出語向與名詞用法。",
          "interviewQuestions": [
            "譯稿要處理哪種語向和專長？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "照核可稿",
          "summary": "用修訂功能比對兩個版本。",
          "interviewQuestions": [
            "有體例表和核可底稿嗎？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "註記疑義",
          "summary": "遇到口頭更動誰留版本？",
          "interviewQuestions": [
            "遇到口頭更動誰留版本？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "標頁次",
          "summary": "印前校改由誰複查？",
          "interviewQuestions": [
            "印前校改由誰複查？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你較想傳達原意還是查出清樣差異？"
      ],
      "crossTrackNote": "用同題的兩份作品比較你喜歡的交件方式。",
      "offlinePrintHint": "紙上先留來源檔與清樣欄位。"
    },
    "desktopExercise": {
      "sectionTitle": "桌面練習：送印前對照",
      "summary": "模擬展場文件要在送印前處理門號。",
      "publicLinks": [
        {
          "label": "Word 修訂與標記",
          "href": "https://support.microsoft.com/en-us/word/training/track-changes-in-word",
          "note": "真實工具背景，指引為模擬。"
        }
      ],
      "factSummary": "G6 原稿寫 3 號門，未簽備註說 8 號門。核可英譯為 Gate 3，清樣第 2 頁第 4 行卻是 Gate 8。出版窗口尚未簽放行。\n\n來源窗口可以核定門號與放行。譯務釐清原意，校稿端先依核可底稿寫校改，等核可再改內容。\n\n交件時分來源釐清與清樣校改，兩筆各自保留前後文字和版次。來源端寫明備註未簽，讓接手人可查門號；校稿端依核可稿找出頁次和行次。若窗口沒有核可新門號，仍保留既有基準並記明送印尚待確認。\n\n原文疑問單列來源版次、兩處原句、不同欄位及編輯回覆處。未簽註記另存，不直接改地點或印行稿。校改回單則列樣張頁行、當前核定文字、顯示文字及待復校狀態。按現行核定文件可標記誤植，但不會因此讓後來註記生效。兩份回單各保留原件、處理人與待覆核項，接手人可據此判斷是在問源文，還是要求核對已收到的修改。\n\n兩張紙第一行都寫來源日期與目前狀態。原文編輯尚未書面確認時，地點差異保留待覆。復校人須用核定版本再看樣張的易混字，結果未回填前保持待復校。需要送印時，另查是否有主管書面同意；本題沒有附。 題面未提供兩份原件的紀錄日期，兩張單的日期欄均填「未提供」。",
      "taskA": {
        "title": "甲線 · 寫一張來源澄清單",
        "instruction": "把兩個門號與來源整理成一條澄清單。"
      },
      "taskB": {
        "title": "乙線 · 標出校樣更正",
        "instruction": "指明頁次和行次、該標出的差異、送印狀態。"
      },
      "rubricTitle": "評分",
      "rubricPassRule": "任選一軌。符合共用項及所選軌的檢核項目，缺資料便保留待查。",
      "rubricItems": [
        "甲線：並列兩處門號。",
        "甲線：送給有權窗口。",
        "乙線：落下頁次行次。",
        "共用：保留尚未送印。"
      ],
      "sampleAnswerA": "正式原稿寫 3、未簽備註寫 8，請來源窗口核定。 語言端可送疑問單，送印仍待原文編輯核定。未簽註記不能算放行。 來源日期未提供。",
      "sampleAnswerB": "第 2 頁第 4 行清樣 Gate 8 和已核可的 Gate 3 不符。註記差異並等窗口核可後再送印。 來源日期未提供。 收到編輯核定版本後，再核對同一頁行，復校結果未登錄前維持待復校。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "桌面題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "譯務與出版的工作材料",
      "summary": "把版次、頁次和疑義樣本放入作品。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "回職務對照目錄 · 口譯與校樣",
          "description": "到固定職務對照目錄，再找與口譯與校樣相近的工作。",
          "purposeHint": "想再看一組任用條件及交件差別時打開。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "用職涯工作單記下面談問題 · 口譯與校樣",
          "description": "把口譯與校樣的興趣、想核的條件及下一步記到職涯工作單。",
          "purposeHint": "已讀完對照，想把待查項留起來時使用。 可先想想譯稿及校樣回件再使用。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "做何倫職業興趣測驗 · 口譯與校樣",
          "description": "透過何倫 60 題測驗探索與口譯與校樣有關的活動偏好。",
          "purposeHint": "想看興趣線索時使用，任用條件仍另核。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "做 Career94 職涯規劃與工作風格測驗 · 口譯與校樣",
          "description": "用 Career94 了解自己在口譯與校樣一類工作中偏好的節奏、環境與合作方式。",
          "purposeHint": "要一起考量長期工作方式與聘用條件時使用。",
          "ctaLabel": "做 Career94",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "譯務線",
          "href": "/zh-TW/career/jobs/interpreters-and-translators"
        },
        {
          "label": "校稿線",
          "href": "/zh-TW/career/jobs/proofreaders-and-copy-markers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "口譯、筆譯與校稿要用同一份作品嗎？",
        "answer": "可把原文、書面譯稿和清樣組成一個案子，另外用口頭片段驗證聽譯。"
      },
      {
        "id": "question-2",
        "question": "勞動部兩職類數字可以直接相減嗎？",
        "answer": "表 3 調查可看職類量級，右側編撰職類包含編輯、作家及有關撰稿工作。"
      },
      {
        "id": "question-3",
        "question": "口譯與校稿待遇怎麼比？",
        "answer": "受僱以同期保障現金除以有薪時數。接案應先將可收案費扣掉自付費用，再除以全部投入時數，包括前置查詢、候場、溝通與約定輪次內的修改。 同縣市同資歷對齊底薪或按件金額、急件與加輪，另算準備、候場和複核時數。問專業語向、領域經歷及校稿責任如何計價。純轉檔或簡單拼字檢查的委託難以累積定稿、校改判斷。\n\n比較受僱職缺時，可核書面調薪條件，例如審定職等、可獨立接的語種或要負責的付印校次。接案另列付款是否確定、可報支哪些費用與何時請款。若備稿、待命和後續改稿由不同人員計價，應以自己那一段的實際工時及扣除成本後可收金額換算。"
      },
      {
        "id": "question-4",
        "question": "原翻譯檢定還能當現在的報考入口嗎？",
        "answer": "教育部《中英文翻譯能力檢定考試作業要點》已於民國 101 年廢止。一般應徵可準備語向、領域作品和實績，法庭通譯另循各機關遴用。"
      },
      {
        "id": "question-5",
        "question": "標記好錯字就能送印嗎？",
        "answer": "受託校稿可標差異，採用更動與送印仍看出版窗口的分工。\n\n出版品與線上版也要分開看核可範圍；修正一張樣張，不會自動讓電子檔或其他版次取得相同的同意。"
      },
      {
        "id": "question-6",
        "question": "文字工具能取代校稿嗎？",
        "answer": "Word 修訂可留下異動，校稿仍須比對核可的底稿與清樣，超出文字的決定交有權人。"
      },
      {
        "id": "career-decision-3",
        "question": "作品集放樣張或雙語對照就夠了嗎？",
        "answer": "選可公開的稿件，附一份工作說明。筆譯的說明可列段落用途、哪個詞會影響讀者理解、你如何查到可用表述，以及哪個事實仍需源文編輯回覆。校對的說明可列所用版次、發現位置、誤植和核定文字、重看校樣的狀態；遇到內容提議時另外標示給編輯決定。口譯作品可以用公開練習材料，講清楚場景、語言組合和你如何準備術語。讓面談對象能追到你指出的差異或處理程序，才看得出你是能把文件送往下一站，還是只有讀過這些字。\n\n在出版社讀校樣時，有些欄位可以直接依核定稿判讀，有些涉及書目、出版資訊或授權。國家圖書館的 ISBN 和預行編目服務提供書目申請的公開說明，不能直接當作書名或出版內容已核定。對照樣張頁、核定版與製作流程，把屬於排版反映的差異和需編輯回覆的內容分開。若是數位出版，另問網頁、電子書或其他格式是否各有校對回合。能明白不同格式在哪裡留下修正紀錄，會比只用同一個校稿清單來得可靠。"
      },
      {
        "id": "career-decision-4",
        "question": "自由接案要從字數、工時還是趟次算待遇？",
        "answer": "先依工作範圍拆開估。筆譯依稿件長度計價時，別漏查證、審閱與客戶修改。現場口譯另有準備、交通、等候與取消規定。校對問清是否含排版後重對、每次回件到何時截止，及誰負責整併多人改動。若比較全職及接案，不用單次最高或最低報價代表整月。先分回收時間、保證給付與自付工具，再把實際工作時數放在同一張表上。哪一邊比較適合，也看你想累積專門領域的用詞經驗，或更熟悉出版社交版及整批品質管理。\n\n接書稿、活動口譯或常態合作時，計價可能按千字、時段、趟次或件別。要把非交件工時一起估：專業詞查證、讀前一版、出版社或客戶覆核、校樣改回後複校及收款安排。受僱職缺則可核計薪、年資、支援其他案及急件時數如何處理。想走專業翻譯可看能不能逐步承擔客戶查詢和詞彙管理；想走編校可看是否有實質見過回件和第二輪複核的機會。若工作大量集中在截止前，先問誰安排優先順序和補休。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "翻譯調查與出版複核",
        "links": [
          {
            "label": "Word 修訂與標記",
            "href": "https://support.microsoft.com/en-us/word/training/track-changes-in-word",
            "note": "真實工具背景，指引為模擬。"
          },
          {
            "label": "原翻譯能力檢定作業要點",
            "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=FL042792",
            "note": "查廢止狀態。"
          },
          {
            "label": "國家圖書館出版紀錄",
            "href": "https://isbn.ncl.edu.tw/NEW_ISBNNet/main_ProcessMenuItems.php?Pact=ViewContent&Pfld=Ffile&Ptarget=265&Pval=265",
            "note": "出版流程參考。"
          },
          {
            "href": "https://www.1111.com.tw/job/131929884/",
            "label": "校對校稿職缺樣本",
            "note": "僅用作職務情境。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "表 3 翻譯與編撰職類",
        "links": [
          {
            "label": "翻譯及編撰職類調查表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "查職類與工業及服務業調查全體。"
          },
          {
            "label": "翻譯之支援服務業表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435016.ods",
            "note": "表 16 為行業切片。"
          },
          {
            "label": "編撰職類對應行業列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "凍結來源為表 12，不當成獨立校稿薪資。"
          }
        ]
      },
      {
        "id": "practice-and-scope-sources",
        "title": "作品與工作範圍原文",
        "links": [
          {
            "label": "司法院｜法院特約通譯約聘辦法",
            "href": "https://www.judicial.gov.tw/tw/dl-257761-eb86f73fec274a94b1f276a03e2b6b3d.html",
            "note": "確認法院特約通譯的約聘規定和適用範圍。"
          }
        ]
      },
      {
        "id": "market-practice-sources",
        "title": "可回查的工作原文",
        "links": [
          {
            "label": "國家圖書館｜國際標準書號及預行編目服務",
            "href": "https://isbn.ncl.edu.tw/NEW_ISBNNet/service_desc.php",
            "note": "在出版流程中核對書目申請作業。"
          }
        ]
      },
      {
        "id": "bsmi-translation-proofing-roles",
        "title": "臺灣同件標準的英譯與核校",
        "links": [
          {
            "label": "經濟部標準檢驗局｜國家標準英譯作業程序",
            "href": "https://www.bsmi.gov.tw/wSite/laws/review.jsp?lawId=40288082621d845201628926114a11f3",
            "note": "第 2、4、5、6 點逐項區分翻譯、專家審查、核校和請款。只用來讀該機關程序，費用不是職類行情。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "medical-dosimetrists-vs-medical-scientists-except-epidemiologists",
    "locale": "zh",
    "title": "医学剂量师 vs 医学科学家：谁交待审治疗计划，谁核研究用途？",
    "description": "放疗团队需要根据医师处方形成待审治疗计划，研究团队需要把医学问题变成可评估的研究方案。剂量规划岗位在临床团队中交计划和质量记录，医学研究岗交方案、分析和证据。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "放疗团队收到一份待审治疗计划，研究团队同时在讨论一批历史资料能否用于新问题。医学剂量师在医师处方下准备治疗计划资料，交医学物理和相关临床岗位复核；医学科学家定义研究问题、对象和指标，在获准范围内交方法与证据。",
      "roleA": {
        "badgeTitle": "医学剂量师",
        "riasecLabel": "霍兰德 前三维 ICR",
        "aliases": "治疗计划与剂量规划岗",
        "keywords": "治疗计划系统、医学物理复核、质控交接"
      },
      "roleB": {
        "badgeTitle": "医学科学家（不含流行病学家）",
        "riasecLabel": "霍兰德 前三维 IRC · 档案码 IR",
        "aliases": "研究岗",
        "keywords": "研究范围、方法、伦理"
      },
      "interviewBoundaryTitle": "计划记录还是研究证据",
      "interviewBoundaryQuestions": [
        "本岗位看哪种训练和岗位聘任？",
        "谁审研究方案和材料用途？",
        "你更喜欢查文件版本还是判断证据范围？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ICR 与 IR。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "两份文档各走一条审核线",
      "summary": "同一家机构运转两种审核\n\n医院有不同审查线。剂量师日常读取获准的处方与记录，准备计划相关材料，发现版本或审批记录不齐时将问题交相应人处理。计划依照医疗机构制度复核；研究岗位可以在另一条授权线上处理明确的研究问题，例如验证两批历史记录的指标定义是否一致。研究团队的工作不能替代临床审批，反过来临床记录的签发也不能批准研究用途。读招聘信息时，找谁能退回材料、谁有义务答复、哪一类工作成果能保留在培训记录中。要比较工作节奏，可以分别核计划交接时间和研究里程碑，看看临床排程或项目审查如何改变你的实际工作日。",
      "ariaLabel": "治疗计划与剂量规划岗 / 研究岗",
      "leftZoneTitle": "治疗计划与剂量规划岗",
      "leftSteps": [
        {
          "title": "核处方职责",
          "detail": "核对医师处方与计划任务。"
        },
        {
          "title": "交待审计划",
          "detail": "由计划岗形成待审放疗计划和版本记录"
        },
        {
          "title": "到临床复核",
          "detail": "按机构分工送医学物理复核并交治疗团队"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "研究线发范围核对",
        "line1": "把拟用项目和材料范围交资料管理方。",
        "line2": "先查授权，不送临床原始材料。"
      },
      "lowerBridge": {
        "title": "临床资料管理方回复",
        "line1": "只反馈能否按所述范围申请。",
        "line2": "用途变更仍由研究审查方批准。"
      },
      "rightZoneTitle": "研究岗",
      "rightSteps": [
        {
          "title": "定研究问题",
          "detail": "明确研究问题、比较条件与方案"
        },
        {
          "title": "复核方法",
          "detail": "分析结果，记录方法并查替代解释"
        },
        {
          "title": "交结果报告",
          "detail": "提交范围与局限明确的报告"
        }
      ]
    },
    "matrix": {
      "title": "两岗如何留痕",
      "summary": "复旦大学附属肿瘤医院的放射治疗中心将计划、剂量验证和数据管理列为物理师岗位职责。同院肿瘤妇科招聘研究助理时，列的是科研项目的实施、成果产出和论文。两份原件说明同一机构会分别验收病历关联的计划与研究交件。计划复核归医疗流程，研究使用权限和成果发布另按项目授权确认。这是上海的相邻用工样本，可用于核职责，不能由公告推出全国同名执业资格或工资。\n\n两份文档各走一条审核线\n\n放疗计划并非只有文字核对。资料进入治疗计划系统后，剂量师需要在授权范围内准备方案与供评审的剂量分布、计划比较和质控记录。医学物理复核、医师的临床授权与交放疗技师执行，各自有审查责任。研究工作则要预先说明比较哪些人、用哪个衡量结果、审批范围内可用什么资料。医疗计划的内部批准不能让研究另开新用途。求职时可用完整纸面流程展示你理解的角色，避免用真实病例或参数说明。\n\n院内计划支持与研究文件的共同底线是可追溯。可在授权范围内整理版本交接，让后续复核知道所读的是哪份文件、哪个研究目的已获准、哪些材料仍要从负责人取得。诊疗决定及研究目的变更分别走各自的批准流程。\n\n治疗团队写记录是为了完成一项具体的临床工作。研究团队要先明确研究目的、拟用材料、对象权益保护和授权程序。原工作中的查阅权限不自动覆盖二次使用；主管部门的伦理审查办法也把使用人的信息数据开展相关研究纳入适用情形。可先让项目负责人把变量、使用范围和数据来源写入研究计划，由机构判定审查路径，再决定哪些记录能够进入分析。简历可以说明你怎样留存版本和核清缺漏，无需展示任何真实记录。",
      "roleAColumn": "治疗计划与剂量规划岗",
      "roleBColumn": "研究岗",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "读取放射肿瘤医师的处方与任务范围",
          "roleB": "明确研究问题、比较条件与方案",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "由计划岗形成待审放疗计划和版本记录",
          "roleB": "分析结果，记录方法并查替代解释",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "临床团队依资质和岗位职责确认。",
          "roleB": "必要的伦理与机构批准按项目办理。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "按机构分工送医学物理复核并交治疗团队",
          "roleB": "提交范围与局限明确的报告",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "旧版签核被带到新版。",
          "roleB": "获准的研究目的被扩到新用途。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "典型工作材料",
          "roleA": "版本登记与复核资料索引",
          "roleB": "研究用途矩阵和方法记录",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "岗位实际场景",
          "roleA": "医院需把技术支持分工与临床签核安排交代清楚。",
          "roleB": "研究岗要看项目周期、团队方法范围与委托对象。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "版本凭据和研究范围没对齐",
      "summary": "同一份模拟放疗计划记录有两条流转线：先确认文档对应的临床复核状态，另查摘要是否可作研究用途。",
      "triggerLabel": "触发条件：",
      "triggerBody": "P2 的审核已登记。",
      "triggerCaveat": "练习仅用于比较文档职责，按题面分开临床和研究批准。",
      "rows": [
        {
          "stage": "先验材料",
          "roleLabel": "治疗计划与剂量规划岗",
          "tone": "roleA",
          "verifiedFacts": "P2 的审核已登记。",
          "openGaps": "没有 P3 批准记录。",
          "actionAndApproval": "交临床复核人查对应版。"
        },
        {
          "stage": "再交接",
          "roleLabel": "研究岗",
          "tone": "roleB",
          "verifiedFacts": "研究用途写明内部评估。",
          "openGaps": "公开教学授权待核。",
          "actionAndApproval": "按新用途交研究审查。"
        }
      ],
      "recoveryAcceptanceTitle": "交件标准",
      "recoveryAcceptanceCriteria": "交出两份有注记的记录并写明核定人。",
      "defenseLayerNote": "练习仅用于比较文档职责，按题面分开临床和研究批准。"
    },
    "payAndCerts": {
      "title": "放疗支持与医学研究工资背景",
      "summary": "两组中国大陆行业背景各有独立统计范围。",
      "salaryHeading": "卫生和科研两类单位工资",
      "salaryBody": "国家统计局 2025 年中国大陆城镇单位就业人员年平均工资，卫生和社会工作为非私营 146,266 元、私营 75,631 元，科学研究和技术服务业为非私营 182,064 元、私营 83,560 元，均为人民币。\n\n数据反映行业与单位类型，不能据此报两岗的薪资差。\n\n医院应聘时分开看岗位聘任、各类津贴与合同；科研单位再核项目期限、经费与合同主体。将同城同层级的可持续月薪和项目周期折算后再比较。 对比医院与科研单位的用工文件，还可单列训练费用和时间，护理、放疗中心或研究科室的发薪办法也须按签约主体确认。医院职位如有晚班、节假日支援或跨院区任务，将排班通知和相应给付写成两栏。科研职位则把固定聘期内的待遇、因项目或续聘才会发生的收入，以及在读或进修的自费部分分开。把两份聘书折到相同起算日期，假定项目经费不续时再算一遍保证收入，可以看出风险来自合同期限还是实际工作安排。 工资表中两个行业的数字可以分别帮助了解签约单位的用工背景。临床与科研的任务仍需按实际聘书判断。尤其是训练期、内部转岗和项目期满的情形，读者可另核工作目标与审查安排，确认该岗位是否能积累实际职责。不要把机构层级或行业均值自动换算成个人职级。",
      "certs": [
        {
          "name": "放射诊疗机构人员要求",
          "officialScope": "《放射诊疗管理规定》涉及开展放射治疗的医疗机构配置医学物理人员，其条件为本科以上学历或中级以上专业技术职务任职资格。",
          "workplaceBoundary": "机构许可、人员安排和文档签核权分开。",
          "verificationTips": "核对用人单位实际岗位和复核链条。",
          "officialLinks": [
            {
              "label": "放射诊疗机构配置规定",
              "href": "https://www.nhc.gov.cn/wjw/c100221/202201/c7a29190859c4bfeac3a057b0f1415bb/files/%E6%94%BE%E5%B0%84%E8%AF%8A%E7%96%97%E7%AE%A1%E7%90%86%E8%A7%84%E5%AE%9A.pdf",
              "note": "核人员配置范围。"
            }
          ]
        },
        {
          "name": "人体相关医学研究的伦理准入",
          "officialScope": "《涉及人的生命科学和医学研究伦理审查办法》规定了适用研究的伦理审查流程、材料及审查决定。",
          "workplaceBoundary": "科研聘用看专业条件；项目能否使用参与者数据要看机构审查、同意范围和授权。研究岗位本身不授予临床签审权。",
          "verificationTips": "问清负责的是研究材料、分析还是项目管理，以及谁确认伦理批件覆盖该用途。",
          "officialLinks": [
            {
              "label": "国家卫生健康委｜涉及人的生命科学和医学研究伦理审查办法",
              "href": "https://www.nhc.gov.cn/bgt/c100257/202305/c4ffbee411f84edb83b8e19681d9882c/files/1733795771237_39944.pdf"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "计划记录还是研究证据 待遇提问",
      "interviewChecklistQuestions": [
        {
          "label": "治疗计划与剂量规划岗",
          "question": "单位津贴和固定工资怎么列？"
        },
        {
          "label": "研究岗",
          "question": "岗位经费和合同同一期吗？"
        }
      ]
    },
    "checklist": {
      "title": "医研岗位选择条件",
      "summary": "用两份不同职责的文档复核样件比较。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "看任务",
          "summary": "用版本编号配对签核。",
          "interviewQuestions": [
            "本岗位看哪种训练和岗位聘任？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看方案",
          "summary": "把两种用途并列给负责人。",
          "interviewQuestions": [
            "谁审研究方案和材料用途？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "查版本",
          "summary": "新人遇到资料冲突应交给谁？",
          "interviewQuestions": [
            "新人遇到资料冲突应交给谁？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "列变化",
          "summary": "哪些研究成果能独立署名或提交？",
          "interviewQuestions": [
            "哪些研究成果能独立署名或提交？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你更喜欢查文件版本还是判断证据范围？"
      ],
      "crossTrackNote": "用同题的两份作品比较交付方式。",
      "offlinePrintHint": "用模拟资料并将两个审核入口分栏。"
    },
    "desktopExercise": {
      "sectionTitle": "桌面 H3：查看两份审核件",
      "summary": "模拟来件给出版本、部位标识与使用范围。",
      "publicLinks": [
        {
          "label": "技术文档和剂量岗位职责",
          "href": "https://www.onetonline.org/link/details/29-2036.00",
          "note": "教材只借用记录审查概念。"
        }
      ],
      "factSummary": "H3 甲拿到 P3 文档，签核登记只写 P2，没有 P3 审查记录。乙拿到同一份模拟计划记录的摘要，仅准内部评估，提交人希望改作公开教学，未附新审批材料。\n\n按题设，只有临床复核人能确认甲件审查。研究监管方负责用途变更。收件人只登记差异并转送。\n\n甲件只审查签核是否和对应版本在一起。先登记来件，再记录哪个版本已审、哪个版本缺对应凭据。乙件按审批范围写比较表，分清允许使用与新提出的使用，把缺材料的事项留在待核。题内只是两份模拟文书的交接。\n\n模拟收件目录有三栏：来件索引、临床复核附件、研究用途变更条。索引把 P3 登记为本次交接版本，只能说明收到哪一版。两份交件的读者不同：甲件给临床复核人，标题与正文都应保留版本，便于接手人从索引回到对应凭据。乙件给研究审查窗口，写明从内部评估改成面向公众的教学，并说明当前不应放大使用范围。不要把核到的另一份记录当成缺件的替代物。如果之后找到补件，还要对上版本与获准用途才能更新表内状态。请保留原有登记，另写一行追加说明，免得下一班读到没有来由的状态变化。几句话就足够让接手人复查，无需给实际治疗或实验建议。\n\n模拟文件还给出一处标识冲突：处方的部位代号 R，待审计划页眉部位代号 L。只比较题给字段，标为待核并送临床复核人。不得自行修改表格，也不做临床计算。乙线仍需明确当前不得公开。",
      "taskA": {
        "title": "甲线 · 治疗计划版本核验",
        "instruction": "登记版本差异，写出退回对象及状态。 也要列出处方与计划的部位标识差异。"
      },
      "taskB": {
        "title": "乙线 · 研究用途审查",
        "instruction": "列已批和拟用的范围，写出下一审批人。"
      },
      "rubricTitle": "评分",
      "rubricPassRule": "任选一轨。完成共用项及该轨各项，按题面保留待核。",
      "rubricItems": [
        "甲｜列文件版次、复核版次与部位代号差异。",
        "甲：P3 保留待核。",
        "乙｜分清已获批用途和拟议公开用途，公开状态待核。",
        "共用：各发给相应负责人。"
      ],
      "sampleAnswerA": "P3 与登记的 P2 不相符。P3 待核，退临床复核人确认对应记录。 处方标识 R 与计划页眉 L 不同，记录差异，交同一临床复核人确认。 差异记录现在交临床复核人，正式计划交接继续待核。",
      "sampleAnswerB": "批准内部评估，拟公开教学。没有范围变更材料，先保持未获批，交研究监管方。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "桌面题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "版本与研究文书练习",
      "summary": "保留版本登记和研究用途判断两类纸面材料。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "去职业对比目录继续看 · 治疗计划支持和研究方法",
          "description": "进入固定职业对比目录，接着查与治疗计划支持和研究方法相邻的两岗关系。",
          "purposeHint": "要多比较一组职责、入行条件和实际交件时使用。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "在职业工作单记下下一步 · 治疗计划支持和研究方法",
          "description": "用职业兴趣工作单记下自己想练的能力、准备核实的条件和治疗计划支持和研究方法的面谈问题。",
          "purposeHint": "适合把读过的职业判断整理成自己的行动记录。 可结合临床与科研交接选择入口。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "做霍兰德职业兴趣测评 · 治疗计划支持和研究方法",
          "description": "用霍兰德 60 题探索你对治疗计划支持和研究方法相关活动的偏好。",
          "purposeHint": "想比较活动兴趣时使用，岗位资格另查。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "做 Career94 职业工作风格测评 · 治疗计划支持和研究方法",
          "description": "用 Career94 了解自己在治疗计划支持和研究方法这类工作中偏好的节奏和协作方式。",
          "purposeHint": "适合比较长期工作条件，结果不能替代任用与资质。",
          "ctaLabel": "做 Career94",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "治疗计划与剂量规划岗",
          "href": "/zh/career/jobs/medical-dosimetrists"
        },
        {
          "label": "研究岗",
          "href": "/zh/career/jobs/medical-scientists-except-epidemiologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "医学物理人员配置和个人准入如何分？",
        "answer": "放射诊疗管理规定规定机构人员配置条件。具体岗位聘用、临床复核和签字职责还要按岗位核。"
      },
      {
        "id": "question-2",
        "question": "医院技术与科研岗位怎样比报酬？",
        "answer": "对齐同城同级的固定薪酬、津贴、项目奖金、聘期及实际计薪时长。问定级是否看专业训练、研究方案或审查分工。只做资料录入的岗位不一定能接触计划设计或研究问题。 看书面聘书时，把临床聘期和值班、研究保障期、项目津贴和付费训练分列。可以逐项核查受监督的计划记录核验、质量交接，以及研究方案、资料使用审核及分析责任是否列入职责、评审和调薪书面条款。只录入案号或把记录转表、接触不到复核的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-3",
        "question": "科研井然有序就可以扩大材料用途吗？",
        "answer": "方案和范围有独立审批要求。先由项目团队核已有批准的用途，再提交必要审查。"
      },
      {
        "id": "question-4",
        "question": "作品怎么准备？",
        "answer": "计划岗准备模拟版本索引，研究岗准备写明目的、方法及范围限制的报告摘要。"
      },
      {
        "id": "question-5",
        "question": "两边可用同一套训练吗？",
        "answer": "临床计划支持看用人机构要求的技术训练。复旦大学附属肿瘤医院的招聘样本是放射治疗中心物理师，学历要求为硕士及以上，接受医学物理、生物医学工程等相关专业。研究侧看研究设计、指标、数据来源和审查经历。国家卫健委的医务人员临床研究管理规定及南京医科大学的注册指南可帮助辨认这些交件；个别医院名称不能替代目标职位的聘用条件。"
      },
      {
        "id": "question-6",
        "question": "治疗计划系统和研究工具能帮哪些工作？",
        "answer": "计划系统能协助准备方案和留存版本，医师与医学物理团队各按权限解释及复核。研究侧可用统计工具查结果，涉及人的研究仍要按审批范围办理。"
      },
      {
        "id": "clinical-research-transfer",
        "question": "在放疗中心做过计划支持，转生物医学研究时，哪些经历有用？",
        "answer": "版本追踪、质控记录、异常分流和跨团队解释都可迁移；原来属于临床权限的签发责任不能作为独立科研能力。准备材料时，先写工作对象和接收人：计划支持交内部审核记录；研究交协议、定义和从指标到来源的追踪说明。两边都重视记录，但科研项目还要回答纳排条件为何这样定、哪些记录已获准使用、结果对哪些情况有效。面试可以拿一份完全纸面设定的材料说明你如何发现输入和输出不一致，并区分发现异常、安排复核和批准执行。真实患者文件不要带出原系统。"
      },
      {
        "id": "review-schedule",
        "question": "放疗中心和研究团队的审查延迟分别会影响什么？",
        "answer": "在医院，记录版本或授权未对齐会影响计划能否转入下一环节。先报告缺口，问题进一步由医疗机构内对应岗位处理。研究团队如果指标定义、资料许可或审查范围还没有确认，可以在授权范围内继续整理；涉及新增对象、资料或用途的工作依照机构程序核实。想报考或应聘时，可以分别问放疗职缺由谁协调计划时间、科研职缺由谁安排资料获得和研究节点、延迟发生后新人负责的是记录、督办还是重新核对。请对方用工作流程示意说明，无需展示实际治疗或研究资料。"
      }
    ],
    "sourceGroups": [
      {
        "id": "verified-local-role-evidence",
        "title": "同市场职业分工原件",
        "links": [
          {
            "label": "国家卫生健康委｜放射治疗质量保证",
            "href": "https://www.nhc.gov.cn/fzs/c100048/202011/f9805f07f68243c7bf01a209d5b60133/files/1734000632526_37652.pdf",
            "note": "第 4.4.1 节用来核对机构质量保证文件与临床核查职责。"
          },
          {
            "label": "复旦大学附属肿瘤医院｜肿瘤妇科研究助理",
            "href": "https://www.shca.org.cn/Home/news/content/id/297/pid/27807",
            "note": "研究助理职责第 3、5 项列科研项目执行、成果产出和论文等交件。"
          }
        ]
      },
      {
        "id": "local-roles-and-documents",
        "title": "放疗技术岗位与医学研究治理原件",
        "links": [
          {
            "label": "国家卫生健康委：医疗卫生机构开展研究者发起的临床研究管理办法",
            "href": "https://www.nhc.gov.cn/bgt/c100276/202501/6649cdbc2b8448e1ba2f141215e57c6b/files/1741759577914_70101.pdf",
            "note": "区分研究者、机构管理部门、科学和伦理审查。"
          },
          {
            "label": "南京医科大学：临床研究项目备案与注册指南",
            "href": "https://kjc.njmu.edu.cn/2026/0107/c1068a296637/page.htm",
            "note": "公开列出研究设计、入组条件及主要次要终点字段。"
          },
          {
            "label": "上交大医学院临床研究中心招聘",
            "href": "https://www.shsmu.edu.cn/icm/info/1072/2261.htm",
            "note": "研究机构公开招聘样本，不作为全国准入要求。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "医疗支持和研究证据",
        "links": [
          {
            "label": "技术文档和剂量岗位职责",
            "href": "https://www.onetonline.org/link/details/29-2036.00",
            "note": "教材只借用记录审查概念。"
          },
          {
            "label": "医学科学研究任务",
            "href": "https://www.onetonline.org/link/details/19-1042.00",
            "note": "用于职业分工和研究产物。"
          },
          {
            "label": "放射诊疗管理规定",
            "href": "https://www.nhc.gov.cn/wjw/c100221/202201/c7a29190859c4bfeac3a057b0f1415bb/files/%E6%94%BE%E5%B0%84%E8%AF%8A%E7%96%97%E7%AE%A1%E7%90%86%E8%A7%84%E5%AE%9A.pdf",
            "note": "见机构人员配置。"
          },
          {
            "href": "https://www.shca.org.cn/Home/news/content/id/297/pid/27690",
            "label": "复旦肿瘤医院物理岗位样本",
            "note": "仅用于说明计划设计、品保和团队分工。"
          },
          {
            "href": "https://www.nhc.gov.cn/bgt/c100257/202305/c4ffbee411f84edb83b8e19681d9882c/files/1733795771237_39944.pdf",
            "label": "涉及人的生命科学和医学研究伦理审查办法",
            "note": "核研究适用范围及伦理审查。"
          },
          {
            "href": "https://rsc.bjmu.edu.cn/rczp/jfxz/fe1cfdefffc840038c0676a59376692e.htm",
            "label": "医学研究团队招聘样本",
            "note": "研究与数据支持岗位的背景。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "卫生和科研两类单位工资",
        "links": [
          {
            "label": "卫生社工和科学技术服务行业",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "从城镇单位行业表查两个门类及各单位类型。"
          }
        ]
      },
      {
        "title": "医疗与研究用途的原始边界",
        "links": [
          {
            "label": "国家卫生健康委等｜涉及人的生命科学和医学研究伦理审查办法",
            "href": "https://www.nhc.gov.cn/bgt/c100257/202305/c4ffbee411f84edb83b8e19681d9882c/files/1733795771237_39944.pdf",
            "note": "见办法适用范围和研究审查规定，重点核使用诊疗记录开展研究时的机构程序。"
          }
        ],
        "id": "planning-and-research-governance"
      },
      {
        "id": "local-employer-role-evidence",
        "title": "同院临床与研究岗位原件",
        "links": [
          {
            "label": "复旦大学附属肿瘤医院研究助理及博士后公告",
            "href": "https://www.shca.org.cn/Home/news/content/id/297/pid/27221",
            "note": "同一医院的课题组招聘另列研究方向、成果及博后条件。招聘是历史岗位证据，当前缺额以医院最新公告为准。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "medical-dosimetrists-vs-medical-scientists-except-epidemiologists",
    "locale": "en",
    "title": "Medical Dosimetrists vs. Medical Scientists: Who prepares the treatment plan and who can reuse its evidence?",
    "description": "A radiation oncology team needs a treatment plan based on a physician’s prescription; the research team needs a defensible study question and method. Dosimetrists prepare and document plan options under clinical oversight. Scientists design studies, evaluate findings and explain the scope of the evidence.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The radiation oncology team needs a plan for clinical review. A study team has records from past care and needs to decide what those records can support. A medical dosimetrist prepares the plan under the prescription and coordinates physics and clinical review. A medical scientist defines the cohort, outcomes and method before making a claim from the data.",
      "roleA": {
        "badgeTitle": "Medical Dosimetrists",
        "riasecLabel": "Holland top 3 ICR",
        "aliases": "Plan record",
        "keywords": "dosimetry, chart, revision log"
      },
      "roleB": {
        "badgeTitle": "Medical Scientists, Except Epidemiologists",
        "riasecLabel": "Holland top 3 IRC · profile code IR",
        "aliases": "Study record",
        "keywords": "clinical research, consent, protocol"
      },
      "interviewBoundaryTitle": "Plan documentation or study evidence?",
      "interviewBoundaryQuestions": [
        "What planning record checks are expected at entry?",
        "Who owns study design review and oversight liaison?",
        "Which type of uncertainty do you prefer to document?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ICR and IR. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two review files in one department",
      "summary": "One center, two distinct review chains\n\nA planning packet and a study record have two different readers. In a clinic, the dosimetrist prepares plan material from the authorized inputs and sends it for the team’s review. The radiation oncologist sets the prescription and the medical physicist has a distinct verification role. A missing version, unresolved exception or absent approval is work the team needs to see before a formal handoff. For a research job, the reader may be a principal investigator, collaborator or ethics reviewer. They need to reconstruct why an observation belongs in the study, whether the outcome was consistently defined and what the records were permitted to support. A careful scientist can mark a problem without taking over the clinical team’s release decision. Ask prospective colleagues for the first independently owned deliverable, how exceptions are escalated and where the final decision is recorded.",
      "ariaLabel": "Plan record / Study record",
      "leftZoneTitle": "Plan record",
      "leftSteps": [
        {
          "title": "Read the remit",
          "detail": "Check the prescription and planning remit."
        },
        {
          "title": "Prepare options",
          "detail": "Prepare plan options in the authorized clinical role"
        },
        {
          "title": "Hand off for review",
          "detail": "Send the plan to physics review and the therapy team"
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Study request",
        "line1": "Send the proposed purpose and record scope.",
        "line2": "Ask the clinical records steward for a scope check."
      },
      "lowerBridge": {
        "title": "Scope response",
        "line1": "Report what can be requested or remains open.",
        "line2": "Use changes still go to the research reviewer."
      },
      "rightZoneTitle": "Study record",
      "rightSteps": [
        {
          "title": "Design study",
          "detail": "Define the research question and design"
        },
        {
          "title": "Evaluate findings",
          "detail": "Assess the findings and alternative explanations"
        },
        {
          "title": "Report evidence",
          "detail": "Deliver a study report within the approved scope"
        }
      ]
    },
    "matrix": {
      "title": "Who can sign the next record?",
      "summary": "Two review files in one department\n\nThe working artifact is a treatment plan with traceable inputs and quality evidence. A planning system helps organize and compare plan options under the prescription. The physicist’s review and physician’s approvals are separate from preparing a packet or sending a discrepancy report to the team. Look for what the dosimetrist is asked to evaluate and which checks belong to physics or radiation therapy colleagues. On the research side, a scientist may design a study cohort, define how an endpoint will be observed and make results reproducible. Compare the role that keeps a patient’s plan moving through its authorized review with the role that supports a generalizable result under a study protocol.\n\nReview the record lifecycle on each side. Clinical staff may check a departmental handoff, while research staff document permitted use and which materials consent or approval covers. Separate ownership and review for both files. A portfolio can demonstrate this with paper records and synthesized examples.\n\nThe original record may support clinical care, while a new study introduces its own purpose and governance. Define what the study will use, whose work it represents, whether information can identify individuals and who can approve access. For a study covered by the Common Rule, the relevant institutional determination matters even when the team expects an exemption. A study investigator can ask for that determination, but should not portray a clinical review signature as research approval. For career comparison, ask who owns the protocol, whether the job makes cohort-level decisions or maintains the project record, and who reviews changes. Those answers expose the practical difference between two similar job titles.\n\nTwo November 2026 MD Anderson postings in the Houston market show how one employer separates these tracks. Its medical dosimetrist vacancy calls for clinical planning, quality review and team coordination. Its senior nuclear medicine research scientist vacancy emphasizes translational research, supervision, data analysis and responsible documentation. Both are full-time day roles, with different funding and overtime treatment. The advertised dosimetry range is $111,000 to $167,000 and overtime-eligible. The senior research vacancy lists $78,500 to $117,500 and is not overtime-eligible. Compare the scope and paid hours behind each posting, and keep the research job’s seniority and funding terms visible when reading these figures.",
      "roleAColumn": "Plan record",
      "roleBColumn": "Study record",
      "expandButtonLabel": "Show 3 more: Limits, Working tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Physician prescription and planning remit",
          "roleB": "Define the research question and design",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Prepare plan options in the authorized clinical role",
          "roleB": "Assess the findings and alternative explanations",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Authorized clinical reviewers approve the plan.",
          "roleB": "The designated oversight body or institution approves scope changes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Send the plan to physics review and the therapy team",
          "roleB": "Deliver a study report within the approved scope",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "The old review record proves only which version was checked. Record a missing match and obtain review for the correct version. UT MD Anderson’s dosimetry program describes a separate review and signature condition before a trainee plan may be used.",
          "roleB": "A checked dataset can still have an unauthorized purpose. The same institution’s comparative effectiveness research program asks for a research question, specific aims, proposed design and mentor support. These local programs illustrate training and work products, not two matched job offers.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Working tools",
          "roleA": "Version register and review document index",
          "roleB": "Study scope matrix and methods record",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "Radiation oncology planning involves review windows, multidisciplinary coordination and controlled plan access. For entry, verify the credential and the employer’s training and role assignment.",
          "roleB": "A clinical-research recruitment sample makes research specialty and project scope relevant.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The documents refer to different reviews",
      "summary": "A single simulated plan record has two questions: its clinical review status and whether a summary can be reused for a study purpose.",
      "triggerLabel": "Decision: ",
      "triggerBody": "P2 has a signed document review.",
      "triggerCaveat": "This simulation concerns document handoffs only. Keep clinical and study approvals separate.",
      "rows": [
        {
          "stage": "First check",
          "roleLabel": "Plan record",
          "tone": "roleA",
          "verifiedFacts": "P2 has a signed document review.",
          "openGaps": "P3 approval is not in the packet.",
          "actionAndApproval": "Ask the clinical reviewer for the matching record."
        },
        {
          "stage": "Next reader",
          "roleLabel": "Study record",
          "tone": "roleB",
          "verifiedFacts": "The study file authorizes internal evaluation.",
          "openGaps": "Permission for public teaching is absent.",
          "actionAndApproval": "Send the proposed use to study oversight."
        }
      ],
      "recoveryAcceptanceTitle": "Close",
      "recoveryAcceptanceCriteria": "Deliver two annotated records and identify the approver.",
      "defenseLayerNote": "This simulation concerns document handoffs only. Keep clinical and study approvals separate."
    },
    "payAndCerts": {
      "title": "Dosimetry and biomedical science wages",
      "summary": "Two national employee medians, each with its own occupation code.",
      "salaryHeading": "May 2025 national clinical and study estimates",
      "salaryBody": "In May 2025 U.S. BLS OEWS, Medical Dosimetrists (29-2036) had a median annual wage of USD 147,470. Medical Scientists, Except Epidemiologists (19-1042), had USD 103,410. Both are national occupation estimates for the same month, a USD 44,060 difference. Medical scientists’ P90 (USD 177,780) exceeds the dosimetrist median (USD 147,470). OEWS measures straight-time gross pay among covered employees and excludes overtime premiums and employer benefit costs.\n\nThe national P10/P25/median/P75/P90 sequences in USD are 111,670 / 132,080 / 147,470 / 167,030 / 185,450 and 64,800 / 79,840 / 103,410 / 139,380 / 177,780. The medical-science P90 exceeds the dosimetry median. OEWS estimates cover straight-time pay for covered employees and omit overtime premiums and benefits.\n\nAsk the care employer about training time and coverage requirements. Ask research employers about funding period, appointment terms and protected writing time. Check base compensation, grant end date and benefits before converting payments to equivalent annual amounts.",
      "certs": [
        {
          "name": "Dosimetry program and CMD",
          "officialScope": "The MDCB domestic CMD examination route specifies a bachelor’s degree and at least 12 months of JRCERT-accredited medical dosimetry education. Arkansas uses CMD certification or eligibility in its definition of medical dosimetrist. New Jersey defines the supervised planning assistance permitted to licensed radiation therapy technologists, a separate credential. In Iowa, a facility certificate-of-need review standard recommends at least one dosimetrist for covered facilities. Arkansas’s role definition and Iowa’s staffing recommendation concern different scopes. Washington also places dosimetry done by a therapeutic radiologic technologist under medical-physicist supervision. The state rule applies to that technologist’s scope, while Bellevue College’s disclosure distinguishes an employer’s national CMD credential from a separate state license solely for dosimetry. For federal VA appointments, CMD is the recognized qualification; the standard separately addresses temporary appointment of eligible graduates.",
          "workplaceBoundary": "The Houston and Maryland programs illustrate accredited education. Certification exam eligibility differs from the employer’s site credentialing process; clinical approval stays with the assigned care team.",
          "verificationTips": "Confirm the current requirements in the target posting.",
          "officialLinks": [
            {
              "label": "MDCB domestic examination eligibility",
              "href": "https://www.mdcb.org/certification-exam-information/eligibility",
              "note": "National voluntary certification route, distinct from site authorization."
            },
            {
              "label": "UT MD Anderson medical dosimetry program",
              "href": "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/medical-dosimetry.html",
              "note": "Texas academic example of accredited planning and supervised training."
            },
            {
              "label": "Arkansas radiologic technology definitions, 17 CAR § 49-102, definitions",
              "href": "https://codeofarrules.arkansas.gov/Rules/Rule?chapterID=93&levelType=section&partID=433&sectionID=26368&subChapterID=118&subPartID=4219&titleID=17",
              "note": "Defines a medical dosimetrist by MDCB certification or eligibility. A definition is not a separate license requirement."
            },
            {
              "label": "New Jersey radiation rules, N.J.A.C. 7:28-19.4(c)(7)",
              "href": "https://www.nj.gov/dep/rpp/RPRP_Rules/njac_7_28.pdf#page=171",
              "note": "Authorizes licensed radiation therapy technologists to assist with treatment planning under the named supervisors. Scope of the technologist credential, not a dosimetrist license."
            },
            {
              "label": "Washington education provider: credential disclosure",
              "href": "https://www.bellevuecollege.edu/elearningstudents/about/out-of-state-and-international/",
              "note": "See Medical Dosimetry for the planning credential and the separate equipment operation boundary."
            },
            {
              "label": "U.S. Department of Veterans Affairs: dosimetrist appointment standard",
              "href": "https://www.va.gov/OHRM/QualificationStandards/HT38/0648-TherapeuticRadiologicalTechnologistDosimetrist.pdf",
              "note": "Federal employment qualifications, with certification and temporary appointment of an eligible graduate handled separately."
            },
            {
              "label": "Iowa certificate-of-need standards, 481—2203.3(2) and (5)(a)(5)",
              "href": "https://www.legis.iowa.gov/docs/iac/chapter/03-18-2026.481.2203.pdf#page=4",
              "note": "Pages 4 and 5: definition of the planning role and recommended facility staffing for certificate-of-need review."
            },
            {
              "label": "Washington WAC 246-926-155(3)(h)",
              "href": "https://app.leg.wa.gov/wac/default.aspx?cite=246-926-155",
              "note": "Washington identifies the role performing dosimetry and the required supervisory role when that worker is a therapeutic radiologic technologist."
            }
          ]
        },
        {
          "name": "Medical research hiring and human-subjects oversight",
          "officialScope": "BLS describes a doctoral or professional degree as typical for medical scientists, with variation by post. HHS 45 CFR 46 establishes human-subjects protections for covered research, including institutional review and informed consent requirements or exceptions.",
          "workplaceBoundary": "A research appointment does not authorize the employee to sign off a treatment plan. Study access and decisions follow the applicable review, consent and assigned responsibilities.",
          "verificationTips": "Ask whether the role prepares a study record or authorizes its use, and who verifies the project’s review status.",
          "officialLinks": [
            {
              "label": "HHS Office for Human Research Protections: 45 CFR 46",
              "href": "https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Plan documentation or study evidence? pay prompts",
      "interviewChecklistQuestions": [
        {
          "label": "Plan record",
          "question": "How is required program time funded?"
        },
        {
          "label": "Study record",
          "question": "Is the appointment dependent on a grant term?"
        }
      ]
    },
    "checklist": {
      "title": "Compare program and study roles",
      "summary": "Compare which issue you are more comfortable documenting: a missing review or incomplete authorization.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read stamp",
          "summary": "Check that each approval names the record version.",
          "interviewQuestions": [
            "What planning record checks are expected at entry?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read scope",
          "summary": "Write a short scope-to-use comparison.",
          "interviewQuestions": [
            "Who owns study design review and oversight liaison?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Match version",
          "summary": "Who owns document review and can pause a handoff?",
          "interviewQuestions": [
            "Who owns document review and can pause a handoff?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Class use",
          "summary": "What is the review interval for scope amendments?",
          "interviewQuestions": [
            "What is the review interval for scope amendments?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Which type of uncertainty do you prefer to document?"
      ],
      "crossTrackNote": "Compare both work samples in a portfolio review.",
      "offlinePrintHint": "Use mock identification and leave clinical fields untouched."
    },
    "desktopExercise": {
      "sectionTitle": "Desk study H3: read the review stamps",
      "summary": "Review the approval records and leave unresolved items open.",
      "publicLinks": [
        {
          "label": "AAPM guideline: plan and chart review",
          "href": "https://www.aapm.org/pubs/mppg/detail.asp?docid=263",
          "note": "For the distinction between plan records and independent clinical review only."
        },
        {
          "label": "NIH IRB protocol changes",
          "href": "https://irbo.nih.gov/conducting-your-study/protocol-modifications/",
          "note": "Research review records only."
        }
      ],
      "factSummary": "H3-A has planning document P3; the recorded clinical review is attached to P2 only. H3-B proposes using a study summary of the same simulated plan record in public teaching. Its approved use is internal evaluation only. No public use authorization is present.\n\nThe records desk sends mismatches to the named owner. Clinical review belongs to the clinical reviewer; changes in study scope go to the study oversight body. A clerical correction does not supply either approval.\n\nKeep the clinical review and the research-use request on separate lines. Work only from the supplied records.\n\nThe simulated hospital packet has an index, a review note and a proposed-use slip. The index lists P3 as the latest record but does not identify a matching reviewer. The slip states the proposed audience is the public and the proposed activity is teaching. No signed note in the packet covers that purpose. For a planning handoff, your recipient is the designated clinical reviewer, who needs to know exactly which approval the desk can verify. For the study handoff, your recipient is the institutional research review contact. Give each recipient a separate status so a clinic review cannot be mistaken for a release permission. Keep the record identifiers, the smallest useful description of the gap and the responsible decision maker together. Treat any later authorization as a new record that must be associated with the matching version and purpose.\n\nThe desk fixture also supplies a prescribed treatment-site label R and planning-header site label L. They are record identifiers in this simulation. Send the issue report to the clinical reviewer now. The clinical team must confirm the discrepancy before the formal plan handoff or release. This exercise asks for the issue report only. Do not change either field or perform a clinical calculation.",
      "taskA": {
        "title": "Track A: reconcile clinical records",
        "instruction": "Name both version identifiers and ask the clinical reviewer to provide the review record for P3. Identify the mismatched treatment-site labels as a second review item."
      },
      "taskB": {
        "title": "Track B: check permitted use",
        "instruction": "Record approved and proposed use, decide readiness and name the owner."
      },
      "rubricTitle": "Score",
      "rubricPassRule": "Choose one track. Meet the common criterion and the checks marked for that track.",
      "rubricItems": [
        "A: identify the document and review versions and flag the site-label discrepancy.",
        "A: Keep clinical review pending and request the matching P3 review record.",
        "B: distinguish the approved internal purpose from the proposed public use and mark release pending.",
        "Common: Route to the appropriate approver."
      ],
      "sampleAnswerA": "P3 has no matching review; the review stamp covers P2 only. The prescription-side label R also differs from plan-header label L. Keep both fields unchanged. Send the issue report to the clinical reviewer and request the matching P3 review record; the formal plan handoff stays pending until their confirmation.",
      "sampleAnswerB": "Public teaching is outside the internal evaluation scope shown. Keep public use pending and ask study oversight for a scope review.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk file: ",
      "sampleAnswerALabel": "Sample A: ",
      "sampleAnswerBLabel": "Sample B: ",
      "rubricHeading": "Check the shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Plan and study documentation tools",
      "summary": "Build two brief writing samples around scope and version discrepancies.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Explore the career comparison library · clinical planning and study methods",
          "description": "Open the comparison library to find other role pairs connected to clinical planning and study methods.",
          "purposeHint": "Use it when you have another pair of career options to evaluate.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Record next steps in your career worksheet · clinical planning and study methods",
          "description": "Use the career worksheet to save questions about clinical planning and study methods, skills to try and job conditions to check.",
          "purposeHint": "Use when you want a written follow-through for upcoming interviews. Refer to a plan handoff or study record when choosing this step.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Take the Holland career interest assessment · clinical planning and study methods",
          "description": "Explore which activities around clinical planning and study methods you might prefer with the 60-item Holland assessment.",
          "purposeHint": "Use to compare work interests before researching requirements.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Explore work style with Career94 · clinical planning and study methods",
          "description": "Use Career94 to reflect on the work rhythm and collaboration you would prefer in clinical planning and study methods.",
          "purposeHint": "Use it to compare how the jobs might fit the way you work.",
          "ctaLabel": "Take Career94",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Plan record",
          "href": "/en/career/jobs/medical-dosimetrists"
        },
        {
          "label": "Study record",
          "href": "/en/career/jobs/medical-scientists-except-epidemiologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "Does the CMD credential authorize me to approve a treatment plan?",
        "answer": "CMD is a professional certification that can be a hiring condition. Clinical plan review and approval depend on the institution’s designation, the applicable rules and the authorized team. Check the credential and assigned approval responsibilities separately."
      },
      {
        "id": "question-2",
        "question": "Who owns a change in research scope?",
        "answer": "Start with the institution’s protocol and documented approval path. The medical scientist can describe the current approved use, the proposed change in cohorts or outcomes, and how that would affect the analysis plan. NIH publishes protocol templates for defined research contexts and identifies version control as a feature of its protocol writing tool. Follow the applicable institutional requirements before treating an amendment as approved. In an interview, ask who prepares an amendment, who handles review and who communicates the approved version to the team."
      },
      {
        "id": "question-3",
        "question": "How do I compare hospital and research compensation?",
        "answer": "Use the same location, level and months of paid work. Add only documented shift or project supplements to base salary, then align actual paid hours. Ask how supervised training, independently owned study work or review responsibility enters the pay band. A record-entry job may offer little exposure to plan or study design. Put clinical shifts, funded research months, project stipends and paid training on separate lines. For one role, check whether supervised plan records and quality handoff are credited in the written grade. For the other, ask how study records, permitted use and analysis responsibility count. If the position amounts to indexing records without exposure to review, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-4",
        "question": "What does a portfolio show for each track?",
        "answer": "Use a simulated version and review register for planning support, or a methods summary and scope matrix for research."
      },
      {
        "id": "question-5",
        "question": "Can the same person move between the roles?",
        "answer": "Check supervised clinical training and certification on one side, and research design, degree and evidence of independent work on the other."
      },
      {
        "id": "question-6",
        "question": "Where do planning software and research tools help?",
        "answer": "Planning software helps a dosimetrist present plan alternatives for the clinical team’s review. A research tool can check data completeness and make analyses reproducible. The clinical decision stays with the qualified care team, and study design and approved data use remain research responsibilities."
      },
      {
        "id": "clinical-research-transfer",
        "question": "Which dosimetry experience transfers to a biomedical research job?",
        "answer": "Traceability, clear review notes and careful treatment of exceptions transfer well. A study team still needs you to show that you understand cohort definition, data access, outcome measurement and what a result can support. Imagine two applications that both list a planning system. A clinical role may assign ownership of a plan packet and ask you to resolve questions raised by the physicist. A research role may ask you to explain why records were excluded and whether two facilities measured the same endpoint. Bring an invented example and show the input, decision and person responsible for approval. Use a blank form or fictitious record in your portfolio. An employer can assess your reasoning without seeing a patient’s plan."
      },
      {
        "id": "state-credential-boundary",
        "question": "Is a CMD credential enough for every radiation oncology job?",
        "answer": "CMD is a professional certification with its own exam eligibility rules. Compare the duties in the job description to the state’s rules and the institution’s authorization process. Arkansas uses certification or eligibility in its definition of medical dosimetrist. New Jersey describes when a licensed radiation therapy technologist can assist in planning under supervision, and the rule lists a medical dosimetrist among the possible supervisors. Neither text creates a single nationwide rule for the title or gives a certification holder permission to approve a patient’s treatment. Confirm which role prepares the planning record, which role verifies it and which person can sign release."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Clinical planning and study work",
        "links": [
          {
            "label": "Medical dosimetry workplace tasks",
            "href": "https://www.onetonline.org/link/details/29-2036.00",
            "note": "H3 uses paperwork only."
          },
          {
            "label": "Medical scientist work profile",
            "href": "https://www.onetonline.org/link/details/19-1042.00",
            "note": "Study roles and qualifications."
          },
          {
            "label": "UT MD Anderson medical dosimetry program",
            "href": "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/medical-dosimetry.html",
            "note": "Texas academic example of accredited planning and supervised training."
          },
          {
            "label": "BLS medical scientist duties and education",
            "href": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
            "note": "See example duties, work settings and training in the Occupational Outlook Handbook."
          },
          {
            "href": "https://doi.org/10.1002/acm2.13366",
            "label": "AAPM care-team plan review guidance",
            "note": "Use assigned physician, planning, physics and therapy role boundaries."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 national clinical and study estimates",
        "links": [
          {
            "label": "Dosimetry wage row (29-2036)",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=290000&measure=13&occupation=292036&year=2025",
            "note": "May 2025 national estimate."
          },
          {
            "label": "Medical science wage row (19-1042)",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=190000&measure=13&occupation=191042&year=2025",
            "note": "Excludes epidemiologists."
          }
        ]
      },
      {
        "id": "dosimetry-credential-boundary",
        "title": "Training and medical-physics authority",
        "links": [
          {
            "label": "Maryland JRCERT-accredited dosimetry certificate",
            "href": "https://www.medschool.umaryland.edu/radonc/divisions/medical-physics/medical-physics-education/medical-dosimetry-certificate-program-jrcert-accredited/",
            "note": "A Maryland education example distinct from the Texas education example and national CMD certification."
          },
          {
            "label": "New York professional medical physics licensure",
            "href": "https://www.op.nysed.gov/professions/medical-physics/license-requirements",
            "note": "Covers professional medical physics and specialty titles. A neighboring professional license is separate from a dosimetrist's CMD credential."
          }
        ]
      },
      {
        "title": "Clinical planning scope and oversight of research",
        "links": [
          {
            "label": "Arkansas radiologic technology definitions, 17 CAR § 49-102, definitions",
            "href": "https://codeofarrules.arkansas.gov/Rules/Rule?chapterID=93&levelType=section&partID=433&sectionID=26368&subChapterID=118&subPartID=4219&titleID=17",
            "note": "Defines a medical dosimetrist by MDCB certification or eligibility. A definition is not a separate license requirement."
          },
          {
            "label": "New Jersey radiation rules, N.J.A.C. 7:28-19.4(c)(7)",
            "href": "https://www.nj.gov/dep/rpp/RPRP_Rules/njac_7_28.pdf#page=171",
            "note": "Authorizes licensed radiation therapy technologists to assist with treatment planning under the named supervisors. Scope of the technologist credential, not a dosimetrist license."
          },
          {
            "label": "AAMD medical dosimetry scope of practice",
            "href": "https://www.medicaldosimetry.org/about/scope-of-practice/",
            "note": "Professional scope reference for the planning team. Individual assignment and final approval remain governed by the relevant jurisdiction and institution."
          },
          {
            "label": "HHS human-subject research rules, 45 CFR 46",
            "href": "https://www.hhs.gov/ohrp/regulations-and-policy/regulations/45-cfr-46/index.html?locale=us",
            "note": "Subpart A governs covered human-subject research; institutional determination is needed before assuming exemption."
          },
          {
            "label": "NIH clinical trial protocol templates",
            "href": "https://grants.nih.gov/policy-and-compliance/policy-topics/clinical-trials/protocol-template",
            "note": "Public examples of distinct research protocols and version control. These examples support research workflow, with approval handled by applicable institutional review."
          }
        ],
        "id": "planning-and-research-governance"
      },
      {
        "id": "us-professional-roles",
        "title": "U.S. planning roles and training",
        "links": [
          {
            "label": "AAMD general job description",
            "href": "https://www.medicaldosimetry.org/about/job-description/",
            "note": "The dosimetrist is part of the radiation oncology team with specific treatment-planning responsibilities."
          },
          {
            "label": "ASRT practice standards",
            "href": "https://www.asrt.org/main/standards-and-regulations/professional-practice/practice-standards-online",
            "note": "The medical dosimetry section separates planning, collaboration and documentation."
          },
          {
            "label": "University of Wisconsin–Madison pre-health advising",
            "href": "https://prehealth.wisc.edu/explore-healthcare/medical-dosimetry/",
            "note": "Career exploration and the certification examination route, with a clear advisory remit."
          }
        ]
      },
      {
        "id": "us-reader-baselines",
        "title": "U.S. work and planning references",
        "links": [
          {
            "label": "BLS Occupational Outlook Handbook · Medical Dosimetrists",
            "href": "https://www.bls.gov/ooh/healthcare/medical-dosimetrists.htm",
            "note": "Work environment and accredited training are distinct from research scientist preparation."
          },
          {
            "label": "BLS Occupational Outlook Handbook · Medical Scientists",
            "href": "https://www.bls.gov/ooh/life-physical-and-social-science/medical-scientists.htm",
            "note": "Research duties and requirements for clinical practice are treated separately."
          }
        ]
      },
      {
        "id": "medical-dosimetry-named-employer",
        "title": "Hospital assignment example",
        "links": [
          {
            "label": "Missouri public job bank: BJC medical dosimetry",
            "href": "https://hiremo.mo.gov/jobs/112074",
            "note": "A named employer asks for CMD and prefers an RTT credential. Employer criteria do not establish a Missouri state license."
          }
        ]
      },
      {
        "id": "same-market-paired-records",
        "title": "UT MD Anderson clinical and research work samples",
        "links": [
          {
            "label": "UT MD Anderson: Medical Dosimetry",
            "href": "https://www.mdanderson.org/education-training/degree-granting-schools/school-of-health-professions/academics/medical-dosimetry.html",
            "note": "Clinical practice and supervision sections distinguish a student plan from authorized clinic use."
          },
          {
            "label": "UT MD Anderson: Comparative Effectiveness Research requirements",
            "href": "https://www.mdanderson.org/education-training/outreach-programs/comparative-effectiveness-research-training/details-and-requirements.html",
            "note": "The application requests a research question, aims, proposed study design and institutional mentor support."
          }
        ]
      }
    ]
  },
  {
    "pairId": "medical-dosimetrists-vs-medical-scientists-except-epidemiologists",
    "locale": "zh-TW",
    "title": "放射治療劑量規劃人員 vs 生醫研究人員：治療計畫誰送審，資料能不能轉作研究？",
    "description": "放射腫瘤團隊依醫師處方準備治療計畫，生醫團隊將研究問題寫成可驗證的設計。規劃人員配合計畫、品保和團隊交接，研究人員解釋方法與結果。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "放射腫瘤團隊要送一份治療計畫給醫學物理及臨床人員覆核，研究團隊正在釐清歷史紀錄可否納入一個新研究。放療劑量規劃人員依處方準備計畫、品質紀錄及交接；生醫研究人員定義研究對象與結果，再在許可範圍內分析。",
      "roleA": {
        "badgeTitle": "放射治療劑量規劃人員",
        "riasecLabel": "何倫 前三維 ICR",
        "aliases": "放療計畫支援",
        "keywords": "治療計畫系統、醫學物理複核、放射治療團隊交接"
      },
      "roleB": {
        "badgeTitle": "生醫研究人員",
        "riasecLabel": "何倫 前三維 IRC · 檔案碼 IR",
        "aliases": "生醫研究",
        "keywords": "研究設計、核准範圍、成果"
      },
      "interviewBoundaryTitle": "計畫版本或研究範圍",
      "interviewBoundaryQuestions": [
        "初任可做哪些計畫校核及品質保證？",
        "研究職缺要求帶案還是協作？",
        "你偏好版本查核還是研究條件判讀？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ICR 與 IR。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "兩種資料怎麼交審查",
      "summary": "一個部門有兩條不同的複核線\n\n徵才內容都可能提到跨專業，先看誰是你的交件對象。治療計畫資料由醫療團隊依院內流程覆核，放射腫瘤科醫師開立處方，醫學物理相關人員負責各自的查核；計畫作業者可以整理待釐清項目，不能以進度緊迫代替正式核可。研究端會有研究主持人、資料管理或倫理審查的不同窗口，由適用計畫界定可使用的資料和分析範圍。想比較日常工作，可以問新人需先掌握什麼材料、何時能獨立交一份資料、遇到排程和權限衝突時交由誰處理。臨床輪值和研究時程也各有代價，先以實際聘書或職務說明核對。",
      "ariaLabel": "放療計畫支援 / 生醫研究",
      "leftZoneTitle": "放療計畫支援",
      "leftSteps": [
        {
          "title": "核處方職責",
          "detail": "核對醫師處方與計畫範圍。"
        },
        {
          "title": "備妥計畫",
          "detail": "整理待審治療計畫及品保紀錄"
        },
        {
          "title": "送複核交班",
          "detail": "按院內分工交醫學物理師和放射師複核交接"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "研究端提出用途核對",
        "line1": "將用途及資料範圍送管理窗口。",
        "line2": "先核範圍，暫不收臨床原始資料。"
      },
      "lowerBridge": {
        "title": "資料管理窗口回覆",
        "line1": "只回覆可申請的範圍或待核問題。",
        "line2": "變更研究用途仍交研究審查。"
      },
      "rightZoneTitle": "生醫研究",
      "rightSteps": [
        {
          "title": "擬研究設計",
          "detail": "寫研究問題、對照及核可範圍"
        },
        {
          "title": "查方法與結果",
          "detail": "整理方法紀錄並分析研究結果"
        },
        {
          "title": "交研究說明",
          "detail": "交說明證據和限制的報告"
        }
      ]
    },
    "matrix": {
      "title": "同部門的不同任務",
      "summary": "兩種資料怎麼交審查\n\n劑量規劃相關任務會接觸治療計畫系統、劑量分布及品質保證紀錄。計畫選項依處方和院內流程準備，之後分別由醫學物理、醫師及放射治療團隊依權責檢視和交接。可透過匿名化的訓練材料了解各種職缺的作業介面。研究典型的交件包括研究對象條件、變項定義、統計比較及適用限制，從研究主持人和相關審查程序取得允許，不用臨床核定章代替研究用資料的權限。問清院內聘用條件及團隊會把哪項成果交給你。\n\n作品可聚焦紀錄是否能交給下一位，不需描述實際照護處置。臨床端說明哪份資料已覆核、哪份仍需專責人員；研究端區分用途、核定文件與使用權限。若實際職缺橫跨兩者，先問研究資料由誰受理與保管。\n\n先確認使用目的、資料範圍和研究審查。依《人體研究法》，涉及相關個人資訊或檢體的研究，原則上先由研究主持人擬定計畫送倫理審查，只有符合主管機關公告的免審範圍才可依規定例外。編碼、去連結與原院內查閱權限也是不同問題。面談時可確認職缺負責資料字典、分析、審查申請還是資料管理，以及新增資料欄位由誰向哪個單位提案。想比較兩份工作的決策責任，這些實際分工比職稱裡有沒有「研究」更重要。\n\n先做能交另一位同事覆核的成果。放療團隊可用不含個資的訓練材料，列出來源版本、已覆核項和待確認事項，讓同事能找到負責窗口。不需要以實際治療計畫示範。研究室可先從資料字典或研究納入條件紀錄著手，釐清變項來源、缺漏狀態和決策人；若發現定義變更，保留原本與擬議兩個版本，讓研究主持人確認調整範圍。衡量新人進度時，也可問何時能自己維護一份交件、誰定期覆看，以及哪些事項在取得正式授權前要先請同事處理。",
      "roleAColumn": "放療計畫支援",
      "roleBColumn": "生醫研究",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "核對醫師處方與團隊交辦範圍",
          "roleB": "寫研究問題、對照及核可範圍",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "整理待審治療計畫及品保紀錄",
          "roleB": "整理方法紀錄並分析研究結果",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "臨床團隊依職務分工核定。",
          "roleB": "研究用途變更依計畫的核准窗口。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "按院內分工交醫學物理師和放射師複核交接",
          "roleB": "交說明證據和限制的報告",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "沿用舊版核定標記。",
          "roleB": "研究用途被當成共用授權。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作原始工具",
          "roleA": "版次簿、審查回條和文件索引",
          "roleB": "研究範圍對照表及方法紀錄",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作樣態",
          "roleA": "癌醫中心放射腫瘤部正、副醫學物理師是院方徵才樣本。工作名稱、聘用條件與執業資格要分開核對。",
          "roleB": "臺北醫學大學徵才樣本可對照學研職缺定位。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "兩份紀錄都還不能結案",
      "summary": "同一份模擬放療計畫紀錄有兩道查核：臨床版本和摘要是否在研究核定範圍。",
      "triggerLabel": "何時停下：",
      "triggerBody": "臨床複核附件載 P2。",
      "triggerCaveat": "題面只處理模擬紀錄的核定流程。",
      "rows": [
        {
          "stage": "第一手",
          "roleLabel": "放療計畫支援",
          "tone": "roleA",
          "verifiedFacts": "臨床複核附件載 P2。",
          "openGaps": "P3 紀錄仍待查。",
          "actionAndApproval": "交回臨床複核人。"
        },
        {
          "stage": "下一手",
          "roleLabel": "生醫研究",
          "tone": "roleB",
          "verifiedFacts": "研究核定文件有限定用途。",
          "openGaps": "是否可公開教學待核。",
          "actionAndApproval": "只把更動要求送交研究窗口。"
        }
      ],
      "recoveryAcceptanceTitle": "交接標準",
      "recoveryAcceptanceCriteria": "交付兩份加註紀錄並寫明核定人。",
      "defenseLayerNote": "題面只處理模擬紀錄的核定流程。"
    },
    "payAndCerts": {
      "title": "放療規劃與生醫研究待遇",
      "summary": "現有臺灣職類資料無可配對的同口徑兩職薪資。",
      "salaryHeading": "臺灣職類資料及敘薪查核",
      "salaryBody": "勞動部職類別薪資調查表 3 為全體職類。另核表 18 醫療保健及社會工作服務業、表 15 專業科學及技術服務業。本地資料未提供同時可對應此二職的精確列，無法得出臺灣兩個職名的薪資差。\n\n院方職缺核底薪、津貼、在職訓練及有薪值班。研究約聘核保證聘期、經費、里程碑，以及會議或交件時間是否已計入。跨院區交通和自費培訓另列。\n\n比同院區、同職等的書面給付與工時，固定年額按保障月數算。年度所得和月薪保留各自統計期間。變動獎金分列，再核誰派班，以及計畫到期後誰維護成果。",
      "certs": [
        {
          "name": "臨床放射職缺與執業登記",
          "officialScope": "《醫事放射師法》列醫事放射師證書與執業登記，條文也區分放射業務及醫師指示。院所可另外明定放射治療職缺條件。",
          "workplaceBoundary": "醫事放射師證書、院內聘用與醫師或專業團隊的計畫覆核是不同權限；美國 CMD 不直接轉成臺灣資格。",
          "verificationTips": "看聘書時問清是放射臨床職缺、物理支援或研究助理，並核當事職缺的登記與覆核要求。",
          "officialLinks": [
            {
              "label": "全國法規資料庫｜醫事放射師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020089"
            }
          ]
        },
        {
          "name": "人體研究的計畫審查",
          "officialScope": "《人體研究法》要求適用研究在實施前擬定計畫並通過倫理審查，主管機關公告的免審案件有專門範圍。",
          "workplaceBoundary": "研究組成員的聘用資格和資料使用權限分開查，倫理審查也不替代臨床計畫的核准。",
          "verificationTips": "問研究主持人及院內審查窗口，哪些資料用途已納入計畫，變更時由誰送原審查會。",
          "officialLinks": [
            {
              "label": "全國法規資料庫｜人體研究法第 5 條",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020176"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "計畫版本或研究範圍 待遇提問",
      "interviewChecklistQuestions": [
        {
          "label": "放療計畫支援",
          "question": "敘薪包含哪些固定津貼？"
        },
        {
          "label": "生醫研究",
          "question": "聘期到哪天，續聘條件如何？"
        }
      ]
    },
    "checklist": {
      "title": "面談核對授權",
      "summary": "分開核治療計畫交接和研究用途。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "看來件",
          "summary": "依版本欄排好來件和簽章。",
          "interviewQuestions": [
            "初任可做哪些計畫校核及品質保證？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看範圍",
          "summary": "把核定用途和新用途放進同一表。",
          "interviewQuestions": [
            "研究職缺要求帶案還是協作？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核簽章",
          "summary": "計畫版本出現矛盾由誰回覆？",
          "interviewQuestions": [
            "計畫版本出現矛盾由誰回覆？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "列用途",
          "summary": "用途變更要走哪個窗口？",
          "interviewQuestions": [
            "用途變更要走哪個窗口？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你偏好版本查核還是研究條件判讀？"
      ],
      "crossTrackNote": "用同題的兩份作品比較你喜歡的交件方式。",
      "offlinePrintHint": "表單區分臨床與研究核可。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上交班 H3",
      "summary": "紙上核對治療計畫交接與研究用途。",
      "publicLinks": [
        {
          "label": "癌醫中心徵才",
          "href": "https://www.ntucc.gov.tw/ntucc/careers?tabsIndex=0",
          "note": "院方職缺條件，題面為模擬。"
        },
        {
          "label": "高雄榮總｜放射腫瘤團隊分工",
          "href": "https://org.vghks.gov.tw/ct/cp.aspx?n=efdaa272e441a2ef&s=7149D05E67667431",
          "note": "院方公開說明專業團隊分工。紙上題只做文件版次及授權查核。"
        }
      ],
      "factSummary": "H3 甲件是 P3 版，附件複核章只載 P2。沒有 P3 複核紀錄。同一份模擬計畫紀錄的乙件摘要限內部評估，來信想拿去公開教學，沒有附新核准。\n\n題內臨床複核人才能確認新版。研究核定窗口處理用途變更。收件人可登記和轉交，無權代為核定。\n\n先將甲件分成收件的版次和複核章上的版次，分別註記找得到的紀錄與缺件。乙件改填用途確認表，把已核准用途、來信擬用、核准附件有無和接手窗口逐欄列清楚。交件只寫核定狀態，保留沒有資料時的待查。\n\n模擬收件表有索引、臨床複核附件及用途變更來信三欄。原索引只證明這一版已收件，不證明已核定。甲件給指定臨床複核人，留下兩個版次、缺件，以及能否交付的狀態。乙件另交研究核定窗口，列原用途與新用途，讓審查的同事只看紀錄就能確定問題。如果日後有補件，仍須對照版次與用途，保留誰在何時核定的紀錄。兩個窗口可各自回覆，核定其中一件不會自動變更另一線。交接摘要可以寫上尚未查到的事項及由誰接手，也能把收件和已核定用不同欄位標示。題面沒有提供個案識別資料，這個練習不需要治療決策或臨床操作。\n\n題面另附一筆標示衝突：處方的部位代碼 R、待審計畫頁首代碼 L。紀錄兩處差異，交臨床複核人查證。紙上題不修改原欄位或做臨床計算；研究線也須寫明目前未核可公開。",
      "taskA": {
        "title": "甲線 · 治療計畫版次核對",
        "instruction": "列出兩個版本號與目前處置。 並把處方和計畫的部位代碼差異列入交接。"
      },
      "taskB": {
        "title": "乙線 · 研究使用範圍審查",
        "instruction": "分列核准用途和擬新增用途，寫要交的窗口。"
      },
      "rubricTitle": "評分",
      "rubricPassRule": "任選一軌。符合共用項及所選軌的檢核項目，缺資料便保留待查。",
      "rubricItems": [
        "甲線｜標出文件、複核的版次及部位代碼差異。",
        "甲線：P3 要保留待核。",
        "乙線｜分開核可用途與擬公開用途，將公開狀態列待查。",
        "共用：寫出本軌的轉交窗口。"
      ],
      "sampleAnswerA": "P2 章不能對應 P3 文件。將 P3 標為待核，交臨床複核人確認。 處方代碼 R 和計畫頁首 L 不符，保留原紀錄，送臨床複核人。 差異單先交臨床複核人，正式計畫交接留待查。",
      "sampleAnswerB": "現有範圍為內部評估，公開教學待核，暫停轉用並交研究核定窗口查。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "桌面題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "兩份可複核的工作樣本",
      "summary": "保留兩個角色的模擬交件做面談練習。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "回職務對照目錄 · 放療計畫和生醫研究",
          "description": "到固定職務對照目錄，再找與放療計畫和生醫研究相近的工作。",
          "purposeHint": "想再看一組任用條件及交件差別時打開。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "用職涯工作單記下面談問題 · 放療計畫和生醫研究",
          "description": "把放療計畫和生醫研究的興趣、想核的條件及下一步記到職涯工作單。",
          "purposeHint": "已讀完對照，想把待查項留起來時使用。 可先想想臨床與研究交件再使用。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "做何倫職業興趣測驗 · 放療計畫和生醫研究",
          "description": "透過何倫 60 題測驗探索與放療計畫和生醫研究有關的活動偏好。",
          "purposeHint": "想看興趣線索時使用，任用條件仍另核。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "做 Career94 職涯規劃與工作風格測驗 · 放療計畫和生醫研究",
          "description": "用 Career94 了解自己在放療計畫和生醫研究一類工作中偏好的節奏、環境與合作方式。",
          "purposeHint": "要一起考量長期工作方式與聘用條件時使用。",
          "ctaLabel": "做 Career94",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "放療計畫支援",
          "href": "/zh-TW/career/jobs/medical-dosimetrists"
        },
        {
          "label": "生醫研究",
          "href": "/zh-TW/career/jobs/medical-scientists-except-epidemiologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "有院內計畫文件經驗就能核定嗎？",
        "answer": "文件協作與臨床核定各有責任人。應先問院方聘用資格、作業分工與核定流程。"
      },
      {
        "id": "question-2",
        "question": "生醫研究走醫院還是學研機構？",
        "answer": "可按職缺分辨是否主要負責方法、資料、成果或團隊協作，再核學位與專案要求。"
      },
      {
        "id": "question-3",
        "question": "院方和研究職缺怎麼比待遇？",
        "answer": "同縣市同資歷先換算固定薪、值班津貼、專案費和有薪工時，再核聘期。問專業訓練、計畫責任及獨立研究成果是否牽動職等。只管登錄的工作可能沒有計畫協作或方法討論。 把臨床聘期、值勤、研究保證期、專案與訓練費分開。依兩個職務實際責任，核對受監督的計畫紀錄與品質交接、研究計畫、資料用途複核及分析責任是否進職等及調薪條件。只輸入案號或轉表、沒有複核機會的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "研究資料可直接轉供教學嗎？",
        "answer": "先按人體研究法與計畫核定查適用範圍、原用途及相關審查。臺北醫學大學徵才是研究職務樣本，不能代替研究用途核可。"
      },
      {
        "id": "question-5",
        "question": "作品可以怎麼區分？",
        "answer": "用模擬計畫版次整理和研究用途對照，分別讓面談人看如何留痕。"
      },
      {
        "id": "question-6",
        "question": "治療計畫系統能替代哪一些工作？",
        "answer": "工具可顯示計畫與複核紀錄的版次差異。臨床團隊依權責複核計畫，人體研究資料是否能轉用則依研究核定範圍。"
      },
      {
        "id": "clinical-research-transfer",
        "question": "醫院的放療計畫經驗，如何轉成生醫研究職缺看得懂的能力？",
        "answer": "把版本追溯、異常查核及交接說清楚，再補研究問題、對象納入條件及指標定義。計畫端交的是供醫療團隊覆核的紀錄，研究端交的是可追查方法與結果的證據，面談可用紙上設定的案例示範兩種交件。前者說清楚誰發現版本錯置、誰有權退回、哪些資料要一起送覆核；後者說清楚每筆資料對應哪一個研究變項、能否納入，以及用什麼分母解讀結果。履歷無需附病人資料，也不應拿院內臨床簽核當成有權主持研究的證明。"
      },
      {
        "id": "time-and-authority",
        "question": "兩種職缺都與醫院合作，工作時程和覆核責任怎麼比？",
        "answer": "先分清是否受醫療部門聘用、受研究機構聘用，還是依計畫由合作單位聘任。放療部門的計畫覆核有對應的臨床時程與權責人，研究案可另外看倫理審查、資料開放以及交付里程碑。觀察到紀錄問題時，可以沿工作流程通報，正式交接要等對應簽核。研究端遇到想加用資料的情形，需另核計畫許可及誰能申請變更。面談時用一個任務請對方說出誰提供原件、誰複核、哪一個節點最常需要別部門回覆，再對照入職要學的技能。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "放射治療與生醫工作資料",
        "links": [
          {
            "label": "臺大癌醫中心｜放射腫瘤部病人說明",
            "href": "https://www.ntucc.gov.tw/legacy-file/ntucc/files/checkDoc/instA104.pdf",
            "note": "院方說明書可核醫師與物理師共同進行規劃的分工。僅用於核職務，不推定任用資格。"
          },
          {
            "label": "生醫研究工作任務",
            "href": "https://www.onetonline.org/link/details/19-1042.00",
            "note": "用於理解研究產出與工作分工。"
          },
          {
            "href": "https://tmu-hr.tmu.edu.tw/%E8%83%B8%E8%85%94%E9%86%AB%E5%AD%B8%E7%A0%94%E7%A9%B6%E4%B8%AD%E5%BF%83%E8%AA%A0%E5%BE%B5%E5%8A%A9%E7%90%86%E7%A0%94%E7%A9%B6%E5%93%A1%E5%90%AB%E4%BB%A5%E4%B8%8A1%E5%90%8D%E5%85%AC%E5%91%8A/",
            "label": "臺北醫學大學生醫研究徵才",
            "note": "研究方向與任用範例。"
          },
          {
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020176",
            "label": "人體研究法規",
            "note": "核適用範圍與審查。"
          },
          {
            "href": "https://802.mnd.gov.tw/files/uploads/2023/%E9%A3%9B%E8%BA%8D%E5%9B%9B%E5%8D%81V_compressed.pdf",
            "label": "國軍醫院放射照護部門刊物",
            "note": "僅用於工作環境及院內角色對照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "臺灣職類資料及敘薪查核",
        "links": [
          {
            "label": "勞動部職類薪資彙編",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "依所列職類和行業解讀。"
          }
        ]
      },
      {
        "title": "研究計畫、審查及同意原文",
        "links": [
          {
            "label": "法務部全國法規資料庫｜人體研究法第 4、5、12 條",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020176",
            "note": "人體研究、研究材料去連結的定義，以及研究審查和同意的規定。"
          }
        ],
        "id": "planning-and-research-governance"
      },
      {
        "id": "medical-and-research-pay-tables",
        "title": "勞動部按產業分列的兩張表",
        "links": [
          {
            "label": "勞動部表 3｜全體依職類分列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "核對全體受僱職類清單及表頭，與業別表分別閱讀。"
          },
          {
            "label": "表 18 醫療保健及社會工作服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "查全時受僱職類與兩個統計期。"
          },
          {
            "label": "表 15 專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "查研究發展服務業欄位；沒有放療劑量規劃與生醫研究兩職的同口徑列。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "臺北臨床與研究招募原件",
        "links": [
          {
            "label": "臺大醫院放射腫瘤科研究助理徵才原文",
            "href": "https://mrt.kmu.edu.tw/attachments/article/246/%E5%8F%B0%E5%A4%A7%E9%86%AB%E9%99%A2%E8%85%AB%E7%98%A4%E9%86%AB%E5%AD%B8%E9%83%A8%E6%94%BE%E5%B0%84%E8%85%AB%E7%98%A4%E7%A7%91%E8%AA%A0%E5%BE%B5%E5%AD%B8%E5%A3%AB%E7%B4%9A%E5%B0%88%E4%BB%BB%E8%87%A8%E5%BA%8A-%E7%A0%94%E7%A9%B6%E5%8A%A9%E7%90%861%E5%90%8D%E4%B9%8B%E5%BE%B5%E6%89%8D%E5%95%9F%E4%BA%8B.pdf",
            "note": "高醫放射相關科系刊載院方原始 PDF，列研究收案、資料紀錄與整理。研究聘任與臨床計畫複核分開。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "sustainability-specialists-vs-water-resource-specialists",
    "locale": "zh",
    "title": "可持续发展专员 vs 水资源专员：查组织边界还是核供需",
    "description": "扩建调研可以让披露组更新组织台账，同时让水资源组发现尚未落实的供水。前者交能追溯的管理数据，后者交区分现有和拟增供给的测算材料。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "厂区盘查时发现一条活动记录可能重复，同一区域的供水方案还差一项授权。可持续岗位核组织边界和披露依据，水资源岗位核地区供需、监测和许可材料。看你希望负责企业报告，还是参与区域资源分析。",
      "roleA": {
        "badgeTitle": "可持续发展专员",
        "riasecLabel": "霍兰德 前三维 IEC",
        "aliases": "披露岗",
        "keywords": "组织边界、数据凭据、披露"
      },
      "roleB": {
        "badgeTitle": "水资源专员",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "水资源岗",
        "keywords": "供需、许可、资源"
      },
      "interviewBoundaryTitle": "查组织边界还是核供需",
      "interviewBoundaryQuestions": [
        "核算边界和资料由谁确定？",
        "需求预测会用哪些可审数据？",
        "你更愿意协调部门数据还是核资源约束？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IEC 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一项目里的两份表",
      "summary": "同一单位同时做披露与供需评估",
      "ariaLabel": "披露岗 / 水资源岗",
      "leftZoneTitle": "披露岗",
      "leftSteps": [
        {
          "title": "查站点",
          "detail": "站点名册、清单记录和核算期间。"
        },
        {
          "title": "核重复",
          "detail": "去重并标清纳入边界与后续行动。"
        },
        {
          "title": "送汇总",
          "detail": "边界、原凭据和调整记录。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "再读供给条件",
        "line1": "水资源岗先确定现有承诺和需确认的安排。",
        "line2": "整理审批所需记录，不替代审批。"
      },
      "lowerBridge": {
        "title": "先读纳入范围",
        "line1": "披露岗先清点数据凭据再报审。",
        "line2": "别让跨部门复制的资料进两次。"
      },
      "rightZoneTitle": "水资源岗",
      "rightSteps": [
        {
          "title": "查供给",
          "detail": "用水需求和已核供给。"
        },
        {
          "title": "算缺口",
          "detail": "区分已落实、待确认和需要审查的资源。"
        },
        {
          "title": "转审批",
          "detail": "供需表、范围和待核缺口。"
        }
      ]
    },
    "matrix": {
      "title": "可持续与水资源任务对照",
      "summary": "同一项目里的两份表\n\n环境报告和供水方案在同一项目上可以互相引用。前者要记录排放或资源数据的来源和归集边界，后者要确认何处有量、指标如何采集、有权机关可否接受方案。没有核到的可用量写成风险，并给出确认责任人和所需材料。\n\n盘查先对一个报告主体的活动和排放做清点。确定组织和报告期以后，需要知道资料从哪张发票、计量表或内部记录来，数值在何时被补录或调整。气候披露比盘查多一层职责，它要说明相关风险、机会、治理、策略和指标如何落在公司业务及报告范围中。水资源方案先看地区水源、供需和监测，必要时另核取水许可和水量形成的权限。设施所在区域的水量不足会进入公司风险讨论，但风险描述也不能代替地方水资源方案审批。想做跨领域岗位，可以先判断用人方要一个指标台账、一个项目建议，还是一套可上报的审议材料。\n\n企业碳盘查或气候信息整理会涉及多个厂区、机构或期间。年报、内部管理和客户问卷所需字段可能各自不同。把边界和依据说清楚，要和能查原件的同事合作。愿意在同一份表里标示哪些列可以核对、哪些还待复核的人，更容易接上组织的其他流程。如果职位误把两条工作线合在一起，可以问重点是核对数据、起草风险和机会说明，还是维护系统与权限。不确定变更谁处理时，顺着上次审阅记录找角色，会比只找岗位名称可靠。\n\n看实例时，可以先沿着报告走一遍。企业气候披露的输入包括活动记录、计算边界和留痕。先把哪个厂区、哪个期间、什么量纲写清，再判断同一项记录是否被重复并入。财政部气候披露试行文件还涉及风险、机会、战略与部分财务影响，所以盘查总量只是证据中的一部分。做水资源岗位则要分开观测数据、按模型估算的供需和经权限核定的安排。申请、调度与监测各有不同责任人。岗位比较可以向雇主索一份脱敏的交件清单，核新人究竟负责准备数据、检查过程，还是负责送审并回复质疑。\n\n想走披露侧，可核是否接触边界变更和复核；想走水务侧，看是否能接触供需记录和核准条件的实际验证。",
      "roleAColumn": "披露岗",
      "roleBColumn": "水资源岗",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "站点名册、清单记录和核算期间。",
          "roleB": "用水需求和已核供给。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "企业碳核算和披露需交核算范围、台账与调整凭据。内部编报与独立鉴证各有分工。",
          "roleB": "水务规划交资源和供需分析、现勘记录与比选条件。需许可时由经办形成材料，再送相应审批机关。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "编制和独立鉴证分开，披露由内部有权人批准。",
          "roleB": "经办提供依据，有权机关决定许可。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "边界、原凭据和调整记录。",
          "roleB": "供需表、范围和待核缺口。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "重复记录被计入组织总量。 首创环保集团的公开声明把可持续发展决定放在组织层。做公司级报告先界定地点、统计期间和谁审定披露，再向项目组取数。",
          "roleB": "把新项目拟增水量算成现有。 同一家企业的工业水业务把给水、循环水、污水和再生水分别列入项目范围。在供需评估里按地点和时段核清可用量，不能从集团的公开目标推知单个项目可以供多少。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "典型工作材料",
          "roleA": "组织边界清册和原凭据追踪表",
          "roleB": "供需比对、资源图和申报材料",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "岗位实际场景",
          "roleA": "咨询项目与内部编报对数据追踪有不同要求。",
          "roleB": "水资源经办要分开技术评估与许可程序。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一个厂区的两条证据链",
      "summary": "模拟的厂区有统计期账和供需表。",
      "triggerLabel": "触发条件：",
      "triggerBody": "台账有站点编码和期间。",
      "triggerCaveat": "按模拟分工，披露与供水决定分别审核。",
      "rows": [
        {
          "stage": "先验材料",
          "roleLabel": "披露岗",
          "tone": "roleA",
          "verifiedFacts": "台账有站点编码和期间。",
          "openGaps": "重复北区记录没有新凭据。",
          "actionAndApproval": "去重后送披露审核。"
        },
        {
          "stage": "再交接",
          "roleLabel": "水资源岗",
          "tone": "roleB",
          "verifiedFacts": "供需表区分正式和拟增量。",
          "openGaps": "拟调入没有落实记录。",
          "actionAndApproval": "保留待核并交水资源主管。"
        }
      ],
      "recoveryAcceptanceTitle": "交件标准",
      "recoveryAcceptanceCriteria": "交出两份有注记的记录并写明核定人。",
      "defenseLayerNote": "按模拟分工，披露与供水决定分别审核。"
    },
    "payAndCerts": {
      "title": "可持续和水务行业工资",
      "summary": "行业与单位类型分开读。",
      "salaryHeading": "科研技术与水利环境门类",
      "salaryBody": "国家统计局 2025 年中国大陆城镇单位就业人员年平均工资，科学研究和技术服务业非私营 182,064 元、私营 83,560 元。\n\n水利、环境和公共设施管理业对应 70,172 元和 49,527 元。均为人民币和行业统计，不能读成可持续专员与水资源专员的差额。\n\n咨询或披露岗先核编报、项目奖金与是否有出差补贴，水务和公共部门再核驻点时间、合同期和现场任务。问清能否承担核算或供需分析，区分仅采集或整理资料的职缺。按同城同级、同实际工时比较书面条款。",
      "certs": [
        {
          "name": "取水许可权限",
          "officialScope": "取水许可按水源、区域及规模等条件，分别由流域管理机构或地方水行政主管部门审批。",
          "workplaceBoundary": "水资源经办整理或评估材料，按管辖提交许可机关。",
          "verificationTips": "核取水位置、事项与审批层级。",
          "officialLinks": [
            {
              "label": "取水许可和水资源费征收管理条例",
              "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_e2a880fa01de4c33a19dfdfcad824cec.html",
              "note": "第十四条按管辖列明审批机关。"
            }
          ]
        },
        {
          "name": "可持续信息鉴证业务的独立性",
          "officialScope": "财政部第 6101 号基本准则（试行）规定可持续信息鉴证业务的承接、执行与报告要求。",
          "workplaceBoundary": "企业岗位可组织披露材料和底稿；外部鉴证是否适用、由谁承接及如何出具报告，应另按鉴证准则和项目约定确认。",
          "verificationTips": "问招聘方交付对象是内部复核、对外披露还是鉴证报告，并询问负责人的授权。",
          "officialLinks": [
            {
              "label": "财政部可持续信息鉴证业务基本准则",
              "href": "https://kjs.mof.gov.cn/zhengcefabu/202601/t20260127_3982643.htm",
              "note": "查承接、独立性与出具报告要求。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "查组织边界还是核供需 待遇提问",
      "interviewChecklistQuestions": [
        {
          "label": "披露岗",
          "question": "定级依据是项目负责还是数据协作？"
        },
        {
          "label": "水资源岗",
          "question": "现场和驻点条款如何计入待遇？"
        }
      ]
    },
    "checklist": {
      "title": "面谈辨认任务所属",
      "summary": "按组织披露范围和供需任务分开评估。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查站点",
          "summary": "用设施编码与期间核对。",
          "interviewQuestions": [
            "核算边界和资料由谁确定？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查供给",
          "summary": "按来源状态分栏。",
          "interviewQuestions": [
            "需求预测会用哪些可审数据？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核重复",
          "summary": "发布与独立鉴证如何分开？",
          "interviewQuestions": [
            "发布与独立鉴证如何分开？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "算缺口",
          "summary": "拟增量由谁查证和办理？",
          "interviewQuestions": [
            "拟增量由谁查证和办理？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你更愿意协调部门数据还是核资源约束？"
      ],
      "crossTrackNote": "用同题的两份作品比较交付方式。",
      "offlinePrintHint": "打印空白站点栏和资源栏再动笔。"
    },
    "desktopExercise": {
      "sectionTitle": "桌面 W8：对账与缺口",
      "summary": "模拟的厂区有统计期账和供需表。",
      "publicLinks": [
        {
          "label": "水量供需政策材料",
          "href": "https://app.www.gov.cn/govdata/gov/202403/15/513003/article.html",
          "note": "纸面台账使用模拟数字。"
        },
        {
          "label": "财政部气候披露准则全文",
          "href": "https://m.mof.gov.cn/czxw/202512/t20251225_3980202.htm",
          "note": "看总则及指标章节；试行通知同时说明适用安排。"
        }
      ],
      "factSummary": "W8 甲：本期北区表记 42 单位，西区 18 单位，另一个文件重抄北区同编码同期间的 42。乙：需求 70，已落实 58，另有拟调入 15，没有落实凭据。\n\n甲只汇总本期不同表号，披露负责人审核。乙按落实量算剩余缺口，拟调项由水资源主管确认。记录和转办不代表对外授权。\n\n甲线记录本期站点及数量，再标哪条是同编码的重录并写去重理由。乙线给需求、已落实量、拟增量和缺口各留位置，避免把同一期披露数据抄成供水依据。两份摘要各自提出下一步，交对应审核人。\n\n模拟盘查工作纸先写组织范围和报告期，再列来源记录、识别号、单位及是否重覆。北区两笔的识别号、期间与量值完全一致，保留首次原档及重复记录的核销说明；不用相同数值为由删其他来源。供水表另列需求期、已确认量、拟议量和生效凭证。下列用水计划的拟议量须有题设授权人书面确认后才可能进入正式承诺。两份结果各自标待审批，不能用盘查报告审批替代水量确认。 两份交班单均留签署栏。确认人未回覆时只做内部草拟，不能凭模拟表更改对外状态。",
      "taskA": {
        "title": "甲线 · 盘查数据去重",
        "instruction": "写本期汇总值，标出重复数据和收件人。"
      },
      "taskB": {
        "title": "乙线 · 核对可用供水量",
        "instruction": "写当前缺口、拟调项状态与经办对象。"
      },
      "rubricTitle": "评分",
      "rubricPassRule": "任选一轨。完成共用项及该轨各项，按题面保留待核。",
      "rubricItems": [
        "甲：识别同编码同期间。",
        "甲：汇总独立条目。",
        "乙：只用已落实量。",
        "共用：写本轨对应的审核人和待核状态。"
      ],
      "sampleAnswerA": "北 42＋西 18＝60 单位。北区两行同编号、同期间，重复行不计。送披露负责人。 报告仍待负责人审核，不能把去重后的合计写成已发布。",
      "sampleAnswerB": "按现有 58，缺 70−58＝12 单位。拟调 15 待确认，送水资源主管。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "桌面题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "准备两份环境账样件",
      "summary": "留两份有凭据的环境工作记录。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "去职业对比目录继续看 · 排放盘查与供需分析",
          "description": "进入固定职业对比目录，接着查与排放盘查与供需分析相邻的两岗关系。",
          "purposeHint": "要多比较一组职责、入行条件和实际交件时使用。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "在职业工作单记下下一步 · 排放盘查与供需分析",
          "description": "用职业兴趣工作单记下自己想练的能力、准备核实的条件和排放盘查与供需分析的面谈问题。",
          "purposeHint": "适合把读过的职业判断整理成自己的行动记录。 可结合企业台账和地区方案选择入口。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "做霍兰德职业兴趣测评 · 排放盘查与供需分析",
          "description": "用霍兰德 60 题探索你对排放盘查与供需分析相关活动的偏好。",
          "purposeHint": "想比较活动兴趣时使用，岗位资格另查。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "做 Career94 职业工作风格测评 · 排放盘查与供需分析",
          "description": "用 Career94 了解自己在排放盘查与供需分析这类工作中偏好的节奏和协作方式。",
          "purposeHint": "适合比较长期工作条件，结果不能替代任用与资质。",
          "ctaLabel": "做 Career94",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "披露岗",
          "href": "/zh/career/jobs/sustainability-specialists"
        },
        {
          "label": "水资源岗",
          "href": "/zh/career/jobs/water-resource-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "可持续证据准备和独立鉴证是一回事吗？",
        "answer": "企业碳核算及披露负责数据边界和编报。《可持续信息鉴证业务基本准则第 6101 号（试行）》另管独立鉴证的工作，在明确实施范围及要求前由鉴证机构自愿采用。水资源岗位侧重资源调查、现场勘测、供需和审批材料。"
      },
      {
        "id": "question-2",
        "question": "水资源经办能批准取水吗？",
        "answer": "经办负责整理供需和申请材料。许可按管辖由相应流域管理机构或地方水行政主管部门审批。"
      },
      {
        "id": "question-3",
        "question": "怎样比较可持续与水利职缺的待遇？",
        "answer": "同城同级对齐固定项、奖金、驻点津贴与实际计薪工时。问是否按披露负责或供需评估责任定级。只有抄写清册或承办跑件的职缺，与能核算边界或参与勘测分析的岗位训练不同。 看书面聘书时，把固定工资、项目续期、现场补助和有条件的成果款分列。可以逐项核查盘查边界定稿、披露验证及交件，以及供需估算、监测解释与许可资料是否列入职责、评审和调薪书面条款。只重抄吨数或汇总监测值、接触不到核定的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "转岗应该准备什么交件？",
        "answer": "准备一份带边界和凭据的组织台账，或一份区分已落实与拟议量的供需说明。\n\n面试可以将地区资料与企业报告放在同一页的两栏，标明用的期间和数字权限。读者才知道什么时候可以据此比较。"
      },
      {
        "id": "question-5",
        "question": "两岗哪一种更适合项目协调？",
        "answer": "披露岗要向业务部门落实台账权限和凭据。水资源岗在规划、技术评估与审批材料间做好分工，面试可区分两种协调。"
      },
      {
        "id": "question-6",
        "question": "工具能直接确定合规结果吗？",
        "answer": "表格可找重复站点和复算差额。边界是否准许、拟增资源是否许可，仍按有权人的书面审核。"
      },
      {
        "id": "career-decision-2",
        "question": "做过环境数据，如何证明能转到另一条路线？",
        "answer": "先找两边共用的技能：保留输入版本、核地理范围和期间、写出不能确认的项，能和提供记录的人沟通。企业永续或气候披露岗位还要认识组织边界、基准期、报告对象和复核要看的支持文件。水资源岗位补当地水量资料、区域供需、政策适用与审批过程，尤其别把监测记录当成实际可分配水量。作品集可选同一公开企业或地区，出两页材料：一页说明报告主体和拟披露指标的不足，一页说明水资源分析的供需范围及尚未形成的条件。两份要保留可追来源，但无需拿需要授权的工作底稿。\n\n水资源职缺可能涉及流域或供水区域、长期规划、当期供需分析和其他工作。先问是否需定期现场查证、与多个单位协调工作会议，还是主要写方案和确认资料。有季节波动的运作团队，时段和时间成本要从书面排班核验。靠项目资金聘用的岗位，要看关闭后还要不要答复评审或参与成果交付。关注资料范围和实际决定人，避免把持续跟踪误看成个人有权确认可用水量。"
      },
      {
        "id": "career-decision-3",
        "question": "数字明明不确定，为什么还要把风险写进项目材料？",
        "answer": "不能确定的量有时正是审查人需要决定的事项。对盘查而言，不确定可能来自某个厂区活动记录不齐、计量范围比报告范围小，或者更新发生在截稿以后。对水资源项目，不确定可能来自监测期太短、模型假设变动、地方规划尚未核批或方案适用时段不同。把问题写清，说明现有资料支持的范围、要等谁补什么、预计影响哪一项完成状态。这样不耽误继续做已经确认的工作。看职缺时辨认会不会让你承担提出风险的责任，还是只让你按要求录入，并核团队如何对待未完成的提案。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "披露和水资源原证",
        "links": [
          {
            "label": "水量供需政策材料",
            "href": "https://app.www.gov.cn/govdata/gov/202403/15/513003/article.html",
            "note": "纸面台账使用模拟数字。"
          },
          {
            "label": "可持续发展职务活动",
            "href": "https://www.onetonline.org/link/details/13-1199.05",
            "note": "盘点和项目协同。"
          },
          {
            "label": "取水许可审批范围",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_e2a880fa01de4c33a19dfdfcad824cec.html",
            "note": "核管辖与办理主体。"
          },
          {
            "href": "https://kjs.mof.gov.cn/zhengcefabu/202601/t20260127_3982643.htm",
            "label": "财政部可持续信息鉴证准则",
            "note": "用于区分编报和委托鉴证。"
          },
          {
            "href": "https://www.sse.com.cn/lawandrules/guide2025/stock/kcbxxpljg/c/c_20260202_10807815.shtml",
            "label": "上交所科创板可持续披露样本",
            "note": "查看该披露文件的适用范围。"
          },
          {
            "href": "https://slt.gansu.gov.cn/slt/c117588/c117601/c117602/202602/174285897/files/c431bd268265446892c291041b03c773.pdf",
            "label": "甘肃水资源工作样本",
            "note": "具名用人场景。"
          },
          {
            "href": "https://slt.ln.gov.cn/slt/zfxxgk/zc/gz/2026071711131051710/index.shtml",
            "label": "本地取水许可事项规则",
            "note": "不代替各地具体管辖。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "科研技术与水利环境门类",
        "links": [
          {
            "label": "科研技术与水利环境行业表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "查两类城镇单位总体。"
          }
        ]
      },
      {
        "id": "water-and-disclosure-authority",
        "title": "盘查披露与水资源分析原件",
        "links": [
          {
            "label": "财政部气候披露准则全文",
            "href": "https://m.mof.gov.cn/czxw/202512/t20251225_3980202.htm",
            "note": "看总则及指标章节；试行通知同时说明适用安排。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆水资源岗位原件",
        "links": [
          {
            "label": "水利部水资源管理中心公开招聘岗位表",
            "href": "https://www.mohrss.gov.cn/SYrlzyhshbzb/fwyd/SYkaoshizhaopin/zyhgjjgsydwgkzp/zpgg/202404/P020240410691391409303.pdf",
            "note": "岗位表用于核对水资源管理的技术支撑与招聘学科范围，属于机构职位样本。"
          },
          {
            "label": "长江科学院水资源规划与管理招聘原文",
            "href": "https://jdjyw.jlu.edu.cn/portal/recruit/details?id=0fb7a9b3240542b0823df866e42d4ead",
            "note": "看该岗位列出的规划、水文数据和综合管控研究方向。高校就业平台刊载用人单位公告。"
          }
        ]
      },
      {
        "id": "capital-eco-company-and-plant-comparison",
        "title": "同一家环保企业的治理和水务原件",
        "links": [
          {
            "label": "首创环保集团｜生物多样性保护声明",
            "href": "https://www.capitaleco-pro.com/sy/stykcxfz/xgzc/art/2025/art_f0f4e901c0264e74a7629b62050b01d2.html",
            "note": "查董事会可持续发展决策职责及企业层面环境边界，不作聘任规则。"
          },
          {
            "label": "首创环保集团｜业务总览",
            "href": "https://www.capitaleco-pro.com/ywzl/index.html",
            "note": "工业水业务分列给水、循环水、废水和再生水。用来定位项目业务，不证明可用供水量。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "sustainability-specialists-vs-water-resource-specialists",
    "locale": "en",
    "title": "Sustainability specialists vs. Water resource specialists: Inventory boundary or supply balance?",
    "description": "A new facility can have enough evidence to update its environmental inventory while still lacking the decision needed for a water allocation. Sustainability work owns reporting boundaries and records. Water resource work tests a supply or demand assumption and prepares it for the proper decision maker.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A facility has to reconcile an emissions inventory while a regional team checks whether a proposed supply can enter its water plan. The sustainability analyst owns the evidence behind the organizational disclosure. The water resource specialist studies regional supply and demand and routes decisions to the proper authority. A measurement can inform both projects, but the decisions differ.",
      "roleA": {
        "badgeTitle": "Sustainability specialists",
        "riasecLabel": "Holland top 3 IEC",
        "aliases": "Inventory desk",
        "keywords": "inventory, boundary, program"
      },
      "roleB": {
        "badgeTitle": "Water resource specialists",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Water desk",
        "keywords": "water, allocation, supply"
      },
      "interviewBoundaryTitle": "Inventory boundary or supply balance?",
      "interviewBoundaryQuestions": [
        "Who maintains site boundaries and audit notes?",
        "How much time is spent on resource planning versus conservation outreach?",
        "Would you rather reconcile multiple departments or test real resource constraints?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IEC and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two disclosures from one site",
      "summary": "One facility has a disclosure ledger and a supply ledger",
      "ariaLabel": "Inventory desk / Water desk",
      "leftZoneTitle": "Inventory desk",
      "leftSteps": [
        {
          "title": "Read site list",
          "detail": "Site list and a period-labeled input ledger."
        },
        {
          "title": "Set boundary",
          "detail": "Reconcile which sites and records fall into the reporting period."
        },
        {
          "title": "Send ledger",
          "detail": "A traceable environmental inventory and action list."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Reconcile available commitments",
        "line1": "The water desk returns verified capacity and conditional supply separately.",
        "line2": "A reporting update cannot issue a resource approval."
      },
      "lowerBridge": {
        "title": "Reconcile the reporting inventory",
        "line1": "The inventory desk records verified sites for the period.",
        "line2": "Carry unresolved scope questions in the reporting handoff."
      },
      "rightZoneTitle": "Water desk",
      "rightSteps": [
        {
          "title": "Read commitments",
          "detail": "Supply, demand and source-assurance records."
        },
        {
          "title": "Check balance",
          "detail": "Build a constrained supply-demand comparison."
        },
        {
          "title": "Escalate gap",
          "detail": "A resource balance with assumptions and unresolved needs."
        }
      ]
    },
    "matrix": {
      "title": "The report versus the water decision",
      "summary": "Two disclosures from one site\n\nIf the same project uses a sustainability inventory and a water availability memo, keep the ownership of each measure visible. A financial or emissions boundary does not set a water allocation, and a modeled amount is not a confirmed allocation. Use actual permits or approved conditions before representing an action as permissible.\n\nA manufacturer can be asked to report annual emissions while the region considers water availability. The sustainability analyst begins with the reporting entity, facilities and activities the company includes and the evidence behind each measure. The water resource specialist begins with the study area, sources, demand, timing and the difference between estimated availability and an authorized allocation. A forecast that appears in one worksheet might affect the company’s risk discussion, but it still has to be read at its original geographic and time scale. Climate reporting guidance such as IFRS S2 also covers governance, strategy and processes for managing relevant risks and opportunities. It should not be read as a universal US filing rule. Study how each document gets from a measurement to a result, who receives it and which actions remain with another authority.\n\nA sustainability team may work toward a filing, an internal inventory, or a customer disclosure on different schedules. Examine whether the role owns the inventory boundary, reconciles entries from site teams, or maintains the reporting platform and its documentation. Those tasks can all use similar software but offer different opportunities to make a defendable recommendation. Check which kinds of site records you would actually be able to view and which colleagues approve a methodological change. If periods of extra work are predictable, ask how the employer handles staffing and time off.\n\nOn the sustainability side, trace a reported total back to the offices, facilities or activities included in its boundary. EPA’s inventory guidance separates that choice from which kinds of sources are counted. Job duties can include maintaining the input register, checking a methodology and preparing the record another team reviews. A water resource post may instead work from monitoring, modeled supply and use data. The USGS assessment is useful as a scientific input; its modeled values do not make a volume available under a permit or approved program. Look for the verb that marks your work: collect, validate, model, recommend or approve. A useful portfolio shows the table a downstream reviewer receives and which claim it can support.\n\nA planning analyst may work with a geographic information system, a gauge record, projections, and scenarios that describe different parts of the water problem. The scope of an allocation proposal and the source of its approval are separate from any modeled supply. On the sustainability side, the main check can be the boundary of a reporting entity, which sites have valid source records, and how an estimate or revision will remain traceable. Ask who receives each output. A utility planner may use a geographically limited study to prepare a brief, while a compliance or reporting reader needs evidence linked to a specific reporting organization. Separate those two deliverables in a portfolio.\n\nIn the two interviews, compare who owns each reporting revision and who makes the availability decision.\n\nThe University of South Florida describes water resource management as one destination inside its broader sustainability degree. A degree title can cover either track. Compare the actual deliverable in the open job: an organization-wide disclosure supported by records, or a water supply or allocation analysis tied to an area and date.",
      "roleAColumn": "Inventory desk",
      "roleBColumn": "Water desk",
      "expandButtonLabel": "Show 3 more: Limits, Working tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Site list and a period-labeled input ledger.",
          "roleB": "Supply, demand and source-assurance records.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Reconcile which sites and records fall into the reporting period.",
          "roleB": "Build a constrained supply-demand comparison.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Disclosure is approved by the assigned reporting owner.",
          "roleB": "Operating or permit approval belongs to the relevant authority.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "A traceable environmental inventory and action list.",
          "roleB": "A resource balance with assumptions and unresolved needs.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Counting leased meters twice can overstate the inventory.",
          "roleB": "Proposed supply may not be committed.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Working tools",
          "roleA": "Inventory data map and audit trail",
          "roleB": "Supply-demand sheet and source status map",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "The Cincinnati, Ohio public role involves program and emissions-inventory work. Corporate positions can instead focus on facility records and implementing programs.",
          "roleB": "The San Dieguito, California vacancy combines outreach and planning. Ask about field visits, demand forecasts and coordination with other water agencies.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The same gallon appears in different files",
      "summary": "A simulated site has a reporting cutoff and a supply shortfall.",
      "triggerLabel": "Decision: ",
      "triggerBody": "North and West are distinct entries.",
      "triggerCaveat": "Paper review only. The reporting owner and water authority make different decisions.",
      "rows": [
        {
          "stage": "First check",
          "roleLabel": "Inventory desk",
          "tone": "roleA",
          "verifiedFacts": "North and West are distinct entries.",
          "openGaps": "The copied North record adds no new meter.",
          "actionAndApproval": "Keep one line for North and route the total."
        },
        {
          "stage": "Next reader",
          "roleLabel": "Water desk",
          "tone": "roleB",
          "verifiedFacts": "Demand and committed supply are recorded.",
          "openGaps": "The additional quantity is still a proposal.",
          "actionAndApproval": "Escalate the remaining gap to the water authority."
        }
      ],
      "recoveryAcceptanceTitle": "Close",
      "recoveryAcceptanceCriteria": "Deliver two annotated records and identify the approver.",
      "defenseLayerNote": "Paper review only. The reporting owner and water authority make different decisions."
    },
    "payAndCerts": {
      "title": "Sustainability and water pay references",
      "summary": "Two broader U.S. estimates help place the work in context.",
      "salaryHeading": "Two separate May 2025 proxy occupations",
      "salaryBody": "May 2025 U.S. BLS OEWS annual employee wage medians are USD 83,050 for Business Operations Specialists, All Other (13-1199) and USD 167,220 for Natural Sciences Managers (11-9121). These are separate parent occupations, with multiple roles under each. Their values do not establish a specialist pay gap. The business-operations parent P75 (USD 114,010) exceeds the natural-sciences-management P10 (USD 79,710). The overlap applies to the parent groups. OEWS measures straight-time gross employee pay, excluding overtime premiums and employer benefit costs.\n\nThe national P10/P25/median/P75/P90 sequences are USD 47,880 / 62,640 / 83,050 / 114,010 / 150,010 and USD 79,710 / 119,430 / 167,220 / 221,540 / 316,850. Overlap describes the two broad groups only. The published gross wage amounts omit overtime premiums and employer benefits.\n\nCompare a coordinator offer and a water program offer by level, direct reports, grant or utility funding, benefits and field duty. Align actual contracted annual hours and confirm pay band and allowance treatment.",
      "certs": [
        {
          "name": "GBCI Sustainability Excellence credentials",
          "officialScope": "GBCI offers the Sustainability Excellence Associate and Sustainability Excellence Professional credentials, with different entry and experience expectations.",
          "workplaceBoundary": "These credentials can document development in sustainability practice. An employer still assigns who owns a disclosure or approves it for release.",
          "verificationTips": "Confirm whether the posting treats either designation as preferred, and ask who reviews the first inventory you prepare.",
          "officialLinks": [
            {
              "label": "GBCI Sustainability Excellence program",
              "href": "https://sustainability-excellence.gbci.org/about",
              "note": "See SEA and SEP program descriptions."
            }
          ]
        },
        {
          "name": "Water-right examiner requirements in Oregon and Washington",
          "officialScope": "Water-right examination rules vary by state. Oregon requires a certified examiner to prepare covered Claims of Beneficial Use. Washington Ecology may require a certified examiner to conduct a proof examination.",
          "workplaceBoundary": "Both examples concern specific filings. A water-resource analyst may prepare planning evidence, while the responsible state agency decides whether to issue the water-right certificate.",
          "verificationTips": "Ask whether the position includes regulated examiner submissions, planning analysis or review of another person’s filing.",
          "officialLinks": [
            {
              "label": "Oregon Water Resources Department water-use permits",
              "href": "https://www.oregon.gov/OWRD/programs/WaterRights/Permits/Pages/Obtain.aspx",
              "note": "See the examiner role in the state permitting and certification sequence."
            },
            {
              "label": "Washington Ecology water-right examiners",
              "href": "https://www.ecology.wa.gov/water-shorelines/water-supply/water-rights/water-right-examiners",
              "note": "See when a certified proof examination may be required."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Inventory boundary or supply balance? pay prompts",
      "interviewChecklistQuestions": [
        {
          "label": "Inventory desk",
          "question": "Is this role staffed as a coordinator or program lead?"
        },
        {
          "label": "Water desk",
          "question": "Are field duties part of the listed salary and hours?"
        }
      ]
    },
    "checklist": {
      "title": "Match the program and authority",
      "summary": "Compare which ledger you would prefer to own: reporting records or supply commitments.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read site list",
          "summary": "Check site IDs and periods before compiling.",
          "interviewQuestions": [
            "Who maintains site boundaries and audit notes?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read commitments",
          "summary": "Separate contracted capacity from additional possibilities.",
          "interviewQuestions": [
            "How much time is spent on resource planning versus conservation outreach?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Set boundary",
          "summary": "Who certifies the environmental disclosure?",
          "interviewQuestions": [
            "Who certifies the environmental disclosure?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Check balance",
          "summary": "Who verifies committed supply and approves changes?",
          "interviewQuestions": [
            "Who verifies committed supply and approves changes?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Would you rather reconcile multiple departments or test real resource constraints?"
      ],
      "crossTrackNote": "Compare both work samples in a portfolio review.",
      "offlinePrintHint": "Leave space for source condition and reviewer on either worksheet."
    },
    "desktopExercise": {
      "sectionTitle": "Desk ledger W8: scope and balance",
      "summary": "A simulated site has a reporting cutoff and a supply shortfall.",
      "publicLinks": [
        {
          "label": "Resource specialist job tasks",
          "href": "https://www.onetonline.org/link/details/11-9121.02",
          "note": "W8 uses a simulated desk ledger."
        },
        {
          "label": "EPA organizational inventory boundary",
          "href": "https://www.epa.gov/climateleadership/determine-organizational-boundaries",
          "note": "Clarifies the entities and assets included in an inventory."
        }
      ],
      "factSummary": "W8-A: the period ledger lists North at 42 units and West at 18. Another sheet repeats North's same ID and amount for the same period. W8-B: demand is 70 units. Supply is 58 committed plus 15 proposed. No authorization or commitment record exists for the proposed amount.\n\nOnly distinct meter entries from the stated reporting period count for this exercise. The reporting owner approves release. The water desk evaluates committed supply only and sends proposed additions to the water program authority.\n\nUse two separate worksheets. The inventory worksheet is concerned with whether two rows refer to one meter and one period; the water worksheet is concerned with whether a proposal is part of confirmed supply. Attach a brief status note to each sheet explaining which input you set aside and which decision remains with the assigned owner.\n\nThe mock inventory records organization boundary, reporting period, source ID, measured amount and duplicate status. North is repeated with the same identifier, amount and reporting period; retain an audit note with both source entries and use one in the total. The separate allocation sheet records demand period, committed supply, proposed supply and approval evidence. A proposed volume cannot enter the committed row before authorized confirmation. Keep both draft results pending the corresponding reviewers.",
      "taskA": {
        "title": "Track A: reconcile activity records",
        "instruction": "Return the distinct total and identify the release owner."
      },
      "taskB": {
        "title": "Track B: calculate the water gap",
        "instruction": "Return the committed balance, gap and owner of the additional proposal."
      },
      "rubricTitle": "Score",
      "rubricPassRule": "Choose one track. Meet the common criterion and the checks marked for that track.",
      "rubricItems": [
        "A: Identify the duplicated meter.",
        "A: Compute distinct total.",
        "B: Use only committed capacity.",
        "Common: State the review owner for your track and what is unresolved."
      ],
      "sampleAnswerA": "42+18=60 reporting units. The North entries share an ID and period. Count one. Submit to the reporting owner. Keep the disclosure pending the reporting owner’s review; reconciliation does not make it releasable.",
      "sampleAnswerB": "70−58=12 units short. The proposed 15 remains conditional. Send it to the water program authority.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk file: ",
      "sampleAnswerALabel": "Sample A: ",
      "sampleAnswerBLabel": "Sample B: ",
      "rubricHeading": "Check the shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Keep the two ledgers apart",
      "summary": "Record a site boundary and a capacity assumption in two short worksheets.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Explore the career comparison library · inventory work and water planning",
          "description": "Open the comparison library to find other role pairs connected to inventory work and water planning.",
          "purposeHint": "Use it when you have another pair of career options to evaluate.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Record next steps in your career worksheet · inventory work and water planning",
          "description": "Use the career worksheet to save questions about inventory work and water planning, skills to try and job conditions to check.",
          "purposeHint": "Use when you want a written follow-through for upcoming interviews. Refer to an inventory or water plan when choosing this step.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Take the Holland career interest assessment · inventory work and water planning",
          "description": "Explore which activities around inventory work and water planning you might prefer with the 60-item Holland assessment.",
          "purposeHint": "Use to compare work interests before researching requirements.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Explore work style with Career94 · inventory work and water planning",
          "description": "Use Career94 to reflect on the work rhythm and collaboration you would prefer in inventory work and water planning.",
          "purposeHint": "Use it to compare how the jobs might fit the way you work.",
          "ctaLabel": "Take Career94",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Inventory desk",
          "href": "/en/career/jobs/sustainability-specialists"
        },
        {
          "label": "Water desk",
          "href": "/en/career/jobs/water-resource-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How should I compare the two offer packages?",
        "answer": "Match region, level and term, then annualize guaranteed salary and confirmed incentives separately. Include paid hours, travel and on-call allowances. Ask how ownership of annual disclosures or resource planning changes the grade. A data collection post may provide little authority to reconcile inventories or assess supply. Put guaranteed base, project extensions, field pay and contingent awards on separate lines. For one role, check whether inventory boundaries and disclosure review are credited in the written grade. For the other, ask how water balance, monitoring interpretation and regulated documents count. If the position amounts to rekeying totals without review or interpretation, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-2",
        "question": "Is sustainability work just climate reporting?",
        "answer": "A program can cover inventory, coordination and actions. Check which records and implementation tasks the position will own."
      },
      {
        "id": "question-3",
        "question": "What evidence helps a water planning interview?",
        "answer": "Bring a balance that labels demand period, committed supply, assumptions, restrictions and what is awaiting review."
      },
      {
        "id": "question-4",
        "question": "Who issues the result?",
        "answer": "The reporting owner authorizes the disclosure. Program or permit authority controls the resource decision."
      },
      {
        "id": "question-5",
        "question": "Do both roles hire through the same pathway?",
        "answer": "The frozen examples show a city sustainability program and a district water program. Compare the stated responsibilities and role-specific requirements."
      },
      {
        "id": "question-6",
        "question": "Can a spreadsheet settle an allocation?",
        "answer": "It can flag repeat meter IDs or recompute a balance. The authorized reviewers decide reporting scope and permission to use supply."
      },
      {
        "id": "career-decision-2",
        "question": "What should I show if I want to move from corporate reporting to water resource work?",
        "answer": "Start with transferable evidence: a source register, reconciled figures, a defined organizational scope and a brief that names outstanding checks. To apply on the water side, add an analysis of a public data series that names the region, reporting interval and units, then show how you kept modeled demand, observed use and committed supply separate. The USGS water-use material helps distinguish categories such as withdrawals and consumptive use. For the opposite move, create a reporting example that names the reporting entity, the measurement basis and where the review applies. Show how a later amendment would stay traceable. Avoid claiming that a single spreadsheet with a total qualifies you to verify or approve either set of disclosures.\n\nIn water resources, a position may support a regional study, track a monitoring program, or help produce evidence for planning decisions. Ask whether the team works with observed records or projections, whether site visits or travel are expected and how work carries over from planning to implementation. Compare the question a reviewer wants answered: a technical team may ask about uncertainty, while a public agency may need the analysis organized for a specific decision. A hiring manager should be able to name the geography, the decision and the task that this opening is responsible for."
      },
      {
        "id": "career-decision-3",
        "question": "When should an analyst leave a value open instead of filling the gap?",
        "answer": "Use the purpose of the record to decide. In a company inventory, the open item might be a facility not yet reconciled or a change in organizational boundary. In a water plan, it might be supply forecast for the wrong period, a proposed allocation not yet approved, or a measurement collected at a location that represents only part of the system. Make the record useful to its next reader: give the existing source, what the estimate represents, what needs checking and who owns the decision. If an estimate is permitted, label its method and keep it separate from a confirmed result. This is work you can demonstrate in a portfolio with public environmental data, without needing nonpublic facility or customer information.\n\nLook for a small but real product. A company inventory may let a new analyst validate where a data stream originates and build a step a second person can repeat. A water program may let a new specialist compare the same time range across monitoring points and return a note explaining gaps. Check whether source owners, reviewer availability and expectations are documented. If review and release belong to another team, ask how your feedback is taken into account. Use the level of source access and independence to compare offers with similar titles."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Environmental planning sources",
        "links": [
          {
            "label": "Resource specialist job tasks",
            "href": "https://www.onetonline.org/link/details/11-9121.02",
            "note": "W8 uses a simulated desk ledger."
          },
          {
            "label": "Sustainability job activities",
            "href": "https://www.onetonline.org/link/details/13-1199.05",
            "note": "Occupational tasks and work products."
          },
          {
            "label": "Cincinnati program vacancy",
            "href": "https://www.governmentjobs.com/jobs/5544282-0/administrative-specialist-sustainability-coordinator-non-competitive",
            "note": "Ohio example of program and inventory work."
          },
          {
            "label": "San Dieguito water role",
            "href": "https://www.governmentjobs.com/careers/encinitasca/jobs/newprint/5322876",
            "note": "California program and planning sample."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "Two separate May 2025 proxy occupations",
        "links": [
          {
            "label": "Business operations parent 13-1199",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=130000&measure=13&occupation=131199&year=2025",
            "note": "Proxy for the sustainability specialty."
          },
          {
            "label": "Natural Sciences Managers parent data",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=110000&measure=13&occupation=119121&year=2025",
            "note": "Proxy for the water resource specialty."
          }
        ]
      },
      {
        "id": "water-and-disclosure-authority",
        "title": "Inventory and water assessment references",
        "links": [
          {
            "label": "EPA organizational inventory boundary",
            "href": "https://www.epa.gov/climateleadership/determine-organizational-boundaries",
            "note": "Clarifies the entities and assets included in an inventory."
          },
          {
            "label": "USGS National Water Availability Assessments",
            "href": "https://www.usgs.gov/special-topics/integrated-water-availability-assessments/national-water-availability-assessments",
            "note": "The Data Companion provides modeled supply and demand, distinct from a committed allocation."
          }
        ]
      },
      {
        "id": "practice-and-scope-sources",
        "title": "Work samples and professional scope",
        "links": [
          {
            "label": "ISSB introduction and disclosure structure",
            "href": "https://www.ifrs.org/sustainability/knowledge-hub/introduction-to-issb-and-ifrs-sustainability-disclosure-standards/",
            "note": "Climate disclosure structure; adoption and legal applicability are separate."
          },
          {
            "label": "USGS approaches for determining water use",
            "href": "https://pubs.usgs.gov/chapter11/chapter11B.html",
            "note": "Withdrawal, consumptive use and conceptual measurement boundaries."
          }
        ]
      },
      {
        "id": "us-reader-baselines",
        "title": "U.S. work and planning references",
        "links": [
          {
            "label": "EPA · Planning for Sustainability",
            "href": "https://nepis.epa.gov/Exe/ZyPURL.cgi?Dockey=P100KZGW.TXT",
            "note": "The handbook distinguishes utility baselines, future capacity, demand and conservation goals."
          },
          {
            "label": "EPA · Water Conservation Plan Guidelines",
            "href": "https://www.epa.gov/watersense/water-conservation-plan-guidelines",
            "note": "The EPA planning framework separates forecasts, conservation measures and supply planning."
          }
        ]
      },
      {
        "id": "career-market-workflow",
        "title": "U.S. water and sustainability work pathways",
        "links": [
          {
            "label": "University of South Florida sustainability careers",
            "href": "https://www.usf.edu/pcgs/academics/career-pathways-in-sustainability.aspx",
            "note": "Degree pathways include water resource management among a broader set of sustainability jobs. Program examples do not set occupational pay."
          }
        ]
      }
    ]
  },
  {
    "pairId": "sustainability-specialists-vs-water-resource-specialists",
    "locale": "zh-TW",
    "title": "永續管理專員 vs 水資源規劃專員：盤查邊界還是供需平衡",
    "description": "同一處設施想對外說明環境成果，也要知道未來供水是否足夠。永續職務整理組織邊界與可查證資料，水務職務整理需求、供應條件和待核配置。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "企業正在核對盤查紀錄，區域供水團隊同時要確認一個備援來源能否納入。永續人員核組織邊界、憑證和揭露；水資源人員讀供需資料、監測與水權適用。先看現場或辦公室要你交的是企業報告、資料盤點，還是區域用水研析。",
      "roleA": {
        "badgeTitle": "永續管理專員",
        "riasecLabel": "何倫 前三維 IEC",
        "aliases": "永續線",
        "keywords": "盤查、組織邊界、揭露、溫室氣體盤查"
      },
      "roleB": {
        "badgeTitle": "水資源規劃專員",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "水務線",
        "keywords": "供需、用水條件、規劃、水源規劃"
      },
      "interviewBoundaryTitle": "盤查邊界還是供需平衡",
      "interviewBoundaryQuestions": [
        "工作會自行核對哪種活動資料？",
        "供需規劃要核哪些年份和地區？",
        "你想多做跨部門盤查還是整理水源限制？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IEC 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。 從跨單位協調和資源條件分析的偏好出發，職缺資格仍應另核。"
    },
    "topology": {
      "title": "一處設施的兩本資料帳",
      "summary": "用一處設施看兩種判斷",
      "ariaLabel": "永續線 / 水務線",
      "leftZoneTitle": "永續線",
      "leftSteps": [
        {
          "title": "確認據點",
          "detail": "據點清冊、期間與活動資料。"
        },
        {
          "title": "釐清重複",
          "detail": "整理擬納入的來源並送權責人確認，整理紀錄供主管複核。"
        },
        {
          "title": "交清冊",
          "detail": "有憑據與修訂軌跡的清冊。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "供需先核水量來源",
        "line1": "水務線交現有量和擬增量兩欄。",
        "line2": "尚未核定時保持待查。"
      },
      "lowerBridge": {
        "title": "清冊先核資料邊界",
        "line1": "永續線完成期間和重複項核對。",
        "line2": "疑義應留給揭露窗口檢視。"
      },
      "rightZoneTitle": "水務線",
      "rightSteps": [
        {
          "title": "整理需求",
          "detail": "需求預估及水源資料。"
        },
        {
          "title": "核承諾",
          "detail": "區分現有水量和仍待確認的方案。"
        },
        {
          "title": "送規劃",
          "detail": "含缺口、條件與備選方案的說明。"
        }
      ]
    },
    "matrix": {
      "title": "永續專案與供水規劃",
      "summary": "一處設施的兩本資料帳\n\n同一專案中的永續清冊和用水評估可共用資料來源，但應分別標明適用界線。盤查要核範圍、依據及是否重複；水資源方案要核量體、交付時點與機關書面回覆。若有缺口，先留待確認並明列承辦角色。\n\n溫室氣體盤查側重組織邊界、排放來源及依據，企業揭露還會需要說明氣候風險、治理、因應方式和指標。先看環境部的清冊和適用對象，再區分公司內部盤查和法定申報或外部資訊使用。水資源方向研究區域供需、既有水源、用途和監測。模型結果給決策人員參考，水權與具體核可須回到水利法及適用程序。公司某座設施用水受限時，永續人員可以說明對營運的影響；水資源端須確認是哪個區域、期間和用途，以及措施經誰決定。看應徵單位是企業、顧問、研究或主管權責機關，再判斷你日常會整理哪些資料。\n\n盤查範圍若涵蓋多個據點，先把各據點資料對齊同一報告期間，並註明缺漏和估計值。先核同一事項要不要另交給環境、財務或外部查驗人，哪些文件須有原單位確認。法規、供應鏈問卷及企業自訂指標也有不同用途。工作內容可能偏重逐月核對，也可能是集中處理年度截稿或對外回覆。想從輸入資料做到查核的人，要問新人能不能看到根據、學哪種覆核方式和能否對異常提出說明。涉及對外資料時，也要看單位如何保護敏感紀錄。\n\n企業盤查可先看環境部清冊範例，從組織邊界、期間、排放源與支持文件追到報告。公告應盤查登錄的範圍和企業內部管理並非同一件事。向外發布前，至少應能說明數字是如何取得、是否包含特定據點，以及誰可處理來源疑義。水資源端可從水利署分區經理計畫理解供需分析如何支援區域方案。模型或監測不是一份可執行的供水承諾。用同類成果在面談追問，確認工作是收資料、做比較、撰寫建議，還是有責任協助正式核定後的追蹤。\n\n求職時要核哪邊能接觸邊界修正與報告覆核，哪邊會看供需紀錄、用水申請與核定條件的原件。",
      "roleAColumn": "永續線",
      "roleBColumn": "水務線",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "據點清冊、期間與活動資料。",
          "roleB": "需求預估及水源資料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "整理擬納入的活動資料，備妥盤查憑據，交權責人確認組織邊界。",
          "roleB": "區分現有水量和仍待確認的方案。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "揭露由權責窗口核可，外部查證另依委託。",
          "roleB": "配置或用水決定由有權單位處理。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "有憑據與修訂軌跡的清冊。",
          "roleB": "含缺口、條件與備選方案的說明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "重複認列同期間的據點。",
          "roleB": "把未定方案寫成可使用。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作原始工具",
          "roleA": "組織邊界表和活動資料追蹤",
          "roleB": "用水供需表與水源狀態表",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作樣態",
          "roleA": "盤查專案需核內部資料來源、委託及查證分工。",
          "roleB": "水務工作可包含備援水源、枯旱現勘、供水情境推估及跨機關協調。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "表單上的新增量尚未核定",
      "summary": "模擬辦公桌有一張盤查表和一頁供需摘要。",
      "triggerLabel": "何時停下：",
      "triggerBody": "北區與西區都有不同編號。",
      "triggerCaveat": "題面模擬資料，權責按兩條線分開。",
      "rows": [
        {
          "stage": "第一手",
          "roleLabel": "永續線",
          "tone": "roleA",
          "verifiedFacts": "北區與西區都有不同編號。",
          "openGaps": "北區重複表沒有新資料。",
          "actionAndApproval": "把去重紀錄交給權責人。"
        },
        {
          "stage": "下一手",
          "roleLabel": "水務線",
          "tone": "roleB",
          "verifiedFacts": "需求與已敲定供應可查。",
          "openGaps": "擬議供給仍待核定。",
          "actionAndApproval": "送缺口摘要到水務窗口。"
        }
      ],
      "recoveryAcceptanceTitle": "交接標準",
      "recoveryAcceptanceCriteria": "交付兩份加註紀錄並寫明核定人。",
      "defenseLayerNote": "題面模擬資料，權責按兩條線分開。"
    },
    "payAndCerts": {
      "title": "永續與水務職缺待遇",
      "summary": "臺灣未取得按這兩個職名對齊的薪資列。",
      "salaryHeading": "臺灣職類涵蓋與職缺條件",
      "salaryBody": "勞動部職類別薪資調查表 3、表 15 專業科學及技術服務業及表 7 用水供應及污染整治業可作受僱薪資背景，沒有可直接配對的永續管理專員與水資源規劃專員兩列。\n\n企業永續、顧問和公共水務各核固定底薪、專案獎金、駐點及出差津貼。問職等是獨立負責盤查清冊或供需規劃，還是彙整資料和追進度。\n\n比同地、同資歷的聘書，以首年保證年額和有薪工時折算。永續端另問據點交通和補報，水務端確認外勤、值勤和聘期。投標、績效和續聘收入分列，待書面確認後才納入。",
      "certs": [
        {
          "name": "溫室氣體盤查與查驗機構許可",
          "officialScope": "環境部規定，辦理溫室氣體查驗業務的查驗機構須向主管機關申請許可，並按申請類別配置查驗員與主導查驗員，資格另核適用的學經歷、查驗實務及訓練要求。",
          "workplaceBoundary": "企業永續人員可以彙整活動資料與盤查清冊。適用的外部查驗由具相應許可的機構依程序執行。",
          "verificationTips": "請雇主說明你負責盤查清冊、證據覆核還是受指派的查驗工作，再核查驗類別。",
          "officialLinks": [
            {
              "label": "環境部查驗機構管理辦法",
              "href": "https://oaout.moenv.gov.tw/law/LawContent.aspx?id=GL005951",
              "note": "見查驗機構許可及人員配置規定。"
            }
          ]
        },
        {
          "name": "水權登記與機關權責",
          "officialScope": "《水利法》設有水權登記規定。是否須申請、適用的水權範圍與主管機關，依實際取用水情形核查。",
          "workplaceBoundary": "水資源人員可以彙整水源、使用量與計畫資料，水權申請及核定依法律和機關分工辦理。",
          "verificationTips": "詢問職缺處理的是用水計畫、申請書或審查，以及由誰送件、哪個機關決定。",
          "officialLinks": [
            {
              "label": "全國法規資料庫水利法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0110001",
              "note": "查水權取得、登記、例外及主管機關。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "盤查邊界還是供需平衡 待遇提問",
      "interviewChecklistQuestions": [
        {
          "label": "永續線",
          "question": "是否把清冊責任納入職等？"
        },
        {
          "label": "水務線",
          "question": "需要駐點時如何核津貼和出差？"
        }
      ]
    },
    "checklist": {
      "title": "永續水務條件對照",
      "summary": "按盤查清冊與供需規劃的工作條件比較。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "確認據點",
          "summary": "把帳目和附件用編號對照。",
          "interviewQuestions": [
            "工作會自行核對哪種活動資料？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "整理需求",
          "summary": "將已承諾和擬議量列開。",
          "interviewQuestions": [
            "供需規劃要核哪些年份和地區？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "釐清重複",
          "summary": "盤查成果交誰複核？",
          "interviewQuestions": [
            "盤查成果交誰複核？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核承諾",
          "summary": "已確認供水量由誰確認？",
          "interviewQuestions": [
            "已確認供水量由誰確認？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "你想多做跨部門盤查還是整理水源限制？"
      ],
      "crossTrackNote": "用同題的兩份作品比較你喜歡的交件方式。",
      "offlinePrintHint": "紙上各留一欄給查核與核定。"
    },
    "desktopExercise": {
      "sectionTitle": "桌上演練：去重並算缺口",
      "summary": "模擬辦公桌有一張盤查表和一頁供需摘要。",
      "publicLinks": [
        {
          "label": "環境部盤查指引",
          "href": "https://ghgregistry.moenv.gov.tw/epa_ghg/GuideAndCalculation/GuideAndCalculation_02.aspx",
          "note": "工作背景，題內清冊是模擬。"
        },
        {
          "label": "環境部｜盤查清冊及參考範本下載",
          "href": "https://ghgregistry.moenv.gov.tw/EPA_GHG/Downloads/FileDownloads.aspx?Type_ID=6",
          "note": "查看清冊表單和盤查報告書範本。"
        },
        {
          "label": "全國法規資料庫｜用水計畫審核管理辦法",
          "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0110105",
          "note": "第 7、9 條區分需求、可用供水與水源證明。題內數字與核定權責是模擬。"
        }
      ],
      "factSummary": "W8 甲有北區 42、西區 18。另一張表重抄本期同編號的北區 42。乙記需求 70、已確認供水量 58、待核方案 15，未附核定。數量各依題內單位。\n\n同表號和期間只算一次。揭露由清冊權責人確認。暫以已承諾供水量評估缺口，新增供應由水務權責窗口查核。\n\n甲線把資料按本期及表號列出，先用題面識別重複，再說合計採用哪些列；乙線將本期需求、已承諾水量和待查方案各占一欄。兩份資料要分別標示尚未解決的項目和權責窗口，欄位名稱清楚就能重做。\n\n模擬盤查表列組織邊界、報告期、來源識別碼、量值及重複註記。北區兩筆的編號、期間及量值都一樣，保留原檔和排除理由，只以一筆入帳；不因其他測點有相同量值就刪除。供水表另外分需求期間、已確認供給、擬議供給與生效憑證。擬議項要由題設權責人確認才可能列入承諾。兩份交件分別待審，不以其中一份核定代替另一份。\n\n交件另列擬議值要等哪個窗口書面回覆，回覆前保留原核定量。兩軌的確認欄不得互相代簽。",
      "taskA": {
        "title": "甲線 · 盤查資料去重",
        "instruction": "交盤查合計、排除項與接手人。"
      },
      "taskB": {
        "title": "乙線 · 核對可用供水量",
        "instruction": "交缺口、待核量及承辦窗口。"
      },
      "rubricTitle": "評分",
      "rubricPassRule": "任選一軌。符合共用項及所選軌的檢核項目，缺資料便保留待查。",
      "rubricItems": [
        "甲線：同期間與編號比對。",
        "甲線：算出獨立資料合計。",
        "乙線：只納入已確認供水量。",
        "共用：寫下本線的權責人及還待核的項目。"
      ],
      "sampleAnswerA": "42＋18＝60 單位。北區兩行同編號、同期間，僅計一筆。交清冊權責人。 報告仍待權責人審認，去重後的合計尚不可發布。",
      "sampleAnswerB": "70−58＝12 單位。擬增 15 尚未核定，送水務窗口查核。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "桌面題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "兩份可出示的紀錄表",
      "summary": "以可複核的重複資料和缺口作範例。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "回職務對照目錄 · 企業盤查及水務規劃",
          "description": "到固定職務對照目錄，再找與企業盤查及水務規劃相近的工作。",
          "purposeHint": "想再看一組任用條件及交件差別時打開。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "用職涯工作單記下面談問題 · 企業盤查及水務規劃",
          "description": "把企業盤查及水務規劃的興趣、想核的條件及下一步記到職涯工作單。",
          "purposeHint": "已讀完對照，想把待查項留起來時使用。 可先想想企業清冊與區域方案再使用。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "做何倫職業興趣測驗 · 企業盤查及水務規劃",
          "description": "透過何倫 60 題測驗探索與企業盤查及水務規劃有關的活動偏好。",
          "purposeHint": "想看興趣線索時使用，任用條件仍另核。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career94",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "做 Career94 職涯規劃與工作風格測驗 · 企業盤查及水務規劃",
          "description": "用 Career94 了解自己在企業盤查及水務規劃一類工作中偏好的節奏、環境與合作方式。",
          "purposeHint": "要一起考量長期工作方式與聘用條件時使用。",
          "ctaLabel": "做 Career94",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "永續線",
          "href": "/zh-TW/career/jobs/sustainability-specialists"
        },
        {
          "label": "水務線",
          "href": "/zh-TW/career/jobs/water-resource-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "盤查、查證和揭露由誰負責？",
        "answer": "盤查整理邊界和憑據。查證依委託與適用制度，對外揭露由組織權責窗口處理。"
      },
      {
        "id": "question-2",
        "question": "水資源規劃等於現場操作嗎？",
        "answer": "規劃可交供需分析和方案條件。現場運轉與資源配置須查部門分工和核准。"
      },
      {
        "id": "question-3",
        "question": "永續與水務職缺待遇怎麼比？",
        "answer": "依同縣市和職等算固定薪、績效與駐點津貼，把有薪工時及聘期換成同期間。問職等是否看揭露責任、現勘或規劃。若只匯整清冊或轉送表單，確認是否有機會做邊界和供需判讀。 把固定薪資、計畫續期、外勤加給和條件獎勵分開。依兩個職務實際責任，核對盤查邊界、揭露查核及文件交付、調配估算、監測解讀及許可文件是否進職等及調薪條件。只抄噸數或加總監測值、無權看核定的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "面談怎麼辨認核心工作？",
        "answer": "永續線問誰核據點清冊和追蹤改善，水務線問誰做需求推估和水源配置。臺北翡翠水庫管理局的組織規程將碳盤查與工程碳管理列在安全檢查科，水資源工程調查規劃列在水庫操作科。這是同一機關的職掌。比較職缺時，再問提交的是排放清冊還是供需方案，資料與假設分別由誰覆核。"
      },
      {
        "id": "question-5",
        "question": "兩條路的作品能放一起嗎？",
        "answer": "可用同一設施說明盤查邊界和供需平衡，但把兩種權責與資料限制分開。"
      },
      {
        "id": "question-6",
        "question": "盤查軟體可以確定最終數字嗎？",
        "answer": "可以提示重複編號，也可重算分項。活動資料用途、組織邊界或擬議供應仍須由權責窗口核對。"
      },
      {
        "id": "career-decision-2",
        "question": "想從企業永續轉到水資源工作，作品集有哪些內容值得保留？",
        "answer": "可以保留處理資料的辦法，例如建立來源清單、核計量範圍、比對前後版本和整理待查問題。水資源作品需要再寫地區、水源及使用者，並指出監測值、模型估計與已獲同意的供水承諾之間有什麼區別。從水利端轉企業永續，就用公開資料寫一份界線明確的報告表，說明哪個企業、哪個期間和哪些來源會納入，以及誰需確認。兩邊都可以選一份公開原件做對照。應徵時說清楚自己可維護哪幾個欄位、如何交給覆核的人，遠比只說曾用過多少工作軟體具體。\n\n部分水資源職缺偏規劃與資料研究，另一些要配合現地查核或跨權責單位的工作。先問看的範圍是流域、供水系統、特定事業或改善案，資料誰提供、多久更新，以及採用哪一種時間和空間尺度。若職缺寫資料評估，也看是否有機會參與供需方案與問題討論，還是主要核併會議紀錄。面談可以用水利署公開區域資料了解可能的材料，並確認適用任務的委任和決定程序，不把一份計畫的背景當成你應徵單位的實際分工。"
      },
      {
        "id": "career-decision-3",
        "question": "盤查或供水資料還缺一筆，主管催交時能先做什麼？",
        "answer": "兩邊應先保留資料狀態。盤查可整理已對應的憑證、標示範圍和待核資料，讓覆核人知道缺漏會影響哪一項指標。供水評估則列現有可確認的資料，將未核定的量、測不到的期間或不同區域的估算留在附註；不能直接保證可以供應。可以交階段性資料，但先說這份只供檢視還是能作正式安排。職務如果要求對外回覆，還要核轉送範圍及權責人。把確定和未定放在可追溯的位置，讓下一位同事不用重新比對整份表。\n\n把底薪、保證發薪月數和聘期寫清楚，再分外出、駐點、年度申報或密集審查的給付。永續職缺可問能否參與資料查核、治理溝通和報告改版；水資源職缺可問參與地區資料整理、情境比較和計畫審閱的程度。待遇相近時，選擇可以接觸完整交件、有人審你改動且會累積經驗的工作。若希望在固定縣市工作，核日常駐點之外還有無跨區支援。每項以書面條件計算，不把「有機會」直接算成保障收入。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "盤查與供水規劃參考",
        "links": [
          {
            "label": "臺北市法規｜翡翠水庫管理局組織規程",
            "href": "https://laws.gov.taipei/Law/LawSearch/LawArticleContentSearch/FL024479",
            "note": "核同機關安全檢查科的碳管理與水庫操作科的水資源工程調查規劃；不是兩個職缺的薪資。"
          },
          {
            "label": "環境部盤查指引",
            "href": "https://ghgregistry.moenv.gov.tw/epa_ghg/GuideAndCalculation/GuideAndCalculation_02.aspx",
            "note": "工作背景，題內清冊是模擬。"
          },
          {
            "label": "經濟部水利署資料",
            "href": "https://www.wra.gov.tw/wrap/cp.aspx?n=39846",
            "note": "臺灣規劃情境與資料。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "臺灣職類涵蓋與職缺條件",
        "links": [
          {
            "label": "職類別薪資調查表冊",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "按全體表與各行業分表辨讀。"
          }
        ]
      },
      {
        "id": "water-and-disclosure-authority",
        "title": "盤查揭露及水資源分析原件",
        "links": [
          {
            "label": "環境部｜盤查清冊及參考範本下載",
            "href": "https://ghgregistry.moenv.gov.tw/EPA_GHG/Downloads/FileDownloads.aspx?Type_ID=6",
            "note": "查看清冊表單和盤查報告書範本。"
          },
          {
            "label": "水利署｜臺灣各區水資源經理基本計畫",
            "href": "https://www.wra.gov.tw/cp.aspx?n=30367",
            "note": "核對區域供需分析與經理計畫各項附件。"
          }
        ]
      },
      {
        "id": "practice-and-scope-sources",
        "title": "作品與工作範圍原文",
        "links": [
          {
            "label": "環境部｜應盤查登錄及查驗對象作業指引",
            "href": "https://ghgregistry.moenv.gov.tw/epa_ghg/GuideAndCalculation/GuideAndCalculation.aspx",
            "note": "查適用對象、清冊及分類。"
          },
          {
            "label": "水利法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=J0110001",
            "note": "查水權及相關許可、登記的適用範圍。"
          }
        ]
      },
      {
        "id": "industry-pay-table-boundaries",
        "title": "永續及水務相關行業薪資原表",
        "links": [
          {
            "label": "勞動部表 3｜全體依職類分列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "核對全體受僱職類清單及表頭，與業別表分別閱讀。"
          },
          {
            "label": "表 7 用水供應及污染整治業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435007.ods",
            "note": "行業表呈列其涵蓋職類，不是水資源規劃專員的獨立薪資。"
          },
          {
            "label": "表 15 專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "核職類與子業別，沒有兩個職務同口徑可配對的資料。"
          }
        ]
      }
    ]
  }
];
