import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch07: readonly ModularComparisonSpec[] = [
  {
    "pairId": "chemical-technicians-vs-chemists",
    "locale": "zh",
    "title": "化学技术员 vs 化学家：谁查原始记录，谁复核方法？",
    "description": "从来样、记录、异常交接到方法复核，看化学技术员与化学家的日常分工，了解行业工资能说明什么。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "报告上的样品号与原始记录对不上时，技术员先留住两份记录、查清受影响批次，化学家再判断现有方法和证据能否支持报告结论。喜欢把样品、仪器和记录逐项核对，可以先看检测技术岗。更愿意解释数据为何成立、设计验证并写出适用范围，可以看化学分析或方法开发岗位。",
      "roleA": {
        "badgeTitle": "化学技术员",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "化学检测技术岗",
        "keywords": "批次追溯、检测记录、异常说明"
      },
      "roleB": {
        "badgeTitle": "化学家",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "侧重化学分析或方法开发的岗位",
        "keywords": "方法适用范围、结果解释、验证证据"
      },
      "interviewBoundaryTitle": "拿一份报告问清三种权限",
      "interviewBoundaryQuestions": [
        "方法和参数变更分别由谁提出、谁复核？",
        "检测记录可以补充到什么程度，报告最终由谁签发？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IRC 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份检测结果怎样交到审核人手上",
      "summary": "先让审核者能追溯原始记录，再让方法结论回到同一份报告上。",
      "ariaLabel": "左侧是原始检测文书，右侧是方法复核，中间交换异常清单和范围判断",
      "leftZoneTitle": "技术员构建可回查记录",
      "leftSteps": [
        {
          "title": "对上样品身份",
          "detail": "逐项核对系统编号与随样记录。"
        },
        {
          "title": "保留原始读数",
          "detail": "将仪器记录、方法版本和原始读数放在同一批次索引下。"
        },
        {
          "title": "提交受影响清单",
          "detail": "逐条列明哪些结果需暂缓、哪份材料要补。"
        }
      ],
      "centerZoneTitle": "把证据与解释分开",
      "upperBridge": {
        "title": "反馈结论适用范围",
        "line1": "写清判断覆盖哪些样品与参数。",
        "line2": "由授权流程处理超范围报告或变更建议。"
      },
      "lowerBridge": {
        "title": "交接需复核的结果",
        "line1": "随清单提供仪器记录和方法版本。",
        "line2": "把已有证据与尚缺证据标成两栏。"
      },
      "rightZoneTitle": "化学家检查方法和结论",
      "rightSteps": [
        {
          "title": "核方法的适用对象",
          "detail": "把待审核报告与方法文件中的样品类别、参数范围对照。"
        },
        {
          "title": "排查解释断点",
          "detail": "看空白、校准和原始数据能否支持所写结论。"
        },
        {
          "title": "明确下一步",
          "detail": "给出可复核意见，说明何时需要补证或做方法验证。"
        }
      ]
    },
    "matrix": {
      "title": "现场分工从原始文书看起",
      "summary": "前四行看交付、工具与审核。展开可查训练、工作条件和转岗。\n\n选单位时可先核日常用的是检验委托单、方法范围、测试记录还是质量复核。技师遇到新材料，职责可能是保留原结果并报告适用范围待查。化学师可协助提出文档与证据方面的下一步。资质、方法验证和签发权限分三栏，不能用一张机构文件证明个人有权签。",
      "roleAColumn": "检测执行侧",
      "roleBColumn": "方法与解释侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要交付",
          "roleA": "可回查的检测原始文书、批次索引和异常清单。",
          "roleB": "技术判断、方法适用范围说明或验证方案。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "先打开的材料",
          "roleA": "样品台账、原始记录和当次检测所用版本。",
          "roleB": "验证记录、样品信息和报告所依据的测量证据。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "工具使用",
          "roleA": "用 LIMS 对齐样品和报告，在交接单标出身份冲突。",
          "roleB": "看色谱图与同批校准、空白记录的对应关系，并解释 COA 中的结果。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "审批边界",
          "roleA": "按实验室流程标记问题并送审，保护原始数据。",
          "roleB": "按报告目的核参数及签字范围。CMA 标志涉及机构资质和授权签字；CNAS 认可标识的报告核方法、认可范围和认可的授权签字人。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "练习入口",
          "roleA": "准备一份去除敏感信息的记录追溯样例，能指出入口和异常去向。",
          "roleB": "用一份小型方法比较说明选择依据、限制和尚未验证的边界。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作条件",
          "roleA": "核实集中来样时怎样分配仪器预约，以及换班由谁接收待办。",
          "roleB": "核实台面工作、数据分析和跨团队说明分别投入多少时间。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "转岗分水岭",
          "roleA": "能留住记录只是起点，转分析岗还要说明比较设计与证据强弱。",
          "roleB": "向检测文书岗位转换时，验证经验可用；仍须适应高重复批次的留痕要求。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "报告发出前发现错号",
      "summary": "在一份纸面演练中，质量复核收到两份编号不一致的记录。",
      "triggerLabel": "报告与原始登记冲突：",
      "triggerBody": "草稿显示的是一条编号，随样单可查到另一条；旧批次尚未重新检索。",
      "triggerCaveat": "当前只确认文书不同，样品身份和异常来源均待核。",
      "rows": [
        {
          "stage": "登记偏差",
          "roleLabel": "检测记录员",
          "tone": "roleA",
          "verifiedFacts": "报告和随样单均能调出，编号不一致。",
          "openGaps": "原始登记与哪一份对应尚未确认。",
          "actionAndApproval": "保全两份记录，按批次提请复核，等待授权人确认后再走出件流程。"
        },
        {
          "stage": "限定结论",
          "roleLabel": "方法复核人员",
          "tone": "roleB",
          "verifiedFacts": "方法文件可以用来核样品及参数范围。",
          "openGaps": "报告当前样品身份未确认，不能判断适用性。",
          "actionAndApproval": "记录方法意见与缺证项，不替代报告签发。"
        }
      ],
      "recoveryAcceptanceTitle": "交接达到什么状态",
      "recoveryAcceptanceCriteria": "下一位审核人能看到原始出处、暂缓结果和需要确认的事项。",
      "defenseLayerNote": "系统提出的合并建议可以供查阅，出现错号时保留原条目与处理痕迹。"
    },
    "payAndCerts": {
      "title": "检测岗位怎么比较待遇与要求",
      "summary": "先看同一行业统计能提供的背景，再核目标实验室的责任和计薪条件。",
      "salaryHeading": "大陆公开数据是行业年平均工资",
      "salaryBody": "国家统计局 2025 年城镇单位就业人员工资数据中，科学研究和技术服务业城镇非私营单位税前年平均工资为 182,064 元，城镇私营单位为 83,560 元。\n\n两份职业的大陆证据都引用这一行业，只有一套行业统计，无法推算这两个岗位的工资差。\n\n比较检测机构、制造企业的质量实验室与研发单位时，分别问清固定月薪、绩效和轮班安排。需要负责方法复核或报告签发的岗位，还应确认这些职责对应的职级与考核方式。",
      "certs": [
        {
          "name": "CMA 资质认定与 CNAS 实验室认可",
          "officialScope": "CMA 是机构资质认定，向社会出具相应证明数据时核准许项目和参数，也要由符合条件的授权签字人签发。CNAS 认可按实验室的方法和能力范围，有认可标识的报告由认可的授权签字人在授权范围内签发。",
          "workplaceBoundary": "编制记录、复核和签发分别留痕。个人学历不代替机构范围或签发授权，也不会为本机构新增方法。",
          "verificationTips": "直接核能力附表、报告性质、参数与方法，再确认对应授权签字人和签字范围。",
          "officialLinks": [
            {
              "label": "市场监管总局：检验检测机构资质认定评审准则",
              "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/rkjcs/art/2023/art_b97b0b1addbf4e8aaca43cb26f13883b.html",
              "note": "人员评审包含授权签字人的职称或同等能力及技术要求。"
            },
            {
              "label": "CNAS-CL01-G001:2024 应用要求",
              "href": "https://www.cnas.org.cn/cms_files/filemanager/328304128/attach/202412/B52A4930D248E664DE12F03CF3596F96.pdf",
              "note": "人员条款规定认可标识报告的授权签字人要求。"
            }
          ]
        },
        {
          "name": "化学研究的培养方向",
          "officialScope": "教育部研究生教育学科专业目录将化学列为 0703，提供查看化学研究训练的学科入口。",
          "workplaceBoundary": "学历是研究岗位的准备条件之一。用人单位按岗位确定要求的分析方向、实验室培训和数据审批权限。",
          "verificationTips": "比对招聘材料中的分析或研发方向，问清谁确认方法适用性及结果能否对外用。",
          "officialLinks": [
            {
              "label": "教育部研究生教育学科专业目录",
              "href": "https://fx.xwapp.moe.gov.cn/article/202209/63214de5f858056a22552341.html",
              "note": "查化学学科类别。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈时核对实验室的书面安排",
      "interviewChecklistQuestions": [
        {
          "label": "签发授权",
          "question": "报告涉及资质认定或认可时，哪些参数在能力范围内，哪个角色能签发？"
        },
        {
          "label": "计薪项目",
          "question": "报价单中的固定部分、班次津贴和绩效各自以什么条件计入？"
        }
      ]
    },
    "checklist": {
      "title": "想从留痕还是方法论证入手",
      "summary": "用过去做过的记录或分析说明，判断哪类任务更愿意反复做。",
      "skillsHeading": "可展示的技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "把报告定位到样品",
          "summary": "展示一个读者可从结论追到原始编号的索引。",
          "interviewQuestions": [
            "贵团队是从报告跳转 LIMS，还是靠单独批次台账？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleA",
          "label": "写清缺哪份证据",
          "summary": "写一份只有观察与待核项的异常记录。",
          "interviewQuestions": [
            "缺项没补齐时，异常记录交给哪个班次或岗位？"
          ]
        },
        {
          "id": "skill-3",
          "track": "roleB",
          "label": "给出能复查的范围判断",
          "summary": "用两类样品解释为什么方法文件只覆盖其中一类。",
          "interviewQuestions": [
            "试用期负责写复核意见，还是也参与验证设计？"
          ]
        }
      ],
      "conditionsHeading": "班次和决策负担",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "适应批次与交班",
          "summary": "考虑来样集中时是否愿意频繁更新待办和交接清单。",
          "interviewQuestions": [
            "临近交班的新样品怎样分配？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "留出解释时间",
          "summary": "确认是否有专门时段用于审核验证记录与技术说明。",
          "interviewQuestions": [
            "遇到异常时谁能调整原定的报告交期？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "遇到结论要更改，原始数据、复核意见和签发单分别在哪里留痕？"
      ],
      "crossTrackNote": "都接触检测仪器时，用岗位对验证设计的参与深度区分工作重心。",
      "offlinePrintHint": "把自己最满意的一份证据链带到面试，按记录、复核、签发三栏填写职责。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做：排查报告编号冲突",
      "summary": "任选一轨用五分钟完成。以下教学单据已列出所有可用材料，无需实际检测。",
      "publicLinks": [
        {
          "label": "检测技术员任务索引",
          "href": "https://www.onetonline.org/link/summary/19-4031.00#Tasks",
          "note": "供了解任务背景，作答只用下方单据。"
        }
      ],
      "factSummary": "交接单 K7 有编号 A1–A5 五项。审核规则规定，引用旧版本 V1 的记录须挂起。A1、A2、A5 引用 V1；A3、A4 引用 V2。V1 仅注明适用树脂片，A5 登记为复合膜。A2 的原始仪器记录未附。\n\n记录员可挂起，方法复核人可提处置建议，质量负责人批准放行。不得重写原始条目。\n\n模拟交接只处理 K7 纸面记录。把批号和受影响编号抄到暂缓单时，保留报告原始版次及理由；不能因为有受影响记录就改写结果。另设一栏给方法范围这类独立问题，不能把材料不符写成仪器失常。可在末尾写明谁收到原档索引、什么时候回补资料。只有质量负责人能在本题里确认报告可以放行，回答用自己的话即可。",
      "taskA": {
        "title": "检测侧写交接",
        "instruction": "列出并清点挂起项，说明缺失材料、暂不能确认的原因和放行权限。"
      },
      "taskB": {
        "title": "方法侧写审核意见",
        "instruction": "列出并清点挂起项，说明哪项缺方法范围依据，并写出原始条目与放行权限的处理。"
      },
      "rubricTitle": "两轨核对标准",
      "rubricPassRule": "共用两条加本轨一条，共三条。",
      "rubricItems": [
        "共用：准确指出三项 V1 记录。",
        "共用：保留原条目，放行由质量负责人批准。",
        "检测侧：指出 A2 少仪器记录，成因待核。",
        "方法侧：指出 A5 为复合膜，V1 的范围文件未覆盖。"
      ],
      "sampleAnswerA": "将 A1、A2、A5 共三项置为挂起，保留原条目；A2 需补仪器记录，原因待核，提交质量负责人决定放行。 回执注明收到的是本次模拟的 K7，附原始资料索引，并列下一位复核人。 若仪器记录补回，另记接收时间并交有权人员复核。",
      "sampleAnswerB": "挂起 A1、A2、A5，合计三项。A5 登记为复合膜，V1 仅列树脂片，建议补方法范围依据。原条目保留，由质量负责人批准放行。",
      "publicLinksHeading": "原证链接：",
      "factSummaryHeading": "检测单据：",
      "sampleAnswerALabel": "检测示例：",
      "sampleAnswerBLabel": "复核示例：",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "把检测和分析放进求职清单",
      "summary": "按你还缺的判断选一项。",
      "cards": [
        {
          "id": "compare",
          "badge": "换一组",
          "meta": "更多实验室岗位",
          "tone": "neutral",
          "title": "对比相邻的质量岗位",
          "description": "继续比较检测、方法开发和实验室质量管理的职责分界。",
          "purposeHint": "已经在看第三种岗位",
          "ctaLabel": "查找下一组",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面谈问题",
          "meta": "记一条权限线索",
          "tone": "neutral",
          "title": "记下报告签发方式",
          "description": "把你想确认的原始资料、复核意见和签发对象写在一处。",
          "purposeHint": "可带去下一场面谈",
          "ctaLabel": "登记签发问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "职业兴趣",
          "meta": "偏好探索",
          "tone": "roleA",
          "title": "看看更喜欢哪类分析任务",
          "description": "对照实验记录、仪器与问题解释三类活动的兴趣。",
          "purposeHint": "还没决定要从哪条路线开始",
          "ctaLabel": "查看霍兰德兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "班次和进度",
          "tone": "roleB",
          "title": "对照来样节奏与复核任务",
          "description": "了解自己怎样处理重复记录、审核和交期变化。",
          "purposeHint": "用来判断工作节奏是否合适",
          "ctaLabel": "查看职业规划测评",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看两份完整岗位档案",
      "profileLinks": [
        {
          "label": "化学技术岗位档案",
          "href": "/zh/career/jobs/chemical-technicians"
        },
        {
          "label": "化学家职业档案",
          "href": "/zh/career/jobs/chemists"
        }
      ]
    },
    "faqs": [
      {
        "id": "boundary",
        "question": "两岗都会接触仪器，怎么分辨职位？",
        "answer": "先问这个职位每周交哪几种东西。收样、读数、批次台账和异常记录能定期交给复核人，说明岗位主要负责把检测做得可追溯。若职位还要决定一份方法能不能覆盖新的样品类型、设计对照并解释结论的限制，它就有方法岗位的责任。求职时也可以在不索取保密材料的前提下，请对方描述一份已脱敏的交接单，再问新员工负责填写、校对还是批准其中哪几栏。同样使用色谱仪，责任范围可以不同。仪器操作熟练可以是两岗共同基础，仍要看谁对解释和变更负责。"
      },
      {
        "id": "salary",
        "question": "能用统计局的数据算两岗工资差吗？",
        "answer": "不能用科学研究和技术服务业的两种单位均值算职业差。拿到一个化验岗和一个分析研发岗的意向时，先拆固定月薪、轮班及加班、已承诺的发薪月数、项目津贴和条件绩效。检测岗的分级可看是否承担交接复核、记录纠错和独立接单，方法岗则看是否对方法适用范围、验证记录和外发报告承担责任。只做回填却接触不到原始记录与评审的职位，可能让作品集缺少能证明进阶的材料。把同城同级底薪按书面发薪月数折成年额，同一班表再计算加班和补贴。绩效没有明确公式时另列，不算进保证收入。"
      },
      {
        "id": "qualification",
        "question": "学化学能直接负责实验室报告的签发吗？",
        "answer": "学历用于判断能否应聘，实验室能否对外出具某类结果则看适用制度、能力范围和实际授权。假如投的是检验检测机构，先弄清是内部生产记录，还是向外部客户出具带有资质标识的报告。后者还要核该参数和方法是否落在机构能力范围内。CMA 报告须核资质和授权签字；CNAS 标识报告须核认可方法及该项认可的授权签字人。内部授权只覆盖单位明确交付的范围。初入岗时，记录的编制、复核和签发最好能在交接流程上看出区别。当岗位名称或招聘描述模糊时，追问签发人能看到哪些原件和判据，比单问有没有证更容易确认责任。"
      },
      {
        "id": "move",
        "question": "做过检测，怎样证明自己能转向方法岗？",
        "answer": "把原始记录追溯和方法判断拆成两份作品。第一份可以用课程或虚拟数据展示同一件样品从收件到报告的关系，标出缺项、改版原因和谁复核。第二份选一个变化明确的场景，例如同一份已有数据被要求支持另一种样品对象。先写原来方法覆盖什么，再区分已有对照和未验证部分，最后说明什么结果足以支持继续评估。这样能展示你知道试验结果和适用性各自回答什么问题。没有获得现场授权时，作品只用公开或模拟记录，不补写实际实验操作。"
      },
      {
        "id": "tool",
        "question": "LIMS 能替实验室复核结果吗？",
        "answer": "LIMS 能协助收件登记、把报告和原始记录连起来，并把缺项转给负责复核的人。维护这个流程时，先把来源、版次和报告状态定义清楚：看到同一个样号不代表它已经指向同一份原始文件，系统找不到附件也不能证明检测没有做。文本工具可以按已有字段列出待查事项，真正能否作为签发依据仍要让有权复核的人回到原记录。判断是否值得用工具时，可以先看它能否保留状态变更和原件链接，再看有没有把未核实的解释当成正式结论。"
      },
      {
        "id": "work",
        "question": "如何判断是偏检测还是偏研发的工作环境？",
        "answer": "第三方检测更容易让人接触对外报告、项目边界和资料留存，是否兼做方法确认应看能力范围和分工。工厂质控的对照重点是原料、过程和成品的批次关系，岗位更靠近生产交接和异常响应。研发或方法方向则要面对一个旧方法能否支持新问题，结论有时取决于手头证据是否足够，而非多出一份常规检测结果。看职业方向时可以把这三类岗位的交接对象先列出来，再判断自己希望得到更快的常规反馈，还是愿意花更长时间处理方法不确定性。"
      },
      {
        "id": "workflow-fit",
        "question": "面谈时，哪类环境差异最容易被招聘名称掩盖？",
        "answer": "问清交付节奏和异常发生时的后续工作。需要跟着生产班交接的职位，重点是交班记录有没有接手人、未完成项会不会留给下一班；承担方法复核的职位，则要知道一次变更可以分几轮评审、谁组织反馈、是否有时间做文档总结。可以选一个不涉及操作的共同问题，比如报告版次与记录不一致，让对方说明由哪一岗先登记、由谁判断影响范围、何时交质量部门。若对方把几件事都放给同一人，也要看这是不是你愿意承担的工作组合。 可先用两份岗位说明做筛选：当招聘只列检测设备和班次，先确认是否有独立交接、结果异常和跨班资料核对。若目标是方法开发，还应能描述一次方法为什么要变，要用什么已有资料判断适用范围，最终交了一份怎样的评审说明。写在作品里的报告版次、来源和限制都应互相对得上，不需要公开任何客户原件。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "中国大陆行业工资",
        "links": [
          {
            "label": "2025 年城镇单位工资表 2 与表 5",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按所有制与行业分列，引用科学研究和技术服务业。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "职业任务交叉参照",
        "links": [
          {
            "label": "检测任务与记录职责 19-4031.00",
            "href": "https://www.onetonline.org/link/summary/19-4031.00#Tasks",
            "note": "用于任务对照，工资与准入按市场另查。"
          },
          {
            "label": "方法开发与分析职责 19-2031.00",
            "href": "https://www.onetonline.org/link/summary/19-2031.00",
            "note": "用于核对分析和方法职责。"
          }
        ]
      },
      {
        "id": "cma-cnas-laboratory-scope",
        "title": "检验检测机构资质认定与实验室能力认可",
        "links": [
          {
            "label": "市场监管总局检验检测机构资质认定管理办法",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/rkjcs/art/2024/art_d3ccd34c96e7467a8e3e2c2f3003f781.html",
            "note": "机构资格及认定范围。"
          },
          {
            "label": "CNAS 检测和校准实验室能力认可准则",
            "href": "https://www.cnas.org.cn/rkgf/sysrk/jbrkzz/art/2024/art_db59dc4ccd6b43858080beacbd6b0dee.html",
            "note": "实验室能力的认可准则，非个人签发授权。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "chemical-technicians-vs-chemists",
    "locale": "en",
    "title": "Chemical Technician vs. Chemist: Who Reviews a Failed Check?",
    "description": "Compare the record a chemical technician hands over with the method decision a chemist supports, plus U.S. wages and entry paths.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A reference reading fails just before a report is due. The technician packages the original record and marks which results need review. The chemist checks whether the method supports the proposed interpretation and recommends what to investigate. If you want to own the quality of the run record, start with technician roles. If you want to defend the method and the conclusion, look for chemist roles with that remit.",
      "roleA": {
        "badgeTitle": "Chemical Technicians",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Chemical technician",
        "keywords": "Sample tracking, test records, exception reporting"
      },
      "roleB": {
        "badgeTitle": "Chemists",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Chemist",
        "keywords": "Method scope, validation evidence, analytical interpretation"
      },
      "interviewBoundaryTitle": "Ask who can change a method",
      "interviewBoundaryQuestions": [
        "Which entries may I correct, and what does the audit trail retain?",
        "Who approves an expanded method scope and who signs the client report?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IRC and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From the bench record to a defensible result",
      "summary": "Follow the record from collection to interpretation and back to a documented next step.",
      "ariaLabel": "Technician records on the left, chemist review on the right, with two records exchanged between them",
      "leftZoneTitle": "Build a record others can check",
      "leftSteps": [
        {
          "title": "Match identifiers",
          "detail": "Tie the specimen record to the assigned method revision and instrument log."
        },
        {
          "title": "Record the variance",
          "detail": "Keep the reading and the exception together so a reviewer can see where they diverge."
        },
        {
          "title": "Route the record",
          "detail": "List the affected results and the record that still needs checking."
        }
      ],
      "centerZoneTitle": "What travels between the roles",
      "upperBridge": {
        "title": "Return the interpretation limit",
        "line1": "Identify which results can be reviewed under the existing method.",
        "line2": "Send any proposed change through the team's designated approval route."
      },
      "lowerBridge": {
        "title": "Send the evidence packet",
        "line1": "Include the original data, reference check and affected result IDs.",
        "line2": "Point to the missing document without filling in the blank from memory."
      },
      "rightZoneTitle": "Decide what the evidence supports",
      "rightSteps": [
        {
          "title": "Check the method file",
          "detail": "Compare the assignment with the documented validation scope."
        },
        {
          "title": "Assess competing explanations",
          "detail": "Separate a record discrepancy from a method question and state what evidence would distinguish them."
        },
        {
          "title": "Write the recommendation",
          "detail": "Explain what can be concluded today and what evidence is needed to close the open question."
        }
      ]
    },
    "matrix": {
      "title": "Compare the work behind the result",
      "summary": "Two public employers show how a lab specifies responsibility beyond a job title. An archived City of Sunnyvale, California, internal promotional bulletin lists a relevant bachelor’s degree for Environmental Chemist I, with laboratory records and instrument calibration among its expectations. Clark County Water Reclamation District in Nevada lists a related bachelor’s degree for Analytical Chemist I, allows limited educational substitution, and requires two years of professional laboratory analysis for grade II. Compare how both employers define documentation and review work. These examples are employer requirements, not state licensing rules or a national education baseline.\n\nFour rows cover the working day and the handoff. Open the other three for entry, mobility and work conditions.\n\nAt an interview, ask which condition causes a file to leave the normal queue. A technician may need to preserve an instrument record and identify the assigned validation or quality reader. A chemist may be asked to explain whether the documented method fits the material and whether another authorized review is needed. Compare these written outputs before assuming that both positions share a release right. Employer education and training requirements, the facility’s applicable accreditation, and permission to sign a specific result remain separate.",
      "roleAColumn": "Technician track",
      "roleBColumn": "Chemist track",
      "expandButtonLabel": "Show 3 more: Training path, Changing tracks, Work conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Primary deliverable",
          "roleA": "A traceable test packet with observations, raw files and unresolved exceptions.",
          "roleB": "A technical interpretation, a validation proposal or a reasoned limit on how a result may be used.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Evidence to open first",
          "roleA": "Sample register, instrument log and assigned procedure.",
          "roleB": "Validation report, method applicability and the data behind the apparent discrepancy.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Tools and records",
          "roleA": "A LIMS record and the analyst's original worksheet keep the run traceable.",
          "roleB": "A chromatogram and its associated calibration and blank records help explain an analytical finding.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Decision boundary",
          "roleA": "Escalates a departure from the assigned procedure and documents who receives it.",
          "roleB": "Recommends whether a method needs review. Authorization to release a result comes from the lab's approval structure.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Training path",
          "roleA": "Compare associate-degree programs and the employer's supervised training requirements.",
          "roleB": "Compare chemistry degree programs and look for coursework or projects that demonstrate method evaluation.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Changing tracks",
          "roleA": "A traceability portfolio transfers well. Add evidence that you can design and defend a comparison.",
          "roleB": "Method experience transfers. Show that you can keep routine records accurate over a series of assignments.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work conditions",
          "roleA": "Ask how instruments are shared and whether samples arrive on a fixed shift.",
          "roleB": "Ask how the job divides time among bench work, data interpretation and reports.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A reference check delays a paper-products report",
      "summary": "In a training case, a quality team needs to know whether it can rely on a pending color report.",
      "triggerLabel": "Unresolved reference reading: ",
      "triggerBody": "The reference record is outside the team's documented range. A log entry is still missing.",
      "triggerCaveat": "The documents support a review flag. The cause remains open.",
      "rows": [
        {
          "stage": "Assemble the packet",
          "roleLabel": "Testing bench",
          "tone": "roleA",
          "verifiedFacts": "The original reading and affected result list are available.",
          "openGaps": "It is unclear whether the missing log changes the scope of the exception.",
          "actionAndApproval": "Route the documents to the designated reviewer and keep the affected results pending."
        },
        {
          "stage": "Set the review boundary",
          "roleLabel": "Method review",
          "tone": "roleB",
          "verifiedFacts": "The method file identifies what was validated.",
          "openGaps": "The available records do not establish whether the method caused the discrepancy.",
          "actionAndApproval": "Document the scope decision and refer proposed changes to the team member authorized to approve them."
        }
      ],
      "recoveryAcceptanceTitle": "What the next reviewer should receive",
      "recoveryAcceptanceCriteria": "A result list with an open or closed status, the basis for that status and an identifiable decision owner.",
      "defenseLayerNote": "A missing entry and a failed reading are separate observations. Preserve both before assigning cause."
    },
    "payAndCerts": {
      "title": "U.S. wage distributions and qualifications",
      "summary": "The national chemist median is higher, but the upper end of the technician distribution overlaps the chemist distribution.",
      "salaryHeading": "May 2025 employee wages by occupation",
      "salaryBody": "In May 2025, the U.S. BLS OEWS national annual median was $60,390 for chemical technicians (SOC 19-4031) and $91,240 for chemists (SOC 19-2031), a difference of $30,850. The technician 90th percentile of $92,040 slightly exceeds the chemist median. National annual wage estimates in order P10, P25, P50, P75 and P90. Chemical technicians: $41,740, $48,530, $60,390, $75,900, $92,040. Chemists: $58,460, $69,460, $91,240, $125,550, $160,830.\n\nAt the 10th, 25th, 50th, 75th and 90th percentiles, technician wages were $41,740, $48,530, $60,390, $75,900 and $92,040. The chemist figures were $58,460, $69,460, $91,240, $125,550 and $160,830. These are national annual wage estimates in U.S. dollars for covered wage-and-salary jobs, excluding the self-employed.\n\nUse the distribution to compare routes, then compare local offers with the cost of completing the required education. Ask whether supervised training is paid and whether the posting includes separate review responsibilities or shift compensation.",
      "certs": [
        {
          "name": "BLS entry education",
          "officialScope": "BLS projections Table 1.2 classifies an associate degree as typical entry education for technicians and a bachelor's degree for chemists.",
          "workplaceBoundary": "This describes a national entry pattern. Individual research jobs may require a master's or doctorate, and employers set the scope of internal approval.",
          "verificationTips": "Confirm the posting's education requirement and ask whether the lab gives new hires review authority after training.",
          "officialLinks": [
            {
              "label": "BLS entry education and training columns",
              "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
              "note": "Look up the separate occupation rows."
            }
          ]
        },
        {
          "name": "Approved chemistry degree programs",
          "officialScope": "The American Chemical Society approves eligible undergraduate chemistry programs. Check whether a program offers a certified degree and which requirements apply.",
          "workplaceBoundary": "This is academic preparation. A laboratory separately authorizes methods, instruments, review and reporting.",
          "verificationTips": "Ask whether the role values an analytical chemistry course sequence and how the employer signs off on independent work.",
          "officialLinks": [
            {
              "label": "ACS approval program",
              "href": "https://www.acs.org/education/policies/acs-approval-program.html",
              "note": "See ACS approval scope and standards."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions about training and pay",
      "interviewChecklistQuestions": [
        {
          "label": "Training time",
          "question": "How long is the supervised period, and what must a new analyst demonstrate before taking an independent assignment?"
        },
        {
          "label": "Compensation basis",
          "question": "Does the written rate cover report review as well as bench work, and how are extra shifts paid?"
        }
      ]
    },
    "checklist": {
      "title": "Choose what you want to be accountable for",
      "summary": "Use a past project or class to test whether you prefer tracking evidence or defending an interpretation.",
      "skillsHeading": "Evidence you can show",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Link original records",
          "summary": "Show how a reader reaches an original entry from the final worksheet.",
          "interviewQuestions": [
            "Would the team expect this trace in LIMS or in a separate run packet?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleA",
          "label": "Write an exception note",
          "summary": "Describe the difference and leave the diagnosis open when the log does not settle it.",
          "interviewQuestions": [
            "Who takes ownership of a pending packet at shift change?"
          ]
        },
        {
          "id": "skill-3",
          "track": "roleB",
          "label": "Defend a conclusion",
          "summary": "Explain why a method covers a sample type and show one example where it does not.",
          "interviewQuestions": [
            "Who would evaluate my written justification for extending coverage?"
          ]
        }
      ],
      "conditionsHeading": "Conditions worth verifying",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Predictability of bench assignments",
          "summary": "Check if the schedule follows planned batches or incoming sample deadlines.",
          "interviewQuestions": [
            "How far ahead are instrument slots assigned?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Room for method review",
          "summary": "Ask whether the role sets aside time for investigating questionable results alongside reporting deadlines.",
          "interviewQuestions": [
            "How much of the assignment is routine testing versus method work?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who has the final report signature and where is it recorded?"
      ],
      "crossTrackNote": "A shared reference to chromatography does not tell you who owns the validation decision. Read the verbs in the job posting.",
      "offlinePrintHint": "Take one real assignment to an interview and note which records you would receive, own and hand back."
    },
    "desktopExercise": {
      "sectionTitle": "Review an exception packet on paper",
      "summary": "Choose one track. Read the materials below and write a brief handoff in about five minutes. No bench work is involved.",
      "publicLinks": [
        {
          "label": "Occupation task categories for the testing track",
          "href": "https://www.onetonline.org/link/summary/19-4031.00#Tasks",
          "note": "Use the page for role context. The training packet below has all the information needed to complete the task."
        }
      ],
      "factSummary": "Training packet | Report R6 has specimens C01–C06. The quality sheet says to place every result on hold that shares the failed reference check. C01–C04 share reference F1, which is marked FAIL. C05 and C06 share F2, marked PASS. The F1 assignment uses method M2. The M2 validation note covers paper only. C04 is coated film. The F1 instrument log is absent.\n\nThe testing analyst can mark HOLD. The method reviewer can recommend a disposition. Only the quality lead can approve release. Preserve raw entries.",
      "taskA": {
        "title": "Testing track",
        "instruction": "List the results to flag and the number affected. Write a handoff that identifies the missing item, what remains unknown and who approves release."
      },
      "taskB": {
        "title": "Method track",
        "instruction": "Identify the affected results and count. State which material falls outside M2's documented scope, what you still need to establish, and who may release the report."
      },
      "rubricTitle": "Check your note against the packet",
      "rubricPassRule": "Both tracks must meet the first two criteria and their own track criterion.",
      "rubricItems": [
        "Both: identify the four affected results and tie them to F1.",
        "Both: retain the raw entries and name the quality lead as release authority.",
        "Testing: request the missing log and leave the cause open.",
        "Method: request documented evidence that M2 covers coated film, separately from investigating the failed reference."
      ],
      "sampleAnswerA": "Flag C01–C04, four records tied to F1. Keep the original readings and request the F1 instrument log. The cause of the failed reference is open. Route R6 to the reviewer and leave release to the quality lead. Keep the original report version in the exception packet and record who receives the follow-up.",
      "sampleAnswerB": "C01 through C04 are four results on hold because all four share the failed F1 reference. C04 is coated film and M2 documents paper only. Request the approved scope or validation record for M2 on coated film. Keep this request separate from the unresolved F1 failure. Keep the underlying entries and send a disposition recommendation to the quality lead for approval.",
      "publicLinksHeading": "Testing reference: ",
      "factSummaryHeading": "Exception packet: ",
      "sampleAnswerALabel": "Testing handoff example: ",
      "sampleAnswerBLabel": "Method review example: ",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore the next laboratory decision",
      "summary": "Choose a tool that helps answer the question you still have.",
      "cards": [
        {
          "id": "compare",
          "badge": "Role search",
          "meta": "Find a nearby path",
          "tone": "neutral",
          "title": "Compare another laboratory role",
          "description": "Check whether you prefer methods, testing or the quality-system work around both.",
          "purposeHint": "For readers considering a third role",
          "ctaLabel": "Find another comparison",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Interview notes",
          "meta": "Keep one question",
          "tone": "neutral",
          "title": "Save a question about report authority",
          "description": "Record which document you would own and who would receive it.",
          "purposeHint": "Bring the note to a lab interview",
          "ctaLabel": "Record your lab handoff question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Task preference",
          "tone": "roleA",
          "title": "Compare the activities you enjoy",
          "description": "Separate interest in instruments from interest in designing an analysis.",
          "purposeHint": "Start here if the task preference is unclear",
          "ctaLabel": "Explore Holland interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Schedule and review load",
          "tone": "roleB",
          "title": "Explore your preferred work rhythm",
          "description": "Consider the mix of routine bench work, report deadlines and independent review.",
          "purposeHint": "Use when evaluating the work environment",
          "ctaLabel": "Explore work-style results",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual laboratory profiles",
      "profileLinks": [
        {
          "label": "Chemical technician occupation profile",
          "href": "/en/career/jobs/chemical-technicians"
        },
        {
          "label": "Chemist occupation profile",
          "href": "/en/career/jobs/chemists"
        }
      ]
    },
    "faqs": [
      {
        "id": "duty",
        "question": "What is the easiest way to tell a technician posting from a chemist posting?",
        "answer": "Ask for the last thing the person in this job hands to a colleague. A good technician handoff ties the sample to its original record, checks what was assigned and points out the exception that keeps the result out of the ready queue. A method role takes that same file and decides whether the measurement can support the question being asked. You can ask a hiring manager to describe an anonymized handoff and tell you which entries you would prepare, which you could review and which require someone else to approve. A shared instrument list tells you much less about the job."
      },
      {
        "id": "wage",
        "question": "Does every chemist earn more than a chemical technician?",
        "answer": "The national distributions overlap, so price the local terms. Start with guaranteed hours and base pay. Show shift differentials, overtime and bonuses separately, using only the amounts and conditions the employer puts in writing. In testing, see whether the pay grade credits independent assignments, documented handoffs and exception review. In methods, check whether validation ownership and report review count toward a higher grade. Repeated data entry without access to the underlying record or feedback offers less evidence of progression toward either responsibility. For the same metro and level, annualize guaranteed pay and paid training, then compare travel, unpaid time and equipment costs separately. Keep incentives with an unverified formula out of the guaranteed total."
      },
      {
        "id": "entry",
        "question": "Do I need the same degree for both?",
        "answer": "BLS lists an associate degree as typical entry education for technicians and a bachelor’s for chemists. A research role may call for graduate study. These are starting points for comparing postings. The employer still decides which assignments a newcomer can perform independently and how progression is documented. For example, a laboratory can ask one person to prepare the result record, another to review whether the method applies and a designated person to authorize release. A degree does not settle those permissions. A useful interview question is which review step a new hire can learn during the first months, and how a supervisor signs off on that training."
      },
      {
        "id": "move",
        "question": "Can a technician help improve a method?",
        "answer": "A technician can contribute to method development by handing over a clear evidence trail. Use a training record or class project to show how you separated a documented finding, a missing entry and a proposed explanation. Then add a second example about scope. Suppose a result is being reused for a different sample type. Explain what the existing evidence covers, which comparison would be needed, and how you would report the limitation before assuming the result carries over. The two examples show different strengths. One demonstrates that another person can trace your work. The other demonstrates that you know when a narrower conclusion is warranted."
      },
      {
        "id": "ai",
        "question": "What can lab software automate?",
        "answer": "A LIMS can link records, route review and flag conflicting identifiers. Set up the decision around what can be checked: does the summary lead to the current source record, preserve the review state and show which version it used? A flag is an invitation to look at the record. A missing attachment does not tell you whether an instrument was used, and a clean status screen does not establish that a method covers the sample. A person with the assigned review authority still decides whether the evidence is sufficient. There is no reason to infer local adoption or faster release from the existence of a feature."
      },
      {
        "id": "industry",
        "question": "Where can the two roles overlap?",
        "answer": "A testing laboratory, manufacturing quality team or research group can use skills from both jobs. In testing, the downstream reader may need a report tied to the stated scope, which makes the record trail important. In a plant, the next shift may need to know which lot an exception affects and what decision is pending. Research and method development put more weight on explaining how a measurement answers a new question, and sometimes the best handoff is a narrowly worded limitation rather than a result. When choosing postings, compare who reads the work, what is reviewed and how much of the week is set aside for that review."
      },
      {
        "id": "workflow-fit",
        "question": "What work rhythm should I check before choosing a laboratory job?",
        "answer": "Ask about the pace of new samples, shift handoffs and actual time for review. A job close to production can involve frequent changes in what needs attention first. A job charged with method review may leave a question open across several meetings. Neither rhythm follows automatically from a title. For a concrete example, ask what happens when a report version and a source record disagree. Find out who logs the discrepancy, who decides which other reports to check and what happens if the shift ends first. Use their description to decide which responsibilities you want to own. When reviewing the job description, set aside the instrument brands and look for the next decision someone makes from your work. Quality staff may need a reliable exception register, while a project lead may need a reasoned account of the limits of the method. Early in a career, ask for time with both readers if you can. A supervised review of an anonymized report offers a much more useful learning signal than simply adding another tool keyword to a résumé. The question to keep is whether you will learn how a lab changes a conclusion when better evidence becomes available."
      }
    ],
    "sourceGroups": [
      {
        "id": "state-employer-chemistry-pathways",
        "title": "Two state-market employer qualification examples",
        "links": [
          {
            "label": "Sunnyvale, California: Environmental Chemist I",
            "href": "https://www.governmentjobs.com/careers/sunnyvale/jobs/newprint/5265942",
            "note": "Archived internal city promotion for regular city employees, grade I. The description mentions advancement to grade II."
          },
          {
            "label": "Clark County, Nevada: Wastewater/Water Analytical Chemist I/II",
            "href": "https://www.governmentjobs.com/careers/cleanwaterteam/jobs/newprint/5492502",
            "note": "District posting. Grade I has a degree pathway; grade II adds professional laboratory experience."
          }
        ]
      },
      {
        "id": "tasks",
        "title": "U.S. occupation tasks",
        "links": [
          {
            "label": "O*NET chemical technician task list",
            "href": "https://www.onetonline.org/link/summary/19-4031.00#Tasks",
            "note": "Testing, records and support for scientists."
          },
          {
            "label": "O*NET chemist tasks and interests",
            "href": "https://www.onetonline.org/link/summary/19-2031.00",
            "note": "See analysis, interpretation and method development."
          }
        ]
      },
      {
        "id": "wages",
        "title": "National wages and entry evidence",
        "links": [
          {
            "label": "May 2025 technician wage distribution",
            "href": "https://data.bls.gov/oesprofile/?major_group=190000&measure=13&occupation=194031&year=2025",
            "note": "Select SOC 19-4031 in national OEWS tables."
          },
          {
            "label": "National chemist percentiles",
            "href": "https://www.onetonline.org/link/localwages/19-2031.00",
            "note": "Annual wage positions for SOC 19-2031."
          },
          {
            "label": "OOH chemist education subsection",
            "href": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
            "note": "Use the chemist subsection rather than combined occupation totals."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Chemical technicians national wage data",
            "href": "https://www.onetonline.org/link/localwages/19-4031.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Chemists national wage data",
            "href": "https://www.onetonline.org/link/localwages/19-2031.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "chemical-technicians-vs-chemists",
    "locale": "zh-TW",
    "title": "化學實驗室技術員 vs 化學家：從批號看懂職缺分工",
    "description": "看懂檢驗紀錄、方法開發與報告覆核如何分工，並用勞動部職類資料辨認薪資數字的適用範圍。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "品管收到一份檢驗單，上面的批號跟試件登錄不同。技術員先抓出哪些紀錄得暫緩、把原始資料交接清楚。化學家則檢查方法能否用在這類試件，並留下對結果的解讀。你想承接前者的檢驗與紀錄工作，或想多做方法評估與技術溝通？這個差別比兩個職稱都寫會用儀器更值得問。",
      "roleA": {
        "badgeTitle": "化學實驗室技術員",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "化學實驗室技術職",
        "keywords": "檢驗紀錄、樣品批號、異常通報"
      },
      "roleB": {
        "badgeTitle": "化學家",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "化學分析或方法開發職務",
        "keywords": "分析報告、方法驗證、適用範圍"
      },
      "interviewBoundaryTitle": "面談先把覆核責任問清楚",
      "interviewBoundaryQuestions": [
        "檢驗結果有疑義時，誰負責追批號，誰決定方法適用範圍？",
        "是接手已驗證的方法，還是會參與新試件的驗證與報告覆核？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IRC 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "同一份檢驗單怎麼跨組流轉",
      "summary": "一側備齊可查的批號紀錄，另一側回覆哪些結論有足夠依據。",
      "ariaLabel": "檢驗臺帳與方法覆核之間來回傳遞異常資料及範圍說明",
      "leftZoneTitle": "把試件和原始紀錄連起來",
      "leftSteps": [
        {
          "title": "登錄批號與類別",
          "detail": "核對收件資料與交辦檢驗項目。"
        },
        {
          "title": "標記原有附件",
          "detail": "留存檢驗單原始讀值、參考資料和儀器紀錄。"
        },
        {
          "title": "送交異常清單",
          "detail": "依單位流程指出需要覆核的紀錄及尚未取得的附件。"
        }
      ],
      "centerZoneTitle": "交接的不是口頭結論",
      "upperBridge": {
        "title": "回覆驗證範圍",
        "line1": "說明原方法或適用資料涵蓋到哪一類試件。",
        "line2": "將需要補驗證的項目列入待辦，交由具授權人員處理。"
      },
      "lowerBridge": {
        "title": "送出檢驗紀錄",
        "line1": "提供有疑慮的試件清單及原始檔索引。",
        "line2": "在清單上註明每份紀錄能確認的事。"
      },
      "rightZoneTitle": "檢查結果能支持什麼",
      "rightSteps": [
        {
          "title": "查閱方法版本",
          "detail": "比對方法採用的試件與條件。"
        },
        {
          "title": "複核資料解讀",
          "detail": "辨別結果本身的異常與記錄不全造成的疑義。"
        },
        {
          "title": "給出審查意見",
          "detail": "寫下可採用的結論、待補資料與適用限制。"
        }
      ]
    },
    "matrix": {
      "title": "實驗室職缺的工作內容對照",
      "summary": "先看紀錄、方法和覆核。其餘三列補充招募條件、工時和職涯轉換。\n\n職涯初期可用已核的委託單、方法適用範圍與待覆核清單分辨兩者。技術員查原件、版次和接班，化學人員判斷材料與方法的書面範圍是否需要再覆核。即使兩側同在實驗室，正式結果仍找適用的簽發人。求職可核每份文件在何時交、哪位訓練或覆核，和工時是否包括換班與記載。",
      "roleAColumn": "檢驗技術工作",
      "roleBColumn": "分析與方法工作",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "交付內容",
          "roleA": "可依批號查到的檢驗紀錄、異常通報和待補附件。",
          "roleB": "分析解釋、方法適用範圍說明或驗證設計。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "第一手資料",
          "roleA": "收件資訊、試件標示、檢驗臺帳及原始讀值。",
          "roleB": "方法文件、校正資料、參考試件紀錄與分析報告內容。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "共用工具",
          "roleA": "用實驗室資訊管理系統找回原始紀錄，附上異常通報。",
          "roleB": "利用同一系統定位資料，再以分析證據說明報告結論適用到哪裡。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "權限落點",
          "roleA": "檢查並通報異常。能否覆核他人紀錄，以單位授權為準。",
          "roleB": "能提出方法與分析建議，但對外報告的核准人另按制度確認。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "應徵時準備",
          "roleA": "帶一個不含內部資料的紀錄索引，示範怎麼讓別人循批號找到來源。",
          "roleB": "帶一份方法比較摘要，交代選擇依據與仍需追加驗證的條件。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作節奏",
          "roleA": "問來件集中時如何安排儀器時段，輪班交接會留下哪些欄位。",
          "roleB": "問職缺是否預留方法驗證時段，以及報告與跨部門說明的比重。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "職涯轉換",
          "roleA": "把檢驗經驗延伸到對照設計與結果說明。",
          "roleB": "轉入例行檢驗時，建議展示持續維持紀錄品質的做法。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "交班前出現一份批號不一致的檢驗單",
      "summary": "練習情境設定在材料檢驗單位，待發出的報告需要覆核。",
      "triggerLabel": "登錄與報告有落差：",
      "triggerBody": "兩份資料都找得到，所列批號不同，原始附件還不完整。",
      "triggerCaveat": "文件可以指出差異，實際原因仍須確認。",
      "rows": [
        {
          "stage": "留存待查內容",
          "roleLabel": "檢驗端",
          "tone": "roleA",
          "verifiedFacts": "收件單和報告草稿均已留存。",
          "openGaps": "尚無法確認是哪一筆登錄有誤。",
          "actionAndApproval": "標註有疑義的紀錄與附件，交請當班指定人員覆核。"
        },
        {
          "stage": "檢查採用條件",
          "roleLabel": "方法端",
          "tone": "roleB",
          "verifiedFacts": "驗證文件所列的試件類別可查。",
          "openGaps": "批號尚未釐清，暫無法確認本件適用性。",
          "actionAndApproval": "回覆目前能採用的結論範圍。報告發送由授權人員決定。"
        }
      ],
      "recoveryAcceptanceTitle": "可再交給下一班的紀錄",
      "recoveryAcceptanceCriteria": "交接列出原始位置、暫緩項目、待查附件及回覆窗口。",
      "defenseLayerNote": "同步保留原版本和異常註記，避免表單更新後查不到當時看見的兩份資料。"
    },
    "payAndCerts": {
      "title": "臺灣職類資料與單一職缺待遇",
      "summary": "化學家的統計參考是合併職類。比較兩份聘用條件時，另看實際職責與班別。",
      "salaryHeading": "勞動部兩張表分別列什麼？",
      "salaryBody": "勞動部職類別薪資調查表 3 中，「數理工程及地球科學研究人員」在工業及服務業的平均經常性薪資為新臺幣 76,607 元（114 年 7 月），113 年平均全年薪資所得為 111.6 萬元。表 15 限專業、科學及技術服務業，同職類分別為 76,900 元與 111.9 萬元。\n\n這兩列涵蓋多種研究人員，不能當單一化學家的行情。手邊也缺同口徑的化學實驗室技術員單職數字，職稱之間的薪資差無法從這兩張表求得。\n\n若同時看材料檢測、工廠品管和研究開發職缺，請把本薪、輪班加給、績效及年度給付分列，再查報告覆核或方法開發是否另有職等條件。",
      "certs": [
        {
          "name": "分析化學實驗的修課與訓練",
          "officialScope": "臺大化學系公布化學實驗與分析化學課程，實驗課程另外說明安全講習。",
          "workplaceBoundary": "修課可展示實驗紀錄與資料整理能力。儀器使用及資料發布仍取決於聘用實驗室的受訓和授權。",
          "verificationTips": "詢問實際使用的儀器、上手訓練與誰覆核數據，再準備可分享的紀錄。",
          "officialLinks": [
            {
              "label": "臺大化學系實驗課程",
              "href": "https://www.ch.ntu.edu.tw/laboratory-courses.html",
              "note": "核對課程及安全講習說明。"
            }
          ]
        },
        {
          "name": "分析方法的查證與確證",
          "officialScope": "全國認證基金會的技術文件說明分析方法查證與確證的考量，可用於理解方法管理工作。",
          "workplaceBoundary": "方法能否採用及檢驗報告能否發布，由實驗室的制度與授權主管判定。",
          "verificationTips": "面試時查自己須照既定方法工作、覆核異常，或負責證明新方法適用。",
          "officialLinks": [
            {
              "label": "全國認證基金會分析方法查證與確證",
              "href": "https://www.taftw.org.tw/report/2025/57/Chemical/",
              "note": "訓練及工作分工的技術參考。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "看聘用書時先釐清",
      "interviewChecklistQuestions": [
        {
          "label": "試用期與班別",
          "question": "需要帶訓多久、加給怎麼計，通過覆核後是否調整工作內容？"
        },
        {
          "label": "檢驗報告權限",
          "question": "什麼條件下可在內部報告簽名，對外報告由誰核准？"
        }
      ]
    },
    "checklist": {
      "title": "勾出你願意反覆做的任務",
      "summary": "各選一個技能和一項條件，帶著實例看職缺。",
      "skillsHeading": "能拿出來討論的作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "一張可重查的檢驗表",
          "summary": "成果能讓陌生人依批號找到來源，並看懂哪欄尚待查證。",
          "interviewQuestions": [
            "實驗室用哪份表單記錄來件異常？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleA",
          "label": "一張班別交接單",
          "summary": "能交代未結案事項、附件位置和接手人。",
          "interviewQuestions": [
            "有跨班排程時誰負責回覆送驗單位？"
          ]
        },
        {
          "id": "skill-3",
          "track": "roleB",
          "label": "一份方法範圍說明",
          "summary": "用兩個不同的試件類別解釋目前有證據可覆蓋到哪裡。",
          "interviewQuestions": [
            "新人需要整理驗證文件，還是要參與規劃比較？"
          ]
        }
      ],
      "conditionsHeading": "工時與溝通條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "班別與儀器排程",
          "summary": "評估是否能接受配合來件時間與儀器時段。",
          "interviewQuestions": [
            "遇到急件時，由誰排定先後順序？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "留時間說明結果",
          "summary": "確認任務是否同時要做資料解讀、會議與書面報告。",
          "interviewQuestions": [
            "方法問題尚待處理時，誰可以調整交件時間？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "試件資訊有誤時，異常通報與報告更正分別由誰接手？"
      ],
      "crossTrackNote": "看見職缺同時使用「檢驗」和「分析」時，請用日常交付物及覆核權限辨認真正分工。",
      "offlinePrintHint": "面談時帶一張任務清單，記下帶訓方式、實際班別和會接觸的紀錄。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：整理晚班待覆核清單",
      "summary": "選檢驗或分析一軌，用以下訓練資料完成一張交接便條。",
      "publicLinks": [
        {
          "label": "實驗室檢驗工作的職務資料",
          "href": "https://www.onetonline.org/link/summary/19-4031.00",
          "note": "連結供閱讀職務背景，解題資料都在下方。"
        }
      ],
      "factSummary": "工單 P12 共六筆。表單規定，參考組標紅時，同組試件一律暫緩。第 01、03、06 筆屬紅標 G1；第 02、04、05 筆屬已通過的 G2。G1 採方法 T4，驗證檔僅列紙板，第 06 筆登錄為塑膠片。G1 的設備紀錄未附。\n\n資料不得覆寫。檢驗員可註記暫緩；分析員可寫覆核意見；放行須由品管主管核准。\n\n模擬表只處理 P12 紙上紀錄。把受影響的編號列入暫緩表，註明報告版次和依據，保留舊紀錄。材料範圍的例外另立欄位，不能寫成儀器故障。回條留接件人、可追溯的原始檔索引及仍缺的資料。本題僅品管主管能核准報告放行；補到文件要再覆核，不能直接把暫緩改成完成。",
      "taskA": {
        "title": "檢驗員寫便條",
        "instruction": "清點須暫緩的筆數與編號，列待補附件、尚無法確認的事和放行權限。"
      },
      "taskB": {
        "title": "分析員回覆覆核意見",
        "instruction": "清點受影響記錄，指出哪個試件缺方法依據，並寫明原始資料與放行如何處理。"
      },
      "rubricTitle": "自查交接是否有依據",
      "rubricPassRule": "兩項共用標準和一項所選路線標準都須符合。",
      "rubricItems": [
        "共用：暫緩 01、03、06 共三筆，理由是屬於紅標組。",
        "共用：保留原紀錄，放行交由品管主管。",
        "檢驗路線：列 G1 設備紀錄缺項，原因保留待查。",
        "分析路線：辨認第 06 筆為塑膠片，超出 T4 文件所列範圍。"
      ],
      "sampleAnswerA": "依紅標規則暫緩 01、03、06，共三筆。保存原紀錄，補查 G1 的設備紀錄，先把原因留待覆核。須由品管主管核准才可放行。 轉件時可另記回覆時間、報告版次及收到的資料；尚未補齊的欄位保留待查。",
      "sampleAnswerB": "紅標 G1 的三筆 01、03、06 都先暫緩。第 06 筆是塑膠片，現有 T4 檔案只有紙板的適用證據。留下原紀錄及覆核意見，放行仍由品管主管核准。",
      "publicLinksHeading": "職務參考：",
      "factSummaryHeading": "晚班工單：",
      "sampleAnswerALabel": "檢驗員便條：",
      "sampleAnswerBLabel": "分析員意見：",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "從實驗室職缺找下一步",
      "summary": "照你還要確認的問題選一項工具。",
      "cards": [
        {
          "id": "compare",
          "badge": "換個方向",
          "meta": "職務比較",
          "tone": "neutral",
          "title": "看看品管和分析之外的路線",
          "description": "找一組相鄰職務，再對照它要交付的文件與審查責任。",
          "purposeHint": "正在比較幾個職缺時使用",
          "ctaLabel": "找另一組職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面談紀錄",
          "meta": "整理比較條件",
          "tone": "neutral",
          "title": "把輪班與覆核問題先記下來",
          "description": "將帶訓、檢驗單交接和報告核准人的問題整理成一張工作單。",
          "purposeHint": "適合拿去現場核對",
          "ctaLabel": "開啟面談工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣探索",
          "meta": "何倫活動",
          "tone": "roleA",
          "title": "比較自己偏好的實驗室活動",
          "description": "區分喜歡動手查資料、反覆整理紀錄或追問分析原因。",
          "purposeHint": "職涯方向還不清楚時參考",
          "ctaLabel": "查看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作模式",
          "meta": "排班與交件",
          "tone": "roleB",
          "title": "想想哪種工作節奏合適",
          "description": "把到件變動、獨立覆核及跨班交接和你的工作偏好一起看。",
          "purposeHint": "評估平常工作方式",
          "ctaLabel": "探索工作風格",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "回到單一職務檔案",
      "profileLinks": [
        {
          "label": "查化學實驗室技術員職務",
          "href": "/zh-TW/career/jobs/chemical-technicians"
        },
        {
          "label": "讀化學家工作檔案",
          "href": "/zh-TW/career/jobs/chemists"
        }
      ]
    },
    "faqs": [
      {
        "id": "distinction",
        "question": "兩個職缺都寫儀器分析，還能看出差別嗎？",
        "answer": "先看職缺最後交出去的是檢驗紀錄，還是方法說明。技術端把樣品、使用的儀器、原始檔與異常記錄對起來，讓下一位能查清當時發生什麼。方法端則要判斷一份結果能否回答原本的問題，尤其是樣品種類或用途已變更時。面談可以請對方描述一張去識別的交接單，說明由誰填寫、誰複核、誰核准對外使用。若職缺同時列出多種儀器，重點不是記住清單，而是看是否有參與方法比較、寫適用範圍和接受複核的機會。"
      },
      {
        "id": "salary",
        "question": "表 3 的月薪算是化學家的平均薪水嗎？",
        "answer": "表 3 的合併職類數字不能拆作兩個職務各自的成交價。看同縣市、班別與職等的聘書，先列本薪、保證發薪月數、加班或輪班津貼，再另列有條件的獎金。檢驗端可問獨立受理、交接複核與異常追蹤是否列入職等；分析端可問方法確認、適用性評估和報告複核是否算進升等。有些職缺的工作只有輸入結果、碰不到原始檔及複核回饋，就要想想半年後能交出什麼證明成長。固定給付先換成年額，再用同樣的排班情境試算交通、加班和津貼；未承諾的績效不要算進保底。"
      },
      {
        "id": "authorization",
        "question": "有化學相關學歷就能簽核對外報告嗎？",
        "answer": "化學相關學歷能幫你符合部分徵才條件，並不自動取得對外簽報告的權限。先看組織是做廠內品質判定、對外委託檢測，還是方法開發。對外出具結果時，除了個人訓練，還要看機構採用的認可制度、適用項目與實際授權。TAF 依 CNS 17025 說明，導入已確證的方法前，先查證本實驗室能否達到所需成效；非標準、自行開發、修改後或超出原適用範圍的方法，須依預期用途確證。若工作涉及特定受管制產品，再依適用制度逐件確認。可請面試方描述新人由帶訓到獨立接件的流程，再把填紀錄、複核及正式核准列成三欄，避免把持有學歷或訓練證明誤認為已可代表實驗室簽核。"
      },
      {
        "id": "move",
        "question": "做檢驗技術工作，之後可以往方法開發嗎？",
        "answer": "準備一份能回查的資料作品，再準備一份方法比較。第一份可用公開或模擬紀錄，展現如何將樣品及報告連到原始檔，並在版次矛盾時留下待複核項目。第二份用一個適用範圍清楚的問題，例如舊紀錄是否能支持另一種樣品對象。先說有哪些資料，再指出比較缺什麼、什麼條件下才能重看結論，不用把作品寫成實驗操作流程。技術經驗對方法端有價值的地方，是已能讓別人追到同一份證據；還要補的是如何說清楚結論只適用到哪裡。"
      },
      {
        "id": "automation",
        "question": "實驗室資訊管理系統能取代人工覆核嗎？",
        "answer": "實驗室資訊管理系統能把樣品、批次、版次和報告串起來，並提醒負責人處理欄位不一致。使用這些功能前，先確認提醒會指回哪一份原檔、是目前版還是舊版。系統沒有顯示附件，不能證明當時沒有檢驗；畫面只標完成，也不能證明方法適用。文字工具可整理待查清單，結果能不能支撐報告，仍要由具授權的複核人判斷。選職缺時可以看是否有資料追溯、覆核回饋及錯誤更正紀錄，再評估使用工具會學到哪些能力。"
      },
      {
        "id": "workplace",
        "question": "面談最值得先問哪個問題？",
        "answer": "委託檢測的讀者是要取得可追溯結果的人，因此交件時要確認檢驗事項及結果的適用範圍。工廠品管更靠近生產交接，跨班時需要把批次狀態和待複核項目寫清。研究或方法開發要多想一步，釐清評估問題與現有方法怎麼對應，必要時說明尚無法判定。這三種環境都可能用到同一類儀器，但對紀錄速度、溝通和分析耐心有不同要求。遇到一份同時標示品管及研發的職缺，問案子最後交給誰、由誰處理複核，比拿職稱直接分類準確。"
      },
      {
        "id": "workflow-fit",
        "question": "面試時怎麼問出每天的工作步調？",
        "answer": "請對方舉一次報告版次跟原始資料對不上的例子。不需要看真實案號，只問何時暫緩、哪個職位釐清影響範圍、交班後由誰接續。偏向生產支援的工作，可能要在每班交接時清楚留下待辦；偏向方法的工作，複核時程可能跨好幾天，要記得每次討論後哪些假設還沒成立。也可把加班、值班、教學時間與可參加的複核會議分開問。回答越能說出具體交付和權責，就越容易想像這份工作是否適合你。 也可以先用兩張職缺說明做練習。偏檢驗的職缺，試著找出交班窗口、登錄結果的人、能處理異常的人，並想像有一筆紀錄缺件時，誰會接到回報。偏方法的職缺，找出提議變更、比對既有證據及覆核適用範圍的分工。對同一筆資料，前者先確保可追溯，後者需要說明究竟能回答哪個問題。兩種責任可以分在兩位同仁身上，也可能由一位分析人員承接不同階段。尤其看新進人員是否有機會旁聽複核、閱讀已去識別的例件並收到修改意見。比起能否在履歷多列一台儀器，能說清楚報告原件、限制和承辦範圍更能證明已理解工作。"
      }
    ],
    "sourceGroups": [
      {
        "id": "taiwan-pay",
        "title": "臺灣職類薪資調查原表",
        "links": [
          {
            "label": "表 3｜工業及服務業分職類",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "查數理工程及地球科學研究人員，月薪與全年所得分欄。"
          },
          {
            "label": "表 15｜專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "屬於特定產業別，與跨業彙總不可互代。"
          }
        ]
      },
      {
        "id": "role-records",
        "title": "職務與興趣參考",
        "links": [
          {
            "label": "全國認證基金會：分析方法的查證與確證",
            "href": "https://www.taftw.org.tw/report/2025/57/Chemical/",
            "note": "引述 CNS 17025 第 7.2.1.5 與 7.2.2.1，支撐兩種方法證據的區別。"
          },
          {
            "label": "檢驗技術員任務 19-4031.00",
            "href": "https://www.onetonline.org/link/summary/19-4031.00",
            "note": "美國職務資料，用於對照工作內容。"
          },
          {
            "label": "化學家工作與興趣 19-2031.00",
            "href": "https://www.onetonline.org/link/summary/19-2031.00",
            "note": "查分析、研發和文件任務，不作臺灣入行資格證據。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "computer-network-support-specialists-vs-database-administrators",
    "locale": "zh",
    "title": "网络技术支持专员 vs 数据库管理员：查询超时先查哪一段？",
    "description": "从网点报障、应用请求到数据库恢复证据，判断两类 IT 岗位各自交付什么，求职时怎么核工资和变更权限。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一间会议室的电脑进不了系统，工单却写成全公司断网。网络支持专员先界定受影响的终端和应用。数据库管理员查相应请求有没有到库、现有证据能否支持恢复判断。喜欢和用户核实范围、协调多地点服务，可以先看网络支持岗。想对数据库运行和恢复证据负责，可以看 DBA 岗。",
      "roleA": {
        "badgeTitle": "网络技术支持专员",
        "riasecLabel": "霍兰德 前三维 CIR",
        "aliases": "计算机网络支持、网络支持岗",
        "keywords": "影响范围、工单、交接"
      },
      "roleB": {
        "badgeTitle": "数据库管理员",
        "riasecLabel": "霍兰德 前三维 CIE · 档案码 CI",
        "aliases": "DBA、数据库运维",
        "keywords": "运行记录、恢复验证、变更审批"
      },
      "interviewBoundaryTitle": "面试核对工单与生产权限",
      "interviewBoundaryQuestions": [
        "谁负责向报障方更新恢复进度？",
        "上线窗口内，数据库变更和恢复方案分别由谁批准？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CIR 与 CI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "让报障工单和数据库日志用同一时钟",
      "summary": "同一错误提示可能来自不同环节，先对齐服务名、地点和时段。",
      "ariaLabel": "网络工单、公共时序和数据库观察组成两次证据交接",
      "leftZoneTitle": "网络侧梳理影响",
      "leftSteps": [
        {
          "title": "明确报障对象",
          "detail": "记录用户看到的错误、地点和开始时间。"
        },
        {
          "title": "拆分终端组",
          "detail": "区分已证实受影响的终端与仍需询问的对象。"
        },
        {
          "title": "路由工单",
          "detail": "将现有证据交服务负责人，约定何时更新。"
        }
      ],
      "centerZoneTitle": "两边拼接的位置",
      "upperBridge": {
        "title": "带范围的数据库回应",
        "line1": "说明查到的时段和请求，标出日志覆盖缺口。",
        "line2": "涉及生产变更时注明批准角色。"
      },
      "lowerBridge": {
        "title": "带时间的现场记录",
        "line1": "提交站点、终端范围、服务名和时区。",
        "line2": "推测原因单独列出。"
      },
      "rightZoneTitle": "数据库侧核运行与恢复",
      "rightSteps": [
        {
          "title": "核工单时间",
          "detail": "按服务与分钟窗口定位已有监控。"
        },
        {
          "title": "区分可见信号",
          "detail": "记录请求是否出现、等待信号是否可见。"
        },
        {
          "title": "写恢复边界",
          "detail": "交接已验证恢复点及仍待应用确认的影响。"
        }
      ]
    },
    "matrix": {
      "title": "两份岗位描述读哪几个动词",
      "summary": "前四行看分工，展开可查值班、入行作品和转岗。\n\n网络支持和数据库管理都可能收到服务变慢的消息，但最先该查的层不同。网络侧要明确地点、人员、涉及的服务、时间和收到的真实现象。数据库侧核共享服务是否做了独立检查、结果覆盖请求中的哪一部分、可提供给复核者哪些记录。不将一个显示正常的监控或一句“大家都很慢”直接等同定位。\n\n一次交接应能让别的团队理解什么时候看见了什么。服务台可提交受影响分店、用户与任务类别、观察时间和某项可重新核对的原记录；数据库端可提交检查标识、环境或覆盖、时间和仍缺的证据。预约或变更计划由值班负责人按规则批准。工作样例只要求读通报，不用实际账号或探测真实服务。\n\n找工作可问使用者、分店或客户的工单如何升级，一条通用留言是否会被当成事故判断。支持岗可从现场的例外、授权、硬件和业务联络发展到协调复杂问题；数据库管理从变更复核、备份与回读证据走到维护责任。若当前岗位只派单或抄监控，问带教时能否查看真实问题怎样结案。\n\n有记录时间就能把现场与系统信息放进一张对照。使用者记录有提出时间、实际重现及服务路径，基础设施记录可有资源状态、覆盖和授权发布人。现场在外地、时间区间或账号不一致时，先保留差异，不猜是哪个组件造成的。证据充分前，给客户回复只能说受理、当前已知范围和下一步。\n\n安排职业转换可用两张自己写的纸面工单。第一张让技术负责人知道影响人数、哪种工作不能继续、哪些记录仍不全。第二张让服务拥有者理解当前可知的状态、已核版本和具备批准权的人。阈值可以用于内部组织决定，不凭工具名称设作全球默认。两个角色负责闭环证据，会解释无法得出的结论。\n\n待遇比较要看支持工时、现场访问、值班已支付与数据系统责任是否出自同一岗位。一份工作可能含白天支持、出差与现场使用，另一份可能含书面时段的维护值守和文档。把基础工资、保证时数、额外应答、认证帮付和交通分开。同城同级比较时，核这份岗位是否能提出变更、回查结果和获得导师反馈。\n\n使用相同工单工具也不改变业务权责。客户支持要确保回件只讲能证实的范围，数据库管理要确保版本、历史记录和变更审批对齐。如果自己已获得同一个系统入口，仍需确认只读、受理、提交和批准分别有哪些人。入门作品可复用模拟场景，不能把可以登录与负责生产同写。\n\n谈工作节奏，问计划内工作、计划维护和紧急事件各引用哪份排班或书面分工。网络方向有到站、带教和过渡支持的不同安排；数据库方向可能被要求配合多系统、夜间窗口或外部方。不能用范围更大的标题把实际工作都算进去。在面谈问有没有机会持有一份明确归属的交件，而不是只预设会跟进。\n\n看故障是用户提交、门店受理、内部诊断或跨团队恢复。服务台可问用户旧的网络名称是否还显示、使用地点和哪些请求受影响，只使用已有记录，不进行真实联线。数据库侧可问某次健康检查代表哪个实例、是由哪份记录核过，以及查不到表项能否与另一个来源对照。把查证建议与有权限的后续动作分开。\n\n用刚入职的工作目标核待遇。支持岗位可能需要帮用户说明现状、接工单和跟外部供应，数据库岗位可能要解释记录、申请值班审核和保证交接。企业同时要求设备访问和数据服务时，书面职责有无明确每段允许操作、只读和通知权限，在薪酬中区分关联的加班及培训。\n\n如果要评估回复有没有用，请离线读一个数据来源、时间和描述都清楚的答复。用户影响能否转给数据库负责人核，服务端的回件会不会让门店知道还需要补什么。这样的核对能区分负责解释清楚与有资格批准变更，对谈真实职等比岗位名称更直接。",
      "roleAColumn": "办公网络支援",
      "roleBColumn": "数据库运行管理",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "首要产出",
          "roleA": "可分派的工单，写出影响用户、站点和服务范围。",
          "roleB": "当前数据库状态、恢复证据和变更风险说明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "打交道的资料",
          "roleA": "故障工单、用户观察、服务目录和站点记录。",
          "roleB": "数据库事件、运行监控、备份及恢复演练结果。 PostgreSQL 环境可核看 WAL（预写日志）支持的已验证恢复点，以及报告中的恢复耗时。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "证据与假设",
          "roleA": "记录不同地点能否复现，避免把个别用户的说法写成全网事实。",
          "roleB": "说明日志覆盖到哪段，不把缺少记录写成请求一定没到。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "正式批准",
          "roleA": "按值班职责分派、联络站点、同步工单。",
          "roleB": "可提出恢复或变更建议，生产批准范围由单位安排。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "值班摩擦",
          "roleA": "核实覆盖多少地点、是否跨时区和何时换班。",
          "roleB": "核实告警是否同组处理、恢复需否和应用团队共同验证。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "入行作品",
          "roleA": "写一份区分已确认与待确认范围的支持工单。",
          "roleB": "用教学记录解释恢复点与业务确认如何对应。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "技能迁移",
          "roleA": "积累时序和故障沟通，在转 DBA 前补运行与恢复知识。",
          "roleB": "用数据库证据归档能力支撑网络方向，再练多点影响范围的判断。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "只报一家门店，服务台如何开单",
      "summary": "用一场纸面演练，看两份记录如何汇到负责协调的值班人。",
      "triggerLabel": "同一个库存服务，两处反馈：",
      "triggerBody": "北店反馈超时，南店能完成查询，平台状态灯未告警。",
      "triggerCaveat": "南店正常说明同一时段至少有一处可用，不能据此排除北店所经路径或数据库环节。",
      "rows": [
        {
          "stage": "把范围问实",
          "roleLabel": "网络支持台",
          "tone": "roleA",
          "verifiedFacts": "北店的报障有可核时间，南店提供正常回报。",
          "openGaps": "其他门店与终端组尚未核实。",
          "actionAndApproval": "按工单范围联系服务方，补报障来源和时钟。"
        },
        {
          "stage": "把观察写清",
          "roleLabel": "数据库值班",
          "tone": "roleB",
          "verifiedFacts": "平台健康检查通过。",
          "openGaps": "尚无证据表明北店请求是否出现在完整服务日志。",
          "actionAndApproval": "保留两个观测结论，提取需向应用侧核对的证据，由值班负责人审批生产调整。"
        }
      ],
      "recoveryAcceptanceTitle": "交回值班班组",
      "recoveryAcceptanceCriteria": "两岗共同确认当前范围、未核内容、工单责任人和下回更新时间。",
      "defenseLayerNote": "服务可用检查和某次查询是否成功是两个问题，交接记录应分别保留。"
    },
    "payAndCerts": {
      "title": "大陆行业工资与岗位入职要求",
      "summary": "行业工资只有在用工单位主要业务与门类匹配时才有参考价值。",
      "salaryHeading": "两岗共用一套行业年均背景",
      "salaryBody": "国家统计局 2025 年城镇单位工资表 2、表 5 中，信息传输、软件和信息技术服务业的非私营单位税前年均工资为 248,752 元，私营单位为 128,166 元。\n\n两岗引用同一行业背景。单位还可能是零售、金融或教育机构，不能把资讯服务业均值当成其内部 IT 职位的工资，更不能用它计算两岗差额。\n\n西安中软国际 2026 年 2 月曾给 DBA 运维工程师样本标注月薪 9,000–20,000 元。这个样本只说明一份历史报价。实际对比时核对值班费、夜间响应、合同主体和工作地。",
      "certs": [
        {
          "name": "网络支持的入门训练",
          "officialScope": "Cisco CCST Networking 的厂商培训面向网络支持及初级服务台，覆盖入门网络概念与基础支持任务。",
          "workplaceBoundary": "可以作为学习凭证。网络变更、系统访问和对外故障说明由用人单位按职责授权。",
          "verificationTips": "先问负责工单记录、设备维护还是变更审批，以便准备相应的纸面交接样例。",
          "officialLinks": [
            {
              "label": "Cisco CCST Networking 课程",
              "href": "https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/ccst-networking.html",
              "note": "见网络支持的课程和适用对象。"
            }
          ]
        },
        {
          "name": "数据库系统工程师考试范围",
          "officialScope": "湖南省工信厅公布的数据库系统工程师考试说明覆盖数据库及数据仓库的设计、运行和维护。",
          "workplaceBoundary": "考试结果可表示学习范围。恢复目标、数据访问和环境变更仍须由企业批准。",
          "verificationTips": "问实际维护哪类数据库、如何复核恢复报告，以及谁对业务恢复时间作确认。",
          "officialLinks": [
            {
              "label": "湖南省工信厅数据库系统工程师考试说明",
              "href": "https://gxt.hunan.gov.cn/gxt/rkb/zgjs11/zgjs22/202202/t20220210_22479870.html",
              "note": "见考试目的和技能范围。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "用工与权限写进面试记录",
      "interviewChecklistQuestions": [
        {
          "label": "开始独立值班",
          "question": "试用期哪些工单需要导师或值班负责人共同处理？"
        },
        {
          "label": "合同与待遇",
          "question": "生产值班的津贴、调休和响应时限分别由哪份书面约定规定？"
        }
      ]
    },
    "checklist": {
      "title": "选出更想接手的那份工单",
      "summary": "根据真实的报告和工作条件选择，暂时不用按能力高低给自己评分。",
      "skillsHeading": "准备给用人方看的材料",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "范围清单",
          "summary": "标出两类用户表现相同的服务和一类尚未核实的终端。",
          "interviewQuestions": [
            "当前服务台用什么字段记录受影响地点？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "恢复交接",
          "summary": "用教学备份记录说明已经证实到哪个时点。",
          "interviewQuestions": [
            "恢复演练结果由数据库组还是应用组验收？"
          ]
        }
      ],
      "conditionsHeading": "核对用工条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "跨点覆盖",
          "summary": "考虑被多个网点同时联系时是否乐于先确认优先级。",
          "interviewQuestions": [
            "不同城市的网点如何交接下班前的未结工单？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "夜间值班",
          "summary": "确认是否持有生产审批权限或只负责准备证据。",
          "interviewQuestions": [
            "出了工作时间，变更审批链有没有单独安排？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "谁接受下一班的交接，用户更新由哪一方负责？"
      ],
      "crossTrackNote": "两岗都写运行记录。工作分界取决于你需要证实的是受影响范围，还是数据库运行和恢复结果。",
      "offlinePrintHint": "将一个你曾参与的工单拆成观察、移交和批准三行，带去核职责。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：一张超时工单",
      "summary": "任选一轨，只读下列教学记录，写给下一班。",
      "publicLinks": [
        {
          "label": "网络队列岗位任务参考",
          "href": "https://www.onetonline.org/link/summary/15-1231.00#Tasks",
          "note": "只供查职责背景，作答材料如下。"
        }
      ],
      "factSummary": "工单 N8：10:00–10:05 北店有 12 笔库存查询，3 笔超时；南店 8 笔均完成。10:02 数据库健康检查通过。附件是同一时段的服务日志节选，仅列南店。\n\n两岗可写复核建议，生产变更只能由值班负责人批准。\n\n两张回件都注明工单 N8、10:00–10:05 与库存查询。现场回件只写真正看见的门店及时间，数据库回件分别列可见健康项、已有日志覆盖和缺失时段。均使用本次纸面资料，不连接实际服务。把状态写为已见或待补，不能填确认故障。",
      "taskA": {
        "title": "网络侧交接",
        "instruction": "写明受影响对象和超时比例，保留未确认的原因，提出一项待补证据并注明批准人。"
      },
      "taskB": {
        "title": "数据库侧交接",
        "instruction": "列比例，说明健康检查和日志节选各自的限制，提出待补材料和批准人。"
      },
      "rubricTitle": "核对两项共同要求和本轨一项",
      "rubricPassRule": "满足三项共用标准及本轨一项，共四项。",
      "rubricItems": [
        "共用：正确计算北店超时占比。",
        "共用：原因待查，生产变更由值班负责人批准。",
        "共用：写工单号及给定时间。",
        "网络侧：提出同一服务、同一时段的北店终端观测。",
        "数据库侧：要求可对应北店请求的完整服务记录。"
      ],
      "sampleAnswerA": "N8｜10:00–10:05。北店 3/12，即 25%。原因待核，需补同时段北店终端对该服务的观察。生产变更交值班负责人批准。 回件 N8 保留现场按门店记录的 12 次尝试和 3 次超时，不把南店成功当成北店成功。",
      "sampleAnswerB": "N8｜10:00–10:05。北店占比为 25%（3 次超时，12 次尝试）。健康检查通过不代表北店查得成，节选也不能判定请求没到。请求补同一时段可定位北店请求的完整记录；值班负责人批准生产变更。当前节选仅列南店，超时原因待查。 将状态检查和业务查询分栏，不以无北店条目当请求不存在。",
      "publicLinksHeading": "岗位参考：",
      "factSummaryHeading": "超时工单：",
      "sampleAnswerALabel": "网络交接示例：",
      "sampleAnswerBLabel": "数据库交接示例：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "把运行岗位逐项比清",
      "summary": "根据下一场面试还需要解决的问题选一个入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "进一步对比",
          "meta": "相邻 IT 岗",
          "tone": "neutral",
          "title": "再找一种系统支持岗位",
          "description": "比较应用支持、网络支援和数据运维分别负责的对象。",
          "purposeHint": "适合暂未定方向",
          "ctaLabel": "继续看相邻岗位",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记录问题",
          "meta": "值班条款",
          "tone": "neutral",
          "title": "写下工单与审批分工",
          "description": "把设备范围、班表和变更审批问题存下来。",
          "purposeHint": "用于下次和招聘方核实",
          "ctaLabel": "保存值班问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣选择",
          "meta": "偏好哪种记录",
          "tone": "roleA",
          "title": "比较自己偏好的技术活动",
          "description": "分别想想影响范围确认、运行记录解读及交接沟通。",
          "purposeHint": "没有类似工作经历时先看",
          "ctaLabel": "看看偏好的运维任务",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作风格",
          "meta": "处理多方节奏",
          "tone": "roleB",
          "title": "衡量自己喜欢的值班协作",
          "description": "从交班、排队和突发响应考虑工作方式。",
          "purposeHint": "适合已有几份岗位描述",
          "ctaLabel": "查看自己的应对风格",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "阅读两个岗位档案",
      "profileLinks": [
        {
          "label": "网络技术支持方向档案",
          "href": "/zh/career/jobs/computer-network-support-specialists"
        },
        {
          "label": "数据库管理方向档案",
          "href": "/zh/career/jobs/database-administrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "scope",
        "question": "网络支持和 DBA 遇到超时怎么分工？",
        "answer": "一方确认哪些地点和用户受影响并转交工单，另一方解释数据库侧观测与恢复依据。一个团队可能兼做，需看实际交接。"
      },
      {
        "id": "pay",
        "question": "同一个行业表能算出两个岗位的年薪差吗？",
        "answer": "不能由行业均值算岗位差。把同城市、职级的固定薪、待命津贴和实际响应补偿按同一月计。只负责转派工单与负责验证恢复是两种职责，比较时核后者是否写进岗位等级及值班条款。\n\n待命有固定保底才列入保证收入，实际出勤、跨时区响应和夜间变更另按规则折价。看是只接单转单，还是能在授权范围内对工单复验并留下记录。"
      },
      {
        "id": "entry",
        "question": "刚入行适合展示什么作品？",
        "answer": "网络岗可展示报障范围和时序清楚的工单，数据库岗可用教学记录展示恢复证据及异常说明。"
      },
      {
        "id": "authority",
        "question": "会调数据库就能批准生产变更吗？",
        "answer": "技术能力与批准权限分开。值班流程要核对执行人、授权人及业务复核人。"
      },
      {
        "id": "software",
        "question": "自动化能替两岗给故障归因吗？",
        "answer": "工单系统可以归并报警，监控平台可以按时间筛选日志。人员核对覆盖范围和相互矛盾的记录后，才能形成有依据的解释。 DBA 可用恢复记录核已验证时点和耗时。网点支持侧先确认同一服务、时段和用户范围。"
      },
      {
        "id": "schedule",
        "question": "值班安排该问哪两件事？",
        "answer": "先问需要覆盖哪些地点或系统，再问工作时间之外的响应期限及计薪方式。"
      }
    ],
    "sourceGroups": [
      {
        "id": "mainland",
        "title": "大陆行业表与具名样本",
        "links": [
          {
            "label": "城镇单位工资统计表 2／5",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "信息传输、软件和信息技术服务业按单位所有制分列。"
          },
          {
            "label": "西安 DBA 运维历史用工样本",
            "href": "https://www.qxwq.org.cn/index.php/work/position/show/28373",
            "note": "只证明该样本当时的职责与报价。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "职业活动对照",
        "links": [
          {
            "label": "网点网络支持任务清单",
            "href": "https://www.onetonline.org/link/summary/15-1231.00#Tasks",
            "note": "美国职业任务跨参照。"
          },
          {
            "label": "数据库管理责任索引",
            "href": "https://www.onetonline.org/link/summary/15-1242.00#Tasks",
            "note": "对照运行、恢复和相关记录。"
          }
        ]
      },
      {
        "id": "recovery-records",
        "title": "数据库恢复资料",
        "links": [
          {
            "label": "PostgreSQL 恢复点说明",
            "href": "https://www.postgresql.org/docs/current/continuous-archiving.html",
            "note": "用于理解恢复记录的口径。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "computer-network-support-specialists-vs-database-administrators",
    "locale": "en",
    "title": "Network Support vs. Database Administration: Who Owns the Timeout?",
    "description": "Compare two IT careers by what they hand off during an outage, who owns database recovery and how national employee wages differ.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The inventory screen times out at one branch. Network support defines which sites and users are affected and whether the service can be reached. A DBA checks what reached the database and what recovery the evidence supports. If you like pinning down the customer-side impact, consider network support. If you want responsibility for database availability and recoverability, consider DBA roles.",
      "roleA": {
        "badgeTitle": "Computer network support specialist",
        "riasecLabel": "Holland top 3 CIR",
        "aliases": "Network support specialist",
        "keywords": "Service tickets, affected endpoints, site coverage"
      },
      "roleB": {
        "badgeTitle": "Database administrators",
        "riasecLabel": "Holland top 3 CIE · profile code CI",
        "aliases": "Database administrator (DBA)",
        "keywords": "Database availability, recovery evidence, change review"
      },
      "interviewBoundaryTitle": "Questions to ask about on-call work",
      "interviewBoundaryQuestions": [
        "Who owns the first update when more than one site is affected?",
        "Who can authorize a change to the production database?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CIR and CI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "A single clock for two support teams",
      "summary": "Compare observations from the same time window before handing the incident to the next owner.",
      "ariaLabel": "Network support scope checks meet database review through two handoffs",
      "leftZoneTitle": "Describe the reach of the problem",
      "leftSteps": [
        {
          "title": "Capture the symptom",
          "detail": "Write down the service, site and timestamp as reported."
        },
        {
          "title": "Separate affected groups",
          "detail": "Compare affected and unaffected sites or endpoint groups."
        },
        {
          "title": "Send the scope",
          "detail": "Record the known impact and the next update time."
        }
      ],
      "centerZoneTitle": "Where the records meet",
      "upperBridge": {
        "title": "Return the service finding",
        "line1": "State whether records show the transaction in the window reviewed.",
        "line2": "Flag missing coverage and confirm who owns the next update."
      },
      "lowerBridge": {
        "title": "Pass the timestamped evidence",
        "line1": "Send site IDs, time zone and affected service.",
        "line2": "Make clear which entries were independently confirmed."
      },
      "rightZoneTitle": "Establish the database-side evidence",
      "rightSteps": [
        {
          "title": "Match the window",
          "detail": "Open monitoring records for the service and time in the ticket."
        },
        {
          "title": "Check what is supported",
          "detail": "Differentiate a passing health check from evidence that the affected request reached the service."
        },
        {
          "title": "State the recovery boundary",
          "detail": "Record the verified recovery point and who owns any approval to proceed."
        }
      ]
    },
    "matrix": {
      "title": "The two jobs share an incident and own different outputs",
      "summary": "Open the last three rows for preparation, on-call expectations and mobility.\n\nStart with a complaint about a service many sites share. Network support can ask what the user was doing, who is affected, when it was observed and whether there is a site-specific record. A database administrator can read the coverage and timing of a check and note whether the limited information can be linked to an affected request. The first note describes experienced impact, while the second describes what can be said about one system. Neither note establishes the source of an incident on its own.\n\nBuild a paper portfolio that would help an incident lead make a legitimate decision. One record should explain a branch’s scope, the type of requests and what evidence belongs to the users. The other should explain which system was checked, the relevant time basis, the scope of records available for use and what still needs a responsible reviewer. Where the logs do not agree or one side lacks data, record both. An analyst with a production account does not gain change authority merely by reading the report.\n\nLook at what a job is expected to learn after a first report. A network support staff member may learn to coordinate users, service owners and vendors when an issue moves beyond one device or location. A database administrator may learn to explain data service ownership, version evidence, operational checks and ownership of a release. Some teams combine these responsibilities. Ask which record you are expected to produce, how it gets reviewed and whether you can see final results. Hiring language about supporting a large platform does not show the individual’s scope.\n\nWork hours can look similar in broad job families. Get the actual coverage model, responsibilities, paid on-call periods and whether a new hire can join supported review. A support role may include desk contact and travel, while a database role may require documented maintenance or planned after-hours work. Verify which time is guaranteed, which work is discretionary and what the company pays for training and equipment. A posting that only routes tickets or copies alert text is a different learning opportunity from one that gives responsibility for an authorized follow-up.\n\nTo change tracks, identify what transfers. Request triage, exact timing, impact reporting and referral are valuable at both desks. For database administration, add documentation of version and authorization, evidence preservation and the distinction between a service health check and a user transaction. For support, add practice communicating site scope and recording who was affected without publishing credentials or private client details. A paper problem can demonstrate these skills without accessing an external service or walking through a real vulnerability.\n\nAsk two employers to describe the response to a report from one location. Check whether staff can work with only approved records, call the right owner and protect evidence. In one job you could write the user impact summary and preserve the request. In another you could read a scoped service record and explain what the result does not show. The assigned lead may decide whether to change production. Ask which pay grade includes that responsibility and how the organization provides supervision and feedback.\n\nSeparate progress from severity. If a ticket has several estimates of impact, report the one supported by the current observation and keep the reported discrepancies. If a change is proposed, the review can check business risk, permission and recording even before anything changes. Retain the time of each confirmation so a new shift can tell what is already approved. A fixed role comparison can help someone decide whether they want more user-facing coordination or more evidence responsibility within a data service.\n\nFor a comparison, ask whether a new support worker sees the original user record or only a central queue. The user record can keep site, activity and time visible; the central status can show that a test passed in its own scope. The database administrator should identify which parts of a problem can be read from system evidence. The support worker can identify who still cannot do their work. Ask for separate acceptance criteria before assuming one position owns both.\n\nUse the written job to compare a help desk, a managed service provider and a dedicated database team. Check site travel, hours promised and who verifies an open issue from one shift to the next. A screening credential can demonstrate preparation; employer approval decides permitted records and changes. Check what parts of a portfolio can be shared.",
      "roleAColumn": "Network scope and routing",
      "roleBColumn": "Database service and recovery",
      "expandButtonLabel": "Show 3 more: Preparation, On-call burden, Moving across",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "First deliverable",
          "roleA": "An affected-site list and a clear statement of the symptom.",
          "roleB": "A database-side observation with timestamps and coverage limits.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Records to read",
          "roleA": "Help desk tickets, endpoint or site observations and the service inventory.",
          "roleB": "Service monitoring, database events and recovery or change records. In a PostgreSQL environment, the write-ahead log (WAL) and restore records can support a comparison with recovery point and time objectives.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Handoff to peers",
          "roleA": "Identify the affected segments and supply a time window the receiving team can check.",
          "roleB": "Return what the service records can establish and whether a known-good recovery point exists.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "Route the case and update the user-facing ticket under the local policy.",
          "roleB": "Propose response steps within role access. Authorized change owners retain approval.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Preparation",
          "roleA": "Demonstrate how you separate an isolated endpoint claim from a wider outage.",
          "roleB": "Show that you can read service events, explain a recovery record and separate symptoms from causes.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "On-call burden",
          "roleA": "Ask how multiple sites share a queue and who can reassign cases.",
          "roleB": "Ask how the team divides alerts and review shifts, including change windows.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Moving across",
          "roleA": "The incident timeline transfers; add data recovery and maintenance literacy.",
          "roleB": "Database event review transfers; practice handling evidence from several sites.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One retail branch reports inventory timeouts",
      "summary": "An incident coordinator needs a shared account of the issue before promising a resolution.",
      "triggerLabel": "Same symptom, uncertain boundary: ",
      "triggerBody": "A branch cannot complete an inventory lookup while staff at another site can.",
      "triggerCaveat": "The report narrows the scope. A site issue and a database issue remain possibilities.",
      "rows": [
        {
          "stage": "Check the reported reach",
          "roleLabel": "Network desk",
          "tone": "roleA",
          "verifiedFacts": "The ticket lists an affected branch and an unaffected site.",
          "openGaps": "Other devices in the branch have not been checked.",
          "actionAndApproval": "Record the confirmed scope and route the service and time window to the DBA."
        },
        {
          "stage": "Compare service records",
          "roleLabel": "Database desk",
          "tone": "roleB",
          "verifiedFacts": "A health check passed during the window.",
          "openGaps": "It does not establish whether this user's request arrived.",
          "actionAndApproval": "Report what was observed, request missing correlation evidence and keep any change with the designated approver."
        }
      ],
      "recoveryAcceptanceTitle": "When the teams can hand back",
      "recoveryAcceptanceCriteria": "Both sides agree on the affected service, window, scope and next evidence owner.",
      "defenseLayerNote": "A green status is evidence about what the check covered. Keep it separate from the customer's reported result."
    },
    "payAndCerts": {
      "title": "U.S. employee pay and entry routes",
      "summary": "The national median gap spans two single occupational categories. Local offers can depend on scope and response hours.",
      "salaryHeading": "National and separate state estimates",
      "salaryBody": "In May 2025 U.S. BLS OEWS, national median annual pay was $76,220 for network support specialists (15-1231) and $104,620 for DBAs (15-1242). The difference was $28,400. These dollar figures describe wage-and-salary jobs covered by the survey, excluding self-employment, employer benefits and nonproduction bonuses. National annual wage estimates in order P10, P25, P50, P75 and P90. Network support specialists: $47,120, $58,240, $76,220, $98,750, $127,780. Database administrators: $60,230, $79,610, $104,620, $135,460, $163,320.\n\nTexas network support ($66,780) and California DBA ($113,060) are separate state medians from the same survey. They cannot tell you what either job pays in the other state or what the difference is within one labor market.\n\nCompare the advertised pay with the required training, on-call frequency and approval duties. The advertised salary and the scheduled hours are more relevant to an individual offer than the national median alone.",
      "certs": [
        {
          "name": "Typical preparation",
          "officialScope": "O*NET Job Zone describes preparation for network support. The BLS occupational handbook describes a bachelor's degree in computing or a related field as typical for a DBA.",
          "workplaceBoundary": "These sources describe entry patterns. An employer's training, certification or production access requirements belong to the specific job.",
          "verificationTips": "Ask what substitutes for a degree or certification and how readiness is demonstrated.",
          "officialLinks": [
            {
              "label": "Network support preparation zone",
              "href": "https://www.onetonline.org/link/summary/15-1231.00#JobZone",
              "note": "See Job Zone and its explanation."
            },
            {
              "label": "BLS training and education for database occupations",
              "href": "https://www.bls.gov/ooh/computer-and-information-technology/database-administrators.htm#tab-4",
              "note": "See the education section and distinguish administrator from architect duties."
            }
          ]
        },
        {
          "name": "Azure Database Administrator Associate",
          "officialScope": "Microsoft’s DP-300 credential is specific to administering Azure SQL solutions and related SQL Server work.",
          "workplaceBoundary": "The certification is a product-specific signal. The employer assigns backup verification, restoration authority and who may approve a change window.",
          "verificationTips": "Check the engine named in the job notice and which validation records you would actually own.",
          "officialLinks": [
            {
              "label": "Microsoft Azure Database Administrator Associate",
              "href": "https://learn.microsoft.com/en-us/credentials/certifications/azure-database-administrator-associate/",
              "note": "See the scope and exam information."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Offer questions for support and operations",
      "interviewChecklistQuestions": [
        {
          "label": "Call schedule",
          "question": "How many sites or data services are assigned to one person on a shift?"
        },
        {
          "label": "Access before promotion",
          "question": "How does the team document who may approve a production change?"
        }
      ]
    },
    "checklist": {
      "title": "Which evidence would you rather own?",
      "summary": "Bring an incident note or a recovery summary to a conversation about the role.",
      "skillsHeading": "Proof of skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Summarize the reach of a ticket",
          "summary": "Show known affected groups, unaffected groups and those still unverified.",
          "interviewQuestions": [
            "Which ticket fields are mandatory before another team accepts an incident?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read a recovery record",
          "summary": "Describe a demonstrated point of recovery without promising an untested outcome.",
          "interviewQuestions": [
            "Does a new DBA review restore evidence before going on call?"
          ]
        }
      ],
      "conditionsHeading": "Check after-hours expectations",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Support across locations",
          "summary": "Consider time zones and who hands over open incidents.",
          "interviewQuestions": [
            "How do branches reach help outside local business hours?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Review inside a change window",
          "summary": "Ask how the team protects time for restoration checks.",
          "interviewQuestions": [
            "Who represents the application side when recovery is verified?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who is responsible for the next user update when two teams share a ticket?"
      ],
      "crossTrackNote": "A single monitoring dashboard can serve both tracks. The difference is what each team must establish before clearing its part.",
      "offlinePrintHint": "Record one unanswered question next to each work sample so an interviewer can clarify the boundary."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute exercise: write the second shift's handoff",
      "summary": "Pick a desk. Use only this training record and make a short note the next shift can use.",
      "publicLinks": [
        {
          "label": "Background on network support duties",
          "href": "https://www.onetonline.org/link/summary/15-1231.00#Tasks",
          "note": "Optional context. The packet below is sufficient for the exercise."
        }
      ],
      "factSummary": "Help desk packet M4. Between 09:05 and 09:10 Central time, the East branch sent eight inventory lookups and logged five timeouts. West logged zero timeouts in six lookups. At 09:06 the shared database check passed. From 09:05 to 09:10 the supplied database extract includes West entries only. The extract is labeled partial.\n\nNeither desk may approve a production change. The incident lead decides whether to authorize one.\n\nUse only the paper extract. Write M4 and the Central time interval on both replies so the incident lead can compare them.",
      "taskA": {
        "title": "Network desk note",
        "instruction": "Report the affected site and timeout share. Address the evidence limits, then name one additional user-side record and the decision owner."
      },
      "taskB": {
        "title": "Database desk note",
        "instruction": "Report the affected site and timeout share. Explain the limits of the database records, name one useful follow-up record and identify the decision owner."
      },
      "rubricTitle": "Review the note before handing it off",
      "rubricPassRule": "Meet the three shared criteria and the criterion for your desk, four in total.",
      "rubricItems": [
        "Both: calculate the East timeout share from the eight lookup attempts.",
        "Both: say the cause is unconfirmed and identify the incident lead.",
        "Both: keep the packet ID and the stated Central time window.",
        "Network: request a timed East endpoint observation for the same service.",
        "Database: request a complete service record that can be matched to an East request."
      ],
      "sampleAnswerA": "M4, 09:05–09:10 Central time: East shows five out of eight attempts timing out, or 62.5%. The cause is open. The passing check cannot negate the East timeouts, and the extract lists West entries only. Request an East endpoint record with the service and time. The incident lead decides whether a production change can proceed. Retain the East count separately.",
      "sampleAnswerB": "M4, 09:05–09:10 Central time: East reported 5/8 timeouts, or 62.5%. A partial extract cannot rule in or out a database cause, and the passing check has limited scope. Ask for a complete record correlated to an East attempt. Change authorization belongs to the incident lead. The extract lists West only; the cause is undetermined. Keep the recorded cause unresolved.",
      "publicLinksHeading": "Network role reference: ",
      "factSummaryHeading": "Shift packet: ",
      "sampleAnswerALabel": "Network desk note example: ",
      "sampleAnswerBLabel": "Database desk note example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Keep exploring operations roles",
      "summary": "Pick the tool that resolves the question still open after the timeout exercise.",
      "cards": [
        {
          "id": "compare",
          "badge": "Explore",
          "meta": "Other IT tracks",
          "tone": "neutral",
          "title": "Compare an adjacent service role",
          "description": "See how the work differs if the team owns applications or infrastructure instead.",
          "purposeHint": "Use if both roles interest you",
          "ctaLabel": "Find an adjacent IT pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Save",
          "meta": "Interview follow-up",
          "tone": "neutral",
          "title": "Capture an on-call question",
          "description": "Record one thing to ask about who can make a change and when.",
          "purposeHint": "Use when reviewing a posting",
          "ctaLabel": "Save a service ownership question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "What you like to investigate",
          "tone": "roleA",
          "title": "Check which support activities appeal",
          "description": "Compare preference for customer scope checks and detailed database records.",
          "purposeHint": "Use before settling on one track",
          "ctaLabel": "Explore your IT task interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Rhythm and ownership",
          "tone": "roleB",
          "title": "Check the fit of escalation work",
          "description": "Think through interruptions, maintenance periods and approval decisions.",
          "purposeHint": "Useful before comparing shift structures",
          "ctaLabel": "Assess your operations work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single occupation records",
      "profileLinks": [
        {
          "label": "Network support specialist profile",
          "href": "/en/career/jobs/computer-network-support-specialists"
        },
        {
          "label": "Database administrator profile",
          "href": "/en/career/jobs/database-administrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "work",
        "question": "Who owns the first report when an IT service times out?",
        "answer": "Network support can define the reported impact and get the right team involved. A DBA can determine what the database records show. One team might do both in a small organization, so verify the ownership model."
      },
      {
        "id": "pay",
        "question": "Is the published salary difference an offer benchmark?",
        "answer": "The national gap describes occupations across the country. For two offers in the same market and level, list base pay, standby pay and callback compensation over the same month. Ask whether the job only routes tickets or includes proving recovery, and whether that responsibility affects the job grade or standby terms.\n\nInclude standby in base only when the agreement guarantees it. Price callouts, after-hours work and network-change windows separately. At the same grade, ask who can verify a closure. An intake queue with no supervised resolution offers a different kind of experience."
      },
      {
        "id": "entry",
        "question": "What is worth showing on a résumé?",
        "answer": "For network support, show clear documentation of affected users and the transfer to a receiving team. For DBA work, show how you interpret service and recovery records in a training environment."
      },
      {
        "id": "move",
        "question": "Can network support lead to database administration?",
        "answer": "Yes, incident timelines and cross-team communication transfer. Add database monitoring, maintenance and recovery literacy before claiming independent DBA responsibility."
      },
      {
        "id": "software",
        "question": "Can alert automation decide who is at fault?",
        "answer": "It can open an incident, group incoming alerts and preserve timestamps. Staff still verify what was observed and what remains unknown before assigning a cause. On the database side, review documented recovery points and elapsed time against their objectives. A network support ticket gives the sites, service and time window to investigate."
      },
      {
        "id": "shift",
        "question": "Do both jobs involve on-call shifts?",
        "answer": "Either job can include on-call work. Check the posting for the coverage agreement, how alerts are assigned and how paid time is recorded."
      }
    ],
    "sourceGroups": [
      {
        "id": "work",
        "title": "U.S. role boundaries",
        "links": [
          {
            "label": "O*NET network incident responsibilities",
            "href": "https://www.onetonline.org/link/summary/15-1231.00#Tasks",
            "note": "Use the occupation's task section."
          },
          {
            "label": "O*NET database management responsibilities",
            "href": "https://www.onetonline.org/link/summary/15-1242.00#Tasks",
            "note": "Use the database administration task section."
          }
        ]
      },
      {
        "id": "pay",
        "title": "OEWS data and wage coverage",
        "links": [
          {
            "label": "Texas and national wage rows for network support",
            "href": "https://www.onetonline.org/link/localwages/15-1231.00?st=TX",
            "note": "Select the annual median for the correct geography."
          },
          {
            "label": "California and national DBA wage rows",
            "href": "https://www.onetonline.org/link/localwages/15-1242.00?st=CA",
            "note": "Read only the DBA occupation."
          },
          {
            "label": "BLS 2025 wage survey methods PDF",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "Check the wage definition and covered employees."
          }
        ]
      },
      {
        "id": "recovery-records",
        "title": "Database recovery documentation",
        "links": [
          {
            "label": "PostgreSQL point-in-time recovery reference",
            "href": "https://www.postgresql.org/docs/current/continuous-archiving.html",
            "note": "Context for interpreting recovery records."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Network support specialists national wage data",
            "href": "https://www.onetonline.org/link/localwages/15-1231.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Database administrators national wage data",
            "href": "https://www.onetonline.org/link/localwages/15-1242.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "computer-network-support-specialists-vs-database-administrators",
    "locale": "zh-TW",
    "title": "網路技術支援專員 vs 資料庫管理師：連不上就算誰的？",
    "description": "從分店報修看網路支援如何界定影響，資料庫管理師如何交代復原依據，也核對勞動部兩張職類薪資表。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "分店報修寫著全站斷線，來電同仁卻說只有庫存查詢失敗。網路支援專員先確認受影響的據點、裝置和服務。資料庫管理師再交代同一時段服務端的紀錄和復原依據。喜歡整理多方回報並追蹤進度，可先看網路支援。對資料服務的可用性與復原證據更有興趣，則可看 DBA。",
      "roleA": {
        "badgeTitle": "網路技術支援專員",
        "riasecLabel": "何倫 前三維 CIR",
        "aliases": "網路技術支援",
        "keywords": "站點影響、報修單、跨班轉派"
      },
      "roleB": {
        "badgeTitle": "資料庫管理師",
        "riasecLabel": "何倫 前三維 CIE · 檔案碼 CI",
        "aliases": "DBA、資料庫管理",
        "keywords": "服務觀測、復原證據、變更審查"
      },
      "interviewBoundaryTitle": "面談先談值班時的權限",
      "interviewBoundaryQuestions": [
        "收到分店報修後，誰確認影響範圍，誰回覆使用者？",
        "正式環境變更和資料復原的核准程序是否不同？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CIR 與 CI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一張報修單如何帶著證據轉派",
      "summary": "對齊據點、服務和時間，讓兩組各自說出能證明的事。",
      "ariaLabel": "左方接收使用端觀察，右方覆核資料服務，兩組交換時間範圍及待查資訊",
      "leftZoneTitle": "網路端界定影響",
      "leftSteps": [
        {
          "title": "確認回報",
          "detail": "記錄據點、發生時段和看到的錯誤。"
        },
        {
          "title": "檢查涵蓋範圍",
          "detail": "把已知受影響與尚未查證的終端分開。"
        },
        {
          "title": "交接工單",
          "detail": "註明回報窗口、後續接手人以及預計更新時間。"
        }
      ],
      "centerZoneTitle": "對齊同一服務和時間窗",
      "upperBridge": {
        "title": "回覆資料端觀察",
        "line1": "列出查到的請求與尚未覆核的部分。",
        "line2": "寫明訂定下一次更新時間的人。"
      },
      "lowerBridge": {
        "title": "轉交有時間的觀察",
        "line1": "送出報修單和已確認的據點清單。",
        "line2": "回報傳聞應和實際觀察分開。"
      },
      "rightZoneTitle": "資料庫端回覆服務狀態",
      "rightSteps": [
        {
          "title": "找出同時段紀錄",
          "detail": "依服務名稱和回報時間核對手邊資料。"
        },
        {
          "title": "拆開兩種證明",
          "detail": "區分整體狀態查核與特定請求有沒有到達。"
        },
        {
          "title": "交代復原依據",
          "detail": "註明已驗證的時間點，讓業務端知道還有哪些交易待清查。"
        }
      ]
    },
    "matrix": {
      "title": "工作分界看交出去的資料",
      "summary": "前四列看責任。展開三列可比較作品、值班和轉職。\n\n三名員工說查不到同一筆貨，先分這個觀察到哪一站、哪項服務、時間多長、資料是誰留。網路支援先查實際使用情形與影響，資料庫管理人員先查查核紀錄、涵蓋範圍與使用許可。即使系統顯示正常，也要問是某個功能或整個服務，無法直接代表門市當時結果。\n\n交付一張紙上工單時，可把門市紀錄與資料服務紀錄排成兩欄。各寫事件編號、時間基準、來源、已知狀態和要找的窗口。若某份資訊看不出使用範圍，先留未覆核，不從一次未重現推成問題已解決。正式環境變更由主管授權，誰可查收到哪種紀錄也依用人安排。\n\n職涯上，支援可在門市、公司內部或為客戶收單。問若用戶資料需要分享、對方急著恢復或外包人員要看紀錄，自己要管理哪一段。資料庫端則問是整理備查紀錄，還是有經授權的例行維護、資料回查、備份與覆核。不同職缺都可能叫支援工程師，工作可不能只按名稱推定。\n\n選第一份職務可查主管要新人完成什麼：公司資訊窗口是否會對外解釋已知影響和待查，資料庫窗口是否會 review 資料定義、版次或環境支援約定。沒有機會看回件，也可學基礎受理與保護記錄，但進一步能做排查判斷或跨班交接的養成不同。拿一件已授權公開的案子問。\n\n要從門市支援移到資料庫，練紀錄標識和時間的一致、資料範圍、版本、需先給哪位核准。資料庫轉到支援，多練如何把行為差異說給非技術人、釐清客戶需求及收到回應後如何更新。練習用做好的紙上樣本，不找外部真實系統，不示範攻擊或實際變更。\n\n比較薪資時放上同城同級的薪水及有薪值班。網路支援在實際任務可能有門市交通、等待外包和培訓，資料庫職則有書面維護窗口、支援備援與必要工具訓練。兩個值班寫得一樣也要問時段、工作範圍與可以找誰代班。把固定、每次、跨區和自行支付的費用分開。\n\n用紙面例說能否恢復：使用端要有回報和實際驗證，資料庫端要有已授權的檢查和可追的變動。若只知道某一個指標沒有警告，仍須讓讀者看到實際問題未查。把問題、可確認項與待查狀態各留，交給有權人設定後續，這是負責服務和只知道系統工具的差異。\n\n類似的工作頭銜在公司與供應商可以有不同安排。公司內部可能自己管理服務，委外則可能用服務契約傳單或調整。找新職時查合約寫由誰對用戶、誰對系統供應、哪些時段有薪。若只搬運工單，問能否跟到一次真正核結果，獲得能力增量再比薪。\n\n面談可再帶一組紙上流程，讓主管說明哪一張單的範圍已被支持、哪個時段還無資料。支援端查使用者的觀察、區域和哪一種流程中斷；資料庫端查時間基準、該份記錄從哪個系統來、可以說的範圍。兩份回覆在同一時間也不必然描述同一筆服務。把收到回應、經複核與可以變更分開。\n\n假如職場說必須輪值，核班內保證、額外拉長的時間、不同門市交通與何時回報事件。工作只要求接收、發通知、讀監控，和查經許可的紀錄、覆核版本、能從結果聽到回饋不同。比較帶訓、支援及設備條件，再問承擔主管責任前，是否有適合的培訓和經驗要求。\n\n真正的職涯準備可以拆三層。用戶層要能說哪個服務在哪一站遇到什麼；資料層要能指出時間、演示與見到的範圍；權責層最後說有誰能核變動、什麼尚不能肯定。若工作機會一開始只守固定時段接單，查有哪些資料可學、哪些交件可見。這跟工具或工作環境也是一樣的要件。\n\n在分享作品前，留意公司網路與顧客名稱、系統版本、環境細節是否可公開。自己產生一組資料足以比較兩種判斷，不必把能連系統或取得權限當面談成果。轉職需要的是可重現回件、工單與責任範圍。\n\n比較進階角色時，可請主管示範一張已清除識別資訊的改版回件及核可欄。",
      "roleAColumn": "網路維護支援側",
      "roleBColumn": "資料服務管理側",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要交件",
          "roleA": "可轉派的受影響據點清單和報修時序。",
          "roleB": "資料服務狀態、復原依據及變更風險回覆。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "先讀的紀錄",
          "roleA": "使用端回報、站點清單和服務臺工單。",
          "roleB": "監控資料、資料庫事件、備份及復原紀錄。 如果用 PostgreSQL，可從預寫日誌（WAL）及復原演練紀錄核對還原時點和復原所需時間。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "怎麼解讀異常",
          "roleA": "有回報的據點先列出，其他地方逐項確認。",
          "roleB": "資料只涵蓋某時段或部分服務時，把限制寫進回覆。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "正式環境權限",
          "roleA": "確認影響、分派報修和更新進度。",
          "roleB": "提出處理建議，重新啟用或更動正式環境須經指定程序。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "新手作品",
          "roleA": "準備一張清楚區分範圍與推測的報修單。",
          "roleB": "示範從一份復原報告找出已驗證的時間點。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "值班安排",
          "roleA": "確認是否支援不同辦公點、門市和遠端同仁。",
          "roleB": "確認例行維護與夜間待命如何排班，誰配合驗收。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "職涯轉向",
          "roleA": "沿用事件時序與交接能力，再補資料庫維運知識。",
          "roleB": "沿用紀錄判讀能力，補上跨據點影響範圍的辨識。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "門市和總部的庫存畫面表現不同",
      "summary": "一則紙上案例讓兩組從不同角度確認相同的報修內容。",
      "triggerLabel": "報修備註只列出一家分店：",
      "triggerBody": "分店表示庫存查詢失敗，總部同時段能操作，監控沒亮紅燈。",
      "triggerCaveat": "可以確認回報不同，仍需證據才能判定原因。",
      "rows": [
        {
          "stage": "確認影響地點",
          "roleLabel": "網路支援窗口",
          "tone": "roleA",
          "verifiedFacts": "分店和總部回報時間已記下。",
          "openGaps": "尚未取得其他終端的觀察。",
          "actionAndApproval": "以已知範圍開單，約定回報時間，將資料交給服務窗口。"
        },
        {
          "stage": "查明紀錄涵蓋範圍",
          "roleLabel": "資料庫值班",
          "tone": "roleB",
          "verifiedFacts": "監控顯示同時段狀態檢查通過。",
          "openGaps": "未取得足以對應分店請求的完整紀錄。",
          "actionAndApproval": "向相關窗口說明仍需哪些資訊，由值班主管核准正式環境變更。"
        }
      ],
      "recoveryAcceptanceTitle": "下一班接手時能看懂什麼",
      "recoveryAcceptanceCriteria": "兩組共同標出據點、服務、時間、待釐清的紀錄及各自接手人。",
      "defenseLayerNote": "有綠燈的監控與客戶個案可以同時成立。先寫它們各自涵蓋的範圍。"
    },
    "payAndCerts": {
      "title": "職類調查能怎麼用來看臺灣待遇",
      "summary": "兩個數字來自不同大職類。比較職缺時，另核班別、工作地與計薪條件。",
      "salaryHeading": "表 3 看跨業，表 12 看指定產業",
      "salaryBody": "勞動部職類別薪資調查表 3 依職類分列。資訊管理及維護技術員的平均經常性月薪為新臺幣 47,234 元（114 年 7 月），113 年平均全年薪資所得為 69.5 萬元。資訊及通訊專業人員則為 75,442 元與 121.3 萬元，涵蓋系統分析、程式設計、資料庫及網路專業人員。\n\n表 12 限出版影音及資通訊業，兩列分別為 47,648 元、70.7 萬元，以及 80,088 元、119.3 萬元。這些是全時受僱員工的職類平均值。它們提供大類參照，無法拆出兩個特定職稱的薪資差。\n\n看職缺可將本薪、值班加給、定期給付與績效分開，並確認備援與正式環境維運是否同列職責。",
      "certs": [
        {
          "name": "網路支援廠商訓練",
          "officialScope": "Cisco CCST Networking 提供入門網路與使用者支援的訓練，適合核對服務台及網路支援的基礎技能。",
          "workplaceBoundary": "證書不能代替雇主的網管權限。個別職缺的使用者支援、變更申請及回報流程要另外確認。",
          "verificationTips": "準備故障交接紀錄，並問哪些資料能看、哪類變更須送審。",
          "officialLinks": [
            {
              "label": "Cisco CCST Networking",
              "href": "https://www.cisco.com/site/us/en/learn/training-certifications/training/courses/ccst-networking.html",
              "note": "查入門課程與服務台相關能力。"
            }
          ]
        },
        {
          "name": "資料庫管理職務與雲端憑證",
          "officialScope": "經濟部產業人才資料將資料庫規劃、管理及維運列為資料庫管理工作；使用 Azure SQL 的職缺可另核 Microsoft 廠商認證。",
          "workplaceBoundary": "產業研究和廠商憑證皆可輔助選擇學習方向。臺灣各職缺實際資料庫產品、復原與資料權限須問雇主。",
          "verificationTips": "確認職缺所用平台，請主管說明測試復原、異動核可與服務回復各由誰簽認。",
          "officialLinks": [
            {
              "label": "經濟部產業人才資料庫管理與網路職務",
              "href": "https://ipd.nat.gov.tw/italent/ePaperD/9/ePaper20240500009",
              "note": "見網管及資料庫管理的職務區分。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "把聘用條件逐欄看清",
      "interviewChecklistQuestions": [
        {
          "label": "待命與補休",
          "question": "夜間接報修的時段、留守地點及給付怎麼列？"
        },
        {
          "label": "核准權",
          "question": "試用期可負責哪種服務，何時能獨立輪值？"
        }
      ]
    },
    "checklist": {
      "title": "對照自己喜歡的值班內容",
      "summary": "把技能與班表拆開評估，再帶著問題去面談。",
      "skillsHeading": "可用來說明經驗的材料",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "畫出受影響範圍",
          "summary": "用一張報修單標出哪些據點已確認，哪些還沒有回覆。",
          "interviewQuestions": [
            "你們的工單要填哪些資料才可轉派？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "整理復原說明",
          "summary": "用教學紀錄指明已驗證的復原時點及未涵蓋的資料。",
          "interviewQuestions": [
            "新進人員會跟哪一組一起檢視復原演練？"
          ]
        }
      ],
      "conditionsHeading": "排班和窗口",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "跨門市與辦公點",
          "summary": "考慮自己是否喜歡同時跟多個回報方確認範圍。",
          "interviewQuestions": [
            "跨區輪值有固定交班時間嗎？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "回應資料服務異常",
          "summary": "問維運與業務一起確認可用性時，各段由誰負責。",
          "interviewQuestions": [
            "離峰維護的時段多久公布一次？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "遇到兩組都接到同一張報修單，誰向使用端回覆進度？"
      ],
      "crossTrackNote": "共同工具是維運紀錄，分工取決於要回答影響了誰或資料服務能證明什麼。",
      "offlinePrintHint": "面談前把可能支援的據點、系統與值班窗口記成三欄。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上練習：把超時紀錄交給下一班",
      "summary": "選網路端或資料庫端，只用下方的訓練資料。",
      "publicLinks": [
        {
          "label": "查網路支援職務任務",
          "href": "https://www.onetonline.org/link/summary/15-1231.00#Tasks",
          "note": "供了解分工，作答只讀教學工單。"
        }
      ],
      "factSummary": "工單 W9：14:10 到 14:15，甲店查庫存十次、四次超時；乙店四次均成功。14:12 資料庫狀態檢查通過。附件是同時段服務紀錄節錄，只列乙店。\n\n兩線可提出補查項目，正式環境變更一律由值班主管核准。\n\n兩張回件都附工單 W9 和紙面時間。門市端留同一批庫存查詢的次數、逾時與紀錄人；資料庫端列狀態查核時點、這個節錄所涵蓋門市、還缺哪一側。箭頭只表示將資料交值班主管，不准連正式系統或從資料庫狀態推測故障來源。",
      "taskA": {
        "title": "網路窗口交接",
        "instruction": "指出哪家分店受影響、超時比例、仍未知的原因和下一筆要收的資料，加註核准人。"
      },
      "taskB": {
        "title": "資料庫窗口回覆",
        "instruction": "指出受影響分店與超時比例，說明節錄和狀態資料可證明的範圍，列待補紀錄與核准人。"
      },
      "rubricTitle": "比對完成條件",
      "rubricPassRule": "完成三項共用標準及一項所選軌道標準，共四項。",
      "rubricItems": [
        "共用：從十次查詢算甲店超時比例。",
        "共用：原因留待查證，核准權屬值班主管。",
        "共用：寫工單號及指定時段。",
        "網路側：提出同一時段甲店使用端的觀察紀錄。",
        "資料庫側：提出可追到甲店請求的完整服務紀錄。"
      ],
      "sampleAnswerA": "工單 W9｜14:10 至 14:15。甲店十次有四次超時，比例四成。逾時原因待查。補收甲店同時間對同一服務的使用紀錄；變更由值班主管核准。 保留甲店四次逾時及十次嘗試為該次範圍。",
      "sampleAnswerB": "工單 W9｜14:10 至 14:15。甲店 4/10，即 40%。通過狀態檢查只說明該查核項目，節錄不足以判斷甲店請求有沒有到。請補一筆可與甲店請求配對的完整服務紀錄；變更須經值班主管核准。現有節錄只列乙店，逾時原因待查。 將通過的狀態和未齊的節錄分開。",
      "publicLinksHeading": "網路職務：",
      "factSummaryHeading": "超時紀錄：",
      "sampleAnswerALabel": "網路窗口範例：",
      "sampleAnswerBLabel": "資料庫窗口範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "幫下一次 IT 面談準備一題",
      "summary": "依你要釐清的值班或轉職問題選一項。",
      "cards": [
        {
          "id": "compare",
          "badge": "找相鄰工作",
          "meta": "更多服務職務",
          "tone": "neutral",
          "title": "換一組資訊維運對照",
          "description": "把應用維護或使用者支援也納入比較。",
          "purposeHint": "還在選擇職務方向",
          "ctaLabel": "尋找另一個資訊職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記錄條件",
          "meta": "面談問題單",
          "tone": "neutral",
          "title": "記下待命與核准權",
          "description": "留下值班時間、工單轉派及主管核准的問題。",
          "purposeHint": "適合核對聘用書",
          "ctaLabel": "整理 IT 值班問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索活動",
          "meta": "何倫職涯興趣",
          "tone": "roleA",
          "title": "看看較想追哪類紀錄",
          "description": "從使用端觀察、資料比對與復原準備中找投入感。",
          "purposeHint": "對職務日常還不熟",
          "ctaLabel": "檢視資訊工作興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作節奏",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "想想能否接受臨時報修",
          "description": "對照插單、維護時段和服務對象的溝通節奏。",
          "purposeHint": "比較輪班或專案安排",
          "ctaLabel": "瞭解自己的維運節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "讀兩份完整職務資料",
      "profileLinks": [
        {
          "label": "網路技術支援專員工作檔案",
          "href": "/zh-TW/career/jobs/computer-network-support-specialists"
        },
        {
          "label": "資料庫管理師工作檔案",
          "href": "/zh-TW/career/jobs/database-administrators"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "查詢超時，是網路支援還是資料庫管理師要接？",
        "answer": "可以先由支援窗口整理影響範圍，再由資料庫側核對同時段的服務紀錄。若職缺同時包含兩類工作，問清是誰負責對使用者回覆。"
      },
      {
        "id": "salary",
        "question": "表 12 可以查到 DBA 的實際待遇嗎？",
        "answer": "表 12 提供合併職類背景。比同縣市、職等的兩份聘書時，把本薪、待命加給和實際出勤補償換成同一個月。確認工作是轉派工單還是驗證復原，以及後者是否寫進職等和待命條件。\n\n待命只有合約保證才列入保底，臨時到場及夜間改版照實另算。比較同級職缺時，問是只受理再轉送，還是有授權複查事件與交件，兩者的成長證據不同。"
      },
      {
        "id": "entry",
        "question": "沒有維運經驗，面談帶哪一類作品？",
        "answer": "網路支援可準備一張有據點、時序與交接人的報修單；資料庫方向可準備一份教學用復原說明，點出紀錄證明到哪個時段。"
      },
      {
        "id": "authority",
        "question": "會看監控就能核准正式環境變更嗎？",
        "answer": "要看單位授權。值班者可以負責結案資料與建議，核准、執行和驗收可分屬不同角色。"
      },
      {
        "id": "technology",
        "question": "工單或監控工具能自己判定問題原因嗎？",
        "answer": "系統可整理告警並拉出同時段紀錄。人員還須確認紀錄是否完整、是否對應同一服務，再決定如何回覆。 資料庫端要核實還原時點與所花時間；網路端則回查報修發生的據點、服務與時段。"
      },
      {
        "id": "schedule",
        "question": "哪一條面談問題有助於判斷班表？",
        "answer": "可以問夜間待命要看多少據點或服務、交接截止時間，以及跨班未結工單交給哪個職務。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw",
        "title": "勞動部全時受僱員工統計",
        "links": [
          {
            "label": "職類薪資表 3｜各行業合計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "按職類追平均經常性薪資與全年所得。"
          },
          {
            "label": "職類薪資表 12｜出版影音及資通訊業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "特定產業兩個職類的參照。"
          }
        ]
      },
      {
        "id": "role",
        "title": "職務範圍補充",
        "links": [
          {
            "label": "網路支援職責 15-1231.00",
            "href": "https://www.onetonline.org/link/summary/15-1231.00#Tasks",
            "note": "對照報修與支援工作內容。"
          },
          {
            "label": "資料庫管理職責 15-1242.00",
            "href": "https://www.onetonline.org/link/summary/15-1242.00#Tasks",
            "note": "對照資料服務與管理責任。"
          }
        ]
      },
      {
        "id": "recovery-records",
        "title": "資料庫復原參考",
        "links": [
          {
            "label": "PostgreSQL 時點復原文件",
            "href": "https://www.postgresql.org/docs/current/continuous-archiving.html",
            "note": "用來了解復原紀錄及還原時點。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "credit-analysts-vs-insurance-underwriters",
    "locale": "zh",
    "title": "信用分析师 vs 保险核保专员：一台设备，两种风险判断",
    "description": "看信用分析如何审偿债能力、核保如何审承保条件，并区分两条岗位的书面意见与授权。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "工厂买了设备，想延期还款，又要把保单地址换到新厂房。信用分析师核的是借款人能不能按约还钱。保险核保专员核的是保险标的暴露在什么风险下、能否按要求承保。喜欢从财报和现金流推论偿债，可以看信用分析岗；喜欢查标的条件和险种规则，可以看核保岗。",
      "roleA": {
        "badgeTitle": "信用分析师",
        "riasecLabel": "霍兰德 前三维 CEI",
        "aliases": "信用分析、授信审查",
        "keywords": "偿债来源、现金流假设、审批材料"
      },
      "roleB": {
        "badgeTitle": "保险核保专员",
        "riasecLabel": "霍兰德 前三维 CEI",
        "aliases": "核保、承保审查",
        "keywords": "投保材料、标的风险、承保授权"
      },
      "interviewBoundaryTitle": "面试带两个授权问题",
      "interviewBoundaryQuestions": [
        "贷款审查意见提交后，谁可以批准对客户的例外条件？",
        "接到超出权限的设备险申请时，需要送哪个层级审定？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CEI 与 CEI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一设备单如何流转到两个审批链",
      "summary": "经授权可核对共同事实，其余由两边按用途记录。",
      "ariaLabel": "授信和核保经共同记录核对设备身份，各自保留证据与审批路径",
      "leftZoneTitle": "查偿债来源",
      "leftSteps": [
        {
          "title": "拆分现金流和负债",
          "detail": "把财务记录与本次还款约定分开。"
        },
        {
          "title": "写明依赖的假设",
          "detail": "把准备新增的设备收益标为预计，注明谁提供。"
        },
        {
          "title": "形成授信意见",
          "detail": "标出待补条件和最终审批人。"
        }
      ],
      "centerZoneTitle": "协调人传递已核信息",
      "upperBridge": {
        "title": "共享身份线索",
        "line1": "按授权传递设备编号和启用日期。",
        "line2": "交给两边的是可回查的事实。"
      },
      "lowerBridge": {
        "title": "分别回收材料",
        "line1": "信用端补偿还安排，保险端补地点和风险资料。",
        "line2": "客户授权决定哪些附件可转用。"
      },
      "rightZoneTitle": "查承保条件",
      "rightSteps": [
        {
          "title": "登记投保标的",
          "detail": "核产品范围、设备和实际使用地点。"
        },
        {
          "title": "标识缺证与授权",
          "detail": "记录哪些条款条件尚不能判断。"
        },
        {
          "title": "提交核保或转审意见",
          "detail": "留存日期、收件人和未关闭的审核事项。"
        }
      ]
    },
    "matrix": {
      "title": "偿债与风险选择分开看",
      "summary": "前四行对照核心职责，另三行涉及准备和工作条件。\n\n一张企业设备申请能进入两个完全不同的流程。信用分析希望知道融资后约定款能不能按同期间支付，并要求支持现金、还款和条件的材料。承保初审希望核标的、地点、用途、拟投范围与风险，查收到的文件可支持哪些。两份材料可能互用设备登记号，不把可投保、资金足或贷款获批连成同一件事。\n\n在实际工作中，财务报表、现金流安排、债务清单和担保材料各用不同版本。信用侧应把可用资金、会计估计和待收条目分开，说明哪个不计入；核保侧查标的条款、保险利益及受限权限。没有相同季度的数字不能自己参照，地点未确认不能从客户曾在另一地点经营推成已知。\n\n练职业样例可用一个自己编的设备案。使用不同的交件编号，保留两侧共享的设备标识，再按部门需要优先列金额、适用单位、时点与范围。信用建议写客观条件、未满足规则与可批准的人员。核保意见写投保资料、授权界线和哪些例外须转交。没有平台规则而只有个人经验时，不保证能接受客户申请。\n\n岗位可能在银行、消费金融、商业授信或保险机构承担不同任务。信用岗可负责提取支持资料、回算和编写建议，核保岗可负责审核申请、跟进补件和提交适用线。把保单销售、风险承保、授信建议与决定分别核。任何标题都不会证明可以批准客户申请；培训、证书、签报权限三类用途也不要混在一起。\n\n面谈可问最近一份文件从初审到退回是因为什么，做这一步的人有多少会计、产品、行业或法规背景。若职位只处理客户名单或抄申请表，可能积累材料记载而不积累风险分析；若有导师可参加质检、退件或例外评审，更适合练写有边界的建议。显示实际批准、条件和未来动作并分别留证。\n\n谈薪要比较国有或民营、区域、机构不同给付结构，不能从金融大类推出两岗相差。信用分析侧核固定工资、风险范围、业务技能与审查责任。核保侧核产品线、授权级别、计案量及是否有奖金与团队结果。把基本岗位、违约或索赔异常是否需要处理、培训和递延奖金分别列。\n\n在面试看增长可以拿一张可授权的条件表问。如果新增设施、改保额或发票后来更正，第一位可以做什么，审批人要看到什么，什么时候需填工作底稿回件。如果任务处理只有收件并移交，无权限读取反馈，可能只获得流程经验。需要的工作知识也会随设备、行业、客户类型及受监管活动不同。\n\n申请书里的自我声明、银行或财务记录、场址证明和合同授权各有使用目的，不能复制到另一个团队相同名称的栏位。两个方向都可练从文书到可复算意见、解释范围和限制，但不要在作品中使用真实的企业或个人身份。留冻结及待补条件，符合授权的角色再做下一步。\n\n拿到一份季度表时，同时核静态余额和真的可支付条件。信用侧可以用合同期限及适用期间构造偿债比，但要连同资金范围核资料。核保侧可以看同一设备在什么地点、用途与管理状态，申请书不能单方面扩大可承保范围。两种决定都不以岗位经验预先替代机构要求。\n\n核分析岗位第一份交件可否包含企业行业、现金来源、负债与还款的依据，和已有权限下任何不足。核保第一份工作可读申报、保额、证明的地区/范围和转披露。面试可问接到有缺口的案子是把文件标待补，还是有机会在恰当督导下比较例外，提供给审核人不同方案。\n\n长期发展有两种可比较的写作。信用案以为什么情况还不保证能还、部署某项财务约定需要哪份证据为核心。保险案的主要问题是公司是否愿意在明确范围出具怎样的保障，写明须其他人核查的属性与保额。获得正式回执的岗位能让你看到决策理由；还没批准时不能向客户断言。\n\n就业市场下不同金融机构的付薪与风险分类也不一样。核客户行业、责任金额、受理时点及核决和初审的正式分工，另问加班、非满年绩效、扣回、培训和出差。接受 offer 前检查已承诺条件，说明工作如何纳入绩效而不是猜处理任何复杂客户都会涨工资。\n\n实际岗位的权限还取决于存续检查和复核频率。选择时问一份到期前的材料谁核原件、谁对客户回可以确认的范围，以及信用和保单两边的期限有无不同。",
      "roleAColumn": "授信审查线",
      "roleBColumn": "保险风险审查线",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "决定什么",
          "roleA": "判断借款人是否具备偿还能力，提出信用条件。",
          "roleB": "判断风险是否满足承保条件，拟定或转呈保险意见。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "主要交付",
          "roleA": "分列偿债来源、关键假设与信贷条件的意见。",
          "roleB": "投保风险评价、材料补正清单或转审记录。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "看哪些证据",
          "roleA": "财务报表、借款合同、原有债务与现金流水。",
          "roleB": "投保资料、设备位置和险种要求的风险凭证。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "批准范围",
          "roleA": "超出授信政策的事项交相应审批人员。",
          "roleB": "按险种与授权处理，超额或需另审的事项转呈。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入职作品",
          "roleA": "用教学账目说明还款假设以及敏感条件。",
          "roleB": "用示例险种说明一份申请为什么缺附件或需升级。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作负担",
          "roleA": "核实工作集中在新授信还是贷后复核。",
          "roleB": "留意分险种分队列还是由同一岗位接多种标的。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "想转另一边",
          "roleA": "补险种承保条件与标的风险知识。",
          "roleB": "补企业财报核对、负债结构和还款来源分析。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一台设备的厂址变化",
      "summary": "假设协调人要向授信与核保两边交代设备搬迁。",
      "triggerLabel": "发票已归档，地点仍需确认：",
      "triggerBody": "票据上的编号对应设备清单，申请材料仍写旧址。",
      "triggerCaveat": "只可确认标的编号，不能从中推断地址或还款能力。",
      "rows": [
        {
          "stage": "更新信用备忘",
          "roleLabel": "授信分析",
          "tone": "roleA",
          "verifiedFacts": "新设备金额已核对。",
          "openGaps": "还款计划的新版本未签。",
          "actionAndApproval": "将付款节奏列为待补，送授信审批。"
        },
        {
          "stage": "补投保资料",
          "roleLabel": "核保审查",
          "tone": "roleB",
          "verifiedFacts": "投保人报称将换厂址。",
          "openGaps": "新厂址和风险附件未复核。",
          "actionAndApproval": "记录补材料的理由，按险种授权处理转审。"
        }
      ],
      "recoveryAcceptanceTitle": "何时算完成交接",
      "recoveryAcceptanceCriteria": "共同设备事实可以回查，两边仍各有独立的条件与批准人。",
      "defenseLayerNote": "记录中区分客户陈述、已核文件与尚未形成的结论。"
    },
    "payAndCerts": {
      "title": "金融业背景和岗位待遇",
      "summary": "同一套行业均值不能拆出信用分析或核保岗位年薪。",
      "salaryHeading": "2025 年城镇单位金融业平均工资",
      "salaryBody": "国家统计局表 2、表 5 显示，2025 年金融业城镇非私营单位就业人员税前年均工资为 211,164 元，城镇私营为 140,451 元。\n\n两岗引用的是同门类统计，覆盖不同工种，无法算出信用分析与核保的职业差额。\n\n比较银行、融资服务公司和保险机构的岗位，可分别核固定薪酬、绩效适用条件和所负责的客户或险种。写有风控或审核字样的职位，仍需确认究竟有无终审权限。",
      "certs": [
        {
          "name": "个人贷款调查与审批分开",
          "officialScope": "金融监管总局《个人贷款管理办法》要求贷款人核实申请资料、形成调查评价，并以明确授权执行审批。",
          "workplaceBoundary": "适用范围是银行业金融机构个人贷款。信审分析意见与独立批准权限依机构授权分工。",
          "verificationTips": "问应聘岗是写尽调意见、复核还是审批，查看实际权限和超额上报流程。",
          "officialLinks": [
            {
              "label": "金融监管总局个人贷款管理办法",
              "href": "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1151064&generaltype=1&itemId=4214",
              "note": "见第十四、二十一条。"
            }
          ]
        },
        {
          "name": "健康保险核保专业培训",
          "officialScope": "《健康保险管理办法》第十条规定保险公司对健康保险核保、理赔和销售等从业人员开展专业培训。",
          "workplaceBoundary": "规定针对健康保险业务。具体险种、可处理风险项目、核保额度和复核流程须按保险公司安排。",
          "verificationTips": "确定拟做何种险别，问专业培训、试用期复核及最终出具核保结论的授权人。",
          "officialLinks": [
            {
              "label": "金融监管总局健康保险管理办法",
              "href": "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1027050&itemId=4214",
              "note": "查第十条及适用范围。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问清定岗和审批职责",
      "interviewChecklistQuestions": [
        {
          "label": "信用组合",
          "question": "招聘方让分析师负责新增授信，还是也承担贷后复查？"
        },
        {
          "label": "保险权限",
          "question": "哪些风险或保额必须升级，绩效考核如何体现转审质量？"
        }
      ]
    },
    "checklist": {
      "title": "两种风险工作，哪一份文书你愿意写",
      "summary": "选出一项能展示的判断，再核对所在机构如何分案。",
      "skillsHeading": "作品可以包含",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "偿债来源说明",
          "summary": "写出历史到账记录支持什么结论、哪个数字仍是预计。",
          "interviewQuestions": [
            "授信材料需要分析师独立核谁提供的预测？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "有理由的补件清单",
          "summary": "每个缺件写出对应的风险和处理人。",
          "interviewQuestions": [
            "是否需要记录转审日期和授权依据？"
          ]
        }
      ],
      "conditionsHeading": "任务安排也要核验",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "新增与续审排期",
          "summary": "看岗位需要在同一天切换多少个客户材料。",
          "interviewQuestions": [
            "旧项目增加额度会重新走哪些审查？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "险种与收件",
          "summary": "看案件按产品分配还是由同一岗位收多类资料。",
          "interviewQuestions": [
            "涉及财产地点更改时哪个岗位接手？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "团队可共享哪些经客户授权的设备字段？"
      ],
      "crossTrackNote": "共同点是证据核对，职业选择取决于你愿意更深地研究偿债还是承保条件。",
      "offlinePrintHint": "准备一份去除客户信息的示例，把事实、建议与审批各列一行。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：两份意见各自加什么条件",
      "summary": "任选授信或核保线，依据下列教学数据写一张回执。",
      "publicLinks": [
        {
          "label": "信用分析岗位任务资料",
          "href": "https://www.onetonline.org/link/summary/13-2041.00#Tasks",
          "note": "背景阅读。计算以本页示例为准。"
        }
      ],
      "factSummary": "设备编号 M52 可查，新厂址没有证明。按季度计，可用于偿债的现金为 18 万元，拟还款 15 万元。教学授信线要求现金至少是还款的 1.3 倍；\n\n例外由信用审批人确认。投保金额 90 万元，核保初审授权上限 75 万元且要求地点有证。超权限交上级核保。\n\n纸面件 M52 同时放在信用表和核保表，不填真实客户姓名。信用表的三栏是同季度可偿债的现金、同一期间计划还款、规则门槛；审阅人要能从这三栏复算。核保表另列请求额度、初审可建议范围、场址证明状态及上级。两个表都只确认设备标识，不把地址缺证写成同意。\n\n对外状态还未生效。若建议走例外，先记哪个规则没有满足、谁收到和什么资料应等回件；不改原给付、信用或保险条件。",
      "taskA": {
        "title": "授信线回执",
        "instruction": "确认设备与未核事项，计算偿债倍数及是否达线，明确谁可审例外。"
      },
      "taskB": {
        "title": "核保线回执",
        "instruction": "确认设备与未核事项，计算投保金额超出多少，说明转审人。"
      },
      "rubricTitle": "对照四条评分线索",
      "rubricPassRule": "写对共用两条及本轨一条才通过。",
      "rubricItems": [
        "共用：设备编号 M52 可查。",
        "共用：新厂址未确认。",
        "授信：复算倍数并交代信用审批权限。",
        "核保：算出超限金额并指明上级核保。"
      ],
      "sampleAnswerA": "确认 M52，新厂址待核。18÷15＝1.2，低于 1.3，不能按示例常规线通过；例外交信用审批人。 附上同一季度的两个原金额给审批人。不把新地址确认为能增加偿债现金；当前是未达线、地址未核两项。",
      "sampleAnswerB": "M52 编号匹配，新厂址缺证。90−75＝15 万元，高于初审上限；交上级核保。 回件沿用设备索引，保额与授权差单列，另向上级注明新址无证明。即使能调低金额，也不能自行确认新址适用。",
      "publicLinksHeading": "职责参考：",
      "factSummaryHeading": "设备审批单：",
      "sampleAnswerALabel": "偿债示例：",
      "sampleAnswerBLabel": "转审示例：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "接着比较一项金融工作条件",
      "summary": "按你求职时最想解决的问题选择。",
      "cards": [
        {
          "id": "compare",
          "badge": "比较角色",
          "meta": "相邻金融职务",
          "tone": "neutral",
          "title": "再看一组风险岗位对照",
          "description": "了解别的岗位在客户材料、审核或审批上交付什么。",
          "purposeHint": "犹豫第三个方向时使用",
          "ctaLabel": "寻找另一个金融方向",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "保留问题",
          "meta": "准备下一轮问答",
          "tone": "neutral",
          "title": "记录授信和核保的权限边界",
          "description": "把你要问的额度、转审或补件问题存下来。",
          "purposeHint": "适合对比两家机构",
          "ctaLabel": "记下风险审批问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索兴趣",
          "meta": "喜欢的活动",
          "tone": "roleA",
          "title": "看看喜欢哪类风险分析",
          "description": "区分报表分析、个案核对与谈条件的活动偏好。",
          "purposeHint": "缺乏实际经历时参考",
          "ctaLabel": "核对风险任务兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "复核和时限",
          "tone": "roleB",
          "title": "比较按客户还是险种分案",
          "description": "想想自己愿意在怎样的审核节奏和责任范围里工作。",
          "purposeHint": "面谈前梳理工作条件",
          "ctaLabel": "看看审核工作风格",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "分别查看职业档案",
      "profileLinks": [
        {
          "label": "信用分析师工作档案",
          "href": "/zh/career/jobs/credit-analysts"
        },
        {
          "label": "保险核保专员工作档案",
          "href": "/zh/career/jobs/insurance-underwriters"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "信用分析和核保都叫风险审查，差在什么地方？",
        "answer": "信用岗位关注借款人完成还款的证据，保险岗位关注保单是否能接受标的风险及适用条件。即使材料有交集，结论也不能互认。"
      },
      {
        "id": "pay",
        "question": "金融行业平均工资能比出两个岗位高低吗？",
        "answer": "这两岗没有两套职业工资可比。把同城、同职级的固定工资和绩效触发条件分开，再核职位是否停在收件补件，还是会参与偿债分析或有条件地核保和转审。后两种职责如何计入职级与绩效，应在实际报价中确认。\n\n同城同级，把保底月薪乘书面保证月数；签单、授信审批和保单续期相关奖金只在触发条件成立后计。授信定级看独立写建议和复核，核保看风险判断和例外上报。如果只收客户资料、无复核权，不能按有独立责任的职级估。"
      },
      {
        "id": "entry",
        "question": "没有相关经验，能带什么面试作品？",
        "answer": "授信方向可带现金流与负债对照，核保方向可带补件及转审意见。以阅读过的公开材料或教学数据练习。"
      },
      {
        "id": "tool",
        "question": "风控软件能替审核人下结论吗？",
        "answer": "软件可核对字段、提示缺件、保留计算依据。审批人还要确认使用了正确版本的政策与授权。"
      },
      {
        "id": "transition",
        "question": "信用岗想转核保，先补什么？",
        "answer": "先把险种、标的风险和授权层级连起来。已有的证据核对和审查意见写作可以继续用。"
      },
      {
        "id": "approval",
        "question": "分析师写了同意意见，合同就可以签吗？",
        "answer": "需要核单位规定的批准角色。信用建议或核保意见只证明文件到达某个过程节点，不等于最终签约。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn",
        "title": "大陆工资统计",
        "links": [
          {
            "label": "金融业年平均工资表 2 和表 5",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇单位行业门类查所有制，不是职称明细。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "两岗任务交叉对照",
        "links": [
          {
            "label": "信用分析任务条目 13-2041.00",
            "href": "https://www.onetonline.org/link/summary/13-2041.00#Tasks",
            "note": "查看偿债评估和信用意见。"
          },
          {
            "label": "保险核保任务条目 13-2053.00",
            "href": "https://www.onetonline.org/link/summary/13-2053.00#Tasks",
            "note": "查看风险选择、申请资料与转审。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "credit-analysts-vs-insurance-underwriters",
    "locale": "en",
    "title": "Credit Analyst vs. Insurance Underwriter: Two Decisions About One Asset",
    "description": "Compare repayment analysis with insurance risk selection and learn why a cash-flow memo and an underwriting file answer different questions.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A manufacturer wants to finance a new machine and insure it at a different site. A credit analyst evaluates whether the business can repay and drafts a credit recommendation. An insurance underwriter assesses the proposed exposure and recommends terms or refers the case. Choose credit if you want to work on repayment evidence. Choose underwriting if you want to assess what the policy could cover and on what terms.",
      "roleA": {
        "badgeTitle": "Credit Analysts",
        "riasecLabel": "Holland top 3 CEI",
        "aliases": "Credit analyst",
        "keywords": "Repayment capacity, debt commitments, credit recommendation"
      },
      "roleB": {
        "badgeTitle": "Insurance Underwriters",
        "riasecLabel": "Holland top 3 CEI",
        "aliases": "Insurance underwriter",
        "keywords": "Risk selection, policy terms, referral authority"
      },
      "interviewBoundaryTitle": "Ask about the final decision",
      "interviewBoundaryQuestions": [
        "Who can approve an exception to ordinary credit policy?",
        "When must an underwriting referral go to a senior reviewer?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CEI and CEI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Follow the equipment record into two files",
      "summary": "The asset information can be shared with authorization. The recommendations stay in their own approval channels.",
      "ariaLabel": "Credit and underwriting tracks exchange verified asset details through a coordinator",
      "leftZoneTitle": "Evaluate repayment capacity",
      "leftSteps": [
        {
          "title": "Open the financing request",
          "detail": "Identify the obligation, timing and proposed source of repayment."
        },
        {
          "title": "Reconcile evidence",
          "detail": "Distinguish historical cash flow from assumptions about the new installation."
        },
        {
          "title": "Draft the credit memo",
          "detail": "Show which conditions are met and which evidence the approving officer still needs."
        }
      ],
      "centerZoneTitle": "Share the common facts",
      "upperBridge": {
        "title": "Send verified asset information",
        "line1": "The coordinator passes the authorized equipment ID and service date to both teams.",
        "line2": "Each reviewer records the source independently."
      },
      "lowerBridge": {
        "title": "Return separate evidence requests",
        "line1": "Credit requests updated payment details; underwriting asks about the new location.",
        "line2": "Requests are routed to the customer through the authorized contact."
      },
      "rightZoneTitle": "Review the proposed insurance exposure",
      "rightSteps": [
        {
          "title": "Classify the submission",
          "detail": "Identify the equipment and the location appearing on the application."
        },
        {
          "title": "Check risk information",
          "detail": "Look for the documentation the product rules require for the location."
        },
        {
          "title": "Record the referral",
          "detail": "Explain what remains open and send out-of-authority terms to the designated reviewer."
        }
      ]
    },
    "matrix": {
      "title": "Credit memo and underwriting file compared",
      "summary": "Open the final three rows for evidence of readiness, work rhythm and switching tracks.\n\nAn application involving equipment gives both roles work without giving them the same mandate. A credit analyst investigates how the borrower could meet scheduled obligations, which financial statements and cash-flow assumptions apply, and where documented support ends. An insurance underwriter reviews the property or activity named in the application and the terms and exposures that go with it. A common equipment number helps match the documents. It does not settle a new location, an unapproved limit or a financing decision.\n\nAsk which material can actually support the analysis. Credit staff can distinguish unrestricted cash available for the same period, projected receipts, existing obligations and a proposed payment. Insurance staff can distinguish an asset identifier, evidence of its location, the use reported in the application and requested coverage. Both can present issues to a reviewer. If a file lacks location evidence or an item is outside delegated authority, keep that issue open instead of treating a referral as an accepted result.\n\nFor an interview, design a paper case with two records and no genuine client information. In a credit note, name the proposed obligation, permitted evidence, dates and policy threshold, then distinguish recommendation from approval. In an underwriting note, identify the documentation, amount, relevant coverage and the right scope of delegation. Show which decision must wait. A neat ratio or percentage does not overcome missing evidence and never demonstrates permission to bind an insurer or release a loan.\n\nLook at the responsibilities behind a broad financial title. A bank may have personnel who collect documents, analyze repayment, review risk or approve a decision within limits. An insurance organization may distinguish producer activity, underwriting authority and administrative support. Read the employer job and the applicable state rules separately. Training and product knowledge can support work under an assigned scope. They do not let staff assume someone’s approval solely because an older condition or source is in the file.\n\nCareer progression has a visible evidence trail. An analyst can learn how to relate financial documents, record assumptions and clarify a decision that needs another reviewer. An underwriter can learn to assess a submission, apply a line-specific condition, preserve the relevant version and route an exception. If a starting job is all lead lists and intake, ask whether staff later see a reviewed conclusion and why it was accepted or returned. Request an anonymized example or discuss a hypothetical one.\n\nCompare terms through an actual written offer. Separate guaranteed pay from bonuses, deferred amounts and reimbursement. Ask how progression rewards responsibility for an evidence-backed recommendation, a product line, a supported exception or an independent review. Use the same location, level and schedule when comparing two offers. Check whether outside contact, licensing study, supervisory review or a seasonal workload is included, and count only guaranteed amounts when calculating a stable baseline.\n\nIt is useful to choose a situation in which the client asks for a different limit or wants to move a property to another site. Credit could still need updated payment and cash evidence. Insurance may need documentation for the new location and a distinct reviewer. A truly useful portfolio shows what evidence goes to which owner and what can be told to the client. It does not infer that a suggested option means the deal is approved.\n\nEmployment estimates and wage distributions apply to their own published occupational groups. The activity in a bank, broker, carrier or external service can alter the hours and expected responsibilities. Read where training, review and client communications sit rather than deciding from a broad title. Some jobs give you useful experience identifying sources but no opportunity to interpret cases. Others give a worker responsibility to explain alternatives to people who can act.\n\nA useful new-hire comparison goes deeper than one credit ratio or one insurance amount. Ask whether the role owns the source check, decision note and review feedback. A credit desk can explain whether a report includes money that is actually available when payment is due. An underwriting desk can explain whether the application and supporting documents name the current location and cover the proposed use. Either can prepare an exception for review, but expected approval stays off the current state.\n\nTake a small written case into the interview. One note has a borrower request, the applicable period, a source and an open assumption. A second puts the property, requested amount and missing place of use in separate fields. Ask which coworker receives each one, what it would take to give the client a response and whether a reviewer would accept a partial file. Follow the actual institution’s constraints and never use real account or policy details in the sample.\n\nIf the job includes monitoring after the initial decision, check what a changed condition triggers. A credit role may need to revisit a payment condition or assess exposure to new commitments. An underwriting role may need to review a different location, revised limit or changed activity under applicable terms. These different problems can train judgment beyond entering a quote or statement figure. Ask whether hours spent verifying and making later updates are included in the offer.\n\nWhen comparing roles, list what the organization expects from the first grade and the next. A lender might seek the ability to create an evidence-backed recommendation under review. A carrier might seek deeper experience in a product line or a specified level of assignment. Compare guaranteed pay and period, variable amounts, supervision and training. Similar current medians do not make the two job ladders interchangeable.\n\nAsk how the team monitors accepted terms after the initial review. One role may verify a repayment condition, while the other follows the relevant exposure and reporting conditions.",
      "roleAColumn": "Credit review",
      "roleBColumn": "Insurance review",
      "expandButtonLabel": "Show 3 more: Portfolio example, Workload question, Transferable work",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Core question",
          "roleA": "Can the borrower meet the proposed obligation?",
          "roleB": "Can the exposure be accepted on the requested terms?",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Deliverable",
          "roleA": "A recommendation with repayment assumptions and proposed conditions.",
          "roleB": "A risk assessment with proposed terms or an escalation record.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Input records",
          "roleA": "Financial statements, debt schedule, payment terms and liquidity evidence.",
          "roleB": "Application, location and asset details, and risk records required for the product.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "Works within approval limits and sends exceptions to the named credit officer.",
          "roleB": "Applies documented authority and refers decisions beyond it.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Portfolio example",
          "roleA": "Reconcile a model payment schedule and explain the weak assumption.",
          "roleB": "Compare a training submission with an eligibility checklist and document a referral.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Workload question",
          "roleA": "Ask whether work focuses on initial reviews, updates or problem loans.",
          "roleB": "Ask whether the desk handles one product line or a mix of submissions.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Transferable work",
          "roleA": "Evidence reconciliation transfers; learn insurance products and exposure classification.",
          "roleB": "Risk referrals transfer; build financial statement and cash-flow analysis skills.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The machine changes sites before installation",
      "summary": "An equipment loan and a commercial insurance review share a timeline but depend on different evidence.",
      "triggerLabel": "New site reported: ",
      "triggerBody": "The invoice matches the machine ID. The new receiving-site address is still unverified.",
      "triggerCaveat": "A matching invoice cannot prove the adequacy of the new site's documentation or repayment capacity.",
      "rows": [
        {
          "stage": "Risk memo update",
          "roleLabel": "Credit analyst desk",
          "tone": "roleA",
          "verifiedFacts": "The invoice identifies the requested purchase.",
          "openGaps": "The revised debt payment schedule has not been signed.",
          "actionAndApproval": "Flag the assumption and send the recommendation to the credit approver for disposition."
        },
        {
          "stage": "Coverage review",
          "roleLabel": "Underwriting desk",
          "tone": "roleB",
          "verifiedFacts": "The applicant reported an address change.",
          "openGaps": "The location and risk documentation remain open.",
          "actionAndApproval": "Request permitted evidence and refer decisions beyond the desk's authority."
        }
      ],
      "recoveryAcceptanceTitle": "When the packet is ready for review",
      "recoveryAcceptanceCriteria": "Both files point to the same verified asset while each shows its own missing evidence and approval owner.",
      "defenseLayerNote": "A verified asset ID can support both files. Neither approval substitutes for the other."
    },
    "payAndCerts": {
      "title": "National wage figures and job requirements",
      "summary": "The two national medians are close enough that employer, product line and assigned responsibilities are material to an offer.",
      "salaryHeading": "May 2025 U.S. annual employee wages",
      "salaryBody": "In May 2025, BLS OEWS lists U.S. national median annual wages of $83,510 for credit analysts (13-2041) and $81,370 for insurance underwriters (13-2053). The national gap is $2,140. Both figures refer to covered wage-and-salary employment, exclude the self-employed and describe occupational medians in U.S. dollars. National annual wage estimates in order P10, P25, P50, P75 and P90. Credit analysts: $56,250, $65,210, $83,510, $122,460, $169,230. Insurance underwriters: $55,530, $64,620, $81,370, $110,390, $145,160.\n\nWhen comparing offers, separate base pay and any performance incentive, and confirm which product or portfolio determines the workload.\n\nThe median does not establish a new hire's rate or an individual compensation plan.",
      "certs": [
        {
          "name": "Credit analysis work samples and approval limits",
          "officialScope": "O*NET identifies analyzing credit data and financial statements and preparing credit-risk reports as credit analyst tasks.",
          "workplaceBoundary": "A bank can hire for financial analysis while assigning approval to a different person or committee. The job announcement establishes required study and experience.",
          "verificationTips": "Show how you documented an assumption and sent an exception for decision. Ask whether the job recommends or approves credit.",
          "officialLinks": [
            {
              "label": "O*NET Credit Analysts task profile",
              "href": "https://www.onetonline.org/link/details/13-2041.00",
              "note": "See analysis and reporting tasks."
            }
          ]
        },
        {
          "name": "Insurance underwriting education and training",
          "officialScope": "BLS lists a bachelor’s degree as typical entry preparation for insurance underwriters and describes employer training and optional certification.",
          "workplaceBoundary": "Specific products require different training. An insurer sets the line of business and determines approval and referral rights.",
          "verificationTips": "Verify whether a designation is required or preferred, and ask which initial decisions receive supervisory review.",
          "officialLinks": [
            {
              "label": "BLS Insurance Underwriters preparation",
              "href": "https://www.bls.gov/ooh/business-and-financial/insurance-underwriters.htm#tab-4",
              "note": "See education, training and certification."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions before comparing offers",
      "interviewChecklistQuestions": [
        {
          "label": "Book of work",
          "question": "Does this role focus on small-business credit or another portfolio? What kind of insurance submissions would the other desk handle?"
        },
        {
          "label": "Delegation limits",
          "question": "How does a new analyst or underwriter earn authority, and how are exceptions recorded?"
        }
      ]
    },
    "checklist": {
      "title": "Which risk review would you like to write?",
      "summary": "Choose one deliverable and one working condition to ask about.",
      "skillsHeading": "Portfolio skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Separate cash flow from assumptions",
          "summary": "Demonstrate how a lender can check a recommendation against the debt schedule.",
          "interviewQuestions": [
            "Who reviews borrower projections before an approval request?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Classify an incomplete submission",
          "summary": "Show an evidence request tied to one insurance condition and an authority limit.",
          "interviewQuestions": [
            "When does a location change require the desk to refer the file?"
          ]
        }
      ],
      "conditionsHeading": "Decisions and deadlines",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Credit review periods",
          "summary": "Check how renewals and new applications share review time.",
          "interviewQuestions": [
            "Which stage sets the deadline for a credit memo?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Product specialization",
          "summary": "Decide whether a single line or a mixed intake queue suits you.",
          "interviewQuestions": [
            "What submissions are transferred to other specialist desks?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What information is the coordinator allowed to share between teams?"
      ],
      "crossTrackNote": "Both roles use risk evidence. Look for whether the decision is about repayment or the acceptability of exposure.",
      "offlinePrintHint": "Bring one short memo and mark the distinction between an observation, a recommendation and an approval."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: build a decision note",
      "summary": "Use the training file below. Pick the credit desk or the underwriting desk.",
      "publicLinks": [
        {
          "label": "Occupational underwriting task reference",
          "href": "https://www.onetonline.org/link/summary/13-2053.00#Tasks",
          "note": "Background only. Use the embedded file for the exercise."
        }
      ],
      "factSummary": "File E21. A company proposes equipment payments of $18,000 per quarter. The projected cash available for those payments is $24,000 in the same quarter. Training credit policy requires cash available to equal at least 1.4 times the payment. The application lists the old site and asks for a $180,000 insured amount. The desk may recommend terms up to $150,000 only for documented locations. The new address is missing.\n\nSenior underwriting reviews files over $150,000, and the credit officer decides exceptions. Asset ID M41 matches both files.\n\nUse the mock sheet for both tracks without identifying a real customer. On the credit reply, include the period, cash available, scheduled payment and comparison rule. On the underwriting reply, keep the requested amount, delegated limit and location evidence on three lines. Mark what can be verified before the file reaches the approving person. The equipment match proves that the records refer to the same asset and does not establish either a documented location or accepted terms.",
      "taskA": {
        "title": "Write a credit recommendation",
        "instruction": "Name the common asset and unresolved item. Compute payment coverage and say who handles an exception."
      },
      "taskB": {
        "title": "Write an underwriting referral",
        "instruction": "Name the common asset and unresolved item. Compute the amount above desk authority and say who receives the file."
      },
      "rubricTitle": "Review your recommendation",
      "rubricPassRule": "Meet the first two criteria and one desk criterion.",
      "rubricItems": [
        "Both: identify M41.",
        "Both: retain the new address as unverified.",
        "Credit: calculate the ratio, compare with the threshold and identify the credit officer.",
        "Insurance: calculate the amount over authority and name senior underwriting."
      ],
      "sampleAnswerA": "Asset M41 is confirmed; the new address is unverified. Coverage is $24,000/$18,000, about 1.33, below 1.4. Do not treat it as qualifying under the exercise rule. Refer any exception to the credit officer. Keep both quarter amounts visible in the calculation. The equipment match does not show that the proposed address is valid.",
      "sampleAnswerB": "M41 matches both files; the new address needs documentation. The request exceeds the desk limit by $30,000 ($180,000 minus $150,000). Hold the decision and route it to senior underwriting. Record both the amount over authority and the location gap. Do not treat referral as coverage or as a decision on credit.",
      "publicLinksHeading": "Underwriting reference: ",
      "factSummaryHeading": "Equipment file extract: ",
      "sampleAnswerALabel": "Credit recommendation example: ",
      "sampleAnswerBLabel": "Insurance referral example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore another finance decision",
      "summary": "Use a tool matching the next question in your search.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Related paths",
          "tone": "neutral",
          "title": "See other evidence-heavy finance roles",
          "description": "Contrast lending or insurance decisions with portfolio work.",
          "purposeHint": "Explore a third route",
          "ctaLabel": "Find a finance comparison",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Capture",
          "meta": "Interview notes",
          "tone": "neutral",
          "title": "Save a question about approval limits",
          "description": "Write down how you would confirm the difference between authority and a recommendation.",
          "purposeHint": "Reuse in an interview",
          "ctaLabel": "Capture a credit or insurance question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest",
          "meta": "Task choices",
          "tone": "roleA",
          "title": "Explore preferences across risk activities",
          "description": "Consider whether document analysis or judging terms holds your attention.",
          "purposeHint": "Use early in your career search",
          "ctaLabel": "Explore interest in risk work",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Review conditions",
          "tone": "roleB",
          "title": "Assess your preferred review rhythm",
          "description": "Consider deadline concentration, exception decisions and client follow-up.",
          "purposeHint": "Use to evaluate your work environment",
          "ctaLabel": "Explore your review work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Profiles of the two occupations",
      "profileLinks": [
        {
          "label": "Credit analyst occupation details",
          "href": "/en/career/jobs/credit-analysts"
        },
        {
          "label": "Insurance underwriting occupation details",
          "href": "/en/career/jobs/insurance-underwriters"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "What is the core difference between the jobs?",
        "answer": "Credit analysis tests repayment capacity. Insurance underwriting judges whether the proposed exposure meets product terms and what needs review."
      },
      {
        "id": "pay",
        "question": "Does one occupation consistently pay more?",
        "answer": "The national estimates differ by $2,140, but compare the actual offers at the same level and location. Separate guaranteed pay from incentives, then ask what activates the bonus. A desk that only collects submissions has different responsibilities from one that analyzes repayment or makes delegated underwriting decisions. Confirm which duties affect the job grade.\n\nAt the same city and level, multiply monthly base by guaranteed pay months. Keep approval, renewal and portfolio bonuses conditional. A grade with written credit recommendations or coverage assessments has duties beyond uploading documents. Ask who signs exceptions and who can review outcomes."
      },
      {
        "id": "entry",
        "question": "What work sample demonstrates readiness?",
        "answer": "For credit, connect a proposed repayment to dated cash-flow evidence. For underwriting, show how you compare an application to documented acceptance terms and escalate an exception."
      },
      {
        "id": "tools",
        "question": "Can software make the whole decision?",
        "answer": "Software can reconcile fields or mark an incomplete application. Reviewers verify sources and document exceptions according to their approval authority."
      },
      {
        "id": "move",
        "question": "Which skills transfer across both roles?",
        "answer": "Evidence reconciliation and concise decision notes transfer. The additional study is typically product rules on the insurance side and cash-flow analysis on the credit side."
      },
      {
        "id": "authority",
        "question": "Who makes the final call?",
        "answer": "The assigned credit or underwriting authority makes the decision under the employer's policy. A recommendation can be a separate step."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupations",
        "title": "U.S. occupational tasks and pay",
        "links": [
          {
            "label": "Credit analyst task and decision work",
            "href": "https://www.onetonline.org/link/summary/13-2041.00#Tasks",
            "note": "Compare the roles by the decisions being supported."
          },
          {
            "label": "Risk selection and referral duties",
            "href": "https://www.onetonline.org/link/summary/13-2053.00#Tasks",
            "note": "Use the underwriting occupation, not claims adjustment."
          },
          {
            "label": "BLS national occupation wage and preparation rows",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Read rows 13-2041 and 13-2053."
          }
        ]
      },
      {
        "id": "oen-pay",
        "title": "National employee wage evidence",
        "links": [
          {
            "label": "Credit analyst May 2025 wage source",
            "href": "https://www.bls.gov/oes/",
            "note": "Use the national May 2025 table, occupation 13-2041."
          },
          {
            "label": "Insurance underwriter national wage row",
            "href": "https://www.onetonline.org/link/localwages/13-2053.00",
            "note": "Read the national 2025 median for SOC 13-2053."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Credit analysts national wage data",
            "href": "https://www.onetonline.org/link/localwages/13-2041.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Insurance underwriters national wage data",
            "href": "https://www.onetonline.org/link/localwages/13-2053.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "credit-analysts-vs-insurance-underwriters",
    "locale": "zh-TW",
    "title": "授信分析師 vs 保險承保審查人員：同一標的，兩種審查",
    "description": "比較企業還款來源與保險承保條件，從送審文件、核決權限到勞動部薪資職類，判斷更想承接哪種工作。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一家工廠要用分期取得新設備，也要在新廠辦投保。授信分析師查的是還款來源夠不夠；核保人員查的是新址和標的是否符合商品承保條件。喜歡拆財報與還款假設，可以先看授信。喜歡核對投保風險與商品條件，可以留意核保職缺。",
      "roleA": {
        "badgeTitle": "授信分析師",
        "riasecLabel": "何倫 前三維 CEI",
        "aliases": "授信審查、徵授信分析",
        "keywords": "還款來源、徵信、核決意見"
      },
      "roleB": {
        "badgeTitle": "保險承保審查人員",
        "riasecLabel": "何倫 前三維 CEI",
        "aliases": "核保人員、承保審查",
        "keywords": "投保資料、標的風險、送審"
      },
      "interviewBoundaryTitle": "面談先確認核決與轉呈",
      "interviewBoundaryQuestions": [
        "授信意見送出後，哪一層可以核准例外？",
        "核保案件在哪些條件下必須送主管決定？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CEI 與 CEI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "共用設備資訊，分開留存兩份審查意見",
      "summary": "借款或保險團隊各自把資料轉成可追查的簽核紀錄。",
      "ariaLabel": "兩組審查者由設備編號和啟用日期對齊資料，再分別送審",
      "leftZoneTitle": "授信端查還款來源",
      "leftSteps": [
        {
          "title": "圈出還款約定",
          "detail": "把提案金額、付款日和還款來源放在一起看。"
        },
        {
          "title": "辨認事實和假設",
          "detail": "確認哪筆有帳冊或入帳紀錄，哪筆屬預估。"
        },
        {
          "title": "交付徵授信意見",
          "detail": "備註不足資料和核決人可以覆核的憑據。"
        }
      ],
      "centerZoneTitle": "資料交接的兩個節點",
      "upperBridge": {
        "title": "交付共通證據",
        "line1": "將可共享的設備序號和啟用日期交給兩組。",
        "line2": "在兩邊工作紀錄保留來源。"
      },
      "lowerBridge": {
        "title": "取回不同的補件要求",
        "line1": "付款證明給授信，新廠資料給核保。",
        "line2": "透過已授權窗口聯繫。"
      },
      "rightZoneTitle": "核保端審查標的風險",
      "rightSteps": [
        {
          "title": "確認投保範圍",
          "detail": "將投保文件的標的與使用地點對齊。"
        },
        {
          "title": "檢查缺件及授權",
          "detail": "標註需補文件與必須送上一層的原因。"
        },
        {
          "title": "留下核保結論",
          "detail": "記載條件、審查人及後續回覆窗口。"
        }
      ]
    },
    "matrix": {
      "title": "兩種審查各交什麼",
      "summary": "首四列是審查重點，展開三列看面談準備、工作條件和轉職。\n\n企業申請設備時，授信分析先核實際付款、同一期間可用的資金及政策條件；核保人員則查設備、地點、用途、危險因子及投保條件。共用標的是一回事，可以動用現金、地點已經核實、是否有權接受額度是不同的事。收件表應每項留下目前所見與仍缺的原件。\n\n一份完整的授信回件會寫財務資料、報表日期、承擔債務、資金流和能否適用政策。核保回件可交保險標的、用途、受理文件、需要找哪個人談的條件與仍須呈核。業主換廠址時，原有條件不應照搬。從新地址、業務與時間重新核，列哪個證據可以確認、哪個仍未到件。\n\n職涯可用一張自己準備的設備紙本分兩個樣本。信用側要讓次一位查期限、現金及約定付款，說明建議和決定。核保側列標的、提出的保險條件、額度或地點缺口，待適當主管查看。兩張皆不可對外說已核就能交割，也不要將同一公司、姓名或過往保單自行填入示範。\n\n工作地點可能在授信管理、分行、企業金融、產物保險或其他服務。面談可問是否讀報表後還要跟收件、訪談、對帳或售後；核保側可能處理不同風險領域，先核分工、審查人、所需資料與對外流程。內規、保險業務與個人授權不能靠文字職稱判斷。\n\n問新人在到職階段最先經手的是可核財務文件、客戶基本資料或承保異常，再看可以在誰指導下做完整檔案。只幫忙上傳、排序與追聯絡不見得會做分析或對受理條件負責。有書面回件和對應處理人員時，較能辨認這個工作能養成怎樣的取捨能力。\n\n待遇除固定外，可以查個人或部門績效、具條件獎金、是否遞延、訓練與交通成本。信用工作核分析範圍和負責的業別，核保核商品線、可接受的額度、需幾級覆核及由誰統籌。工作工時、處理錯誤或跟進例外是否在給付方法中，先看聘書；不能用公司承保額、貸款額或歷史佣金估個人薪水。\n\n用一份合約改動看職位能力：公司擴產前需要查那些可以支付的錢，設備移到不同場所還得重新核使用條件，兩位可以一起交換有權處理的資料。比較哪條原則會阻擋案子，就能看出是業務、分析或核決。若要處理不同客戶資源，按適用法規及單位授權核是否可共用，不為做作品取用資料。\n\n進階職等還會看業務深度。授信可從逐張核對做到寫出能復現的推估及有條件的例外，承保可從受件做到對一範圍產品和風險建立可覆核的建議。看所需課程、評核與支援，不是單純提高案件數。現有工作若沒有跟到兩端決定機會，可先以匿名紙上交接示範如何留版本及變動時間。\n\n也可從企業換據點讀到兩個部門的變化：授信要重新核現金流、付款期間、對用途的約定及已有債務，核保要看設備在哪、用途是否改變、條件要由哪一級覆核。兩人可以共用資產索引，不可互用對方的承諾。紀錄裡增加日期與有權人的回覆，更能讓接手者判斷到哪一個關卡。\n\n新進職缺意義取決於會交哪些文書。授信可能從財報、現金與授權往風險報告走；核保可能從申請欄、產物、保費或限額往審查意見走。有的單位只讓新人核收入和整理客戶檔，或核保只貼附件。問往下有無機會跟到驗證、退件、例外和需研習的規則。\n\n談兩份薪酬時，不只要查自己有多少件、多少客戶或能不能參加紅利。也核每階段需多久、提報哪種案可以拿到評閱、收入依固定、績效或延期付，以及出差、假日支援和專項訓練是否計費。授信和核保皆可學實務判斷，這些條件會影響下一年能負責的事項，應和保障額一起看。\n\n若是同一集團的業務，兩邊是否可分享與申請人相關的文件，仍按適用服務與明訂權責。要做作品只用自己編寫的號碼和申請，列出目前缺點、落在實際用途、金額或期間。例如保險用途要問投保書與地點，信用用途另需資金與還款依據。主要價值是能辨認何種申請交哪一個決定者。\n\n從通過或退回的紀錄看出長期適配。有的人喜歡查企業能否履約和還款，有的人習慣把標的和保單條件逐項交回，兩者也會在一線遇到客戶聲稱已取得允許。能保留本次實際核過的版本及未決欄，比直接接案能減少誤給資訊。面試可帶一份這樣的離線回件，並核哪種部門在真正處理。\n\n若工作需要案件定期複審，可問授信端哪項還款條件及佐證需再核，承保端要檢查地點、用途或保障範圍的哪一項，從實際回件判斷自己更適合追蹤還款條件還是界定保障範圍。",
      "roleAColumn": "企業授信",
      "roleBColumn": "保險核保",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "核心提問",
          "roleA": "這家公司能依合約償還嗎？",
          "roleB": "投保標的與使用地點符合哪種承保條件？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "成果",
          "roleA": "還款來源分析、風險意見和待補證據。",
          "roleB": "核保條件、風險說明及送審紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "會讀的文件",
          "roleA": "財報、借款資料、還款明細與徵信紀錄。",
          "roleB": "投保申請、設備用途、新址與商品要求的佐證。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "授權邊界",
          "roleA": "提出授信建議，送有權人員核決。",
          "roleB": "在商品授權內審定，超出時按規則送審或確認分保。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "面談作品",
          "roleA": "練習把一份財報轉成可追溯的還款來源說明。",
          "roleB": "用教學申請文件展示如何提出補件與送審。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作條件",
          "roleA": "問新增授信、續審和追蹤工作如何分配。",
          "roleB": "問依險種分案，還是同時承接不同產品的投保資料。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "職涯轉向",
          "roleA": "用徵信與審查經驗，加強商品和標的風險知識。",
          "roleB": "保留送審和紀錄能力，再補財務分析及債務計畫。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "新機臺要改放另一座廠房",
      "summary": "練習由專案窗口把一份採購紀錄交給兩個審查單位。",
      "triggerLabel": "序號已核，投保地點待查：",
      "triggerBody": "採購收據與明細序號一致，申請資料仍寫先前地址。",
      "triggerCaveat": "序號一致只驗證設備身分，兩條審查線還各有待辦。",
      "rows": [
        {
          "stage": "查還款條件",
          "roleLabel": "授信端",
          "tone": "roleA",
          "verifiedFacts": "採購金額可由已核單據查到。",
          "openGaps": "新版分期文件仍缺核章。",
          "actionAndApproval": "列為送核條件並記下待補人。"
        },
        {
          "stage": "查保險條件",
          "roleLabel": "核保端",
          "tone": "roleB",
          "verifiedFacts": "送審人有提出廠址變更。",
          "openGaps": "新地址和商品要求的場所資料尚未核實。",
          "actionAndApproval": "補列文件要求，超授權時送指定人審查。"
        }
      ],
      "recoveryAcceptanceTitle": "做到哪裡才交給下一位",
      "recoveryAcceptanceCriteria": "附來源、時間、待查資料與核決角色，讓接手人可以重查各自的結論。",
      "defenseLayerNote": "不要從某份文件的審查通過推定另一份也已核決。"
    },
    "payAndCerts": {
      "title": "看臺灣職類表時先對照行業標籤",
      "summary": "信用及貸款人員是合併職類；表內數字能提供參照，但沒有兩張個別聘用單。",
      "salaryHeading": "兩張表中的月薪與全年所得",
      "salaryBody": "勞動部職類別薪資調查表 3 各行業合計，信用及貸款人員平均經常性月薪新臺幣 61,554 元（114 年 7 月），113 年全年平均所得 116.9 萬元；承保審查人員則為 51,103 元和 84.0 萬元。\n\n表 13 涵蓋金融及保險業，信用及貸款人員的所引子列限銀行業，為 64,608 元與 115.7 萬元；承保審查人員的所引列為 51,103 元與 84.0 萬元。子列範圍不同，不能將兩組數字當作個別職缺的待遇差。\n\n面談可把本薪、績效制度和例外審查責任分開問。授信職缺還可核對是否包括貸後業務，核保職缺則要看險種、案件量與核決權。",
      "certs": [
        {
          "name": "銀行徵信進修和授信覆核",
          "officialScope": "銀行公會會員徵信準則列有徵信人員持續進修與徵信作業規定。",
          "workplaceBoundary": "徵信是信用判斷的資料與意見。授信是否核准、核決額度與可向客戶承諾的條件由銀行分工。",
          "verificationTips": "問是否需徵信相關進修、工作覆核人及超過額度時的送審方式。",
          "officialLinks": [
            {
              "label": "銀行公會會員徵信準則",
              "href": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
              "note": "見徵信作業和人員進修。"
            }
          ]
        },
        {
          "name": "核保人員的資格與簽署範圍",
          "officialScope": "金管會《保險業招攬及核保理賠辦法》定義核保人員，並規範資格、職掌與在職訓練等內部制度。",
          "workplaceBoundary": "須分清核保、招攬和理賠。承保簽署及例外條件按保險公司的制度執行。",
          "verificationTips": "問擬任險別、核保人員資格證明、承保簽署層級，以及哪些案件須另送覆核。",
          "officialLinks": [
            {
              "label": "金管會保險業招攬及核保理賠辦法",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006828",
              "note": "見核保人員定義、任用資格和職掌。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "同時查看待遇和權限",
      "interviewChecklistQuestions": [
        {
          "label": "職等",
          "question": "授信報告由誰覆核？升任有權核決人時，職級與待遇是否會改變？"
        },
        {
          "label": "績效條件",
          "question": "核保案件改送主管時，原承辦人的績效怎麼列？"
        }
      ]
    },
    "checklist": {
      "title": "盤點你想接的審查案件",
      "summary": "各選一項技能與工作條件，用於比較金融或保險職缺。",
      "skillsHeading": "用作品說明怎麼判讀",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "拆出還款來源",
          "summary": "讓核決人可以從每一筆估算回查原始證據。",
          "interviewQuestions": [
            "新人會需要自行與客戶釐清現金流變動嗎？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "寫有理由的補件項目",
          "summary": "用範例連結缺少資訊、相應的承保條件和送審窗口。",
          "interviewQuestions": [
            "變更投保地點後，核保團隊需等哪一份書面資料？"
          ]
        }
      ],
      "conditionsHeading": "核對案源與期限",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "授信案件進度",
          "summary": "留意工作量是否含既有企業的定期複審。",
          "interviewQuestions": [
            "同時要處理徵信訪談和撰寫報告嗎？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "險種分派",
          "summary": "看看自己是否願意長期累積單一險種的證據判斷。",
          "interviewQuestions": [
            "遇到保額超限，從哪個窗口查核核決進度？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "經客戶授權後，哪些設備資料可在兩組共用？"
      ],
      "crossTrackNote": "兩線都有資料審查，具體差異在意見最後要支持還款風險還是承保風險。",
      "offlinePrintHint": "面談前挑一份去除機密資訊的示例，拆出來源、意見和核決人。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：寫一張核決前摘要",
      "summary": "任選授信或核保一軌，用這份教學資料寫摘要。",
      "publicLinks": [
        {
          "label": "投保風險評估職務參考",
          "href": "https://www.onetonline.org/link/summary/13-2053.00#Tasks",
          "note": "背景資料。作答所需條件已列於下面。"
        }
      ],
      "factSummary": "設備 E31 已核對，新廠址無證明。單季可還款現金新臺幣 28 萬元、約定付款 20 萬元。\n\n教學授信門檻為 1.5 倍，授信主管才能核准例外。投保 120 萬元，初審上限 100 萬元且地址需有證，超額由核保主管決定。\n\n紙面資料只核 E31 同一項設備。信用單分本季可用於還款的現金、同季付款與倍數門檻，不將額外月份的金額算入。核保回件分申請、初審上限與新廠址證明；沒有地址資料就記待補，不能用設備已核替代。\n\n兩份送審都要把現況與建議分行，另寫對方收到後要核的下一項。不更改真實申請內容或寫已獲准。\n\n另問職缺是否會負責審查條件，不只看有沒有按期結案。書面材料如何保留未可使用的資訊，能看出職務有無審核深度。",
      "taskA": {
        "title": "授信摘要",
        "instruction": "確認設備和缺件，算現金對還款的倍數，與門檻比對並寫核決人。"
      },
      "taskB": {
        "title": "核保摘要",
        "instruction": "確認設備和缺件，算保額超過初審上限多少，註明送審對象。"
      },
      "rubricTitle": "自評條件",
      "rubricPassRule": "兩項共用條件加一項所選路線條件。",
      "rubricItems": [
        "共用：確認設備 E31。",
        "共用：新廠址留在待查。",
        "授信：寫倍數、門檻與例外核決權。",
        "核保：寫超限金額及應交核保主管。"
      ],
      "sampleAnswerA": "確認 E31，新廠址待補。28 ÷ 20＝1.4 倍，小於 1.5 倍。若要審例外，交授信主管核決。 先附本季現金與付款的原數，寫這次未達常規，不對外承諾授信。廠址仍待補證。",
      "sampleAnswerB": "E31 可核，新地址無證。120 − 100＝20 萬元，超出初審上限，應交核保主管審定。 金額超初審上限及新址無證分開留。若上級沒有答覆，把核保狀態維持待審，不把設備已核對寫成可接受。",
      "publicLinksHeading": "風險職務：",
      "factSummaryHeading": "設備文件：",
      "sampleAnswerALabel": "授信摘要範例：",
      "sampleAnswerBLabel": "核保摘要範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "延伸比較金融審查工作",
      "summary": "選一條符合下一個職涯問題的路線。",
      "cards": [
        {
          "id": "compare",
          "badge": "看相鄰職務",
          "meta": "案源與簽核",
          "tone": "neutral",
          "title": "比較其他金融風險工作",
          "description": "看看工作重心也可能落在授信作業、保單管理或其他審查。",
          "purposeHint": "還在看不同方向時使用",
          "ctaLabel": "換一組金融職務對照",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "留存問題",
          "meta": "面談重點",
          "tone": "neutral",
          "title": "記下核決與送審條件",
          "description": "先整理想問的案源、客戶授權與責任層級。",
          "purposeHint": "用在面談前後",
          "ctaLabel": "記錄一條金融職缺問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "想探索活動",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "看看自己喜歡查報表或商品",
          "description": "回想在哪種文件判讀或證據對照上更能投入。",
          "purposeHint": "工作方向不明確時參考",
          "ctaLabel": "檢視金融任務偏好",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "想確認環境",
          "meta": "工作型態",
          "tone": "roleB",
          "title": "比較個案審查的工作節奏",
          "description": "評估限期交件、不同商品和跨層級溝通的負擔。",
          "purposeHint": "已有招募資料時對照",
          "ctaLabel": "探索審查工作風格",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "分別讀取職務檔案",
      "profileLinks": [
        {
          "label": "授信分析師工作檔案",
          "href": "/zh-TW/career/jobs/credit-analysts"
        },
        {
          "label": "保險承保審查人員職務資訊",
          "href": "/zh-TW/career/jobs/insurance-underwriters"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "授信分析與核保都在審查風險，最大的差異是什麼？",
        "answer": "授信審查問借款人能否還款；核保審查問商品是否能承擔標的風險。共用的設備資料只是起點。"
      },
      {
        "id": "salary",
        "question": "勞動部表 13 可以看出哪份聘用一定比較高嗎？",
        "answer": "表 13 是職類資料。比較同縣市、職等的職缺，可先拆本薪和獎金觸發條件，再看是否只負責收件補件，或能做還款分析、依授權核保。後者是否影響職等與績效，應看聘用文件。\n\n同縣市同等級，本薪乘書面保證發薪月數。放款、出單或續保獎金只在觸發條件成立才算。授信看撰寫建議及複審，核保看風險判斷及例外送核。只收件而沒有覆核權，不能以獨立權責的職等估薪。"
      },
      {
        "id": "entry",
        "question": "面談作品可以做什麼？",
        "answer": "授信可準備一份可查證還款來源的分析摘要。核保可做一份對應商品條件的補件原因和送審記錄。"
      },
      {
        "id": "handoff",
        "question": "兩種職務都能直接核准嗎？",
        "answer": "實際權限以單位授權為準。面談可請對方說明何時可自行審定、什麼情形必須送主管。"
      },
      {
        "id": "software",
        "question": "系統能代替審查人員核決嗎？",
        "answer": "系統可標示缺件、比較欄位並記錄異動。是否適用例外條件仍應由權責人核決。"
      },
      {
        "id": "transition",
        "question": "核保轉授信還要補哪一種技能？",
        "answer": "先練財報、債務和還款來源如何互相驗證。原有對照證據及記錄轉審的習慣仍可沿用。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw",
        "title": "臺灣薪資職類原表",
        "links": [
          {
            "label": "勞動部表 3 各行業合計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "讀信用及貸款人員與承保審查的職類列。"
          },
          {
            "label": "勞動部表 13 金融及保險業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435013.ods",
            "note": "注意銀行業子列，切勿混讀。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "職務分工資料",
        "links": [
          {
            "label": "信用分析任務與工作內容",
            "href": "https://www.onetonline.org/link/summary/13-2041.00#Tasks",
            "note": "美國職務資料，僅作工作內容對照。"
          },
          {
            "label": "承保審查任務與工作內容",
            "href": "https://www.onetonline.org/link/summary/13-2053.00#Tasks",
            "note": "美國職務資料，可參考商品與風險判讀。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cytogenetic-technologists-vs-medical-and-clinical-laboratory-technologists",
    "locale": "zh",
    "title": "细胞遗传学技师 vs 临床检验技师：两种检验记录由谁复核？",
    "description": "对照染色体专科记录和常规检验台的质控交接，核入行条件、签发边界和行业工资范围。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一份送检登记下有两项申请。一个要保证染色体图档能追到正确病例，另一个要确认常规检验结果连着相应质控记录。想专注核型资料和专科病例，可看细胞遗传实验室。想在医院检验台处理更广的检验类别，要核临检岗位实际轮转和审核授权。",
      "roleA": {
        "badgeTitle": "细胞遗传学技师",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "细胞遗传检验方向",
        "keywords": "病例编号、核型资料、专科审核"
      },
      "roleB": {
        "badgeTitle": "临床检验技师",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "常规临检方向",
        "keywords": "标本记录、质控文书、检验审核"
      },
      "interviewBoundaryTitle": "面试带上两份交接问题",
      "interviewBoundaryQuestions": [
        "哪几类专科图档由新入职人员整理，谁负责最终审核？",
        "轮转时哪些项目需要重新考核才能独立承担？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IRC 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "两项申请怎样进入各自的审核队列",
      "summary": "同一临床科室的申请可以分别处于待核或已审核状态。",
      "ariaLabel": "专科图档与常规质控分别入列，在申请编号和审核状态处对齐",
      "leftZoneTitle": "细胞遗传记录侧",
      "leftSteps": [
        {
          "title": "核申请和病例号",
          "detail": "对照病例与工作清单中所列的标识。"
        },
        {
          "title": "整理图像索引",
          "detail": "注明哪份资料能归到当前病例，哪份仍需复核。"
        },
        {
          "title": "注明局限及待办",
          "detail": "把尚不能用来得出结论的内容交专科审核人。"
        }
      ],
      "centerZoneTitle": "同一科室需要的状态",
      "upperBridge": {
        "title": "登记申请与收件信息",
        "line1": "按授权向对应检验组提供申请号和收件状态。",
        "line2": "两项申请分别管理。"
      },
      "lowerBridge": {
        "title": "回传两条审核进度",
        "line1": "记录各自的待核原因和负责窗口。",
        "line2": "一项已完成，不能同时关闭另一项。"
      },
      "rightZoneTitle": "常规检验记录侧",
      "rightSteps": [
        {
          "title": "查标本与申请信息",
          "detail": "核对标本号与所属检验项。"
        },
        {
          "title": "核质控记录齐不齐",
          "detail": "记录结果和质控文书的当前审核状态。"
        },
        {
          "title": "完成异常交接",
          "detail": "将例外项和附带记录送常规组指定审核人。"
        }
      ]
    },
    "matrix": {
      "title": "两岗分别维护哪种证据",
      "summary": "展开最后三行，看准入准备、班次安排和方向切换。\n\n两类检验岗位都需要身份准确、记录能回查，但做决定时看的是不同材料。遗传专门岗位会核申请、图档和编号关系，分清是谁上报、哪次复核及哪个文件属于哪项。普通临床检验要维持受理、过程和质量复核的范围。只拿到大类项目名称，不足以说明负责制备、判读、复核或授权签发。\n\n当一个标识和另一个档案冲突，岗位不能假定常见的拼写就正确。先把可用的两个版本、登记来源、当前待确认的责任人员和回件条件列出来。收到缺失质量文件时，先核它等于同一项任务、同一次复核并可供本单位使用。实际身份信息与医学内容需要由合资格人员和机构处理。\n\n准备求职作品可只做去身份的纸面索引，不需要任何样本、实验或医学解释。给读者看哪些编号确实对应、哪些需要另补到件、何时才能记已覆核。想走专门遗传检验可练材料追溯和关联规则，想走一般检查可练质量流程、不同来源的录入、结果归档。提前说明已获操作或审核授权的范围。\n\n同一机构有些机会在登记、工单准备、分析更完整或质量管理，都会需要不同训练。可问职位是否在屏幕复核、一般临床记录、指定专业部门或支持核对。参照现行职业准入、组织资质与受雇职能。取得证照不等同能在每个单位签任何文件，接收、制备、记录及复核由实权人员分配。\n\n待遇比较要考虑夜班、轮班、交接频率、培训及是否负责特殊记录。一个岗位可能按普通检验和科室排班工作，另一个较多使用专题工作清单或处理缺项，新人要问何时能从登记移动到有资格的文书复核。用同地同级的基本待遇和真实有薪时数折算，切勿凭仅一次公告用法认定值班频率。\n\n看工作对外服务时，先问目前读取的是哪份业务记录、何处存储、如果有不一致如何留原证。可由待核人员写缺口交下一位，但不能通过工单上的解决状态发布结果。让求职者选是要守住专门图档与病例索引，还是给更宽的质量流程提供基础。看复核方法在不同项目有何相关，再读机构资格。\n\n过去有医院或实验室经历，可展示纸上明确应追的标识和档案、哪些不应给无权人，以及正式审核后如何更新历史。没有原始文书不展示真实案例，自己做出两个容易混的匿名编号练习即可。岗位说明里写团队协作，要确认哪个岗位有权改资料、谁检查、何时能见到合格的反馈，不与专业资质相混。\n\n两个岗位都需要交接档案，遇到试做或面试可以分别完成身份核对和质量材料定位。一份记录需要留相关号码、一致与否及应与哪个原件匹配。另一份需要把当次查核表、应用版本和待回复的窗口列清。文字上不要把某条缺证直接当成对整个检测工作的评价，更不从同一项名称推定病例状态。\n\n选要学的方向时，读岗位确实要经手的文书和证照。一般检验的支持材料由各专业团队提供，专门岗位可能要熟悉更精细的资料管理与审核习惯。可以比较是否要搬运材料、录入申请、复核档案或查对每天不同日期的结果，看有谁在按授权管理，岗位是否只能按手册查询。\n\n工资要把每一班次的责任、报告与受监督的时间拆开。能读文书并提出正确问题，和被授权处理正式材料可能落在不同训练与职等。兼多个实验区域或夜间是否需要额外给付，是否会得到带教、加班多久、请假能不能调班，都要问用人单位，不能从科室或执照推知。\n\n想从其他工作转过来，可用匿名样本练版本一致。先问缺哪份有权的资料，写页号、时间、对应标识或材料所有者，不交个体医学内容。纸上核件用在简历时，强调曾做的记录、审核路径及需另请他人确认的条件，不能用描述推断可在真实场地做相同程度的检验。\n\n遇到多科室交班，核是转发一条异常、确认业务资料还是交有权人员正式审查。把检验文书放在自己的保护范围，不能用一次全组已齐的口头说法代替每个缺项的核对。",
      "roleAColumn": "遗传专科检验",
      "roleBColumn": "常规检验台",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要交件",
          "roleA": "能回查到病例的图像与核型资料，另列局限。 细胞遗传方向可涉及核型档案，项目由机构授权确定。",
          "roleB": "按申请整理的检验结果和质控、异常记录。 这里对照医院血液或常规临检台的结果交接。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "最先核的编号",
          "roleA": "病例号、专科申请号与图档索引。",
          "roleB": "标本号、检验申请和对应的当班记录。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "需要升级的异常",
          "roleA": "图档标识不一致或证据不足。",
          "roleB": "辅助质控文书不齐，审核状态待查。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "权限",
          "roleA": "给专科审核人提供可追溯资料。",
          "roleB": "将常规检验台结果及质控一并送对应审核人。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "招聘准备",
          "roleA": "核专业、培训经历和专科技能评估。",
          "roleB": "核学历、专业技术职务资格和实际轮转要求。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作节奏",
          "roleA": "问专科病例积压时如何交接、谁协调审核。",
          "roleB": "问急件和例行申请在哪些班次集中分派。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "转岗时补什么",
          "roleA": "已有追溯能力可用，再核常规检验台各项目要求。",
          "roleB": "补染色体图档的术语、归档和专科审核培训。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "两项申请同时显示待审",
      "summary": "用纸面教学案例练习记录交接，不出具检测或医学判断。",
      "triggerLabel": "专科号不一致，常规组缺附件：",
      "triggerBody": "两条申请均登记，专科索引标识冲突，常规台质控审核记录没有附上。",
      "triggerCaveat": "保留原始记录，请对应审核人分别确认。",
      "rows": [
        {
          "stage": "标记图档疑问",
          "roleLabel": "专科记录侧",
          "tone": "roleA",
          "verifiedFacts": "两个号码在不同记录上。",
          "openGaps": "目前不能确认图档属于哪一个病例。",
          "actionAndApproval": "标明来源和差异，交专科审核。"
        },
        {
          "stage": "标记附件缺项",
          "roleLabel": "常规检验侧",
          "tone": "roleB",
          "verifiedFacts": "报告草稿与申请号已能对应。",
          "openGaps": "缺相关质控复核附件。",
          "actionAndApproval": "将草稿与缺项送本组审核人并记录状态。"
        }
      ],
      "recoveryAcceptanceTitle": "两组回传什么",
      "recoveryAcceptanceCriteria": "各自说明原始资料、待核项、审核人和当前状态。",
      "defenseLayerNote": "核过编号不等于完成质控审核，两种信息分开记录。"
    },
    "payAndCerts": {
      "title": "单位工资背景和机构岗位条件",
      "summary": "卫生和社会工作的工资表只能提供行业背景。",
      "salaryHeading": "2025 年城镇单位行业年平均工资",
      "salaryBody": "2025 年国家统计局表 2、表 5 中，卫生和社会工作城镇非私营单位就业人员税前年平均工资为 146,266 元，城镇私营单位为 75,631 元。\n\n两岗所引相同，是同一套行业数据，不足以判断两种检验岗的工资差。\n\n比较检验科、专科机构等职位时，要把基本薪酬、夜班、岗位职责和专业资格要求逐项对齐。带专科名称的岗位，也要看实际负责的项目与审核权限。",
      "certs": [
        {
          "name": "临床实验室专业岗位条件",
          "officialScope": "《医疗机构临床实验室管理办法》第十二条要求相关专业学历和相应专业技术职务任职资格。",
          "workplaceBoundary": "这是属于该办法适用范围的机构岗位条件。能力考核和报告审核还取决于实际业务分工。",
          "verificationTips": "向检验科核实所需专业、资格和本岗位能力评估。",
          "officialLinks": [
            {
              "label": "临床实验室管理办法第十二条及报告要求",
              "href": "https://wjw.wuxi.gov.cn/doc/2023/02/13/3881836.shtml",
              "note": "分开核对任职资格和报告出具。"
            }
          ]
        },
        {
          "name": "临床医学检验技术职称考试",
          "officialScope": "2026 年卫生专业技术资格考试专业目录列有临床医学检验技术，具体级别按考试目录和地区报考通知核对。",
          "workplaceBoundary": "目录说明临床检验技术专业范围。细胞遗传岗位的院内培训、报告与复核权限须另查。",
          "verificationTips": "向医院确认该岗位属于哪个专业代码、职称或培养路径，以及哪些报告由授权签发人核准。",
          "officialLinks": [
            {
              "label": "福建省卫健委全国卫生专业技术资格考试目录",
              "href": "https://wjw.fujian.gov.cn/xxgk/zfxxgkzl/zfxxgkml/wszh/rsgl/202512/P020251212753866907793.pdf",
              "note": "定位临床医学检验技术相关代码。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "向实验室问清两件事",
      "interviewChecklistQuestions": [
        {
          "label": "独立工作",
          "question": "新员工完成哪些评估后可承担岗位项目？"
        },
        {
          "label": "排班与薪酬",
          "question": "专科和常规检验台是否共用值班，夜班和额外响应如何计薪？"
        }
      ]
    },
    "checklist": {
      "title": "选一份你愿意负责的检验档案",
      "summary": "先评估对资料的兴趣，再核你能接受的交接节奏。",
      "skillsHeading": "纸面能力样例",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "病例索引",
          "summary": "把同一病例的资料与异常标识整理清楚。",
          "interviewQuestions": [
            "专科审核前必须交哪几项索引？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "质控附件追踪",
          "summary": "用教学表核报告及其附件是否对应。",
          "interviewQuestions": [
            "夜班遗漏附件由谁负责补交？"
          ]
        }
      ],
      "conditionsHeading": "工作范围",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "专科带教",
          "summary": "确认培训后能承担哪类资料整理。",
          "interviewQuestions": [
            "什么时候可参与专科审核准备？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "轮转与复核",
          "summary": "查看常规组是固定台位还是会跨组。",
          "interviewQuestions": [
            "开始轮转前必须完成哪些项目的考核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "项目缺证时，谁决定继续待审，谁通知申请科室？"
      ],
      "crossTrackNote": "两边都讲可追溯。是否适合更取决于愿意深做专科资料，还是跨项目保持记录一致。",
      "offlinePrintHint": "在面试前列两条希望练习的资料任务，再写下不能越过的审核范围。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：两条待复核记录",
      "summary": "任选一边，用下方教学索引写交接。不使用标本，不解读临床结果。",
      "publicLinks": [
        {
          "label": "细胞遗传学岗位任务索引",
          "href": "https://www.onetonline.org/link/details/29-2011.01",
          "note": "仅用于了解职责，题面已给出全部资料。"
        }
      ],
      "factSummary": "教学索引 Y8 中有五条申请。遗传组 E1、E2、E3，常规组 L1、L2。E3 的登记号与图档号不一致；L1 缺质控复核附件。其他三条标为齐备。\n\n规则规定有身份冲突或缺规定附件就待复核。只有各申请对应的审核员能取消待复核。\n\n这份练习只用去身份编号的文书，不看医学结果。先记五条索引的申请归属；待查表至少要有编号、实际看到的冲突或缺件、还要向谁补、何人能取消。两张回件都写出两个待查编号，有权限的审核人只处理自己负责的申请。收到同页另一条已齐，也不能用它替代这个条目原件。\n\n可保留原索引的每一条状态，直到收到确定的复核回条。",
      "taskA": {
        "title": "遗传组交接",
        "instruction": "列出并清点待复核项，说明本组身份待核及撤销权限。"
      },
      "taskB": {
        "title": "常规组交接",
        "instruction": "列出并清点待复核项，写出本组缺哪份资料和撤销权限。"
      },
      "rubricTitle": "检查三条是否满足",
      "rubricPassRule": "共用两条，再选本组相关一条。",
      "rubricItems": [
        "共用：准确圈出符合暂缓规则的申请并报告总数。",
        "共用：只有对应审核员可以取消。",
        "遗传：留存冲突的两份资料，身份待核。",
        "常规：注明所缺质控复核附件。"
      ],
      "sampleAnswerA": "E3、L1 共两条待复核。E3 两份标识冲突，保留来源，身份待核。对应审核员可取消待复核。 不要选定 E3 的正确标识，留两份原件待指定审核人复核。未能确认对应关系前仍为待核。",
      "sampleAnswerB": "两项待复核为 E3、L1。L1 缺质控复核附件，请补齐再交。只有该申请对应审核员可以撤销待复核。 L1 需要的是该编号的质控复核附件。仍应在合并名单保留 E3，不用一个申请的处理结论解除另一条。",
      "publicLinksHeading": "检验岗位资料：",
      "factSummaryHeading": "两组申请索引：",
      "sampleAnswerALabel": "图档交接：",
      "sampleAnswerBLabel": "质控交接：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "继续比较检验职业路线",
      "summary": "按还想核对的招聘条件选择入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "扩展比较",
          "meta": "相邻科室",
          "tone": "neutral",
          "title": "看另一种检验岗位",
          "description": "对照别的岗位的证据、交接和训练要求。",
          "purposeHint": "用来补一个求职方向",
          "ctaLabel": "查找相邻检验方向",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记录条件",
          "meta": "岗位问题",
          "tone": "neutral",
          "title": "记下轮转与考核",
          "description": "把希望确认的专科群、轮班和审核权限保存成问题。",
          "purposeHint": "下一次面试使用",
          "ctaLabel": "保存检验面谈要点",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索兴趣",
          "meta": "日常活动",
          "tone": "roleA",
          "title": "看看偏好哪种检验工作",
          "description": "回想喜欢追病例资料还是整理多个项目的记录。",
          "purposeHint": "方向待定时使用",
          "ctaLabel": "探索检验任务偏好",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "交接频率",
          "tone": "roleB",
          "title": "比较自己对轮转的偏好",
          "description": "核对固定岗位、跨班交接与不同案件节奏。",
          "purposeHint": "已有多个岗位选择时使用",
          "ctaLabel": "了解检验工作方式",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "读对应职业资料",
      "profileLinks": [
        {
          "label": "细胞遗传学方向职业档案",
          "href": "/zh/career/jobs/cytogenetic-technologists"
        },
        {
          "label": "临床检验技师职业资料",
          "href": "/zh/career/jobs/medical-and-clinical-laboratory-technologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "work",
        "question": "准备核型资料和做常规检验的分界是什么？",
        "answer": "前者为染色体专科审核提供可追溯的图档与限度，后者交可审核的检验与质控记录。实际分组和职责以雇主安排为准。"
      },
      {
        "id": "pay",
        "question": "哪个检验方向工资更高？",
        "answer": "同一套卫生行业均值不能判定哪个方向更高。把同地区和聘期的固定薪、夜班、值班和专科给付分别列出。想积累专科经验时，查工作是否包含核型或对应项目的规范训练，还是只归档记录，并核能力评估是否关联岗位级别。\n\n同城同岗位级，按保证月份或时薪 × 保证工时折算，夜班、值守、补贴和进修开销分列。培训可看是否能完成样本核对、质量异常记录和有指导的复核；只登记数据、看不到复核结果的职位，对发展帮助有限。"
      },
      {
        "id": "entry",
        "question": "实验室的任职资格与签发权限是一回事吗？",
        "answer": "不是一回事。相应学历及专业技术职务资格属于任职条件。最终复核和签发还须核机构的业务范围、人员授权及适用规定。"
      },
      {
        "id": "switch",
        "question": "常规方向转专科要准备什么？",
        "answer": "可展示标本和记录追溯经验，另核专科项目的训练要求、资料术语和胜任评估。"
      },
      {
        "id": "automation",
        "question": "系统能独立决定哪个结果可发吗？",
        "answer": "系统可提示缺件、匹配编号和汇总状态。最终审核仍由有权人员按规则完成。"
      },
      {
        "id": "shift",
        "question": "面试应该问科室什么？",
        "answer": "问清轮转范围、条件、遇到记录异常的接收人，以及独立上岗前必须通过的考核。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn",
        "title": "大陆工资与岗位原件",
        "links": [
          {
            "label": "卫生和社会工作工资表 2／5",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "2025 年城镇单位行业数据。"
          },
          {
            "label": "医疗机构临床实验室管理办法原文",
            "href": "https://wjw.wuxi.gov.cn/doc/2023/02/13/3881836.shtml",
            "note": "查任职资格、实验室管理和报告要求。"
          }
        ]
      },
      {
        "id": "duties",
        "title": "职业分工参照",
        "links": [
          {
            "label": "细胞遗传学专科任务",
            "href": "https://www.onetonline.org/link/details/29-2011.01",
            "note": "仅作任务参照。"
          },
          {
            "label": "医院常规检验职业任务",
            "href": "https://www.onetonline.org/link/details/29-2011.00",
            "note": "区分宽口径专业与专科技能。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cytogenetic-technologists-vs-medical-and-clinical-laboratory-technologists",
    "locale": "en",
    "title": "Cytogenetic Technologist vs. Clinical Laboratory Technologist: Ask about bench assignments and release",
    "description": "Compare chromosome documentation in a specialty lab with specimen and quality records on a general bench, including training and separate release decisions.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A hematology team orders a chromosome study and a general laboratory test. The cytogenetic technologist documents chromosome evidence and its limits for specialty review. The clinical laboratory technologist at the general bench records the test and quality status. Pick the specialty route if you want to work deeply with chromosome case records; pick a generalist role if you want more breadth across assigned benches.",
      "roleA": {
        "badgeTitle": "Cytogenetic Technologists",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Cytogenetic technologist",
        "keywords": "Case identity, chromosome documentation, specialty review"
      },
      "roleB": {
        "badgeTitle": "Clinical Laboratory Technologist",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Clinical lab technologist, clinical laboratory scientist",
        "keywords": "Specimen records, quality controls, general bench"
      },
      "interviewBoundaryTitle": "Ask about bench assignments and release",
      "interviewBoundaryQuestions": [
        "How are new staff assessed before independent work on the section?",
        "Which reviewer can release a result when identity or quality is unresolved?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IRC and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One order set, two review files",
      "summary": "The two sections track separate orders. The receiving reviewer needs the identifiers and open items for that particular order.",
      "ariaLabel": "Specialty chromosome records and general bench quality records are passed to their designated reviewers",
      "leftZoneTitle": "Specialty record review",
      "leftSteps": [
        {
          "title": "Identify the case",
          "detail": "Match the available case identifiers and flag differences."
        },
        {
          "title": "Index the evidence",
          "detail": "Describe which image records can be traced to that case."
        },
        {
          "title": "Send the limitation",
          "detail": "Document what the available records cannot establish."
        }
      ],
      "centerZoneTitle": "What passes between the desks",
      "upperBridge": {
        "title": "Share order status",
        "line1": "Send the status linked to the correct order.",
        "line2": "Share only the fields the receiving role is authorized to use."
      },
      "lowerBridge": {
        "title": "Return the review state",
        "line1": "Show which questions remain open.",
        "line2": "A review on one order does not close the other."
      },
      "rightZoneTitle": "General bench record review",
      "rightSteps": [
        {
          "title": "Check the order record",
          "detail": "Match the submitted record to the correct order and specimen identifier."
        },
        {
          "title": "Check quality documentation",
          "detail": "Indicate whether the review packet contains the required record."
        },
        {
          "title": "Hand off the exception",
          "detail": "Give the designated reviewer the available facts and missing items."
        }
      ]
    },
    "matrix": {
      "title": "Specialty focus and general bench breadth",
      "summary": "The first four rows describe the work. Open the final three for entry, pace, and mobility.\n\nCompare the records before comparing titles. A cytogenetics role may read a specialty worklist that needs the requesting record, case identification, an image reference and an assigned reviewer to align. General clinical laboratory work can cover a wider set of orders, required quality records and departmental handoffs. A confirmed identifier allows staff to trace the paper record. It does not authorize interpretation outside the assigned role or release of a laboratory result without review.\n\nPractice an exception note that leaves the original records visible. In one case two identifiers appear on related records; in another the required quality-review form is absent. Keep each issue with its own owner and acknowledgment. If an approved reviewer later accepts a correction, a reader should be able to see which note it replaced. This can be shown with a synthetic index, and does not need clinical details, real patient data or any laboratory procedure.\n\nA job can involve specimen receipt, worklist preparation, data review or a quality check within a defined section. When an opening is for specialty personnel, ask whether it is actually screen-based, in a particular technical area or focused on preparation and records. A clinical laboratory technologist opening may have broader or different section responsibilities. Learn where independent work begins after training. A general credential or course does not assign authority for every kind of order or report.\n\nState rules and employer requirements need distinct reading. Verify the actual state and facility, candidate education, required credential, and eligibility for authorized duties. Where an advertised role is in training, ask who supervises and whether someone can see outcomes of submitted exception notes. A certificate can document preparation. It does not remove the review process, and the paper exercise does not show the reader how to do actual laboratory work.\n\nLook beyond salaries to the real workweek and expectations. One posting may specify a shift or a specialty worklist; another may assign wider coverage, quality documentation, weekend work or additional training. Compare guaranteed hours, shift or holiday terms, employer-funded credentials and any travel or supervised time. The wage data’s occupational grouping does not explain the compensation for one specialty or work site.\n\nA career change can preserve attention to identity, documentation, timing and confidentiality. For specialty work, add practice distinguishing whose worklist and image record apply and how a review request stays associated with its original case. For general laboratory work, learn which quality and authorization record is necessary in each assigned section. Do not copy a laboratory result or presume that a title grants access. Include a clear path to an authorized reviewer.\n\nAsk for an example of a report that was returned to the department. What evidence was missing? Did the staff member need to obtain administrative review, ensure an image and accession were associated, or refer the record to an assigned approver? An employer can describe a process anonymously. If the role never receives reviewer feedback, the chance to learn from an exception may be lower than a job that follows the record to its approved status.\n\nUse the same calendar to compare entry offers. Record the periods in which you are paid to learn, how many roles cover a shift, which duties require another person and what you must do before a higher pay grade is considered. Do not assume all specialty appointments work nights or every general lab offers rotations. Review the paid schedule and written scope and consider the work you want to carry after training.\n\nLook at how a sample record makes it from the requesting department to the reviewer. A specialty desk may keep the request, case identity and image references linked, while general laboratory staff may need a quality-review note in the right section and time window. The first evidence stop can differ even within the same facility. Ask an employer which parts are assigned to you and who returns feedback. A training portfolio can demonstrate that reasoning without exposing a patient’s results or describing laboratory procedures.\n\nCheck the employer’s progression criteria and actual paid schedule. A supervised preparation role, a specialty record review and a broad laboratory position may differ in which record each prepares and who can sign it. Confirm required training, credential coverage, weekend or evening arrangements and assigned reviewer. Employee wage estimates for a wider group cannot map compensation to a particular specialty title or the work inside one institution.\n\nFor an entry assignment, ask who reviews identity discrepancies and what can be tracked across worklists. A complete quality record can be checked only within its assigned order and period.",
      "roleAColumn": "Cytogenetics section",
      "roleBColumn": "General laboratory bench",
      "expandButtonLabel": "Show 3 more: Training focus, Work pace, Switching tracks",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Main evidence",
          "roleA": "Chromosome case documentation and image annotations for specialty review. Depending on the specialty assignment, its case documentation can include a karyotype or fluorescence in situ hybridization (FISH) findings.",
          "roleB": "Specimen and test records with relevant quality documentation. The general track can include an assigned hematology or chemistry bench, according to authorization.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Typical file units",
          "roleA": "An identified case with distinct evidence records and review notes.",
          "roleB": "A laboratory order with a result, related specimen information and review state.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "A difficult review",
          "roleA": "An apparently complete worklist can have an unresolved case identity.",
          "roleB": "A result can be present while its quality review remains open.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "The specialty approver decides release under local policy.",
          "roleB": "The authorized general bench reviewer handles the assigned order.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Training focus",
          "roleA": "Ask about education, supervision and assessment for specialty assignments.",
          "roleB": "Ask which benches an entry role covers and what sign-offs are required.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work pace",
          "roleA": "Ask how documentation and specialist review queues are scheduled.",
          "roleB": "Ask how general orders are redistributed across shifts and benches.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Switching tracks",
          "roleA": "Case traceability transfers. Check the training needed for a different bench.",
          "roleB": "Specimen documentation transfers. Build the specialty evidence vocabulary before seeking independent work.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Two orders reach review at different times",
      "summary": "A teaching example follows the records, without performing or interpreting clinical tests.",
      "triggerLabel": "One case mismatch, one incomplete quality record: ",
      "triggerBody": "The specialty worklist has two different IDs. The general bench records a result but has no completed review entry.",
      "triggerCaveat": "Keep both exceptions open until the authorized reviewer can resolve them.",
      "rows": [
        {
          "stage": "Flag the identity discrepancy",
          "roleLabel": "Specialty records",
          "tone": "roleA",
          "verifiedFacts": "Two identifiers appear in the teaching packet.",
          "openGaps": "It is not yet known which assignment is correct.",
          "actionAndApproval": "Keep both entries available and tell the specialty reviewer which records are inconsistent."
        },
        {
          "stage": "Flag the missing review",
          "roleLabel": "General bench records",
          "tone": "roleB",
          "verifiedFacts": "A result and its order number are recorded.",
          "openGaps": "Clearance for the associated record has not been confirmed.",
          "actionAndApproval": "Send the available documents to the general bench reviewer and keep the order status pending."
        }
      ],
      "recoveryAcceptanceTitle": "Evidence for handback",
      "recoveryAcceptanceCriteria": "The order status matches its documentation, and the authorized reviewer and next check are recorded.",
      "defenseLayerNote": "This example addresses file traceability. A documentation hold does not explain the clinical result."
    },
    "payAndCerts": {
      "title": "U.S. combined wages and licensure scope",
      "summary": "The available national wage reference covers a combined laboratory group, not two separately measured occupations.",
      "salaryHeading": "One grouped OEWS annual median",
      "salaryBody": "In May 2025 BLS OEWS, the nationwide annual median was $62,930 for Clinical Laboratory Technologists and Technicians (SOC 29-2010). Both pages use this occupational group as a reference. National annual wage estimates in order P10, P25, P50, P75 and P90. Clinical laboratory technologists and technicians, group 29-2010: $38,910, $47,650, $62,930, $81,450, $100,990.\n\nIt is U.S. employee pay in dollars, not a specialty rate or a separately published generalist median. Self-employment is outside the survey coverage.\n\nCompare a specific job by shift, specialty assignment, required training, and whether the cited salary covers on-call hours. A specialist or generalist label alone does not reveal local pay.",
      "certs": [
        {
          "name": "Clinical laboratory credentials by state",
          "officialScope": "BLS describes a bachelor’s degree as typical for clinical laboratory technologists. California offers a specialty Clinical Cytogeneticist Scientist license and a separate generalist Clinical Laboratory Scientist license. New York allows full or restricted clinical laboratory technologist licensure for cytogenetics, subject to statutory exemptions.",
          "workplaceBoundary": "California’s specialty route covers cytogenetics and requires specialty training or qualifying experience. The generalist route covers broader clinical laboratory training or qualifying experience. New York lists full and restricted licenses for this assignment. Check the state’s qualifying route and its exemptions before accepting any clinical duties.",
          "verificationTips": "Read the relevant education, clinical training or qualifying experience and examination requirements before applying.",
          "officialLinks": [
            {
              "label": "BLS national clinical laboratory entry framework",
              "href": "https://www.bls.gov/OOH/healthcare/clinical-laboratory-technologists-and-technicians.htm",
              "note": "See typical education and state licensure context."
            },
            {
              "label": "California Clinical Cytogeneticist Scientist",
              "href": "https://www.cdph.ca.gov/Programs/OSPHLD/LFS/Pages/CLS-Cytogeneticist.aspx",
              "note": "Check specialty scope and requirements."
            },
            {
              "label": "California Clinical Laboratory Scientist",
              "href": "https://www.cdph.ca.gov/Programs/OSPHLD/LFS/Pages/CLS.aspx",
              "note": "Check the generalist route."
            },
            {
              "label": "New York clinical laboratory technologist license options",
              "href": "https://www.op.nysed.gov/professions/clinical-laboratory-technologists/license-options",
              "note": "Full and restricted licenses, including cytogenetics, subject to the state exemptions."
            }
          ]
        },
        {
          "name": "ASCP cytogenetics and general laboratory credentials",
          "officialScope": "ASCP BOC publishes distinct routes for Scientist in Cytogenetics and Medical Laboratory Scientist certification. Each route has its own training or experience criteria.",
          "workplaceBoundary": "A credential supports a specific qualification. State licensure, assignment to tests and final reporting privileges must be checked separately.",
          "verificationTips": "Ask the lab which certification and test scope it accepts, and who validates a report before release.",
          "officialLinks": [
            {
              "label": "ASCP BOC Scientist in Cytogenetics",
              "href": "https://www.ascp.org/boc/explore-credentials/view-all-credentials/CG",
              "note": "Review the cytogenetics eligibility routes."
            },
            {
              "label": "ASCP BOC accredited program documentation",
              "href": "https://www.ascp.org/boc/earn-a-credential/application-process/documentation-guidelines/accredited-programs",
              "note": "See the Laboratory Scientist credential and accredited training routes."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions for a lab interview",
      "interviewChecklistQuestions": [
        {
          "label": "Scope",
          "question": "Which case types or benches are assigned at entry and after assessment?"
        },
        {
          "label": "Shift offer",
          "question": "What shift differential is paid, and who is on call for review?"
        }
      ]
    },
    "checklist": {
      "title": "Pick the kind of laboratory record you want to own",
      "summary": "Bring a nonclinical training record to explain the distinction between completing a file and authorizing release.",
      "skillsHeading": "Skills to demonstrate",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Track specialty case identity",
          "summary": "Show how an image record is linked to the right case and how a mismatch is flagged.",
          "interviewQuestions": [
            "What fields are mandatory before specialty review?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Check a result packet's completeness",
          "summary": "Keep the result and the associated quality record together in a review note.",
          "interviewQuestions": [
            "How does your bench mark orders whose documents are incomplete?"
          ]
        }
      ],
      "conditionsHeading": "Work conditions to compare",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Depth of specialty assignment",
          "summary": "Find out whether trainees are assigned to one section first.",
          "interviewQuestions": [
            "Who verifies readiness for independent specialty work?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Breadth across shifts",
          "summary": "Check whether a job rotates among benches and how handoffs work.",
          "interviewQuestions": [
            "How many benches would I cover on a weekend shift?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who records the final review decision when the assigned worker escalates an issue?"
      ],
      "crossTrackNote": "The audit trail matters on both tracks. Their evidence records and qualifications may require different preparation.",
      "offlinePrintHint": "Write down one record you would be responsible for and one decision you would escalate."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute exercise: reconcile two review queues",
      "summary": "Use the teaching index only. Choose one desk and write a status note; no specimens or clinical decisions are involved.",
      "publicLinks": [
        {
          "label": "Cytogenetics occupation background",
          "href": "https://www.onetonline.org/link/details/29-2011.01",
          "note": "For role context, not required to answer the packet."
        }
      ],
      "factSummary": "Training index C7. Specialty orders S1, S2 and S3 are listed; S2 shows case IDs C14 and C41 in separate records. General orders G1, G2 and G3 are listed; G3 lacks its required quality-review record. All other orders are marked complete in the index.\n\nTraining policy says to hold an order for either listed exception. Only the reviewer assigned to the order can remove the hold.\n\nUse this mock index as a paperwork check only. Create one hold list with an identifier, exception type, name or description of the required evidence, and assigned reviewer. Keep the entries exactly as provided before requesting a correction. A document present for one order cannot fill another order’s gap. Mark each status separately; leave the old index available even if an authorized reviewer later accepts a new record.",
      "taskA": {
        "title": "Specialty desk note",
        "instruction": "List both holds and count them. Explain the specialty mismatch, the unresolved fact and who may clear the order."
      },
      "taskB": {
        "title": "General desk note",
        "instruction": "List and count both holds. Explain the missing general bench record and who may clear its order."
      },
      "rubricTitle": "Check the two shared items and your desk item",
      "rubricPassRule": "All three criteria for the selected desk must be met.",
      "rubricItems": [
        "Both: name and count the orders that meet the hold rule.",
        "Both: identify the assigned reviewer as the clearing authority.",
        "Specialty: flag conflicting case IDs and leave identity unconfirmed.",
        "General: identify missing quality-review documentation."
      ],
      "sampleAnswerA": "Two orders need holds: S2 and G3. The S2 record shows C14 and C41; the correct assignment needs confirmation. Keep both entries and send to the assigned reviewer, who alone clears the hold. Keep both source values for S2 and do not choose one without assigned review. Add G3 to the shared exception list.",
      "sampleAnswerB": "Hold S2 and G3, two orders. G3 has no quality-review record in the packet; request it and retain pending status. The assigned reviewer is responsible for deciding whether the hold can be removed. Ask for the G3 quality review document specifically, preserving its unmatched status. Keep S2 on the same list and route each line to its own reviewer.",
      "publicLinksHeading": "Specialty role reference: ",
      "factSummaryHeading": "Review queue index: ",
      "sampleAnswerALabel": "Specialty desk example: ",
      "sampleAnswerBLabel": "General bench note example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Continue exploring laboratory work",
      "summary": "Choose a different next step depending on whether you want to explore a third role or clarify the conditions here.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Other roles",
          "tone": "neutral",
          "title": "Explore another laboratory specialty",
          "description": "Compare evidence records, work settings and preparation across another pair.",
          "purposeHint": "Use for a third career option",
          "ctaLabel": "Find another lab career pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Interview preparation",
          "tone": "neutral",
          "title": "Write down your bench questions",
          "description": "Save the requirements for section assignments, shifts and release review.",
          "purposeHint": "Useful before an interview",
          "ctaLabel": "Save your bench assignment questions",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Scope preference",
          "tone": "roleA",
          "title": "Check your interest in different lab tasks",
          "description": "Compare activity preferences before selecting a specialty.",
          "purposeHint": "Use when the work itself feels unfamiliar",
          "ctaLabel": "Explore laboratory task preferences",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Documentation pace",
          "tone": "roleB",
          "title": "Check your fit with shift review",
          "description": "Think through interruptions, documentation and independent review.",
          "purposeHint": "Use after reading the shift expectations",
          "ctaLabel": "Explore your shift work preferences",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read the individual occupation profiles",
      "profileLinks": [
        {
          "label": "Cytogenetic technologist task profile",
          "href": "/en/career/jobs/cytogenetic-technologists"
        },
        {
          "label": "Clinical laboratory technologist task profile",
          "href": "/en/career/jobs/medical-and-clinical-laboratory-technologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choice",
        "question": "What distinguishes the specialty track from the general bench?",
        "answer": "The specialty track centers on chromosome assessment records. The general bench works across assigned clinical tests and their quality records. Ask the lab which sections the posting actually covers."
      },
      {
        "id": "pay",
        "question": "Does the national median show a specialty pay premium?",
        "answer": "The combined national figure does not identify a specialty premium. For offers in the same location and appointment period, separate base pay, night shifts, standby pay and any specialty differential. Confirm whether the role builds assessed bench or specialty experience or mainly handles records, and whether competency sign-offs affect the grade.\n\nCompare guaranteed months or hourly base times guaranteed hours at the same location and grade. Track shift premiums, call, credential costs and training separately. Grade the role according to supervised verification and authority to document exceptions. Simple data entry without review is a different scope."
      },
      {
        "id": "qual",
        "question": "Can a cytogenetics specialty credential cover general bench work?",
        "answer": "The answer depends on the credential and state. California’s specialty license covers a defined field, separate from the generalist license. New York’s full license and restricted specialty license cover different scopes. Confirm the sections and tasks listed on the license and the lab’s assigned duties."
      },
      {
        "id": "software",
        "question": "What work can lab software assist with?",
        "answer": "It can link a case to records and surface missing documentation. An authorized employee must assess discrepancies and release results under the facility's rules."
      },
      {
        "id": "move",
        "question": "What transfers if I move between benches?",
        "answer": "Record traceability and communicating exceptions carry over. Different bench assignments require their own preparation, training and review."
      },
      {
        "id": "shift",
        "question": "Which detail is worth asking about a shift?",
        "answer": "Ask how unfinished reviews are transferred and who can answer when the next team needs approval."
      }
    ],
    "sourceGroups": [
      {
        "id": "tasks",
        "title": "Occupation roles and combined U.S. pay",
        "links": [
          {
            "label": "Cytogenetics specialty task details",
            "href": "https://www.onetonline.org/link/details/29-2011.01",
            "note": "Use the specialty occupation."
          },
          {
            "label": "General clinical laboratory technologist tasks",
            "href": "https://www.onetonline.org/link/details/29-2011.00",
            "note": "Use the general occupation description."
          },
          {
            "label": "OEWS combined laboratory occupation wages",
            "href": "https://data.bls.gov/oesprofile/?year=2025&major_group=290000&occupation=292010&measure=13",
            "note": "Read the national SOC 29-2010 annual median."
          },
          {
            "label": "CLIA test request and ordering record fields",
            "href": "https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol5/pdf/CFR-2025-title42-vol5-part493-subpartK.pdf",
            "note": "See 42 CFR §493.1241 for authorized requests and record fields. The practice uses a simulated form."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Clinical laboratory technologists and technicians, group 29-2010 national wage data",
            "href": "https://www.onetonline.org/link/localwages/29-2011.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "cytogenetic-technologists-vs-medical-and-clinical-laboratory-technologists",
    "locale": "zh-TW",
    "title": "細胞遺傳檢驗醫事檢驗師 vs 醫事檢驗師：專科和一般檢驗差在哪？",
    "description": "從染色體圖檔、一般檢驗品質紀錄與醫檢師執業條件，看懂兩種院所職缺的實際分工。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "兩張檢驗申請同時送到院內。一張要讓染色體圖檔可追到個案，另一張要讓一般檢驗結果和品質紀錄能一起覆核。想集中在染色體資料，可看細胞遺傳檢驗職缺。想接觸更廣的一般檢驗工作，面談時要確認輪調、訓練和院內簽核分工。",
      "roleA": {
        "badgeTitle": "細胞遺傳檢驗醫事檢驗師",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "細胞遺傳檢驗方向",
        "keywords": "專科圖檔、核型紀錄、病例追溯"
      },
      "roleB": {
        "badgeTitle": "醫事檢驗師",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "一般醫事檢驗方向",
        "keywords": "檢體紀錄、品質管理、結果覆核"
      },
      "interviewBoundaryTitle": "問清楚院內分工和任用條件",
      "interviewBoundaryQuestions": [
        "這份職缺是固定在專科組，還是需要跨檢驗組輪值？",
        "專科訓練完成後，哪些紀錄可以自行覆核，哪些仍要送指定人員？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IRC 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "兩份檢驗紀錄各有核對點",
      "summary": "以檢驗申請號對齊，再把專科和一般檢驗的待辦分開。",
      "ariaLabel": "左側核專科圖資，右側核一般檢驗資料，透過申請號與狀態欄交接",
      "leftZoneTitle": "專科檢驗圖資",
      "leftSteps": [
        {
          "title": "連回申請紀錄",
          "detail": "核對個案代號和圖檔索引。"
        },
        {
          "title": "標記來源與疑義",
          "detail": "記下目前能對應的圖檔及有差異的欄位。"
        },
        {
          "title": "附上限制說明",
          "detail": "依院內分工將待查資料送專科覆核。"
        }
      ],
      "centerZoneTitle": "保留兩項申請的狀態",
      "upperBridge": {
        "title": "傳遞已核的申請資料",
        "line1": "依授權範圍提供申請號及收件情形。",
        "line2": "讓接手人查得到原資料。"
      },
      "lowerBridge": {
        "title": "回傳各項覆核進度",
        "line1": "分別寫下待核文件與處理窗口。",
        "line2": "一組回覆不會讓另一組自動結案。"
      },
      "rightZoneTitle": "一般檢驗與品質紀錄",
      "rightSteps": [
        {
          "title": "查檢體登錄",
          "detail": "核申請號、檢體資料與報告上的對應。"
        },
        {
          "title": "檢查品質文件",
          "detail": "區分已有結果和已完成覆核兩種狀態。"
        },
        {
          "title": "寫下一班待辦",
          "detail": "記下缺項和負責回覆的覆核人員。"
        }
      ]
    },
    "matrix": {
      "title": "從交付內容辨認檢驗職缺",
      "summary": "前四列看工作與責任，再展開三列看訓練、班別和轉職。\n\n檢驗相關職缺不能只靠一個名稱。細胞遺傳端可從專項工作單、識別、影像及原申請讀一件案子，複核能否串起。一般醫事檢驗端則可在多個科別依指定單據與品質紀錄作準備或回件。遇到病人或檢體識別不合時按機構權責處理，職涯作品只說明匿名紀錄怎麼查，不作臨床判定。\n\n想看自己是否適合長期查同一個欄位，可做一張有識別衝突和缺少品質紀錄的模擬工作單。前者留兩份來源與尚未確認的關聯，後者找對該筆缺的覆核附件。下一位可讀回哪個欄被標，誰有權解除和何時得到結果。這些內容不使用實際標本、檢驗程序或含個資的文件。\n\n用人單位可能在醫院、委託實驗室、研究或教學，實際指派的工作不全都相同。問初次交件要能閱讀、記載還是判斷哪個部分，哪項有合格人複核。醫事人員資格和機構允許的工作要逐項核查，遇到不同領域的職缺也不能照搬。單位如果沒有提供正式覆核流程，先核是否允許承辦擬做的內容。\n\n工作樣本可以查一筆已授權的資料或自製關聯卡。專門端寫哪個編號與圖檔不同、尚待補哪份原申請；一般端寫品質查核表、欄位與時間。若是負責送件而非簽發，交合適的覆核人，收到什麼證據才更新。對一個角色拿到的文件，問能不能用於另一條程序，不先拿著同意做外部展示。\n\n選第一份工作也看日常工時。一般醫事檢驗可依場域有輪班與多站相互支援，專項檢驗可依資料、時點、案件與安排有不同訓練。不要從一家公告知道整個行業的工作時間。薪水分月薪、日夜輪班、加班、訓練、交通與有無特殊項目另計，確認聘書怎麼影響時間與保障。\n\n技能較細時仍要區分原始材料、檢驗紀錄及正式結果。能把課程學會與機構真正交辦的責任不一樣，證照與內部覆核也各有用途。讀面談資料能看出主管期待你僅做前處理與資料，還是需要在有監督下解釋差異。兩者都可以學，也要查是否看得到當次與下次改變。\n\n若準備從一般轉專項，可以帶入保護資料、辨識與重返原件的能力，再補該單位要求的態度、訓練和程序。若轉較廣的工作，需要學各部門如何規定品質、資料接收及適用監督。不得把紙上識別與分類當成給個案結果。面談要說清完成的是哪份紀錄與查證。\n\n報酬也取決於是否有人安排帶訓、何時給新人獨立處理範圍、輪班異常需找誰。如果主要工作只有登錄或排序，問出哪一段有品質可覆核、是否有時間參與。讀職等表把實力、工作範圍及有資格的人評估各放一欄，比比同縣市同一資格與時數的書面聘任。\n\n一份申請在醫院、委託單位和實驗室各有使用目的。專項端查認同一編號對不對到原申請與影像，一般檢驗端查是否有對應當次的品質紀錄和適用資料。遇到資料缺件，不把類似的舊版拿去替代。若據點或時段調整，也要問哪些範圍已授權，誰能看最終資料。\n\n新進職缺可問有哪些部門會收到自己編的文件。是否先負責資料建立或安全維護，何時才可依規定參與複核，需通過什麼訓練。只抄實驗室資料也能學準確度和保密，並不表示接觸經確認的專項結果。等真的知道可閱的範圍、導師和工時，再選領域。\n\n試做或作品可整理兩段例外，識別不明的留前後紀錄及接手人，缺覆核的保留原有明細及應補的原件。兩段都填目前狀態、適用所屬輪班及送到誰手上。只用無個資的紙面資料即可說清，不用接觸標本、訓練以外的操作，或說沒看到就一定沒有。\n\n待遇也看不同場域負責幾個查核窗口、帶新人或跨班、夜間與假日交班是否寫進客觀條件。拿同縣市同級的書面待遇核保障時間、各班津貼、專業訓練和自付部分。若工作只是接到資料後分派，不一定能從經驗直接取得法規或用人授權。問最後能讀到哪些覆核結果，作為判斷發展條件的一環。",
      "roleAColumn": "細胞遺傳檢驗組",
      "roleBColumn": "一般檢驗組",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要交件",
          "roleA": "染色體圖檔的追溯資料及供覆核的專科說明。 專科組可涵蓋核型或螢光原位雜交（FISH）結果紀錄，依院所實際業務分派。",
          "roleB": "檢驗結果、品質管理紀錄及例外事項。 一般院所組別可依院內分工涵蓋血液或臨床生化檢驗紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "優先核對",
          "roleA": "個案代號與圖檔歸屬。",
          "roleB": "檢體登錄、檢驗申請和品質文件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "交接的疑義",
          "roleA": "不同記錄有不同個案代號，或圖資缺來源。",
          "roleB": "雖有結果，但品質覆核資料缺漏。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "簽核界線",
          "roleA": "先按院內分工整理圖資與限制，送指定人員覆核。",
          "roleB": "將結果和相關紀錄交到該檢驗項目的核准窗口。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "訓練重點",
          "roleA": "核對專科帶訓、圖檔與報告資料的能力評量。",
          "roleB": "核對院內輪調、各組能力認定及交接方式。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "班別安排",
          "roleA": "確認專科案件與覆核人員的班表如何配合。",
          "roleB": "確認一般與急件的收件量由哪些班次分擔。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "改換方向",
          "roleA": "已有檔案追溯經驗，再補目標組需要的檢驗訓練。",
          "roleB": "先熟悉專科文件的術語、圖檔索引及送審分工。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "血液科同時送出兩項申請",
      "summary": "用文件情境了解兩組在哪裡分工。",
      "triggerLabel": "專科圖檔待查，一般組也缺一張記錄：",
      "triggerBody": "轉介清單顯示兩條申請。圖檔歸屬有疑義，另一張缺品質覆核紀錄。",
      "triggerCaveat": "保留原有文件，分兩路處理。",
      "rows": [
        {
          "stage": "先把圖檔差異寫出來",
          "roleLabel": "專科覆核窗口",
          "tone": "roleA",
          "verifiedFacts": "兩份文件留有不同代號。",
          "openGaps": "現有資料無法確認哪一個代號正確。",
          "actionAndApproval": "附上來源並標成待確認，交指定覆核人員。"
        },
        {
          "stage": "查缺哪一份文件",
          "roleLabel": "一般檢驗窗口",
          "tone": "roleB",
          "verifiedFacts": "報告已草擬。",
          "openGaps": "依院內檢核表，少了一個相關紀錄。",
          "actionAndApproval": "把缺項登在交班欄，送有權決定的覆核窗口。"
        }
      ],
      "recoveryAcceptanceTitle": "回報給申請科室的狀態",
      "recoveryAcceptanceCriteria": "分列兩項的回報窗口、待辦附件和覆核進度。",
      "defenseLayerNote": "有文件能證明身分，和該項檢驗可以出具結果，是不同的查核事項。"
    },
    "payAndCerts": {
      "title": "臺灣醫檢師薪資與執業條件",
      "summary": "細胞遺傳檢驗是工作分組。看證書、執業資格和院所任用時，須問清實際負責範圍。",
      "salaryHeading": "缺少兩職同口徑的臺灣單職薪資",
      "salaryBody": "勞動部表 3「醫學及病理檢驗人員」全時受僱者，114 年 7 月平均經常性薪資 51,378 元、113 年全年平均薪資所得 77.1 萬元。\n\n表 18 醫療保健業同職類也是 51,378 元與 77.1 萬元。兩表的範圍不同；行業列恰有相同平均，並未另列細胞遺傳或一般檢驗職稱，不能估算專科差。美國合併職類也只能說明美國統計。\n\n院所聘用條件可分本薪、班別加給、專科職務加給與年度給付逐項核對。另問專科帶訓、輪調與覆核安排是否影響職務內容。",
      "certs": [
        {
          "name": "醫事檢驗師證書與執業",
          "officialScope": "依《醫事檢驗師法》，須通過醫事檢驗師考試並領有證書。執業前辦理執業登記並領執業執照。",
          "workplaceBoundary": "取得證書和執業執照後，仍須按院內分工接受適用的專科訓練及能力評量。檢驗資料的覆核與發報告由獲授權人員依規定辦理，醫師負責診斷。",
          "verificationTips": "將證書、執業登記與院內任用條件分開查。",
          "officialLinks": [
            {
              "label": "全國法規資料庫醫事檢驗師法原文",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020090",
              "note": "核醫事檢驗師資格、執業與業務規定。"
            }
          ]
        },
        {
          "name": "醫事檢驗師國考與院內訓練",
          "officialScope": "醫事檢驗師須依《醫事檢驗師法》取得考試及格與證書。實際檢驗室的工作分派還需核對所屬醫療機構。",
          "workplaceBoundary": "基因或染色體檢驗的院內訓練、資料存取及結果覆核，依職缺和機構安排分開確認。",
          "verificationTips": "核對國考、證書與執業登記是哪些步驟，向院方問能接手的紀錄與複核責任。",
          "officialLinks": [
            {
              "label": "全國法規資料庫醫事檢驗師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020090",
              "note": "查考試、證書和執業條文。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "準備核對聘用條件",
      "interviewChecklistQuestions": [
        {
          "label": "專科培訓",
          "question": "受聘後必須完成哪些訓練，屆時是否調整輪調和覆核範圍？"
        },
        {
          "label": "薪資項目",
          "question": "固定排班、夜班加給和專科津貼是否在同一份聘用文件列明？"
        }
      ]
    },
    "checklist": {
      "title": "想深做圖資還是接多組檢驗紀錄",
      "summary": "選擇一項作品和一個工作條件帶到面談。",
      "skillsHeading": "可準備的紙上作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "專科圖檔索引",
          "summary": "用教學資料展示如何指出個案代號衝突。",
          "interviewQuestions": [
            "圖資缺少追溯線索時，院所的轉派窗口在哪裡？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "一般檢驗交班便條",
          "summary": "把結果和品質覆核紀錄的狀態分開。",
          "interviewQuestions": [
            "接班時會同時接手幾組不同檢驗的覆核待辦？"
          ]
        }
      ],
      "conditionsHeading": "比較實際班表",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "專科小組帶訓",
          "summary": "確認專科輪訓與實務考核需要的時間。",
          "interviewQuestions": [
            "專科人員會支援其他組別的班嗎？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "一般組輪調",
          "summary": "了解如何從一個檢驗組調到另一組。",
          "interviewQuestions": [
            "不同班次的檢驗量與覆核責任如何分派？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "哪一位人員能決定發報告，遇到紀錄不齊時誰接回覆？"
      ],
      "crossTrackNote": "同一份證書可出現在不同招募條件裡，選工作仍要看實際檢驗內容和覆核責任。",
      "offlinePrintHint": "面談前把有興趣的檢驗組別、所需帶訓及加給條件寫在同一張單上。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：兩組的未結清單",
      "summary": "任選一組。只根據下方教學索引寫交班，無需檢體或判讀檢驗。",
      "publicLinks": [
        {
          "label": "醫事檢驗職務內容",
          "href": "https://www.onetonline.org/link/details/29-2011.00",
          "note": "背景資料。以下教學索引足夠完成練習。"
        }
      ],
      "factSummary": "索引 F6 列出專科 L1、L2 與一般檢驗 N1、N2、N3。L2 的申請和圖檔代號不同。N3 缺品質覆核紀錄。其餘三筆齊全。\n\n教學規則：任一指定缺項就保留待查。只有各筆的指定覆核人員可結案。\n\n這份題卡只讀匿名索引，不判讀檢體或檢驗報告。留一張兩欄交件：左先寫編號與現有證據，右寫待補原件和哪位可以解除。專科提出兩個代號的差異，一般端核是否有指定品質紀錄；同一頁上另一列齊備，不能代替該筆的來源。\n\n兩邊都可回報同一份總表，但取消各列待查只能由該列的覆核人確認。\n\n在工作例中可另列接件人、實際保留的原件與尚未覆核的原因。兩筆例外各需相符的回條，不能共用結案。",
      "taskA": {
        "title": "專科組交班",
        "instruction": "列全部待查紀錄和筆數，說明 L2 尚未知的事以及結案權限。"
      },
      "taskB": {
        "title": "一般組交班",
        "instruction": "列全部待查紀錄和筆數，說明 N3 缺件及結案權限。"
      },
      "rubricTitle": "交班自查",
      "rubricPassRule": "兩條共用與一條本組條件都要符合。",
      "rubricItems": [
        "共同：列出符合待查規定的申請並清點筆數。",
        "共同：由各筆的指定覆核人員結案。",
        "專科：保留 L2 的兩份來源，歸屬待查。",
        "一般：列 N3 缺品質覆核紀錄。"
      ],
      "sampleAnswerA": "L2、N3 待查，共兩筆。L2 申請與圖檔代號不一致，資料都保留，歸屬待確認。結案由各筆指定覆核人員處理。 L2 不選其一代號，不覆寫申請或圖檔，請指定覆核員核歸屬。N3仍保留在合併待查表。",
      "sampleAnswerB": "共兩筆待查：L2 及 N3。N3 少品質覆核紀錄，先補文件。各筆交指定覆核人員決定是否結案。 補的是專屬 N3 的品質覆核紀錄，現有附件不能代替。L2仍需要自己的覆核人，不因一般端送件就改成已核。",
      "publicLinksHeading": "檢驗職務：",
      "factSummaryHeading": "交班索引：",
      "sampleAnswerALabel": "專科交班範例：",
      "sampleAnswerBLabel": "一般組交班範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "繼續找合適的院所工作",
      "summary": "依你要釐清的組別、訓練和生活安排選一項。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較其他組別",
          "meta": "延伸職涯",
          "tone": "neutral",
          "title": "再看一組醫療檢驗相關工作",
          "description": "找出各種職缺在檢驗項目和輪值上的差別。",
          "purposeHint": "還在考慮其他組別時使用",
          "ctaLabel": "尋找相鄰醫檢工作",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面談工作單",
          "meta": "記住條件",
          "tone": "neutral",
          "title": "寫下輪調與覆核的提問",
          "description": "把班表、專科帶訓與發報告權限記下來。",
          "purposeHint": "拿去對照院所職缺",
          "ctaLabel": "整理檢驗組提問",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索活動",
          "meta": "何倫工作興趣",
          "tone": "roleA",
          "title": "比較自己偏好的檢驗活動",
          "description": "想想較喜歡專科資料追溯或跨組的紀錄管理。",
          "purposeHint": "對工作內容還在摸索時使用",
          "ctaLabel": "看看對檢驗活動的興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "班別與交接",
          "tone": "roleB",
          "title": "衡量和檢驗班表的搭配",
          "description": "把輪調、急件和交接對生活的影響一起考慮。",
          "purposeHint": "已有輪班選項時使用",
          "ctaLabel": "檢視檢驗工作作息",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查兩種職務說明",
      "profileLinks": [
        {
          "label": "細胞遺傳檢驗職務檔案",
          "href": "/zh-TW/career/jobs/cytogenetic-technologists"
        },
        {
          "label": "醫事檢驗師職務檔案",
          "href": "/zh-TW/career/jobs/medical-and-clinical-laboratory-technologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "細胞遺傳檢驗和一般檢驗最明顯的差別在哪？",
        "answer": "專科組累積染色體資料與病例追溯的深度，一般組則依院所安排處理較多樣的檢驗申請及品質紀錄。"
      },
      {
        "id": "salary",
        "question": "選專科組一定有比較高的本薪嗎？",
        "answer": "同一類院所、縣市和聘期先比本薪，再列夜班、待命與專科加給。想進專科時，問清可否參與核型資料與專科帶訓，還是只協助歸檔，再查能力評量是否影響職等或給付。\n\n同縣市同等級按保證月數或時薪 × 保證工時折算，夜班、值勤和自付進修另列。定級看樣本核對、異常登錄及有督導複核的責任；只登打且看不到覆核結果，較少累積判讀經驗。"
      },
      {
        "id": "qualification",
        "question": "有醫事檢驗師證書就能獨立做專科覆核嗎？",
        "answer": "證書須經考試及格取得。上工執業前另要登記並領執業執照。專科覆核的實際工作還要核院內帶訓、分派與責任人。"
      },
      {
        "id": "technology",
        "question": "系統能自行處理不一致的個案代號嗎？",
        "answer": "系統可以提醒不一致並追蹤案件。文件來源由指定人員核對，意見也應留在原申請紀錄。"
      },
      {
        "id": "move",
        "question": "從一般檢驗轉入細胞遺傳檢驗，要補什麼？",
        "answer": "核對目標院所的專科工作範圍、訓練及評量。既有的檢體和文件追溯經驗可沿用。"
      },
      {
        "id": "shift",
        "question": "面談該先問專科內容還是班表？",
        "answer": "兩者可一起確認，因為專科分派會決定日常紀錄內容及跨組輪值的機會。"
      }
    ],
    "sourceGroups": [
      {
        "id": "legal",
        "title": "臺灣執業資格資料",
        "links": [
          {
            "label": "醫事檢驗師法條文",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020090",
            "note": "依地區與業務查資格、執業及核定範圍。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "分工參考",
        "links": [
          {
            "label": "細胞遺傳檢驗工作內容",
            "href": "https://www.onetonline.org/link/details/29-2011.01",
            "note": "引用職務任務，並非臺灣資格證據。"
          },
          {
            "label": "醫事檢驗職務責任",
            "href": "https://www.onetonline.org/link/details/29-2011.00",
            "note": "參考一般檢驗工作紀錄與品質責任。"
          }
        ]
      },
      {
        "id": "psdn-confirmed-occupation-tables",
        "title": "臺灣勞動部同職類原表",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "表 3 全行業與表 18 醫療保健業「醫學及病理檢驗人員」列。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "education-teachers-postsecondary-vs-philosophy-and-religion-teachers-postsecondary",
    "locale": "zh",
    "title": "教育学教师 vs 高校哲学与宗教学教师：问清课表外的工作",
    "description": "用同一条课堂规则看教育学与哲学、宗教学教师怎样设计作业、给反馈和承担高校聘期任务。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "小组规则要求每人只发言一次。教育学教师会让师范生设计观察，看规则怎样影响课堂参与。哲学或宗教学教师可以让学生说明公平判断的前提、读懂不同论证。喜欢看教学设计如何落地，可以看教育学教职。想长期做概念、文本与论证训练，可以看后者的院系方向。",
      "roleA": {
        "badgeTitle": "教育学教师（高等教育）",
        "riasecLabel": "霍兰德 前三维 SIC · 档案码 SI",
        "aliases": "高校教育学教师",
        "keywords": "师范生试讲、教学评价、实习指导"
      },
      "roleB": {
        "badgeTitle": "高校哲学与宗教学教师",
        "riasecLabel": "霍兰德 前三维 SIA · 档案码 SI",
        "aliases": "高校哲学、宗教学方向教师",
        "keywords": "论证反馈、文献研读、概念辨析"
      },
      "interviewBoundaryTitle": "问清课表外的工作",
      "interviewBoundaryQuestions": [
        "是否负责实习学校协调和师范生试讲反馈？",
        "除了授课，聘期对研究、学生指导和系内服务怎样考核？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SI 与 SI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一课堂规则，为什么会布置两套作业",
      "summary": "两门课共享案例，学生须交不同类型的学习证据。",
      "ariaLabel": "教育学教学评价和哲学论证评估从共同案例出发，分别返还反馈",
      "leftZoneTitle": "把教学主张变成可观察的任务",
      "leftSteps": [
        {
          "title": "定观察目标",
          "detail": "说明师范生要观察出勤、发言还是回应质量。"
        },
        {
          "title": "设计评估依据",
          "detail": "把观察时段、分母和是否有对照写进任务。"
        },
        {
          "title": "反馈给学生",
          "detail": "把可观察表现与教师的推断分开。"
        }
      ],
      "centerZoneTitle": "课程之间交流的资料",
      "upperBridge": {
        "title": "共享一段规则说明",
        "line1": "统一案例的时间、参与者和规则。",
        "line2": "观察结果与规则文字分两栏。"
      },
      "lowerBridge": {
        "title": "各自应用课程评分",
        "line1": "展示教学评价和论证评价的不同依据。",
        "line2": "共用规则变更交课程协调人处理。"
      },
      "rightZoneTitle": "把文本或说法变成可评估的推论",
      "rightSteps": [
        {
          "title": "拆出论证",
          "detail": "将结论和支持它的前提分别写下。"
        },
        {
          "title": "找反例或另一种解释",
          "detail": "要求学生说明反例影响哪一条前提。"
        },
        {
          "title": "给出论证反馈",
          "detail": "反馈用到的文本证据、概念区别和论证限度。"
        }
      ]
    },
    "matrix": {
      "title": "课程内容与岗位交件对照",
      "summary": "前四行谈授课工作，另三行补学术准备、聘期和转向。\n\n高校教育学与哲学、宗教学都能带讨论课，但培养的判断不同。教育学教师看课程目标、已有教育证据、案例适用范围和学生能否从观察提出教学改良。哲学与宗教学教师看概念、论证、文本背景和何种理由能支持主张。采用相同课堂规则可以看不同问题，未做对照就不能确定某条规则让所有人受益。\n\n两岗都需要从反馈回到授课材料。教育学方向可能根据学习任务、实习或教师培训收匿名结果，并解释不同学习者的选择有什么限制。哲学方向可让学生对一段论证分结论、前提和反例，宗教学还要交代文本、语言和历史语境。交给课程组的是有来源的书面内容，按教学制度核能否改评分或课程规范。\n\n比较工作去向，先看用人单位的院系、学校类型、课程段和岗位类别。有的职位投入基础教学、教师教育、教育政策或学生实习，有的职位看期刊领域、典籍研读和课程覆盖。哲学或宗教的热门标签不推定某位教师可做所有专题。教育学研究经验也不自动取得学校行政或审议权限，按学校聘任查。\n\n作品集可以选择一份公开的课程摘要。教育学侧设计能观察、对照并给反馈的课堂评价，注明目标、时段、分母和资料缺口。哲学与宗教学侧选择争议主张，提出隐含前提与一个有出处的异议，区分作者、译本、论证和自己的补充。若想用同一个例子，写清哪个学生和反馈是模拟的，不发布真实课堂记录。\n\n谈待遇要看聘期、课时、研究要求、指导工作和课程安排。高校收入可能有固定年薪、课酬与阶段项目，是否有奖金、支持差旅或出版要查合同。教育学岗位的实习督导、教研、课程开发和学生研究支持，与哲学宗教学的研讨、文本导读、论文反馈及公共课准备不能用同样名义课时比较。\n\n面谈先问一个初始交付，能不能按导师或学系的意见反馈修改。教育学教师可以展示选一个训练目标、比较学生资料并提出有证的教学变化。另一端可展示读复杂原文、还原论证、解释异议与保持语境。课堂成绩、聘任、教学资格或研究伦理均由真实单位规定，不要拿岗位页面当管理原则。\n\n从同一区、同等级职位比较机会时，可以追查课堂规模、可接受的课程、可用研究支持和升阶标准。若岗位只是按已有教材代课或做日常评分，仍能练组织能力，但很少接到主张沉淀、方法选择和课程反馈。真实发展要核可获得的阅稿时间、课程负责人和审核后如何变更。\n\n两方向都要能用清楚文字给非本专业人看。教育侧要避免把一次局部课堂结果推广到同年级全部，哲学或宗教学要避免将概念反例推作某一传统或人的真实意图。书面样本写文本、样本、反例及下一步，利于比较听课、教研讨论、课程管理或研究写作中自己更喜欢哪一份。\n\n比如老师收到“轮次一样就公平”的说法，教育学侧可以核观察时段、参与条件、需要暂未收到的证据和能采用的评价。哲学侧可从措辞拆前提与结论，宗教学侧还会核结论是否把语境相差很远的段落混用。两位都能让学生做练习，处理公开课堂数据的权限仍按同一制度。\n\n另一项面试准备是先对照招聘公告上的授课与研究，再看给付算哪些工时。有岗位主要面向教师准备、教案、评估或教育政策；有岗位要带文本研讨、学术写作并顾方法。对比实际聘期、研究资源、备课与阅卷，确定单人承担哪些，以及只能协助哪些，不能把过往在某场学术会议发言算工作资格。\n\n实践能力可用纸上两种例子说明：一个教案评估有清楚目标、材料和复核依据，一个研讨论证有可核原句、前提和反例。若只有一组课堂观察，就加写不能覆盖哪些学生及有谁可看，避免提前推出全班效果。自己想长做哪种交件，也是找岗位与问合适工作的依据。",
      "roleAColumn": "教育学系或教师教育项目",
      "roleBColumn": "哲学与宗教学方向",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "学生主要交件",
          "roleA": "教学方案、课堂观察或实习反思。",
          "roleB": "文本解读、论证提纲、讨论或书面报告。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "判据",
          "roleA": "课程目标能否对应学生展示的表现。",
          "roleB": "论点是否成立，文本与前提能否支撑结论。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "教学投入",
          "roleA": "示范、试讲反馈、教学评价设计。",
          "roleB": "阅读辅导、研讨组织和书面论证反馈。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "责任权限",
          "roleA": "课程内按评分标准处理，实习另按培养方案。",
          "roleB": "课程评分按教学大纲，跨课规则由有权人协调。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "学术准备",
          "roleA": "核导师方向、教育研究、师范课程和实习经历。",
          "roleB": "核院系招聘方向及教学范围，与学术成果对照。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "课外工作",
          "roleA": "问实习走访、调研和学生指导计不计入工作量。",
          "roleB": "问研讨课写作反馈、学术研究和教务服务比重。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "跨方向",
          "roleA": "课程设计可迁移，补目标学科概念与文献。",
          "roleB": "研讨与写作反馈可以沿用，再补教师教育与评估训练。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一次助教培训怎样评两份作业",
      "summary": "教学案例中，两门课都用了节制发言次数的课堂规则。",
      "triggerLabel": "轮流发言的记录只有次数：",
      "triggerBody": "练习表列每组的发言人数，没记录发言内容或被打断的情况。",
      "triggerCaveat": "先写观察能证明什么，再写不能证明的判断。",
      "rows": [
        {
          "stage": "核学习证据",
          "roleLabel": "教育学方向",
          "tone": "roleA",
          "verifiedFacts": "规则和观察窗口已给出。",
          "openGaps": "缺先前时段记录，无法判断改善情况。",
          "actionAndApproval": "要求学生写出当前比例，标注适合补的观察指标。"
        },
        {
          "stage": "核判断理由",
          "roleLabel": "哲学与宗教学方向",
          "tone": "roleB",
          "verifiedFacts": "示例主张把平等次数当成公平。",
          "openGaps": "学生还没说明为什么次数足以代表机会。",
          "actionAndApproval": "建议写明所依前提，并用一条反例检验。"
        }
      ],
      "recoveryAcceptanceTitle": "可用于课堂反馈的交付",
      "recoveryAcceptanceCriteria": "各自留下证据位置、评分依据和哪些结论仍需核实。",
      "defenseLayerNote": "即使共用同一个例子，两门课仍应按各自目标给分。"
    },
    "payAndCerts": {
      "title": "大陆高校聘用与教育行业工资",
      "summary": "教育行业的单位均值涵盖不同学段和职务，不能拆成两个高校方向的工资。",
      "salaryHeading": "2025 年教育行业工资背景",
      "salaryBody": "国家统计局 2025 年城镇单位工资统计表 2、表 5 ：教育行业城镇非私营单位就业人员税前年平均工资为 133,539 元，城镇私营单位为 63,908 元。两岗引用同一套行业数据，不能从中得出学科差额。\n\n看高校岗位时，核聘期、基础工资、授课工作量和科研或指导相关考核。\n\n教育学岗若含实习联络，问它算不算工作量。哲学与宗教学岗核研究方向和排课是否与招聘公告一致。",
      "certs": [
        {
          "name": "高校教师资格",
          "officialScope": "《教师资格条例》列高等学校教师资格类别。",
          "workplaceBoundary": "资格类别与院系具体岗位的专业、研究及聘任要求需要分别核对。",
          "verificationTips": "查看正式岗位公告并向院校询问资格认定安排。",
          "officialLinks": [
            {
              "label": "教师资格条例原文",
              "href": "https://xzfg.moj.gov.cn/front/law/detail?LawID=1443",
              "note": "核资格类别与适用范围。"
            }
          ]
        },
        {
          "name": "学科研究方向与高校岗位选聘",
          "officialScope": "教育部研究生教育学科专业目录分别列有教育学和哲学。岗位学科范围及研究成果由招聘院校具体核对。",
          "workplaceBoundary": "具有相关学历还要确认高校聘任及教师资格要求。教育实习督导和哲学、宗教学课程的授课范围依学校安排。",
          "verificationTips": "同时核对学科、授课门类、研究方向、聘任形式和所需成果，避免把一个院系要求带到另一院系。",
          "officialLinks": [
            {
              "label": "教育部研究生教育学科专业目录",
              "href": "https://fx.xwapp.moe.gov.cn/article/202209/63214de5f858056a22552341.html",
              "note": "查教育学与哲学学科分类。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "向院系核对实际工作量",
      "interviewChecklistQuestions": [
        {
          "label": "教学与指导",
          "question": "哪些实践指导、试讲反馈或研讨课计入工作量？"
        },
        {
          "label": "聘期考核",
          "question": "课程、研究和服务各自怎样列入书面任务？"
        }
      ]
    },
    "checklist": {
      "title": "哪种学生作品值得你长期读",
      "summary": "各选一个可展示的任务和一个想问的聘用条件。",
      "skillsHeading": "试讲材料",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "用活动展示教学目标",
          "summary": "写一条能从学生表现直接对应的评价项目。",
          "interviewQuestions": [
            "本岗会参与实习反馈标准的设计吗？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "用文本带学生练论证",
          "summary": "为一页原文列出结论、理由和可讨论问题。",
          "interviewQuestions": [
            "试讲会按通识课还是方向课评估？"
          ]
        }
      ],
      "conditionsHeading": "聘期与课外工作",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "带实习",
          "summary": "评估是否愿意与学校安排试讲和回访。",
          "interviewQuestions": [
            "实习学校的协调由谁承担？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "研讨和作业反馈",
          "summary": "核实写作课和研讨课的班人数。",
          "interviewQuestions": [
            "指导毕业论文如何分派？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "聘期内教学、研究和服务的书面比例如何确定？"
      ],
      "crossTrackNote": "两岗可以共享讨论组织能力，核心区别在需要持续评估哪种材料。",
      "offlinePrintHint": "带自己的一份教案或评分表示例，标清还要问哪些工作量条件。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：同一讨论，写两种意见",
      "summary": "任选一条路线。只用下列教学资料。",
      "publicLinks": [
        {
          "label": "教育与教学评价任务索引",
          "href": "https://www.onetonline.org/link/summary/25-1081.00#Tasks",
          "note": "用于了解岗位，下面的纸面材料可独立作答。"
        }
      ],
      "factSummary": "教研表 D4：小组 10 人，7 人按一人一轮的规则发言，3 人未发言。没有执行前记录，也没给发言质量评分。例文写「每位发言者次数一样，所以规则公平」。一位要多一点准备时间的人没用上轮次。\n\n教师可建议修改，共用规则由课程负责人批准。\n\n交件只用 D4 的教研样本。记录表分在场总人数、实际发言人数、具体观察与未做的对照，两个百分比若分母不同须分别说明。第一轨要写缺的对比证据，不能把一次观察认成改变原因。第二轨把论证的文字和公平所需条件分开，对照一个有相同轮次但无法使用的具体人。\n\n各轨只提审议方案，流程、样本含义和改规则权限写在不同栏。",
      "taskA": {
        "title": "教育学意见",
        "instruction": "算发言比例，列一项缺少的观察依据，注明谁批准改规则。"
      },
      "taskB": {
        "title": "哲学论证意见",
        "instruction": "算发言比例，写出隐含前提和一条反例，注明批准人。"
      },
      "rubricTitle": "按三项复核",
      "rubricPassRule": "两项共用及选中方向的一项都要满足。",
      "rubricItems": [
        "共用：用发言人数和总人数求比例。",
        "共用：指出课程负责人批准改变。",
        "教育：指出缺规则前的同口径记录或缺内容质量记录。",
        "哲学：写出隐含前提并用题面情况检验。"
      ],
      "sampleAnswerA": "7÷10＝70%。没有实施前的同口径记录，不能判断参与有没有改善。改规则由课程负责人批准。 尚未比较执行前或另班条件，不把 70% 说成上升；可以找同样问题、时段、场景的参与记录核。",
      "sampleAnswerB": "七名发言者占 70%。论证默认相同发言次数足以构成公平。有人虽然分到轮次，却没有足够准备时间用它。课程负责人批准改规则。 指出轮次平均仍要能实际参与，现有片段足以提出反例，但不评价所有未发言者，且需正式审查。",
      "publicLinksHeading": "课程岗位资料：",
      "factSummaryHeading": "课堂观察资料：",
      "sampleAnswerALabel": "教育反馈：",
      "sampleAnswerBLabel": "论证反馈：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "继续比一项高校工作要求",
      "summary": "按最想了解的教学、研究或聘期问题选择。",
      "cards": [
        {
          "id": "compare",
          "badge": "多看一组",
          "meta": "相邻高教工作",
          "tone": "neutral",
          "title": "对照另一项高校教学方向",
          "description": "了解不同学科要评估的作品和学期任务。",
          "purposeHint": "打算多比较一项方向时用",
          "ctaLabel": "查找其他高校教职对照",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面谈记录",
          "meta": "聘期备忘",
          "tone": "neutral",
          "title": "记下试讲与指导工作量",
          "description": "把希望院系说明的聘期任务写入工作单。",
          "purposeHint": "用在院系面谈前",
          "ctaLabel": "保留一条高校面谈问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "活动兴趣",
          "meta": "霍兰德",
          "tone": "roleA",
          "title": "探索更感兴趣的教学任务",
          "description": "对照评课、带讨论、读文本与做研究的偏好。",
          "purposeHint": "选方向之前参考",
          "ctaLabel": "查看高校活动兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作节奏",
          "meta": "职业规划",
          "tone": "roleB",
          "title": "评估教学与学期节奏",
          "description": "考虑批改、实习带队、研讨安排和研究周期。",
          "purposeHint": "对比不同聘用条款时使用",
          "ctaLabel": "探索高校工作风格",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看两个单岗资料",
      "profileLinks": [
        {
          "label": "高等教育教育学教师档案",
          "href": "/zh/career/jobs/education-teachers-postsecondary"
        },
        {
          "label": "高校哲学与宗教学教师档案",
          "href": "/zh/career/jobs/philosophy-and-religion-teachers-postsecondary"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "两岗都备课，教育学方向与哲学方向的不同是什么？",
        "answer": "教育学方向可以评估学生是否会设计、评价教学；哲学或宗教学方向可以评估阅读、概念理解和论证。比较工作时看院系具体课程。"
      },
      {
        "id": "pay",
        "question": "教育行业平均工资能看出学科之间的收入差吗？",
        "answer": "行业表不能给出学科差额。比较同城市和同聘期的报价，先把月薪或每门课支付换算到同一学期；再按课时、备课批改、实习指导、学生指导与研究服务列工作量。请院系确认哪些任务计薪或计入评聘，避免用课堂时数低估任务。\n\n逐份列保证教学期、备课、批改与反馈的有薪时间。只有录入成绩或转发材料而不负责课程设计、缺少学生反馈与指导的聘任，难形成独立教学实绩，不能按承担整门课程的岗位估价。"
      },
      {
        "id": "entry",
        "question": "高校教师资格和院系聘任一样吗？",
        "answer": "两者分别核对。资格有相应类别，聘任还要根据院系所需方向、教学和研究要求确定。"
      },
      {
        "id": "ai",
        "question": "教学软件能直接给论文或试讲评分吗？",
        "answer": "可以协助整理作业或草拟反馈。评分依然要按课程规定由教师核验学生作品和证据。"
      },
      {
        "id": "appointment",
        "question": "应聘时怎样问实习指导？",
        "answer": "问需不需要驻点、联系实习学校或评价学生，并确认它怎么计入教学任务。"
      },
      {
        "id": "scope",
        "question": "宗教学方向和哲学方向用同一份招聘条件吗？",
        "answer": "不能从职业统计分类推定。学科、研究领域和课程条件须对照当期院系公告。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn",
        "title": "大陆工资和资格材料",
        "links": [
          {
            "label": "教育行业工资表 2 和表 5",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "2025 年城镇单位，按所有制区分。"
          },
          {
            "label": "高等学校教师资格类别来源",
            "href": "https://xzfg.moj.gov.cn/front/law/detail?LawID=1443",
            "note": "查资格类别与制度条文。"
          }
        ]
      },
      {
        "id": "work",
        "title": "高校课程和教学活动",
        "links": [
          {
            "label": "教育学教师的课程任务",
            "href": "https://www.onetonline.org/link/summary/25-1081.00#Tasks",
            "note": "用于职业任务对照。"
          },
          {
            "label": "哲学与宗教学课程任务",
            "href": "https://www.onetonline.org/link/summary/25-1126.00#Tasks",
            "note": "用于研讨、课程与学术工作对照。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "education-teachers-postsecondary-vs-philosophy-and-religion-teachers-postsecondary",
    "locale": "en",
    "title": "Postsecondary Education Teachers vs. Philosophy and Religion Teachers: Read past the course title",
    "description": "Compare teacher preparation coursework with ethics, logic and religious studies, from student assignments to appointment scope.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Two seminars discuss an equal-turn rule. Education faculty ask what future teachers would observe to evaluate it. Philosophy or religion faculty can ask what makes an argument for the rule defensible. Choose education if you want to assess teaching practice. Choose philosophy or religion if you want sustained work with reasoning, texts and interpretation.",
      "roleA": {
        "badgeTitle": "Education Teachers, Postsecondary",
        "riasecLabel": "Holland top 3 SIC · profile code SI",
        "aliases": "Postsecondary education instructor",
        "keywords": "Teacher preparation, assessment, teaching feedback"
      },
      "roleB": {
        "badgeTitle": "Philosophy and Religion Teachers, Postsecondary",
        "riasecLabel": "Holland top 3 SIA · profile code SI",
        "aliases": "Philosophy or religious studies instructor",
        "keywords": "Reasoning, close reading, interpretation"
      },
      "interviewBoundaryTitle": "Read past the course title",
      "interviewBoundaryQuestions": [
        "Does the appointment include observing candidates in school placements?",
        "How does the department divide time among teaching, research and advising?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SI and SI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "A single teaching case becomes two assignments",
      "summary": "The instructors share the situation and design different evidence of learning.",
      "ariaLabel": "Teacher education and philosophy faculty receive a common example and return discipline-specific feedback",
      "leftZoneTitle": "Assess learning in practice",
      "leftSteps": [
        {
          "title": "Define the learning goal",
          "detail": "State the observable work that would show understanding."
        },
        {
          "title": "Design an observation",
          "detail": "Name what participants should record and over which window."
        },
        {
          "title": "Write feedback",
          "detail": "Tie the feedback to the evidence and make the improvement concrete."
        }
      ],
      "centerZoneTitle": "Two handoff points",
      "upperBridge": {
        "title": "Share the case wording",
        "line1": "Use one written description.",
        "line2": "Separate the rule from observations about it."
      },
      "lowerBridge": {
        "title": "Return assignment feedback",
        "line1": "Each course explains what its rubric measures.",
        "line2": "The workshop coordinator collects proposals for any shared revision."
      },
      "rightZoneTitle": "Assess an interpretation or argument",
      "rightSteps": [
        {
          "title": "Frame the question",
          "detail": "Identify the relevant claim, text or concept."
        },
        {
          "title": "Test the reasoning",
          "detail": "Ask what the conclusion assumes and what an objection would show."
        },
        {
          "title": "Assess the response",
          "detail": "Distinguish stating a position from supporting it."
        }
      ]
    },
    "matrix": {
      "title": "Compare the academic work products",
      "summary": "Open three more rows for preparation, appointment and mobility.\n\nThe two university appointments can use the same classroom and still ask students to do different work. An education faculty member may need to see whether a lesson or evaluation can support teacher preparation or a program decision. A philosophy instructor may ask students to identify an unstated premise and test what follows from it. A religion course may also ask students to read an interpretation in the context of its source and tradition. None of the responsibilities is established merely by asking whether the class had a discussion.\n\nUse one workshop as a paper test. An education sample can identify the learning objective, what the instructor observed, which comparable data are missing and how students might be asked to try again. A philosophy or religion sample can describe a statement, its premise and whether a counterexample or another reading changes its reach. Provide the appropriate reader and permission setting. Do not take identifying student material, assume a discussion rule was accepted or attribute one opinion to a whole group.\n\nUniversity recruitment varies by level and department. An education search can concern teacher preparation, educational policy, learning technology or a particular research method. A philosophy or religion search can concern an area of specialization, introductory service teaching, specified textual traditions or research and advising. A named search can illustrate the actual job opening, not typical conditions at all institutions. Read the required qualifications, course load and duties before treating a department name as a career path.\n\nAsk how teaching and research time are assigned. A faculty member may be scheduled to teach, advise, review course material, coordinate an authorized placement or publish. A philosophy and religion appointment can include preparation of readings, small seminars, general course coverage and feedback, and a teaching-track education position may have its own curriculum or placement duties. Fixed term and salaried jobs can value time very differently. Compare actual guaranteed months, expected teaching and paid development rather than converting everything to contact hours.\n\nCareer progression needs evidence of the work you want to own. Someone hired mainly to mark work or run sections can learn from existing course records. An appointment that supports course design, reviewed educational research or a defended disciplinary argument gives different opportunities. Ask who reviews a sample, what kind of publication or program outcome a grade recognizes, and when feedback on your first course or seminar arrives.\n\nIf changing directions, transfer clear writing, facilitation and reading of evidence. For an education role add program assessment, learning evidence and awareness of what a placement or school can approve. For philosophy or religion add argument analysis, close reading and a source-aware interpretation. Use authorized or original texts and the actual appointment’s requirements. No default rule connects a new subject with permission to change grades, approve curriculum or evaluate protected information.\n\nCompensation should be compared through a common appointment. List guaranteed pay, terms on teaching outside the normal schedule, advising and grading, research support and required travel or training. Check which grade is tied to responsibilities and outputs, and what can be learned in a role that mainly substitutes for other staff. A broad employee statistic helps understand its population. It is not a substitute for the campus’s actual agreement or for time spent preparing a course.\n\nTo make a useful comparison, describe what will come back after you submit a lesson or argument. A teaching reviewer may ask for evidence aligned with a criterion and comparable observations. A disciplinary reviewer may ask how a conclusion follows, whether a counterexample changes it or whether another text should be used. Being able to tell what each reader can judge is a practical skill in its own right.\n\nFollow two different academic decisions from the same observation. An education instructor diagnoses whether the activity captured what students were supposed to learn and what comparable evidence is still absent. A philosophy instructor asks whether a stated conclusion follows from an accepted premise. A religion course may require interpretation anchored in the exact text and historical or community context. Equal speaking turns, reported experiences and quality of reasoning are separate observations. The teaching review or curriculum authority should decide changes under the appropriate arrangement.\n\nRead the institution’s first written deliverable closely. In one role a staff member may design an assessment or coordinate a supervised teaching placement. In another the work may include choosing readings, leading seminar discussion and reviewing an argument. The role can also involve advising, committee and research duties with a distinct calendar. Ask for specific workload, office and mentoring conditions instead of assuming a nominal course load reflects all the work.\n\nA portfolio might have one usefully narrow teaching objective and one sourced interpretive claim. For each, state how a reader can check progress or the premise and which aspect is beyond the evidence. Retain the source and explain a new example without sharing student records. Check what the institution actually expects from separate tracks in teaching, service and research. Work dominated by administration might offer training and contacts but little opportunity to direct either kind of professional inquiry.\n\nCompare an individual lecture, a course appointment and a research-supported job separately. Put guaranteed months and pay alongside preparation, mentoring, assessment, publication and travel. Ask what time is valued and which criteria govern promotion at that institution. Exercise results, a publication record and classroom participation do not prove the conclusions that the other role would need. Look for specific examples of qualified appraisal and feedback.\n\nWhen reporting teaching evidence, name the group observed and the authority for any revised course. A seminar argument can use a counterexample without claiming that every student had the same experience.",
      "roleAColumn": "Teacher education faculty",
      "roleBColumn": "Philosophy or religion faculty",
      "expandButtonLabel": "Show 3 more: Preparation, Appointment, Switching fields",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Student work",
          "roleA": "An assessment plan, practice lesson or documented teaching reflection.",
          "roleB": "An argument, interpretation or response that engages evidence and objections.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Evidence",
          "roleA": "A learning objective and a record of how student work demonstrates it.",
          "roleB": "Textual support, premises and a defensible interpretation.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Recurring work",
          "roleA": "Design coursework and assess practice, methods or research assignments.",
          "roleB": "Design seminars and give feedback on conceptual and written work.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "Applies course assessment policy; placement decisions follow program rules.",
          "roleB": "Grades according to the seminar rubric and department policy.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Preparation",
          "roleA": "Check degree, field-practice duties and research expectations named in the search.",
          "roleB": "Check the target discipline and specialization named in the search.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Appointment",
          "roleA": "Ask how partner-school coordination or student supervision counts.",
          "roleB": "Ask how introductory teaching, research and advising count.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Switching fields",
          "roleA": "Course design transfers; a new department may require distinct subject expertise.",
          "roleB": "Seminar instruction transfers; build evidence of preparing future teachers if changing fields.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One participation rule, two faculty notes",
      "summary": "A workshop provides the same rule and observations to two courses.",
      "triggerLabel": "Equal turns as the starting point: ",
      "triggerBody": "Each student may speak once. The observation sheet tracks speaking but does not describe student experience.",
      "triggerCaveat": "Observed participation and a judgment of fairness address different questions.",
      "rows": [
        {
          "stage": "Write the observation limit",
          "roleLabel": "Education instructor",
          "tone": "roleA",
          "verifiedFacts": "The rule and attendance records are on the sheet.",
          "openGaps": "Meaningful participation was not measured.",
          "actionAndApproval": "Tell students what the observation supports and ask for a suitable second measure."
        },
        {
          "stage": "Identify the implicit premise",
          "roleLabel": "Philosophy or religion instructor",
          "tone": "roleB",
          "verifiedFacts": "A sample argument says equal turns are fair.",
          "openGaps": "No reason is given for why equal time is sufficient.",
          "actionAndApproval": "Mark the missing premise and ask for a counterexample before assessing the argument."
        }
      ],
      "recoveryAcceptanceTitle": "Make the two reviews traceable",
      "recoveryAcceptanceCriteria": "Give each student feedback tied to that course's evidence, criteria and decision owner.",
      "defenseLayerNote": "A classroom observation by itself cannot resolve the fairness question."
    },
    "payAndCerts": {
      "title": "Academic appointments and American wage figures",
      "summary": "Two national estimates describe distinct postsecondary occupations.",
      "salaryHeading": "May 2025 annual wages",
      "salaryBody": "May 2025 U.S. BLS OEWS median annual wages were $75,350 for postsecondary education teachers (25-1081) and $80,260 for postsecondary philosophy and religion teachers (25-1126). The difference was $4,910. National annual wage estimates in order P10, P25, P50, P75 and P90. Postsecondary education teachers: $39,530, $53,770, $75,350, $97,590, $126,860. Postsecondary philosophy and religion teachers: $49,140, $62,600, $80,260, $104,770, $139,580.\n\nBoth figures describe covered wage-and-salary employee jobs in U.S. dollars, excluding the self-employed.\n\nCheck whether an appointment rate is for a full year, an academic year or a course. Ask what supervision, advising and research duties the offer includes.",
      "certs": [
        {
          "name": "Graduate preparation for college teaching",
          "officialScope": "BLS reports doctoral education as typical for postsecondary teachers. Some institutions and positions may hire candidates with a master’s degree.",
          "workplaceBoundary": "Each institution decides which discipline and graduate preparation meet its teaching needs. The assigned courses and research workload are identified separately.",
          "verificationTips": "Check whether a search expects a doctorate, a related subfield, teaching material or documented research.",
          "officialLinks": [
            {
              "label": "BLS Postsecondary Teachers education",
              "href": "https://www.bls.gov/ooh/education-training-and-library/postsecondary-teachers.htm#tab-4",
              "note": "See typical and alternative graduate preparation."
            }
          ]
        },
        {
          "name": "Education faculty and prior teaching credentials",
          "officialScope": "BLS notes that postsecondary teachers in some fields may need a prior license or certification, including a teaching credential for some education faculty.",
          "workplaceBoundary": "This is a possible employer requirement for assigned duties. Philosophy and religion searches may instead emphasize scholarly specialization, writing and teaching.",
          "verificationTips": "If a role includes supervising teacher preparation, confirm which field credential or school experience the institution accepts.",
          "officialLinks": [
            {
              "label": "BLS postsecondary licenses and certifications",
              "href": "https://www.bls.gov/ooh/education-training-and-library/postsecondary-teachers.htm#tab-4",
              "note": "See the section on licenses, certifications and registrations."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask the department about the contract",
      "interviewChecklistQuestions": [
        {
          "label": "Payment period",
          "question": "Does this rate correspond to a course, visiting appointment or full academic year?"
        },
        {
          "label": "Assigned duties",
          "question": "How are work outside classes and supervision counted?"
        }
      ]
    },
    "checklist": {
      "title": "Which kind of student's work would you like to assess?",
      "summary": "Bring one sample assignment and ask how the appointment distributes the supporting work.",
      "skillsHeading": "Two ways to demonstrate course design",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Link practice to a criterion",
          "summary": "Show how a candidate can demonstrate one aspect of effective instruction.",
          "interviewQuestions": [
            "Does the program collect separate feedback from partner schools?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Use a reading to assess reasoning",
          "summary": "Show how an assignment tests interpretation and responses to objections.",
          "interviewQuestions": [
            "Does the search prioritize a specialization or breadth in introductory courses?"
          ]
        }
      ],
      "conditionsHeading": "Work outside the classroom",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Plan for supervision",
          "summary": "Check whether site visits are part of the teaching load.",
          "interviewQuestions": [
            "Who coordinates the placement calendar?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Allow time for written feedback",
          "summary": "Compare the course and advising workload.",
          "interviewQuestions": [
            "How does the department assign writing-intensive courses?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What work is expected during weeks when classes do not meet?"
      ],
      "crossTrackNote": "A title that includes teaching can hide quite different assessment, supervision and research obligations.",
      "offlinePrintHint": "Bring a rubric and one question about the time needed to use it."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute exercise: two notes on one seminar",
      "summary": "Choose one discipline. Read the workshop sheet and draft a short note.",
      "publicLinks": [
        {
          "label": "Postsecondary education faculty task reference",
          "href": "https://www.onetonline.org/link/summary/25-1081.00#Tasks",
          "note": "Optional background; the workshop sheet is enough."
        }
      ],
      "factSummary": "Teaching sheet T6. Eight students attend. Six speak once; two do not speak. No baseline or rating of contributions was collected. Sample argument: all students who speak get one turn, so the rule is fair. One student who needs extra time cannot use their turn.\n\nFaculty may recommend changes; only the course coordinator can approve a shared rule change.\n\nWork from the T6 teaching sheet only. Make a small attendance row for total present, number who spoke, and number who did not speak. Identify evidence the instructor did not collect, rather than inventing a new observation. In the teaching track, identify a fair baseline for the same type of discussion. In the argument track, separate equal assigned turns from the ability to make use of a turn. Provide a reason for questioning the written claim and send that note to the authorized coordinator.",
      "taskA": {
        "title": "Education note",
        "instruction": "Calculate participation, identify one missing observation and name the approver."
      },
      "taskB": {
        "title": "Philosophy note",
        "instruction": "Calculate participation, identify the missing premise, give an objection and name the approver."
      },
      "rubricTitle": "Three checks per choice",
      "rubricPassRule": "Meet both common items and the criterion for your selected course.",
      "rubricItems": [
        "Both: compute the speaking share from the provided counts.",
        "Both: name the coordinator as change approver.",
        "Education: identify the missing baseline or contribution measure.",
        "Philosophy: state the missing premise and test it with evidence from the packet."
      ],
      "sampleAnswerA": "Six of eight spoke, or 75%. Without a baseline, the available observation does not establish improvement. Ask for a comparable pre-rule observation. The course coordinator approves changes. Use eight as the denominator because it counts those present. The first run gives a level of observed participation, without supporting a claim of improvement. Hold the rule change until the coordinator reviews it.",
      "sampleAnswerB": "Participation was 75%, six of eight. The argument assumes equal turns suffice for fairness. A person who needs more time might receive a turn while being unable to use it. The course coordinator approves amendments. The objection shows a case in which equal allocation and equal opportunity diverge. It does not establish why the other non-speaker did not speak.",
      "publicLinksHeading": "Faculty role reference: ",
      "factSummaryHeading": "Teaching sheet excerpt: ",
      "sampleAnswerALabel": "Education note example: ",
      "sampleAnswerBLabel": "Argument review example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore faculty work and appointment choices",
      "summary": "Use the next step that matches an open question from the comparison.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Related faculty work",
          "tone": "neutral",
          "title": "Find another academic discipline to compare",
          "description": "See which kinds of student work its faculty assess.",
          "purposeHint": "Use if both fields are still in consideration",
          "ctaLabel": "Look for a teaching career pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Prepare an interview",
          "tone": "neutral",
          "title": "Save a workload question for the search committee",
          "description": "Record what duties count toward teaching, research or service.",
          "purposeHint": "Carry it to an appointment conversation",
          "ctaLabel": "Save an academic workload question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Classroom activities",
          "tone": "roleA",
          "title": "Explore interest in instruction and inquiry",
          "description": "Reflect on classroom practice, primary texts and discussions.",
          "purposeHint": "Use to choose a field to investigate",
          "ctaLabel": "Explore your faculty activity interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Academic rhythm",
          "tone": "roleB",
          "title": "Assess the fit of course and review cycles",
          "description": "Consider repeated feedback, advising and term deadlines.",
          "purposeHint": "Use before comparing appointment terms",
          "ctaLabel": "Assess your faculty work rhythm",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Single-occupation faculty profiles",
      "profileLinks": [
        {
          "label": "Postsecondary education teaching profile",
          "href": "/en/career/jobs/education-teachers-postsecondary"
        },
        {
          "label": "Postsecondary philosophy and religion profile",
          "href": "/en/career/jobs/philosophy-and-religion-teachers-postsecondary"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "How do the jobs differ when both teach seminars?",
        "answer": "Education faculty may assess whether learners can design and evaluate instruction. Philosophy or religion faculty may ask students to support an interpretation, clarify a concept or respond to an objection."
      },
      {
        "id": "pay",
        "question": "Do national medians compare specific adjunct contracts?",
        "answer": "Compare the same appointment period and required hours. Convert per-course or academic-year pay to the same term, then allow for preparation, grading, placements, advising, research and service. Verify which duties are paid or count in appointment review; a lighter classroom schedule can still include substantial supervision or writing feedback.\n\nFor the same semester, include guarantees for preparation, assessment and office hours when paid. A role limited to uploading grades or copying slides provides little evidence of curriculum design or student feedback. Check whether the next grade requires ownership of those work products."
      },
      {
        "id": "portfolio",
        "question": "What should a teaching demonstration include?",
        "answer": "Show an objective, a suitable student task and a way to assess the work. Match the example to the target discipline and course."
      },
      {
        "id": "technology",
        "question": "Can software assess practice or essays on its own?",
        "answer": "Tools can help organize submissions or draft feedback for review. Instructors remain responsible for reading the work and applying their course policy."
      },
      {
        "id": "appointment",
        "question": "How can I tell whether a position includes research?",
        "answer": "Read the written appointment and evaluation criteria or ask the search committee for the expected teaching, scholarship and service split."
      },
      {
        "id": "scope",
        "question": "Does a combined occupational category mean the departments recruit the same specialization?",
        "answer": "No. Review the precise vacancy, since one department can recruit for a philosophy area and another for work in religious studies."
      }
    ],
    "sourceGroups": [
      {
        "id": "duties",
        "title": "Faculty tasks",
        "links": [
          {
            "label": "Education methods and course responsibilities",
            "href": "https://www.onetonline.org/link/summary/25-1081.00#Tasks",
            "note": "Reference for teacher preparation coursework."
          },
          {
            "label": "Philosophy and religion faculty responsibilities",
            "href": "https://www.onetonline.org/link/summary/25-1126.00#Tasks",
            "note": "Reference for course, research and student work."
          }
        ]
      },
      {
        "id": "compensation",
        "title": "U.S. postsecondary wage figures",
        "links": [
          {
            "label": "Education faculty national OEWS row",
            "href": "https://data.bls.gov/oesprofile/?year=2025&major_group=250000&occupation=251081&measure=13",
            "note": "May 2025 national annual median."
          },
          {
            "label": "Philosophy and religion teaching OEWS profile",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=250000&measure=13&occupation=251126&year=2025",
            "note": "Use SOC 25-1126."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Postsecondary education teachers national wage data",
            "href": "https://www.onetonline.org/link/localwages/25-1081.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Postsecondary philosophy and religion teachers national wage data",
            "href": "https://www.onetonline.org/link/localwages/25-1126.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "education-teachers-postsecondary-vs-philosophy-and-religion-teachers-postsecondary",
    "locale": "zh-TW",
    "title": "大專校院教育領域教師 vs 大專哲學與宗教領域教師：面談要核的課堂外工作",
    "description": "從設計課程、安排學生實習到引導文本與論證討論，讀懂兩種大專校院教職的徵聘條件。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "討論課規定每人只能發言一次。教育領域教師可以讓學生設計觀察，判斷規則如何影響參與；哲學或宗教領域教師可以請學生提出對公平的解釋，並處理反例。想教未來的教師怎麼設計與評量教學，可看教育領域。想教學生釐清概念、閱讀材料及支持論點，可看哲學或宗教領域課程。",
      "roleA": {
        "badgeTitle": "大專校院教育領域教師",
        "riasecLabel": "何倫 前三維 SIC · 檔案碼 SI",
        "aliases": "大專院校教育領域教師",
        "keywords": "教學實作、評量、學生指導"
      },
      "roleB": {
        "badgeTitle": "大專哲學與宗教領域教師",
        "riasecLabel": "何倫 前三維 SIA · 檔案碼 SI",
        "aliases": "哲學或宗教領域教職",
        "keywords": "文本閱讀、概念辨析、論證"
      },
      "interviewBoundaryTitle": "面談要核的課堂外工作",
      "interviewBoundaryQuestions": [
        "系所徵聘是否包括實習指導、到校訪視或夥伴學校聯繫？",
        "授課、研究與導生工作怎麼列在聘任內容裡？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SI 與 SI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "共用一項討論規則，產出兩份回饋",
      "summary": "案例基本資料可共用，各課程依自己的學習目標選擇判據。",
      "ariaLabel": "兩個教學方向共同收案例，分別交回評量及論證意見",
      "leftZoneTitle": "把教學表現寫成可觀察的指標",
      "leftSteps": [
        {
          "title": "對照課程目標",
          "detail": "列出師資生在這個單元應展示的教學能力。"
        },
        {
          "title": "規劃觀察",
          "detail": "說明觀察什麼、用什麼紀錄。"
        },
        {
          "title": "回覆改進方向",
          "detail": "依作品或觀察紀錄標出可改進的教學做法。"
        }
      ],
      "centerZoneTitle": "兩門課的共用資料",
      "upperBridge": {
        "title": "確認案例文字",
        "line1": "讓兩組學生讀到相同的討論規則。",
        "line2": "規則原文與後來的觀察分欄。"
      },
      "lowerBridge": {
        "title": "各課程回傳評量",
        "line1": "聯席討論時可交換回饋摘要。",
        "line2": "任何共用規則變更由指定課務窗口處理。"
      },
      "rightZoneTitle": "把觀點拆成可討論的推理",
      "rightSteps": [
        {
          "title": "界定論題",
          "detail": "確認要處理的概念、閱讀材料或核心主張。"
        },
        {
          "title": "用反例檢查理由",
          "detail": "追問前提，以及證據有沒有支持結論。"
        },
        {
          "title": "提供寫作回饋",
          "detail": "說明論證哪一段有根據，哪裡還需要補足。"
        }
      ]
    },
    "matrix": {
      "title": "進系所面談前先看要評哪種作業",
      "summary": "先看教學產出與權限，另有三列談準備、契約與轉任。\n\n大專校院裡，教育學及哲學與宗教課程同樣可能讓學生討論，但要求的證據不同。教育學要看教法、學習目標、資料與如何判斷活動成效。哲學需要標原主張、前提、反例及判斷有效範圍，宗教研究也可能要查文本、傳統與歷史背景。學生一段意見可進記錄，不等同整套規則已達目標。\n\n用同一張課堂紙本，可以給教學者兩種回件做選擇。教育側寫量到什麼、如何取得相同時段的對照、哪些還不能評估。哲學側寫案例中推理是否把相同機會與可使用機會視為一致，再給可理解的異議。這些是練習與提議，不替學校或有授權的召集人調整評量、課程或正式紀錄。\n\n職涯從實際任用類型核。教育學可能有師資培育、課程、教育政策和實習督導，哲學宗教可能有特定的研究題目、通識、文本或論證教學，地區與大學所需的條件不同。讀一份可公開的學校公告、工作內容及師生安排再判斷。不要以單一職缺常要求的學位，代替所有學校的條件。\n\n準備可分享的兩份樣本：教育學用已公開資料寫目的、來源、哪一個變化要有對照才確認；哲學或宗教用適合公開的文本拆論證、作者背景和未決問題。要實際用學生資料時另查授權、匿名方式與能作何用途。傳給教務人員、副教授或教學團隊時寫有權覆核的人，先查規定不依職稱猜。\n\n面談可問何種課務最需要你接。若內容以改作業、出席和填名冊為主，可以練課堂管理，卻不見得有教學自主研究與課程設計。若部門會陪新老師看課程結果、研究方法與學習評估，確認怎麼取得回饋、使用教材與報告。哲學或宗教學研究也應查會分到哪些文本、是否需學術交流與文件處理。\n\n比較薪資用保證聘期、每期應教時數、備課、閱卷、媒合實習和其他行政／研究時間。若研究計畫或單次授課是另一種委託，先分可以保證的報酬、可報支與條件給付，再以相同的月份或課程數比較。能看教研、研究、出版或教學設計與職等是否有實際關係，不用高中採用規則估大學任用。\n\n要轉向，可沿一份可核的教材找是否可以把問題改寫成學生能做的活動或可批判的句子。教育側可能加強分析實際教學、導師回饋與適用的學習證據；哲學宗教可加強語義、檔案、翻譯與規範討論。避免將單一傳統或教師做法泛化。試著在兩邊各寫一個近似域例並請相關領域的人看。\n\n工作中的協調也可分學術、課務及對外聯絡。教育學可能要跟合作學校、學生與教務，哲學宗教可能要跟一般教育課程、同主題專業與文章出版。面談不需猜哪種較輕鬆，核每份作品幾次會回、需要哪些原件、是否有權承諾計畫及可安排什麼訓練，能更實際理解工作。\n\n看教育學與哲學宗教新手如何被要求準備課程，可以讀兩份校系公告與教學信念。有一端較重學生能不能移用教學方法、實習所需規範和教研回件；另一端較重論證讀法、適用的文本及學生怎樣理解與提出例外。課文版本、閱讀能力和教務規則不在同一欄核。\n\n新人想升任要問幾份成果由誰看。教育學可交一套學習評估、實習資料和調整假設；哲學與宗教可交合適的原文、詮釋及兩種有來源的立場。看實際工作是否只照時間做批閱或也能訂適用課綱，教材內容、學習資料和課程決定各要核當地規則。\n\n薪酬選工作宜再看時間倚重的是授課、備課、研究、招生、課輔或教學行政。聘期、計畫資源與研究所導師評閱若不是與本薪同一條款，分開列。用同縣市及同職等，查哪些可能的費基不一定領得到，尤其專案與按堂和正式任用不要混算。兩種方向都需要讓下一位核原件和見到課程實效。\n\n一份課程意見與實際獲批的教學變更，也要用不同紀錄存放。",
      "roleAColumn": "教育及師資培育",
      "roleBColumn": "哲學與宗教研究",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "學生交件",
          "roleA": "教案、教學觀察紀錄或實習反思。",
          "roleB": "讀書報告、概念分析、論證或申論。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "評量依據",
          "roleA": "課程目標能否對應學生展示的教學作法。",
          "roleB": "結論是否有理由及資料支持，能否回應反例。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "課外教學事項",
          "roleA": "準備活動、觀察實作並提供回饋。",
          "roleB": "備研討課、設計閱讀提問並提供書面回饋。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "權限",
          "roleA": "依課程評量標準給分，實習安排另按校系分工。",
          "roleB": "依課程規範給分，共用課程異動另送審。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "徵聘方向",
          "roleA": "核校系需要的教育領域、授課內容與研究經歷。",
          "roleB": "核徵聘方向是哲學、宗教研究或更細的專長。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作分量",
          "roleA": "核實習安排、校外聯繫和研究占比。",
          "roleB": "核通識或專業課程、論文指導與研究分工。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "轉任準備",
          "roleA": "教學設計可沿用，再補新系所重視的專長。",
          "roleB": "研討與寫作回饋可沿用，再補師資培育或教育評量。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "教學工作坊共讀一份討論紀錄",
      "summary": "同一份紙上情境分給教育與哲學／宗教兩個教學組。",
      "triggerLabel": "每人一輪，但學習表現尚未評量：",
      "triggerBody": "工作坊只列出誰發言，沒有記下理由、發言內容的品質或未發言原因。",
      "triggerCaveat": "可重查的是參與紀錄。規則公平與否需要另一種分析。",
      "rows": [
        {
          "stage": "判讀資料能支持什麼",
          "roleLabel": "教育領域課程",
          "tone": "roleA",
          "verifiedFacts": "觀察表列出發言人數。",
          "openGaps": "缺少同口徑的先前紀錄與內容評量。",
          "actionAndApproval": "回覆已看見的參與狀態及適合補哪一項觀察。"
        },
        {
          "stage": "判讀主張有哪些前提",
          "roleLabel": "哲學／宗教領域課程",
          "tone": "roleB",
          "verifiedFacts": "示例文章認為輪次相等就是公平。",
          "openGaps": "沒有說明遇到有不同需要的同學時怎麼辦。",
          "actionAndApproval": "請學生補理由及反例回應，再依課程標準給回饋。"
        }
      ],
      "recoveryAcceptanceTitle": "讓學生知道該改哪一段",
      "recoveryAcceptanceCriteria": "對各份作品交代依據、未確定內容和可修改之處。",
      "defenseLayerNote": "共用案例可以幫助對話，但評量目的仍要依課程區分。"
    },
    "payAndCerts": {
      "title": "臺灣大專教職的聘用條件",
      "summary": "系所要的課程和研究方向不同，應先確認是專任還是兼任。",
      "salaryHeading": "缺少同口徑的臺灣單職薪資",
      "salaryBody": "封存資料未提供兩領域同口徑的臺灣單職薪資。\n\n學科名稱不足以推算待遇差。美國職業資料也不能換算成臺灣聘用條件。\n\n比較專任、兼任或專案教學時，先把月薪或鐘點費對應到聘期及課程數，再問導生、實習指導、研究與行政工作是否包含在內。即使一週課堂時數相同，合約可能要求不同的課外工作。",
      "certs": [
        {
          "name": "大專校院教師資格及任用",
          "officialScope": "《教育人員任用條例》包含大專校院教師資格與任用事項。",
          "workplaceBoundary": "任用資格要與校系徵聘的課程、專長和聘期要求分開核對。",
          "verificationTips": "對照當次徵聘公告及適用資格條文。",
          "officialLinks": [
            {
              "label": "教育人員任用條例原文",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0150017",
              "note": "查大專校院教師資格與任用。"
            }
          ]
        },
        {
          "name": "大專教師送審與學校聘任",
          "officialScope": "教育部規範大專校院教師的資格審定。學校公告另定學科領域、研究成果及課程需求。",
          "workplaceBoundary": "教育領域若包含教育實習或師資培育，應問學校如何採認相關經驗。哲學及宗教課程按系所方向與學科要求核對。",
          "verificationTips": "把教師資格、實際甄聘條件及可能受聘授課科目列成三欄，逐項問系所。",
          "officialLinks": [
            {
              "label": "教育部專科以上學校教師資格審定辦法",
              "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=FL008629",
              "note": "查資格審定方式。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "看聘書時可分欄問",
      "interviewChecklistQuestions": [
        {
          "label": "實習工時",
          "question": "實習訪視、聯繫與回饋是否計入基本教學工作量？"
        },
        {
          "label": "學期責任",
          "question": "研究、導生及系所服務工作在聘期內怎麼要求？"
        }
      ]
    },
    "checklist": {
      "title": "判斷哪一種教學工作更合拍",
      "summary": "從你願意反覆回饋的作業出發，確認聘任工作。",
      "skillsHeading": "可帶去試教的材料",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "設計一項可觀察的評量",
          "summary": "讓學生作品與課程目標有可指出的對應。",
          "interviewQuestions": [
            "這個位置是否同時負責實習回饋？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "帶一頁閱讀引導",
          "summary": "準備可辨認前提、理由與反例的提問。",
          "interviewQuestions": [
            "試教要呈現學門專長，還是面向跨系學生？"
          ]
        }
      ],
      "conditionsHeading": "教室以外的安排",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "師資生實習指導",
          "summary": "評估是否願意定期與實習輔導教師聯繫。",
          "interviewQuestions": [
            "校外訪視時間如何排入學期？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "研討與寫作準備",
          "summary": "評估是否願意花時間閱讀與批閱長篇作業。",
          "interviewQuestions": [
            "一學期需帶多少研討或論文指導？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "教育、研究和服務是否分別列在聘任與評量文件上？"
      ],
      "crossTrackNote": "相同的授課時數可能連著不同的備課、指導和回饋負擔。",
      "offlinePrintHint": "面談前把已知授課條件和仍要確認的校系工作列成兩欄。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：討論紀錄能支持什麼",
      "summary": "任選教學評量或論證評量，用下方工作坊資料寫一張回覆。",
      "publicLinks": [
        {
          "label": "哲學及宗教領域教學工作",
          "href": "https://www.onetonline.org/link/summary/25-1126.00#Tasks",
          "note": "角色背景。作答所需的資料在下方。"
        }
      ],
      "factSummary": "工作坊表 W2：教室有 12 人，9 人按每人一輪的規則發言。沒有過往的參與紀錄，也未記發言內容。例文主張「發言次數相同，所以公平」。一位需要更多時間讀資料的學生有一輪，但來不及發言。\n\n兩位授課者可建議修正，課務召集人核准共用規則。\n\n兩張回件都用 W2 的在場人數作分母，另寫實際發言、未發言、看到的限制和還沒收集的資料。教育軌回覆需要怎樣的同類課堂、記錄或前測，不能從一次觀察說新規則一定改善。論證軌分給了幾輪與可不可以用到，將例文的假設及反例用自己的話列，不推斷所有人的感受。\n\n讓課務召集人看到只是建議改法，未提供已核准的新規則。",
      "taskA": {
        "title": "教學評量回覆",
        "instruction": "算發言比例，寫缺少的一項觀察依據，註明由誰核准規則。"
      },
      "taskB": {
        "title": "論證評量回覆",
        "instruction": "算發言比例，指出隱含前提與反例，再寫核准人。"
      },
      "rubricTitle": "比對三項重點",
      "rubricPassRule": "勾兩項共用條件及自己方向的一項。",
      "rubricItems": [
        "共用：由出席人數與發言人數計算占比。",
        "共用：由課務召集人核准。",
        "教學：指出欠缺基準或內容評量。",
        "論證：找出省略的前提，並以資料中的情況檢驗。"
      ],
      "sampleAnswerA": "9 人占 12 人的 75%。缺相同情境的過往紀錄，無法判定參與程度有沒有上升。課務召集人核准規則修正。 先查一份同樣計算口徑的期初或先前紀錄，留未發言原因未知，到時把實際觀察交課務召集人。",
      "sampleAnswerB": "發言比例為 9/12（75%）。例文假設輪次一樣就足以公平；需要較多閱讀時間的同學有輪次卻用不上。共用規則由課務召集人核准。 在這個例子發言機會無法實際使用，便不能只以輪次支持公平結論。先提出反例，規則仍待核。",
      "publicLinksHeading": "教學職務：",
      "factSummaryHeading": "工作坊資料：",
      "sampleAnswerALabel": "教學回覆範例：",
      "sampleAnswerBLabel": "論證回覆範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "下一步比較大專教職",
      "summary": "依你最想確認的課程方向或聘用條件選入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "跨領域比較",
          "meta": "其他系所",
          "tone": "neutral",
          "title": "再看一組學術教職",
          "description": "比較不同領域採用的學生作品和教學分工。",
          "purposeHint": "有第三條職涯路線時參考",
          "ctaLabel": "找更多大專教職對照",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "面談提問",
          "tone": "neutral",
          "title": "把聘期問題記下來",
          "description": "記住想問的授課、研究、實習或導生責任。",
          "purposeHint": "適合比對校系公告",
          "ctaLabel": "記錄一項大專聘用條件",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索興趣",
          "meta": "何倫活動",
          "tone": "roleA",
          "title": "比較自己喜歡的教學活動",
          "description": "想想喜歡課程評量、討論引導或文獻閱讀哪一種。",
          "purposeHint": "方向還沒確定時使用",
          "ctaLabel": "看看教學活動偏好",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "學期節奏",
          "tone": "roleB",
          "title": "檢視教學與研究安排是否合適",
          "description": "衡量批閱、學生諮詢、課外實習和研究工作。",
          "purposeHint": "用在比對職缺安排時",
          "ctaLabel": "探索大專教職工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查兩個職務檔案",
      "profileLinks": [
        {
          "label": "大專校院教育教師職務資料",
          "href": "/zh-TW/career/jobs/education-teachers-postsecondary"
        },
        {
          "label": "大專哲學與宗教領域職務資料",
          "href": "/zh-TW/career/jobs/philosophy-and-religion-teachers-postsecondary"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "同樣是大專校院授課，工作差在哪？",
        "answer": "教育方向會帶訓學實作或教育評量，哲學與宗教方向會帶原典閱讀、概念辨析或論證。以實際徵聘課程為準。"
      },
      {
        "id": "pay",
        "question": "兼任跟專任的待遇可以直接放在一起比嗎？",
        "answer": "將鐘點與月薪折到同一聘期，另算備課批改、實習訪視、導生與研究服務的實際時間。向系所核對哪些工作另有給付或計入評聘。只有課堂時數的職務描述，可能沒有把實習指導或作業回饋算進來。\n\n同一學期把有保障的上課、備課、評量及回饋工時分列。只有登打或轉發材料、缺課程設計與學生回饋權責的聘任，不宜按整門課程責任估價。"
      },
      {
        "id": "qualification",
        "question": "符合教師資格就符合系所徵聘條件嗎？",
        "answer": "系所可按課程和研究需求公告特定專長。先核資格規定，再比對徵聘公告。"
      },
      {
        "id": "technology",
        "question": "教師能用工具協助回饋嗎？",
        "answer": "工具可以整理作業及草擬回饋。對學生的作品是否符合要求，仍由教師按課程規範核對。"
      },
      {
        "id": "shift",
        "question": "面談時怎麼問實習指導的工作量？",
        "answer": "問清是否要到校觀課、如何聯繫實習學校、回饋由誰負責，以及要不要另外計時。"
      },
      {
        "id": "specialty",
        "question": "哲學和宗教研究會用同一個徵聘方向嗎？",
        "answer": "要看校系公告。兩者可有共同課程，但徵聘可能針對其中一個領域的特定專長。"
      }
    ],
    "sourceGroups": [
      {
        "id": "taiwan",
        "title": "臺灣大專教師任用材料",
        "links": [
          {
            "label": "教育人員任用條例",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0150017",
            "note": "查大專校院教師任用及資格。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "教學工作內容參照",
        "links": [
          {
            "label": "教育領域授課任務資料",
            "href": "https://www.onetonline.org/link/summary/25-1081.00#Tasks",
            "note": "美國職務分類，僅對照授課方法。"
          },
          {
            "label": "哲學宗教科目教師的工作",
            "href": "https://www.onetonline.org/link/summary/25-1126.00#Tasks",
            "note": "美國職務資料，不作臺灣的資格依據。"
          }
        ]
      }
    ]
  }
];
