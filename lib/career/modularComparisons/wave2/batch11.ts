import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch11: readonly ModularComparisonSpec[] = [
  {
    "pairId": "payroll-and-timekeeping-clerks-vs-tax-preparers",
    "locale": "zh",
    "title": "薪资与考勤文员 vs 税务申报服务人员：录用前核清权限",
    "description": "薪资与考勤文员把核准的时间和工资项目变成可追查的发放记录。税务申报服务人员把支持资料整理成可复核的申报底稿。两边都查数字，交付对象与授权链不一样。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "薪资与考勤文员把核准的时间和工资项目变成可追查的发放记录。税务申报服务人员把支持资料整理成可复核的申报底稿。两边都查数字，交付对象与授权链不一样。",
      "roleA": {
        "badgeTitle": "薪资与考勤文员",
        "riasecLabel": "霍兰德 前三维 CES · 档案码 CE",
        "aliases": "薪资岗",
        "keywords": "考勤核对、工资明细、差异台账"
      },
      "roleB": {
        "badgeTitle": "税务申报服务人员",
        "riasecLabel": "霍兰德 前三维 CEI · 档案码 CE",
        "aliases": "申报岗",
        "keywords": "申报底稿、材料核对和授权"
      },
      "interviewBoundaryTitle": "录用前核清权限",
      "interviewBoundaryQuestions": [
        "哪一位能确认考勤修订变成发放依据？",
        "新版材料谁核、谁有权申报？",
        "新版记录未签核时，哪个状态应保持待确认？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CE 与 CE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "新版工资记录怎样成为申报材料",
      "summary": "一条考勤修订经过发放审批，之后才可能成为申报方可以核对的新版材料。",
      "ariaLabel": "薪资岗 / 申报岗",
      "leftZoneTitle": "薪资岗",
      "leftSteps": [
        {
          "title": "读考勤",
          "detail": "核对本期考勤、请假和获批调整。"
        },
        {
          "title": "核项目",
          "detail": "将已批准的变化反映到发放和核对记录。"
        },
        {
          "title": "送复核",
          "detail": "留下修订来源、审核轨迹及相应工资明细。"
        }
      ],
      "centerZoneTitle": "发放与申报交接",
      "upperBridge": {
        "title": "薪资出具",
        "line1": "发放端按审批出具修订版。",
        "line2": "保留本期版本和被替换的记录。"
      },
      "lowerBridge": {
        "title": "申报核收",
        "line1": "申报端核到新版及授权后更新底稿。",
        "line2": "待补材料不直接作为已获授权的申报输入。"
      },
      "rightZoneTitle": "申报岗",
      "rightSteps": [
        {
          "title": "查资料",
          "detail": "核申报材料版本与委托事项。"
        },
        {
          "title": "列缺项",
          "detail": "做凭证清单，记录缺项及待授权动作。"
        },
        {
          "title": "记申报状态",
          "detail": "交合用底稿、待补清单及授权状态。"
        }
      ]
    },
    "matrix": {
      "title": "同一份更正的双重核对",
      "summary": "分别看考勤、发放、更正与申报授权处于哪一步。\n\n两个岗位都怕数字抄错，但查的不是同一件事。薪资岗先核员工标识、工时、适用费率和发放截止，保留考勤管理员与主管的核准。涉税申报端先查是哪个申报主体、哪一期间、收到哪些支持资料及代理范围。漏一张工时变更会影响薪资单；漏一笔申报信息要在底稿写清需由谁补、尚不可形成哪个结论。\n\n看实际的工作成果，不只是录入画面。薪资岗可将薪资登记册与人事资料对上，注明加项、扣项和因何取得确认；给有权限的人一份重算和支付核对。申报侧留原支持文件、用到的版本、相同收入记录是否重复和待补事项。最终由用人单位的发放负责人或适用授权的申报人员完成各自手续。\n\n做这个职业转换，可用两份完全模拟的干净文档练习版本管理。考勤文员先建更正台账，把旧版、批准、发放回执串起来；申报服务人员用脱敏资料建底稿目录，分别列收取日、所在期及涉及的责任人。处理真实材料时应使用雇主指定权限，不在面试中展示个人工资或客户识别信息。\n\n职位即使同属财会支持，也要问定级依据。发放侧可以承担一个班次的考勤核对、一个工资批次的差异复核或跨单位结账，人事与财务的职责应写清。申报侧可能只收资料，也可能在上级核准下完成工作底稿或复核；申报人、代理单位和客户书面委托各有什么作用，跟岗位系统账户应分开检查。\n\n考虑工时，不要把月末与申报季当成同一个岗位节奏。发放的固定周期、临时更正、往返部门和提前截止要纳入书面工时；申报侧要算客户补件、复核疑难和项目结算，核是否要求自费培训。收集近期同地各一份可公开的职位说明和计薪条款，区分固定工资、繁忙期间给付和需要额外资格的职责。\n\n同一条记录也会进入下一期。薪资侧先确认工时调整属于哪个工周、费率何时生效、上期是否已发出，然后在本期表中注明哪一张更正对应旧项。申报侧收到补发或对象更正，再查它对应哪个纳税期间及能否支持修改。不要为了让金额对上，就把下一期的值填回已经结案的原记录。\n\n核入行条件时，可把用人要求和法定代理分开。薪资与考勤侧，熟悉人事、考勤与表格主要用于定位原始记录，内部审批仍由具授权人员负责。申报端若涉及受托服务，应明确委托对象、适用业务及可使用的渠道。岗位需要某种培训或专业水平不等于可以代客户签字，也不能把能操作系统读成已经获授权发放。\n\n拿到工资或申报岗位说明时，还可以用四个问题找成长路线。你是否能查看原始版本；发现异常能不能追到核准；会不会交审核人一份自己的说明；审核后能不能看到签发的结果。只有转件的岗位也需要准确性，但训练和晋升的路径与能完成可复核文件不同。用一次正常交件和一次临时更正核，不求雇主给出无法公开的原始数据。\n\n比较两份聘书，要核一家公司的共享服务工作与另一家的客户服务是否以相同月数保障。申报季延时、工资关账日的加班、资格培训和项目留存各有时限。约好的入职训练应写由谁指导，你在哪份报告上签经办、哪项由主管审定。把可能增加的案件奖金或班次留在条件栏。\n\n考勤和发薪链先留适用期间、工时来源、核准人、工资计算及正式发放记录。如果用工主管补了一份考勤信息，发薪岗还要核它依据哪个期间以及是否影响已发数据，保留旧件和由谁签发的新件。税务准备侧通常从纳税人或授权渠道收到资料，核税期、凭据、是否已更正及必要授权。发现收入资料相互矛盾时，可以开问题单请相应单位确认，不替用人单位盖章或修改原发放表。两边工作都有数字，但职业价值分别来自工资链的来源可追、申报所用文件的适用性和留痕。",
      "roleAColumn": "薪资岗",
      "roleBColumn": "申报岗",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "输入",
          "roleA": "核对本期考勤、请假和获批调整。 商务部的服务外包分类把工资计算、支付和个税处理列入薪酬外包示例，另有税务合规服务。工作内容可以同在一个服务合同内。看两份职位时，先确认是否都要对计算表，随后分清谁放行工资和谁负责提交申报。",
          "roleB": "核申报材料版本与委托事项。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "常做的事",
          "roleA": "将已批准的变化反映到发放和核对记录。",
          "roleB": "做凭证清单，记录缺项及待授权动作。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "授权界线",
          "roleA": "有权审批人确认修订及发放，文员按授权处理。",
          "roleB": "资料协助、代理申报和扣缴是不同分工。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "留下的记录",
          "roleA": "留下修订来源、审核轨迹及相应工资明细。",
          "roleB": "交合用底稿、待补清单及授权状态。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "忙段",
          "roleA": "遇截止时点要确认本期还是下期处理。",
          "roleB": "集中申报期要同时管理补件及代理权限。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "从已核准的原记录解释一条工资更正。",
          "roleB": "区分待补、已核、已获授权的申报材料。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "问清发放周期内的轮岗及替补。",
          "roleB": "问高峰期是否由同一人接件、复核、提交。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "工资明细还没出新版，申报资料已开始核对",
      "summary": "分清考勤更正、发放审批和申报材料。",
      "triggerLabel": "新旧明细：",
      "triggerBody": "有一条考勤修订获批，工资新版未生成。",
      "triggerCaveat": "以模拟记录练习，不作真实税务计算。",
      "rows": [
        {
          "stage": "发放资料",
          "roleLabel": "薪资岗",
          "tone": "roleA",
          "verifiedFacts": "更正时间已核准。",
          "openGaps": "新工资明细未发布。",
          "actionAndApproval": "算差并交发放审批，不对外交付未发布版本。"
        },
        {
          "stage": "申报底稿",
          "roleLabel": "申报岗",
          "tone": "roleB",
          "verifiedFacts": "旧版已收。",
          "openGaps": "新版与申报授权还待核。",
          "actionAndApproval": "登记补件并留旧版可回查。"
        }
      ],
      "recoveryAcceptanceTitle": "待办如何关单",
      "recoveryAcceptanceCriteria": "各版本有状态，补件和对外提交有明确权责。",
      "defenseLayerNote": "发放部门已获更正依据，申报侧仍要核到新的正式记录。"
    },
    "payAndCerts": {
      "title": "大陆宽口径工资及工作边界",
      "summary": "行业均值和宽岗位数据均需核实际聘用范围。",
      "salaryHeading": "规模以上企业宽岗位参考",
      "salaryBody": "中国大陆国家统计局规模以上企业 2025 年办事人员和有关人员年平均工资为人民币 94,936 元。它只在实际职责和统计总体匹配时可给薪资文员作背景。\n\n税务申报侧的 155,491 元是同年规模以上企业专业技术人员年均参考，同样不是该职业单列。两类范围宽，不作为职业差。\n\n核报价应分开月末核算、申报期延时、固定底薪及季节性项目费。",
      "certs": [
        {
          "name": "扣缴义务与涉税代理",
          "officialScope": "个人所得税法第九、十条区分扣缴义务与申报。涉税专业服务管理办法要求核对委托、授权和实名等实际条件。",
          "workplaceBoundary": "单位办本单位业务与受任对外服务不同，实际由有权限的人提交。",
          "verificationTips": "先查业务范围和委托材料，再核接收、复核、申报的实名权限。",
          "officialLinks": [
            {
              "label": "个人所得税法相关条文",
              "href": "https://12366.chinatax.gov.cn/bzds/078/078-5-1.html",
              "note": "核扣缴义务和申报条款。"
            },
            {
              "label": "涉税专业服务管理办法",
              "href": "https://fgk.chinatax.gov.cn/zcfgk/c100011/c5239044/content.html",
              "note": "核受任服务、授权和实名信息要求。"
            }
          ]
        },
        {
          "name": "代理办税人员的实名验证",
          "officialScope": "国家税务总局《涉税专业服务管理办法（试行）》要求税务机关对纳税人、扣缴义务人授权的代理办税人员进行实名验证。",
          "workplaceBoundary": "企业工资岗准备工时和扣缴凭据。外部代理人的受托范围须有独立授权，核对工资表不能替代办税权限。",
          "verificationTips": "问实际服务是哪一类、谁出具委托、谁可实名提交，以及错报如何退回复核。",
          "officialLinks": [
            {
              "label": "国家税务总局涉税专业服务管理办法",
              "href": "https://tianjin.chinatax.gov.cn/11200000000/0300/030004/03000418/20250320100822951.shtml",
              "note": "查授权代理人员的实名验证。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "按周期确认用工条件",
      "interviewChecklistQuestions": [
        {
          "label": "薪资岗",
          "question": "发放日前后补工时是否纳入固定工资？"
        },
        {
          "label": "申报岗",
          "question": "申报期接件、查件及提交按什么方式计时？"
        }
      ]
    },
    "checklist": {
      "title": "比较你愿意跟哪种台账",
      "summary": "看看工作更贴近员工发放还是委托申报。",
      "skillsHeading": "可试的技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "读考勤",
          "summary": "从已核准的原记录解释一条工资更正。",
          "interviewQuestions": [
            "哪一位能确认考勤修订变成发放依据？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查资料",
          "summary": "区分待补、已核、已获授权的申报材料。",
          "interviewQuestions": [
            "新版材料谁核、谁有权申报？"
          ]
        }
      ],
      "conditionsHeading": "可问的条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核项目",
          "summary": "问清发放周期内的轮岗及替补。",
          "interviewQuestions": [
            "劳动记录出现异议由哪个团队确认？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "列缺项",
          "summary": "问高峰期是否由同一人接件、复核、提交。",
          "interviewQuestions": [
            "缺少一份正式凭证时谁负责向委托方补证？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "新版记录未签核时，哪个状态应保持待确认？"
      ],
      "crossTrackNote": "兼两类工作时，列出每类台账的上游与审批人。",
      "offlinePrintHint": "带去标识的差异便笺或凭证清单。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 工资变了还需哪份材料",
      "summary": "只用两条工时记录与版本状态写两张短便笺。",
      "publicLinks": [
        {
          "label": "工资考勤文员任务原文",
          "href": "https://www.onetonline.org/link/details/43-3051.00",
          "note": "美国职业对照，题面仅用模拟数字。"
        }
      ],
      "factSummary": "模拟单 Q8。原批准工时 32 小时，主管核准加 3 小时。纸面固定 20 元／小时，只算工资原额，不纳入税与加班。旧明细在，修订明细未出。\n\n发放审批人可批准新版。申报岗登记向用人单位索取新版，保留旧版标签。收到并复核新版后仍须有权申报人确认才可提交。\n\n模拟工资档案分原版明细和更正申请。原版已发且页号仍保留；更正栏写主管核准的加时、固定时薪以及新合计只处于草稿。扣缴、超时与其他工资项不在本题，不能把草稿的算数当作正式税务资料。工资负责人有权签发修订明细；申报端只登记未收到的字段和到件条件，保留原件与更正理由。换版后要核同一人员、工资期间和生效状态，不覆盖前一版。\n\n明细夹分旧签页、加时申请和待出新版。主管的工时核准可以支持重算，但没有批准根表改版。提交稿上分别记旧版可追、新版待收、签发人待确认，不把旧版作新版附件。",
      "taskA": {
        "title": "算修订前后金额",
        "instruction": "算原额、新额及差；标明新版状态和发布权。"
      },
      "taskB": {
        "title": "归档材料版本",
        "instruction": "列现有和待收版本，写谁补件、提交还要满足什么条件。"
      },
      "rubricTitle": "按不同工作核对",
      "rubricPassRule": "两边都须留出有权限人员的下一步。",
      "rubricItems": [
        "薪资侧：按批准时数和固定费率回算。",
        "薪资侧：标新版释放人。",
        "申报侧：保留旧版与待补新版。",
        "申报侧：写实际提交条件。"
      ],
      "sampleAnswerA": "32×20＝640 元；35×20＝700 元，差额 60 元。标明同一工资期间，由薪资复核人核准更正；报税端仍以旧版已收、新版待补记录。",
      "sampleAnswerB": "旧明细已收，新明细待用人单位提供。申报岗登记补件，复核后由有权申报人确认提交。",
      "publicLinksHeading": "薪资与考勤任务：",
      "factSummaryHeading": "模拟工资单规则：",
      "sampleAnswerALabel": "工资侧参考便笺：",
      "sampleAnswerBLabel": "申报侧参考便笺：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "按发放或申报任务找机会",
      "summary": "先选想反复交的记录。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "看相邻财会支持岗位",
          "description": "区分员工发放和客户材料核对。",
          "purposeHint": "按经手的文件类型筛选。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "存一条改版问题",
          "description": "分别记录新版出具和申报授权。",
          "purposeHint": "准备一项面试时要核的权限。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 CE 试两类材料",
          "description": "做一次工时核对和资料完备性检查。",
          "purposeHint": "观察哪类工作想继续做。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "想想同时遇截止怎么办",
          "description": "考虑怎么记录、复核并通知后手。",
          "purposeHint": "用工作风格结果做提问。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "看两岗原档案",
      "profileLinks": [
        {
          "label": "薪资岗",
          "href": "/zh/career/jobs/payroll-and-timekeeping-clerks"
        },
        {
          "label": "申报岗",
          "href": "/zh/career/jobs/tax-preparers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "薪资文员和税务申报岗分别负责什么？",
        "answer": "薪资岗核考勤和发放。申报岗核材料版本、留底稿并依权限申报。"
      },
      {
        "id": "question-2",
        "question": "考勤获批，申报材料也能直接改吗？",
        "answer": "工资新版仍须经发放流程出具。申报侧取得正式资料后按授权判断怎么更新。"
      },
      {
        "id": "question-3",
        "question": "宽岗位平均工资能说明两岗收入差吗？",
        "answer": "把固定岗位薪、报税旺季津贴、加班、计件和培训分别核对。薪资岗的定级可查补打卡、批准工时差异和关账复核是否承担；报税端看凭证复核、签署交接和客户资料是否在职责内。只录工时或替人填表、没有复核反馈，不能当成独立申报或审核资历。按同城同级、同付费周数计算保底年额，再单列旺季加班、证书和通勤成本。"
      },
      {
        "id": "question-4",
        "question": "税务支持等于自动有代理权吗？",
        "answer": "不等于。核委托关系、授权事项和实名要求，并按实际机构划分接件、复核与提交。"
      },
      {
        "id": "question-5",
        "question": "兼岗时应重点核什么？",
        "answer": "分开查公司的工资审核和代理申报权，避免把一种授权当作另一种授权。"
      },
      {
        "id": "question-6",
        "question": "工具能自动完成复核吗？",
        "answer": "可提示记录不一致或缺件。考勤更正、工资发布及申报授权仍要由负责人审查。"
      },
      {
        "id": "practical-roles-2",
        "question": "可以用什么样的作品应聘发薪或申报岗位？",
        "answer": "薪资方向可带一份模拟工时汇总，说明假期、加班或排班分别用哪个字段统计。税务方向可带一张公开空白申报表和自制术语清单，解释税期、纳税主体和对账材料。作品内不要带真实身份、工资或账户资料。"
      },
      {
        "id": "practical-roles-3",
        "question": "两个岗位都说季节繁忙，比较什么才知道工作量？",
        "answer": "工资岗位可按雇主书面设定的考勤截止、月度发放和更正响应约定；需要申报的团队另涉及报送窗口、材料收件、客户确认及留存。实际哪一边忙感高取决于客户量、行业和职责。问清忙季预计多少工时、需要谁授权加班、谁负责更正及是否有轮班。把各项报酬折到同城、同岗位层级和同工时，再把可保证付款与达标项分开。等拿到书面聘用条件，可区分只输系统的工作与能审工资或税务材料的工作，避免为了一个职称承担更长工期却没有对应成长。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "考勤、发放和代理资料的依据",
        "links": [
          {
            "label": "工资考勤文员任务原文",
            "href": "https://www.onetonline.org/link/details/43-3051.00",
            "note": "美国职业对照，题面仅用模拟数字。"
          },
          {
            "label": "税务申报准备的工作条目",
            "href": "https://www.onetonline.org/link/summary/13-2082.00",
            "note": "说明资料准备及申请范围。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "规模以上企业宽岗位参考",
        "links": [
          {
            "label": "国家统计局岗位工资原表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按规模以上企业的岗位类型查看。"
          }
        ]
      },
      {
        "id": "china-tax-work-scope",
        "title": "申报代办和内部核算权限",
        "links": [
          {
            "label": "国家税务总局｜涉税专业服务管理办法及衔接公告",
            "href": "https://fgk.chinatax.gov.cn/zcfgk/c100015/c5239053/content.html",
            "note": "区分纳税申报代办与其他涉税专业服务，不能从内部工资核算推出对外受托权限。"
          }
        ]
      },
      {
        "id": "mofcom-payroll-tax-service-contrast",
        "title": "同市场的外包服务分类",
        "links": [
          {
            "label": "商务部｜服务外包业务分类及典型业务",
            "href": "https://images.mofcom.gov.cn/zhs/202406/20240617110956121.pdf",
            "note": "人力资源外包部分列薪酬外包，会计服务部分列税务合规。目录用来读服务范围，不用于判定执业资格或工资。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "payroll-and-timekeeping-clerks-vs-tax-preparers",
    "locale": "en",
    "title": "Payroll and Timekeeping Clerks vs. Tax preparers: Ask who can release an updated record",
    "description": "A payroll and timekeeping clerk turns approved hours and earnings into traceable pay records. A tax preparer assembles and checks evidence for a client's return. Both reconcile records, but the first works toward a recurring employer pay run and the second toward an authorized filing.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A payroll and timekeeping clerk turns approved hours and earnings into traceable pay records. A tax preparer assembles and checks evidence for a client's return. Both reconcile records, but the first works toward a recurring employer pay run and the second toward an authorized filing.",
      "roleA": {
        "badgeTitle": "Payroll and Timekeeping Clerks",
        "riasecLabel": "Holland top 3 CES · profile code CE",
        "aliases": "Payroll",
        "keywords": "Time records, earnings and correction log"
      },
      "roleB": {
        "badgeTitle": "Tax preparers",
        "riasecLabel": "Holland top 3 CEI · profile code CE",
        "aliases": "Tax returns",
        "keywords": "Tax documents, intake and filing authorization"
      },
      "interviewBoundaryTitle": "Ask who can release an updated record",
      "interviewBoundaryQuestions": [
        "Who approves a correction before it changes a pay statement?",
        "Who checks that revised evidence is authorized before filing?",
        "What should stay open if a source record changes after the initial review?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CE and CE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two record chains from hours to filing",
      "summary": "A revised pay input can create a new statement for the tax desk without changing the status of the filing by itself.",
      "ariaLabel": "Payroll / Tax returns",
      "leftZoneTitle": "Payroll",
      "leftSteps": [
        {
          "title": "Check the time",
          "detail": "Read a time record and the approval for each correction."
        },
        {
          "title": "Reconcile inputs",
          "detail": "Reconcile authorized time and pay inputs for the next payroll run."
        },
        {
          "title": "Log the pay change",
          "detail": "Leave a versioned set of inputs and the corresponding pay record."
        }
      ],
      "centerZoneTitle": "Two release points",
      "upperBridge": {
        "title": "Evidence from payroll",
        "line1": "The employer releases the approved record version.",
        "line2": "Keep the old version traceable and label which record it replaces."
      },
      "lowerBridge": {
        "title": "Evidence for the return",
        "line1": "The preparer checks that the revised statement is part of the authorized packet.",
        "line2": "Unapproved documents remain a request, not a filing entry."
      },
      "rightZoneTitle": "Tax returns",
      "rightSteps": [
        {
          "title": "Review intake",
          "detail": "Confirm that the client supplied the expected returns material."
        },
        {
          "title": "Ask for evidence",
          "detail": "Organize evidence by filing item and request missing records."
        },
        {
          "title": "Record filing status",
          "detail": "Leave the draft, supporting documents and any open review questions."
        }
      ]
    },
    "matrix": {
      "title": "Work products behind the numbers",
      "summary": "Follow authority, source records and timing rather than assuming a payroll clerk can file or a preparer can alter pay records.\n\nPay depends on more than copying hours into an application. In payroll, compare the time clock, manager approval, effective rate, shift terms and the closing date. In tax preparation, identify the filing party, period, engagement authorization and documents that support each return field. A late correction in payroll can change a pay register. An unresolved income item belongs in an exception note and can prevent completion of a draft return. Those outcomes go to different people with different approval responsibilities.\n\nInspect a deliverable before you infer what the job teaches. A payroll register can show approved time, the related employee key and a traceable deduction or adjustment. A draft tax file can show which W-2 or 1099 supports a figure, whether an apparent duplicate is actually a separate item, and which issue still needs a response. Paid preparer due diligence for certain credits is a defined IRS obligation, including Form 8867 where applicable. Form 8879 documents a particular electronic filing authorization, and an office system account is not its substitute.\n\nTry a transferable portfolio exercise without taking anyone’s pay data or return history. Build a made-up adjustment log with one original time record, one approved correction and one revised calculation for an internal reviewer. Then build a separate paper intake log that tracks the tax period, the document, the owner and missing authority. The record keeper should be able to reproduce which material was used in either case. A job that lets new staff learn to resolve issues under review prepares them for more responsibility than a job limited to moving files.\n\nAsk how a job will measure progress and paid time. A payroll job may expand from one location’s timecards to checking a full run, coordinating HRIS changes and resolving undocumented deductions. A preparation role may progress from intake to a reviewable draft and an authorized filing workflow. Time for payroll close, a filing season, training, review and conversations to obtain missing documents should appear in a written offer comparison. Keep overtime, seasonal pay, guaranteed hours and training costs separate on the same calendar before choosing.\n\nDistinguish a correction from a second claim to the same amount. Payroll needs an approved effective date, a time period and a pay-run source before calculating what changed. Tax preparation must identify the relevant tax year and document before treating a new copy as evidence of an additional amount. An office that lets a trainee trace both revisions and their final review provides a clear way to check whether the work advances beyond intake and data entry. Compare what time and responsibilities the employer guarantees.\n\nPayroll tracks hours, pay earnings and related items supported by employer records. A supervisor may approve work time without being the person authorized to issue a revised pay statement. The Department of Labor’s FLSA recordkeeping fact sheet describes items covered employers must maintain, including wages and hours, without prescribing a particular record form. A tax preparer associates records with the return, tax period and the information the taxpayer provides. If a document needs correction, the issuer handles its own record and the preparer can keep the request and ask for the authorized replacement. Preparing, signing or representing the taxpayer are also separate activities. The IRS credential chart explains how representation rights vary, so test which one the position would actually involve.\n\nIn the BLS accounting, tax preparation, bookkeeping and payroll services industry table, payroll clerks and tax preparers both have separate occupational rows. An employer offering both services can assign different review rights. Ask who can revise the time record, who may sign a federal return and whether the role includes taxpayer representation. The IRS credentials page spells out why a single paid preparation role may have different representation rights.",
      "roleAColumn": "Payroll",
      "roleBColumn": "Tax returns",
      "expandButtonLabel": "Show 3 more: Timing, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "First document",
          "roleA": "Read a time record and the approval for each correction.",
          "roleB": "Confirm that the client supplied the expected returns material.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Daily work",
          "roleA": "Reconcile authorized time and pay inputs for the next payroll run.",
          "roleB": "Organize evidence by filing item and request missing records.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authorization",
          "roleA": "Record discrepancies for the employer's authorized payroll approver.",
          "roleB": "Return preparation, e-file authorization and representation have separate permissions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Record to deliver",
          "roleA": "Leave a versioned set of inputs and the corresponding pay record.",
          "roleB": "Leave the draft, supporting documents and any open review questions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Timing",
          "roleA": "A missed payroll cutoff can shift a correction to a later cycle.",
          "roleB": "A filing deadline can increase document intake and review work.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Explain a pay correction from an approved time record.",
          "roleB": "Build a checklist of filing evidence and unresolved document versions.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask who takes over timekeeping issues on a deadline.",
          "roleB": "Ask whether intake and review both happen during filing season.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "An hours correction arrives before two different deadlines",
      "summary": "A practice log shows why correcting pay and updating filing evidence are separate decisions.",
      "triggerLabel": "Revision reported: ",
      "triggerBody": "An hours correction could change a document the client intends to use.",
      "triggerCaveat": "The exercise involves simulated records only.",
      "rows": [
        {
          "stage": "Employer records",
          "roleLabel": "Payroll",
          "tone": "roleA",
          "verifiedFacts": "A corrected time card is approved for review.",
          "openGaps": "The replacement statement is not marked issued.",
          "actionAndApproval": "Reconcile the hours and send the result for approval."
        },
        {
          "stage": "Intake review",
          "roleLabel": "Tax returns",
          "tone": "roleB",
          "verifiedFacts": "A prior statement is on file.",
          "openGaps": "The new version has not been received through the approved channel.",
          "actionAndApproval": "Keep the draft open and request reviewed evidence."
        }
      ],
      "recoveryAcceptanceTitle": "Release without mixing versions",
      "recoveryAcceptanceCriteria": "Identify the record that is current, the one pending and who can approve the next action.",
      "defenseLayerNote": "Neither worker should treat a comment as authorization to release or file."
    },
    "payAndCerts": {
      "title": "May 2025 U.S. pay estimates and work terms",
      "summary": "Check national and state rows separately and confirm whether the offer is hourly or seasonal.",
      "salaryHeading": "National employee annual medians",
      "salaryBody": "U.S. May 2025 OEWS national annual employee medians are $58,260 for Payroll and Timekeeping Clerks (43-3051) and $54,920 for Tax Preparers (13-2082). The difference is $3,340 across national estimates. OEWS excludes self-employment. National annual wages at P10, P25, P50, P75 and P90, in that order. Payroll and timekeeping: $39,500, $47,990, $58,260, $69,600, $81,350. Tax preparation: $33,760, $38,910, $54,920, $76,300, $99,270.\n\nCalifornia payroll ($65,340) and Texas tax preparation ($47,460) are individual state medians for different markets. They do not establish a same-location difference.\n\nAsk how the offer treats hours at payroll cutoff, filing season, document intake and review. Compare employee offers with contract fees separately.",
      "certs": [
        {
          "name": "Employer wage and hour records",
          "officialScope": "U.S. Department of Labor FLSA recordkeeping guidance describes employer obligations for covered nonexempt workers.",
          "workplaceBoundary": "An internal clerk can prepare the records assigned. Payroll approval is a separate workplace authorization.",
          "verificationTips": "Ask who can approve amendments and release the pay record.",
          "officialLinks": [
            {
              "label": "DOL Fact Sheet 21",
              "href": "https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping",
              "note": "Read employer recordkeeping scope."
            }
          ]
        },
        {
          "name": "Federal PTIN and state tax preparation rules",
          "officialScope": "Paid preparation of all or substantially all of a federal return generally requires a PTIN; check IRS exceptions.",
          "workplaceBoundary": "California CTEC registration and Oregon licensing are separate state routes. A PTIN does not establish representation or e-file authority.",
          "verificationTips": "Verify rules for the work and state before comparing credentials.",
          "officialLinks": [
            {
              "label": "IRS PTIN questions",
              "href": "https://www.irs.gov/tax-professionals/frequently-asked-questions-do-i-need-a-ptin",
              "note": "Compensated federal preparation and exceptions."
            },
            {
              "label": "California FTB CTEC guidance",
              "href": "https://www.ftb.ca.gov/tax-pros/california-tax-education-council.html",
              "note": "California scope and exemptions."
            },
            {
              "label": "Oregon Board exam requirements",
              "href": "https://www.oregon.gov/obtp/pages/examrequirements.aspx",
              "note": "Oregon applicant route."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions for the employer",
      "interviewChecklistQuestions": [
        {
          "label": "Payroll",
          "question": "Are year-end or period-end hours part of the ordinary schedule?"
        },
        {
          "label": "Tax returns",
          "question": "What tasks are paid outside the client appointment?"
        }
      ]
    },
    "checklist": {
      "title": "Choose the kind of record discrepancy you like resolving",
      "summary": "Compare a recurring employer pay run with client records that arrive in stages.",
      "skillsHeading": "Skills to practice",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Check the time",
          "summary": "Explain a pay correction from an approved time record.",
          "interviewQuestions": [
            "Who approves a correction before it changes a pay statement?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Review intake",
          "summary": "Build a checklist of filing evidence and unresolved document versions.",
          "interviewQuestions": [
            "Who checks that revised evidence is authorized before filing?"
          ]
        }
      ],
      "conditionsHeading": "Work conditions to check",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Reconcile inputs",
          "summary": "Ask who takes over timekeeping issues on a deadline.",
          "interviewQuestions": [
            "Who backs up payroll during a cutoff?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Ask for evidence",
          "summary": "Ask whether intake and review both happen during filing season.",
          "interviewQuestions": [
            "What happens when the taxpayer's document is incomplete?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What should stay open if a source record changes after the initial review?"
      ],
      "crossTrackNote": "For a small practice that offers both services, check who approves revisions in each workflow.",
      "offlinePrintHint": "Take two de-identified records that show how you verified the correct version."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · one pay change, two record chains",
      "summary": "Work only with the practice record. A revised time card is evidence for a potential revised statement, not a substitute for it at intake. Put the calculation and the status note in separate outputs that use the same file identifier. Do not estimate withholding or give tax advice.",
      "publicLinks": [
        {
          "label": "Payroll and timekeeping work activities",
          "href": "https://www.onetonline.org/link/details/43-3051.00",
          "note": "See pay and time records. The case uses simulated figures."
        },
        {
          "href": "https://www.irs.gov/forms-pubs/about-form-8879",
          "label": "IRS Form 8879 e-file signature authorization",
          "note": "Illustrates the e-file signature authorization used by an electronic return originator. The Q8 wage amounts and correction authority come only from the practice packet."
        }
      ],
      "factSummary": "Practice file Q8. The approved original time record has 32 hours. A supervisor approved a correction of +3 hours. For this sheet, the fixed rate is USD 20 per approved hour. Ignore withholding and overtime, which are outside the exercise. The previous pay statement showing the original total is available, but the corrected statement has not been issued.\n\nOnly the payroll approver can release a revised statement. The tax desk opens a document request for the revised statement and keeps the old one identified as previous. The filer must authorize filing after the revised evidence is received and reviewed.\n\nQ8 desk check: label the previous statement as the issued version. On a separate correction slip, record the supervisor approval, the changed hours and the future approver. Until an authorized statement is issued, keep the previous one and mark the discrepancy. U.S. Form 8879 concerns e-file signature authorization for an electronic return originator. It does not authorize a tax preparer to edit the employer’s pay statement.\n\nMatch the approved adjustment to the same employee and pay period. Use separate fields for issued statement, approved hours change, draft total and issuer. Send the discrepancy to payroll; there is no revised statement to attach yet. Retain the issued version and record when a signed correction is received. This is an internal paper example with no tax filing calculation.",
      "taskA": {
        "title": "Reconcile revised hours",
        "instruction": "Label the record Q8. Calculate the original and revised gross amount and the change. Mark the document pending and assign approval."
      },
      "taskB": {
        "title": "Reconcile received evidence",
        "instruction": "Use the same case identifier. List the two record versions and what is still missing. Assign the request and state the separate filing condition."
      },
      "rubricTitle": "Review the pay and intake records",
      "rubricPassRule": "Each record shows traceable evidence and preserves decision authority. Score only the corresponding track.",
      "rubricItems": [
        "Both: use Q8 to link back to the same file.",
        "Payroll: use approved hours and stated rate.",
        "Payroll: assign release to the approver.",
        "Tax intake: distinguish previous and missing revised statement.",
        "Tax intake: leave filing conditional on review and authorization."
      ],
      "sampleAnswerA": "Q8. Original gross $640, revised gross $700, change $60. Record the 35 approved hours and send the update to the payroll approver; the revised statement is pending.",
      "sampleAnswerB": "Q8. Earlier statement on file. Revised statement not issued. The tax desk opens a request. After issue and review, the filer still must authorize filing.",
      "publicLinksHeading": "Payroll task context: ",
      "factSummaryHeading": "Practice numbers and authority: ",
      "sampleAnswerALabel": "Payroll reconciliation example: ",
      "sampleAnswerBLabel": "Tax intake note example: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore the work behind recurring pay or seasonal filings",
      "summary": "Use a specific work sample to compare adjacent accounting support jobs.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find accounting support comparisons",
          "description": "Look at who usually owns pay files and who handles a return packet.",
          "purposeHint": "Use the applicant's responsibilities to choose.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a question about a corrected record",
          "description": "Write who can approve the replacement and who verifies it at intake.",
          "purposeHint": "Ask about changes during a deadline.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Try CE-related record activities",
          "description": "Compare tracing a pay correction and checking a filing packet.",
          "purposeHint": "Use experience to interpret the interests.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on overlapping cutoffs",
          "description": "Think about how you document what remains pending.",
          "purposeHint": "Take one question about support to the interview.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "See payroll and tax profiles",
      "profileLinks": [
        {
          "label": "Payroll",
          "href": "/en/career/jobs/payroll-and-timekeeping-clerks"
        },
        {
          "label": "Tax returns",
          "href": "/en/career/jobs/tax-preparers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How are the roles different?",
        "answer": "A payroll clerk maintains employee time and pay records for the employer. A tax preparer uses documents and authorized information to prepare a return."
      },
      {
        "id": "question-2",
        "question": "Can a tax preparer change an employer's pay statement?",
        "answer": "The employer is responsible for issuing the pay record. A tax office can ask for the correct version and document that it is awaiting evidence."
      },
      {
        "id": "question-3",
        "question": "Is statutory employer recordkeeping an individual payroll license?",
        "answer": "No. Employer record duties and a clerk's internal permission are separate. Ask which changes you may make and who signs them off."
      },
      {
        "id": "question-4",
        "question": "Does a PTIN authorize every kind of tax work?",
        "answer": "No. It addresses covered federal return preparation. Electronic filing and representation have separate requirements, and some states have their own rules."
      },
      {
        "id": "question-5",
        "question": "Do state pay rows measure the gap between roles?",
        "answer": "State rows do not measure a matched wage gap. Compare base pay, guaranteed hours, tax-season overtime, any per-return fee or bonus, and paid training. Check whether payroll exception review or signed return due diligence counts toward the grade. If the job only transcribes time cards or intake fields and gives no review feedback, check what experience it can actually build. Using the same state, level and paid weeks, annualize guaranteed earnings and divide by paid hours. List conditional peak-season work, professional training costs and commuting separately."
      },
      {
        "id": "question-6",
        "question": "Can software replace the record review?",
        "answer": "Tools can reconcile input fields and flag missing items. People remain responsible for accepting the right evidence and authorizing payroll release or filing."
      },
      {
        "id": "practical-roles-2",
        "question": "How can I practice these jobs without employee or taxpayer records?",
        "answer": "For payroll, use a simulated shift roster to show how you explain paid time, unpaid time and scheduled hours. For tax preparation, start with a publicly available blank form and explain what documentation would support its different entries. Use invented names and omit account details."
      },
      {
        "id": "practical-roles-3",
        "question": "Why should I ask about cutoffs and review time before comparing pay?",
        "answer": "Start with the employer’s recurring payroll calendar and the written cutoff for corrections. Tax preparation can involve filing-related peaks, missing external records and additional time for client approval. The two possible workloads are not interchangeable, so compare paid preparation, training or credential costs, timing expectations and responsibility for exceptions. For a salaried opening, calculate the same number of guaranteed months and include the actual hours the offer covers. For a seasonal role, ask when the contract ends and whether required training and review are paid. Where a title is junior, ask how long it takes to gain reviewed work rather than remaining on scanning or intake duties."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Work records and authorized intake",
        "links": [
          {
            "label": "Payroll and timekeeping work activities",
            "href": "https://www.onetonline.org/link/details/43-3051.00",
            "note": "See pay and time records. The case uses simulated figures."
          },
          {
            "label": "Tax preparation occupation tasks",
            "href": "https://www.onetonline.org/link/summary/13-2082.00",
            "note": "See compiling and checking client materials."
          },
          {
            "label": "IRS filing signature authorization",
            "href": "https://www.irs.gov/forms-pubs/about-form-8879",
            "note": "Distinguish filing authorization from intake work."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "National employee annual medians",
        "links": [
          {
            "label": "California payroll and national OEWS rows",
            "href": "https://www.onetonline.org/link/localwages/43-3051.00?st=CA",
            "note": "Read each market's annual median separately."
          },
          {
            "label": "Texas tax preparer and national OEWS rows",
            "href": "https://www.onetonline.org/link/localwages/13-2082.00?st=TX",
            "note": "Use the state and national 13-2082 medians independently."
          }
        ]
      },
      {
        "id": "tax-due-diligence",
        "title": "U.S. paid preparer due diligence",
        "links": [
          {
            "href": "https://www.irs.gov/instructions/i8867",
            "label": "IRS Form 8867 instructions",
            "note": "Applies to the credits and filing status listed in the instructions, separate from wage statement corrections."
          }
        ]
      },
      {
        "id": "primary-responsibility-scope",
        "title": "Original employment and professional provisions",
        "links": [
          {
            "label": "U.S. Department of Labor Fact Sheet 21",
            "href": "https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping",
            "note": "Employer obligations for covered workers, including wage and hour records."
          },
          {
            "label": "IRS preparer credentials and qualifications",
            "href": "https://www.irs.gov/tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications",
            "note": "Separates preparer identification and rights to represent taxpayers."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Payroll and timekeeping national wage table",
            "href": "https://www.onetonline.org/link/localwages/43-3051.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Tax preparation national wage table",
            "href": "https://www.onetonline.org/link/localwages/13-2082.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "us-tax-preparation-and-payroll-roles",
        "title": "Federal authorization and shared-industry evidence",
        "links": [
          {
            "label": "IRS preparer credentials and qualifications",
            "href": "https://www.irs.gov/tax-professionals/understanding-tax-return-preparer-credentials-and-qualifications",
            "note": "Distinguish paid preparation, limited representation and unlimited representation."
          },
          {
            "label": "BLS accounting, tax preparation, bookkeeping and payroll services, May 2023",
            "href": "https://www.bls.gov/oes/2023/may/naics4_541200.htm",
            "note": "Historical same-industry table shows rows 43-3051 and 13-2082. Compare the occupational scopes separately from the current wage table."
          }
        ]
      }
    ]
  },
  {
    "pairId": "payroll-and-timekeeping-clerks-vs-tax-preparers",
    "locale": "zh-TW",
    "title": "薪資與出勤事務人員 vs 報稅與申報支援人員：面談先問誰覆核、誰送件",
    "description": "薪資與出勤事務人員核對出勤並整理工資明細。報稅與申報支援人員依申報事項整理憑證，交底稿及待補資料。應徵時要問是否只準備資料，也要確認由誰核可發放或申報。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "薪資與出勤事務人員核對出勤並整理工資明細。報稅與申報支援人員依申報事項整理憑證，交底稿及待補資料。應徵時要問是否只準備資料，也要確認由誰核可發放或申報。",
      "roleA": {
        "badgeTitle": "薪資與出勤事務人員",
        "riasecLabel": "何倫 前三維 CES · 檔案碼 CE",
        "aliases": "薪資端",
        "keywords": "出勤、工資明細、差異追蹤"
      },
      "roleB": {
        "badgeTitle": "報稅與申報支援人員",
        "riasecLabel": "何倫 前三維 CEI · 檔案碼 CE",
        "aliases": "報稅端",
        "keywords": "報稅憑證、底稿及收件"
      },
      "interviewBoundaryTitle": "面談先問誰覆核、誰送件",
      "interviewBoundaryQuestions": [
        "誰確認出勤更正可以反映在工資？",
        "誰可覆核資料並送出申報？",
        "工資更正之後，誰提供可用於報稅的正式紀錄？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CE 與 CE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一張出勤更正的後續",
      "summary": "同一筆出勤更正，要等修訂明細出具，才能作為另一端要核的文件。",
      "ariaLabel": "薪資端 / 報稅端",
      "leftZoneTitle": "薪資端",
      "leftSteps": [
        {
          "title": "查出勤",
          "detail": "核對班表和員工出勤的更正紀錄。"
        },
        {
          "title": "核對調整",
          "detail": "核算工資所用資料並送權責人覆核。"
        },
        {
          "title": "送薪資覆核",
          "detail": "交工資明細、追溯線索及尚未出具的項目。"
        }
      ],
      "centerZoneTitle": "更正及申報交接",
      "upperBridge": {
        "title": "工資到憑證",
        "line1": "工資覆核人確認可出具新版。",
        "line2": "發出的版本有日期並保留舊版標籤。"
      },
      "lowerBridge": {
        "title": "憑證到申報",
        "line1": "報稅端查新材料收到且可用。",
        "line2": "將收件、覆核與正式申報權分開記。"
      },
      "rightZoneTitle": "報稅端",
      "rightSteps": [
        {
          "title": "點收憑證",
          "detail": "查申報事項需要哪些文件，哪些已由所屬單位核實。"
        },
        {
          "title": "標欠件",
          "detail": "依申報類別整理附件、缺件和適用權限。"
        },
        {
          "title": "確認申報狀態",
          "detail": "交分類底稿、收件狀態與待核權責。"
        }
      ]
    },
    "matrix": {
      "title": "工資明細與申報底稿不同在哪",
      "summary": "以月底薪資與報稅截止日來看兩邊的權責。\n\n薪資與報稅都會核對數字，來源與交付人不同。薪資人員可從出勤、請假、加班或主管核准開始，查公司在何時關帳，核誰有權確認更正並發放。申報服務要先分開課稅年度、委任範圍、已收原件與待補項，確定何者可以成為申報底稿。一次打卡補登即使有核准，也要等正式薪資資料才能交下一站。\n\n工作樣本可以選一個更正，列前後版與授權。薪資端要恢復當時主管核決與發放記錄；申報端要保留適用期間、文件來處、出具人與是否已給受委任人。把還缺的明細或其他給付另列。職涯試做不需要碰真實薪資單或特定納稅人資料，可以自己做匿名紙面紀錄，說明目前能對到哪一項。\n\n比較職務內容時，問是否從原始紀錄看到真正的下游結果。只把報表轉寄給會計，和能寫差異、參與複核並更正台帳有不同學習價值。只協助整理申報檔案，和能在督導下核對年度、事項及附證也有不同範圍。先查受委任或執業要求，再確認一個公司帳號能做的事和自己有權確認的事各到哪裡。\n\n用同一時段核計薪與假日。薪資工作既有固定週期，也可能遇到新人離職或活動班表要修；申報有期限、臨時補件、無法即時從客戶拿到資料的時段。查加班如何核准、出勤與結案按何種規則認定、是否有受僱保障及受訓補助。若只能準備文件，問未來是否能回看核件或做有評閱的底稿，避免只按工作件數估長期發展。\n\n碰到前期發薪已完成仍需更正，薪資人員要找那一期的費率與核定記錄，先查是否改到下次發放，再保留哪項是更正。申報端看到補發資料，須確定它進哪一個年度、是否與手頭已有文件重複，以及應聯絡哪位有權確認的人。金額相同、員工或客戶相同，都不能直接證明它們是同一筆。\n\n用現場常見的文件名稱查職缺，像出勤卡、薪資清冊、代扣明細、委任書及申報底稿。能從公司人資及會計或服務所的程序說明看這些材料有何用途，比僅熟報表條件更能了解工作。要做自己的樣本，使用紙上資料，依公司允許的權限留前版。操作帳號不是接受委任的事實，仍要核簽收的人、覆核人及實際適用條件。\n\n第一次面談也可拿一個需要其後更正的例子問薪資主管或申報單位：是否可查到報表來源、受領者使用結果、退回時如何留紀錄。比較固定總額與加班，兩位都要算與人力、人事或客戶核對資料用的時間。如果工作需要保密訓練、資格更新和跨小組支援，再查是否有人教、費用是否有支持。\n\n若合約同時包核件、資料保管和客戶回應，先分哪些能由新人獨立做，哪些要經受委任或有權覆核的人。整理案件數能反映負荷，不能表示核件品質。期末是否拿到續聘、旺季以哪個週期計算，依口頭和書面不一致時優先核書面條件。\n\n核對兩種職務手上是否有原件與出件紀錄，也能說明你將來會經手收件、發款、申報還是哪一段覆核。\n\n先看公司及委任分工。出勤人員可核紀錄、工作時段和是否已取得主管確認；發薪的原始金額及修正，要由公司有權核發的人處理。《勞動基準法》有工資清冊與出勤紀錄的雇主義務，不是個人取得會計師或記帳士業務權的依據。申報端確認課稅期間、所得資料和有無正式更正，不能自己改發薪清冊。若發現新舊資料不符，可把疑義、缺件來源和有權回覆的人列好，收到合用的資料再核。工作分界也影響資歷：有人專責出勤，另外有人可接近發薪或受任的申報流程。\n\n工資明細是雇主給員工的資料，工資清冊又有保存要求。受託申報涉及委任範圍及專業規範。詢問職缺時，將內部薪資核對、對外送出資料、受委託代理申報三個責任分開列。",
      "roleAColumn": "薪資端",
      "roleBColumn": "報稅端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "接到什麼",
          "roleA": "核對班表和員工出勤的更正紀錄。 臺灣同一委外服務商可以合約整合會計、薪資與稅務申報。讀職缺時把每月的薪資核對、年終扣繳資料整理及正式送件分開，確認你要交哪套底稿、誰複核以及誰受委任。",
          "roleB": "查申報事項需要哪些文件，哪些已由所屬單位核實。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "主要工作",
          "roleA": "核算工資所用資料並送權責人覆核。",
          "roleB": "依申報類別整理附件、缺件和適用權限。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依僱主授權處理更正與提供工資明細。",
          "roleB": "內部自行申報、協助資料與受委任辦理須分開。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件內容",
          "roleA": "交工資明細、追溯線索及尚未出具的項目。",
          "roleB": "交分類底稿、收件狀態與待核權責。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "工時變數",
          "roleA": "出勤異動靠近發薪時，要確認是否列當期。",
          "roleB": "集中報稅期間可能要多次追蹤憑證。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "由主管確認過的時間核對工資明細。",
          "roleB": "分清哪些憑證已收、待查或已核可。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "問發薪前後的備援與覆核分工。",
          "roleB": "問申報旺季的收件、覆核和送出各由誰負責。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "有工時更正，報稅端還未拿到新版",
      "summary": "用模擬資料分辨新舊版及核可進度。",
      "triggerLabel": "待發明細：",
      "triggerBody": "出勤調整已獲確認，但新版明細仍待出具。",
      "triggerCaveat": "只用模擬表單，不估算稅額。",
      "rows": [
        {
          "stage": "薪資更正",
          "roleLabel": "薪資端",
          "tone": "roleA",
          "verifiedFacts": "修訂時數已確認。",
          "openGaps": "還不能取得正式新明細。",
          "actionAndApproval": "先回算並送工資覆核。"
        },
        {
          "stage": "報稅文件",
          "roleLabel": "報稅端",
          "tone": "roleB",
          "verifiedFacts": "上一版已在底稿。",
          "openGaps": "要報送的新資料及授權仍待核。",
          "actionAndApproval": "保留舊標籤並登記補件。"
        }
      ],
      "recoveryAcceptanceTitle": "這筆更正如何結案",
      "recoveryAcceptanceCriteria": "看得到新舊紀錄、待補項及所需核可。",
      "defenseLayerNote": "報稅端只能依正式收到的資料與權限更新申報。"
    },
    "payAndCerts": {
      "title": "臺灣人事與會計職類統計",
      "summary": "表上分類只可理解背景，排班、工時和契約另外看。",
      "salaryHeading": "表 3 的月薪與全年薪資所得",
      "salaryBody": "勞動部表 3，「人事事務人員」114 年 7 月平均經常性薪資新臺幣 39,699 元，113 年平均全年薪資所得 54.7 萬元。「會計人員」相同兩期為 51,493 元／月及 77.5 萬元／年。這是不同寬職類的受僱統計，不能當成兩個職稱的薪資差。\n\n製造業表 5 及專業、科學及技術服務業表 15 是各自的行業資料，須職缺的行業與職類都對得上再讀。\n\n面談時問薪資固定項、發薪日或申報期延長工時、是否另計專案費。",
      "certs": [
        {
          "name": "僱主工資、出勤紀錄義務",
          "officialScope": "勞動基準法第 23、30 條涉及工資明細與出勤紀錄。",
          "workplaceBoundary": "僱主的紀錄義務與個別薪資人員的工作授權分開。",
          "verificationTips": "請公司說明誰可修改及覆核工資資料。",
          "officialLinks": [
            {
              "label": "勞動部工資明細說明",
              "href": "https://www.mol.gov.tw/1607/28690/2282/2284/2290/7168/",
              "note": "工資計算項目明細。"
            },
            {
              "label": "勞動基準法工時章",
              "href": "https://laws.mol.gov.tw/flaw/FLAWDAT0201.aspx?beginpos=4&id=FL014930",
              "note": "查第 30 條出勤紀錄事項。"
            }
          ]
        },
        {
          "name": "記帳士及受任申報",
          "officialScope": "《記帳士法》列明得受任辦理的部分申報及申請。",
          "workplaceBoundary": "公司員工處理內部申報與受委任對外申報要看不同權責。",
          "verificationTips": "先查實際事項，再問承辦人員和最後簽核者。",
          "officialLinks": [
            {
              "label": "記帳士法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340110",
              "note": "查業務範圍與招攬執業規定。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "比實際每期工作",
      "interviewChecklistQuestions": [
        {
          "label": "薪資端",
          "question": "每月結薪前後增加的工作怎麼排？"
        },
        {
          "label": "報稅端",
          "question": "申報期間收件及複核時間如何給付？"
        }
      ]
    },
    "checklist": {
      "title": "從工資或申報的截止日看日常",
      "summary": "想想哪類版本紀錄你較願意持續整理。",
      "skillsHeading": "想練的活動",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查出勤",
          "summary": "由主管確認過的時間核對工資明細。",
          "interviewQuestions": [
            "誰確認出勤更正可以反映在工資？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "點收憑證",
          "summary": "分清哪些憑證已收、待查或已核可。",
          "interviewQuestions": [
            "誰可覆核資料並送出申報？"
          ]
        }
      ],
      "conditionsHeading": "想確認的條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核對調整",
          "summary": "問發薪前後的備援與覆核分工。",
          "interviewQuestions": [
            "出勤有爭議時誰負責提供原紀錄？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "標欠件",
          "summary": "問申報旺季的收件、覆核和送出各由誰負責。",
          "interviewQuestions": [
            "新憑證不齊時，哪位人員通知申報人補件？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "工資更正之後，誰提供可用於報稅的正式紀錄？"
      ],
      "crossTrackNote": "兩邊都要做時，把僱主的工資授權和申報權限分開確認。",
      "offlinePrintHint": "準備去識別化的出勤差異與文件清單。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 工資更正與報稅補件",
      "summary": "以模擬出勤和文件紀錄寫兩個交件。",
      "publicLinks": [
        {
          "label": "薪資與出勤工作任務",
          "href": "https://www.onetonline.org/link/details/43-3051.00",
          "note": "美國職務對照。下方為模擬練習。"
        }
      ],
      "factSummary": "模擬紀錄 Q8。原出勤 32 小時，主管核准補登 3 小時正常工時。練習用新臺幣每小時 20 元，不含任何稅額和加班。舊工資明細已收到，修訂明細尚未出具。\n\n只有工資覆核人可核准出具修訂明細。報稅端記錄補件並保留舊版標籤。新版收到且經核對後，仍由有權申報的人核可送出。\n\n模擬薪資檔案分已發明細及更正申請。原版頁號要保留；更正欄寫主管核可補登的正常工時、固定時薪及草稿金額。扣繳與超時均不在題內，試算不能當作正式報稅憑證。薪資權責人可核發更正版；申報端記欠缺欄、到件條件及原件出處。新舊版核同一人員、薪資期間與生效狀態，未收到新版前先留待查。\n\n資料夾分原明細、正常工時補登單和待簽的新明細。補登屬正常工時，本題不計加班或扣繳。發薪回單可先做核算並保留部門原簽章；申報回條只列已收到的版本和缺件。新版金額即便算對，也要等有權承辦人確認可用，再決定是否送出。",
      "taskA": {
        "title": "回算工資明細",
        "instruction": "算原金額、修訂額及差額，填明細狀態與核可人。"
      },
      "taskB": {
        "title": "留一則文件狀態",
        "instruction": "列收到和待收版本、誰安排補件，以及送件條件。"
      },
      "rubricTitle": "核對兩份紀錄",
      "rubricPassRule": "各依其軌道查核，不將試算當正式明細。",
      "rubricItems": [
        "薪資端：時數和金額可重算。",
        "薪資端：寫清核可者。",
        "報稅端：保留各版收件狀態。",
        "報稅端：說明最後送件權。"
      ],
      "sampleAnswerA": "32×20＝640 元；35×20＝700 元，補登差額 60 元。核對同一薪資期間，交工資覆核人核准新版。報稅端保留已收舊版及待補狀態。",
      "sampleAnswerB": "舊版已收，新版待提供。報稅端登記補件，收到並核對後，由有權申報的人確認送出。",
      "publicLinksHeading": "薪資職務閱讀：",
      "factSummaryHeading": "模擬紀錄及核可條件：",
      "sampleAnswerALabel": "薪資端交件示例：",
      "sampleAnswerBLabel": "報稅端交件示例：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "比較固定發薪與集中申報的工作",
      "summary": "從你想做的交件找職務。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "查其他財會事務職務",
          "description": "看需要整理工時、憑證，還是申報底稿。",
          "purposeHint": "依服務對象及主要交件分類。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條明細更正問題",
          "description": "記錄誰覆核出勤和誰確認申報。",
          "purposeHint": "面談時帶入最常見的更正。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "用 CE 比較記錄活動",
          "description": "比較清工時與查報稅憑證兩項。",
          "purposeHint": "留意偏好記錄或跟進哪一類。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "探索接近截止時如何協作",
          "description": "看看你如何維持版本與核可流程。",
          "purposeHint": "用結果延伸問團隊支援。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "檢視兩份職業檔案",
      "profileLinks": [
        {
          "label": "薪資端",
          "href": "/zh-TW/career/jobs/payroll-and-timekeeping-clerks"
        },
        {
          "label": "報稅端",
          "href": "/zh-TW/career/jobs/tax-preparers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "薪資出勤和報稅支援差在哪？",
        "answer": "前者把出勤和工資落到發放。後者整理收件與底稿供申報覆核。"
      },
      {
        "id": "question-2",
        "question": "工資更正等於已收到可報稅的明細嗎？",
        "answer": "更正記錄可以拿來覆核。申報端仍要核正式收到的明細版本及後續申報權限。"
      },
      {
        "id": "question-3",
        "question": "勞動部的職類薪資就是這兩個職稱的行情嗎？",
        "answer": "用書面聘書拆本薪、聘期、報稅旺季加班、按件給付與訓練費。薪資端核出勤更正、期末關帳及異常覆核是否進職等；報稅端核可承擔的資料核對、簽署交接和送件覆核。只登打工時或代填表、沒有接觸核對及回饋的職務，難以累積獨立處理經驗。同地同級按全年保證週數與有薪時數折算，另列旺季、差旅和未保證的件數獎金。"
      },
      {
        "id": "question-4",
        "question": "做報稅支援就有資格幫外部客戶送件嗎？",
        "answer": "先區分整理資料與受委任辦理。需要按服務類型確認實際業務範圍及人員權限。"
      },
      {
        "id": "question-5",
        "question": "轉過去可以用什麼經驗？",
        "answer": "來源核對和版本追蹤可延用。再補憑證分類、補件溝通與申報的權責。"
      },
      {
        "id": "question-6",
        "question": "系統可自行批准新版工資或送件嗎？",
        "answer": "工具能提示差異與缺件，工資覆核與申報確認仍由有權的人處理。"
      },
      {
        "id": "practical-roles-2",
        "question": "轉做薪資或申報，作品先展示哪幾個欄位？",
        "answer": "薪資作品可用模擬班表解釋工時、請假、排班各用哪個欄位。申報作品可用公開空白表單介紹申報期間、應備資料及如何對帳。使用假名和自訂數字，勿帶員工或客戶原件。"
      },
      {
        "id": "practical-roles-3",
        "question": "每月發薪與報稅期間的工時，如何攤回整年？",
        "answer": "拿到聘書先核既有班表、締約期間、延長工時和假日給付。發薪工作可能有固定收件及核發週期，另需處理更正；申報工作可受年度截止、收件速度及受任範圍影響。可將月薪、加給、備訓、自付費用和未被聘用的月份分開計。考慮之後能否承接有覆核的工作：如發薪資料核對、會計佐證、資料退補或申報前整理。確認新人的簽核範圍、誰可以帶你看一次已完成的流程、遇到延期誰向外說明。談待遇時把保證給付與申報期間才有的給付分列，避免拿繁忙週算成全年。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "出勤與申報資料的工作來源",
        "links": [
          {
            "label": "薪資與出勤工作任務",
            "href": "https://www.onetonline.org/link/details/43-3051.00",
            "note": "美國職務對照。下方為模擬練習。"
          },
          {
            "label": "報稅資料處理任務",
            "href": "https://www.onetonline.org/link/summary/13-2082.00",
            "note": "美國職務對照，了解底稿與客戶文件分工。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "表 3 的月薪與全年薪資所得",
        "links": [
          {
            "label": "勞動部表 3 職類薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "核兩種條目的月、年統計期及職類。"
          },
          {
            "label": "製造業職類表 5",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435005.ods",
            "note": "薪資職缺若屬製造業，按對應職類和時期待查。"
          },
          {
            "label": "專業、科學及技術服務業表 15",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "會計服務可能使用的行業背景，需核雇主行業。"
          }
        ]
      },
      {
        "id": "primary-responsibility-scope",
        "title": "任用與實際工作權責原文",
        "links": [
          {
            "label": "勞動基準法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=N0030001",
            "note": "第 23、30 條的雇主工資清冊與出勤紀錄要求。"
          }
        ]
      },
      {
        "id": "tw-payroll-and-tax-authority",
        "title": "臺灣工資紀錄與委任事項",
        "links": [
          {
            "label": "勞動部｜工資明細及工資清冊",
            "href": "https://laws.mol.gov.tw/FLAW/FLAWDOC01.aspx?flno=23&id=FL014930",
            "note": "依勞基法第 23 條區分明細與雇主留存清冊，另核主管機關規定。"
          },
          {
            "label": "全國法規資料庫｜記帳士法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340110",
            "note": "第 13、14 條區分受託申報、排除事項與委任書。"
          }
        ]
      },
      {
        "id": "ey-tw-operating-service-boundary",
        "title": "臺灣同一家委外服務商原件",
        "links": [
          {
            "label": "安永臺灣｜薪資委外服務",
            "href": "https://www.ey.com/zh_tw/services/tax/payroll-operate-services",
            "note": "服務項目可核薪資計算與年度扣繳，涵蓋交集，不是聘書。"
          },
          {
            "label": "安永臺灣｜會計及稅務申報委外",
            "href": "https://www.ey.com/zh_tw/services/tax/accounting-compliance-reporting",
            "note": "對照申報依規、顧問與薪資交付可整合的服務範圍，不證明同一承辦人有送件權。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products-vs-sales-representatives-wholesale-and-manufacturing-technical-and-scientific-products",
    "locale": "zh",
    "title": "普通商品批发与制造业销售代表 vs 技术与科学产品销售代表：问报价能承诺什么",
    "description": "非技术产品代表按目录、数量和交付条件给报价。技术与科学产品代表还要核应用条件、规格及审查证据。看岗位时问你要补的是库存与价格，还是产品能否用于客户环境。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "非技术产品代表按目录、数量和交付条件给报价。技术与科学产品代表还要核应用条件、规格及审查证据。看岗位时问你要补的是库存与价格，还是产品能否用于客户环境。",
      "roleA": {
        "badgeTitle": "批发与制造业销售代表（非技术与科学产品）",
        "riasecLabel": "霍兰德 前三维 ECS · 档案码 EC",
        "aliases": "一般销售",
        "keywords": "目录、报价、库存"
      },
      "roleB": {
        "badgeTitle": "批发与制造业销售代表（技术与科学产品）",
        "riasecLabel": "霍兰德 前三维 ECI · 档案码 EC",
        "aliases": "技术销售",
        "keywords": "规格、适配、产品评审"
      },
      "interviewBoundaryTitle": "问报价能承诺什么",
      "interviewBoundaryQuestions": [
        "谁能批准一个特价订单？",
        "哪些应用问题要产品部门确认？",
        "报价和技术意见的发布可以分开吗？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 EC 与 EC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "目录报价与应用适配",
      "summary": "把同一采购需求拆成商务和技术两项交件。",
      "ariaLabel": "一般销售 / 技术销售",
      "leftZoneTitle": "一般销售",
      "leftSteps": [
        {
          "title": "核客户需求",
          "detail": "核商品、数量与实际需求。"
        },
        {
          "title": "按目录报价",
          "detail": "按目录和授权出报价单，标明供货与交期。"
        },
        {
          "title": "记订单范围",
          "detail": "提交分项价格和正式交货口径。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "应用回到商谈",
        "line1": "技术线把证据覆盖和需复核项交给商务。",
        "line2": "签核以后才写新的承诺。"
      },
      "lowerBridge": {
        "title": "目录给报价",
        "line1": "已列货品、价格和交期先核有效范围。",
        "line2": "未知适配条件另列。"
      },
      "rightZoneTitle": "技术销售",
      "rightSteps": [
        {
          "title": "查使用条件",
          "detail": "查使用场景和相关规格。"
        },
        {
          "title": "对照规格",
          "detail": "列有原证的用途和仍要测试或复核的请求。"
        },
        {
          "title": "交技术状态",
          "detail": "交适配说明和待评审项。"
        }
      ]
    },
    "matrix": {
      "title": "报价单和技术承诺各有依据",
      "summary": "同在上海做企业客户销售，可拿两份招聘对读。上海洛顺的企业福利商品例列客户拓展、报价、合同和回款，也要跨部门协作。上海海逸化工原材料岗位同样要维护客户，另外要求产品技术交流，招聘列化学或材料相关专业。准备材料可分别展示书面商务报价，以及把客户用途交技术复核的过程。两份招聘各代表雇主实际产品和岗位要求，不支持比较两类销售的收入。\n\n目录报价与应用适配\n\n将商品交给客户前，先问“什么事情需要被证明”。一般销售可以围绕数量、交付、库存、退款与结算提出方案，技术侧需要把使用状况、合格依据和试样交给专业同事。两边都会读目录与报价，但目录上能订购的条目并不能自动证明符合现场。正要签约时，分开问谁能定价、谁确认规格、谁承担正式测试与验收。\n\n用不同的版本做作品可以看出能力分布。两份纸面报价使用相同计量单位和交收条件，列出折扣何时生效、是否有退货与补送。技术比较另附存在的规格差异、适用的工况与尚未有的签字。采购提出替代时，只能在已授权范围内核商用条件，涉及适用于客户流程的说明交工程或服务团队核。\n\n面谈若职位写“一人负责全部客户”，先核售前、商谈、签约、售后和续购各需要哪些时间。有的工作能由销售取得复购或安装后的反馈，有的仅按名单移交线索。想学技术服务的人要查是否可以参与经授权的产品培训、案例复盘和材料请示。想学渠道或品类管理，可问能否对报价、库存转换和合同变动交具名材料。\n\n佣金用可核的例子来比。两份聘书各写一个出货后退回、分批交付或收款延迟的模拟情境，核佣金何时取得，退换是否导致扣回，不填未提供的比例。再列拜访时间、报价准备、差旅或样品支出、有无培训。如果雇主口头说明“有保底”，问是工资、垫付还是将来可抵扣，按同岗位级别和同周期算。\n\n在制造商、批发商、代理商之间比职位时，不提前假设技术职一定在制造企业。一个负责技术商品的人可以在分销渠道工作，一般产品销售也要协调生产。行业统计只能按发布总体看，真正要核客户需要什么、谁可做产品判断、资料预算是否足够，以及工资被归到哪类用人记录。\n\n看对象时，也可按消耗品、成套设备和需要适配的零件拆。消耗品的补货任务以可交数量、仓库周转和替代品为主，设备报价可要性能、保修和总拥有成本，零件适配还要了解对应版本。两个产品不因价格同样高就有相同审批。一般销售展示能保持下单口径，技术销售展示能将具体使用要求转给产品方核。\n\n读售前资料时，区分供应商产品手册、客户需求和试用记录。手册说符合某项条件，要核对应型号和版本；客户要证明自己能用，还需要由有权的工程或质量人员看现场假设。只应答沟通和整理证据的销售可以画出责任图，但不能把对方回邮件误作正式验证。不同客户做商用、教育或研究时，所需结构也会有差异。\n\n对职位想长期做下去，问一份有试用或更换的售后记录：是谁接电话、谁查看订单、对功能不符合如何处理、是否能回到原确认。一般商品可能更关注库存、交期和复购；技术商品需要举证兼容性及持续服务问题。确认佣金会不会先按订单入账，再由退货、交付数量或账期产生变动，不把建议问法写成全公司规则。\n\n比较应届到进阶，需要看实际由谁把校验结果写进产品决定。在入门的一般销售，可先核区域库存、报表、最小起订和客户服务。技术销售可练需求参数、规格异议和产品演示的记录。之后不管走客户开发、服务、产品或行业方案，都应有评审给你的反馈和可在授权下独立交的文件。试用或备料经验不等于可签最终承诺。\n\n当职位写要维护大客户，索一段脱敏联合跟进流程。判断在职责上是对已有产品和条款做补给、应答时点，还是要收集新规格、组织各部门和要求复验。成熟岗位可能要向两侧进一步协调。要比较投入与收益，问工具、样品、资料翻译、出差和客户服务能否由单位报销或计时，不把合同价总额认作个人业绩。\n\n如果行业或客户议价因素与专业资格交叉，先核销售对象所在行业、产品服务者、订约人和是否存在受监管环节。要对书面使用条件负责，先找可确认规格的人。想留下作品，可提供自己重排过的产品规格表与带状态的需求单，不能分享客户合同和报价原文。把事实、推测和需要工程或客户回填的栏隔开，从内容看能力增长。\n\n核職缺到底负责整段销售还是一项支持，也可请对方说明售后同事如何取得承诺文件、已核的规格和目前异常。若能取得获授权的结果，就能回头验证规格或条款是否可用。讲这类经历，先从自己负责的材料和采用后的证据说起。\n\n普通供货可以用买卖合同的数量、质量、履行地点、交期与验收条款作练习。技术销售若把规格和安装写进报价，应分别注明供货条件、需客户补充的环境信息、技术复核人和验收方法。民法典的买卖合同条款支持按约定核交付，不能据此推断销售人员本人拥有技术审批权。",
      "roleAColumn": "一般销售",
      "roleBColumn": "技术销售",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "核商品、数量与实际需求。",
          "roleB": "查使用场景和相关规格。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "按目录和授权出报价单，标明供货与交期。",
          "roleB": "列有原证的用途和仍要测试或复核的请求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "折扣、交期变更按内部权限确认。",
          "roleB": "技术承诺交有权人员确认。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "提交分项价格和正式交货口径。",
          "roleB": "交适配说明和待评审项。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "旺季缺货需要回复替代日期。",
          "roleB": "客户勘察、演示和工程配合可能改变日程。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能把数量与单价核对到一条货品。",
          "roleB": "可针对应用条件说明文件支持到哪里。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "确认缺货和合同价怎样协调。",
          "roleB": "核客户走访与技术评审占多少时间。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "客户采购同一批货，但增问户外用途",
      "summary": "客户既要快交货，又问一个未验证的用途。",
      "triggerLabel": "两项询问：",
      "triggerBody": "报价所需商品和价格齐全，另一个用途未获规格证明。",
      "triggerCaveat": "仅核纸面模拟资料，不作安装或操作。",
      "rows": [
        {
          "stage": "商务记录",
          "roleLabel": "一般销售",
          "tone": "roleA",
          "verifiedFacts": "客户数量确认。",
          "openGaps": "附加条件是否适用待审。",
          "actionAndApproval": "给价格并标适用条件限制。"
        },
        {
          "stage": "应用核对",
          "roleLabel": "技术销售",
          "tone": "roleB",
          "verifiedFacts": "文件包含室内储存。",
          "openGaps": "没有户外适用证据。",
          "actionAndApproval": "交产品工程人员核对并给客户反馈时间。"
        }
      ],
      "recoveryAcceptanceTitle": "报价和确认分开",
      "recoveryAcceptanceCriteria": "写清可承诺的报价、未核项目与负责核准的专业人员。",
      "defenseLayerNote": "可供货只能说明供应，不能替代某一使用条件的证据。"
    },
    "payAndCerts": {
      "title": "行业工资与销售报价方式",
      "summary": "先区分宽行业统计、固定报酬和提成。",
      "salaryHeading": "2025 批发零售与制造业参考",
      "salaryBody": "中国大陆国家统计局 2025 年行业年平均，批发和零售业城镇非私营单位 135,749 元、私营 69,622 元，制造业对应 113,594 元、76,055 元，均为人民币。\n\n两组是行业及单位总体，不是两个职业的直接工资，也不必假设一般销售都在批零、技术销售都在制造业。\n\n比较聘用时先核固定薪酬，再单列提成发放条件、取消与退货、差旅及售前协作。",
      "certs": [
        {
          "name": "通用商品销售的交易条件与授权",
          "officialScope": "《民法典》买卖合同部分列有标的物、质量、价款、履行期限等常用合同内容。",
          "workplaceBoundary": "岗位可以核对库存、报价和交货条件。偏离标准条款时，谁能对客户作承诺仍取决于企业授权。",
          "verificationTips": "准备一份产品报价样例，区分可直接答复、需要主管审核和应提交合同经办人的项目。",
          "officialLinks": [
            {
              "label": "司法行政机关发布的民法典买卖合同条文",
              "href": "https://www.zjsxfj.gov.cn/art/2025/1/17/art_1644015_58813542.html",
              "note": "见买卖合同通常条款。"
            }
          ]
        },
        {
          "name": "生命科学产品应用工程师招聘样本",
          "officialScope": "贝尔生物的应用工程师招聘列有医学、检验或生物相关专业，并要求相关实习经历。",
          "workplaceBoundary": "这是特定厂商的应用岗位条件。技术销售需要核对产品和岗位范围，并把超出验证资料的技术承诺送交授权人。",
          "verificationTips": "问实际岗位是否自己做演示，以及哪些适用结论必须请应用团队签认。",
          "officialLinks": [
            {
              "label": "贝尔生物招聘的应用工程师岗位",
              "href": "https://www.beierbio.com/xiaoyuanzhaopin.html",
              "note": "见该厂商列出的应用岗位专业条件。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈时核提成与工作范围",
      "interviewChecklistQuestions": [
        {
          "label": "一般销售",
          "question": "退货或取消的提成会怎样计？"
        },
        {
          "label": "技术销售",
          "question": "产品演示是否独立于固定薪酬？"
        }
      ]
    },
    "checklist": {
      "title": "选你想负责的销售交件",
      "summary": "从报价和技术回复两个样件看你的日常。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核客户需求",
          "summary": "能把数量与单价核对到一条货品。",
          "interviewQuestions": [
            "谁能批准一个特价订单？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查使用条件",
          "summary": "可针对应用条件说明文件支持到哪里。",
          "interviewQuestions": [
            "哪些应用问题要产品部门确认？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "按目录报价",
          "summary": "确认缺货和合同价怎样协调。",
          "interviewQuestions": [
            "无货变更时谁确认新承诺？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "对照规格",
          "summary": "核客户走访与技术评审占多少时间。",
          "interviewQuestions": [
            "出差和技术支持合计占多少时间？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "报价和技术意见的发布可以分开吗？"
      ],
      "crossTrackNote": "同一职位都做，就写清能承诺的边界。",
      "offlinePrintHint": "可带去标识化报价单或适配状态表。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 一张报价的两份说明",
      "summary": "用模拟供货目录及技术说明做题。",
      "publicLinks": [
        {
          "label": "一般产品销售工作",
          "href": "https://www.onetonline.org/link/summary/41-4012.00#Tasks",
          "note": "美国职业任务参考，询价为模拟。"
        }
      ],
      "factSummary": "模拟询价 N4，订 12 箱，人民币每箱 25 元，送货 30 元。说明书只列室内储存，客户另询是否能在户外用，本题无相关报告。\n\n不计税费等其他款。一般产品销售可报商品和价格，产品工程人员才能确认户外用途，客户在收到确认后决定。\n\n模拟商品规格页首页写型号 N4，储存栏只列室内，耐候栏空白；采购用途栏写室外，不能用库存表补这个参数。报价回件分货量、单价及配送额，附同一型号和未核使用条件。技术回件记型号、规格页范围和工程复核人，要到有权人确认后才能另答户外用途。客户询问与工程审核状态分别登记，不把已报价当适用已批准。\n\n仓储页列现有箱数，采购邮件只问是否可以室外使用。两者均不能补足产品规格。报价人员将配送单价和商品用途页分别登记，不把报价有效期写成技术保证。选走技术轨时，写清来源文件的型号、室内标示、户外使用无证据及需哪个岗位回复。报价或适用性回覆收到以后，客户仍需依自己取得的正式资料选定。纸面材料没有户外验证书和测试条件。",
      "taskA": {
        "title": "交报价数",
        "instruction": "列型号、数量、单价和运费，回算货价及含运价，写待核用途及负责人。"
      },
      "taskB": {
        "title": "交适配意见",
        "instruction": "说明已覆盖场景、缺失证据和确认权。"
      },
      "rubricTitle": "行业任务资料",
      "rubricPassRule": "完成共同待核项及自己的交件。",
      "rubricItems": [
        "共同：未知用途保持待核。",
        "商务：列型号、数量、单价、运费，两金额可回算。",
        "技术：已知场景与缺证分开。",
        "技术：注明核准人。"
      ],
      "sampleAnswerA": "N4 报价 12 箱×25 元＝300 元，运费 30 元，合计 330 元。户外用途待产品工程人员核准。",
      "sampleAnswerB": "N4 说明只列室内储存，户外使用待核。由产品工程人员查同型号的适用证据，客户收到确认后决定。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "沿目录或应用去找销售岗位",
      "summary": "拿实际交件决定下一对。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较邻近的商务岗位",
          "description": "看看报价与售前技术服务各占多少。",
          "purposeHint": "从要写的文件判断。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "存一条使用场景问题",
          "description": "标出谁可以签一种产品用途。",
          "purposeHint": "面谈时核实际授权。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 EC 试商务工作",
          "description": "试写一条报价及待审状态。",
          "purposeHint": "比较愿意重复的活动。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "回看报价与答复的错时",
          "description": "想想怎样说明已确认和待核。",
          "purposeHint": "用结果追问销售协作。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "一般销售",
          "href": "/zh/career/jobs/sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products"
        },
        {
          "label": "技术销售",
          "href": "/zh/career/jobs/sales-representatives-wholesale-and-manufacturing-technical-and-scientific-products"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "普通批发销售和技术销售怎么分？",
        "answer": "普通销售按目录和授权报价，技术销售还得确认使用条件和规格证据。"
      },
      {
        "id": "question-2",
        "question": "现货能否直接承诺特定用途？",
        "answer": "现货支持可交付的判断。用途还要看对应报告和有权人员确认。"
      },
      {
        "id": "question-3",
        "question": "行业均值能算两份实际收入差吗？",
        "answer": "区分底薪、佣金、售前演示或差旅补助、出货和收款触发以及退回冲销。普通商品侧核库存、渠道和交付是否纳入等级；技术侧核规格澄清、应用验证与案例责任是否影响职级。只复制报价、没机会参与规格核对或客户复盘的岗位不等同技术销售经验。同城同级用保底发薪月数折成年额，按书面口径另算佣金，扣未报销的差旅和演示费用。"
      },
      {
        "id": "question-4",
        "question": "技术销售一定要亲自验证设备吗？",
        "answer": "实际职责取决于岗位。一份工业品商务招聘把询价、备货、仓库协调和回款列为日常工作；贝尔生物的应用岗位另负责技术咨询和客户培训，协助销售。面试要问清自己是收集技术证据、提出规格意见，还是有权核准承诺。两家只作分工样本。"
      },
      {
        "id": "question-5",
        "question": "自动化能生成正式适配结论吗？",
        "answer": "能汇总规格和提醒缺项。有权工程和商业人员分别确认技术承诺、报价及条款。"
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "商品规格和库存都有了，技术销售要多核什么？",
        "answer": "一般产品的报价可从供应、型式、数量、起订、运费与交付承诺着手。技术销售还需将客户预期工作条件变成可复核要求，包括使用环境、接口、配套、适用限制及支持范围。判断能否适用要落到同一型号的规格、制造方验证和权限，不能把库存代表验证。两个职位都会谈价格，但客户实际买的可能是供货、产品组合、应用支持或持续服务。面谈时问销售能独立确认哪些事项、需要工程人员或产品经理确认哪些，客户改用条件后如何重算条款。"
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "怎么判断技术岗位的训练值得投入？",
        "answer": "先核能接触的产品线、培训时间、要不要随工程或售后参加问题复核，及达标前由谁带。真正的技能可留下技术对账、客户需求记录或经确认的选型比较。只做页面报价、复制彩页、联系客户并转给别人的职位，也可能有销售成长，但并不训练应用判断。比较工资用同市场同职等的底薪和保证给付，将佣金触发、合同撤销、交通、培训和售前支持另算。不要把职业统计里技术类与一般商品类的工资差解释成学会某个产品即可得到的个人升薪。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local-side-by-side-role-documents",
        "title": "上海一般商品和技术产品销售招聘",
        "links": [
          {
            "label": "闵行区就业公告｜上海洛顺企业福利产品销售",
            "href": "https://www.shanghai.gov.cn/nw17239/20261123/f97a2f48bb8044f08f8f0a906ab2326f.html",
            "note": "同城企业客户的一般礼券与礼包产品例，岗位包含报价、合同、回款和售后。"
          },
          {
            "label": "普陀区就业公告｜上海海逸技术型销售",
            "href": "https://www.shanghai.gov.cn/nw17239/20260318/742892eee2a54fb8838b0a70b6cdd51e.html",
            "note": "化工原材料销售还要做产品技术交流与咨询，招聘列化学或材料专业。"
          }
        ]
      },
      {
        "id": "local-roles-and-documents",
        "title": "中国大陆销售分工招聘原文",
        "links": [
          {
            "label": "南昌聚川：工业品销售商务专员",
            "href": "https://www.zhaopin.com/jobdetail/CC827507690J40922892503.htm",
            "note": "用人方发布的样本，列询盘、报价、供应与交付。"
          },
          {
            "label": "贝尔生物：应用工程师和销售相关招聘",
            "href": "https://www.beierbio.com/xiaoyuanzhaopin.html",
            "note": "同一机构区分客户技术支持、培训和销售协作。"
          },
          {
            "label": "安捷伦：北京耗材应用工程师",
            "href": "https://agilent.wd5.myworkdayjobs.com/Agilent_Careers/job/China-Beijing/_4037643",
            "note": "另一技术侧样本，说明与销售合作及工程支持的分工。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "销售工作的资料依据",
        "links": [
          {
            "label": "一般产品销售工作",
            "href": "https://www.onetonline.org/link/summary/41-4012.00#Tasks",
            "note": "美国职业任务参考，询价为模拟。"
          },
          {
            "label": "技术与科学产品销售任务",
            "href": "https://www.onetonline.org/link/summary/41-4011.00#Tasks",
            "note": "对照应用适配和说明责任。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 批发零售与制造业参考",
        "links": [
          {
            "label": "2025 中国大陆行业工资表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇单位性质查批发零售和制造业行。"
          }
        ]
      },
      {
        "id": "cn-occupational-primary",
        "title": "大宗供货与技术交付的本地依据",
        "links": [
          {
            "label": "中华人民共和国民法典 · 买卖合同",
            "href": "https://www.zjsxfj.gov.cn/art/2025/1/17/art_1644015_58813542.html",
            "note": "第五百九十六条列明买卖合同可约的质量、履行及检验事项。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆制造业招聘样本",
        "links": [
          {
            "label": "海尔社会招聘",
            "href": "https://wvtb.maker.haier.net/client/job/index",
            "note": "同一企业招聘页分别列出机器人销售工程师和电控产品销售代表。职位标题只供本地招聘对照，入职前还要核对直接负责的产品、售前审批与报价交件。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products-vs-sales-representatives-wholesale-and-manufacturing-technical-and-scientific-products",
    "locale": "en",
    "title": "Nontechnical Wholesale Sales vs. Technical Wholesale Sales: Who can quote a specification change?",
    "description": "A general wholesale representative turns catalog, quantity and delivery terms into a quote. A technical representative also has to substantiate application fit before making a product commitment. Ask what gets handed to engineering when a customer's need is outside listed specifications.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A general wholesale representative turns catalog, quantity and delivery terms into a quote. A technical representative also has to substantiate application fit before making a product commitment. Ask what gets handed to engineering when a customer's need is outside listed specifications.",
      "roleA": {
        "badgeTitle": "Sales Representatives, Wholesale and Manufacturing, Except Technical and Scientific Products",
        "riasecLabel": "Holland top 3 ECS · profile code EC",
        "aliases": "General sales",
        "keywords": "Catalog, pricing, order service"
      },
      "roleB": {
        "badgeTitle": "Sales representatives, wholesale and manufacturing, technical and scientific products",
        "riasecLabel": "Holland top 3 ECI · profile code EC",
        "aliases": "Tech sales",
        "keywords": "Product specification, site fit, specialist review"
      },
      "interviewBoundaryTitle": "Ask what can be quoted",
      "interviewBoundaryQuestions": [
        "Who can approve a volume discount?",
        "Which statements need technical review before going in a quote?",
        "What if the quote and engineering response arrive on different days?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report EC and EC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "An order line or a specification review",
      "summary": "The buyer needs a quote and a written technical status.",
      "ariaLabel": "General sales / Tech sales",
      "leftZoneTitle": "General sales",
      "leftSteps": [
        {
          "title": "Confirm quantity",
          "detail": "Read the customer request and approved catalog."
        },
        {
          "title": "Form the offer",
          "detail": "Quote approved package, quantities and delivery; update the order record."
        },
        {
          "title": "Log the quote",
          "detail": "Leave an itemized quote and shipment expectation."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Fit response",
        "line1": "The technical side gives the status of specification and compatibility review.",
        "line2": "The approved specialist signs before a technical claim is added."
      },
      "lowerBridge": {
        "title": "Order outline",
        "line1": "General sales confirms item, contracted quantity and delivery options.",
        "line2": "No equipment fit promise is implied by confirming stock."
      },
      "rightZoneTitle": "Tech sales",
      "rightSteps": [
        {
          "title": "Read the requirement",
          "detail": "Clarify the customer's intended operating conditions and spec sheet."
        },
        {
          "title": "Check the sheet",
          "detail": "Compare specification categories, collect missing evidence and coordinate a technical review."
        },
        {
          "title": "Record review status",
          "detail": "Leave a fit statement or an exception requiring engineering review."
        }
      ]
    },
    "matrix": {
      "title": "Selling availability and selling application fit",
      "summary": "An order line or a specification review\n\nWork backward from what a customer will accept. In a general wholesale offer, the goods, packaging, quantity, availability, shipping terms and written return policy may determine whether a quote works. In a technical sale, part of that answer may depend on a fit check, a specification, a test report or an engineering review. Both representatives can organize the request. A quote and a suitability decision are different deliverables, and the sales staff should identify whose sign-off each one requires.\n\nTake a replacement component as a portfolio example. One note can map vendor availability, minimum quantity, expected delivery and what happens if the buyer returns part of the order. A second can show which performance or compatibility conditions are in the request, which were reviewed and which require an identified technical owner. If the buyer changes the expected use, record the new version before treating an old approval as relevant. A written promise should follow the authorized commercial and technical checks.\n\nRead a prospective role as a sequence of decisions after someone hands you an account. If you only qualify leads and transfer them, note which business terms and delivery feedback remain out of reach. A representative who can compare actual vendor offers, trace renewals and review customer problems has a different learning opportunity. A technical opening may let you join a formal product review or a meeting with an application specialist. Ask for an example and a schedule of feedback, instead of inferring those responsibilities from the job title.\n\nCompensation can also follow the sales sequence. Ask when a commission becomes earned, whether a staged installation or final acceptance controls payment, and who pays for samples and travel. A general-product role may give credit for volume, renewal or a class of accounts. A technical role may distinguish qualification and final sale. Compare actual base pay, any amount recoverable in a later period and non-reimbursed expenses over the same contract months. Do not assume that the same sales volume affects both offers equally.\n\nA manufacturer or distributor can employ either kind of representative. Watch for vague promises to let a junior employee cover a whole market or approve a substitute overnight. An established written process makes it easier to show whether a representative can negotiate a delivery condition, submit an exception or obtain a formal suitability review. In an interview, demonstrate how you would handle a changed purchase request without assuming a qualification, technical approval or power to bind the employer.\n\nA launch and a replacement order have different sources of friction. In a replenishment request, the seller may need to confirm stock, units and delivery terms. For a replacement component used in an existing system, the technical side should obtain the exact use case, the approved version and evidence of fit. A vendor brochure, a customer requirement and an application test describe different things. Put a question next to the applicable version instead of quoting generic product coverage.\n\nWhen a sale includes a trial or installation, ask what happens when the first result comes back. Can the representative trace the purchase order and return date? Who coordinates a technical review when the component does not match the planned application? Who verifies the cause before promising a replacement? This comparison separates commercial service from technical acceptance. A new hire can learn how to collect the evidence without being allowed to approve the customer’s design or waive contractual terms.\n\nTo move toward greater responsibility, look for the sequence of work you can own under review. A general salesperson may develop skills in account planning and commercial comparison. A technical salesperson can develop application discovery, evidence organization and work with a specialist. Ask where the document leaves your desk and whether you hear back. An advertised territory or an impressive customer list has limited meaning if the role never controls a price quote, a service change or a supported recommendation.\n\nCheck the time and cost of serving the account across the full sales cycle. A field visit, a follow-up demonstration, samples and travel may be reimbursed while some coordination remains part of the base pay. Ask how payments behave if the order is split or canceled, and which person claims credit when a specialist supports an account. Put guaranteed pay, obtainable awards and future eligibility into separate columns. If both jobs share a commission rate, that still does not make the likelihood or timing of payout equivalent.\n\nAt an interview, ask what type of document needs your judgment after the order is signed. A commercial representative may be responsible for the renewal schedule or for quantities and stock commitments. A technical representative may have to document an unresolved application question and bring in a qualified specialist. Share your own educational sample instead of real account or financial data. A useful example presents the next decision, the sources behind it and what must remain pending.\n\nThe BLS handbook treats technical and nontechnical sales separately: count product training, which promises need technical review, and who supports a customer after a price quote. For the opportunities you compare, ask for both a written commission policy and one example of an application decision escalated to engineering.",
      "roleAColumn": "General sales",
      "roleBColumn": "Tech sales",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Read the customer request and approved catalog.",
          "roleB": "Clarify the customer's intended operating conditions and spec sheet.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "In an industrial packaging business, confirm dimensions, price and lead time before quoting the buyer.",
          "roleB": "For scientific products, clarify the intended application and route assay performance statements to the applications specialist.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Adjust commercial terms only within delegated authority.",
          "roleB": "A technical promise needs appropriate evidence and the delegated approver.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Leave an itemized quote and shipment expectation.",
          "roleB": "Leave a fit statement or an exception requiring engineering review.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Discount approvals and stock windows can set the pace.",
          "roleB": "Travel, demonstrations and product support may change the workday.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Summarize volume, unit price and availability without missing a condition.",
          "roleB": "Record what the approved technical specification does and does not cover.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Look for the handoff when a backorder changes a promised date.",
          "roleB": "Ask how travel and spec review fit into the sales plan.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The buyer asks for a delivery price and an unsupported environmental claim",
      "summary": "A buyer wants a faster delivery and a compatibility promise.",
      "triggerLabel": "Two asks: ",
      "triggerBody": "The catalog allows a quote for covered stock. The information given does not establish suitability for the buyer's extra condition.",
      "triggerCaveat": "Use only printed product and price information. Independence of technical approval is part of the case.",
      "rows": [
        {
          "stage": "Account desk",
          "roleLabel": "General sales",
          "tone": "roleA",
          "verifiedFacts": "The requested quantity is clear.",
          "openGaps": "A technical review is still open.",
          "actionAndApproval": "Issue a commercial option only with an explicit fit qualification."
        },
        {
          "stage": "Application review",
          "roleLabel": "Tech sales",
          "tone": "roleB",
          "verifiedFacts": "The desired application is identified.",
          "openGaps": "No source supports the extra condition.",
          "actionAndApproval": "Route the claim to the responsible product engineer."
        }
      ],
      "recoveryAcceptanceTitle": "Separate technical and commercial acceptance",
      "recoveryAcceptanceCriteria": "Document the quoted stock, unanswered fit question and person responsible for acceptance.",
      "defenseLayerNote": "An available item is not evidence of suitability for a specific application."
    },
    "payAndCerts": {
      "title": "May 2025 U.S. pay and sales terms",
      "summary": "Compare national employee estimates and the terms that govern a specific commission plan.",
      "salaryHeading": "Two U.S. employee medians",
      "salaryBody": "U.S. May 2025 OEWS annual medians are $72,080 for SOC 41-4012 and $104,920 for SOC 41-4011, a $32,840 difference. OEWS excludes self-employment. National annual wages at P10, P25, P50, P75 and P90, in that order. Nontechnical wholesale and manufacturing sales: $39,090, $50,470, $72,080, $99,640, $137,550. Technical and scientific wholesale and manufacturing sales: $52,600, $75,030, $104,920, $158,160, $200,440.\n\nTexas reports a $65,970 annual median for general sales (41-4012). Georgia reports $128,850 for technical sales (41-4011). Both are May 2025 employee estimates. Read each state figure against its own national row; a subtraction across states confounds market and occupation. Separate base pay, earned commissions and expense coverage. Check what event earns a commission and what happens on a return, and compare annual hours of travel and customer support.\n\nBLS lists high school or equivalent as typical entry for the nontechnical occupation and a bachelor's degree for the technical occupation. These are occupational patterns, not mandatory conditions for every opening.",
      "certs": [
        {
          "name": "Entry preparation for general product sales",
          "officialScope": "BLS reports that a high-school diploma is generally sufficient for many wholesale or manufacturing jobs selling nontechnical products.",
          "workplaceBoundary": "Individual employers may evaluate account experience, product familiarity and order accuracy. Contract exceptions and credit limits still follow the firm’s approval rules.",
          "verificationTips": "Ask how the employer trains new representatives and what you can quote or commit to on your own.",
          "officialLinks": [
            {
              "label": "BLS wholesale and manufacturing sales preparation",
              "href": "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm#tab-4",
              "note": "See typical education for representatives selling nontechnical products."
            }
          ]
        },
        {
          "name": "Product-related degree for scientific sales",
          "officialScope": "BLS describes a product-related degree as typical preparation for sales representatives of scientific and technical products such as medical instruments.",
          "workplaceBoundary": "A degree is a preparation signal. Check the actual company’s requirements and who may validate product specifications, suitability or an exception to terms.",
          "verificationTips": "Match the product line to your training and bring an example of how you verified a buyer’s requirement before committing.",
          "officialLinks": [
            {
              "label": "BLS occupational outlook entry requirements",
              "href": "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm#tab-4",
              "note": "See the technical and scientific product distinctions."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Check product coverage and variable pay",
      "interviewChecklistQuestions": [
        {
          "label": "General sales",
          "question": "How does commission treat cancellations or returns?"
        },
        {
          "label": "Tech sales",
          "question": "Does time spent on technical demonstrations change the pay plan?"
        }
      ]
    },
    "checklist": {
      "title": "Choose the part of the quote you would own",
      "summary": "Use a quote and an application review as different work samples.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Confirm quantity",
          "summary": "Summarize volume, unit price and availability without missing a condition.",
          "interviewQuestions": [
            "Who can approve a volume discount?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read the requirement",
          "summary": "Record what the approved technical specification does and does not cover.",
          "interviewQuestions": [
            "Which statements need technical review before going in a quote?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Form the offer",
          "summary": "Look for the handoff when a backorder changes a promised date.",
          "interviewQuestions": [
            "Who follows up after stock is backordered?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Check the sheet",
          "summary": "Ask how travel and spec review fit into the sales plan.",
          "interviewQuestions": [
            "Are field demonstrations separate from account coverage?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What if the quote and engineering response arrive on different days?"
      ],
      "crossTrackNote": "In a mixed account, ask what you can promise without review.",
      "offlinePrintHint": "Bring an anonymized quote or fit checklist to the conversation."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · a quote with one unverified claim",
      "summary": "Use a short quote note and a technical status note. Put the promised quantity, price and the unverified condition on separate lines. This is a practice quoting exercise; it does not grant permission to operate or install anything.",
      "publicLinks": [
        {
          "label": "Wholesale product sales tasks",
          "href": "https://www.onetonline.org/link/summary/41-4012.00#Tasks",
          "note": "U.S. sales task reference. The exercise uses a practice catalog."
        }
      ],
      "factSummary": "Practice quote N4. The buyer requests 12 cases at USD 25 per case. Delivery adds a flat $30. The published closure rating on the simulated technical sheet covers indoor storage only; the buyer asks to use the product outdoors. No outdoor-use report is present.\n\nUse only the listed price, no tax, no other fees. General sales can quote the stock and price. The named product engineer is the only person who approves a claim covering outdoor use. The buyer decides whether to proceed once the status is known.\n\nThe mock specification sheet names model N4. Its storage field covers indoor storage only; there is no outdoor weathering report in the attachment register. Put model, quantity, unit price and delivery on the quotation. In the engineering query, cite the indoor storage field and flag that no outdoor-use evidence is attached. Stock and a calculated price do not resolve the application question.\n\nThe stock count is on a separate sheet and does not expand the product specification. Keep the commercial quote apart from the authority to judge outdoor use. The buyer has not chosen a product yet and the engineer has not signed the outdoor field.",
      "taskA": {
        "title": "Quote commercial terms",
        "instruction": "List model, quantity, unit price and delivery. Calculate subtotal and total, then name the open use condition and its reviewer."
      },
      "taskB": {
        "title": "Send a fit status",
        "instruction": "Compare requested use with the available sheet. Give the permitted status, missing evidence and decision owner."
      },
      "rubricTitle": "Practice materials",
      "rubricPassRule": "Complete the claim-status check and the items for your role.",
      "rubricItems": [
        "Both: keep the extra condition open.",
        "General: state the model, quantity, unit price and delivery, and calculate both totals.",
        "Technical: say what the sheet covers.",
        "Technical: state who approves an expanded claim."
      ],
      "sampleAnswerA": "N4: 12 cases at $25 per case = $300. Delivery is $30; total $330. Outdoor use remains pending with the product engineer.",
      "sampleAnswerB": "The sheet covers indoor storage only. Request a written record matching model N4 and the buyer’s specified outdoor use. Send it to the product engineer. Do not promise outdoor suitability. The buyer decides after review.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Find sales work with the right amount of application support",
      "summary": "Use real work products to sharpen your search.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Read related account roles",
          "description": "Compare product complexity and sales responsibilities.",
          "purposeHint": "Look for the required handoff to a technical person.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save an application handoff question",
          "description": "Note who signs the specification response.",
          "purposeHint": "Use it at the next sales interview.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Consider EC sales activities",
          "description": "Try writing a quote and delimiting a technical promise.",
          "purposeHint": "Observe which task you would rather repeat.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on delayed answers",
          "description": "Think about coordinating price, delivery and a pending review.",
          "purposeHint": "Prepare a real interview example.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "General sales",
          "href": "/en/career/jobs/sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products"
        },
        {
          "label": "Tech sales",
          "href": "/en/career/jobs/sales-representatives-wholesale-and-manufacturing-technical-and-scientific-products"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What's the difference between general and technical product sales?",
        "answer": "General sales emphasizes catalog, quote and delivery. Technical sales adds application evidence, specifications and often a specialist review."
      },
      {
        "id": "question-2",
        "question": "Can I promise a fit if an item is in stock?",
        "answer": "Stock supports an availability statement. Product fit needs evidence for the actual application and the proper review."
      },
      {
        "id": "question-3",
        "question": "What does the U.S. wage difference include?",
        "answer": "These are U.S. national employee medians for two separately reported wholesale and manufacturing sales occupations. The survey measures pay under its wage definition, not an individual’s sales quota or annual guarantee. Separate base, commission, travel and demonstration costs. Ask whether a sale counts at order, shipment or payment, and how returns are handled. General sales grades can credit stock and account delivery ownership; technical grades can credit reviewed specifications, demonstrations and follow-through on acceptance criteria. A role that only copies prices may not expose you to engineering review or account decisions. Match location and level, annualize guaranteed cash and keep commission scenarios separate. Include unpaid demo preparation and unreimbursed travel when comparing effective time and earnings."
      },
      {
        "id": "question-4",
        "question": "Can sales tools handle product qualification?",
        "answer": "They can assemble evidence and flag a missing condition. The authorized reviewer confirms the claim the company may make."
      },
      {
        "id": "question-5",
        "question": "Which work sample fits technical sales?",
        "answer": "Bring an example showing the customer's requirement, applicable product evidence, unresolved points and approvals."
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "What technical evidence should be added to a commercial quote?",
        "answer": "The general sales representative can check item availability, order terms, lead time and the commercial quote. The technical sales representative can elicit more detail about the intended application, the operating environment and the compatible model, then document what the manufacturer or product engineer has actually approved. Neither an available box nor an attractive price establishes that a new application is supported. A joint portfolio can show which facts exist on the specification, which questions require a product expert and how the quote identifies unresolved conditions. Compare job postings by the decisions they let you own, the product training they provide and how they assign responsibility for claims after the sale."
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "How do commission plans change the real value of a technical role?",
        "answer": "A technical title does not tell you whether base pay, commission, travel and support time are allocated differently. Ask which learning is paid, who owns the customer account, what event earns an incentive and whether later returns or changes affect the credited sale. If you are comparing an inside general sales role and a product specialist role, put equal periods, comparable locations and guaranteed base in the primary comparison. Estimate field travel, product certification fees and unpaid activities separately. A technical role that only replays product copy may offer less application practice than one with supervised review. Leave the national OEWS wage gap as a distinction between populations, not as an expected raise."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Product tasks and the national pay table",
        "links": [
          {
            "label": "Wholesale product sales tasks",
            "href": "https://www.onetonline.org/link/summary/41-4012.00#Tasks",
            "note": "U.S. sales task reference. The exercise uses a practice catalog."
          },
          {
            "label": "Scientific and technical sales activities",
            "href": "https://www.onetonline.org/link/summary/41-4011.00#Tasks",
            "note": "Look for product application and sales-related tasks."
          },
          {
            "label": "BLS typical entry table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Entries for 41-4011 and 41-4012."
          },
          {
            "label": "AmeriGlobe industrial packaging sales example",
            "href": "https://recruiting.paylocity.com/Recruiting/Jobs/Details/4508021",
            "note": "Bulk packaging sales opening covering the Northeast or South Central U.S., with a Louisiana headquarters."
          },
          {
            "label": "Alamar scientific sales role",
            "href": "https://job-boards.greenhouse.io/alamarbiosciences/jobs/6266506004",
            "note": "Employer hiring example for scientific application sales in Atlanta, Georgia; Houston, Texas; and Charlotte, North Carolina. The listed background and duties are specific to this opening."
          },
          {
            "label": "Texas OEWS wage row for general wholesale sales",
            "href": "https://www.onetonline.org/link/localwages/41-4012.00?st=TX",
            "note": "May 2025 annual median, SOC 41-4012 statewide row, $65,970."
          },
          {
            "label": "Georgia OEWS wage row for technical wholesale sales",
            "href": "https://www.onetonline.org/link/localwages/41-4011.00?st=GA",
            "note": "May 2025 annual median, SOC 41-4011 statewide row, $128,850."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "Two U.S. employee medians",
        "links": [
          {
            "label": "Nontechnical wholesale OEWS row",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=410000&measure=13&occupation=414012&year=2025",
            "note": "May 2025 national employee wages, 41-4012."
          },
          {
            "label": "Technical wholesale OEWS row",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=410000&measure=13&occupation=414011&year=2025",
            "note": "May 2025 national employee wages, 41-4011."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Nontechnical wholesale and manufacturing sales national wage table",
            "href": "https://www.onetonline.org/link/localwages/41-4012.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Technical and scientific wholesale and manufacturing sales national wage table",
            "href": "https://www.onetonline.org/link/localwages/41-4011.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "career-market-workflow",
        "title": "U.S. wholesale and manufacturing sales role comparison",
        "links": [
          {
            "label": "BLS wholesale and manufacturing sales representatives",
            "href": "https://www.bls.gov/ooh/sales/wholesale-and-manufacturing-sales-representatives.htm",
            "note": "Duties, employment, pay and education sections distinguish technical and scientific products from other products."
          }
        ]
      }
    ]
  },
  {
    "pairId": "sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products-vs-sales-representatives-wholesale-and-manufacturing-technical-and-scientific-products",
    "locale": "zh-TW",
    "title": "一般商品批發業務 vs 技術與科學產品業務：問清楚報價和規格的權責",
    "description": "一般商品批發業務靠品項、數量和交期送報價。技術與科學產品業務還要查客戶情境能不能用。應徵時看日常要對庫存及條件，還是要把規格證據交技術人員複核。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一般商品批發業務靠品項、數量和交期送報價。技術與科學產品業務還要查客戶情境能不能用。應徵時看日常要對庫存及條件，還是要把規格證據交技術人員複核。",
      "roleA": {
        "badgeTitle": "一般商品批發業務",
        "riasecLabel": "何倫 前三維 ECS · 檔案碼 EC",
        "aliases": "一般業務",
        "keywords": "報價、交期、出貨條件"
      },
      "roleB": {
        "badgeTitle": "技術與科學產品業務",
        "riasecLabel": "何倫 前三維 ECI · 檔案碼 EC",
        "aliases": "技術業務",
        "keywords": "規格、應用範圍、工程聯繫"
      },
      "interviewBoundaryTitle": "問清楚報價和規格的權責",
      "interviewBoundaryQuestions": [
        "價格折扣怎麼核准？",
        "哪些用途需由工程或產品端確認？",
        "哪些資訊可以先回覆客戶？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 EC 與 EC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "庫存能報，特殊用途還要查",
      "summary": "同一客戶有兩個不同問題。",
      "ariaLabel": "一般業務 / 技術業務",
      "leftZoneTitle": "一般業務",
      "leftSteps": [
        {
          "title": "查報價單",
          "detail": "核對品項及所需數量。"
        },
        {
          "title": "對交貨條件",
          "detail": "按型錄出報價並追到貨。"
        },
        {
          "title": "回價格",
          "detail": "交可回查的價格和交貨約定。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "規格回覆",
        "line1": "技術端說目前文件能確認到哪裡。",
        "line2": "追加承諾要有技術核可。"
      },
      "lowerBridge": {
        "title": "報價交應用",
        "line1": "一般業務可先提價格及貨量。",
        "line2": "沒證據的用途分開列。"
      },
      "rightZoneTitle": "技術業務",
      "rightSteps": [
        {
          "title": "確認情境",
          "detail": "依需求確認產品版本和使用情境。"
        },
        {
          "title": "讀產品規格",
          "detail": "對照規格和對應證明，沒有資料時請技術端複核。"
        },
        {
          "title": "列待核",
          "detail": "交覆核紀錄與待查項目。"
        }
      ]
    },
    "matrix": {
      "title": "比對報價、用途與核可",
      "summary": "同家公司也可能把業務分成兩種交件。彰化金台益機械的國內外業務職缺列開發、報價簽約及客戶關係，技術業務工程師另列確認產能與場地條件、整理設備規格及向工程部門交接。一般職缺也優先考慮具機械銷售經驗的人，因此別用會不會看型錄判斷。問雇主面試要帶客戶與報價紀錄，還是要呈現規格從哪裡來、誰審查以及何時能對外承諾。這兩個職缺只反映同一機械雇主的分工。\n\n庫存能報，特殊用途還要查\n\n客戶說要買一批替代品，兩職的處理點可以分開。一般業務可看型號、件數、交貨批次、配送時段與退貨條件。技術業務要了解打算在何處使用、適用規格、要哪種證明及交哪位工程端看。可下單的型錄條目並不等同於在任何環境都能採用。接案先確認有沒有正式使用條件與技術覆核，再回到報價。\n\n若要展示業務作品，可做一份沒有個資的兩欄紀錄。商務側列客戶需求、各方案交期、允許替換的項目和可能影響的服務條款；技術側列客戶需要達到的條件、目前拿到的資料和還要測或審的項目。第一張文件可以用來比較承諾，第二張可交專責人看相容性，不能混成已獲採用的結論。\n\n工作量也反映什麼會被交給你。在職缺寫要多方協調時，問是否經手按件報價、經銷商及製造商規格、試樣與驗收。只找名單或追出貨，也可能學到通路規則，但和能看完整的採用流程、一起準備技術佐證或管理續約有不同能力增量。務必找得到誰給回饋及當初的承諾怎樣影響實際給付。\n\n比較待遇前先列保底、可能回扣的預支、按筆達成給付、退換和海外或跨區拜訪。若用車、樣品、交通、測試或培訓需先自付，扣除成本後才能知道淨額。企業可以用以薪資、案量或回款衡量職等，兩邊用同期間來算。可把未完成出貨和當期已收款分成兩種情境，不自行認定公司會依任何一種計。\n\n找工作時別先假設一般業務只能做批發，技術業務只能做工廠。用人單位屬何行業、與客戶的責任以及工作須使用的文件，跟統計資料的職類有不同用途。對接海外或需多安排訓練的職缺，追問跟案人員是否有書面支援、候補人和進階交件可練，再比較同縣市、同級的薪資與實際工時。\n\n做比較可選三種貨：有庫存的耗材、整套設備及要看既有機器版本的替代零件。補貨需要核庫存、交往哪站、包裝量與最小訂量；整套設備要問歲修、保固與培訓，零件進現有系統還得核原條件。都能報價並不表示都能作技術保證。對客戶的規格承諾要明白指向正確的型號及有權覆核的人。\n\n遇到客戶提供新版需求，三種證據要留：供應商規格書、客戶的使用條件和測試或採用的紀錄。三份目的不同，不能用型錄概括環境、也不能將尚待核可的試用填成已驗收。一般業務可問哪一份報價仍適用，技術側查看要請工程人員說明哪項風險，且保留未決欄讓接手者能補。\n\n想從跟單升到獨立交件，可問維護客戶之後，是否知道哪一項當初承諾已達成。一般業務會看規格表、報價、出貨、帳期或退換，技術業務另外看適用、演示、規格落差與後續支持。跟到採購結案不代表可以完成另一條技術程序，主責人被指派樁案後實際要負責的內容應能說出。\n\n如果企業有辦活動或培訓，核自己要會說明哪一項產品，是否會經手技術會議、能否和工程人員查證。有些人先整理清單、發產品資料，很快就能看到下游，有些工作不一定接觸售後，要問雇主能否安排觀察或一起回顧案例。期望往產品或通路發展時，這對薪資之外的長期選擇有影響。\n\n不同類型客戶也會改變作息。零售通路有批量、庫位與促銷日期，工程端要看停用或安裝時段，兩者都會碰到臨時改約。職缺若要自費用車、準備展品和交外區訓練，提高固定時薪先核需要花多少有薪時間。書面薪資另確認何時滿足條件，若試用期訂不同薪、取消或退貨後追扣，要在承諾欄說明。\n\n作品集也可解釋自己沒有權限的時點。拿一個自編的變更要求，寫報價、確認、實際使用或技術許可的結果，標明資料缺口。兩個角色都能關照顧客，但有權人不一樣，真實文件的商業與個人資料要先獲允許才可使用。用這種作品與實際職務內容比，很容易看出工作負責的是商務承諾或專業說明。\n\n若雇主表示兩職都看年度目標，問個人或團體指標如何採用，契約變更、銷貨退回以及信用與帳款回收是否一併計入。收入來源的風險應區分主職維繫、客戶分配與需要另外核准的大案。再看書面待遇是否含固定訓練和範圍內進階，避免用跟過大案當作能拿到同一職級。\n\n可另查每一區產品的訓練證明、可獨立報價的範圍及客訴升級人，實際比同市場同級的工作承諾。\n\n台灣就業通刊登的國祥生命科學儀器國內業務工程師職缺，同時列顧問式產品方案、驗收和收款。技術側面試可拿一份已核准的設備型錄，請主管說明如何從用途配到規格、有哪些驗收文件，以及收款何時算進佣酬。一般批發職務可以按 iCAP 職能基準比對接單、商品說明和通路服務，再問公司是否把驗收與收款分到別部門。這是不同雇主與職務的取樣，採用條件宜逐家核對。",
      "roleAColumn": "一般業務",
      "roleBColumn": "技術業務",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "核對品項及所需數量。",
          "roleB": "依需求確認產品版本和使用情境。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "按型錄出報價並追到貨。",
          "roleB": "對照規格和對應證明，沒有資料時請技術端複核。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "只能在公司授權範圍內談價。",
          "roleB": "技術承諾由有權人員核定。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交可回查的價格和交貨約定。",
          "roleB": "交覆核紀錄與待查項目。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "缺貨或改期要跟客戶協調。",
          "roleB": "拜訪、展示與售前協助影響工時。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "依型錄、BOM 或料號、成箱數量與倉庫交期做報價。通路業務另外注意退換貨與對帳條件。",
          "roleB": "技術業務須看業主的用途、現有設備規格與供應商資料。台灣就業通的國內業務工程師樣本可用來問：誰整理規格，誰做工程複核，誰能對客戶承諾相容。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "問備貨和報價的週期。",
          "roleB": "確認到客戶端協助的頻率。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "有庫存，但客戶的用途找不到證據",
      "summary": "採購同時問送貨速度和特別用途。",
      "triggerLabel": "兩項需求：",
      "triggerBody": "辦公室已有可報價的條件，沒有其他使用條件的報告。",
      "triggerCaveat": "只用模擬型錄及表單，沒有實際安裝。",
      "rows": [
        {
          "stage": "一般報價",
          "roleLabel": "一般業務",
          "tone": "roleA",
          "verifiedFacts": "數量與單價已知。",
          "openGaps": "戶外用途尚待審查。",
          "actionAndApproval": "報價附上用途保留。"
        },
        {
          "stage": "規格查核",
          "roleLabel": "技術業務",
          "tone": "roleB",
          "verifiedFacts": "型錄只有室內儲放條件。",
          "openGaps": "沒有戶外適用文件。",
          "actionAndApproval": "交產品工程確認，記錄下次要回覆的說明。"
        }
      ],
      "recoveryAcceptanceTitle": "技術說法有來源",
      "recoveryAcceptanceCriteria": "把報價、待核用途與可判定的人寫清楚。",
      "defenseLayerNote": "商品在庫不代表特殊用途已經核可。"
    },
    "payAndCerts": {
      "title": "臺灣業務薪資先比契約",
      "summary": "同口徑雙職薪資不足，可核底薪、業務獎金與相關費用。",
      "salaryHeading": "114 年職類別薪資調查",
      "salaryBody": "本地統計使用勞動部 114 年職類別薪資調查。下列查表結果只用於辨認可比的職類與雇用範圍。\n\n看公司條件時，把固定月薪、業務獎金、交通或旅費補助分列。還要核算獎金何時成立、退貨會不會沖回及展示時間如何給付。 勞動部表 3 的工商業銷售代表（含業務員）列，新臺幣 51,515 元及 77.0 萬元；表 9 批發及零售業合計的同職類為 50,729 元及 72.8 萬元，限行業內全時受僱者。兩表依序為 114 年 7 月平均經常性薪資和 113 年平均全年薪資所得。都沒分技術商業與非技術銷售；比聘書要用實際商品、客群、售後、抽成及已承諾工時。\n\n一般業務與技術業務的分界，可看是否常要解釋規格及配合技術複核。",
      "certs": [
        {
          "name": "批發業務的職能基準",
          "officialScope": "勞動部 iCAP 的批發業務職能基準可供核對業務的主要任務與職能要求。",
          "workplaceBoundary": "職能基準可用來比較徵才及教育訓練需求。價格、交期與額外商務條件仍按公司授權核可。",
          "verificationTips": "用一份商品報價考察自己能否交代規格、數量和交期，並標出須另行核可的條件。",
          "officialLinks": [
            {
              "label": "勞動部 iCAP 批發業務職能基準",
              "href": "https://icap.wda.gov.tw/File/datum/105008001v4.pdf",
              "note": "見工作任務及職能指標。"
            }
          ]
        },
        {
          "name": "技術產品業務的產品與技術交接",
          "officialScope": "國祥貿易在台灣就業通刊登的高雄生命科學儀器業務工程師，工作包括需求配對、案件追蹤、驗收與收款。該職缺要求大學以上學歷，證照欄填無。",
          "workplaceBoundary": "這是個別雇主的徵才條件。確認實際產品線、售前支援分工、驗收文件及報價承諾的授權人，再判斷職務深度。",
          "verificationTips": "請面試官說明應徵者需操作示範或彙整需求，以及對外承諾前誰覆核測試證據。",
          "officialLinks": [
            {
              "label": "台灣就業通｜國祥貿易生命科學儀器業務工程師",
              "href": "https://job.taiwanjobs.gov.tw/Internet/index/jobDetail.aspx?EMPLOYER_ID=153108&HIRE_ID=14309661&R2=",
              "note": "職務說明、需求條件及證照要求欄。單一雇主範例。"
            },
            {
              "label": "O*NET 技術與科學產品銷售活動",
              "href": "https://www.onetonline.org/link/details/41-4011.00",
              "note": "供職務內容對照，聘任依臺灣職缺。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "問清楚底薪與業務獎金",
      "interviewChecklistQuestions": [
        {
          "label": "一般業務",
          "question": "出貨、請款及退貨何時影響業務獎金？"
        },
        {
          "label": "技術業務",
          "question": "客戶拜訪與產品展示怎麼算時間？"
        }
      ]
    },
    "checklist": {
      "title": "挑你願意長期做的業務交件",
      "summary": "用一份型錄報價和一份規格回覆判讀職務。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查報價單",
          "summary": "能提出清楚的報價計算和交貨條件。",
          "interviewQuestions": [
            "價格折扣怎麼核准？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "確認情境",
          "summary": "把已確認的用途和未確認的需求分開。",
          "interviewQuestions": [
            "哪些用途需由工程或產品端確認？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "對交貨條件",
          "summary": "問備貨和報價的週期。",
          "interviewQuestions": [
            "缺貨時誰通知交期？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "讀產品規格",
          "summary": "確認到客戶端協助的頻率。",
          "interviewQuestions": [
            "技術複核通常由哪一組承接？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "哪些資訊可以先回覆客戶？"
      ],
      "crossTrackNote": "兼任時請將獎金條件與規格回覆權限分開。",
      "offlinePrintHint": "拿去識別的報價或規格回覆參加面談。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 交貨價與可用條件",
      "summary": "閱讀模擬詢價和技術單，勿進行實際操作。",
      "publicLinks": [
        {
          "label": "iCAP 批發業務職能基準",
          "href": "https://icap.wda.gov.tw/File/datum/105008001v4.pdf",
          "note": "用於看一般工作活動，題面用模擬資料。"
        }
      ],
      "factSummary": "模擬詢價 N4：12 箱，每箱新臺幣 25 元，運費 30 元。產品單只列室內存放，客戶問能否用於戶外。未附戶外使用資料。\n\n本題只計商品及運費。一般業務可報品項與價格，產品工程人員核可戶外使用，客戶收到狀態後自行決定。\n\n模擬規格第一頁註明型號 N4。儲放欄只列室內，耐候欄未附資料；買方用途是室外。報價欄填型號、數量、單價及運費，使用條件另標待核。規格疑義交工程人員，須有能對應該型號的書面回應才可更新用途。既有庫存與報價不代表工程上已核可。\n\n庫存表只供確認數量，不是產品使用條件。買方問戶外用途，現有型號頁只列室內儲放，未附使用測試或簽認。報價列型號、數量、單價、運費及用途另核；技術單列現有證據、欠缺說明及需覆核的人。不能把出價、接受報價、確認可以使用寫在同一格。買方要改用途或型號時，另等一份包含適用條件的書面回覆再判斷。\n\n交接頁上的用途狀態填「待產品工程確認」。沒有同一型號的戶外依據前，既不能答應使用，也不能替買方決定。",
      "taskA": {
        "title": "交一張報價",
        "instruction": "列型號、數量、單價和運費，算貨價及含運價，寫待核用途和權責人。"
      },
      "taskB": {
        "title": "交一則用途回覆",
        "instruction": "指出文件涵蓋的用途、待補證明及核准者。"
      },
      "rubricTitle": "批發職能參考",
      "rubricPassRule": "交件有共同的用途狀態，再按分工作答。",
      "rubricItems": [
        "共同：保留待查用途。",
        "報價端：列型號、數量、單價、運費，兩個金額可回算。",
        "技術端：寫明文件範圍。",
        "技術端：交給核准人。"
      ],
      "sampleAnswerA": "N4 報價 12 箱×25 元＝300 元，運費 30 元，共 330 元。戶外用途待產品工程人員核可。",
      "sampleAnswerB": "文件只涵蓋室內存放。請補能支持這個型號與客戶所述戶外用途的證明，交產品工程人員複核。客戶收到核可狀態後決定是否採購。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "查找適合自己的業務工作",
      "summary": "用交件和核可範圍繼續比較。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看看相鄰業務職務",
          "description": "了解誰要跟交貨或提供售前協助。",
          "purposeHint": "比較日常交出的成果。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存下規格核可問題",
          "description": "記錄報價與用途回覆的權責。",
          "purposeHint": "面談時問最新的實際案例。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "試做 EC 相關活動",
          "description": "練一份報價及一則規格回覆。",
          "purposeHint": "分辨想做哪一種。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "探索客戶急件的處理方式",
          "description": "想想能如何維持資訊對稱。",
          "purposeHint": "透過工作風格了解偏好。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "一般業務",
          "href": "/zh-TW/career/jobs/sales-representatives-wholesale-and-manufacturing-except-technical-and-scientific-products"
        },
        {
          "label": "技術業務",
          "href": "/zh-TW/career/jobs/sales-representatives-wholesale-and-manufacturing-technical-and-scientific-products"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "一般商品業務和技術業務有何差別？",
        "answer": "一般業務多依型錄談價格與交期。技術業務還要釐清使用情境、證明與核可。"
      },
      {
        "id": "question-2",
        "question": "有貨就可以說一定適用嗎？",
        "answer": "庫存可支持交貨資訊。用途要依實際情境查規格及核定。"
      },
      {
        "id": "question-3",
        "question": "比較臺灣職缺薪資要看什麼？",
        "answer": "先分底薪、佣金、展示費和差旅，核下單、出貨、收款哪一項才成立、退貨是否追回。一般商品可查庫存、通路與交付是否計入職等；技術業務可查規格釐清、應用確認和售後截點是否入級。只轉貼報價、沒有與工程覆核或客戶驗收接觸的工作不能等同技術業務。同縣市同級保底先年化，佣金按書面條件另算，自付差旅及展示時數要計入。"
      },
      {
        "id": "question-4",
        "question": "想轉技術業務應準備什麼？",
        "answer": "可準備一份有需求、規格版本與缺資料的去識別化紀錄，說明和技術端怎麼合作。"
      },
      {
        "id": "question-5",
        "question": "軟體可替我核准產品用途嗎？",
        "answer": "軟體能整理規格和提醒缺資料。客戶可收到的產品承諾應由權責人核可。"
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "技術業務職缺寫要熟產品，作品要準備什麼？",
        "answer": "可選一組具公開資料的產品，做一頁型錄導讀，分開買方的採購條件、維護需求與尚無證據的說法。附上你用到的規格位置及讀者可詢的窗口。展示時講清哪一段由你收集、哪一段由產品團隊提供，以及如何讓客戶讀懂可選配套。"
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "遇到薪資含獎金，如何問清自己能否累積實作？",
        "answer": "先分保證本薪、業務獎金何時成立、退貨是否沖回、交通、教育訓練、售前支援及差旅。技術業務可問誰給產品資料和覆核機會，遇到臨時規格詢問可否跟工程一起確認。一般業務可問會不會負責價格條件、庫存及供應商，成交後如何確認交到客戶。用同地和相近職等比較保證年額及實際有薪工時，非固定獎金依聘書條件估。只有推送型錄與收單的職缺不一定提供可持續的技術經驗。這些比一筆總高薪或一行職類年薪更能說清工作的代價。"
      }
    ],
    "sourceGroups": [
      {
        "id": "same-market-role-documents",
        "title": "彰化同一雇主業務分工",
        "links": [
          {
            "label": "金台益機械｜二林職缺的兩種業務",
            "href": "https://job.taiwanjobs.gov.tw/internet/jobwanted/company_desc2.aspx?BRANCH_ID=&EMPLOYER_ID=1133014",
            "note": "雇主公開的技術業務工程師與國內外業務人員並列。只代表該次機械業招聘。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "臺灣批發業務的原證",
        "links": [
          {
            "label": "iCAP 批發業務職能基準",
            "href": "https://icap.wda.gov.tw/File/datum/105008001v4.pdf",
            "note": "用於看一般工作活動，題面用模擬資料。"
          },
          {
            "label": "技術產品業務 O*NET 活動",
            "href": "https://www.onetonline.org/link/summary/41-4011.00#Tasks",
            "note": "同語舊稿收錄的美國職務參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "114 年職類別薪資調查",
        "links": [
          {
            "label": "114 年職類別薪資調查報告",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "受僱職類統計範圍，未據此給兩職行情。"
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
            "label": "表 9 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435009.ods"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "臺灣業務職務原件",
        "links": [
          {
            "label": "臺灣就業通國內業務工程師職缺",
            "href": "https://job.taiwanjobs.gov.tw/Internet/jobwanted/company_desc2.aspx?BRANCH_ID=&EMPLOYER_ID=55771",
            "note": "雇主把國內業務工程師歸入業務人員。分類名不足以判斷能否承諾產品適用性，應查規格與主管授權。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dental-laboratory-technicians-vs-prosthodontists",
    "locale": "zh",
    "title": "牙科技工室技术员 vs 口腔修复专科医师：先问谁可改修复工单",
    "description": "牙冠、牙桥、活动义齿到了改版节点，技工负责把有效委制要求做成可追溯的成品，核尺寸记录、委制版次和返工回执。口腔修复专科医师定修复目标，处理临床评估和试戴后要改什么。成品记录和临床确认各签一份。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "牙冠、牙桥、活动义齿到了改版节点，技工负责把有效委制要求做成可追溯的成品，核尺寸记录、委制版次和返工回执。口腔修复专科医师定修复目标，处理临床评估和试戴后要改什么。成品记录和临床确认各签一份。",
      "roleA": {
        "badgeTitle": "牙科技工室技术员",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "技工室",
        "keywords": "修复体制作、质检、工单追溯"
      },
      "roleB": {
        "badgeTitle": "口腔修复专科医师",
        "riasecLabel": "霍兰德 前三维 RIS",
        "aliases": "口腔临床",
        "keywords": "临床评估、修复计划、随访"
      },
      "interviewBoundaryTitle": "先问谁可改修复工单",
      "interviewBoundaryQuestions": [
        "哪个工序允许独立验收？",
        "目标改变后谁和技工室确认新版？",
        "哪类旧版必须保留供复核？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RIC 与 RIS。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "制作记录与临床判断",
      "summary": "新版需求传到技工室，先查签署。",
      "ariaLabel": "技工室 / 口腔临床",
      "leftZoneTitle": "技工室",
      "leftSteps": [
        {
          "title": "核制作单",
          "detail": "查修复体类型、工单版本及制作权限。"
        },
        {
          "title": "查制作状态",
          "detail": "按核准要求完成制作或检查。"
        },
        {
          "title": "送检验记录",
          "detail": "交修复体、检验与返工记录。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "临床发工单",
        "line1": "医师给有效版本与可交接的范围。",
        "line2": "技工只在确认过的范围接件。"
      },
      "lowerBridge": {
        "title": "技工交制作证明",
        "line1": "发回试制记录和检验状态。",
        "line2": "医师核临床目标与复诊安排。"
      },
      "rightZoneTitle": "口腔临床",
      "rightSteps": [
        {
          "title": "确认目标",
          "detail": "看临床情况与需解释的修复目标。"
        },
        {
          "title": "签临床工单",
          "detail": "按执业范围作评估、诊疗与后续管理。"
        },
        {
          "title": "安排跟进",
          "detail": "交方案、到技工室的指令和后续记录。"
        }
      ]
    },
    "matrix": {
      "title": "工单验收与临床权限分开",
      "summary": "制作记录与临床判断\n\n口腔修复分工可从一份复诊回函看。技工侧收到经有权人员确认的设计与处方文件，可以核材料、模型、版本与质检记录。口腔修复医生结合患者与正式诊疗信息决定后续由哪位临床人员处理。台账上的加工返工和临床复核是不同事项，材料可以由双方共享适合的部分，不能用加工记录替代临床意见。\n\n新人可分别展示两个环节。技工样例可说明一件项目在哪能看工单、如何记录材料版本及质量状态、将改动送给谁。医学侧可用不含患者身份的纸面流程说明已有证据、尚需复查的资料和发出新处方的角色。不应以做过某个设计或能操作扫描软件，推断已取得治疗或修改客户处方的权力。\n\n问招聘信息中的“独立工作”究竟是哪一段。实验室主任可以授权技工完成部分制作，并要求另一位查质检；医疗机构的权限、医师资格与同意管理另查。对方若希望交件人在患者面前解释适配，应进一步明确是解释材料、安排复查，还是正式诊疗。分工错了会导致负责权责与收入的比较也不清楚。\n\n工作量可针对重做一件的情况核。查返工是否有书面单据、客户变更与自方偏差是否分开结算、夜间急件如何安排。临床端看病例安排、复诊时段、文书和经机构批准的专科责任。保障工资与按件、诊次和项目给付分别写，再计必要的训练、排班和自费成本。\n\n一份口腔修复交接不只是“做完了”。可以将临床确认保留的要求、实验室收到的版本、过程质量记录和还有哪些需要临床复核的条件分开。团队若有数码模型和打印材料，核工件的版本与项目需求是否同一次授权，找谁判断。人或设备采集数据可用于核写入，不表示该文档已经可重新开处方。\n\n从专业进阶看，技工与临床的训练不可互相折算。技工发展方向可以选择材料制作、数字工单、质量检查、培训和排产。临床侧需要读岗位所要求的当地执业与专业范围，机构允许做的具体任务也不能只看毕业证。准备面试时主动说自己只接哪部分、已由谁复核以及哪些须转回原开单端，更能检验工作匹配。\n\n比较真实工作时阅读用人单位的质检流程。小型实验室可能需要从收到工单追到交付，从经验不能推出任意规模环境同样分配。医疗机构的支持人员可能安排沟通、扫描或回诊记录，是否能开新工单取决于签署人。问岗前训练是否涵盖材料记录与异常，劳动报酬是保障、超件还是按临床结果另计。\n\n想查看紧急返工，应核是收到新的修正、材料与状态差异，还是因记录缺证而尚不能验收。技工保持原编号和重开时的关联，临床记录原授权与经确认后的决定，后续各自有可检查的文件。不要把等待和返工都计成无薪，也不要提前承诺可以门诊完成，真正条件有赖用人单位和安排。\n\n看职业可承担的身体和时间负担。技工工作可能涉及长时间专注处理细小工件和得到明确的品管回复；临床侧是受监管患者沟通、诊次、专业责任和持续学习。两岗都可以问稳定班次、设备、紧急任务及带教资源。询问是否有新人跟随有权主管看完质量或病例交接，不把单一面试演示当准入。\n\n建议另核实验室交件、临床用件和有权修改同一工单者之间有没有正式版本记录。",
      "roleAColumn": "技工室",
      "roleBColumn": "口腔临床",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "查修复体类型、工单版本及制作权限。",
          "roleB": "看临床情况与需解释的修复目标。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "技工室分别核牙冠或牙桥的委制、活动义齿排程、数字模型版本及成品品管；不代临床改变设计目的。",
          "roleB": "评估修复需要及验收目标，决定是否修改委制；患者适配判断归临床，不能用工单完成状态代替。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "报告差异，未经确认不改临床工单。",
          "roleB": "依医师资格及注册范围执业。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交修复体、检验与返工记录。",
          "roleB": "交方案、到技工室的指令和后续记录。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "改工单会占制作排程。",
          "roleB": "就诊排程还要与工单制作时间匹配。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "用记录说清哪个版本和检查项对上。",
          "roleB": "解释临床目标、授权与交给他人的任务。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "问是否有数字化设计或成品检验分工。",
          "roleB": "问复诊和临床协作的工作安排。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "样件按旧工单合格，新工单没有签署",
      "summary": "一件做完旧工单的室内制作检查，另一版变更请求没有签署。临床接收仍待确认。",
      "triggerLabel": "版本不同：",
      "triggerBody": "制作室有旧版合格记录，又收到一份临床未签的变更请求。",
      "triggerCaveat": "只读工作单和版本记录，无患者信息或操作步骤。",
      "rows": [
        {
          "stage": "工单侧",
          "roleLabel": "技工室",
          "tone": "roleA",
          "verifiedFacts": "旧版有确定的制作范围。",
          "openGaps": "新版未签。",
          "actionAndApproval": "保留旧记录及待核状态。"
        },
        {
          "stage": "临床侧",
          "roleLabel": "口腔临床",
          "tone": "roleB",
          "verifiedFacts": "可以比较两份工单。",
          "openGaps": "还没有复核确认。",
          "actionAndApproval": "请负责医师决定采用哪个版本。"
        }
      ],
      "recoveryAcceptanceTitle": "新版要谁确认",
      "recoveryAcceptanceCriteria": "明确两件物品各自状态、哪个版本有效以及谁确认。",
      "defenseLayerNote": "已过制作检查只说明符合工单，不能确认临床适用。"
    },
    "payAndCerts": {
      "title": "行业工资与培养路径",
      "summary": "行业均值是受雇背景，不能代表职业薪资。",
      "salaryHeading": "2025 年行业年平均工资",
      "salaryBody": "大陆国家统计局 2025 年制造业年平均，城镇非私营单位为人民币 113,594 元，私营 76,055 元。\n\n卫生和社会工作相应为 146,266 元、75,631 元。各自身处行业与单位总体，不是两岗专门统计。\n\n比较聘用时，技工侧问工序、计件、返工及赶单；临床侧问诊次与复诊工时、培养时间和给付结构。",
      "certs": [
        {
          "name": "口腔医学技术及医师执业",
          "officialScope": "口腔医学技术属于与制作等岗位相关的培养方向。医师应取得资格并注册，按相应类别、地点和范围执业。",
          "workplaceBoundary": "口腔医学技术学历本身不能作为医师资格考试报考学历。企业产品合规和个人执业另有要求。",
          "verificationTips": "按正式报名条件与机构岗位核对。",
          "officialLinks": [
            {
              "label": "中华人民共和国医师法",
              "href": "https://wjw.jiangsu.gov.cn/art/2023/2/27/art_49492_10770673.html",
              "note": "参看医师资格与注册。"
            },
            {
              "label": "医师资格考试报名资格规定",
              "href": "https://www.beijing.gov.cn/zhengce/zhengcefagui/qtwj/202408/t20240821_3779268.html",
              "note": "查学历类别与适用范围。"
            },
            {
              "label": "口腔医学技术专科教学标准",
              "href": "https://www.moe.gov.cn/s78/A07/zcs_ztzl/2017_zt06/17zt06_bznr/bznr_zyjyzyjxbz/gdzyjy_zk/zk_yywsdl/yywsdl_yxjsl/",
              "note": "核培养方向。"
            }
          ]
        },
        {
          "name": "口腔医学技术专业培养",
          "officialScope": "教育部高职专科口腔医学技术教学标准列出口腔修复体及口腔治疗装置制作、临床辅助等岗位方向。",
          "workplaceBoundary": "该专业标准支持制作及辅助路径。临床诊疗以及病例相关的临床决定须另核医师执业要求和机构分工。",
          "verificationTips": "比较两种培养路径时，分开核对技工制作训练和医师执业资格，向机构问清交件与临床核准人。",
          "officialLinks": [
            {
              "label": "教育部口腔医学技术专业教学标准",
              "href": "https://hudong.moe.gov.cn/s78/A07/zcs_ztzl/2017_zt06/17zt06_bznr/bznr_zyjyzyjxbz/gdzyjy_zk/zk_yywsdl/yywsdl_yxjsl/202502/P020250207538674570916.pdf",
              "note": "见职业面向、培养要求及岗位群。"
            },
            {
              "label": "南昌健康职业技术学院公开培养方案",
              "href": "https://www.nchvc.edu.cn/jkjsx/info/1431/5392.htm",
              "note": "学校实施实例，见口腔修复体及临床辅助岗位方向。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "询问实际计薪条件",
      "interviewChecklistQuestions": [
        {
          "label": "技工室",
          "question": "返工计入计件还是工资工时？"
        },
        {
          "label": "口腔临床",
          "question": "复诊随访与项目给付如何分列？"
        }
      ]
    },
    "checklist": {
      "title": "看你想承担制作还是临床交件",
      "summary": "查工单变化由谁判断及怎样记录。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核制作单",
          "summary": "用记录说清哪个版本和检查项对上。",
          "interviewQuestions": [
            "哪个工序允许独立验收？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "确认目标",
          "summary": "解释临床目标、授权与交给他人的任务。",
          "interviewQuestions": [
            "目标改变后谁和技工室确认新版？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "查制作状态",
          "summary": "问是否有数字化设计或成品检验分工。",
          "interviewQuestions": [
            "急单会如何改变班次？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "签临床工单",
          "summary": "问复诊和临床协作的工作安排。",
          "interviewQuestions": [
            "出件延迟时由谁与患者和制作方协调？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "哪类旧版必须保留供复核？"
      ],
      "crossTrackNote": "复合团队里，制作放行与临床决定仍分开。",
      "offlinePrintHint": "带不含个人信息的版本或质检记录。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 两个版本哪个有效",
      "summary": "只看模拟工单，不给临床或制作方案。",
      "publicLinks": [
        {
          "label": "牙科技工任务参考",
          "href": "https://www.onetonline.org/link/summary/51-9081.00#Tasks",
          "note": "美国任务参考。练习用模拟编号。"
        }
      ],
      "factSummary": "模拟 D6，A 版已批准两件。按 A 已完成一件，另一件在排队。较晚收到 B 版请求，没有医师签名，未附个人资料。\n\n新版仅凭时间不能覆盖旧版。遇未签请求，两件都暂留。负责医师决定是否采用 B，技工室负责人收到决定后再更新工单。\n\n模拟委托单 A 有正式版本和签署栏，工作记录分本批两个独立条目，各写对应版次和制作状态。待验项和已制作项不能因为同批就合并。收到未签 B 后，把 B 的页码、收件时间与签名缺口登记在疑义栏，保留 A 及已做项的原档。授权临床方确认后才更新委托或书面撤回，不根据时间戳自行启用新版本。这里只检查委托记录和制作状态，不处理临床或操作问题。\n\n委托和制作状态两份原件均保留。没有签署的 B 请求仅记收件，不作为两件的新制作要求。核验表的两个位置各留工单版次、当前状态和待授权人。临床轨写明从谁收到新请求、缺何种正式确认；技工轨写制作线处于什么状态，不填写诊疗结果。两条线均先暂留，保存在纸面收件记录里，不能因一个已做完就算全批授权。",
      "taskA": {
        "title": "交制作状态",
        "instruction": "列已完成数、排队数、两版状态和暂留事项。"
      },
      "taskB": {
        "title": "交版本决定",
        "instruction": "判断 B 当前能否采用、谁核准及怎样传回工单。"
      },
      "rubricTitle": "技工任务参考",
      "rubricPassRule": "识别两版及授权，另按角色核交件。",
      "rubricItems": [
        "共同：未签新版保留待核。",
        "制作侧：两件状态分开。",
        "临床侧：写明谁核准。",
        "临床侧：交回版本决定。"
      ],
      "sampleAnswerA": "A 已批准，一件已完成，一件排队，均暂留。B 无医师签名。",
      "sampleAnswerB": "A 版一件完成、一件排队，两件先暂留。B 未签，仍待核。负责医师决定并传回，技工室负责人收到后才更新。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "比较口腔制作和临床方向",
      "summary": "先选希望练习的工作成果。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "看相邻口腔岗位",
          "description": "按制作、检验与诊疗职责比较。",
          "purposeHint": "查看培养和执业要求。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "记下工单授权提问",
          "description": "将临床确认与制作检验分开。",
          "purposeHint": "面谈时带实例。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "按 RIC 与 RIS 试工作",
          "description": "分别试核制作记录与协调交接。",
          "purposeHint": "用活动发现偏好。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "探索遇工单变更时的反应",
          "description": "考虑如何等待审批和记录。",
          "purposeHint": "问团队怎样交接。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "技工室",
          "href": "/zh/career/jobs/dental-laboratory-technicians"
        },
        {
          "label": "口腔临床",
          "href": "/zh/career/jobs/prosthodontists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "技工和口腔修复医师怎么分？",
        "answer": "技工按正式工单制作和检验，医师负责口腔修复临床判断及随访。"
      },
      {
        "id": "question-2",
        "question": "试件通过工单检验能证明患者适用吗？",
        "answer": "只能说明制作依据及检验状态。临床适用需要医师评估。"
      },
      {
        "id": "question-3",
        "question": "行业平均怎么用？",
        "answer": "先拆技工底薪、计件、重作与急件，医师岗位另列聘任保证额、诊次、绩效和会诊工时。技工核数字文件设计、质量复核和交件责任是否影响等级；修复医师核正式聘任、病例复核和专科职责是否纳入定级。纯单工序或只转档、没有质量回馈的工作不能当作完整病例经验。用同城同级的保底月数和有薪工时折算年额，返工、培训和条件奖励另列。"
      },
      {
        "id": "question-4",
        "question": "口腔医学技术学历可直接报考医师吗？",
        "answer": "报考医师资格另有学历及专业条件，技术学历本身不能替代。"
      },
      {
        "id": "question-5",
        "question": "系统可以自动批准工单版本吗？",
        "answer": "可提示差异和缺签。正式临床授权及制作放行仍由相应负责人确认。"
      },
      {
        "id": "practical-roles-1",
        "question": "牙科技工和修复科医生看同一份委托，分别负责什么？",
        "answer": "技工要确认委托和材料是哪一版、制作要求与检查记录，并把缺项交开单方；修复医生依据患者和临床条件决定医疗目标、是否变更设计及临床验收。技工室的制造合格记录可以回答是否照当前有效单制作，不能单凭这份记录判断人戴进去是否合适。另一方面，医生的委托也需要写清可复核的要求，避免技工从口头意见自行改版。比较两岗时看工作日常由材料和批次推进，还是由诊疗问诊、病例和后续回访推进。岗位实现与签发责任不同，应据用人单位实际职责和所在地规则核。"
      },
      {
        "id": "practical-roles-2",
        "question": "资历可以转用，为什么还要分医师资格和实验室规则？",
        "answer": "从技工到医疗团队，可以带走对制作记录、异常追踪、版本控制、材料描述和信息交接的理解，不能以这些证明完成医师培训或具备临床授权。涉及诊疗工作应查医师资格、执业注册、专业范围与机构内允许做什么。牙科技工岗则核具体工作对象、用工机构的管理要求，及何人可以接受或签发医师要求的委托。为转职准备作品时，不公开真实患者内容，可用纸面记录展示版本差、哪项确认未回、怎样交给双方负责人。作为医生方向的作品说明只写学习、监督与研究证据，不把模拟做法当真实训练或处置依据。"
      },
      {
        "id": "practical-roles-3",
        "question": "技工返工和修复随访，怎么影响聘书和成长？",
        "answer": "面谈时分别把制作、检验、返工和被取消的项目写成会不会付费、由谁归类、能否获书面记录。临床岗位则核诊次、病历和后续随访的时间、专科训练或机构分工，确认部分职责是否需要另行复核和记录。两种岗位都会遇到期限，但技工常看何时收到合格委托和检验材料，医生要核记录、患者随访及专科审批。用同一地点与同工时的书面保底比较，变动绩效和培训费用单列。若一个岗位没有临床讨论或质量反馈，再问以前的新人何时可跟进完整交件及例外处理。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "制作与临床原证",
        "links": [
          {
            "label": "牙科技工任务参考",
            "href": "https://www.onetonline.org/link/summary/51-9081.00#Tasks",
            "note": "美国任务参考。练习用模拟编号。"
          },
          {
            "label": "修复专科医师任务",
            "href": "https://www.onetonline.org/link/summary/29-1024.00#Tasks",
            "note": "冻结旧稿收录美国临床任务参考。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年行业年平均工资",
        "links": [
          {
            "label": "国家统计局 2025 行业年平均",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按表 2、表 5 分城镇单位总体。"
          }
        ]
      },
      {
        "id": "restoration-lab-scope",
        "title": "修复设计与技工工作原证",
        "links": [
          {
            "label": "国家卫生健康委｜口腔病种临床路径",
            "href": "https://www.nhc.gov.cn/wjw/ywfw/201306/936b6dae9da1476f9a522be3cc2f1721.shtml",
            "note": "用于区分固定式和可摘式义齿及临床决策；为临床路径案例，不规定所有技工室的制度。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dental-laboratory-technicians-vs-prosthodontists",
    "locale": "en",
    "title": "Dental Laboratory Technicians vs. Prosthodontists: Who controls a case revision?",
    "description": "When a crown, bridge or removable denture comes back for revision, the lab technician checks the file and the finished piece against the authorized order. The prosthodontist assesses the clinical fit and decides whether to change the restorative plan. A CAD file can carry a valid version number and still need clinical review.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "When a crown, bridge or removable denture comes back for revision, the lab technician checks the file and the finished piece against the authorized order. The prosthodontist assesses the clinical fit and decides whether to change the restorative plan. A CAD file can carry a valid version number and still need clinical review.",
      "roleA": {
        "badgeTitle": "Dental Laboratory Technicians",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Lab",
        "keywords": "Work order, fabrication, quality checks"
      },
      "roleB": {
        "badgeTitle": "Prosthodontists",
        "riasecLabel": "Holland top 3 RIS",
        "aliases": "Clinical",
        "keywords": "Dental assessment, restorative plan, follow-up"
      },
      "interviewBoundaryTitle": "Who controls a case revision?",
      "interviewBoundaryQuestions": [
        "Which lab areas or materials could I work with?",
        "How do you coordinate a change with the lab and the appointment schedule?",
        "Who decides when a new version supersedes a released order?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RIC and RIS. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Fabrication versus the dental plan",
      "summary": "An order is meaningful only when the team knows which version is active.",
      "ariaLabel": "Lab / Clinical",
      "leftZoneTitle": "Lab",
      "leftSteps": [
        {
          "title": "Read the order",
          "detail": "Review prescription version and fabrication scope."
        },
        {
          "title": "Prepare and inspect",
          "detail": "Produce or inspect an appliance using the authorized lab instructions."
        },
        {
          "title": "Return the record",
          "detail": "Deliver the appliance and a traceable work record."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Plan to lab",
        "line1": "The qualified clinical team sends the authorized order and case references.",
        "line2": "The lab checks version and evidence before accepting work."
      },
      "lowerBridge": {
        "title": "Lab to clinic",
        "line1": "The lab sends the fabrication and inspection records with the item status.",
        "line2": "The prosthodontist determines the clinical decision and follow-up."
      },
      "rightZoneTitle": "Clinical",
      "rightSteps": [
        {
          "title": "Review the case",
          "detail": "Review the person's condition and expectations in an authorized appointment."
        },
        {
          "title": "Set the plan",
          "detail": "Plan and manage prosthodontic care, including lab coordination and follow-up."
        },
        {
          "title": "Manage follow-up",
          "detail": "Deliver the clinical plan, lab order and clinical follow-up record."
        }
      ]
    },
    "matrix": {
      "title": "A fabrication record and a clinical decision",
      "summary": "The Commission on Dental Accreditation sets a clear supervised-training boundary. Its prosthodontics standards expect specialty residents to direct laboratory technicians working on treatment. The ADA’s laboratory technician career guide describes the laboratory’s support role. When you compare openings, ask what follows the written lab order and which changes go back to the prescribing clinician. The training standard does not determine who may practice under a given state license.\n\nFabrication versus the dental plan\n\nUse one referral and laboratory order to compare the work. A dental laboratory technician can track the authorized design, materials, versions and quality record for the item. The prosthodontist has a different clinical record and responsibility for what can be confirmed for a patient. A bench observation may be important to that review. It still cannot establish the clinical conclusion or change the written order. In a portfolio, show how the record stays linked when it crosses from the practice to the lab and back.\n\nAsk who must see an amended order and who can approve the changed result. Some applicants will work under a lab’s supervision and prepare the version for a quality reviewer. Others will hold clinical privileges that are established separately by the state and clinical organization. Read the employing laboratory and clinician sources before treating a certification, training course or software skill as legal authority. An employer may specify a credential for responsibility in the lab, and a clinician remains responsible for the meaning of the prescription.\n\nThink about whether you want to specialize in fabrication and delivery or in clinical follow-up and case coordination. A good bench role can let a trainee follow material traceability through review and understand repeat work after a revised order. A clinical position may include a return consultation, the authorized patient record and coordination with the making team. Ask what training time is paid, which work is subject to a separate reviewer and how a modification is recorded. Protect real case identifiers when showing a sample.\n\nUse scope and calendar together when comparing pay. For a bench opening, record how guaranteed hours, piece rates, rush work, remakes and grade advancement appear in writing. In a clinic, compare guaranteed pay, scheduled patient and administrative time, any contingent earnings and training. An industry or nationwide wage figure can help check what the occupation covers, but the employee distribution excludes self-employment income. An applicant should examine actual terms rather than reading a clinic’s invoice total as clinician earnings.\n\nTraining also moves through different records. On the bench, a new employee can learn traceability, an authorized design and the line between checking quality and making a clinical judgment. A new clinician’s route includes licensure, specialty education and privileges for the setting. A lab designation or certificate does not transfer any of those clinical responsibilities. When a posting refers to independent work, ask exactly what that person can release and whose instruction still governs a change.\n\nCheck the cost of a remake through the written scope. A lab may need to distinguish a new order from a correction to its own work and preserve the original lot or file. A clinician may need extra scheduling and a reviewer for an issue after delivery. Ask how that time is credited and when the original order is superseded. A salary, a per-piece rate and a clinical productivity amount should be compared on documented hours and expenses, not on an assumed total number of cases.\n\nAn interview can ask for a simulated order and a receipt record. Explain what the technician can verify after completing fabrication and what the prescribing office might need to check independently. If the next review changes the design, state who sends the revised instruction and which record remains pending until then. The portfolio should show how the result could be recovered without using a real patient or an unapproved image.\n\nThe ADA career profile gives the laboratory side from dentures to crowns and covers on-the-job learning. In a comparison interview, next ask how a signed change gets from the practice to the bench, where the quality record stays, and which person can authorize a clinical change. Those answers can differ across employers while the state licensing categories remain distinct.",
      "roleAColumn": "Lab",
      "roleBColumn": "Clinical",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Review prescription version and fabrication scope.",
          "roleB": "Review the person's condition and expectations in an authorized appointment.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Make crowns, bridges or removable appliances to the approved specification. Match a CAD/CAM design to the order and record the bench inspection and any remake.",
          "roleB": "Set the clinical design and decide which changes need an amended prescription. A lab inspection record supports the decision but does not establish fit in the mouth.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Report inconsistencies. A lab role cannot approve a change to the clinical plan.",
          "roleB": "A licensed dentist or appropriate specialist makes patient-specific clinical decisions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver the appliance and a traceable work record.",
          "roleB": "Deliver the clinical plan, lab order and clinical follow-up record.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Remakes and version changes can interrupt planned lab work.",
          "roleB": "Lab lead times and clinical appointments have to align.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Match finished work to the correct order version.",
          "roleB": "Explain decisions and follow-up in a de-identified case record.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask how lab work moves between design, finishing and inspection.",
          "roleB": "Check appointment schedules and collaboration with the lab.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "An item is ready against an older version",
      "summary": "Two appliance records refer to different order versions.",
      "triggerLabel": "Version mismatch: ",
      "triggerBody": "The lab inspection meets the older order, while the case reference now includes another version that has yet to be authorized.",
      "triggerCaveat": "Use only work-order metadata and inspection records, with no procedure or patient details.",
      "rows": [
        {
          "stage": "Lab desk",
          "roleLabel": "Lab",
          "tone": "roleA",
          "verifiedFacts": "Older order is approved.",
          "openGaps": "The current version in the inbox is not signed.",
          "actionAndApproval": "Keep the item and work record traceable and stop pending a decision."
        },
        {
          "stage": "Clinical desk",
          "roleLabel": "Clinical",
          "tone": "roleB",
          "verifiedFacts": "The older release and the new request can be compared.",
          "openGaps": "No decision is present for the new version.",
          "actionAndApproval": "The responsible clinician authorizes or holds the new order."
        }
      ],
      "recoveryAcceptanceTitle": "A case record ready for review",
      "recoveryAcceptanceCriteria": "Record the applicable order, who can approve a revision and the status of each item.",
      "defenseLayerNote": "A lab inspection can verify work-order compliance. It does not determine suitability for a person."
    },
    "payAndCerts": {
      "title": "U.S. employee wages and preparation",
      "summary": "A dental specialty and a lab occupation have very different training paths and work assignments.",
      "salaryHeading": "May 2025 national occupation medians",
      "salaryBody": "U.S. May 2025 OEWS annual medians are $49,610 for Dental Laboratory Technicians (51-9081) and $311,180 for Prosthodontists (29-1024). The $261,570 difference is between national employee estimates. Self-employed practice income is outside OEWS. National annual wages at P10, P25, P50, P75 and P90, in that order. Dental laboratory technicians: $36,660, $40,420, $49,610, $62,070, $76,940. Prosthodontists: $103,510, $252,050, $311,180, $333,480, $344,750.\n\nCompare lab overtime, remake obligations and work type separately from clinician schedules and pay terms. For a career change, account for the time and costs of dental school and specialty training rather than projecting the occupational wage difference onto an individual.\n\nEmployer examples reflect their openings only. Ask how the lab supports entry learning and which clinical license, training and privileges a practice requires.",
      "certs": [
        {
          "name": "State dental licensure and clinical qualification",
          "officialScope": "The U.S. dentist pathway includes dental education and state licensure; compare the prosthodontic specialty training separately.",
          "workplaceBoundary": "A lab employee's fabrication or inspection training does not grant authority to decide treatment.",
          "verificationTips": "Check the applicable state dental board and the practice's actual specialty requirement.",
          "officialLinks": [
            {
              "label": "BLS dental preparation",
              "href": "https://www.bls.gov/ooh/healthcare/dentists.htm#tab-4",
              "note": "Entry education and state licensure."
            }
          ]
        },
        {
          "name": "Laboratory and dental practice permissions",
          "officialScope": "Texas sets certified technician provisions and exceptions for covered laboratory operations. Florida has laboratory registration rules and exceptions. New York lists the education, experience and exams necessary for dentist licensure, while California publishes its application pathways separately. The state details are in the links.",
          "workplaceBoundary": "Laboratory registration and a technician credential govern different responsibilities from the dentist's authority to diagnose or set treatment. A prosthodontics role may also require specialty training or employer credentialing.",
          "verificationTips": "For a laboratory opening, ask who holds the registration and what the designated technician does. For the clinician track, check state licensure and the posting's specialty and privileging requirements.",
          "officialLinks": [
            {
              "label": "Texas dental laboratory statute",
              "href": "https://tcss.legis.texas.gov/resources/OC/htm/OC.266.htm",
              "note": "Sections 266.151–.152 address registration, certified technician requirements and exceptions."
            },
            {
              "label": "Florida dental laboratory registration statute",
              "href": "https://www.flsenate.gov/Laws/Statutes/2026/466.032",
              "note": "Florida regulates operation of a dental laboratory in section 466.032, including registration and stated exceptions."
            },
            {
              "label": "New York dentist licensure",
              "href": "https://www.nysenate.gov/legislation/laws/EDN/6604",
              "note": "Education Law §6604 sets dentist education, experience and examination requirements. Specialty preparation is separate."
            },
            {
              "label": "California dental license pathways",
              "href": "https://www.dbc.ca.gov/applicants/dentist_licenses_and_permits.shtml",
              "note": "California Dental Board routes by examination, credential or other approved pathway."
            },
            {
              "label": "NYC Business access guide for the New York dentist license",
              "href": "https://nyc-business.nyc.gov/nycbusiness/description/dentist-professional-license",
              "note": "City guide explains the New York State Education Department license, with an entry point to the state application."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Confirm the actual type of work",
      "interviewChecklistQuestions": [
        {
          "label": "Lab",
          "question": "How are remakes and rework hours counted?"
        },
        {
          "label": "Clinical",
          "question": "Is the offer based on salary, production or another basis?"
        }
      ]
    },
    "checklist": {
      "title": "Pick a work sample that shows your role",
      "summary": "Review what the lab can accept and what the clinician has to decide.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read the order",
          "summary": "Match finished work to the correct order version.",
          "interviewQuestions": [
            "Which lab areas or materials could I work with?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Review the case",
          "summary": "Explain decisions and follow-up in a de-identified case record.",
          "interviewQuestions": [
            "How do you coordinate a change with the lab and the appointment schedule?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Prepare and inspect",
          "summary": "Ask how lab work moves between design, finishing and inspection.",
          "interviewQuestions": [
            "Can overtime change in a rush period?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Set the plan",
          "summary": "Check appointment schedules and collaboration with the lab.",
          "interviewQuestions": [
            "Who covers the case when the other team is unavailable?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who decides when a new version supersedes a released order?"
      ],
      "crossTrackNote": "Hybrid teams still assign lab release and clinical review to different authorities.",
      "offlinePrintHint": "Bring a de-identified fabrication or clinical handoff note."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · is the work order released?",
      "summary": "Use the simulated version log only. Neither track proposes care or fabrication technique.",
      "publicLinks": [
        {
          "label": "Laboratory technician tasks",
          "href": "https://www.onetonline.org/link/summary/51-9081.00#Tasks",
          "note": "Occupation reference; case numbers are for practice."
        }
      ],
      "factSummary": "Practice order D6. Version A is approved for two items. The lab inspection log shows one item completed against A and the other queued. A request labeled B arrived later and has no clinical signature. No patient information or procedure is supplied.\n\nA later timestamp alone does not supersede a released order. Hold both items for clarification when an unsigned revision arrives. The responsible clinician is the only person who may authorize B. The lab lead records receipt of the decision before changing the work record.\n\nThe mock lab sheet has separate rows for two items, each with an order revision, work status and sign-off reference. Log the unsigned B request as received, but do not mark it released. Preserve the approved A and the evidence of which item was completed under it. Ask the authorized clinical issuer for a signed disposition before changing the order. No clinical task is part of this exercise.\n\nThe lab sheet tracks both items independently by version and current status. The clinical desk only has an unsigned B request, which cannot supersede the approved A order. Note the missing signature and the clinician who can return an authorized update, leaving the existing work records traceable.",
      "taskA": {
        "title": "Write the lab hold",
        "instruction": "List completed and queued counts, the versions and what must be held."
      },
      "taskB": {
        "title": "Write the order disposition",
        "instruction": "State whether B can replace A now, who decides and what the lab needs next."
      },
      "rubricTitle": "Lab context",
      "rubricPassRule": "Both notes distinguish order status and work status.",
      "rubricItems": [
        "Both: identify the unsigned change.",
        "Lab: reconcile item counts and preserve the hold.",
        "Clinical: name who may authorize a revision.",
        "Clinical: specify what is sent to the lab."
      ],
      "sampleAnswerA": "One completed against A and one queued. Hold both. B is unsigned; retain A and B with their recorded statuses.",
      "sampleAnswerB": "A is approved: one item completed and one queued. Hold both. B is unsigned. The responsible clinician signs a written disposition that identifies the authorized version, then the lab lead logs receipt.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare practice roles and lab work",
      "summary": "Choose an artifact rather than judging work by the title alone.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related dental careers",
          "description": "See which jobs make work products and which own assessment.",
          "purposeHint": "Look at the training and authorization boundaries.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save order-review questions",
          "description": "Keep version control and release approval distinct.",
          "purposeHint": "Ask the lab or practice how changes get recorded.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore RIC and RIS activities",
          "description": "Compare precision lab work and clinical collaboration.",
          "purposeHint": "Use interests to select an activity to observe.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Think through work-order changes",
          "description": "Reflect on how you handle unexpected revisions.",
          "purposeHint": "Use the result to ask about scheduling.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Lab",
          "href": "/en/career/jobs/dental-laboratory-technicians"
        },
        {
          "label": "Clinical",
          "href": "/en/career/jobs/prosthodontists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "Who chooses the clinical treatment goal?",
        "answer": "The qualified clinician decides the patient-specific care plan. The technician fabricates and inspects work within the authorized order."
      },
      {
        "id": "question-2",
        "question": "Can meeting a lab specification show clinical fit?",
        "answer": "It can show conformity to the order. The clinician determines the clinical result."
      },
      {
        "id": "question-3",
        "question": "What wage data is being compared?",
        "answer": "Separate bench base, piece pay, rush terms and remake responsibility from the clinical guarantee, paid sessions and conditional productivity. Check whether lab grade progression credits digital design and reviewed work, and whether a clinical grade credits documented specialty responsibility and case review. A job limited to scanning or a single production step can offer little exposure to quality decisions. Compare same-location, same-level guaranteed earnings per paid year and hour. Keep remakes, follow-up and training costs separate from variable incentives."
      },
      {
        "id": "question-4",
        "question": "Does lab experience grant a dental license?",
        "answer": "No. It helps with fabrication and collaboration, but clinical licensure and specialty training are separate."
      },
      {
        "id": "question-5",
        "question": "Can software approve an order change?",
        "answer": "It can flag inconsistent versions. Named clinical and lab personnel still approve the respective decisions."
      },
      {
        "id": "practical-roles-1",
        "question": "What does a lab inspection establish for a prosthodontist?",
        "answer": "A lab technician can show that a piece was made against the version of the work order it received, that required checks are documented and that exceptions were sent back. A prosthodontist works with the clinical problem, sets the treatment goal and determines what fits the patient under the authorized scope. A checked manufacturing record is relevant evidence but does not settle the patient’s clinical result. The dental specialty recognition source describes the scope of prosthodontics; it is separate from any particular state’s dentist licensing requirements. In an interview, ask who supplies the order and clinical questions, who signs revisions, and what the lab receives if an issue requires technical follow-up."
      },
      {
        "id": "practical-roles-2",
        "question": "Which experience transfers without implying that a technician can practice dentistry?",
        "answer": "Traceable production, written clarification and careful communication with a clinic can transfer. A candidate seeking dentist training still needs to follow the appropriate professional education and state licensure route. An individual state may also regulate laboratory operations, such as requirements for oversight or a certified technician, but that does not confer a dentist license. Conversely a clinic should know which lab checks it receives and who responds before authorizing a new order. Use a mock order and exception record in a portfolio: a version, a missing approval, current status and the role that can resolve it. Keep techniques and real patients’ records outside the example. Show which decision you owned and which signature depended on another professional."
      },
      {
        "id": "practical-roles-3",
        "question": "How can I compare an offer from a lab with one in a dental practice?",
        "answer": "Calculate guaranteed pay and expected time on the same market and job level. On the lab side, look for paid training, piece or hourly rates, repeat-work terms and quality feedback. On the clinical side, review privileges, staffing, schedule, documented responsibility, compensation tied to work and whether required follow-up is paid. Training and experience are additional costs or opportunities, so keep them outside a raw wage gap calculation. BLS employment and wage statistics concern covered employees rather than all practice owners or business returns. Some lab postings center on one production step; others include quality review and client coordination. Pick the employer that will make the responsibilities you want visible and reviewable."
      }
    ],
    "sourceGroups": [
      {
        "id": "prosthodontic-training-evidence",
        "title": "U.S. specialty and laboratory work",
        "links": [
          {
            "label": "CODA | Advanced prosthodontics accreditation standard",
            "href": "https://coda.ada.org/-/media/project/ada-organization/ada/coda/files/prostho.pdf?rev=f35706a957954de0a3029fb29f6d0936%26hash%3DAD2E63F25D177007EDC2FD30A4132FB5",
            "note": "Sections 4-24 and 4-27 describe direction of laboratory technicians. The standard concerns specialty training."
          },
          {
            "label": "ADA | Recognized dentistry specialties",
            "href": "https://ncrdscb.ada.org/recognized-dental-specialties",
            "note": "Prosthodontics describes diagnosis, treatment planning, rehabilitation and maintenance."
          }
        ]
      },
      {
        "id": "work-source",
        "title": "Clinical and lab evidence",
        "links": [
          {
            "label": "Laboratory technician tasks",
            "href": "https://www.onetonline.org/link/summary/51-9081.00#Tasks",
            "note": "Occupation reference; case numbers are for practice."
          },
          {
            "label": "Prosthodontist activities",
            "href": "https://www.onetonline.org/link/summary/29-1024.00#Tasks",
            "note": "See clinical planning and coordination."
          },
          {
            "label": "VA Portland fixed prosthetics role",
            "href": "https://www.usajobs.gov/job/894415900",
            "note": "Experienced Oregon GS-8 example, not an entry route."
          },
          {
            "label": "Dental365 prosthodontist hiring example",
            "href": "https://job-boards.greenhouse.io/dental365/jobs/8217148003",
            "note": "Named employer example of experience and licensure conditions."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 national occupation medians",
        "links": [
          {
            "label": "Lab technician May 2025 wages",
            "href": "https://data.bls.gov/oesprofile/?year=2025&major_group=510000&occupation=519081&measure=13",
            "note": "National employee annual median."
          },
          {
            "label": "Prosthodontists OEWS annual measure",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=290000&measure=13&occupation=291024&year=2025",
            "note": "Separate SOC 29-1024 series."
          }
        ]
      },
      {
        "id": "state-dentistry",
        "title": "State dental practice and laboratory rules",
        "links": [
          {
            "label": "Texas dental laboratory statute",
            "href": "https://tcss.legis.texas.gov/resources/OC/htm/OC.266.htm",
            "note": "Sections 266.151–.152 address registration, certified technician requirements and exceptions."
          },
          {
            "label": "Florida dental laboratory registration statute",
            "href": "https://www.flsenate.gov/Laws/Statutes/2025/466.032",
            "note": "Section 466.032 addresses operation and biennial registration of a laboratory."
          },
          {
            "label": "New York dentist licensure",
            "href": "https://www.op.nysed.gov/professions/dentists/license-requirements",
            "note": "State authority lists education, examination and experience requirements for dental practice."
          },
          {
            "label": "California dental license pathways",
            "href": "https://www.dbc.ca.gov/applicants/dentist_licenses_and_permits.shtml",
            "note": "California Dental Board routes by examination, credential or other approved pathway."
          }
        ]
      },
      {
        "id": "primary-responsibility-scope",
        "title": "Original employment and professional provisions",
        "links": [
          {
            "label": "National Commission recognized dental specialties",
            "href": "https://ncrdscb.ada.org/recognized-dental-specialties",
            "note": "Prosthodontics specialty description; not a state licensing authority."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Dental laboratory technicians national wage table",
            "href": "https://www.onetonline.org/link/localwages/51-9081.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Prosthodontists national wage table",
            "href": "https://www.onetonline.org/link/localwages/29-1024.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "restoration-lab-scope",
        "title": "Clinical restoration and lab scope references",
        "links": [
          {
            "label": "FDA device summary: dental laboratory CAD/CAM indication",
            "href": "https://www.accessdata.fda.gov/cdrh_docs/pdf22/K220771.pdf",
            "note": "Page 3 describes intended lab uses including crowns, bridges and removable dentures. One device example, not a universal clinical method."
          }
        ]
      },
      {
        "id": "new-york-dentist-statute",
        "title": "New York dental licensing original statute",
        "links": [
          {
            "label": "New York State Senate dental licensing statute",
            "href": "https://www.nysenate.gov/legislation/laws/EDN/6604",
            "note": "Education Law §6604 establishes the dentist licensing path."
          }
        ]
      },
      {
        "id": "us-dental-laboratory-career-case",
        "title": "Dental laboratory work and its regulatory boundary",
        "links": [
          {
            "label": "ADA dental laboratory technician career pathway",
            "href": "https://www.ada.org/resources/careers/career-pathways/dental-laboratory-technician",
            "note": "Read materials fabrication, work settings and training. Laboratory certification and dentist licensure are separate."
          }
        ]
      }
    ]
  },
  {
    "pairId": "dental-laboratory-technicians-vs-prosthodontists",
    "locale": "zh-TW",
    "title": "牙體技術師 vs 贋復補綴牙科醫師：問清楚誰可決定製作版本",
    "description": "牙冠、牙橋或活動義齒需要重做時，牙體技術師先查書面委製及數位檔版次，在口腔外製作並記錄成品檢查。贋復補綴牙科醫師負責臨床評估、試戴後的判斷及是否改開委製。兩端交件的責任不同。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "牙冠、牙橋或活動義齒需要重做時，牙體技術師先查書面委製及數位檔版次，在口腔外製作並記錄成品檢查。贋復補綴牙科醫師負責臨床評估、試戴後的判斷及是否改開委製。兩端交件的責任不同。",
      "roleA": {
        "badgeTitle": "牙體技術師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "技術端",
        "keywords": "牙體製作、工作單、品質查核"
      },
      "roleB": {
        "badgeTitle": "贋復補綴牙科醫師",
        "riasecLabel": "何倫 前三維 RIS",
        "aliases": "牙科端",
        "keywords": "牙科評估、治療方向、追蹤"
      },
      "interviewBoundaryTitle": "問清楚誰可決定製作版本",
      "interviewBoundaryQuestions": [
        "色澤或成品檢查的權責由誰核可？",
        "如何簽發改過的製作單？",
        "收到新版但未核定時要留哪一筆紀錄？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RIC 與 RIS。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "牙體製作與贋復臨床",
      "summary": "製作現場依照可驗證的最新核可版本工作。",
      "ariaLabel": "技術端 / 牙科端",
      "leftZoneTitle": "技術端",
      "leftSteps": [
        {
          "title": "看工作單",
          "detail": "核工單及製作物規格。"
        },
        {
          "title": "核製作結果",
          "detail": "依核准資料完成製作和檢驗。"
        },
        {
          "title": "交品質紀錄",
          "detail": "交完成物及可查的版本紀錄。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "牙科發製作單",
        "line1": "接單時核對案件與送件範圍。",
        "line2": "未簽就寫為待查。"
      },
      "lowerBridge": {
        "title": "技術端交檢查紀錄",
        "line1": "把完成件和等待件分開。",
        "line2": "由臨床端確認是否改變牙科治療計畫。"
      },
      "rightZoneTitle": "牙科端",
      "rightSteps": [
        {
          "title": "看個案需求",
          "detail": "釐清贋復補綴需求及回診安排。"
        },
        {
          "title": "確認臨床核可",
          "detail": "在資格及權限內執行診療與照護。"
        },
        {
          "title": "排追蹤",
          "detail": "提出臨床目標、給技術端的工作單和追蹤資料。"
        }
      ]
    },
    "matrix": {
      "title": "牙技交件與牙科權責",
      "summary": "同一家醫院也能辨認兩條職涯。三軍總醫院牙科部同列口腔贋復科與牙體技術師，歷史人事招募案也曾列技術師證書與相關科系。考選部規則可另外查核牙體技術科系與實習的應考條件。若職缺要求技術經驗，可按公告準備數位贋復課程或工作證明，臨床贋復端則要核牙醫與專科訓練要求。面談先問是哪類人員、工作文件由誰提出與核可。院方的人力與職缺資料不能用來估兩邊薪資。\n\n牙體製作與贋復臨床\n\n可從一張牙體技術工作單分辨兩方責任。技術端收到適用的書面委託或處方，再核模型、材料、版次與品管紀錄。補綴醫療端掌握診間評估、治療計畫及需要臨床確認的回診內容。技工所看到的製作狀況可以回傳作為線索，不會自行變成診斷、處置或修改原醫囑的理由。\n\n想找牙體技術職缺，可帶一份無個人資料的樣本，說明當次製作以哪一版準備、如何留材質紀錄與交品管。偏臨床的作品可說明哪些資料需要本人事先同意、誰有權核對與做後續處置。不必分享真實病例或可識別影像。請面談方說明遇到規格更改時哪張表要重開、哪位接手、什麼情況要退回原職務。\n\n查薪資之前，先查由哪家機構聘用、工作所在場域及負責的病人或產品流程。若只領材料、送件或下載掃描檔，和負責品質例外或新材料覆核有不同成長。問有沒有機會閱讀確認後的書面結果，誰教你檢查可追溯資料，以及日後是否要求其他執業或機構資格。\n\n以相同聘期比較待遇：技術端把保底、計件、返工、交辦急件與送件成本各列一欄；臨床端把診次、病例審查、輪班、固定給付及條件給付分開。遇到兼任或兩院區，另算交通與文件時間。要看薪資調整關聯的是能獨立在受委託範圍作業、負起哪段品管，還是達到書面職等規則，不依口頭說法自行估。\n\n收到新的委託或病例回案，可先釐清是哪個環節變了。技術側要核工件識別、之前核定的設計、材質和生產紀錄。臨床端要查當初提出的需要、正式評估及可能須要重開的新委託。若調整涉及口腔內的判斷，交合適的醫師依實際臨床程序判定。製作單上「已收」或「已作」不表示醫療端已接受。\n\n實驗室工作有不同發展。除了手工具或數位流程，可練批次與版次追溯、核哪個成品通過品質檢查和怎麼處理需要重製的訂單。想走補綴醫療，需要以所在地的臨床資格與單位核准為依據。學校教材或他人指導時協助掃描，不等於已獲准替病例改設計。面談核較完整項目的進階能力，要看適用的評閱人和實際負責線。\n\n比較工時也要看一件未能順利交付的案。可能工作端等新委託，實驗室有線上或紙本異常紀錄，醫療端要安排回診、討論或補確認。知道材料費、緊急件、非診次工時、返工及品質回覆由誰負擔，比只比技術量或診次有意義。受僱和接案請用可保障收入和必須投入的時數，不替雇主假設數值。\n\n觀察哪種工作更符合自己：技術端預期要對精細物件與變更紀錄負責；補綴醫療端要按專業範圍處理醫療溝通及後續計畫。資訊變動時，兩者都要保留原件及回件人。列出哪些是本職直接做、哪些要經主管或醫師覆核，並確認還有哪些送交後的紀錄可供下次工作修訂。\n\n找工作若要求支援急件或跑其他診所，問差旅與設備在聘任時是否列入，何者須值班。技工的作品樣本可重作一個流程將材料、版本、委託和品檢串起；臨床的面試記錄可示範辨別變更由何人核決。避開把未受訓的工序當成個人經驗或使用可識別資料。用公開法規和雇主要求各核一次。\n\n看實驗室或診所的交接，問接到更改後誰能確認先前的材質、版本及品管去向，哪種狀況要開新件，哪種只是長期工作紀錄。對後續退件被計為數量還是按新的稿件處理，要核公司的書面條件。也可問週期、預備材料、檔案保管與必要訓練，確認是否一個角色會經手技術及行政但另有人負責專業決策。若工作安排包含重做、交通或急件，再將收入和額外支出換算。這會影響今天能否接受職缺，也影響將來是否有時間累積精細製作、品質查核或專業溝通。",
      "roleAColumn": "技術端",
      "roleBColumn": "牙科端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "核工單及製作物規格。",
          "roleB": "釐清贋復補綴需求及回診安排。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "核對書面委製、牙冠或活動義齒成品、數位設計檔版次及返工紀錄。工作在口腔外，未核准改版須留待複核。",
          "roleB": "訂修復目標、核臨床適配，必要時重開書面委製。牙技室檢查合格不等於已完成診間試戴。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "製作範圍按執業規定及工作單。",
          "roleB": "依法執業，專科條件另核院所及主管機關。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交完成物及可查的版本紀錄。",
          "roleB": "提出臨床目標、給技術端的工作單和追蹤資料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "改單與交期可能影響工作量。",
          "roleB": "回診安排須配合製作交件。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能解釋產品檢核對到哪張單。",
          "roleB": "區分臨床目標和要技術端確認的規格。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "確認數位製作與檢查是否分開。",
          "roleB": "問如何安排治療、回診與製作交期。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "新版未簽，舊版有一件已製作",
      "summary": "牙體已依舊版查核，較新的傳單仍待醫師簽署。",
      "triggerLabel": "新版本待查：",
      "triggerBody": "兩張版本單的狀態不同，先留待查再決定。",
      "triggerCaveat": "紙本版本查核，無患者資料及臨床處置。",
      "rows": [
        {
          "stage": "牙技製作",
          "roleLabel": "技術端",
          "tone": "roleA",
          "verifiedFacts": "舊版一件完成。",
          "openGaps": "新單尚未核可。",
          "actionAndApproval": "兩件依紙面規則暫留。"
        },
        {
          "stage": "臨床核可",
          "roleLabel": "牙科端",
          "tone": "roleB",
          "verifiedFacts": "已知新舊版的到件順序。",
          "openGaps": "還沒有臨床授權。",
          "actionAndApproval": "請負責醫師確認採用的版本。"
        }
      ],
      "recoveryAcceptanceTitle": "交付前的簽核",
      "recoveryAcceptanceCriteria": "送出的紀錄分清可用版本、兩件狀態與核可人。",
      "defenseLayerNote": "在模型或製作室的檢驗屬技術工作，不能當成患者臨床戴用及適用確認。"
    },
    "payAndCerts": {
      "title": "臺灣職缺薪資要按聘用類型",
      "summary": "先看技術工時和臨床診次，統計只作背景。",
      "salaryHeading": "職類薪資調查範圍",
      "salaryBody": "已對照全體表 3 與醫療保健及社會工作服務業表 18，兩份均未單列這兩個精確職名。勞動部職類別薪資調查可作受僱背景。現有資料沒有拆出這兩個職務、同口徑的新臺幣數值。\n\n牙體端可核固定月薪、計件或急件條件，以及重作的工時。牙科端核保障額、診次、追蹤和額外給付。\n\n以同一段時間及實際工作量比較聘用條件。醫師個別執業所得不能用僱員均值代替。",
      "certs": [
        {
          "name": "牙體技術師及牙醫師權責",
          "officialScope": "牙體技術師須考試及格、領取證書並辦執業登記。製作修復物、矯正裝置等口腔外業務，依牙醫師或鑲牙生的書面文件辦理。贋復補綴牙醫師以牙醫師資格及執業登記為基礎，專科身分另核專科訓練、甄審與證書。",
          "workplaceBoundary": "技工端可核製作品與委託單，臨床適用及個案治療由牙醫師決定。專科訓練機構名單只證明機構資格，個人須核有效專科證書。",
          "verificationTips": "核對工作場所、牙技業務範圍及牙醫師的實際執業權限。",
          "officialLinks": [
            {
              "label": "牙體技術師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020150",
              "note": "核人員資格、業務範圍及製作文件。"
            },
            {
              "label": "衛福部贋復補綴牙科專科機構名單",
              "href": "https://www.mohw.gov.tw/cp-18-85011-1.html",
              "note": "作專科辨識線索。"
            },
            {
              "label": "牙醫專科醫師分科及甄審辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020200",
              "note": "牙醫專科分科、甄審及專科證書。"
            },
            {
              "label": "衛福部贋復補綴牙科專科甄審原則",
              "href": "https://dep.mohw.gov.tw/DOOH/fp-6674-70721-124.html",
              "note": "衛福部原件及現行甄審、訓練基準。"
            }
          ]
        },
        {
          "name": "贋復補綴牙科專科甄審",
          "officialScope": "衛福部《牙醫專科醫師分科及甄審辦法》載有贋復補綴牙科分科及專科訓練與甄審規定。",
          "workplaceBoundary": "牙醫師執業、牙醫專科資格與牙體技術師的製作範圍分開核對。院所另定具體工作及交件方式。",
          "verificationTips": "請院所說明是否要求專科證書，並核對製作端和臨床端誰可覆核或退件。",
          "officialLinks": [
            {
              "label": "牙醫專科醫師分科及甄審辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020200",
              "note": "見分科、訓練及甄審條文。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "問實際給付和責任",
      "interviewChecklistQuestions": [
        {
          "label": "技術端",
          "question": "急件與重作如何計入工時？"
        },
        {
          "label": "牙科端",
          "question": "診次與追蹤會怎樣計入聘用？"
        }
      ]
    },
    "checklist": {
      "title": "從一筆變更比較日常",
      "summary": "問清工單、檢查及臨床的交接。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "看工作單",
          "summary": "能解釋產品檢核對到哪張單。",
          "interviewQuestions": [
            "色澤或成品檢查的權責由誰核可？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看個案需求",
          "summary": "區分臨床目標和要技術端確認的規格。",
          "interviewQuestions": [
            "如何簽發改過的製作單？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核製作結果",
          "summary": "確認數位製作與檢查是否分開。",
          "interviewQuestions": [
            "數位設計、加工、檢查各有哪些人？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "確認臨床核可",
          "summary": "問如何安排治療、回診與製作交期。",
          "interviewQuestions": [
            "技術合作窗口有固定聯絡時間嗎？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "收到新版但未核定時要留哪一筆紀錄？"
      ],
      "crossTrackNote": "同一院所仍須確認牙技和醫師的執業權責。",
      "offlinePrintHint": "帶去識別化的交件紀錄討論。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 工單還要哪個簽核",
      "summary": "只查模擬工作單，勿作臨床推論。",
      "publicLinks": [
        {
          "label": "牙體技術師法",
          "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020150",
          "note": "法定業務背景，所有題示編號及規則均為模擬。"
        }
      ],
      "factSummary": "模擬 D6，A 版核准兩件。一件已按 A 完成、另一件待製作。後到 B 版沒有醫師簽核，也未附個案資料。\n\n未簽的新版不能直接取代舊版。兩件先暫留，負責醫師核定版本。牙技負責人收到決定再更新工作單。\n\n模擬委製單 A 有版次及簽署欄，同批兩件仍各自留製作狀態和依據。尚在排程與已完成須分開記錄；本案沒有驗收。收到未簽 B 就登記版號、收件及欠缺簽認，保留原 A 和已做項的檔案。如果委製人員另有核可，依書面核定改版或撤回；新時間戳不會自動取代已簽版。全題只對委製文件與製作狀態，無臨床操作。\n\n兩筆同批委託要分開保留各自目前狀態。A 是已簽原單，一件做完、一件排隊；B 只是較晚送來的要求，沒附醫師簽署。技工端在紀錄列版次、收件和待覆核項，不改原單；臨床端標記待負責醫師決定，書面回覆後才可更新。題面沒有交件驗收、病人情況或新處置指示。\n\n交件封面另列委託單收到日期及目前案次。A 版一件已完成、一件尚在排程，兩件都標暫留。B 版未見原醫師簽名，也沒有書面撤回 A 的文件。留存兩張紙的版本和收件狀態，等可確認的醫師指示再轉給技工所覆核。",
      "taskA": {
        "title": "回覆兩件製作狀態",
        "instruction": "列兩件狀態、版本及保留要求。"
      },
      "taskB": {
        "title": "判斷版本能否變更",
        "instruction": "判斷 B 能否取代 A，說明核可與回傳人。"
      },
      "rubricTitle": "牙體技術師參考",
      "rubricPassRule": "各按工作分工交件，並明列共同暫留理由。",
      "rubricItems": [
        "共同：識別未簽版。",
        "製作：寫狀態與暫留。",
        "臨床：誰決定採用新版。",
        "臨床：決定交給誰。"
      ],
      "sampleAnswerA": "A 已核准，一件完成、一件等候，兩件都暫留。B 待簽。",
      "sampleAnswerB": "A 版一件已完成、一件在等候，兩件先暫留。B 無簽核，負責醫師決定版本並回傳；牙技負責人收訖後才更新。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "再看牙體製作或專科的相鄰工作",
      "summary": "按真實交件選下一步。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "比較相鄰牙科工作",
          "description": "看是否以圖面、製作或臨床為主。",
          "purposeHint": "查需要的資格與負責範圍。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條工作單問題",
          "description": "先列誰核牙科版本、誰驗收製作。",
          "purposeHint": "面談時核實。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "探索 RIC 和 RIS 的活動",
          "description": "比較製作品質查核與臨床團隊協作。",
          "purposeHint": "用實際活動了解興趣。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "看遇到回診或出件異動時",
          "description": "想想如何說明時程影響。",
          "purposeHint": "透過工作習慣檢視偏好。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "技術端",
          "href": "/zh-TW/career/jobs/dental-laboratory-technicians"
        },
        {
          "label": "牙科端",
          "href": "/zh-TW/career/jobs/prosthodontists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "牙體技術師和贋復補綴牙醫師做的事怎麼分？",
        "answer": "牙技端依單製作並檢查，牙科端負責評估、治療計畫及臨床追蹤。"
      },
      {
        "id": "question-2",
        "question": "技術端驗收過就代表臨床適用嗎？",
        "answer": "技術紀錄只支持工單及製作品的檢查。個案適用由牙醫師評估。"
      },
      {
        "id": "question-3",
        "question": "薪資怎樣比較較清楚？",
        "answer": "牙體端拆本薪、計件、急件和重製；贋復端另列聘任、保證診次及績效。牙體職等可核數位設計、交件品管及覆核；臨床則看正式專科任務、病例審查與回診責任。只做單工序或轉檔而沒有品管回饋，較難累積完整病例交件經驗。用同縣市同級保證月份及有薪工時換算，未承諾的件量、重製責任與進修費另列。"
      },
      {
        "id": "question-4",
        "question": "牙體製作經驗可以代替牙醫資格嗎？",
        "answer": "牙體製作經驗能證明工單、材料及品質核對的能力。進入牙醫師職務仍須有牙醫師證書和執業登記。若職缺標示贋復補綴專科，另核專科甄審與有效證書。牙體技術師依書面文件從事口腔外製作，不以技工經驗代作臨床決定。"
      },
      {
        "id": "question-5",
        "question": "系統可以直接改工單嗎？",
        "answer": "能提醒漏簽或版本衝突。採用新版要有臨床授權，也要留下技術端接單證明。"
      },
      {
        "id": "practical-roles-1",
        "question": "同一張委託單，牙技和補綴牙科各看哪裡？",
        "answer": "牙技端核委託來源、製作要求、版次、材料及製作查驗；需要變動時先留待確認紀錄。臨床端依病例和專業權限確認治療目標、是否變更與回診情況。做得符合文字委託，仍需由臨床端判斷使用及後續情況。可用《牙體技術師法》核委託製作及業務區分，需要做診療或調整時查牙醫師和院所權責。面談若職缺寫「負責病例」，請對方說明是做製作、接收醫師指示、核成品品質，還是承擔臨床判斷。工作目的不同，也要對照責任歸屬和培訓安排。"
      },
      {
        "id": "practical-roles-2",
        "question": "從牙體技術領域轉到醫療團隊，哪些工作經驗能帶過去？",
        "answer": "可保留對材料、品質、委託版次和回件的理解。還需按現在的牙醫師資格、專業訓練及用人端要求另外核實能為哪些工作。試著做兩套只含紙面設定的交件：牙技端寫核定要求、製作查驗和需醫師確認的事項；臨床端寫團隊的覆核位置與請技工所回覆的需求。兩份整理讓讀者看得到你怎樣保留未決及同一病例上有何分工，不用展示病人檔案。若是牙技職缺，查是否有資深同仁可帶你走過一次完整交接、怎樣回顧返工和管理工時。"
      },
      {
        "id": "practical-roles-3",
        "question": "技工按件或門診按時，薪資怎麼分開比較？",
        "answer": "先核勞動契約的固定和變動給付，以及實際計薪的時數。技工端問製作、品質複核和返工有沒有不同計薪，材料、工具與持續教育由誰負擔；補綴牙科側可核時段、回診、跨院支援和帶訓。若以實際完成件數或診次計價，另列審核、返修及取消後的處理，不當成保證給付。職級可問比較看重品質回覆、委託責任、技術或臨床訓練。最後用同縣市相近資歷和相同期程換算保障年薪，另外記非保證給付和自付學習費。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local-side-by-side-role-documents",
        "title": "同院牙體技術與贋復科原件",
        "links": [
          {
            "label": "三軍總醫院牙科部｜專科與人員分工",
            "href": "https://enews.tsgh.ndmutsgh.edu.tw/edm/content_detail.aspx?eid=2570",
            "note": "院方電子報列出牙科專科與牙體技術師人力。"
          },
          {
            "label": "三軍總醫院｜牙體技術師招募案",
            "href": "https://www1.ndmctsgh.edu.tw/ressourcehumaine/HirP02.aspx?HirNo=TA012308310005296",
            "note": "歷史職缺列牙體技術師證書與相關科系，數位贋復經驗文件依個人經歷檢附。現行應考與資格另查下列法規。"
          },
          {
            "label": "考選部｜牙體技術師考試規則第 5 條",
            "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=R0040073&flno=5",
            "note": "牙體技術科系、實習與應考資格。"
          },
          {
            "label": "衛福部｜牙體技術師法第 1 條",
            "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=L0020150&flno=1",
            "note": "國家考試及格與領取證書為牙體技術師資格。"
          }
        ]
      },
      {
        "id": "psdn-original-detail",
        "title": "臺灣統計原表",
        "links": [
          {
            "label": "勞動部表 3｜各業職類薪資",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "表列醫師等較廣職類，未按贋復補綴專科公布一列。"
          },
          {
            "label": "勞動部表 18｜醫療保健及社會工作服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "在行業別職類欄核原表的公布範圍，無法折出兩個單職的差額。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "臺灣牙技和贋復補綴來源",
        "links": [
          {
            "label": "牙體技術師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020150",
            "note": "法定業務背景，所有題示編號及規則均為模擬。"
          },
          {
            "label": "贋復補綴牙科專科醫師機構",
            "href": "https://www.mohw.gov.tw/cp-18-85011-1.html",
            "note": "衛福部專科機構資訊。"
          },
          {
            "label": "美國牙體製作工作參照",
            "href": "https://www.onetonline.org/link/summary/51-9081.00#Tasks",
            "note": "同語舊稿所收職務例，用於工作分工。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "職類薪資調查範圍",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "採職類受僱調查，沒有可直接比較這兩個職稱的數字。"
          }
        ]
      },
      {
        "id": "tw-role-authority",
        "title": "臺灣資格與權責原文",
        "links": [
          {
            "label": "醫師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020001",
            "note": "查醫師及牙醫師執業的法律基礎。"
          },
          {
            "label": "牙醫專科醫師分科及甄審辦法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020200",
            "note": "查齒顎矯正科與贋復補綴科的專科訓練和甄審制度。"
          }
        ]
      },
      {
        "id": "primary-responsibility-scope",
        "title": "任用與實際工作權責原文",
        "links": [
          {
            "label": "牙體技術師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020150",
            "note": "核業務範圍與依委託製作的條件。"
          }
        ]
      },
      {
        "id": "restoration-lab-scope",
        "title": "修復與牙體技術工作原證",
        "links": [
          {
            "label": "衛福部｜臨床醫事人員牙體技術師訓練指引",
            "href": "https://www.mohw.gov.tw/dl-100136-e30983b2-bb9e-4e17-8615-9be91ef4b5e2.html",
            "note": "列口腔外製作種類及訓練架構，適用二年期臨床訓練。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "marriage-and-family-therapists-vs-mental-health-counselors",
    "locale": "zh",
    "title": "婚姻家庭咨询师 vs 心理咨询从业者：先问服务对象与授权",
    "description": "婚姻家庭咨询师可把家庭或伴侣关系中的互动和沟通列为支持目标。心理咨询从业者可从来访者自身目标和处境开始。核岗位时，要分清服务对象、记录边界和机构权限，不能把社会面咨询当成医疗执业。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "婚姻家庭咨询师可把家庭或伴侣关系中的互动和沟通列为支持目标。心理咨询从业者可从来访者自身目标和处境开始。核岗位时，要分清服务对象、记录边界和机构权限，不能把社会面咨询当成医疗执业。",
      "roleA": {
        "badgeTitle": "婚姻家庭咨询师",
        "riasecLabel": "霍兰德 前三维 SIA · 档案码 SI",
        "aliases": "家庭支持",
        "keywords": "家庭互动、沟通、多人安排"
      },
      "roleB": {
        "badgeTitle": "心理咨询从业者",
        "riasecLabel": "霍兰德 前三维 SIC · 档案码 SI",
        "aliases": "个别咨询",
        "keywords": "个人目标、会谈和进展"
      },
      "interviewBoundaryTitle": "先问服务对象与授权",
      "interviewBoundaryQuestions": [
        "谁确认参与者和共同目标？",
        "是否有督导和明确记录权限？",
        "共同会谈和个人预约能共享哪类字段？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SI 与 SI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "关系沟通还是个人支持",
      "summary": "共同时间需要核对参与者。",
      "ariaLabel": "家庭支持 / 个别咨询",
      "leftZoneTitle": "家庭支持",
      "leftSteps": [
        {
          "title": "核共同参与",
          "detail": "先听参与者希望解决什么以及能否一起到场。"
        },
        {
          "title": "找沟通目标",
          "detail": "围绕关系沟通或家庭安排提供支持。"
        },
        {
          "title": "写安排",
          "detail": "交共同支持目标、可共享事项及跟进安排。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "家庭预约",
        "line1": "按同意的范围传递排期。",
        "line2": "个别记录归对应服务线保存。"
      },
      "lowerBridge": {
        "title": "个人求助",
        "line1": "个人支持端核真实目标和权限。",
        "line2": "未经同意不给共同联系人发个别材料。"
      },
      "rightZoneTitle": "个别咨询",
      "rightSteps": [
        {
          "title": "收个人需求",
          "detail": "核来访者自身希望改善的方面。"
        },
        {
          "title": "确认支持范围",
          "detail": "根据服务范围开展个别支持及进展跟进。"
        },
        {
          "title": "留跟进记录",
          "detail": "交个人服务记录和后续安排。"
        }
      ]
    },
    "matrix": {
      "title": "共同关系问题和个人目标的交件",
      "summary": "关系沟通还是个人支持\n\n接到求助信息时，先按所在机构和服务约定确定谁是服务对象。婚姻家庭方向可能需要说明会谈涉及哪些参与者、同意能覆盖什么和记录给谁。心理咨询方向可以按授权核一位来访者提出的目标、预约信息与可转介窗口。对于需要临床处置或紧急响应的情况，按当地制度交具资质团队，而不是从这张职业对比表判断处理办法。\n\n两种服务都需要保护个人资料，但不宜把团队内部记录当对外报告。家庭会谈可能涉及不同人愿意分享的范围；个别服务要核转介材料从谁取得、谁可以收、安全联系人写在哪里。适合展示的工作样本可以用纸面模拟， 写目前允许提供的内容及待查事项。工作人员的意见和来访者授权均不能自动由软件从文字推定。\n\n提前判断工作场景。社区、学校、社会服务或医疗单位，面对的是不同种类的预约、督导、培训和负责人。若实际工作包含家庭关系的评估或个别咨询，不按职称推断自己有哪种医学权限。入职可核对执业注册或雇主要求，分别列受训年限、可独立事项和有谁随时可复核。\n\n比较两个岗位的受雇条件时，把固定报酬、按次或案给付、取消与临时改期、会议、准备、记录及安排督导拆开。家庭会谈若要多方有空，可能存在另外的调度工作；若到校或与社会机构联系，核哪些算有薪、交通由谁承担。别因表面约见次数高就把全部排班算作已收到的收入。\n\n面谈可以问两件可回查的事：一张转介发出后，谁能确认收到；一项需要进一步查询的记录，谁负责核事实和签放。能带看书面流程的单位有助于你辨认是服务还是预约行政。需要由合资格人员参加的事项，问新人何时能在合适督导下观察，如何留去识别的工作经验。\n\n从职业边界看，来访者是一个人、伴侣还是家庭，会影响记载的范围与回馈的对象。即使一个家庭先用同一个号码约见，参与者可能需要自己的同意或后续联系安排。个人咨询资料涉及家庭也不等于可全部发给另一位。将来工作协议会约束如何写、如何留、安全异常交何处，这几项要分开核。\n\n如果跟随社区、学校或医疗项目服务，先分本单位管理和专业授权。基层项目可以负责解释预约、服务介绍、文件协助，比较正式心理服务时要询问执业、督导与机构要求。若转介到另外一家机构，核哪份已允许传、对方是否具备接收，何时会给书面回执。只做记录不能替具资格人员评估或确认效果。\n\n一个岗位的好坏也可从复核和支持看。要做家庭侧，可以了解团队怎样定义本次议题、谁在场以及怎样就保密范围达成说明；要做个别侧，核是否能从转介到下一次联系、是否安排适当督导。若单位暂不让新人独立处理记录，未来学习路径、可以旁听的会谈和规则化回看也需要确认。\n\n将一周真实工时做成可核样例。个别咨询有准备、沟通和专业记录，家庭会谈还要找多人时间，文件或预约可以由团队人员协作。受雇合同可能按班、企业项目或固定薪计。取消或无人回应不是已达到给付条件，核每一种情形的处理约定，才能正确比较明面上两种合作方式。\n\n用去身份材料练习回复时，要说明该记录何时作、对谁负责、只允许哪项信息上线或离开团队。一份合适的家庭样本可说明不同参与人是否同意哪种范围，一份个别样本可说明现授权及待核的下一步。也可以各选一次延期，找是谁接手。作品不应作为现实紧急处置、心理诊断或法律建议。\n\n遇到跨机构工作还要查记录可否用于不同目的。资料能帮助预约时，不一定可随咨询转介送出。面谈说明自己要在哪一个角色的授权下工作，并问何种沟通可对外留书面回执。",
      "roleAColumn": "家庭支持",
      "roleBColumn": "个别咨询",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "先听参与者希望解决什么以及能否一起到场。",
          "roleB": "核来访者自身希望改善的方面。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "围绕关系沟通或家庭安排提供支持。",
          "roleB": "根据服务范围开展个别支持及进展跟进。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "只按机构和法定边界工作。",
          "roleB": "保护会谈记录，识别超出权限的需求并转介。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交共同支持目标、可共享事项及跟进安排。",
          "roleB": "交个人服务记录和后续安排。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "协调多人时间可能需要更长的预约窗口。 上海民政与妇联的文件给出婚姻登记场所的家庭辅导和社会组织参与。招聘时可先辨明是关系支持、诉求转介，还是医院的医疗岗位。",
          "roleB": "预约密度影响记录与督导所需时间。 上海长宁区临床心理咨询中心同时设有个体和家庭服务，候选可用机构类型及服务范围判断职位，法规仍单独约束心理治疗和诊疗活动。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "用通俗文字把不同参与者同意的事写清。",
          "roleB": "把个人支持目标、复核节点与预约信息区分。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "问家庭预约如何处理迟到和取消。",
          "roleB": "问个人进展记录、督导和支持档期。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "共同会谈和个别预约资料被放在同一提醒里",
      "summary": "同一家庭约了共同会谈，也有人预约个别咨询。",
      "triggerLabel": "预约同号：",
      "triggerBody": "共享端只能看预约时间及出席状态，个别记录保留在原处。",
      "triggerCaveat": "这个排期案例只授权共享时段和出席。下方试做 K2 是另一份教学材料，按其中的授权处理共同进展。",
      "rows": [
        {
          "stage": "家庭预约",
          "roleLabel": "家庭支持",
          "tone": "roleA",
          "verifiedFacts": "共同记录已有一人确认。",
          "openGaps": "第二人尚未确认。",
          "actionAndApproval": "补确认并提供授权预约字段。"
        },
        {
          "stage": "个别接待",
          "roleLabel": "个别咨询",
          "tone": "roleB",
          "verifiedFacts": "个别预约存在。",
          "openGaps": "未获提交个人记录的同意。",
          "actionAndApproval": "个别记录不外发。"
        }
      ],
      "recoveryAcceptanceTitle": "收件和权限同时清楚",
      "recoveryAcceptanceCriteria": "分开确认人数、可共享的预约资料和未获授权的材料。",
      "defenseLayerNote": "机构的预约安排不能扩大法律规定的咨询范围。"
    },
    "payAndCerts": {
      "title": "大陆行业平均与实际会谈报酬",
      "summary": "这两岗的行业背景可共用，服务周期与督导要单独核。",
      "salaryHeading": "2025 卫生和社会工作",
      "salaryBody": "国家统计局中国大陆 2025 年卫生和社会工作业年平均工资，城镇非私营单位人民币 146,266 元、城镇私营单位 75,631 元。\n\n两数按单位统计，不能用来比较社会面咨询细分职业的工资。\n\n比较聘用时把固定工资、会谈或项目费、空档取消、必需记录和督导所需时间放在同一计薪周期。",
      "certs": [
        {
          "name": "大陆咨询与医疗边界",
          "officialScope": "《精神卫生法》规定心理咨询人员不得从事心理治疗，不得诊断或治疗精神障碍。发现可能患有精神障碍应建议到符合规定的医疗机构就诊。",
          "workplaceBoundary": "心理治疗在医疗机构内由符合相应条件人员依职责实施；社会面咨询不能套用美国 LMFT 的执业含义。",
          "verificationTips": "查机构许可、服务内容、隐私处理及转介制度。",
          "officialLinks": [
            {
              "label": "《精神卫生法》第二十三条等",
              "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992810.html",
              "note": "核社会面心理咨询、医疗治疗及转介边界。"
            }
          ]
        },
        {
          "name": "医疗机构心理治疗人员的工作边界",
          "officialScope": "《精神卫生法》第五十一条规定心理治疗在医疗机构内开展，并限制专门从事心理治疗人员的诊断、处方等权限。",
          "workplaceBoundary": "家庭服务或心理咨询的材料收集和沟通，同医疗机构内部的岗位授权分别核对。机构岗位需确认谁能签署、谁只提供记录。",
          "verificationTips": "若职位称为治疗岗，请向机构核对科室、任用条件、督导与授权文件。",
          "officialLinks": [
            {
              "label": "《精神卫生法》第五十一条所在章节",
              "href": "https://mzj.yq.gov.cn/zcfg/202601/t20260104_2155246.html",
              "note": "见心理治疗场所和人员权限。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问会谈外的计时与督导",
      "interviewChecklistQuestions": [
        {
          "label": "家庭支持",
          "question": "多人晚间会谈如何计时？"
        },
        {
          "label": "个别咨询",
          "question": "取消和必要记录计不计工时？"
        }
      ]
    },
    "checklist": {
      "title": "分辨自己想跟进哪个咨询对象",
      "summary": "看多人沟通与个人支持各自的记录、安排及分工。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核共同参与",
          "summary": "用通俗文字把不同参与者同意的事写清。",
          "interviewQuestions": [
            "谁确认参与者和共同目标？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "收个人需求",
          "summary": "把个人支持目标、复核节点与预约信息区分。",
          "interviewQuestions": [
            "是否有督导和明确记录权限？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "找沟通目标",
          "summary": "问家庭预约如何处理迟到和取消。",
          "interviewQuestions": [
            "如何和不同家庭成员核对安排？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "确认支持范围",
          "summary": "问个人进展记录、督导和支持档期。",
          "interviewQuestions": [
            "个别支持记录谁可查看？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "共同会谈和个人预约能共享哪类字段？"
      ],
      "crossTrackNote": "机构若都设两类服务，明确服务、医疗和预约的权限。",
      "offlinePrintHint": "用不含隐私的模拟预约记录展示你的分工理解。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 家庭协作目标和个人跟进分开记",
      "summary": "根据模拟资料写两份进展纪要，仅复核事先约定的目标和允许共享的字段。",
      "publicLinks": [
        {
          "label": "上海市精神卫生中心｜心理咨询门诊",
          "href": "https://www.smhc.org.cn/lczl/tsks/xlzxmz.htm",
          "note": "门诊介绍与诊疗特色分列个体、伴侣及家庭服务。练习的共享规则由题面给定。"
        }
      ],
      "factSummary": "教学单 K2。共同目标为维护家庭照护排班表，上周约定四项有两项登记完成，本周四项有三项登记完成。甲另有个人目标，连续五天记录自己的日常安排，已有三天登记。记录没有症状信息。\n\n甲说更换照护班次时没有收到回执，乙说看了时间但没确认。两人都同意在共同排班记录里增加确认状态。甲还想知道自己日常记录最常漏在哪天，但没同意公开。\n\n家庭支持端核共同进展，需要改共享排班时与两名参与者确认。个别支持端留存个人记录。协调员只能收到共同进展状态，不能看个人记录和数字。\n\n两份纸面进度记录分开：共同目标写同意共享的事项、同一周的分母和实际登记数；个人目标只在个人记录留原始比例，不推送细目进公共日历。督导收到的是符合授权的范围和下一次可确认的时间，不需要共享私人内容。共同会面改期需要题设所列同意，不把笼统知道有会面当同意任何资料互传。练习不含诊断或心理处置，只评两条记录能否保持各自边界。",
      "taskA": {
        "title": "写共同目标纪要",
        "instruction": "写一个双方能共同确认的排班目标，注明双方看法、两周进度，以及谁批准改排班。"
      },
      "taskB": {
        "title": "写个人目标状态",
        "instruction": "算个人记录比例，写下甲要追的个人目标、何时再核及可共享范围。"
      },
      "rubricTitle": "咨询任务参考",
      "rubricPassRule": "按各自目标写证据和下一手，不扩展为临床建议。",
      "rubricItems": [
        "共同：个人记录不外传。",
        "家庭端：记录两人的不同观察，提出双方都能核对的确认目标，再比较同分母进度。",
        "家庭端：改共同安排需双方确认。",
        "个别端：写个人目标、比例、跟进时点及允许共享的范围。"
      ],
      "sampleAnswerA": "共同目标：两人各自在排班变动栏确认。甲未收到回执，乙只看了时间。登记从 2/4 到 3/4，即 50% 到 75%；共同进展可给协调员，个别数据留原处，改班须双方确认。",
      "sampleAnswerB": "个人记录为 3/5，也就是 60%。个人目标是每天登记自己的日常安排。建议再记五天后按逐日记录查看遗漏，复核日期待确认；这次资料只有总数，不能判定遗漏在哪两天。结果留在个人支持记录。协调员只看共同进展状态。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "沿关系支持或个人咨询内容查岗位",
      "summary": "先把要承担的服务和记录说清。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较相近的支持工作",
          "description": "按服务单位、咨询范围和排期查岗位。",
          "purposeHint": "留意有无临床要求。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "保存两条记录权限问题",
          "description": "问共同联系人和个人记录如何分开。",
          "purposeHint": "面谈时核对责任。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 SI 看两类工作",
          "description": "比较多人沟通与个人目标跟进。",
          "purposeHint": "按活动理解兴趣。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看临时改期怎样协调",
          "description": "想象两条工作线同时要确认。",
          "purposeHint": "用结果查工作负担。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "家庭支持",
          "href": "/zh/career/jobs/marriage-and-family-therapists"
        },
        {
          "label": "个别咨询",
          "href": "/zh/career/jobs/mental-health-counselors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "婚姻家庭咨询和个别心理咨询怎么分？",
        "answer": "家庭侧围绕伴侣或家庭场景中的沟通与关系。个别侧围绕一个来访者的目标和支持安排。"
      },
      {
        "id": "question-2",
        "question": "家庭预约可以分享个人会谈资料吗？",
        "answer": "应先核本人同意、服务范围和记录权限。共同排期只共享所需且已获准的信息。"
      },
      {
        "id": "question-3",
        "question": "行业年平均能比两份工资吗？",
        "answer": "固定底薪、按次费用、晚间加给、取消、文书和督导先分列。婚家岗位核共同目标记录、协调多个参与者和有督导的关系工作是否入级；心理支持端核个案文书、服务计划和督导职责。仅排期或收同意书又没有接案反馈，不能当作独立实践。用同城同级的可保证时段算全年收入与小时价，取消、督导费、继续教育及无薪文书另算。"
      },
      {
        "id": "question-4",
        "question": "社会面咨询可以从事心理治疗吗？",
        "answer": "不得从事心理治疗或精神障碍诊治。发现可能患有精神障碍时建议到符合规定的医疗机构就诊。"
      },
      {
        "id": "question-5",
        "question": "预约工具可以决定谁看个别记录吗？",
        "answer": "工具可协助分发授权排期。个人记录的隐私、权限和索取仍须由有权人员核实。"
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "家庭会谈和个人咨询怎样确认同一信息能否交给协调方？",
        "answer": "家庭或伴侣工作关注关系互动、双方约定和安排，个人方向可以有独自的目标、记录和服务方式。对共同问题的确认，只能覆盖合适的目的和各方同意范围，不自动授权转交个人会谈。开工可核事项是谁提供、谁批准共享及信息将交给谁。面谈先看当前岗位是否属于有权设定服务的机构、需由谁督导、谁能访问记录。再比工作是否偏共同目标及会谈安排，或负责单一来访者的持续支持和转介。不以模拟练习给出诊断或治疗。"
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "转岗作品有什么可以展示，什么应该只留原机构？",
        "answer": "用纸面设置的人员和活动安排，给出共用状态与个人状态两个独立回件。写比较目标、观察时间和能回传到什么角色，不额外扩大共享范围。工作能力包括把交件留得可读、知道谁能决策，并知道哪些问题必须转介或者只能由相应专业人员处理。没有许可的专业记录不复制，涉及机构的展示按保密和用工规则查。想转到家庭方向，可补将不同参与者的同意和进度分开；想转个人方向，可补个别目标、督导、服务边界与后续安排。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "家庭支持和个别咨询的范围",
        "links": [
          {
            "label": "家庭服务职业活动",
            "href": "https://www.onetonline.org/link/summary/21-1013.00",
            "note": "美国职业参考，题面为模拟协调资料。"
          },
          {
            "label": "个别心理支持职业活动",
            "href": "https://www.onetonline.org/link/summary/21-1014.00",
            "note": "同语旧稿收录的美国任务参照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 卫生和社会工作",
        "links": [
          {
            "label": "2025 卫生和社会工作行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "只读相关行业和各自城镇单位总体。"
          }
        ]
      },
      {
        "id": "local-joint-and-individual-settings",
        "title": "上海家庭辅导和临床服务原件",
        "links": [
          {
            "label": "上海市民政局与市妇联｜婚姻家庭辅导意见",
            "href": "https://www.shanghai.gov.cn/rkhyfw2/20250124/6820410362cc44f3995715184a93652b.html",
            "note": "对应婚姻登记场所的辅导室、专业社会组织和婚姻家庭支持，不等同医疗执业。"
          },
          {
            "label": "上海市精神卫生中心｜临床服务类型",
            "href": "https://www.smhc.org.cn/lczl/tsks/xlzxmz.htm",
            "note": "同市场的医疗服务样本，中心列出个体、伴侣及家庭服务。仅用于核场所和服务类别。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "marriage-and-family-therapists-vs-mental-health-counselors",
    "locale": "en",
    "title": "Marriage and Family Therapists vs. Mental Health Counselors: Ask who is served and who owns each record",
    "description": "A marriage and family therapist works with concerns framed in a relationship or family system. A mental health counselor often organizes work around an individual's needs and goals. The roles can overlap. Compare the unit of care, permissions for shared information and the clinical responsibility assigned to each role.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A marriage and family therapist works with concerns framed in a relationship or family system. A mental health counselor often organizes work around an individual's needs and goals. The roles can overlap. Compare the unit of care, permissions for shared information and the clinical responsibility assigned to each role.",
      "roleA": {
        "badgeTitle": "Marriage and Family Therapists",
        "riasecLabel": "Holland top 3 SIA · profile code SI",
        "aliases": "Family care",
        "keywords": "Family and couple context, follow-up, clinical records"
      },
      "roleB": {
        "badgeTitle": "Mental Health Counselors (O*NET 21-1014.00)",
        "riasecLabel": "Holland top 3 SIC · profile code SI",
        "aliases": "Counseling",
        "keywords": "Individual goals, counseling, coordination"
      },
      "interviewBoundaryTitle": "Ask who is served and who owns each record",
      "interviewBoundaryQuestions": [
        "Who owns a group client's record and participation decisions?",
        "What records are maintained for individual follow-up?",
        "What appointment links can go between desks?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SI and SI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Relationship context or individual counseling objective",
      "summary": "The shared appointment and individual intake have separate tracking.",
      "ariaLabel": "Family care / Counseling",
      "leftZoneTitle": "Family care",
      "leftSteps": [
        {
          "title": "Identify participants",
          "detail": "Identify whose participation and consent apply to the appointment."
        },
        {
          "title": "Set the family scope",
          "detail": "Organize the assessment and therapeutic work around relationships and relevant interaction patterns."
        },
        {
          "title": "Document the plan",
          "detail": "Document the care plan and what information can be shared among participants."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Joint appointment",
        "line1": "Check attendance and permissions before sharing information to a group.",
        "line2": "A shared schedule does not make a private record available."
      },
      "lowerBridge": {
        "title": "Individual follow-up",
        "line1": "The individual clinic retains its note and shares only authorized logistics.",
        "line2": "Any clinical action stays with the assigned clinician."
      },
      "rightZoneTitle": "Counseling",
      "rightSteps": [
        {
          "title": "Review the intake",
          "detail": "Review information and objectives for the assigned person."
        },
        {
          "title": "Identify the objective",
          "detail": "Provide assessment and counseling within scope and track personal goals over time."
        },
        {
          "title": "Track follow-up",
          "detail": "Document an individualized plan and follow-up arrangements."
        }
      ]
    },
    "matrix": {
      "title": "Distinct units of care and documentation",
      "summary": "Relationship context or individual counseling objective\n\nStart with the scope of service and who is being served. A family therapist may need to identify everyone participating and explain the basis for recording and sharing information. An individual mental health role may require a separately authorized referral and a clear record owner. Contact permission for a family member and permission to share a record answer different questions. A role comparison can help you check a handoff; authorized professionals and local rules set the limits of actual care.\n\nA paper work sample might show two documents that follow each other. One can describe how consent applies to a proposed multi-person session and who needs to sign or provide follow-up. The other can state what an individual referral records and what the receiver should request before reviewing it. Avoid private information and do not imply that an automated note reveals who agreed or what the receiving team may do. The work follows an assigned organization and an accountable practitioner.\n\nThe setting matters when comparing titles. A community provider, school-linked service and clinic may give practitioners different types of intake, supervision and record access. A credential can be required for an authorized scope while facility supervision and client access are still governed by another process. If a posting is for someone working toward licensure, ask who supervises the work, what hours count and when the person can take on a new responsibility. Follow the exact regulator for the state and actual setting.\n\nWrite the contract behind the appointment. Compare which pay is fixed, what triggers session fees, how cancellations are treated and whether there is paid documentation or supervision. Family appointments may require coordinating availability across several people; a referral role may require calls and follow-up outside the appointment. Ask which hours can be credited and how benefits, training costs and travel are treated. A schedule loaded with appointments does not guarantee compensation for every slot.\n\nThe first months of a new job should show whether you are learning more than appointment scheduling. A family-oriented role can give exposure to assessing relationship context under appropriate oversight. A counseling role can give a new practitioner experience tracking the agreed next contact, participating in supervision and closing a referral with an authorized receiving team. Look for a real but anonymized workflow source and the reviewer who can discuss it. If you cannot see the result of a handoff, note the limit in the opportunity.\n\nA referral to a team may follow a first appointment. Record whether the service is offered to an individual, a couple or a family and whether a proposed recipient can obtain the material. A family contact can give permission for a phone call without authorizing the release of an individual record. The counselor or therapist’s scope, the applicable rules and the organization’s own process govern the decision. A well-written example flags the issue without announcing that consent has been obtained.\n\nWork environment and learning can be compared early. Will an entry role primarily schedule appointments and check contact details, or will a qualified supervisor discuss what a suitable intake record includes? Can staff learn how an authorized referral is received and followed up? Ask whether group coordination, family participation and documentation time are included. An employer’s title does not identify its full application process or settle how independent practice can begin.\n\nA practical portfolio can trace one request without using a real client’s records. Use separate practice files for who is being served, which role may read each entry and the documented next contact. Point out what needs a qualified reviewer. This example tests whether an applicant can stay within a defined service rather than making a legal or clinical conclusion from a job description. It also shows how the work differs from a mainly scheduling role.\n\nThe cost of a role depends on more than its visible contact slots. Ask whether the payment covers outreach, record preparation, team meetings and supervision, and when a canceled session is still payable. Schedule changes for several participants may require extra coordination. List a stable baseline and extra compensation under specified terms so a center’s offer, a salaried service and a per-session agreement can be compared on one calendar.\n\nCompare who can review a case note, contact a participant or accept a referral. The same scheduler can support both roles without holding either scope of practice.",
      "roleAColumn": "Family care",
      "roleBColumn": "Counseling",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Identify whose participation and consent apply to the appointment.",
          "roleB": "Review information and objectives for the assigned person.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Organize the assessment and therapeutic work around relationships and relevant interaction patterns.",
          "roleB": "Provide assessment and counseling within scope and track personal goals over time.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Clinical work depends on state licensure and scope.",
          "roleB": "Respect scope and information-sharing permissions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Document the care plan and what information can be shared among participants.",
          "roleB": "Document an individualized plan and follow-up arrangements.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Group attendance and conflicting schedules can affect appointment planning.",
          "roleB": "Caseload and authorization for coordination affect documentation time.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Describe the scope and recipients of a family session record.",
          "roleB": "Explain how a decision about individual information follows consent and policy.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Check evening appointment availability and who handles cancellations.",
          "roleB": "Ask how documentation and supervision are scheduled and paid.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A joint appointment and private intake share an appointment code",
      "summary": "A clinic needs to schedule a joint appointment and an individual intake without mixing permissions.",
      "triggerLabel": "Two records: ",
      "triggerBody": "One authorized summary has scheduling details only. A private intake note is associated with one participant.",
      "triggerCaveat": "This appointment case authorizes sharing only scheduling and attendance. The separate K2 exercise below has its own rule for sharing joint progress.",
      "rows": [
        {
          "stage": "Family desk",
          "roleLabel": "Family care",
          "tone": "roleA",
          "verifiedFacts": "The shared slot has one confirmation.",
          "openGaps": "A second confirmation is missing.",
          "actionAndApproval": "Send only the approved logistics to the shared appointment coordinator."
        },
        {
          "stage": "Individual intake",
          "roleLabel": "Counseling",
          "tone": "roleB",
          "verifiedFacts": "The individual intake note is held in a separate record.",
          "openGaps": "There is no approval to send it to the family desk.",
          "actionAndApproval": "Keep the note in the restricted record and report only a logistics status."
        }
      ],
      "recoveryAcceptanceTitle": "Close the handoff",
      "recoveryAcceptanceCriteria": "Verify what may be shared, who sees each record and which decisions stay with the clinician.",
      "defenseLayerNote": "Clinical work and sharing decisions follow consent, scope of practice and local policy. This exercise supplies its own limited sharing rule."
    },
    "payAndCerts": {
      "title": "U.S. employee benchmarks and compensation terms",
      "summary": "One estimate is occupation-specific; the second includes other counseling occupations.",
      "salaryHeading": "May 2025 national annual wage estimates",
      "salaryBody": "U.S. May 2025 OEWS reports annual medians of $66,940 for Marriage and Family Therapists (21-1013) and $59,350 for Substance Abuse, Behavioral Disorder, and Mental Health Counselors (21-1018). The latter is a group estimate, so there is no like-for-like salary gap for mental health counselors alone. National annual wages at P10, P25, P50, P75 and P90, in that order. Marriage and family therapists: $44,650, $50,070, $66,940, $93,840, $123,730. Combined substance abuse, behavioral disorder and mental health counselors: $38,940, $47,100, $59,350, $76,530, $97,590.\n\nCompare base or per-visit pay, documentation time and supervision on an equivalent weekly schedule. Include cancellations, evening work and guaranteed hours in the offer discussion.\n\nOEWS covers employees and excludes self-employment. Private-practice income and business costs require different evidence.",
      "certs": [
        {
          "name": "Marriage and family therapy licensure",
          "officialScope": "Licensure is state-specific. California BBS and Texas BHEC publish separate MFT pathways.",
          "workplaceBoundary": "Applications, exams and supervised hours must be checked with the intended state. Do not assume transferability.",
          "verificationTips": "Check current rules for the work and the client's location.",
          "officialLinks": [
            {
              "label": "California BBS LMFT applicants",
              "href": "https://www.bbs.ca.gov/applicants/lmft",
              "note": "California’s state pathway."
            },
            {
              "label": "Texas BHEC MFT licensing",
              "href": "https://bhec.texas.gov/texas-state-board-of-examiners-of-marriage-and-family-therapists/applying-for-a-marriage-and-family-therapist-license/",
              "note": "Texas state requirements."
            }
          ]
        },
        {
          "name": "Counselor licensure",
          "officialScope": "States set counselor license names and conditions. Texas LPC and Florida LMHC have their own pathways.",
          "workplaceBoundary": "Education, examinations and supervised practice are assessed for their respective license.",
          "verificationTips": "Consult the board before assuming eligibility or scope.",
          "officialLinks": [
            {
              "label": "Texas BHEC LPC applicants",
              "href": "https://bhec.texas.gov/texas-state-board-of-examiners-of-professional-counselors/faqs-lpc/professional-counselors-applying-for-a-license/",
              "note": "Texas counselor route."
            },
            {
              "label": "Florida LMHC requirements",
              "href": "https://floridasmentalhealthprofessions.gov/licensed-mental-health-counselor/",
              "note": "Florida counselor route."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask about caseload and time",
      "interviewChecklistQuestions": [
        {
          "label": "Family care",
          "question": "How does the clinic count evening sessions and documentation?"
        },
        {
          "label": "Counseling",
          "question": "How is pay calculated when attendance varies?"
        }
      ]
    },
    "checklist": {
      "title": "Choose a documentation task to compare",
      "summary": "Look at family context, individual goals and the need to coordinate.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Identify participants",
          "summary": "Describe the scope and recipients of a family session record.",
          "interviewQuestions": [
            "Who owns a group client's record and participation decisions?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Review the intake",
          "summary": "Explain how a decision about individual information follows consent and policy.",
          "interviewQuestions": [
            "What records are maintained for individual follow-up?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Set the family scope",
          "summary": "Check evening appointment availability and who handles cancellations.",
          "interviewQuestions": [
            "Are there common schedules across family members?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Identify the objective",
          "summary": "Ask how documentation and supervision are scheduled and paid.",
          "interviewQuestions": [
            "What caseload and supervision are realistic?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What appointment links can go between desks?"
      ],
      "crossTrackNote": "A combined clinic still needs separate authority for clinical records and scheduling communications.",
      "offlinePrintHint": "Bring a de-identified coordination example with no client details."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · relationship and individual goals from a teaching packet",
      "summary": "Translate two approved teaching goals into different progress records. Neither track gives clinical advice. Report only the listed evidence and routing permission.",
      "publicLinks": [
        {
          "label": "MFT tasks",
          "href": "https://www.onetonline.org/link/summary/21-1013.00",
          "note": "Occupational context. Scheduling records below are simulated."
        },
        {
          "label": "AAMFT 2026 Code of Ethics, Standard 2.2",
          "href": "https://www.aamft.org/common/Uploaded%20files/Legal%20Ethics/AAMFT%20Code%20of%20Ethics.pdf#page=5",
          "note": "Professional confidentiality and written authorization rules for couple, family and group work."
        }
      ],
      "factSummary": "Teaching file K2. The joint goal is a workable shared caregiving calendar. The previous week had two of four responsibilities logged, this week three of four. The separate individual goal is to keep track of an agreed personal routine. Its private log has entries for three of five days. There are no symptoms or clinical findings in the packet.\n\nOne participant says they did not receive an acknowledgment for a changed caregiving shift. The other says they saw the new time but did not confirm it. Both agree the shared calendar can show whether a change was acknowledged. The first participant privately wants to see which day they miss logging their own routine.\n\nThe relationship lead can document the shared calendar and coordinate review with both participants. The individual counselor keeps the routine note private. In this simulation each participant provided a written authorization for the coordinator to receive the joint progress status only. A change to shared scheduling needs agreement from both participants. A person's individual results cannot be reused as family progress.\n\nUse two distinct records. The shared sheet can contain only the agreed goal, its observation window and the counts authorized for sharing. The private sheet retains the individual progress count. A scheduling change belongs on a separate confirmation line; knowing about the joint meeting does not confer permission to share the individual record. This exercise requires documentation only.",
      "taskA": {
        "title": "Document a shared goal",
        "instruction": "Write a shared acknowledgment goal both participants can verify. Record their different observations, compare the two periods and name who must agree to a schedule change."
      },
      "taskB": {
        "title": "Document a personal goal",
        "instruction": "Use the private log to report progress on the personal goal, when to check it again and what the coordinator may receive."
      },
      "rubricTitle": "Tasks for context",
      "rubricPassRule": "Each note represents the correct goal, observed evidence and allowed recipient.",
      "rubricItems": [
        "Both: separate private and joint records.",
        "Family: give both observations, an acknowledgment goal both can verify and progress on the same denominator.",
        "Family: agree schedule change with both participants.",
        "Individual: state the personal goal, rate, follow-up time and privacy boundary."
      ],
      "sampleAnswerA": "K2: have each participant acknowledge any changed shift on the shared calendar. One did not receive a receipt; the other saw the time without confirming. Logged responsibilities rose from 2/4 (50%) to 3/4 (75%). Share only the joint progress status with the coordinator. Keep the 2/4 and 3/4 working counts on the authorized shared record. Both participants must agree before the schedule changes.",
      "sampleAnswerB": "K2: the private log covers 3/5 days (60%). The goal is to track the personal routine daily. Propose reviewing another five days of daily entries. The review date is still open. This file contains only a total, so the two missed dates are unknown. Keep that in the individual record. The coordinator receives joint progress only.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare other service settings",
      "summary": "Pick a question about the work rather than a label.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related counseling roles",
          "description": "See which jobs work with a person, family or group.",
          "purposeHint": "Compare their work products and required credentials.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save two permission questions",
          "description": "Track who receives a shared note and who owns individual follow-up.",
          "purposeHint": "Use those questions with employers.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Compare social and investigative activity interests",
          "description": "Consider work with individual and relationship concerns.",
          "purposeHint": "Compare beyond the same code.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on team handoffs",
          "description": "Consider how you keep boundaries clear on a busy day.",
          "purposeHint": "Prepare a coordination example.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Family care",
          "href": "/en/career/jobs/marriage-and-family-therapists"
        },
        {
          "label": "Counseling",
          "href": "/en/career/jobs/mental-health-counselors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "Can a family therapist also work with an individual?",
        "answer": "Yes. The focus can still be relational even if only one person attends. Scope, competence and licensure govern the actual work."
      },
      {
        "id": "question-2",
        "question": "Which work emphasizes an individual goal?",
        "answer": "Mental health counseling often uses an individual plan. Family therapy may work with individual concerns in the context of relationships."
      },
      {
        "id": "question-3",
        "question": "Do the figures establish which occupation pays more?",
        "answer": "Break out base pay, guaranteed sessions, evening terms, cancellation rules, supervision and paid notes. On a relationship-focused offer, ask whether reviewed joint work and coordination responsibilities count toward grade. On an individual counseling offer, ask how supervised cases and documented plans are credited. Scheduling or collecting forms does not demonstrate reviewed case responsibility. Compare same-location and grade guaranteed annual cash and paid hours. Keep cancellation exposure, unpaid documentation and supervision expense separate from contingent session revenue."
      },
      {
        "id": "question-4",
        "question": "Can I use an MFT license as a counselor license in another state?",
        "answer": "Marriage and family therapy and professional counseling are separate licenses. When you move, check the receiving board’s route for your own license, whether it credits prior supervised work and exams, and what scope you may practice under while an application is pending. Texas, for example, lists LMFT and LPC as separate application categories."
      },
      {
        "id": "question-5",
        "question": "Can a scheduling system decide which private record to share?",
        "answer": "It may route approved logistics and flag missing permission. The appropriate staff member checks consent and clinical-record access."
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "Can one shared progress note carry an individual counseling record?",
        "answer": "A family or couples service may track a shared goal and the decisions the participants make together. An individual counseling record can include material whose use, access and purpose are different. Do not infer permission from the fact that the coordination team serves the same household. Check the employer’s information policy, legal context and actual permission before sharing. If a record can only report joint progress, keep the individual material with the authorized record. Ask prospective teams who reviews plans and handoffs, whether you will work under supervision and how the agency handles a request for information outside the current scope."
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "What experience translates between family-focused and individual work?",
        "answer": "The ability to listen, document a goal, ask for the necessary permissions and route questions applies in both settings. To change roles, look up the actual job, applicable state credential and supervised scope. One title is not a blanket authorization for the other. A work sample can use invented facts to show a shared schedule update next to a personal progress note and demonstrate where information stops. Then explain who would approve broader use and what remains pending. The point is to show careful communication and judgment without submitting a real client’s record or saying that a checklist demonstrates clinical competency."
      },
      {
        "id": "clinical-work-products",
        "question": "What would the two roles document beyond a session schedule?",
        "answer": "The AAMFT describes marriage and family therapy in the context of a relationship system. A relationship-focused file may record which concern is shared, whose observations support it and the agreed goal for the people involved. An individual counseling file may carry the person’s own goals and progress. CMS supervision guidance for community mental health centers gives one example of an individual plan and progress notes. Those records can include an assessment, agreed goals and measured progress. Use the role’s actual documentation requirements to compare assignments. Check who can see each record before copying any note to a shared file."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Occupation scope and pay estimates",
        "links": [
          {
            "label": "MFT tasks",
            "href": "https://www.onetonline.org/link/summary/21-1013.00",
            "note": "Occupational context. Scheduling records below are simulated."
          },
          {
            "label": "Mental health counselor tasks",
            "href": "https://www.onetonline.org/link/summary/21-1014.00",
            "note": "Individual counseling and goal documentation context."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 national annual wage estimates",
        "links": [
          {
            "label": "MFT annual employee estimate",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=210000&measure=13&occupation=211013&year=2025",
            "note": "May 2025 national annual median."
          },
          {
            "label": "U.S. counseling group annual estimate",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=210000&measure=13&occupation=211018&year=2025",
            "note": "Broader SOC 21-1018."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Marriage and family therapists national wage table",
            "href": "https://www.onetonline.org/link/localwages/21-1013.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Combined substance abuse, behavioral disorder and mental health counselors national wage table",
            "href": "https://www.onetonline.org/link/localwages/21-1014.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "plan-and-consent-originals",
        "title": "Professional scope and documentation references",
        "links": [
          {
            "label": "AAMFT: about marriage and family therapists",
            "href": "https://www.aamft.org/AAMFT/web/About-Marriage---Family-Therapy/About-Marriage---Family-Therapists.aspx",
            "note": "Relational context, including work with individuals, couples and families."
          },
          {
            "label": "CMS community mental health center survey guidance",
            "href": "https://www.cms.gov/files/document/qso-20-05-cmhc.pdf",
            "note": "Individualized active treatment plan and progress notes in the specified provider setting."
          },
          {
            "label": "AAMFT 2026 Code of Ethics",
            "href": "https://www.aamft.org/common/Uploaded%20files/Legal%20Ethics/AAMFT%20Code%20of%20Ethics.pdf#page=5",
            "note": "Standard 2.2 on confidentiality and written authorization."
          }
        ]
      }
    ]
  },
  {
    "pairId": "marriage-and-family-therapists-vs-mental-health-counselors",
    "locale": "zh-TW",
    "title": "婚姻家庭諮商相關人員 vs 心理諮商與心理健康支持人員：面談先看對象和紀錄權責",
    "description": "婚姻家庭諮商相關人員常從家庭或伴侶的互動看需求。心理諮商與心理健康支持人員常從個別當事人的目標開始。視工作內容確認資格、紀錄權責和是否只是行政支持。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "婚姻家庭諮商相關人員常從家庭或伴侶的互動看需求。心理諮商與心理健康支持人員常從個別當事人的目標開始。視工作內容確認資格、紀錄權責和是否只是行政支持。",
      "roleA": {
        "badgeTitle": "婚姻家庭諮商相關人員",
        "riasecLabel": "何倫 前三維 SIA · 檔案碼 SI",
        "aliases": "家庭服務",
        "keywords": "伴侶或家庭互動、多方聯繫"
      },
      "roleB": {
        "badgeTitle": "心理諮商與心理健康支持人員",
        "riasecLabel": "何倫 前三維 SIC · 檔案碼 SI",
        "aliases": "個別服務",
        "keywords": "個別心理支持、會談紀錄"
      },
      "interviewBoundaryTitle": "面談先看對象和紀錄權責",
      "interviewBoundaryQuestions": [
        "共同目標由誰跟參與者確認？",
        "個人資料與會談紀錄由誰可查閱？",
        "可交給排程聯絡人的欄位有哪些？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SI 與 SI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "關係互動與個別支持的範圍",
      "summary": "共同時段需要確認參與者。",
      "ariaLabel": "家庭服務 / 個別服務",
      "leftZoneTitle": "家庭服務",
      "leftSteps": [
        {
          "title": "查參與者",
          "detail": "先釐清成員關係、實際需求與參與。"
        },
        {
          "title": "整理共同目標",
          "detail": "依權責支援關係、溝通及共同安排。"
        },
        {
          "title": "留家庭安排",
          "detail": "交共同目標、約定與聯繫安排。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "家庭會談排程",
        "line1": "依同意分享的欄位確認到場。",
        "line2": "個別資料保留原紀錄。"
      },
      "lowerBridge": {
        "title": "接到個別服務",
        "line1": "個別窗口依本人意願確認目標。",
        "line2": "只把核可的排程資訊回傳。"
      },
      "rightZoneTitle": "個別服務",
      "rightSteps": [
        {
          "title": "核個別需求",
          "detail": "以個別當事人希望得到的支持為起點。"
        },
        {
          "title": "釐清支持",
          "detail": "在業務界線內做支持、協調和後續追蹤。"
        },
        {
          "title": "交追蹤紀錄",
          "detail": "交個別計畫、會談紀錄及後續回覆。"
        }
      ]
    },
    "matrix": {
      "title": "個別目標與共同服務如何分工",
      "summary": "關係互動與個別支持的範圍\n\n求助電話或課程轉介先核本次服務適用的對象。婚姻家庭方向可能同一時段需要幾位成員，各自的同意、資料可用範圍及後續聯絡仍要分開。個別諮商方向要看轉介起因、聯繫方式與允許分享的紀錄。遇到超出自己權責的情況按原機構流程提請適格人員判斷，不能從職稱或排班判定可做哪些處置。\n\n要準備面試作品，不用帶出個案或家庭的原始資料。可以用練習單指出哪項訊息已查、哪項仍待本人或轉介方回覆、哪位可確認接下來的交接。家庭端可以保留多位聯絡人的可知範圍，個別端要核已知訊息是否足夠安排下一站。對外聯絡和把紀錄交給他人應分兩欄，不能一起勾成「同意」。\n\n不同服務場所對執業資格、督導或工作內容各有具體要求。問自己接到職缺後是先排收案、做書面紀錄還是提供正式專業服務，是否有機會在指派督導下觀察結果。某個職務能在一個單位服務，不表示在別的機構可用相同授權。若職缺只做課務、接電或接案外包，更應拆清所列責任與受訓路線。\n\n比較薪資可從最滿及最少個案情境看。家庭工作會碰到多方可來的時間，個別轉介也可能要在正式約見前後聯繫。每筆書面待遇列保障額、按次計費門檻、提前取消、記錄與等候的可計時段，再看津貼、督導和訓練誰支付。不要把還未收到的預約或資源聯繫時間算成可確定的收入。\n\n面談若談到團隊合作，要求對方提供一份可描述的回件流程。知道誰能覆核文件、接收方是否會回覆已收到、未回應時誰承接，會比只看有無提供評估表有幫助。到職後希望做較完整的工作，可先找出哪種交件能由自己完成而由督導確認，從紙面紀錄反思實際要花的時間和心力。\n\n若家庭成員一起打電話，排同一時段不表示每一位都同意分享以往紀錄。要分辨服務對象是家庭、伴侶、個人或外部轉介，實際同意及核准位置依單位和適用規定。資料庫可保存欄位和送提醒，但不能靠記錄是否存在推定已取得可用的同意。每回覆一份資料時都先問目的、對象和有資格處理的人。\n\n工作選擇也看實習和進階。起步做社區服務、學校聯繫、心理相關支援或行政的要求各異，核自己是否要接專業紀錄、何時要督導、哪個服務須適格人員。若是在診所也須核用人條件與實際適用範圍。把一次轉件、收到回覆與負責完成服務分開，了解能從哪一段看到結果及可取得的回饋。\n\n看實際班表，家訪、社區、校園及診所要核預約、聯繫人、移動和會議時段。若因參與人數增加而得重排，問是否仍列有薪，以及改約費、進修和訓練如何認列。把保證固定、已排定、仍待同意或未保證的項目拆開，再用同一縣市同等職務的聘期來看。不能把每個空格乘於單次費用當成可收收入。\n\n準備紙上交件可模擬一筆多方服務和一筆個別轉介，把知道的內容、待核的同意與回件時間各留欄。在角色範圍內寫下一個適當交接，不示範現場處置、不對真實個案推論風險或診斷。與專責人面談時，講明哪個資訊屬個人、哪些可交校方或其他轉介點，以及收到結果後由誰更新。\n\n除了服務時段，還可問有哪些方式可在督導下回看工作。譬如一位成員收到了邀請，流程可能能讓你查它何時被接受、依誰的同意提供了哪些東西、有無重複或錯位的提醒。沒有權限就保留待校正，不拿面談範例當真實服務安排。對照不同工作時，觀察你希望累積的是多方協調、紀錄查證或專業工作本身。\n\n若用人方表示可跨場域支援，查實際場域、督導窗口與資料能否移送。工作能排到同一個時段，也不能用一張同意書代替不同對象和不同使用目的。比較誰持續追蹤並能合法接手，能釐清經驗累積。",
      "roleAColumn": "家庭服務",
      "roleBColumn": "個別服務",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "先釐清成員關係、實際需求與參與。",
          "roleB": "以個別當事人希望得到的支持為起點。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "依權責支援關係、溝通及共同安排。",
          "roleB": "在業務界線內做支持、協調和後續追蹤。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依法執行心理師業務需具資格。",
          "roleB": "心理師業務、行政支援及醫療診斷分開。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交共同目標、約定與聯繫安排。",
          "roleB": "交個別計畫、會談紀錄及後續回覆。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "共同會談需協調多位出席者。 政大院所同時安排伴侶與家庭諮商，旭立也將多人服務的時段與費用獨立列出。查看聘書時可據此核多人場次的預備工時、紀錄、改期及督導。",
          "roleB": "紀錄、督導和預約缺席會影響時間。 個別諮商可能在同一院所提供。桃園市公報的個別與伴侶家庭兩項均以 50 分鐘計，但對應每次與每組的收費上限。聘約的實收分配、督導或未到場怎麼計，須另查書面條件。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "分清共同事項、各自同意的範圍及紀錄。",
          "roleB": "保留可追蹤的個別目標與下一步。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "問晚間共同會談安排與取消。",
          "roleB": "問個別服務量和督導資源。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "兩張預約共用聯絡碼，個別資料仍需保留",
      "summary": "同時安排家庭會談及個別預約，要把兩種資料分開。",
      "triggerLabel": "紀錄分開：",
      "triggerBody": "共同聯絡人可核時段和出席，個別預約仍由各自服務端保管。",
      "triggerCaveat": "這個排期案例僅授權查閱時段與出席。下方試做 K2 是另一份教學表，共同進展依該表的同意範圍處理。",
      "rows": [
        {
          "stage": "共同排程",
          "roleLabel": "家庭服務",
          "tone": "roleA",
          "verifiedFacts": "共同預約有一人確定到場。",
          "openGaps": "另一人尚未回覆。",
          "actionAndApproval": "確認出席及可分享的排程欄位。"
        },
        {
          "stage": "個別預約",
          "roleLabel": "個別服務",
          "tone": "roleB",
          "verifiedFacts": "個別資料已收到。",
          "openGaps": "沒有共用許可。",
          "actionAndApproval": "保留原紀錄，只交核可的排程資訊。"
        }
      ],
      "recoveryAcceptanceTitle": "兩張紀錄核對方式",
      "recoveryAcceptanceCriteria": "確認人數、可用的時段及不得轉交的文件。",
      "defenseLayerNote": "個別諮商、共同聯繫及行政排程屬不同權責。"
    },
    "payAndCerts": {
      "title": "臺灣合併心理專業職類",
      "summary": "先看勞動部合併職類，再核工作權責與時間。",
      "salaryHeading": "勞動部表 3 與表 18",
      "salaryBody": "「社工師、心理專業人員」合併職類。勞動部表 3 工業及服務業 114 年 7 月平均經常性薪資新臺幣 45,737 元，113 年平均全年薪資所得 64.9 萬元。醫療保健及社會工作服務業表 18 相同期別為 45,716 元／月、64.8 萬元／年。\n\n兩個職稱都可參照同一合併職類，無法推算薪資差。\n\n比較聘用時，將固定月薪、會談費、取消政策、督導及紀錄時段分開，按同一工時基準比較。",
      "certs": [
        {
          "name": "心理師資格及業務界線",
          "officialScope": "依《心理師法》核考試、證書及執業登記，按諮商心理師或臨床心理師的業務範圍工作。",
          "workplaceBoundary": "婚姻家庭相關職缺不等於美國 LMFT 資格。支持與行政工作不等於執行心理師業務，醫療診斷和處方由有權醫師負責。",
          "verificationTips": "先確認工作內容，需由心理師執行的事項依相應資格與規章。",
          "officialLinks": [
            {
              "label": "全國法規資料庫心理師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020098",
              "note": "查資格、執業及業務範圍。"
            },
            {
              "label": "衛福部醫事人員執業登記",
              "href": "https://dep.mohw.gov.tw/DOMA/cp-2708-7452-106.html",
              "note": "查醫事人員登記資訊。"
            }
          ]
        },
        {
          "name": "臨床心理師與諮商心理師考試",
          "officialScope": "考選部的心理師考試規則分列臨床及諮商心理師，應考資格與科目依類科查核。",
          "workplaceBoundary": "應考、證書、執業登記及機構內部授權各有程序。職缺提到伴侶或家庭服務時，仍需確認適用哪一類人員及服務場域。",
          "verificationTips": "拿課程和實習證明核對類科，面試時確認保密說明及共有、個人紀錄的權限。",
          "officialLinks": [
            {
              "label": "心理師考試規則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCODE=R0040037",
              "note": "見臨床心理師及諮商心理師的應考規定。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "問清楚如何計會談與記錄",
      "interviewChecklistQuestions": [
        {
          "label": "家庭服務",
          "question": "伴侶工作晚間時段怎麼計薪？"
        },
        {
          "label": "個別服務",
          "question": "會談前後記錄及督導如何計工時？"
        }
      ]
    },
    "checklist": {
      "title": "比較你想負責的服務對象",
      "summary": "用共同會談和個別資料回查哪類工作更適合。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查參與者",
          "summary": "分清共同事項、各自同意的範圍及紀錄。",
          "interviewQuestions": [
            "共同目標由誰跟參與者確認？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "核個別需求",
          "summary": "保留可追蹤的個別目標與下一步。",
          "interviewQuestions": [
            "個人資料與會談紀錄由誰可查閱？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "整理共同目標",
          "summary": "問晚間共同會談安排與取消。",
          "interviewQuestions": [
            "多人難同時到場如何改期？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "釐清支持",
          "summary": "問個別服務量和督導資源。",
          "interviewQuestions": [
            "個案量及督導資源怎麼分？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "可交給排程聯絡人的欄位有哪些？"
      ],
      "crossTrackNote": "同一單位兼做兩類時，個別和家庭資訊各由誰保管要說清楚。",
      "offlinePrintHint": "可以拿一份不含個資的模擬排程討論。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 共同目標與個別追蹤",
      "summary": "依教學資料完成兩份簡要紀錄，只整理事先約定的目標與分享範圍。",
      "publicLinks": [
        {
          "label": "政大｜道南心理治療所服務類別",
          "href": "https://daonan.psy.nccu.edu.tw/theme.aspx",
          "note": "同一機構的個別、伴侶和家庭途徑。題面分享條件為模擬。"
        }
      ],
      "factSummary": "教學表 K2，共同目標為維持家庭照顧時程表。前一週排定四件、記錄完成兩件；本週排定四件、記錄三件。甲另有自己的日常安排紀錄目標，五天已有三天登記，本題無健康資訊。\n\n甲說沒收到共同照顧改班的回覆，乙說看過時間卻還沒確認。兩人同意共同班表可以加註確認狀態。甲另外想知道自己的日常紀錄哪天最常漏填，這部分未同意分享。\n\n家庭端核對共同進展，若要改共用時程須和兩位參與者確認。個別紀錄留在個別端。聯絡人只收共同進展狀態，無個別紀錄或數值的權限。\n\n共同與個別進度分作兩張紙。共同件寫同意分享的目標、觀察期間及分母，個別件留自己的比例和原始紀錄，不把細項送入共同日曆。改期另列所需同意及尚待確認，知道要開會不等於允許交換資料。交回的是紙上狀態與權限分工，題內不含診斷或任何照護建議。",
      "taskA": {
        "title": "記下共同照顧目標",
        "instruction": "寫出兩人能共同核對的班表目標，帶入兩人的觀察、兩週進度及改班要向誰確認。"
      },
      "taskB": {
        "title": "記下個別進展",
        "instruction": "算個別紀錄進度，寫下甲要追蹤的目標、何時再核及可以分享的範圍。"
      },
      "rubricTitle": "工作活動參考",
      "rubricPassRule": "分清兩個目標、可見證據及權責，無診斷或處置建議。",
      "rubricItems": [
        "共同：個別紀錄不能共用。",
        "家庭端：寫出兩人的不同觀察、可共同核對的確認目標及同基準進度。",
        "家庭端：變更時程和兩人確認。",
        "個別端：寫清個別目標、比例、追蹤時點與可分享範圍。"
      ],
      "sampleAnswerA": "共同目標：照顧時段有變動，兩人都在班表註記確認。甲沒收到回覆，乙看過但還沒確認。共同紀錄從 2/4（50%）到 3/4（75%）。聯絡人只收共同進展，改班須兩人同意。",
      "sampleAnswerB": "個別紀錄為 3/5（60%）。個別目標是每天登記日常安排。建議再記五天後查逐日紀錄，複核日期待確認。這次只有總數，不能知道哪兩日漏填，結果留在個別紀錄。聯絡人只收共同進展。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "再找家庭服務或心理支持職務",
      "summary": "從自己想負責的照護場域出發。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "比較相近的工作",
          "description": "看家庭、個別和團體服務如何分工。",
          "purposeHint": "核工作權責及要交的資料。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "保存約定欄位問題",
          "description": "分開記共同聯繫和個別資料權限。",
          "purposeHint": "面談時問現行流程。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "探索 SI 相關活動",
          "description": "比較共同討論和個別目標追蹤。",
          "purposeHint": "用活動觀察興趣。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "看資料需要分流時的習慣",
          "description": "想想同事如何知道可用資訊。",
          "purposeHint": "把評估變成協作提問。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "家庭服務",
          "href": "/zh-TW/career/jobs/marriage-and-family-therapists"
        },
        {
          "label": "個別服務",
          "href": "/zh-TW/career/jobs/mental-health-counselors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "夫妻或家庭諮商和個別心理支持不同在哪？",
        "answer": "家庭工作著重關係與共同需求，個別支持關心一個人的目標和追蹤。實際工作要看資格及服務內容。"
      },
      {
        "id": "question-2",
        "question": "共同約時間可以共用當事人的個別資料嗎？",
        "answer": "要按自願同意與權限確認，只傳核可的資訊。個別紀錄不會因共同排程就自動共用。"
      },
      {
        "id": "question-3",
        "question": "表 3 和表 18 能看出兩個職稱差額嗎？",
        "answer": "拆底薪、保證會談次數、晚間加給、取消、紀錄及督導費。婚家端可核共同目標、多人協調和關係會談紀錄是否反映職等；個別諮商端可核個案文書、督導與責任範圍。單純排時段或收表、沒有接案回饋，不能當作同等實務經驗。同縣市同級以保底時數和固定給付年化，取消、進修、督導及未給付的行政工時另列。"
      },
      {
        "id": "question-4",
        "question": "臺灣有和美國 LMFT 一樣的執業資格嗎？",
        "answer": "沒有直接對應的獨立身分。執行心理師業務仍應核心理師資格及實際業務範圍。"
      },
      {
        "id": "question-5",
        "question": "系統可以自行決定分享資料嗎？",
        "answer": "工具可協助排程、提示漏簽和缺資料。記錄權限仍要依個別同意和單位安排查核。"
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "家庭共同進度和個人紀錄可以放同一張回條嗎？",
        "answer": "家庭或伴侶支持可以依共同同意處理關係和家庭安排，但個別服務仍有個人目標和受限資料。若只授權向協調者回覆家庭共同狀態，就不讓對方一起看見數字、細節或未經同意的內容。找工作時先核工作屬於方案行政、輔導支持或心理師業務，再按《心理師法》及聘用規則看資格、督導和紀錄。可以請機構說明誰核同意、何時需轉介及遇到兩人意見不同如何留存。口頭知道有需求不等於能從事相關業務。"
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "從家庭服務轉向個別諮商時，作品應保留哪些線索？",
        "answer": "可用紙上情境示範需求、同意或後續安排如何交接。家庭份寫共同目標、哪項有兩人確認、可以讓誰查看；個人份寫當次觀察、是否需下一次核對和讀者。簡歷查必要訓練、執業和督導另列，不以曾經協作當成得到資格。面談時核所在機構怎樣做個人與共同紀錄的存取、誰確認提高權限，以及如何在有疑問時交接。兩份職缺也可能有不同時段、文書責任和受訓費用，依書面給付和實際有薪時間對齊。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣心理專業與支持服務資料",
        "links": [
          {
            "label": "家庭服務工作活動",
            "href": "https://www.onetonline.org/link/summary/21-1013.00",
            "note": "同語舊稿的美國任務參照；時段為模擬。"
          },
          {
            "label": "個別支持活動參照",
            "href": "https://www.onetonline.org/link/summary/21-1014.00",
            "note": "美國職務對照，用於區分工作對象。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "勞動部表 3 與表 18",
        "links": [
          {
            "label": "勞動部工業及服務業表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "看社工師、心理專業人員合併職類。"
          },
          {
            "label": "醫療保健及社會工作服務業表 18",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "核同職類的行業樣本。"
          }
        ]
      },
      {
        "id": "tw-role-authority",
        "title": "臺灣資格與權責原文",
        "links": [
          {
            "label": "心理師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
            "note": "第 13–19 條區分業務範圍、紀錄、轉介及個案同意。"
          }
        ]
      },
      {
        "id": "public-practice-underlying-documents",
        "title": "職務與實務原始資料",
        "links": [
          {
            "label": "心理師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
            "note": "依實際業務查心理師資格、範圍與相關義務。"
          }
        ]
      },
      {
        "id": "local-joint-and-individual-settings",
        "title": "臺灣個別與家庭服務的場地、時數和收費",
        "links": [
          {
            "label": "桃園市政府公報｜心理治療暨諮商收費標準",
            "href": "https://gazette.tycg.gov.tw/TYBulletin/Doc/11519.pdf?v=104217",
            "note": "115 年第 19 期第 54 頁，個別及伴侶／家庭各列 50 分鐘，前者每次、後者每組，均為最高收費。"
          },
          {
            "label": "旭立｜個別及伴侶家庭服務與收費",
            "href": "https://www.shiuhli.org.tw/counseling/service",
            "note": "諮商費用說明列兩種服務的期間、場地相關費用及逾時，屬機構對來訪者的收費。"
          },
          {
            "label": "政大｜道南心理治療所服務類別",
            "href": "https://daonan.psy.nccu.edu.tw/theme.aspx",
            "note": "同一機構可看個別、伴侶與家庭諮商，亦列專業督導。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "conservation-scientists-vs-soil-and-plant-scientists",
    "locale": "zh",
    "title": "自然保护科学家 vs 土壤与植物科学家：问是否要为地块方案负责",
    "description": "自然保护科学家把保护要求、土地使用方和现场监测汇成地块管理建议。土壤与植物科学家围绕明确问题设计观测并解释差异。一个主要交方案和监测计划，一个交可复查的研究证据。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "自然保护科学家把保护要求、土地使用方和现场监测汇成地块管理建议。土壤与植物科学家围绕明确问题设计观测并解释差异。一个主要交方案和监测计划，一个交可复查的研究证据。",
      "roleA": {
        "badgeTitle": "自然保护科学家",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "保育侧",
        "keywords": "资源管理、保护监测、协同"
      },
      "roleB": {
        "badgeTitle": "土壤与植物科学家",
        "riasecLabel": "霍兰德 前三维 IRC · 档案码 IR",
        "aliases": "研究侧",
        "keywords": "采样设计、试验记录、问题分析"
      },
      "interviewBoundaryTitle": "问是否要为地块方案负责",
      "interviewBoundaryQuestions": [
        "决定管理措施的是哪个机构？",
        "谁审核采样设计和数据解释？",
        "什么时候两地观测不足以改方案？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IRC 与 IR。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "选管理方案与做研究",
      "summary": "现场条件要能支持管理判断。",
      "ariaLabel": "保育侧 / 研究侧",
      "leftZoneTitle": "保育侧",
      "leftSteps": [
        {
          "title": "核管理范围",
          "detail": "核地块位置、目标和用地范围。"
        },
        {
          "title": "列监测要求",
          "detail": "做措施排序，安排监测及管理沟通。"
        },
        {
          "title": "交保护方案",
          "detail": "交管理建议、计划及待会签条件。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "测量回到管理",
        "line1": "研究侧交记录与局限。",
        "line2": "实际改变管理由有权机构确认。"
      },
      "lowerBridge": {
        "title": "方案提出要查什么",
        "line1": "保育侧先写本轮目标、区域和用途。",
        "line2": "研究侧说明能做怎样的对照。"
      },
      "rightZoneTitle": "研究侧",
      "rightSteps": [
        {
          "title": "立采样问题",
          "detail": "从土壤或植物问题选可评估指标。"
        },
        {
          "title": "核可比记录",
          "detail": "按定义比对样点、测量和适用范围。"
        },
        {
          "title": "说明限制",
          "detail": "提交可复核的观察记录与研究说明。"
        }
      ]
    },
    "matrix": {
      "title": "地块责任和科研成果",
      "summary": "昆明的两份招聘能对读交件。西南调查规划院草原与生态修复岗分别列资源调查、规划设计和监测评估。昆明植物研究所的研究岗围绕土壤养分与植物互作组织问题。手上同有样地数据，保育方向可交现场范围、管理选项及持续监测计划，研究方向交数据可比性、可检验问题及解释限制。招聘所列岗位级别和聘用类型各有边界，面谈要问签约身份、外业频率与最后一份交件谁复核。\n\n选管理方案与做研究\n\n中国农科院资划所同时设耕地质量监测与保育、土壤植物互作和植物营养研究室。中科院生态环境研究中心的一份助理招聘还列生态修复效果制图和研究报告。用这些例子问清岗位做地块管理建议、解释土壤与植物观测，还是协助课题出图。\n\n从一处耕地或公共用地的变化选择工作。水土资源保护的人可核地貌、地块权属或管理安排、业主目标和过去维护，提出可在当地程序复核的措施。土壤及植物科学端问什么指标能解释变化，从样方、时间、植物品种或土壤条件报告观察。土地计划和研究结论分别提供决策依据，缺测时不把一处的测值直接移给另一处。\n\n需要补材料时，先明确将来由谁用。资源保护侧可画一块使用范围、保护优先事项、现场和维护责任，再列正式审批所需条件。科研侧可画观察分组、重复、测量方法和无法排除的干扰。若一个数据表同时被项目管理和研究团队引用，标明它适合描述现有情况，是否能用于解释差异还需要另外验证。\n\n面谈可看是否有区域计划、实际地块和允许公开的调查设计可读。希望多做土地保护的人，注意会不会有时间与土地经营者沟通，能否从项目启动看到维护。希望多做研究的人，问能否比较田间、温室或实验室成果，是否有可追溯记录以及何时允许做同行或导师复核。实际工作范围比宣传一个总体成果有价值。\n\n要换方向，可准备两类作品。一份用已有地块底图讲怎样确定保护目标、谁负责落实和检查；另一份用自制数据讲为什么观察差异还不足以判断原因，列下一次要测的变量、控制或可比样方。样本可以用公开或纸面材料，禁止拿真实土地或实验授权覆盖其他用途。讨论植物培育与试验的岗位可聚焦记录和判断，不自行扩大实验任务。\n\n薪酬比较要核受雇对象和季节性。公务或科研事业单位、项目承包和民间农业企业工作期限可能不同。把固定薪酬、驻点、野外季节、交通与加班分开；进一步问职级是依据项目管理、能否交合规原件、数据分析或研究负责程度。若工作只采样或抄数据而看不到下一轮判断，问要多久能在带教下完成更完整的交付。\n\n工作对象还决定沟通难度。土地保护方案的读者可能是经营者、项目管理单位和资助方，重点在限制、预算及谁维护；科学记录的读者需要知道结果是否可重复，在哪些地点和作物上仍未验证。用同一个地方的例子试写两份短件，再决定你更愿长期对着实际执行方案，还是比较证据质量与可推广范围。\n\n例如地块管理者说雨后有水土流失，可以做一条观察记录，查天气、现场范围、历史利用以及哪一次受到影响。保育端要看能否按真实资源与责任设计维护，研究端要处理观测代表性与重复是否足以支持解释。记下同一份地图图层的版本、位置和来源，不直接从公开显示推断局部状况、法定范围和实施结论。\n\n从试验设计的工作看，某处记录的作物或土壤可能按时间、品种和管理方式逐步变化。将对照和处理单列，并写哪些数据已负责核查，哪些只从种植日志得到。若出现不同批次、仪器或抽样日期，先问是在描述差异、建立可复现实验还是解决现场管理。可把解释候选调成可验证问题，不用在求职时开展实际田间或实验操作。\n\n土地经营者、农业服务与科研单位收到成果后各有工作。自然保护材料强调位置、已核约束、是否有采纳的责权和后续反馈。科研材料强调来源、方法、缺失和哪个样本能代表哪个条件。若团队希望一人承担两类，要写清做的是共同资料基础还是两份独立受理的结果。两种工作各自进阶的依据不只看外业次数。\n\n准备面试时，可分别核公开项目说明和一份论文补充材料，不把单独一项分区或政策误认为全国代表。想看保护规划，追到地块、使用者、可实施措施到监测的周期，问有没有机会跟完。想看土壤植物研究，问谁定分组、谁核原始记录、是否可以调整分析或明确保留不确定。将所学资质与实际被授权的事情分开。\n\n薪资受到聘期和外业费用影响。对土壤植物研究，项目经费、采样与记录、整理及发表可以占不同的时间；对自然保护，单位和场址的沟通、现场通行及维护跟踪也不都在办公时段。让目标单位说明哪些算有薪、交通与住宿补贴谁承担。计划若尚未批复，当作条件而不写为工资，按合同中可见的月数和时数算。\n\n长期想从描述变成独立建议，还可核地图是谁提供、结果能影响哪类下游行动。土地保育结果是否转给管理人，科研结论是否能回到方法或数据版本，各自需要相应审核。\n\n自然保护地岗位可以对读调查监测指标与保护成效评估。前者要说明观测范围、条件和取得的数据，后者也要以管理对象、措施和可核结果作判断。土壤研究可看中国农业科学院资源区划研究所公开的土壤肥料检测方法及农业生态业务。仅有植被覆盖记录时，不能直接证明土壤性质或管理措施的成效。",
      "roleAColumn": "保育侧",
      "roleBColumn": "研究侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "核地块位置、目标和用地范围。",
          "roleB": "从土壤或植物问题选可评估指标。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "做措施排序，安排监测及管理沟通。",
          "roleB": "按定义比对样点、测量和适用范围。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "保护区域决定按制度和责任机构作出。",
          "roleB": "报告说清证据，审批与验收另有负责者。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交管理建议、计划及待会签条件。",
          "roleB": "提交可复核的观察记录与研究说明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "踏勘受地形、天气和人员协调影响。",
          "roleB": "田间窗口、实验室及数据时间要协调。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "说明一条观测怎么进入一个管理建议。",
          "roleB": "识别样地条件未齐为何影响结论。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "问监测频次、出差与土地管理方协调。",
          "roleB": "问采样、实验室和分析分工。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "两块地的植被覆盖有差，但少了一张管理记录",
      "summary": "两块地的植被覆盖观测不同，管理条件有缺项。",
      "triggerLabel": "两地差异：",
      "triggerBody": "可比观测数量有，灌溉记录尚不齐。",
      "triggerCaveat": "只判读模拟记录，不到现场或操作。",
      "rows": [
        {
          "stage": "自然保护",
          "roleLabel": "保育侧",
          "tone": "roleA",
          "verifiedFacts": "现场覆盖数可以读出。",
          "openGaps": "管理差异原因未清。",
          "actionAndApproval": "保留现行安排，提补证后再议。"
        },
        {
          "stage": "土壤植物",
          "roleLabel": "研究侧",
          "tone": "roleB",
          "verifiedFacts": "同一方法的观测可作描述。",
          "openGaps": "缺少一处灌溉记录。",
          "actionAndApproval": "报告比例以及不能推出的结论。"
        }
      ],
      "recoveryAcceptanceTitle": "通过的依据",
      "recoveryAcceptanceCriteria": "交件写实际观察、适用范围、缺项及方案决定人。",
      "defenseLayerNote": "纸面比例不能确认因果或授权现场干预。"
    },
    "payAndCerts": {
      "title": "行业工资背景与外业条件",
      "summary": "用同一统计单位总体看背景，不算成两职工资。",
      "salaryHeading": "2025 水利环境公共设施与科研服务行业",
      "salaryBody": "国家统计局中国大陆 2025 年水利、环境和公共设施管理业年平均为城镇非私营单位人民币 70,172 元、私营 49,527 元，科学研究和技术服务业分别为 182,064 元、83,560 元。\n\n这是两组行业和单位统计，不能用于两份岗位的工资差。\n\n看工作机会时，按相同周期比较固定工资、外业补贴、住宿差旅和季节性工时。",
      "certs": [
        {
          "name": "自然保护地调查项目的技术条件",
          "officialScope": "生态环境部技术规范适用于自然保护地生态环境调查与观测，提供调查与记录的技术范围。",
          "workplaceBoundary": "项目可能要求相关专业、现场调查经历和本机构培训。规范是项目方法依据，招聘与最终成果审批由项目单位确认。",
          "verificationTips": "询问具体调查对象、预期交付和证据复核人，再用可分享的调查记录展示能力。",
          "officialLinks": [
            {
              "label": "生态环境部自然保护地调查与观测规范",
              "href": "https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/stzl/202309/t20230920_1041313.shtml",
              "note": "核对规范适用范围和调查对象。"
            }
          ]
        },
        {
          "name": "农业资源研究的岗位训练",
          "officialScope": "中国农业科学院农业资源与农业区划研究所章程列出农业资源、区划和相关研究职能。",
          "workplaceBoundary": "这一院所范围可帮助选择研究团队。实际土壤或植物研究岗位需要的学位、方法训练和报告责任以招聘材料为准。",
          "verificationTips": "问岗位更看重土壤测定、作物试验还是资源调查，并展示能区分样地条件与解释范围的报告。",
          "officialLinks": [
            {
              "label": "中国农科院农业资源与农业区划研究所章程",
              "href": "https://iarrp.caas.cn/bsgk1/zhszc/index.htm",
              "note": "见该研究所职能及研究对象。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问岗位的外业和研究安排",
      "interviewChecklistQuestions": [
        {
          "label": "保育侧",
          "question": "外业、出差与节假日如何计工时？"
        },
        {
          "label": "研究侧",
          "question": "采样季与资料分析时段怎样分配？"
        }
      ]
    },
    "checklist": {
      "title": "先选愿意做的管理或研究交件",
      "summary": "看外业目的、沟通对象和论文外的成果。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核管理范围",
          "summary": "说明一条观测怎么进入一个管理建议。",
          "interviewQuestions": [
            "决定管理措施的是哪个机构？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "立采样问题",
          "summary": "识别样地条件未齐为何影响结论。",
          "interviewQuestions": [
            "谁审核采样设计和数据解释？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "列监测要求",
          "summary": "问监测频次、出差与土地管理方协调。",
          "interviewQuestions": [
            "有地块沟通或保护要求的固定协作人吗？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核可比记录",
          "summary": "问采样、实验室和分析分工。",
          "interviewQuestions": [
            "天气不好时谁能调整采样窗口？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "什么时候两地观测不足以改方案？"
      ],
      "crossTrackNote": "兼两类职责时区分技术审核和管理决定。",
      "offlinePrintHint": "用去标识的地块记录或样点比较做作品。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 两块样地的覆盖差",
      "summary": "用模拟计数单写两份便笺，不能作现场结论。",
      "publicLinks": [
        {
          "label": "自然保护任务原文",
          "href": "https://www.onetonline.org/link/summary/19-1031.00#Tasks",
          "note": "美国职业参考，题面为模拟观测。"
        }
      ],
      "factSummary": "模拟 C4，东西两样地同面积、同一周、同覆盖定义，各看 20 点。东地覆盖 13 点、西地 8 点。东地有灌溉历史，西地无记录。\n\n覆盖率为覆盖点数除以 20。现行管理不变，由项目负责人决定变更。研究只报告观测，不能从现有材料认定灌溉效果。\n\n模拟样区记录分位置、观察周、植被定义、被覆盖点数、总点数和管理背景。两样区的面积、观察期及定义相同，可按同分母并列覆盖率；西侧管理记录缺页，不能用东侧灌溉史代填。保育轨提交是否保留当前方案以及补证请求；研究轨交观察差异与不能判因的理由。两轨各留样点编号、欠缺项及确认人，数据不能越过程序当作管理命令。\n\n观察表的起止记录一致，两个点位未标新管理许可。保育交件留定期观察者和待补的历史记录，维持原做法；研究交件用并列比率和分母说明差距，并区分缺少西侧原件与没有灌溉两种状态。灌溉栏没填就是资料缺漏，不能抄东区或自行填否。未有项目负责人确认前，示意图和这一周的观察都只交内部复核，不能改管理计划。",
      "taskA": {
        "title": "写管理意见",
        "instruction": "算两地比例，说明需要从现场补哪份记录及决定人。"
      },
      "taskB": {
        "title": "写观测比较",
        "instruction": "算比例和百分点差，解释缺项及为何不能判断因果。"
      },
      "rubricTitle": "保护任务参考",
      "rubricPassRule": "写出共同分母、缺项及各自责任。",
      "rubricItems": [
        "共同：采用同样点数。",
        "共同：灌溉记录保留待核。",
        "保护：明确管理决定人。",
        "研究：区分观测差与因果。"
      ],
      "sampleAnswerA": "东地 13/20=65%，西地 8/20=40%，差 25 个百分点。先保持现行管理，找西地灌溉历史后交项目负责人。",
      "sampleAnswerB": "13÷20＝65%，8÷20＝40%。观察差 25 个百分点，西地历史缺失，不能判断原因。",
      "publicLinksHeading": "工作资料：",
      "factSummaryHeading": "离线题况：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "找自然资源与土壤研究岗位",
      "summary": "用管理目标与测量问题挑候选。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较保护或农研邻近岗位",
          "description": "看常做地块方案还是观测分析。",
          "purposeHint": "先找一份能说明分工的成果。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "存地块与采样问题",
          "description": "分别写要谁补资料和谁定措施。",
          "purposeHint": "面谈核实际权限。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "比较 IRC 与 IR 活动",
          "description": "试一份保护建议或一张观测对照。",
          "purposeHint": "看想重复哪类任务。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "回想证据有缺项时",
          "description": "考虑如何向管理方解释不能作的结论。",
          "purposeHint": "追问外业与分析支援。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "保育侧",
          "href": "/zh/career/jobs/conservation-scientists"
        },
        {
          "label": "研究侧",
          "href": "/zh/career/jobs/soil-and-plant-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "自然保护和土壤植物科学怎么区别？",
        "answer": "自然保护要根据证据做地块管理与监测建议，土壤与植物科学解决特定研究问题并说明观测或试验结果。"
      },
      {
        "id": "question-2",
        "question": "单次观测能定治理措施吗？",
        "answer": "要看有无同条件证据、适用范围和正式权限。一次结果可确定补查方向。"
      },
      {
        "id": "question-3",
        "question": "行业平均表示哪个岗位赚得多吗？",
        "answer": "把季节聘期、固定给付、外业差旅、过夜和项目续聘奖金分开。保育岗位看是否负责样地管理建议、监测记录复核；土壤植物研究看是否负责采样设计、样品质量或分析报告；这些可核进岗位级别或续约评估。只跑点或清洁样品、看不到方案和结果复核的工作积累有限。按同地区同级保证聘周折固定收入，以全部付费工时算比较基数，另列外出、设备和自费培训。"
      },
      {
        "id": "question-4",
        "question": "面谈可展示什么？",
        "answer": "可展示保护地块的监测计划，或能回查的样点对照与局限。"
      },
      {
        "id": "question-5",
        "question": "软件能决定样地差异的原因吗？",
        "answer": "工具可做图、算比例并标记缺测。因果解释和管理决定仍需相应人员核证。"
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "保育建议与土壤研究为什么都需要原始样点？",
        "answer": "保育人员要从土地利用、管理目标、现场限制和已有措施确定备选做法，说明下一步需要谁采纳并验证。土壤与植物研究者要确定观察范围、变量与比较能否回答问题，特别要分开测量差、样地历史和管理效果。一个样点的覆盖率高，不能单独证明某种作法造成改善。建议保留当前做法也可附待补证据和下次观察，而不是一概根据某次比例改变。看工作时问谁维护长期田间记录、谁设计分析、结果送往管理者、发布者还是给土地使用者参考。"
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "现场工作、取样记录和写报告如何体现在聘用条件？",
        "answer": "比岗位别只看研究或保育标题。有人主要现场协调、回看地块与管理行动，有人做数据整理、实验研究及报告，有人把这几条都列为日常职责。分别核外勤地区、时间、交通工具、保险和培训，工作经费的聘期也要列出。材料可以用公开地图与样点表来展示你对地点、时间、样本、分母或未知变量的理解，不接触真实私人农地。有完整验证和协调机会的职位，与只复制数值或作图的职位对后续发展帮助不同。"
      }
    ],
    "sourceGroups": [
      {
        "id": "same-market-role-documents",
        "title": "昆明保育与土壤植物研究招聘原件",
        "links": [
          {
            "label": "国家林草局｜西南调查规划院岗位 3604/3605",
            "href": "https://www.forestry.gov.cn/u/cms/zny/202610/23095707yzvk.pdf",
            "note": "昆明草原和生态修复岗位分别列资源调查、规划设计、监测评估。"
          },
          {
            "label": "中科院昆明植物研究所｜科研人员岗位说明",
            "href": "https://kib.cas.cn/rczp/ybgw/202608/t20260825_8265065.html",
            "note": "岗位方向用土壤养分与植物互作问题组织研究，说明研究背景要求。"
          }
        ]
      },
      {
        "id": "local-source-comparison",
        "title": "同市场职位与工作原件",
        "links": [
          {
            "label": "中国农科院资划所｜正式研究室与方向",
            "href": "https://iarrp.caas.cn/bsgk1/yjsjs1/index.htm",
            "note": "核耕地质量监测与保育以及土壤植物互作两个研究室。"
          },
          {
            "label": "中国科学院生态环境研究中心｜生态修复成效研究招聘",
            "href": "https://rcees.cas.cn/tzg/zszp/202606/t20260629_8234517.html",
            "note": "研究助理岗位的空间制图、数据处理与报告，不代表全行业。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "地块管理和研究原证",
        "links": [
          {
            "label": "自然保护任务原文",
            "href": "https://www.onetonline.org/link/summary/19-1031.00#Tasks",
            "note": "美国职业参考，题面为模拟观测。"
          },
          {
            "label": "土壤与植物科学家任务",
            "href": "https://www.onetonline.org/link/summary/19-1013.00#Tasks",
            "note": "美国职业参考，核制定试验及数据解释。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 水利环境公共设施与科研服务行业",
        "links": [
          {
            "label": "国家统计局 2025 行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇私营及非私营单位分别查对应行业。"
          }
        ]
      },
      {
        "id": "cn-occupational-primary",
        "title": "保护地调查与土壤研究本地出处",
        "links": [
          {
            "label": "生态环境部《自然保护地生态环境调查与观测技术规范》",
            "href": "https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/stzl/202309/t20230920_1041313.shtml",
            "note": "国家生态环境标准 HJ 1311—2023，适用于各级各类自然保护地的生态环境调查及观测。"
          },
          {
            "label": "生态环境部：国家公园与自然公园保护成效评估技术规范释义",
            "href": "https://www.mee.gov.cn/ywdt/zbft/202601/t20260113_1140574.shtml",
            "note": "两类保护空间的评估对象、指标和评估输出。"
          },
          {
            "label": "中国农业科学院农业资源与农业区划研究所章程",
            "href": "https://iarrp.caas.cn/bsgk1/zhszc/index.htm",
            "note": "第五条列土肥水、土壤肥料质量及检测方法等研究业务。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "conservation-scientists-vs-soil-and-plant-scientists",
    "locale": "en",
    "title": "Conservation Scientist vs. Soil and Plant Scientists: Ask who makes the land-use recommendation",
    "description": "A conservation scientist connects site evidence, landowner goals and program requirements to a management recommendation. A soil or plant scientist designs the observation or trial and explains what the measurements support. Ask whether the opening owns the land plan or the study behind one part of it.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A conservation scientist connects site evidence, landowner goals and program requirements to a management recommendation. A soil or plant scientist designs the observation or trial and explains what the measurements support. Ask whether the opening owns the land plan or the study behind one part of it.",
      "roleA": {
        "badgeTitle": "Conservation Scientist",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Conservation",
        "keywords": "Stewardship plan, habitat, monitoring"
      },
      "roleB": {
        "badgeTitle": "Soil and Plant Scientists",
        "riasecLabel": "Holland top 3 IRC · profile code IR",
        "aliases": "Soil science",
        "keywords": "Sampling, soil properties, plant response"
      },
      "interviewBoundaryTitle": "Ask who makes the land-use recommendation",
      "interviewBoundaryQuestions": [
        "Which site decisions can the field scientist make?",
        "Who designs a trial and approves a report?",
        "When can one season's record change a management plan?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IRC and IR. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Land stewardship or an evidence question",
      "summary": "The site team needs a management decision based on a comparable observation.",
      "ariaLabel": "Conservation / Soil science",
      "leftZoneTitle": "Conservation",
      "leftSteps": [
        {
          "title": "Locate the site",
          "detail": "Inspect site maps, management objectives and stakeholder requirements."
        },
        {
          "title": "Plan stewardship",
          "detail": "Prioritize land and water stewardship and specify monitoring under the program."
        },
        {
          "title": "Check follow-through",
          "detail": "Prepare a plan, monitoring schedule and unresolved implementation questions."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Evidence returned",
        "line1": "The science team gives counts, shared method and unresolved conditions.",
        "line2": "The plan owner decides whether to seek more evidence before changing the management plan."
      },
      "lowerBridge": {
        "title": "Study requested",
        "line1": "Identify the site objective and conditions to record.",
        "line2": "Measurement design belongs to the science team."
      },
      "rightZoneTitle": "Soil science",
      "rightSteps": [
        {
          "title": "Set the question",
          "detail": "Start from a specific research or monitoring question."
        },
        {
          "title": "Compare the records",
          "detail": "Compare plots and methods, check measurements and report limits."
        },
        {
          "title": "Report limitations",
          "detail": "Provide a sampling record, analysis and evidence needs."
        }
      ]
    },
    "matrix": {
      "title": "Plan responsibilities versus research outputs",
      "summary": "Land stewardship or an evidence question\n\nUse one field with an observed change to separate the roles. A conservation scientist may need to align the landowner’s goals, site condition, management practice and implementation partner. A soil or plant scientist may need to identify the reason a measured response differs across plots, checking plant history, water records, sampling conditions and what can be repeated. The conservation decision asks what is feasible and where it would apply; scientific interpretation asks how far the evidence goes.\n\nMention the audience when you design a work sample. A conservation record can show mapped conditions, an owner’s stated objective and a proposed action that requires local review. A research note can show the measurement method, the source of missing observations, what comparison is available and why an unmeasured variable still matters. Both can describe a real constraint without asserting cause from coincidence. If the files use the same map, keep the map version and ground observations available to the other team.\n\nLook at when the job enters and leaves a project. Someone maintaining maps alone may not see whether a landowner can act on a plan, how a district reviews it or whether later work matches it. Someone assigned to collect measurements may have little visibility into experimental design, data quality review or interpretation. An interview can establish whether new staff have access to appropriate mentoring and can see approved results. Request a shareable example, or use a hypothetical parcel that does not disclose a client’s details.\n\nA role can change with season or employer. A conservation job may combine field visits, district coordination and planning; a research job may alternate between field records, data checks, written interpretation and methods review under different conditions. Use an actual work schedule rather than a generic statement about time outdoors. Ask what travel, site access and training are paid for, and whether compensation or contract extensions depend on funded work that is not yet guaranteed.\n\nCompare the route to greater responsibility. For conservation, skills can include discussing options with a land manager, understanding how implementation is verified and reconciling different site objectives. For research, skills can include explaining why a measurement belongs to a named group, keeping methods and versions reproducible, and describing unresolved sources of variation. Project planning and scientific interpretation can work together, but one competency does not grant the other’s authority.\n\nFor two offers, make a one-year calendar that captures field days, busy periods, hours of record work and the terms for remaining in the role. Compare base pay, guaranteed months, travel or accommodation, project funding, training expenses and eligibility for a higher grade. Two national occupational medians describe different workforces. They cannot account for whether a particular applicant can follow a plan to implementation or own the interpretation and presentation of a growing season’s records.\n\nIf a land manager reports a condition after a rainfall, check the date, the affected portion of the site, the exact source of the map and what is already known about management. Conservation planning uses that information to decide which options deserve local review. A research project may need repeated observations or a different comparison before explaining the effect. Leave both the observed facts and the proposed next step in the file. One map, graph or single visit does not establish a cause.\n\nPrepare a useful portfolio by adapting a public report and a deliberately simple, original example. For conservation, put landowner objectives, site conditions, likely implementation responsibility and monitoring on the same page. For research, state which conditions are comparable, how the variables were recorded, and what the available evidence fails to exclude. Use an identified reviewer. Good reporting means knowing where a model or layer can guide investigation and where local records are still required.\n\nLook for a review path in which staff can learn from the result. A district may offer access to a planner and a land manager; a research or production team may offer data review and methods discussion. Both can ask new staff to produce careful observations before interpreting them. Ask when the job starts expecting more, what can be done independently and whether you can learn from prior approved examples. Check permission before reusing field notes or results.\n\nCompare the offer through the full work cycle. A field project has transportation, access and later reporting, while a laboratory or research job may be tied to testing calendars, fixed funding and supervision. Before assuming that a high hourly rate implies higher annual pay, count guaranteed work, expense reimbursement, actual field or lab hours and the benefit of being able to review outcomes. Additional renewal or publication time belongs in its own conditional line.\n\nA reader of a land management report may need a location, the owner’s objective and a feasible implementation route. A reader of a research report may need reproducible measures, a clear comparison and limits on how those data generalize. Give your reviewer an example of each. Ask whether an opening provides work with an actual plan or only a mapping or collection step. What you can learn to defend in a review matters alongside guaranteed paid time.",
      "roleAColumn": "Conservation",
      "roleBColumn": "Soil science",
      "expandButtonLabel": "Show 3 more: Limits, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Inspect site maps, management objectives and stakeholder requirements.",
          "roleB": "Start from a specific research or monitoring question.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Prioritize land and water stewardship and specify monitoring under the program.",
          "roleB": "Compare plots and methods, check measurements and report limits.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Work under the program and landowner authority for site decisions.",
          "roleB": "Study results support a decision within the measured scope.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Prepare a plan, monitoring schedule and unresolved implementation questions.",
          "roleB": "Provide a sampling record, analysis and evidence needs.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "South Yakima, Washington, illustrates district and site work. Guilford County, North Carolina, illustrates GIS and soil survey mapping.",
          "roleB": "An Oklahoma State barley research opening illustrates the narrower preparation sought for crop breeding.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Show how you link a management choice with a field observation.",
          "roleB": "Distinguish what was observed and what needs a comparable trial.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Ask whether most time goes to site visits or program administration.",
          "roleB": "Ask whether the opening emphasizes crop trials, land evaluation or laboratory work.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Two plots have different observed cover",
      "summary": "Two field plots have different cover observations and one missing condition record.",
      "triggerLabel": "Incomparable conditions: ",
      "triggerBody": "The program lead needs a comparison; one plot lacks an irrigation history.",
      "triggerCaveat": "Use simulated counts and labels only. No field intervention or live experiment is part of this case.",
      "rows": [
        {
          "stage": "Site work",
          "roleLabel": "Conservation",
          "tone": "roleA",
          "verifiedFacts": "The two counts and area are on the same worksheet.",
          "openGaps": "Evidence is missing about a management condition.",
          "actionAndApproval": "Ask for that record while retaining the current plan."
        },
        {
          "stage": "Science work",
          "roleLabel": "Soil science",
          "tone": "roleB",
          "verifiedFacts": "Plot cover can be compared descriptively under the stated counting rule.",
          "openGaps": "The data do not establish why cover differs.",
          "actionAndApproval": "Report the proportions and request the missing site record."
        }
      ],
      "recoveryAcceptanceTitle": "Decide what can be shared",
      "recoveryAcceptanceCriteria": "State the observation scope, uncertainty and which person owns the land decision.",
      "defenseLayerNote": "A plot difference can justify another observation. It does not establish causation or grant authority to alter the site."
    },
    "payAndCerts": {
      "title": "May 2025 national employee benchmarks",
      "summary": "Look at field seasons and classification before comparing a specific offer.",
      "salaryHeading": "U.S. annual wage medians for two SOCs",
      "salaryBody": "U.S. May 2025 OEWS annual medians are $73,010 for Conservation Scientists (19-1031) and $78,850 for Soil and Plant Scientists (19-1013). The $5,840 difference describes the national employee estimates. OEWS excludes self-employment. National annual wages at P10, P25, P50, P75 and P90, in that order. Conservation scientists: $47,550, $57,700, $73,010, $91,560, $110,410. Soil and plant scientists: $48,680, $61,660, $78,850, $103,740, $138,120.\n\nCompare base pay and the paid work calendar. Include travel, overnight field work, seasonal appointments and laboratory responsibilities when checking actual hours.\n\nFor entry, BLS lists a bachelor's as typical. Specialized research openings can ask for different preparation. Work scope and employer requirements matter.",
      "certs": [
        {
          "name": "NRCS Technical Service Provider certification",
          "officialScope": "The USDA Natural Resources Conservation Service certifies providers for specified services such as conservation planning activities and design and implementation activities.",
          "workplaceBoundary": "This is a program qualification for the service approved by NRCS. A general conservation job may have a different employer or approval chain.",
          "verificationTips": "If a posting names NRCS-funded work, ask for the practice, service scope and applicable state criteria.",
          "officialLinks": [
            {
              "label": "NRCS: How to Become a Technical Service Provider",
              "href": "https://www.nrcs.usda.gov/getting-assistance/technical-assistance/technical-service-providers/how-to-become-a-tsp"
            }
          ]
        },
        {
          "name": "Certified Professional Soil Scientist (CPSS)",
          "officialScope": "The Soil Science Society of America requires relevant education, post-degree experience and the Fundamentals of Soil Science exam for CPSS.",
          "workplaceBoundary": "Some jurisdictions have their own soil-science credential rules. A CPSS is distinct from an employer’s permission to sign a specified field or lab report.",
          "verificationTips": "Check the state board for the target assignment, and ask which records you will prepare or sign.",
          "officialLinks": [
            {
              "label": "Soil Science Society of America certification requirements",
              "href": "https://www.soils.org/certifications"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Check employment and field terms",
      "interviewChecklistQuestions": [
        {
          "label": "Conservation",
          "question": "How does the offer account for seasonal visits?"
        },
        {
          "label": "Soil science",
          "question": "Is field work, analysis or lab coordination the larger time commitment?"
        }
      ]
    },
    "checklist": {
      "title": "Compare stewardship planning with field science",
      "summary": "Use evidence, contact with land managers and research time to check the assignment.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Locate the site",
          "summary": "Show how you link a management choice with a field observation.",
          "interviewQuestions": [
            "Which site decisions can the field scientist make?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Set the question",
          "summary": "Distinguish what was observed and what needs a comparable trial.",
          "interviewQuestions": [
            "Who designs a trial and approves a report?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Plan stewardship",
          "summary": "Ask whether most time goes to site visits or program administration.",
          "interviewQuestions": [
            "Can the service unit arrange landowner visits in predictable windows?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Compare the records",
          "summary": "Ask whether the opening emphasizes crop trials, land evaluation or laboratory work.",
          "interviewQuestions": [
            "How do you handle sample deadlines when weather delays collection?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "When can one season's record change a management plan?"
      ],
      "crossTrackNote": "A hybrid appointment still needs a clear authority for making and signing the applicable plan.",
      "offlinePrintHint": "Bring an anonymized site monitoring plan or a plot analysis."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · what does a cover count show?",
      "summary": "Use a simulated observation sheet and leave land management for the named program lead.",
      "publicLinks": [
        {
          "label": "Conservation occupational tasks",
          "href": "https://www.onetonline.org/link/summary/19-1031.00#Tasks",
          "note": "U.S. tasks. The counts below are simulated."
        }
      ],
      "factSummary": "Practice plots C4. East and west each use 20 observation points in the same week with the same definition of plant cover. East has 13 covered points, west has 8. East irrigation history is recorded; west is missing. Both plots have the same area.\n\nCover share is covered points divided by 20. The current plan stays in force until the program lead confirms a change. A science note may compare observations but must not claim an effect of irrigation from these records.\n\nThe practice observation sheet separates plot ID, observation window, cover definition and the numerator and denominator. Record the irrigation history only where it is supplied. Keep the missing west record flagged even if the arithmetic is complete. State which result is a description and which management decision awaits the program lead. The matched area and observation method support a descriptive comparison, not a causal conclusion.\n\nThe West sheet lacks a management-history entry. Its empty field is not evidence of no irrigation. List the count and denominator for both sites, keep the proposed action within the current policy, and record that only the program lead can authorize an amended plan.",
      "taskA": {
        "title": "Write a management note",
        "instruction": "Compare the recorded shares and say what goes to the program lead before any plan change."
      },
      "taskB": {
        "title": "Write an evidence note",
        "instruction": "Calculate shares and their percentage-point difference. Identify the missing context and why the data do not show cause."
      },
      "rubricTitle": "Site work reference",
      "rubricPassRule": "Both use the same observation denominator and distinguish observation from decision.",
      "rubricItems": [
        "Both: compare using 20 per plot.",
        "Both: retain the missing context as unresolved.",
        "Site: leave the decision with the program lead.",
        "Science: distinguish observation from cause."
      ],
      "sampleAnswerA": "East 13/20 = 65%, west 8/20 = 40%, a 25-percentage-point difference. Keep the current plan, request the west irrigation history and send the management recommendation to the program lead for a decision.",
      "sampleAnswerB": "East 13/20 = 65%, west 8/20 = 40%, a 25-point difference. The two plots were observed in the same week. Even if the missing west irrigation history is found, this two-plot comparison alone does not isolate irrigation from other differences between the sites. Keep the current plan until the program lead approves a change.",
      "publicLinksHeading": "Work reference: ",
      "factSummaryHeading": "Desk inputs: ",
      "sampleAnswerALabel": "Track A sample: ",
      "sampleAnswerBLabel": "Track B sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore land and crop work at different scales",
      "summary": "Keep one site and one research question in view.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Compare other natural resource roles",
          "description": "Find jobs that plan stewardship or study a measured condition.",
          "purposeHint": "Check the expected work product.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save one field and one study question",
          "description": "Record what data matter and who owns the intervention decision.",
          "purposeHint": "Use the questions with employers.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore IRC and IR work",
          "description": "Try comparing map constraints and reviewing a sample table.",
          "purposeHint": "Name the activity you would repeat.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on limited data under deadlines",
          "description": "Think about how you communicate uncertainty.",
          "purposeHint": "Use feedback to ask about field support.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Conservation",
          "href": "/en/career/jobs/conservation-scientists"
        },
        {
          "label": "Soil science",
          "href": "/en/career/jobs/soil-and-plant-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What work product separates land conservation from soil science?",
        "answer": "A conservation scientist recommends and monitors stewardship. A soil and plant scientist produces research or field evidence that can inform a plan."
      },
      {
        "id": "question-2",
        "question": "Does a site count establish the best change?",
        "answer": "A count can establish a described observation. A decision needs enough comparable evidence, relevant program rules and the proper owner."
      },
      {
        "id": "question-3",
        "question": "Are the national medians a guide to a seasonal offer?",
        "answer": "List the guaranteed weeks, base, field allowance, overnight costs and any extension. Check whether conservation grade progression credits monitoring design or a reviewed site recommendation; for soil and plant science ask how sample QA, analysis and a documented report count. Applying labels or visiting points without participation in review may give less usable research experience. Compare same-region, same-level guaranteed pay and paid hours across the full appointment. Set aside conditional extensions and quantify unreimbursed field travel or lodging separately."
      },
      {
        "id": "question-4",
        "question": "Which roles are more research intensive?",
        "answer": "A soil or plant science opening may center on designing trials or analyzing observations. Research can also be part of conservation. Check the posted output."
      },
      {
        "id": "question-5",
        "question": "Can a mapping tool confirm a causal result?",
        "answer": "It can display observations and track locations. Scientists still verify measurement scope and approvers own land decisions."
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "How does a conservation plan use soil or plant evidence?",
        "answer": "A conservation planner works with an objective for land or resources, a site and applicable criteria. The NRCS conservation planning material illustrates how a plan can move from information about the site to considering alternatives with a land user. For soil and plant science, the deliverable can be a properly described observation, result and comparison. It must identify the measured property, its scope and what evidence would be needed to support a causal claim. Both roles can share a map, but a mapped pattern alone is not permission to change management or a reason to assert that a treatment caused it. Look for a job where you can access the evidence and see how it informs a specific decision."
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "How do you compare the schedule for field planning and research support?",
        "answer": "Consider the place and season the work covers, the field days and travel, and who owns the paperwork after a visit. A conservation opening may emphasize coordinating with land users and returning to check agreed practices. A research opening may emphasize documenting how samples or observations entered the records and explaining differences across conditions. Some employers combine those responsibilities. Ask about equipment transport, field shifts, safety training and which reports you can own. Compare guaranteed term, base and paid work days, including reporting and travel time where applicable. A national annual median is an employee distribution point, while seasonal pay or contract funding follows the written employer terms."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Land management and research tasks",
        "links": [
          {
            "label": "Conservation occupational tasks",
            "href": "https://www.onetonline.org/link/summary/19-1031.00#Tasks",
            "note": "U.S. tasks. The counts below are simulated."
          },
          {
            "label": "Soil and plant research tasks",
            "href": "https://www.onetonline.org/link/summary/19-1013.00#Tasks",
            "note": "See investigation, testing and interpretation."
          },
          {
            "label": "Typical U.S. occupation entry",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Education columns for both occupation codes."
          },
          {
            "label": "South Yakima Conservation District planner bulletin",
            "href": "https://www.governmentjobs.com/careers/washington/jobs/newprint/5481395",
            "note": "Washington position and apprentice example."
          },
          {
            "label": "Guilford County conservation manager bulletin",
            "href": "https://www.governmentjobs.com/careers/guilfordnc/jobs/newprint/5506575",
            "note": "North Carolina GIS and stewardship example."
          },
          {
            "label": "Oklahoma State barley research role",
            "href": "https://careers.pageuppeople.com/1216/cw/en-us/job/495071/post-doctoral-fellow-of-barley-breeding-and-genetics-bf9456",
            "note": "Specialized research role with doctorate expectations."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "U.S. annual wage medians for two SOCs",
        "links": [
          {
            "label": "Conservation scientist national OEWS",
            "href": "https://data.bls.gov/oesprofile/?major_group=190000&measure=13&occupation=191031&year=2025",
            "note": "May 2025 annual employee median for 19-1031."
          },
          {
            "label": "Soil and plant science national OEWS",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=190000&measure=13&occupation=191013&year=2025",
            "note": "May 2025 annual employee median for 19-1013."
          }
        ]
      },
      {
        "id": "public-practice-underlying-documents",
        "title": "Official practice examples",
        "links": [
          {
            "label": "USDA NRCS conservation planning",
            "href": "https://www.nrcs.usda.gov/getting-assistance/conservation-technical-assistance/conservation-planning",
            "note": "Land user engagement, planning scope and review."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Conservation scientists national wage table",
            "href": "https://www.onetonline.org/link/localwages/19-1031.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          },
          {
            "label": "Soil and plant scientists national wage table",
            "href": "https://www.onetonline.org/link/localwages/19-1013.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      }
    ]
  },
  {
    "pairId": "conservation-scientists-vs-soil-and-plant-scientists",
    "locale": "zh-TW",
    "title": "自然保育研究人員 vs 土壤與植物科學研究人員：面談先問主要負責哪一類成果",
    "description": "自然保育研究人員把棲地、管理範圍與監測整理成保育建議。土壤與植物科學研究人員針對特定問題記錄樣區與測量條件。前者要讓方案可往下審，後者要讓研究發現可回查。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "自然保育研究人員把棲地、管理範圍與監測整理成保育建議。土壤與植物科學研究人員針對特定問題記錄樣區與測量條件。前者要讓方案可往下審，後者要讓研究發現可回查。",
      "roleA": {
        "badgeTitle": "自然保育研究人員",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "保育端",
        "keywords": "棲地保育、空間規劃、監測"
      },
      "roleB": {
        "badgeTitle": "土壤與植物科學研究人員",
        "riasecLabel": "何倫 前三維 IRC · 檔案碼 IR",
        "aliases": "土壤植物",
        "keywords": "樣區、土壤資料及植物觀察"
      },
      "interviewBoundaryTitle": "面談先問主要負責哪一類成果",
      "interviewBoundaryQuestions": [
        "保育建議由哪個業管單位審查？",
        "哪些測量或分析需不同專業合作？",
        "兩地資料還缺什麼才可交評審？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IRC 與 IR。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "保育空間、監測和土壤植物研究",
      "summary": "先列需要維持的棲地及監測目的。",
      "ariaLabel": "保育端 / 土壤植物",
      "leftZoneTitle": "保育端",
      "leftSteps": [
        {
          "title": "核保育範圍",
          "detail": "查地點、管理區及需要協調的單位。"
        },
        {
          "title": "列空間及追蹤",
          "detail": "整理保育空間、棲地目標與追蹤做法。"
        },
        {
          "title": "送建議",
          "detail": "交管理選項、監測規劃與影響評估。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "研究資料回到管理",
        "line1": "同條件的觀測可成為下一輪會議的資料。",
        "line2": "管理變更要依機關與專案權責。"
      },
      "lowerBridge": {
        "title": "保育目標到觀測",
        "line1": "指出範圍、使用者和待確認資料。",
        "line2": "研究端把目的轉成可查核的測量問題。"
      },
      "rightZoneTitle": "土壤植物",
      "rightSteps": [
        {
          "title": "確認研究問題",
          "detail": "從要問的土壤或生長問題確認樣區。"
        },
        {
          "title": "核樣區條件",
          "detail": "整理測量方法與結果，列出侷限及待補資料。"
        },
        {
          "title": "交分析紀錄",
          "detail": "交可查的樣區及分析紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "保育方案與土壤植物研究的分工",
      "summary": "保育空間、監測和土壤植物研究\n\n兩種角色在同一地塊能共用圖資，先問要回答的是可落地的水土管理，還是土壤或作物變化的成因與限制。水土資源端會回到使用者的目標、坡面、用地和可維護的作法。土壤與植物研究要核地點、樣點、紀錄年份、含水與比對條件，才能說資料支持哪類解釋。單一場址會有本身的限制，勿拿地圖顏色直接當成測量。\n\n面談作品可用一份公用地圖及自己編寫的小資料表。在土地管理頁列業主希望改善的事、方案需核哪個工程或制度條件、後續誰追。研究頁列觀察分組、採集與方法缺口，說何種證據出現才有更可靠的答案。可以把大小和讀法寫在頁首，協作人幾分鐘能核內容。資料被拿去別處用時，要能查是否已獲授權。\n\n若職缺同時寫外勤和分析，問實際工作出勤、可接觸的原資料及退修由誰處理。保育工作可能要協調用地、巡查與資料交接；研究工作可能要把田間、溫室或試驗室的資料做成可複核的紀錄。會用工具只能協助畫分布或整理觀察。人要決定資料適用哪一版規格、還缺什麼，哪些地點和時段不能一起談。\n\n由助理往下一級走，核公司或研究單位怎麼交一件可覆核成果。只安排採樣或整理登錄，和能提出下一批觀察、比較不同分區或追到管理方案是否有落實，學習不同。希望轉土壤與植物研究，可多練如何建立可比條件；希望轉保育，則多練如何把同一資料解釋給土地使用者並記錄可行的下一步。\n\n兩種工作的準備成本要放回書面聘期。把月薪、專案期間、必要外勤、交通住宿、季節性時段及補貼分開。若部分經費還在申請，保障收入不把未確定的月份算進去。另查誰能採用結果、薪資會不會按可負責的地點、計畫、研究方法或成員數量調整。就算同縣市同名的職缺，外業和紀錄的分配也要依實際班表核。\n\n和下一個接手人溝通時，保育方案需要明確指出地塊範圍、業主或單位希望達成的目標、維護和下一次覆核。研究方則要說方法、哪些資料可覆用、有受限的比較或尚無法歸因的結果。用同一張底圖寫兩個讀者會要的答案，看自己更願意追管理執行、專案注意事項，或長時間重訪資料的來源與適用範圍。\n\n例如土地使用者說下過大雨後邊坡看起來有變化，可分查地點、地表、時間、所看到的圖層與前次紀錄。保育端關心怎樣能按位置和資源限制做改善；科學端關心資料是否能分出降雨、作物管理或其他變化所造成的差異。圖資可幫忙找要去確認的地方，不能單憑色塊就宣布原因。\n\n若資料來自數次量測，研究會需要看比對樣點是否同樣高低、品種或採集期間，有哪些實際測量記錄，哪些條件只在過程文字提到。保育端把能接受改變的人、有無維護或法定程序、資訊能否用於該地塊列出。雙方可談共同限制，但要分清研究結果和管理方案各自可採用到哪裡。\n\n在用人版職缺中，保育側有機會接觸計畫、用地聯繫、社區、農業與公共資源；研究側可跨業界、校所、實驗與田間。要問在當期會跟幾個成果、能不能拿到具書面評閱的交付與誰簽。專業訓練、有權進場與可依法簽某項工作分開看，不能把做過一次試驗寫成有全部工作權。\n\n職等也能從判斷範圍看。跟隊可練忠實記錄和整理原件，保育管理要能回溯變更、安排下一位與驗收；研究帶案要能寫方法、分組和資料界線。看面談提供的公開或已許可樣本，核交件讀者如何看已有和仍待補，能幫你判斷下一步要學管理、量測還是分析。\n\n評估待遇時查各階段要在那裡、有多少工時、其中哪些是保障。偏野外要核交通、住宿、氣候季節和可改排，偏研究要核資源、師資、報告期限及續聘。試用期給付、以件計價與計畫補助各自換算。把依研究經費或執行條件才可能獲得的部份獨立列，避免比較到表面上同額、實際工作期限不同。\n\n第一份交件也可以先跟一件保育建議及一張試驗紀錄，問後續調查有沒有收進原先資料，哪些測量會再另查，及哪些人可允許使用結果。\n\n農業部兩個單位的公開工作原件可對照。生物多樣性研究所的保育空間規劃研究室徵才列野外調查、GIS 與分析能力。林業試驗所森林經營組的工作則包括森林土壤、養分循環與長期觀測。面談可問兩種交件：用調查與地圖排序優先保育區，或用有條件的田間與資料紀錄檢驗土壤和植被問題。這兩份材料涵蓋不同單位與職級，一份是助理徵才，另一份是研究組任務。",
      "roleAColumn": "保育端",
      "roleBColumn": "土壤植物",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "查地點、管理區及需要協調的單位。",
          "roleB": "從要問的土壤或生長問題確認樣區。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "整理保育空間、棲地目標與追蹤做法。",
          "roleB": "整理測量方法與結果，列出侷限及待補資料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依合約與業管機關權責提出保育建議。",
          "roleB": "研究結果和由誰核管理措施要分開。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交管理選項、監測規劃與影響評估。",
          "roleB": "交可查的樣區及分析紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "現勘要配合天候、地點和計畫排程。",
          "roleB": "外業季節和實驗室排程會影響進度。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能用調查資料解釋建議。",
          "roleB": "標註哪些樣區可比及研究的範圍。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "核對現勘比率、監測時程及主管機關協調。",
          "roleB": "核研究樣區、設備和資料整理的分工。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "兩樣區覆蓋不一，西側缺一項背景",
      "summary": "兩筆覆蓋調查不同，西側樣區缺灌溉紀錄。",
      "triggerLabel": "觀測不同：",
      "triggerBody": "兩邊用同一覆蓋定義與點數，灌溉狀態仍不完整。",
      "triggerCaveat": "使用模擬點數表，無外業或現場操作。",
      "rows": [
        {
          "stage": "保育規劃",
          "roleLabel": "保育端",
          "tone": "roleA",
          "verifiedFacts": "兩側的點數可查。",
          "openGaps": "西側管理紀錄缺件。",
          "actionAndApproval": "保持現況，要求補紀錄後審查。"
        },
        {
          "stage": "植物研究",
          "roleLabel": "土壤植物",
          "tone": "roleB",
          "verifiedFacts": "可算描寫觀察的比例。",
          "openGaps": "不能證實成因。",
          "actionAndApproval": "列明西側紀錄缺項和比較範圍。"
        }
      ],
      "recoveryAcceptanceTitle": "送審前的紀錄",
      "recoveryAcceptanceCriteria": "留觀測結果、適用範圍及管理決定人。",
      "defenseLayerNote": "樣區觀察只支持描述，不是土地處置決定。"
    },
    "payAndCerts": {
      "title": "臺灣職類薪資與研究聘用",
      "summary": "依雇主、外業時數和工作範圍核聘約。",
      "salaryHeading": "114 年職類別薪資調查",
      "salaryBody": "本地統計使用勞動部 114 年職類別薪資調查。下列查表結果只用於辨認可比的職類與雇用範圍。\n\n比較時分開計固定月薪、計畫聘期、外業或住宿加給、實驗室工作與出差核銷。 勞動部表 3「生命科學及生物科技專業人員（含生態環境）」114 年 7 月平均經常性薪資新臺幣 62,095 元，113 年平均全年薪資所得 85.5 萬元。行業表 15 在專業、科學及技術服務業同職類為 66,213 元和 91.8 萬元。兩列均為全時受僱的寬職類，無法分出保育和土壤植物研究，也不適用所有外勤與研究職缺。\n\n用同一基準看聘用期間及實際工時，短期計畫聘用不直接套全年行情。",
      "certs": [
        {
          "name": "保育空間規劃職務的準備",
          "officialScope": "農業部生物多樣性研究所公開保育空間規劃等相關工作，可用來核對場域與研究方向。",
          "workplaceBoundary": "個別職缺會要求自己的學歷、調查能力或工作成果。公開資料或管理方案的提交及核可另按單位權責。",
          "verificationTips": "問職缺主要處理調查紀錄、空間資料還是管理建議，再準備相應的作品。",
          "officialLinks": [
            {
              "label": "農業部生物多樣性研究所保育空間規劃",
              "href": "https://www.tbri.gov.tw/view.php?font-size=m&id=860&subtheme=&theme=web_structure",
              "note": "見研究單位公開工作內容。"
            }
          ]
        },
        {
          "name": "土壤與植物營養的研究訓練",
          "officialScope": "農業試驗所農業化學組的化學分析與植物營養研究室公開工作範圍，能用來選擇相符的研究訓練。",
          "workplaceBoundary": "研究室業務說明可辨認分析領域。個別研究職的學位、儀器訓練與簽核責任仍依職缺和單位安排。",
          "verificationTips": "詢問用人單位看重試驗設計、樣品紀錄還是結果解讀，帶可以公開分享的研究材料。",
          "officialLinks": [
            {
              "label": "農業試驗所化學分析與植物營養研究室",
              "href": "https://www.tari.gov.tw/sub/content/index.asp?Parser=1,27,810,275,789",
              "note": "對照組室工作範圍及研究對象。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "問清實地工作與聘期",
      "interviewChecklistQuestions": [
        {
          "label": "保育端",
          "question": "外業交通和住宿如何核銷？"
        },
        {
          "label": "土壤植物",
          "question": "採樣期或實驗室工作如何計工時？"
        }
      ]
    },
    "checklist": {
      "title": "選一種你更願意反覆做的觀測工作",
      "summary": "先按保育空間與土壤植物研究的成果進行了解。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核保育範圍",
          "summary": "能用調查資料解釋建議。",
          "interviewQuestions": [
            "保育建議由哪個業管單位審查？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "確認研究問題",
          "summary": "標註哪些樣區可比及研究的範圍。",
          "interviewQuestions": [
            "哪些測量或分析需不同專業合作？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "列空間及追蹤",
          "summary": "核對現勘比率、監測時程及主管機關協調。",
          "interviewQuestions": [
            "做保育空間規劃有多少天要現勘？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核樣區條件",
          "summary": "核研究樣區、設備和資料整理的分工。",
          "interviewQuestions": [
            "田間採樣受天候影響時怎麼改期？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "兩地資料還缺什麼才可交評審？"
      ],
      "crossTrackNote": "同一研究單位做兩邊時，問誰是管理決策人。",
      "offlinePrintHint": "用不含敏感地點的管理圖或測量表當作品。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 覆蓋點數有什麼限制",
      "summary": "只讀模擬樣區資料及管理約定。",
      "publicLinks": [
        {
          "label": "生物多樣性研究所保育空間規劃工作",
          "href": "https://www.tbri.gov.tw/view.php?font-size=m&id=860&subtheme=&theme=web_structure",
          "note": "本地工作例，試做點數為模擬。"
        }
      ],
      "factSummary": "模擬 C4。東西樣區同面積、同一週、同覆蓋定義，各查 20 點。東有 13 點覆蓋，西有 8 點。西側沒有灌溉紀錄。\n\n覆蓋比例為覆蓋點數除以 20。保留現行管理，由專案權責人決定變更。研究交件不得推論灌溉因果。\n\n樣區紙本分位置、觀察週、植被定義、覆蓋點與總點、管理背景。觀察範圍及定義相同可比比例；西側灌溉紀錄缺頁，不能沿用東側已知資料。保育端交現行方案的狀態以及缺件；研究端交比例差、已知條件及不能據此判因的理由。兩份都留樣點識別與權責人，缺件沒有補齊就不可直接寫成管理決定。\n\n兩份樣區表都要留區位、觀測期和總點數，兩區分開核對。東區有灌溉歷史，西側資料沒填，不能假定沒有做過。保育回單列維持現行作法、缺哪份紀錄與計畫負責人；研究回單列點數比例、同樣地定義和不能歸因的理由。這一週的資料只給團隊審閱，不等於可調整管理。\n\n請在紀錄內加一欄「是否足以判因」。即使兩個樣區的覆蓋比例不同，缺少西側管理史就先保留待查，不能改管理安排。",
      "taskA": {
        "title": "交保育判讀",
        "instruction": "算出兩區比例及待補資料，寫明誰能改方案。"
      },
      "taskB": {
        "title": "交觀察結論",
        "instruction": "算比例和百分點差，說明不能下因果的原因。"
      },
      "rubricTitle": "保育空間參考",
      "rubricPassRule": "共用計算及證據條件，各自按權責交件。",
      "rubricItems": [
        "共同：兩區同分母。",
        "共同：缺資料要明列。",
        "保育端：交有權決定者。",
        "研究端：勿把觀察當因果。"
      ],
      "sampleAnswerA": "東區 13/20＝65%，西區 8/20＝40%，差 25 個百分點。維持現行安排，請提供西側灌溉紀錄，再交專案權責人。",
      "sampleAnswerB": "東 13/20＝65%，西 8/20＝40%，相差 25 個百分點。西側灌溉歷史未確認，不能判定成因。",
      "publicLinksHeading": "工作資料：",
      "factSummaryHeading": "紙面題況：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "認識更多保育或農業研究工作",
      "summary": "按要交的成果尋找下一個職務。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看自然資源和農學工作",
          "description": "找要規劃棲地或釐清研究問題的開缺。",
          "purposeHint": "用具體交件理解工作。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "保存外業的面談問題",
          "description": "記錄要追什麼資料和誰可作決定。",
          "purposeHint": "查實際外業支援。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "探索興趣維度對應的活動",
          "description": "試讀一張保育圖及兩欄實地觀察。",
          "purposeHint": "用實作區分偏好。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "體會資料不完整時怎麼溝通",
          "description": "看看如何把缺項交給其他專業。",
          "purposeHint": "用結果準備合作提問。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "保育端",
          "href": "/zh-TW/career/jobs/conservation-scientists"
        },
        {
          "label": "土壤植物",
          "href": "/zh-TW/career/jobs/soil-and-plant-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "保育研究和土壤與植物研究差在哪？",
        "answer": "保育研究把棲地和管理證據整理成監測或保育選項；土壤與植物研究針對樣區、測量或植物反應解釋結果。"
      },
      {
        "id": "question-2",
        "question": "樣區比例有差就能判斷成因嗎？",
        "answer": "需查記錄有無同條件，以及適當的比較設計。目前差異適合描述，不能代替因果判斷。"
      },
      {
        "id": "question-3",
        "question": "臺灣如何比較研究職缺的薪資？",
        "answer": "將季節聘期、固定給付、外業津貼、住宿交通和續聘分列。保育職可核樣區監測、管理建議及覆核是否進職等；土壤植物研究可核布點設計、樣品品管及分析報告是否列入升等。只跑點或整理樣品、沒有方案和結果複核，不易累積研究交件。以同地同級保證週數折算固定金額，外勤、過夜、自付耗材及延聘條件另外計。"
      },
      {
        "id": "question-4",
        "question": "面談作品如何呈現角色？",
        "answer": "保育端可展示監測及管理方案，土壤端可展示可回查的觀測表與限制。"
      },
      {
        "id": "question-5",
        "question": "資料工具能自動決定管理措施嗎？",
        "answer": "工具可計算及顯示差異。有權人員按證據與規定決定是否改變管理措施。"
      },
      {
        "id": "role-decision-and-cost-1",
        "question": "調查同一塊地，保育評估與土壤植物研究會寫哪一份不同成果？",
        "answer": "保育側將地區用途、管理目的、現有措施與各方意見放在一起，提供可行的改善或後續查核。土壤及植物研究要看物性、採樣框、量測條件、時間和分析方法，說明哪些比較是同口徑。農業試驗所的研究室業務介紹可看到化學分析與植物營養工作有哪些材料，不能拿來證明紙上練習中的樣區比例。應徵時問你是負責地點調查、研究資料、試驗紀錄或和農地管理者溝通；不同交件要保留不同的權責。"
      },
      {
        "id": "role-decision-and-cost-2",
        "question": "田間、實驗室與承辦工作如何計入待遇？",
        "answer": "先核哪些工作在試驗站、田區、溝通會議或辦公室，通勤、調查、備品及書面報告分別需要多少時間。若是計畫聘任，把聘期、外勤、差旅、是否要長期追蹤與最後交件各自列出。比較書面的固定薪和有薪工時，再看非保證給付及需自付的費用。保育方向可核是否有參與現況判讀和措施覆核，土壤及植物研究方向可核關於資料設計或分析的權限與訓練，不只看會不會用某套製圖或統計工具。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣保育與農業研究的工作參照",
        "links": [
          {
            "label": "生物多樣性研究所保育空間規劃工作",
            "href": "https://www.tbri.gov.tw/view.php?font-size=m&id=860&subtheme=&theme=web_structure",
            "note": "本地工作例，試做點數為模擬。"
          },
          {
            "label": "農業試驗所農業化學組業務",
            "href": "https://www.tari.gov.tw/sub/content/index.asp?Parser=1%2C27%2C810%2C275%2C789",
            "note": "本地土壤相關研究與服務範圍。"
          },
          {
            "label": "美國土壤與植物科學任務",
            "href": "https://www.onetonline.org/link/summary/19-1013.00#Tasks",
            "note": "同語舊稿保留的職務參照。"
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
            "note": "受僱職類背景。未用它推算兩種職務的薪資差。"
          }
        ]
      },
      {
        "id": "public-practice-underlying-documents",
        "title": "職務與實務原始資料",
        "links": [
          {
            "label": "農業試驗所｜化學分析與植物營養研究室",
            "href": "https://www.tari.gov.tw/sub/content/index.asp?Parser=1,27,810,275,789",
            "note": "在地研究室業務範圍，不代表各職缺或練習題的量測值。"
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
            "label": "表 15 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods"
          }
        ]
      },
      {
        "id": "same-market-paired-records",
        "title": "同市場雙職務原件",
        "links": [
          {
            "label": "農業部生物多樣性研究所保育空間規劃研究室徵才",
            "href": "https://www.tbri.gov.tw/view.php?id=860&print=Y&subtheme=&theme=web_structure",
            "note": "助理徵才列在地調查、GIS 及分析技能。"
          },
          {
            "label": "農業部林業試驗所森林經營組",
            "href": "https://www.tfri.gov.tw/cp.aspx?n=7712",
            "note": "研究室分工中可追查育林、土壤及養分循環。"
          },
          {
            "label": "農業部林業試驗所森林動態樣區",
            "href": "https://www.tfri.gov.tw/cp.aspx?n=7487",
            "note": "公開樣區紀錄及對應研究角色，試做樣區數字由題面另設。"
          }
        ]
      }
    ]
  }
];
