import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch13: readonly ModularComparisonSpec[] = [
  {
    "pairId": "administrative-services-managers-vs-facilities-managers",
    "locale": "zh",
    "title": "行政服务经理 vs 设施经理：办公服务与场地开放谁批准",
    "description": "行政服务经理让人、办公支持和供应商协作顺畅。设施经理让房屋及设施可用。办公区关闭时，行政侧要给临时服务安排，设施侧要交可开放的证据。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "办公区临时关闭，同事要知道今天去哪办公，团队也要答复哪天能重新开放。行政服务经理安排人员、供应商及临时服务；设施经理查维护记录和开放依据。两份交件分别核准。",
      "roleA": {
        "badgeTitle": "行政服务经理",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "行政侧",
        "keywords": "办公支持、采购服务、档案"
      },
      "roleB": {
        "badgeTitle": "设施经理",
        "riasecLabel": "霍兰德 前三维 ECR",
        "aliases": "设施侧",
        "keywords": "设施维护、工单、安全记录"
      },
      "interviewBoundaryTitle": "办公服务与场地开放谁批准",
      "interviewBoundaryQuestions": [
        "跨部门办公安排由谁批准？",
        "谁签区域恢复使用？",
        "只有施工完成时怎么向员工解释？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECS 与 ECR。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "办公安排和设施验收",
      "summary": "行政查需求及可以使用的空间。",
      "ariaLabel": "行政侧 / 设施侧",
      "leftZoneTitle": "行政侧",
      "leftSteps": [
        {
          "title": "查办公需求",
          "detail": "查办公人员及部门的服务需求。"
        },
        {
          "title": "排替代",
          "detail": "协调办公流程、供应商和替代安排。"
        },
        {
          "title": "发服务状态",
          "detail": "交服务计划、进展记录和通知。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "先保证办公支持",
        "line1": "先报确认过的替代条件。",
        "line2": "不据此宣布原区域开放。"
      },
      "lowerBridge": {
        "title": "设施回开放状态",
        "line1": "设施保留维修和验收证据。",
        "line2": "由有权人员与单位确认开放。"
      },
      "rightZoneTitle": "设施侧",
      "rightSteps": [
        {
          "title": "阅维护单",
          "detail": "读建筑设施状态、计划和工单。"
        },
        {
          "title": "区分验收",
          "detail": "组织维护及承包协调，核验设施可用性。"
        },
        {
          "title": "报设施情况",
          "detail": "交维护记录、回报和开放证据。"
        }
      ]
    },
    "matrix": {
      "title": "办公服务与建筑设施的交付",
      "summary": "办公安排和设施验收\n\n行政服务和设施管理可以在办公室搬迁时同时工作。行政服务需要核业务负责人需要哪些座位、服务合同、门禁申请和内部不便；设施岗位核场地可用性、谁负责维护、报修和临时围挡，以及条件不满足时由谁决定继续。初级岗位可以辅助收集和整理两类要求，但不由行政台账代替现场验收，也不由交钥匙证明服务合同已经履约。\n\n迁入前，一份工作计划可能需要分两份交给下游。行政方面列服务响应、员工信息通知与供应商变更。设施方面列当前可用房间、设备维护、访问条件与遗留事项。若要补一个现场确认，留指定的复核人和截止点。两种交付分别给使用者和负责场地的人；需要额外采购或专业检验时，回到适用的授权和书面安排。\n\n确认岗位是真正面向运营还是只做台账维护。行政支持可从工单、采购与人员服务中取得负责范围，设施侧需要能看书面条件和后续验收。如果既负责办公用品又安排检修，问是否同时承担预算、设施值班或外包验收，以及对外服务承诺由谁认可。未来要发展的是服务流程设计、合同管理还是实体环境协调，需看实际成果可否独立交。\n\n进入设施前，适合拿一份公开的场地安排或自制模型练习，不要实地改变配置。行政练习可写一份业务服务改约的邮件要点，设施练习可列部分可入场、仍待专业复核和未来开放的状态。保持确认与观察的时点，用手头能授权分享的样本说明曾怎样处理，而不是强调接触过哪些软件或物业标识。\n\n待遇要把固定给付、临时延迟、夜间和外勤分开。行政服务可按本单位预算与合同周期排工作；设施有物业覆盖和维护时段，要查频次、是否有替补以及轮班值守如何计入工时。从只收请求走到能安排整个服务，或从登记报修走到能给出设施复核意见，报酬是否改变仍由雇主的职等与授权决定。\n\n行政服务职责可从三类文件看。服务级别约定里写响应、交接和保留记录；预算文件写可用资金、需要追加批准的条件；办公分配写部门当前需求和对外通知。设施岗位看空间、设备、维护合同、场地准入，以及原始检查和下一次复查日期。交付需要两个事实来源时，分别予以核准，而不是合成一个“现在都能用”。\n\n遇到外包合同改期，行政端可以查看服务范围以及影响哪些使用者，再找授权人更新商业承诺。设施端调现场工作、记录恢复限制、回报可进入区域。若只有供应商说已部署，实际设备和使用点要等适用人员确认；改期、预留场地和安全验收不可在报表上写成同时完成。决定建议可以跨队沟通，但得保留谁复核与时间依据。\n\n应聘可检查企业或单位确实使用哪些制度。如果日常用客服工单与楼宇维护单，则看看已有权限是登记、发包、复核还是接受整项工作。负责新员工入驻和文具统计的行政角色，与同时能跟合同和服务指标的岗位不同；设施部门也可能把部分专业工作外包，选岗要核自己能看到哪些现场原件，能否把事实回送内部团队。\n\n作品集有两种案例可做：一件服务费用变动和一件场地回用。服务侧写原条款、预算和影响用户、谁终审；场地侧写需要复查的设施、已核证据、未决条件和何时更新使用者。全部只用可公开或自制记录，不跟实际设备、不写开门路径。用件数考核时也要问，能否用操作以外的回看结果评估自己的技能成长。\n\n一些单位以支援活动和相同名称对外招聘，却提供不同值守与培训。可用同一月份列表面待遇、交班、出门和必要培训，再核出差和加班如何算。行政服务的上一级可能负责供应商、数据保护或费用，设施侧下一步可能负责维护跨班或承包商验收；薪酬定级看实际规则，不拿工作紧张程度当价格。\n\n例如部门要增加一个服务点，行政侧先核合同覆盖有无及谁签申请，设施侧核空间能否使用及仍需复查的项目。新增服务、空间调度及验收各形成一条有负责人的记录；只完成购置或通知不能表示现场已打开。\n\n若供应商需赴现场，先说明服务清单、场地限制及负责人怎样分工。\n\n华中科技大学总务后勤的招录文件明确设施岗位负责泵房、给排水设备维护保障。中国农业大学活动中心物业招录则明确设备物资清点、登记、保管与使用者服务。四川大学校园物业中心的管理职责还包括对后勤外包的招标、监督和考核。三者是高校不同分工和岗位层级的实例。要在行政或设施路线之间选择，可以先看上岗后对业务预约和使用人负责，还是要对设备状态、外包交件和重新开放的证据负责。",
      "roleAColumn": "行政侧",
      "roleBColumn": "设施侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "查办公人员及部门的服务需求。",
          "roleB": "读建筑设施状态、计划和工单。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "协调办公流程、供应商和替代安排。",
          "roleB": "组织维护及承包协调，核验设施可用性。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "按机构授权分配办公服务，采购另有程序。",
          "roleB": "工单完结与专业签认、开放权分别核。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交服务计划、进展记录和通知。",
          "roleB": "交维护记录、回报和开放证据。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "日常运营和月度供应商节点可能冲突。",
          "roleB": "突然停用及夜间维护可能改变工时。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "常用工作材料",
          "roleA": "供应商服务水平约定与档案保管表",
          "roleB": "预防性维护计划及工单管理系统",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "实际工作环境",
          "roleA": "总部运营可同时支援采购和档案工作。",
          "roleB": "现场岗位要协调项目验收和临时停用。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一层办公区关闭，另有临时席位",
      "summary": "临时座位不够，而且原区域还未批准恢复。",
      "triggerLabel": "办公区关闭：",
      "triggerBody": "办公需要重新安排，但原区域验收没有完结。",
      "triggerCaveat": "只按模拟座位和工单记录判断，不到现场。",
      "rows": [
        {
          "stage": "服务安排",
          "roleLabel": "行政侧",
          "tone": "roleA",
          "verifiedFacts": "临时位数量已固定。",
          "openGaps": "仍有人要另排。",
          "actionAndApproval": "提远程备选并按单位流程发通知。"
        },
        {
          "stage": "设施查验",
          "roleLabel": "设施侧",
          "tone": "roleB",
          "verifiedFacts": "承包方记录已完工。",
          "openGaps": "缺可重新使用的审查。",
          "actionAndApproval": "维持关闭并交有权人员复核。"
        }
      ],
      "recoveryAcceptanceTitle": "把两种验收说清",
      "recoveryAcceptanceCriteria": "写清临时安排、缺的验收及各自决定人。",
      "defenseLayerNote": "有人有座位不表示原区域能开放，维修完工也须另核开放。"
    },
    "payAndCerts": {
      "title": "同一行业背景与实际职责",
      "summary": "国内租赁商务服务统计只反映行业，不拆两职。",
      "salaryHeading": "2025 年租赁和商务服务业",
      "salaryBody": "中国大陆国家统计局 2025 年租赁和商务服务业年平均工资，城镇非私营单位人民币 110,162 元、城镇私营单位 68,919 元。\n\n两岗共用背景，不代表岗位工资相同。\n\n看报价时以实际工时及用人范围为准。行政核供应商和办公服务责任，设施核场地范围、维护和夜间值班，另计应急时段。",
      "certs": [
        {
          "name": "单位消防职责与授权",
          "officialScope": "单位消防安全管理规定按单位类型和岗位规定管理职责，单位应结合适用规定设定分工。",
          "workplaceBoundary": "办公或设施管理职称本身不授予检修或签认权。",
          "verificationTips": "查负责岗位、委托方与验收权限。",
          "officialLinks": [
            {
              "label": "单位消防安全管理规定",
              "href": "https://www.mem.gov.cn/gk/gwgg/xgxywj/xfhz/200111/t20011114_232661.shtml",
              "note": "核单位及人员的消防职责。"
            }
          ]
        },
        {
          "name": "组织的设施管理体系",
          "officialScope": "ISO 41001 是适用于组织设施管理体系的标准，关注设施服务与组织需求之间的关系。",
          "workplaceBoundary": "体系认证和个人执业资格分别核查。参与体系审核或服务采购也不意味着可以签认设备恢复。",
          "verificationTips": "问岗位是维护设施服务记录、审服务商，还是要签设备复核，并查有效授权。",
          "officialLinks": [
            {
              "label": "ISO 41001 设施管理体系",
              "href": "https://www.iso.org/standard/68021.html"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "核报价和轮值",
      "interviewChecklistQuestions": [
        {
          "label": "行政侧",
          "question": "供应商和办公服务多条线怎样定级？"
        },
        {
          "label": "设施侧",
          "question": "夜间维护和应急值守怎么给付？"
        }
      ]
    },
    "checklist": {
      "title": "选愿意经常承担的运营工作",
      "summary": "把行政服务承诺和场地验收按交付比较。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查办公需求",
          "summary": "能说明怎样检查供应商是否完成便民或办公支持事项。",
          "interviewQuestions": [
            "跨部门办公安排由谁批准？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "阅维护单",
          "summary": "说清有哪个检查支持设施恢复。",
          "interviewQuestions": [
            "谁签区域恢复使用？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "排替代",
          "summary": "问供应商、办公地点及档案分工。",
          "interviewQuestions": [
            "档案、行政采购和前台怎么分？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "区分验收",
          "summary": "问维护、值守和承包监督畴界。",
          "interviewQuestions": [
            "站点维修附近的交付怎么协调？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "只有施工完成时怎么向员工解释？"
      ],
      "crossTrackNote": "兼岗时两种审批责任仍需分别确认。",
      "offlinePrintHint": "带去标识化服务计划或工单记录。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 办公区暂关，座位怎样排",
      "summary": "依模拟桌位和工单写短记录。",
      "publicLinks": [
        {
          "label": "行政服务管理任务",
          "href": "https://www.onetonline.org/link/summary/11-3012.00#Tasks",
          "note": "同语旧稿的美国任务，题面为模拟。"
        }
      ],
      "factSummary": "模拟 W6，关闭楼层有 34 人 9:00 预约，别处有 24 个可用席位。承包人标维护完工，建筑审查人未签场地就绪记录。\n\n行政可建议远程覆盖余量，只公布已确认状态。建筑审查人复核场地，由场地负责人确认开放。\n\n模拟预约表有同一 9:00 时段，关闭区域的预订和其他区域二十四个可用席位。两边按同一时段算，不能把尚未验收的区域纳入容纳量。行政回件列缺额、备选安排、哪些信息已确认；不得用承包商完工来通知重开。另设就绪检查卡：承包商完工栏已填，场地核验栏未签、开放决定栏空白。设施轨分别登记三种状态并送相应责任人；只有书面核准后，行政才能更新预约。\n\n题面另附公告草稿和设施检查页。公告草稿的落座信息只覆盖已经确认的时间和席位，远程安排先写备选，不把建议写成已经安排。设施检查页的完工、场地就绪、正式开放三栏分别由不同责任人填；目前仅第一项有记录。送件时分别列缺额与待核状态，既不填预计重开时刻，也不以楼层承包人出场作为验收。",
      "taskA": {
        "title": "做临时座位计划",
        "instruction": "算缺几席，写可提的安排及如何通知。"
      },
      "taskB": {
        "title": "做恢复状态记录",
        "instruction": "写完工、待审状态与目前能否开放。"
      },
      "rubricTitle": "行政任务参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：不宣布开放。",
        "行政：计算余量。",
        "设施：完工和验收分开。",
        "设施：列开放批准人。"
      ],
      "sampleAnswerA": "34−24＝10 人另排，可提远程。只通知已确认替代安排及原区仍关闭。",
      "sampleAnswerB": "维修完工已记录。由建筑审查人复核场地，再由场地负责人决定开放。场地就绪未签，原区继续关闭。",
      "publicLinksHeading": "工作原证：",
      "factSummaryHeading": "离线题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "按协调还是维护继续查岗位",
      "summary": "用两份交件找相邻职业。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "找相似办公服务与设施岗位",
          "description": "看工作是对人、供应商还是建筑系统。",
          "purposeHint": "注意验收对象。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "记录楼层关闭问题",
          "description": "分别写人怎么安排及谁能开放。",
          "purposeHint": "用于面谈。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "比较 ECS、ECR 活动",
          "description": "看协调服务是否比查设施更吸引你。",
          "purposeHint": "用实际任务选偏好。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "回看工作被打断时的状况",
          "description": "想想如何解释哪些服务可用。",
          "purposeHint": "核资源和授权。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "行政侧",
          "href": "/zh/career/jobs/administrative-services-managers"
        },
        {
          "label": "设施侧",
          "href": "/zh/career/jobs/facilities-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "行政经理与设施经理主要看什么？",
        "answer": "行政管办公服务及支持流程，设施管建筑可用性和维护。"
      },
      {
        "id": "question-2",
        "question": "维修结束可以通知楼层开放吗？",
        "answer": "先核场地是否取得独立的就绪记录及开放决定。临时办公通知不能代替。"
      },
      {
        "id": "question-3",
        "question": "行业参考能换成两岗差额吗？",
        "answer": "两岗共用同一背景。要按实际管理范围、固定工资与值守比较。 看书面聘书时，把本薪、夜间值勤、跨站差旅和供应商绩效分列。可以逐项核查跨部门服务、供应商及办公连续性，以及多站点工单验收、维护窗口和资产责任是否列入职责、评审和调薪书面条款。只接电话再转工单、缺现场复核的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "体系认证能让个人签设备验收吗？",
        "answer": "组织认证与个人授权不同。核该项工作是否须具资格人员负责。"
      },
      {
        "id": "question-5",
        "question": "工具可以完成开放决定吗？",
        "answer": "可汇总工单与签核状态。须有有权人员核现场证据并作决定。"
      },
      {
        "id": "question-6",
        "question": "设备完工和工单归档怎么分？",
        "answer": "在 IBM Maximo 的工单状态中，COMP 记录实际工作完成，CLOSE 把工单转为历史记录。设施经理要留下需要验收的材料，行政经理再据正式开放通知改工位或预约。"
      },
      {
        "id": "authorized-work-example-1",
        "question": "办公服务调整与场地验收何时需要两位负责人？",
        "answer": "行政服务管理从员工、部门和供应商需要的服务出发，分别核办公物资、日常事务、文档留存、资源调整及公告。设施管理从空间、资产、维护任务和外部承包商出发，说明现场限制和恢复条件。遇到一间办公室要重新开放，行政可以核公司是否有其他场所、人员如何排布并准备通知，设施需要核正式场地记录和指定批准。维护交件齐全不是自动允许进入。比较岗位时问负责合同、预算、供应商还是现场验收与安排；同一个上级可以签多个决定，记录仍要分开。"
      },
      {
        "id": "authorized-work-example-2",
        "question": "怎样比较供应商协作、夜间值班和成长空间？",
        "answer": "可以请面谈方拿最近可公开的工作成果。行政侧会看供应商服务、成本与跨部门安排，设施侧更关心工单优先级、维护时段和资产状态。问你只转发报修还是持有验收责任，只整理会议信息还是要比较供应商并记录合同行动。不同场地或用工制度会改变夜间安排、通勤和出差，不能从岗位名称推断。把同地区同级的固定工资与有薪工时、夜间值班、外勤和岗位培训拆成报价表，再看哪份工作给你具体的项目反馈和可复用工作证明。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "办公与设施职业证据",
        "links": [
          {
            "label": "行政服务管理任务",
            "href": "https://www.onetonline.org/link/summary/11-3012.00#Tasks",
            "note": "同语旧稿的美国任务，题面为模拟。"
          },
          {
            "label": "设施经理任务",
            "href": "https://www.onetonline.org/link/summary/11-3013.00#Tasks",
            "note": "同语旧稿工作参照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年租赁和商务服务业",
        "links": [
          {
            "label": "国家统计局租赁与商务服务行业表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇单位总体分别看行业平均。"
          }
        ]
      },
      {
        "id": "paired-market-records",
        "title": "本地岗位和交件原件",
        "links": [
          {
            "label": "华中科技大学总务后勤岗位招录",
            "href": "https://hq.hust.edu.cn/info/1050/5298.htm",
            "note": "岗位正文写给排水运行保障和设施相关的用工要求。"
          },
          {
            "label": "中国农业大学活动中心物业岗位招录",
            "href": "https://www.cau.edu.cn/tzgg/5e87e2e37e17433baf5ad97f7e6fa08e.htm",
            "note": "雇主列设施物资登记、活动中心使用与服务职责。"
          },
          {
            "label": "四川大学校园物业中心职能与用工",
            "href": "https://hqbzb.scu.edu.cn/info/1024/13021.htm",
            "note": "中心职责提及楼宇、会务保障和采购、外包监督考核，个别招聘岗职级另看。"
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "软件流程原件",
        "links": [
          {
            "label": "IBM Maximo",
            "href": "https://www.ibm.com/docs/en/masv-and-l/maximo-manage/cd?topic=overview-work-order-statuses"
          }
        ]
      }
    ]
  },
  {
    "pairId": "administrative-services-managers-vs-facilities-managers",
    "locale": "en",
    "title": "Administrative Services Managers vs. Facilities Managers: Ask who keeps work running and who can reopen space",
    "description": "An administrative services manager organizes office support, vendors and service procedures. A facilities manager oversees the building and its maintenance. When a floor closes, one needs a plan for people and services while the other needs evidence the building or area can be used.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A floor shuts unexpectedly. Staff need somewhere to work today, and the organization needs evidence before reopening. The administrative services manager arranges people and support; the facilities manager checks the building and its maintenance records. Ask who authorizes each decision.",
      "roleA": {
        "badgeTitle": "Administrative Services Managers",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Office",
        "keywords": "Office services, vendor contracts, records"
      },
      "roleB": {
        "badgeTitle": "Facilities Managers",
        "riasecLabel": "Holland top 3 ECR",
        "aliases": "Facility",
        "keywords": "Building systems, maintenance, vendors"
      },
      "interviewBoundaryTitle": "Ask who keeps work running and who can reopen space",
      "interviewBoundaryQuestions": [
        "Who can move an office service or change a vendor commitment?",
        "Who approves return to use and what record is required?",
        "Which status can we tell occupants before reopening?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECS and ECR. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Service continuity and building readiness",
      "summary": "Office services matches work to available rooms and approved access.",
      "ariaLabel": "Office / Facility",
      "leftZoneTitle": "Office",
      "leftSteps": [
        {
          "title": "Read service needs",
          "detail": "Read the support requests and user needs."
        },
        {
          "title": "Plan office cover",
          "detail": "Define service levels, manage vendor work and update office procedures."
        },
        {
          "title": "Send instructions",
          "detail": "Deliver a service plan, vendor record and communication to teams."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Keep work running",
        "line1": "Separate the temporary plan from reopening the original floor.",
        "line2": "Facility status guides the office notice."
      },
      "lowerBridge": {
        "title": "Reopen the area",
        "line1": "Facilities reports the condition, checks and approvals that apply.",
        "line2": "The assigned reopening owner confirms the official disposition."
      },
      "rightZoneTitle": "Facility",
      "rightSteps": [
        {
          "title": "Check work order",
          "detail": "Read availability and work-order evidence."
        },
        {
          "title": "Review site evidence",
          "detail": "Coordinate preventive maintenance, assess contractor completion and protect usable space."
        },
        {
          "title": "Report availability",
          "detail": "Deliver work-order disposition and building readiness evidence."
        }
      ]
    },
    "matrix": {
      "title": "Support delivery and building readiness",
      "summary": "Service continuity and building readiness\n\nAn office move exposes the two jobs. Administrative services may set out the needs of teams, affected contracts, equipment requests and communications. Facilities management may identify which areas are available, what needs maintenance and which handoffs require verification before use. The same move tracker can reference both families of work. Assigning workspace to a team does not establish that the associated building conditions were inspected, and a key handoff does not show that a supplier fulfilled the service scope.\n\nConsider a situation where the stated date cannot be met. An administrative lead can check the affected employees, agreed service and budget issue, then propose notification or a commercial change. A facilities lead can identify the affected space, current restrictions, conditions for access and whoever owns the outstanding review. Both should preserve the originally agreed plan and the latest authorized one. Accurate status helps staff avoid announcing a completed task before the responsible owner confirms it.\n\nLook for evidence of progression in a job. Administrative staff may begin with requests and staff services, move toward a budget or contract and eventually be asked to confirm a service outcome. Facilities staff may begin with a maintenance queue, then track contractor handoffs and site readiness. The organization can allocate approval and professional sign-off separately. Ask how far the role goes and how work is reviewed, especially if you want to move beyond transferring requests or updating a record.\n\nA paper sample can use a mock site and service notice. Administrative work can show who needs the location, the requested start date and changes to a service provider. Facilities work can show access constraints, the required review and the definition of readiness. Leave undelivered items open with an owner and a next review. Do not use private building or employee access details in a portfolio. A customer-facing status note is a better demonstration when it clearly identifies the information it had authority to confirm.\n\nCompare terms in light of how much coverage the role owns. Administrative compensation may relate to a service portfolio, office coverage or negotiated contract responsibilities. Facilities compensation may reflect sites, shifts, availability obligations and oversight of external work. Ask which hours are guaranteed, how late work and call-outs are paid and what scope supports regrading. A wage survey cannot determine whether a particular employer expects someone to do both jobs within a single schedule.\n\nCompare the records that control work. A service-level agreement can support an administrative claim about required response or delivery. A maintenance record can support a facilities claim about which check happened and what remains open. A signed vendor change, an internal announcement and a building inspection are distinct events. Write each with its responsible owner and next confirmation so that a move or office reopening does not depend on a guess.\n\nAn applicant can test both tracks with a plan revision. An administrative sample may record the group affected, service scope, proposed communication and decision owner. A facilities sample may identify site constraints, inspection status, contractor role and when an area can be reviewed again. The applicant can demonstrate credible work without showing internal access systems. Ask how someone can learn about the result of a real approved change, not only how many items the person helped to move.\n\nGo past the common labels for entry and advancement. If one position receives calls, distributes equipment and maintains contract records, set out which responsibilities are administrative. If the other tracks equipment availability, maintenance and building contractors, ask what can be closed at each stage. The distinction affects when staff can work independently or move to broader scope. Compare which work has paid review time and where professional acceptance belongs.\n\nRead compensation against the actual service schedule and location. Work may remain inside an office, involve on-call building support or cover several sites. Check reimbursements and availability agreements alongside salary as well as the source for progression. If one opening has no control over approvals, decide whether access to downstream results and training still makes it a good step. A provider or local branch can assign duties differently from a national occupational title.\n\nFor a service change, obtain the contract owner’s written acceptance and record the affected department. For a site change, identify the area, its current restriction and the person who verifies readiness. Recruitment terms can assign one employee to both records, while each approval still needs its own authority. Compare the time and access each duty requires.\n\nCheck how a site visit appears in the service schedule and evidence of completion.",
      "roleAColumn": "Office",
      "roleBColumn": "Facility",
      "expandButtonLabel": "Show 3 more: Limits, Work tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Read the support requests and user needs.",
          "roleB": "Read availability and work-order evidence.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Define service levels, manage vendor work and update office procedures.",
          "roleB": "Coordinate preventive maintenance, assess contractor completion and protect usable space.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "The organization grants authority for service commitments and temporary arrangements.",
          "roleB": "Required technical and building approvals remain with designated personnel.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver a service plan, vendor record and communication to teams.",
          "roleB": "Deliver work-order disposition and building readiness evidence.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Office hours and recurring vendor or record deadlines shape the week.",
          "roleB": "Unplanned closures and maintenance windows can interrupt regular work.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work tools",
          "roleA": "Vendor SLA and file retention schedule",
          "roleB": "Preventive maintenance and a work-order system",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "Office services may share a buyer or records team.",
          "roleB": "Building issues can interrupt an otherwise planned schedule.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The closed floor has more bookings than the temporary room",
      "summary": "A floor closes and a temporary room has less capacity.",
      "triggerLabel": "Closure notice: ",
      "triggerBody": "Work must move even though the original area has no clearance to reopen.",
      "triggerCaveat": "Use an office notice and a work-order status only, with no building operation.",
      "rows": [
        {
          "stage": "Office plan",
          "roleLabel": "Office",
          "tone": "roleA",
          "verifiedFacts": "The available temporary space is documented.",
          "openGaps": "It cannot fit all bookings.",
          "actionAndApproval": "Propose a remote or split arrangement under office authority."
        },
        {
          "stage": "Building record",
          "roleLabel": "Facility",
          "tone": "roleB",
          "verifiedFacts": "Contractor work is marked complete.",
          "openGaps": "Building gate still lacks a completion review.",
          "actionAndApproval": "Keep the floor closed and ask the authorized reviewer for the record."
        }
      ],
      "recoveryAcceptanceTitle": "Review the recovery",
      "recoveryAcceptanceCriteria": "Show the capacity gap, unresolved building evidence and the separate decision owners.",
      "defenseLayerNote": "Moving staff does not reopen space. A completed contractor task is not the reopening decision."
    },
    "payAndCerts": {
      "title": "U.S. employee pay for two management occupations",
      "summary": "Compare national wages, then find out which sites and responsibilities the job covers.",
      "salaryHeading": "May 2025 national annual medians",
      "salaryBody": "U.S. May 2025 OEWS annual medians are $114,130 for Administrative Services Managers (SOC 11-3012) and $106,660 for Facilities Managers (SOC 11-3013). The $7,470 difference describes national employee estimates. Self-employed income is outside these series. At the lower and upper tenth-percentile boundaries, the office role reports USD 67,100 and 207,720, and the facilities role USD 64,480 and 176,120. The 25th and 75th percentiles run USD 86,460–157,420 and USD 82,020–138,870 respectively. Facilities at P75 still exceeds the office median. These are regular gross wages; employer benefit costs and overtime premiums are outside the estimate.\n\nCompare supervisory scope, number of sites or service lines and after-hours response, and use a common expected-hours basis. A contract or campus post can cover very different responsibilities from one office.\n\nBLS describes typical entry as a bachelor's degree and related experience, with employer and assignment variation. To compare entry costs, use the same five years: start with wages earned during training or while gaining related experience, deduct tuition and any certification costs, and record when each employer says the job’s pay grade takes effect. Keep a facilities employer’s equipment training reimbursement separate from base pay.",
      "certs": [
        {
          "name": "IFMA Certified Facility Manager",
          "officialScope": "IFMA offers CFM as a professional credential in facilities management. Verify current experience and examination requirements with IFMA.",
          "workplaceBoundary": "A professional credential may support hiring. Building reopening and operation of regulated equipment each require separate authority.",
          "verificationTips": "Check the employer's responsibility matrix and whether specialized work stays with licensed personnel.",
          "officialLinks": [
            {
              "label": "IFMA Certified Facility Manager",
              "href": "https://www.ifma.org/credentials/certified-facility-manager-cfm/",
              "note": "Voluntary facilities management credential."
            }
          ]
        },
        {
          "name": "Local licenses for regulated equipment operation",
          "officialScope": "New York City issues its High Pressure Boiler Operating Engineer license. Los Angeles specifies local Steam Engineer and Boiler Operator licenses for covered equipment. Texas TDLR states that Texas does not require a state boiler operator license, and directs readers to check local requirements. New York State also distinguishes state rules from local operator licensing. New York City and Los Angeles are local facility-operation examples. The management role alone carries no such scope.",
          "workplaceBoundary": "Facilities management can include scheduling and coordination. If the job assigns actual operation, check the local equipment and operator requirements. A separate role may control reopening.",
          "verificationTips": "Ask which equipment you would personally operate, who is the licensed operator, and who signs building acceptance.",
          "officialLinks": [
            {
              "label": "New York City DOB high-pressure boiler operating engineer",
              "href": "https://www.nyc.gov/site/buildings/industry/high-pressure-boiler-operating-engineer.page",
              "note": "Operating authority for covered boilers in New York City."
            },
            {
              "label": "Los Angeles Municipal Code § 97.0201: licenses required",
              "href": "https://codelibrary.amlegal.com/codes/los_angeles/latest/lamc/0-0-0-189036",
              "note": "Lists covered equipment and exemptions for the city license requirement."
            },
            {
              "label": "Texas TDLR boiler safety FAQ",
              "href": "https://www.tdlr.texas.gov/boilers/blrfaq.htm",
              "note": "The owner/operator question distinguishes Texas state law from separate local ordinances."
            },
            {
              "label": "New York State Department of Labor boiler law synopsis",
              "href": "https://dol.ny.gov/system/files/documents/2025/03/synopsis-of-new-york-state-boiler-laws.pdf",
              "note": "Page 2, item 4 distinguishes the state rule from local licensing."
            },
            {
              "label": "LADBS boiler operator and steam engineer exam bulletin",
              "href": "https://dbs.lacity.gov/sites/default/files/efs/forms/pc17/P-PVC-2024-001-EXAMINATION-INFO-BOILER-OPERATOR-AND-STEAM-ENGINEER.pdf",
              "note": "The city distinguishes the two local examination and licensing categories."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask about responsibilities and hours",
      "interviewChecklistQuestions": [
        {
          "label": "Office",
          "question": "How many service lines does the pay band cover?"
        },
        {
          "label": "Facility",
          "question": "How is after-hours response counted?"
        }
      ]
    },
    "checklist": {
      "title": "Choose which service status you want to manage",
      "summary": "Use a vendor or work-order example to check the actual scope.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read service needs",
          "summary": "Describe how you measured completion of an office support request.",
          "interviewQuestions": [
            "Who can move an office service or change a vendor commitment?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Check work order",
          "summary": "Describe what evidence supports a room or asset's return to use.",
          "interviewQuestions": [
            "Who approves return to use and what record is required?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Plan office cover",
          "summary": "Ask how service-level tasks, contracts and records are divided.",
          "interviewQuestions": [
            "Are office records, purchasing and front-desk services in the same team?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Review site evidence",
          "summary": "Ask about emergency rotations and portfolio size.",
          "interviewQuestions": [
            "Does the role cover one facility or a portfolio?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Which status can we tell occupants before reopening?"
      ],
      "crossTrackNote": "A hybrid position still needs separate authority to move teams and reopen space.",
      "offlinePrintHint": "Bring a de-identified continuity message or handoff record."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · closure and temporary seats",
      "summary": "Read the practice office and facilities notes. Do not assess the building itself, and do not infer clearance from one work-order entry.",
      "publicLinks": [
        {
          "label": "Administrative services tasks",
          "href": "https://www.onetonline.org/link/summary/11-3012.00#Tasks",
          "note": "Occupational context, with simulated records below."
        },
        {
          "label": "GSA space planning intake",
          "href": "https://origin-www.gsa.gov/real-estate/planning-for-your-space-needs/space-intake-portal",
          "note": "The federal intake checklist lists occupancy and facility requirements. The paper exercise specifies who can confirm the simulated site status."
        },
        {
          "label": "GSA form 220: contract work inspection",
          "href": "https://www.gsa.gov/reference/forms/inspection-report-for-work-under-contract",
          "note": "Follow the PDF on the official GSA220 page. Under Substantial Completion, inspection precedes approval for intended occupancy. W6 uses its own simulated approval."
        }
      ],
      "factSummary": "Practice file W6. The closed floor has 34 people booked at 09:00, and 24 eligible seats are available elsewhere. The contractor work order for the closed area says complete. The assigned building reviewer has not signed the readiness record.\n\nThe office services manager may propose remote coverage for overflow. The designated building reviewer assesses readiness and only the site authority may approve reopening. The office can send only confirmed status to occupants.\n\nThe mock seat inventory covers the same 9:00 window. Count only seats designated as usable for those reservations. The contractor’s completion entry, readiness sign-off and reopening decision are three separate fields. Keep the latter two pending. The office note can propose remote coverage for the overflow; the facilities note routes the readiness gap to the designated reviewer and keeps the authorization record separate.\n\nOn the alternate seating list, count only the seats confirmed for the same 9:00 slot. Remote coverage is proposed, not approved. On the facility sheet, mark the completion date as unrecorded and leave site readiness and reopening unsigned. Route occupancy and facility decisions to separate owners.",
      "taskA": {
        "title": "Allocate temporary seats",
        "instruction": "Calculate the minimum overflow. Separate confirmed seating from a proposed remote option and state what may be communicated."
      },
      "taskB": {
        "title": "Write a reopening status",
        "instruction": "Name what is verified, what remains missing, and whether the floor may reopen now."
      },
      "rubricTitle": "Office management tasks",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: keep the original floor closed.",
        "Office: show the confirmed capacity and overflow.",
        "Facility: distinguish work completion from review.",
        "Facility: name the reopening authority."
      ],
      "sampleAnswerA": "34−24=10 people still need coverage. The 24 alternative seats are confirmed. Remote coverage for ten is a proposal. Tell staff only about confirmed seating and the closure; escalate the proposed staffing arrangement for written approval.",
      "sampleAnswerB": "Contractor work is logged complete, with no completion date supplied. Readiness is unsigned. Keep the floor closed and refer it to the building reviewer for evidence and the site authority for reopening.",
      "publicLinksHeading": "Original reference: ",
      "factSummaryHeading": "Desk exercise record: ",
      "sampleAnswerALabel": "First work sample: ",
      "sampleAnswerBLabel": "Second work sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare the records you would manage",
      "summary": "Use office support or building readiness as the focus.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related workplace operations roles",
          "description": "Look for service vendors, site conditions or support procedures.",
          "purposeHint": "Identify the primary work product.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a question about closure status",
          "description": "Track who manages staff cover and who approves the building.",
          "purposeHint": "Use the record to prepare for an interview.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore ECS and ECR activities",
          "description": "Compare organizing support with coordinating physical facilities.",
          "purposeHint": "Focus on the activities you would like to repeat.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on urgent workplace changes",
          "description": "Think about communicating service expectations during a closure.",
          "purposeHint": "Ask about actual support and release authority.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Office",
          "href": "/en/career/jobs/administrative-services-managers"
        },
        {
          "label": "Facility",
          "href": "/en/career/jobs/facilities-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What distinguishes administrative and facilities management?",
        "answer": "Administrative services focuses on office support and operations procedures. Facilities management focuses on the building, maintenance and ready-to-use space."
      },
      {
        "id": "question-2",
        "question": "Can an office manager reopen a floor?",
        "answer": "Office services can arrange an alternative workspace within its remit. A building reviewer examines readiness and sends the evidence to the person who authorizes reopening."
      },
      {
        "id": "question-3",
        "question": "How can I compare pay offers?",
        "answer": "Use the same time basis and include number of sites, vendor responsibility and after-hours commitments. The national medians cover paid employees only. Put base pay, night duty, travel and supplier performance on separate lines. For one role, check whether service continuity, vendor coordination and cross-team ownership are credited in the written grade. For the other, ask how multiple sites, work-order acceptance and asset planning count. If the position amounts to forwarding service requests without follow-through, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-4",
        "question": "Does a professional certificate authorize technical work?",
        "answer": "No. Check the employer's assignments, jurisdiction and any required trade or professional authorization separately."
      },
      {
        "id": "question-5",
        "question": "Can an automated status close a work order or reopen space?",
        "answer": "It can show that tasks are recorded or flag an open sign-off. The assigned reviewers and site authority confirm readiness."
      },
      {
        "id": "question-6",
        "question": "Which record should I keep after a vendor completes a task?",
        "answer": "In IBM Maximo, COMP records completion of physical work and CLOSE finalizes the work order in its history. Keep the vendor order and any separate readiness sign-off available to the assigned reviewer. Administrative services uses the approved status when updating staff arrangements."
      },
      {
        "id": "authorized-work-example-1",
        "question": "Do administrative coordination and facilities readiness require the same evidence?",
        "answer": "An administrative services manager may work with documentation, staff support, vendors, service levels and an operating budget. A facilities manager may coordinate sites, maintenance, contractors and the record that makes a space ready. The two can overlap when services move or a location closes. An administrative communiqué can route people to confirmed alternatives, while a facilities record distinguishes contractor completion, required verification and approval to reopen. An employer can assign two roles to the same person, but each decision still has its defined scope. To evaluate a vacancy, ask what service or physical asset you would own, which reviewers can accept it and when a decision enters the official schedule."
      },
      {
        "id": "authorized-work-example-2",
        "question": "How can you compare a service desk with a site operations portfolio?",
        "answer": "An administrative sample can show a supplier change with the scope, timing, stakeholders and decision. A facilities sample can show an asset or space condition, maintenance window, handoff and list of evidence checked before release. In both cases, use an invented example or information you have permission to show. List any unresolved task, whose approval is needed and what the end user can be told. Then compare who handles delayed work, after-hours requests and visits across sites. Review job grade, paid coverage, transportation and credential costs on the same basis. A professional facilities management credential can show preparation without granting organizational or regulatory approval authority."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Workplace tasks and U.S. wages",
        "links": [
          {
            "label": "Administrative services tasks",
            "href": "https://www.onetonline.org/link/summary/11-3012.00#Tasks",
            "note": "Occupational context, with simulated records below."
          },
          {
            "label": "Facilities manager occupational tasks",
            "href": "https://www.onetonline.org/link/summary/11-3013.00#Tasks",
            "note": "Building and service management activities."
          },
          {
            "label": "BLS management entry requirements",
            "href": "https://www.bls.gov/ooh/management/administrative-services-managers.htm#tab-4",
            "note": "Typical education and experience."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 national annual medians",
        "links": [
          {
            "label": "Administrative services national pay",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=110000&measure=13&occupation=113012&year=2025",
            "note": "May 2025 annual employee median for 11-3012."
          },
          {
            "label": "Facilities manager national pay",
            "href": "https://data.bls.gov/oesprofile/?year=2025&major_group=110000&occupation=113013&measure=13",
            "note": "May 2025 annual employee median for 11-3013."
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "Software workflow reference",
        "links": [
          {
            "label": "IBM Maximo",
            "href": "https://www.ibm.com/docs/en/masv-and-l/maximo-manage/cd?topic=overview-work-order-statuses"
          }
        ]
      }
    ]
  },
  {
    "pairId": "administrative-services-managers-vs-facilities-managers",
    "locale": "zh-TW",
    "title": "行政服務經理 vs 設施管理主管：公司照常運作和場地重新開放各找誰",
    "description": "行政服務經理安排辦公支援、供應商及行政作業。設施管理主管管理設備維護、場地和工單。臨時停用時，一邊安排人員如何工作，一邊釐清場地何時能重新開放。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "辦公樓層突然停用，同事得知道今天能去哪裡工作，場地要有依據才能重開。行政服務經理協調人員、廠商與臨時支援；設施管理主管查維護及場地狀態。先看誰核可各自的安排。",
      "roleA": {
        "badgeTitle": "行政服務經理",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "行政端",
        "keywords": "總務、採購協調、辦公支援"
      },
      "roleB": {
        "badgeTitle": "設施管理主管",
        "riasecLabel": "何倫 前三維 ECR",
        "aliases": "設施端",
        "keywords": "設施養護、維運、工單"
      },
      "interviewBoundaryTitle": "公司照常運作和場地重新開放各找誰",
      "interviewBoundaryQuestions": [
        "一個樓層暫停使用時能核准換座位嗎？",
        "工單關閉後還須誰簽重新開放？",
        "員工可以知道哪些備用措施？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECS 與 ECR。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "總務支援與設施查核",
      "summary": "依現況把人員和支援移到已確認的空間。",
      "ariaLabel": "行政端 / 設施端",
      "leftZoneTitle": "行政端",
      "leftSteps": [
        {
          "title": "核支援需求",
          "detail": "核使用者需求與現有服務量。"
        },
        {
          "title": "排辦公位",
          "detail": "安排總務、供應商及辦公流程。"
        },
        {
          "title": "發代辦資訊",
          "detail": "交辦公支援計畫、供應商紀錄及通知。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "行政先安排",
        "line1": "通知內容只說已核過的替代措施。",
        "line2": "設施端再回場地待辦。"
      },
      "lowerBridge": {
        "title": "場地已查狀態",
        "line1": "設施端確認維護、查驗和開放的分界。",
        "line2": "把進度交回行政端給使用者。"
      },
      "rightZoneTitle": "設施端",
      "rightSteps": [
        {
          "title": "看維護單",
          "detail": "讀場地和設備狀態與工單。"
        },
        {
          "title": "查證據",
          "detail": "規劃維護、確認承包作業及場地是否可用。"
        },
        {
          "title": "回報可用狀況",
          "detail": "交維修和重新開放的紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "總務和設施的不同權責",
      "summary": "總務支援與設施查核\n\n同一場辦公室搬遷可以看出角色。行政服務先核使用部門的需求、採買和外包合約、通知與回件。設施端看場地是否可進、設備及維護條件、借用責任和清點方式。兩組會一起碰到時程變動，但不能用已寄通知代替設施驗收，也不能用已移交門卡代表外包契約全部成立。\n\n給使用部門的資料可分成目前確定、需要補證和要請主管決定。行政端比服務範圍、編列、聯繫及會議時段；設施端核空間、出入口、設備檢查及承包商工作狀態。若只檢查通用文件，需另外問是哪個區能用，哪些有專業覆核、核定人在哪。雙方在正式交件時都可保留當時版本和後續負責人。\n\n求職時讀實際職務，不只看「總務」或「設施」。可能有管理用品、員工服務、採購和供應商的工作，也可能要陪工程方看場、核環境限制、處理值班及進度。兩類都可能需要文件和溝通。看新手是否能學到預算、書面變更或現場驗收，還是只收件和通知，試著用各一份可說明的案例比較。\n\n可以用紙面範例練兩份交接。行政頁列使用部門、改期原因、服務條款及通知人；設施頁列空間、能否使用、待補核准與誰回覆。仍有障礙時，寫要找哪位有權處理，不用口頭說「已完成」。曾經跟一項工作到驗收的經驗，也要分清實際做了什麼、哪項由主管或專業人員掌握。\n\n談待遇時核多據點交通、夜間值班、設施維護與外包確定的責任。行政職核固定薪資、服務或合約規模、主管給的職等與實際承諾；設施職另看是否有輪值、交通、代班及緊急支援。到職訓練或明確更高職等有無保證，要查正式紀錄，不假設做了主管職責就會有符合的給付。\n\n行政可以從採購、服務水準約定、員工通知與預算看職務，設施可以從門禁需求、場地、維護、承包商及驗收看職務。搬遷或更新時兩隊可能用同一張時程，但更新通知與場地可用性要不同窗口覆核。若當天只收到廠商通知，先留待查，不能把建議日期寫成場地已恢復。\n\n拿一張真實情境的紙面例，可列行政服務改約、承攬商回覆、租用單位原先需求和相關費用。設施端另列實際完成情況、封閉處、維護範圍及權責人。只有部分空間可用時，給兩種讀者不同資料，明確哪一段時間一定能安排。保留書面政策和當時版本，避免下一班看到已通知三字就自行核定。\n\n工作可由總務、行政、物業、工程或用人單位分派。問聘書上的服務對象、需不需要跟供應商談或受理異常，而非看曾經用了什麼工單平台。只登記及轉寄未必要熟悉驗收，能和實際驗收人核資料時則會知道哪項標準被留下。核固定工時、窗口及工作回饋時間，再決定該累積服務流程或場地管理。\n\n作品也可說自己在哪裡沒有決定權。寫一份可公開的服務更正與一份場地恢復紀錄，分別附負責人、正在等的核對項目和可否回覆用戶。若面試要討論用人單位案例，請它遮去單位、承攬人、門禁或個人資料。接觸實際設施之前按機構權限，不靠紙面練習推斷有通行或檢查資格。\n\n薪資要查費用變更、承攬商跟催和設施輪值是否另給付，夜間與假日要納預期時段。行政職可能以服務量與預算管理衡量，設施職可能以據點、可用時間、能處理的專業事項或值班責任衡量。用同地同級待遇及書面實際可預期工時比較。若工作範圍大但交件一直由別人確認，問何時能接有資深人員帶領的完整項目。\n\n比較第一年可獲得的經驗，可以看單位有幾種不同的複核。服務端接件先處理範圍，設施端查時間和場地；兩邊成果通過後要能說明是誰讓它生效或接受。把確認及通知各找一個例子，避免把一項外包工作做完或帳務上已結案當成整個場地無障礙。\n\n若要評估總務或場地職缺的正式責任，也可請對方說一次增加服務的流程。行政先查採購或合約原本涵蓋何處、預算改動可由誰核；設施先查房間、設備、施工時點和可使用條件。把建議與核決的日期和證據各自留在同一版表上。若已有承攬商工作完成聲明，仍要看適用的承辦、使用者或專業覆核的原件。這能練習兩種角色如何交接而不誤認為同一授權。\n\n承攬商若要進入另一據點，再查合約、現地委託與有權核定的窗口。\n\n臺大資工系的職掌原件在同一系館區分兩路。組員管理空間借用，有行政組員處理財產、採購和門禁。技士負責公共區域維護、工程採購及建物安全檢查相關業務。臺北科技大學的營繕技術員徵才另外明列履約管理、工程驗收與移交，能用來問到職後交哪些現場紀錄。這些是行政和設施的實作職位樣例，主管可核准的預算、承攬交件及重新開放仍須看機關授權。",
      "roleAColumn": "行政端",
      "roleBColumn": "設施端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "核使用者需求與現有服務量。",
          "roleB": "讀場地和設備狀態與工單。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "安排總務、供應商及辦公流程。",
          "roleB": "規劃維護、確認承包作業及場地是否可用。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依公司授權做服務調整，依法事項另核權責。",
          "roleB": "專門查驗與場地開放各按權責核可。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交辦公支援計畫、供應商紀錄及通知。",
          "roleB": "交維修和重新開放的紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "配合辦公時間和供應商工作。",
          "roleB": "停用和排修可能打亂上班時段。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "實務工具",
          "roleA": "供應商服務水準約定及檔案保留表",
          "roleB": "預防保養排程及維修工單系統",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作安排",
          "roleA": "總務組可能同時處理文件、採購和座位需求。",
          "roleB": "廠務要安排預定保養並因應臨時停用。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "臨時空間還有些人坐不下",
      "summary": "辦公樓層暫停使用，備用席位少於需求。",
      "triggerLabel": "場地暫停：",
      "triggerBody": "舊場地還沒核定重新開放，但總務需評估可用替代方案。",
      "triggerCaveat": "只判讀模擬席位及維護紀錄。",
      "rows": [
        {
          "stage": "辦公替代",
          "roleLabel": "行政端",
          "tone": "roleA",
          "verifiedFacts": "備用座位數已確認。",
          "openGaps": "還有人數不足。",
          "actionAndApproval": "提出遠端或其他已確認的方案。"
        },
        {
          "stage": "設施查核",
          "roleLabel": "設施端",
          "tone": "roleB",
          "verifiedFacts": "維修項目已登記完成。",
          "openGaps": "場地就緒審查未簽。",
          "actionAndApproval": "仍關閉並交查驗人確認。"
        }
      ],
      "recoveryAcceptanceTitle": "核兩份交接",
      "recoveryAcceptanceCriteria": "查缺多少座位、誰做替代安排及誰能核定重新開放。",
      "defenseLayerNote": "替代辦公方式可先處理。場地重新開放仍要有自己的權責紀錄。"
    },
    "payAndCerts": {
      "title": "臺灣主管職類的薪資背景",
      "summary": "行政原檔有主管職類；設施缺可比職務薪資。",
      "salaryHeading": "114 年職類別薪資表 3 及支援服務表 16",
      "salaryBody": "勞動部表 3 工業及服務業「中階主管（經理）」114 年 7 月平均經常性薪資新臺幣 98,774 元，113 年平均全年薪資所得 162.5 萬元。表 16 支援服務業同職類為 65,973 元／月與 90.1 萬元／年。\n\n這些是主管職類背景，未單獨列行政服務經理，也無能與設施管理主管配對的職務數。\n\n面談分別核總務、採購或管理廠商的責任，設施側另分物業範圍、值班、夜間排修和津貼。",
      "certs": [
        {
          "name": "防火管理人與總務／設施職務",
          "officialScope": "《消防法》列明應設防火管理人的場所。受遴用者須為該場所管理或監督層次人員，受主管機關或其登錄專業機構訓練，持合格證書並於任職期間定期複訓。",
          "workplaceBoundary": "行政或設施職稱不會自動取得所需資格或指定身分。",
          "verificationTips": "核場所條件、指定人與一般設施工作分工。",
          "officialLinks": [
            {
              "label": "全國法規資料庫消防法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0120001",
              "note": "查場所適用與防火管理人規定。"
            }
          ]
        },
        {
          "name": "公寓大廈管理服務人員認可",
          "officialScope": "內政部管理辦法分事務管理、設備安全及防火避難設施管理等類別。受任執行該類管理服務須查認可證。",
          "workplaceBoundary": "此範圍屬公寓大廈管理服務，與企業總務、場所防火管理人及其他設施聘用各有條件。",
          "verificationTips": "若聘書涵蓋公寓大廈，問是一般事務、設備維護管理還是依法另有資格要求的技術工作。",
          "officialLinks": [
            {
              "label": "全國法規資料庫｜公寓大廈管理服務人管理辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0070132"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "問管理範圍與給付",
      "interviewChecklistQuestions": [
        {
          "label": "行政端",
          "question": "總務、採購和行政支援如何反映職等？"
        },
        {
          "label": "設施端",
          "question": "輪值和維護期間時間怎麼計薪？"
        }
      ]
    },
    "checklist": {
      "title": "找更想負責的營運交件",
      "summary": "確認一般辦公支援或作業場地維護哪邊是重點。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核支援需求",
          "summary": "說明如何衡量服務完成與使用者回饋。",
          "interviewQuestions": [
            "一個樓層暫停使用時能核准換座位嗎？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看維護單",
          "summary": "能判別完工狀態和場地就緒。",
          "interviewQuestions": [
            "工單關閉後還須誰簽重新開放？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "排辦公位",
          "summary": "問總務、前臺和採購有沒有分工。",
          "interviewQuestions": [
            "同一個人要管幾種辦公服務？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "查證據",
          "summary": "核場地可用性、夜間維護及輪值。",
          "interviewQuestions": [
            "設備故障可找誰協調及查驗？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "員工可以知道哪些備用措施？"
      ],
      "crossTrackNote": "兼辦時照權責分開核場地和辦公通知。",
      "offlinePrintHint": "帶不含敏感地點的維護／服務紀錄面談。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 原樓層暫停，如何安排",
      "summary": "用模擬座位與工單紀錄核人員和場地狀態。",
      "publicLinks": [
        {
          "label": "大甲區公所｜場地點交確認單",
          "href": "https://www.dajia.taichung.gov.tw/982944/983201/2217184/2217207",
          "note": "由館舍官方場地租借頁進入借用文件；核對使用後的點交。試做所設日期、座位及核准窗口以題面為準。"
        }
      ],
      "factSummary": "模擬 W6，9:00 關閉區域有 34 人預約，其他空間 24 席可用。承包商已記完工，場地查驗人未簽就緒。\n\n行政可提遠距支援，只發布已確認資訊。場地查驗人先確認就緒，場地權責人核定開放。\n\n模擬預約表以同一 9:00 時段計算，另區二十四席為確定可用；未驗的區域不併入。行政回單列缺額、可提遠距方案及現行關閉狀態，不以完工單代替重開公告。設施查驗卡分承包商完工、就緒簽認及開放核准三欄，後兩欄未簽。由查驗人確認就緒、場地權責人核准開放後，行政才更新預約。兩份回單各寫看見的原件和待補欄位。\n\n另附通知草稿、九點席位表和設施檢查紀錄。通知只寫已由其他區域確認的席位及原區未開放；遠距支援可列備選，沒有同意前不寫已排妥。設施頁各有完工、場所就緒和正式開放，承包商只確認完工，建物審查人尚未簽核，開放欄也沒有日期。兩份資料各自交權責人確認，不能以承包商的回報代替驗收。\n\n請不要在公告草稿補填預計開放時刻。只列目前仍未開放及可查的席位，正式通知由權責人決定。",
      "taskA": {
        "title": "交座位替代交件",
        "instruction": "算還少幾席，列暫行方式及通知範圍。"
      },
      "taskB": {
        "title": "交場地查核交件",
        "instruction": "列工單與就緒的狀態，寫誰決定開放。"
      },
      "rubricTitle": "行政工作參照",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：留場地關閉。",
        "行政：算出座位缺額。",
        "設施：紀錄完工和未驗項。",
        "設施：確認開放權責。"
      ],
      "sampleAnswerA": "34−24＝10 人需其他安排，可提遠距。只通知已確認方案，原區仍關。",
      "sampleAnswerB": "完成維修已登記，就緒未簽。場地仍關閉，查驗後由場地權責人決定。",
      "publicLinksHeading": "工作原始資料：",
      "factSummaryHeading": "紙上題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "用總務或設施交件繼續比較",
      "summary": "按你想負責的成果找工作。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看相近職務",
          "description": "比較總務、採購協調和設施維運。",
          "purposeHint": "核交件與服務對象。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條場地停用提問",
          "description": "記工作替代及開放權責。",
          "purposeHint": "面談時追問近一次例子。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "探索 ECS 與 ECR 工作",
          "description": "用辦公支援及設備維護紀錄比較。",
          "purposeHint": "找願意常做的活動。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "觀察遇停用時怎麼協作",
          "description": "回想如何對員工說明最新狀態。",
          "purposeHint": "用結果問團隊支援。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "行政端",
          "href": "/zh-TW/career/jobs/administrative-services-managers"
        },
        {
          "label": "設施端",
          "href": "/zh-TW/career/jobs/facilities-managers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "總務行政與設施主管主要差別是什麼？",
        "answer": "行政規劃辦公支援與服務，設施協調設備、維護與場地可用。"
      },
      {
        "id": "question-2",
        "question": "承包商完工了就能開放場地嗎？",
        "answer": "完工紀錄與查驗、開放決定要分開看。需查實際核准權責。"
      },
      {
        "id": "question-3",
        "question": "臺灣主管職類能直接看出兩職薪資嗎？",
        "answer": "主管職類只能當背景。實際比較要對齊管理範圍、加班、夜間值班與固定薪資。 把本薪、夜間值勤、跨站交通和供應商績效分開。依兩個職務實際責任，核對跨部門服務和辦公持續性、跨站工單驗收、維護時段及資產責任是否進職等及調薪條件。只轉派工單而無完工覆核的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "總務或設施主管就是防火管理人嗎？",
        "answer": "先看場所是否依法須設置，再核遴用、訓練和實際指定。"
      },
      {
        "id": "question-5",
        "question": "系統可自動核定場地重新開放嗎？",
        "answer": "系統可整理工單或提示缺簽。場地查驗和開放仍要按權責確認。"
      },
      {
        "id": "question-6",
        "question": "廠商完工後，工單和驗收單要留哪一份？",
        "answer": "IBM Maximo 用 COMP 記錄工作完成，CLOSE 將工單列入歷史。請保留工單及權責人簽認的驗收紀錄。總務依正式通知調整借用和座位。這兩份紀錄在稽核時各有用途。"
      },
      {
        "id": "authorized-work-example-1",
        "question": "辦公室借用、開放與維護資訊各由誰確認？",
        "answer": "行政事務側可收部門需求、調整時間與其他可用資源，並說明外包服務、採購或營運安排。設施管理側看維護、工單、現場驗收及有權確認是否安全使用的甲方或專業人員。承包商說已做完和有權人說可以開放是兩項資料，公告時可先列已確認的替代席位與原區域的狀態。若職缺要跨站點支援，問負責的是資料、協調、驗收還是空間決策；就算同一人兼任，也要用不同的記錄列時點和核可。"
      },
      {
        "id": "authorized-work-example-2",
        "question": "待遇相近時，怎麼判斷兩種工作能累積的能力？",
        "answer": "先把請購、廠商履約、排班、維護、例外和發通知由誰負責寫清楚。行政可能可以整理共同採購、跨組服務和年度預算，設施可能接到工單、資產記錄、排程會議與驗收清單。若職缺只接電話或轉報修，較難累積作判斷和有權覆核的經驗。看同縣市、相近年資的保證年額、輪值、夜間交通、專業課程或轉換班別，再用實際有薪時數折算。能夠獨立保存哪些公開的經歷或做一份紙上工作樣本，也可以先和主管談。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣主管職類及工作參照",
        "links": [
          {
            "label": "行政服務職務活動",
            "href": "https://www.onetonline.org/link/summary/11-3012.00#Tasks",
            "note": "同語舊稿的美國工作參照；題面為模擬。"
          },
          {
            "label": "設施管理職務活動",
            "href": "https://www.onetonline.org/link/summary/11-3013.00#Tasks",
            "note": "同語舊稿的美國職務參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "114 年職類別薪資表 3 及支援服務表 16",
        "links": [
          {
            "label": "勞動部工業及服務業表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "看中階主管職類的統計範圍。"
          },
          {
            "label": "勞動部支援服務業表 16",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435016.ods",
            "note": "同一主管職類在支援服務業的樣本。"
          }
        ]
      },
      {
        "id": "same-market-paired-records",
        "title": "同市場雙職務原件",
        "links": [
          {
            "label": "臺大資工系行政與營繕分工",
            "href": "https://www.csie.ntu.edu.tw/zh_tw/member/Staff",
            "note": "同一系館分列空間借用、公共財產與工程維保工作。"
          },
          {
            "label": "臺北科技大學總務處營繕技術員徵才",
            "href": "https://per.ntut.edu.tw/p/406-1025-159173%2Cr589.php?Lang=zh-tw",
            "note": "校方載履約、驗收、進駐點交與薪級。"
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "系統流程原件",
        "links": [
          {
            "label": "IBM Maximo",
            "href": "https://www.ibm.com/docs/en/masv-and-l/maximo-manage/cd?topic=overview-work-order-statuses"
          }
        ]
      }
    ]
  },
  {
    "pairId": "career-technical-education-teachers-secondary-school-vs-tutors",
    "locale": "zh",
    "title": "高中职业技术教育教师 vs 家教与辅导教师：问谁负责课程考核",
    "description": "高中职业技术教育教师按课程目标组织班级技能学习并考核。家教与辅导教师按个人需要拆解一个知识点并复核。课程考核和个人练习要保留不同记录。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "技能课上一名学生没完成一个步骤，课后一对一辅导也看到了同一个卡点。职技教师要把班级任务和正式评量分开记录，家教则设计下一次个人练习。看岗位时核对谁能登记成绩、谁能交学习回馈。",
      "roleA": {
        "badgeTitle": "高中职业技术教育教师",
        "riasecLabel": "霍兰德 前三维 SCA · 档案码 S",
        "aliases": "职教课",
        "keywords": "专业课程、实习指导与考核"
      },
      "roleB": {
        "badgeTitle": "家教与辅导教师",
        "riasecLabel": "霍兰德 前三维 SCA · 档案码 S",
        "aliases": "家教",
        "keywords": "学习辅导、个别目标、反馈"
      },
      "interviewBoundaryTitle": "问谁负责课程考核",
      "interviewBoundaryQuestions": [
        "哪个岗位核专业课和实训成绩？",
        "怎样设定辅导目标及信息可见人？",
        "作品有缺时是否还能进入正式考核？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 S 与 S。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "班级技能要求和个人卡点",
      "summary": "职教教师写课程要求和评定。",
      "ariaLabel": "职教课 / 家教",
      "leftZoneTitle": "职教课",
      "leftSteps": [
        {
          "title": "读课程标准",
          "detail": "读专业群要求和学校所定安全条件。"
        },
        {
          "title": "讲解和带练",
          "detail": "组织班级教学及技能考核。"
        },
        {
          "title": "写成绩记录",
          "detail": "交教案、作品评分与进展记录。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "班级标准先公开",
        "line1": "按正式作业给结果。",
        "line2": "家教观察可供参考。"
      },
      "lowerBridge": {
        "title": "个别反馈回课程",
        "line1": "辅导侧针对一个卡点安排复练。",
        "line2": "经同意分享学习说明，不能改成绩。"
      },
      "rightZoneTitle": "家教",
      "rightSteps": [
        {
          "title": "看一次尝试",
          "detail": "查一段作答或作品。"
        },
        {
          "title": "定复练题",
          "detail": "围绕一个卡点讲解、练习并跟进。"
        },
        {
          "title": "写个人反馈",
          "detail": "交针对性练习与个人进展。"
        }
      ]
    },
    "matrix": {
      "title": "课程任务与个人复练的交件",
      "summary": "上海市中职教学管理规程同时写到针对性个别辅导、课堂教学日志与学业考核。对照当地专业教学标准，职教岗位面试可问哪一项实训按课程标准评、成绩记入哪里。个别辅导可问要解决哪一步学习困难、复做后怎样反馈，以及辅导者是否拥有校内评分权限。长宁区北新泾的公益家教也有先查学习进度与困难、再调整辅导安排的公开记录。两份本地材料可以对照教学交件。公益项目的时长和人员安排不能用来推定商业家教的计费。\n\n班级技能要求和个人卡点\n\n学校职业技术课与辅导可能共享练习材料，任务对齐点不同。职教老师要查课程目标、学生能掌握的技能、学校的设备及安全要求和课程反馈；辅导工作要识别个人在哪一步遇到障碍、用什么相近材料复查以及向谁汇报。班课成绩、出勤和个人支持记录分开，不把一张口头练习表当成在职业学校正式任教的资格。\n\n在面试作品里放一节可公开的课与一份短辅导记录。课堂侧应给整体任务、课时、材料和适配学生的练习；辅导侧给当前表现、仍需支持的困难和下一次证据。使用纸面内容，不实际操作设备。两侧可用同一种教学主题模拟，但教师负责课堂评估，辅导者只回报个人观察，不单方改成绩或选课。\n\n问储备有哪些类型：正式编制、合同、行业专家临时任课或校外课时，可能用不同制度。职业课程实际需要教研、实训监督、班级管理和企业联络；辅导工作也可能负责单独的约定、答疑和记录。校内参与教学时想转辅导，要补从个人行为倒推需要；反过来转群体授课，要练时间、教具和共同评分。\n\n报价按同一聘期核。职教侧注明保证课时、备课、教研、班级或实训责任以及是否补偿设备和外部工作；辅导侧列排班、未到场、临时取消、备课、记录与沟通。若附带培训或资格要求，问是否成为付费工作、晋升或仅提供参加机会。行业年均无法告诉你多少时间在授课，真正的比较从可核的聘书开始。\n\n当课程需要调整一项活动时，最有价值的作品能说明改变是为了班上大多数人完成目标，还是针对一个学生查清概念。可以用匿名题卡和教师说明，按规定保持学生数据不外传。在学校需做特殊支持、考试成绩或正式课程决定时，查记录应给哪位负责，不让课外辅导结论替代学校程序。\n\n职业学校的真实工作可从技能目标和实际课堂看。教案需要说明学生练习的共同内容、可用材料、设备条件与安全监督以及由谁判定，辅导者则把一人是否理解关键概念、目前拿到的证据与辅助方式交到核准的反馈记录。课程还可能对接企业或校内实训，未获批准的工位不能凭学生要练就加入安排。\n\n用一份纸上实训例做准备时，可问教学情境需要检查哪些资格与授权。教师可以读当前课程安排和教学通知，按校方规定从课前到反馈整理。辅导端可以设计不操作设备的一段例题或材料辨认，以复查当前障碍。两种课都可读公开规则，但没有学籍与成绩处理责任就不能代表学校改变这些正式记录。\n\n要从一对一支持转入集体授课，可练发现不同程度学员能否按同一目标完成，并写评估和安全权限。反向可练把所有学习事项简化到一个人能复做的动作，区分有帮助才做得到与换题后能自行完成。招聘文件若只说教学成果，问材料设计、共同评分或学员回馈是否真正由岗位承担。\n\n选择什么工作也影响一周的时间。技职课要看总课表、校务和设备的可用时间；辅导则看约定时段、改期、外出、准备及书面回馈。若用人单位还有考试、招生、行政或学生生活支持，逐项列职责与薪资，根据当前地区制度核入场条件。不能只把学校每节或家教每小时乘到全部可能时数。\n\n当单位要求课程外授课或实习，应先问谁能批准、是否要另备案以及培训和安全有无监督。工作产出可用一张模拟课程安排或学业辅导纪要表达，并写明所用规则和谁接。实际岗位中的准备时间、个别学情保密、值班和写给他人的材料分别要满足制度，职业作品可表达会核这些边界。\n\n面试也可核教师有没有参与教材适配、课程评估及学校内外协调。家教一侧要问能否查学生理解的证据，以及改例题、安排训练和回复家长分别由谁负责。只按练习次数付费的工作，未必涵盖准备和反馈，也不宜套成同样的任教责任。\n\n若学校另有实习监督任务，核是否计薪、谁批准并负责保管反馈单。",
      "roleAColumn": "职教课",
      "roleBColumn": "家教",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "读专业群要求和学校所定安全条件。",
          "roleB": "查一段作答或作品。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "组织班级教学及技能考核。",
          "roleB": "围绕一个卡点讲解、练习并跟进。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "任教与实习指导按学段、资格和学校授权。",
          "roleB": "不能用辅导身份代替学校考核权限。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交教案、作品评分与进展记录。",
          "roleB": "交针对性练习与个人进展。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "课堂、实训安排和备课占不同时间。",
          "roleB": "个人学员时间和反馈要求会影响排期。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "常用工作材料",
          "roleA": "课程评价量规与实习记录",
          "roleB": "错题记录与一组等难度的新题",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "实际工作环境",
          "roleA": "学校任教要核课表、监护任务和教案责任。",
          "roleB": "家教按约定处理改期、缺席和练习反馈。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一个单位标签，课堂和家教看法不同",
      "summary": "课堂图样少了标注，个人也在类似题目上漏标。",
      "triggerLabel": "材料不同：",
      "triggerBody": "课堂需查三项，个别练习只看是否会标单位。",
      "triggerCaveat": "用纸面作业和评分规则，不做任何设备操作。",
      "rows": [
        {
          "stage": "专业课",
          "roleLabel": "职教课",
          "tone": "roleA",
          "verifiedFacts": "有正式提交样本。",
          "openGaps": "实际图样缺单位。",
          "actionAndApproval": "按课程规则计入成绩。"
        },
        {
          "stage": "个别辅导",
          "roleLabel": "家教",
          "tone": "roleB",
          "verifiedFacts": "学员在单道题能认出单位。",
          "openGaps": "独立图样还会漏填。",
          "actionAndApproval": "换例观察是否自行标注。"
        }
      ],
      "recoveryAcceptanceTitle": "确认两轨证据",
      "recoveryAcceptanceCriteria": "分别写课程结果与个别练习，明确成绩权。",
      "defenseLayerNote": "个别练习改变的是证据和反馈，成绩仍由任课教师记录。"
    },
    "payAndCerts": {
      "title": "教育行业参考与实际课时",
      "summary": "共用行业均值，需核课程聘约与辅导条件。",
      "salaryHeading": "2025 年教育行业年平均工资",
      "salaryBody": "国家统计局中国大陆 2025 年教育行业年平均工资为城镇非私营单位人民币 133,539 元、城镇私营单位 63,908 元。\n\n两岗共用行业参考；不作为课堂和家教的职业工资。\n\n按同一时数比较学校课时、备课、实训监督及家教的答疑、记录和取消规则。",
      "certs": [
        {
          "name": "教师资格与校外培训",
          "officialScope": "中等职业学校的实习指导教师资格用于相应学校的实习指导。认定还应有相当助理工程师以上专业技术职务或中级以上工人技术等级。",
          "workplaceBoundary": "教育部第 53 号令规范面向规定年龄及学段对象的违法校外培训。按对象、活动内容和许可情况判断，另核校内支持及成人辅导。",
          "verificationTips": "先明确学段和机构，再核任课或服务资格。",
          "officialLinks": [
            {
              "label": "教育部教师资格条例",
              "href": "https://www.moe.gov.cn/jyb_sjzl/sjzl_zcfg/zcfg_jyxzfg/202204/t20220422_620496.html",
              "note": "核中职实习指导资格范围。"
            },
            {
              "label": "教育部校外培训办法",
              "href": "https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/guizhang/202309/t20230912_1079802.html",
              "note": "核适用对象与实际行为。"
            }
          ]
        },
        {
          "name": "职业学校兼职专业课教师",
          "officialScope": "教育部等部门的管理办法将职业学校兼职教师的工作限定为受聘的专业课、实习实训等任务，首次上岗前须通过教育教学能力培训。",
          "workplaceBoundary": "这条路径适用于职业学校聘请兼职教师。培训机构或个人辅导的聘任条件依具体服务类别另查。",
          "verificationTips": "让学校说明是否按兼职专业课岗位聘用、培训由谁组织、实训考核由谁确认。",
          "officialLinks": [
            {
              "label": "教育部职业学校兼职教师管理办法",
              "href": "https://www.moe.gov.cn/srcsite/A10/s7151/202310/t20231030_1088124.html",
              "note": "见适用对象、首次上岗培训和聘任管理。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问教学与备课时数",
      "interviewChecklistQuestions": [
        {
          "label": "职教课",
          "question": "实训带教和备课怎样计入薪资？"
        },
        {
          "label": "家教",
          "question": "课时费含备课和取消吗？"
        }
      ]
    },
    "checklist": {
      "title": "比你想交教案还是辅导记录",
      "summary": "安排一次班级考核和一次个人复练来判断偏好。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "读课程标准",
          "summary": "说明哪项能力怎样从作品验证。",
          "interviewQuestions": [
            "哪个岗位核专业课和实训成绩？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看一次尝试",
          "summary": "说明如何用可比练习验证理解。",
          "interviewQuestions": [
            "怎样设定辅导目标及信息可见人？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "讲解和带练",
          "summary": "问备课、实训室监督与学校安排。",
          "interviewQuestions": [
            "实训室授课和设备管理分开吗？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "定复练题",
          "summary": "问单人时间、材料及反馈工时。",
          "interviewQuestions": [
            "辅导侧的学习记录何时交？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "作品有缺时是否还能进入正式考核？"
      ],
      "crossTrackNote": "兼任时分清课程成绩和个别意见。",
      "offlinePrintHint": "带合适公开的课程评分单或反馈。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 图样标签漏在什么地方",
      "summary": "只用虚拟纸面样本，分课程和辅导两份交件。",
      "publicLinks": [
        {
          "label": "教育部｜中职专业教学标准制订意见",
          "href": "https://www.moe.gov.cn/srcsite/A07/moe_953/201212/t20121217_146273.html",
          "note": "区分实践任务过程记录与学习结果，练习按题面人员权限。"
        }
      ],
      "factSummary": "模拟 V4。课程图样要求编号、版本及单位，已填前两项，无单位，三项等权。学员 L 练习会认单位符号，但两张练习图都没写单位。\n\n任课教师登记课程成绩。辅导侧用新纸样检查能否独立补单位，只向教师分享单一学习观察。\n\n练习图卡只用虚拟记录。正式作业封面标构件编号 V4 和版次 2，下方尺寸欄未写单位。评分表三个标记等权；识别单位符号的课堂小题不当作正式图样已有单位。家教换一张不同尺寸的纸练卡，让 L 在没有提示的空格自行写单位；再核是不是忘标而非不认识符号。回给教师的只是一条在新卡是否独立填上的观察，不替正式成绩打分。任课教师登记正式作业的依据、分母及该补哪栏。\n\n正式作业与练习卡使用分开的编号。评分只看正式练习上写出的三个等权要求；通过知识测验不能替代缺少的标注。家教的一次补标观察只反馈学习情况，不得回填正式成绩。两份回单都保留记录人和待复核项。\n\n评阅和个别反馈分成两张带日期的记录。只要正式作业仍没填单位，练习会做也不能给这项正式分数。",
      "taskA": {
        "title": "交课程核对",
        "instruction": "算课件完成项比例、缺项及登记人。"
      },
      "taskB": {
        "title": "交个别练习说明",
        "instruction": "写卡点、一次新练习可看之处和可分享对象。"
      },
      "rubricTitle": "中等职教任务",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：识别缺单位。",
        "专业课：按三项算。",
        "专业课：成绩由教师登记。",
        "家教：提独立观察，不改课成绩。"
      ],
      "sampleAnswerA": "符合 2/3 项，缺单位，由任课教师登记。",
      "sampleAnswerB": "L 认识符号但画图遗漏单位。给新图样观察能否自主补标，向教师分享这一学习观察，正式成绩由任课教师原样保留。",
      "publicLinksHeading": "工作原证：",
      "factSummaryHeading": "离线题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "比较专业课教学与个别带练",
      "summary": "以真实教学任务选下一个岗位。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "看邻近教育工作",
          "description": "分清谁交课程教案、谁交进展反馈。",
          "purposeHint": "核正式任课。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "记录考核权限问题",
          "description": "写学校成绩及家教意见各归谁。",
          "purposeHint": "面谈时核对。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 S 看两类教学活动",
          "description": "试一次课堂安排与个别解释。",
          "purposeHint": "找你想常做的事。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "探索工作节奏",
          "description": "比较班级时间和一个学员的排期。",
          "purposeHint": "用结果查工作条件。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "职教课",
          "href": "/zh/career/jobs/career-technical-education-teachers-secondary-school"
        },
        {
          "label": "家教",
          "href": "/zh/career/jobs/tutors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "职教教师和家教主要差别是什么？",
        "answer": "职教教师教正式课程、安排班级学习并评定。家教围绕个人目标提供练习及反馈。"
      },
      {
        "id": "question-2",
        "question": "会一门技术就能担任实习指导教师吗？",
        "answer": "还要核学校学段、教师资格及实际技术等级要求。行业经历不能单独代替。"
      },
      {
        "id": "question-3",
        "question": "行业平均工资可估课时费吗？",
        "answer": "不能直接套用。以实际授课、备课、答疑及取消计费条件换算。 看书面聘书时，把固定敘薪或学校聘期、课时费、备课、取消及材料分列。可以逐项核查实训课程、正式评价及学校责任，以及对同目标的换题复测、备课和课后反馈是否列入职责、评审和调薪书面条款。只看管活动、没有授课或复测的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "家教的反馈会改学校成绩吗？",
        "answer": "家教可按同意交学习反馈，课程成绩仍由授权的学校人员登记。"
      },
      {
        "id": "question-5",
        "question": "工具能决定正式成绩吗？",
        "answer": "工具可检查预设字段和提示缺项，任课教师负责最终课程考核。"
      },
      {
        "id": "question-6",
        "question": "用哪种作品说明我会给实训反馈？",
        "answer": "可以用 Canvas 的评分量表给不同成果写可观察条件，再用一份授权的匿名学生作品演示如何给反馈。一页写面向班级的评价依据，另一页写辅导下一次要验证的动作。"
      },
      {
        "id": "authorized-work-example-1",
        "question": "实训课教师和课外辅导者各自对评分负责吗？",
        "answer": "实训教师将行业任务拆成学校要求的讲解、练习和成果评价，负责所受聘安排中的教学记录和正式评分。辅导工作可以用另一个材料定位学生卡点，并报告学习反馈或后续建议。学生在一对一支持里认出符号，不会改变原作业里是否标到位。另查相应教师资格、业务范围、是否涉及校内任用或校外服务。对一份职位，先核要交的是教学方案、实训成果与学校评价，还是补充练习与后续记录，再判断你愿意承担班级教学与制度责任或细致的个人反馈。"
      },
      {
        "id": "authorized-work-example-2",
        "question": "作品集怎么展示能教、也能核学生有没有学会？",
        "answer": "实训作品先选一项可以纸上讲清的行业任务，写知识目标和适用学生，然后让练习交件与评分准则对应。辅导样本选一个能在新题观察的具体错误，用相似但未讲过的题复查理解并解释下一步。不要用企业保密材料、真实学生记录或危险设备展示。问雇主评估成果、教案审阅与备课如何计工时，能不能有资深人回馈。固定聘期、课后活动、工具材料和取消情况均应列入待遇比较。授课协作也须按现行聘任与教育管理规则判断，不替学校改变正式结果。"
      }
    ],
    "sourceGroups": [
      {
        "id": "verified-local-role-evidence",
        "title": "同市场职业分工原件",
        "links": [
          {
            "label": "上海市教委｜中职教学管理规程",
            "href": "https://edu.sh.gov.cn/xxgk2_zdgz_zyjy_02/20230625/36dac90396b3476984b4270d6397d852.html",
            "note": "看针对性个别辅导、第二十六条学业考核与第二十七条教学日志。"
          },
          {
            "label": "上海长宁｜北新泾一对一公益家教",
            "href": "https://zwgk.shcn.gov.cn/xxgk/ssxm-bxjjdzdgz/2025/101/77290.html",
            "note": "街道项目说明列先了解进度与困难再调整内容；属于志愿服务。"
          },
          {
            "label": "上海市教委｜中职专业教学标准",
            "href": "https://edu.sh.gov.cn/zyjy_zjxx/20230707/cda10543e67a45f49a22b3e613dc15f1.html",
            "note": "通知附件为具名专业标准；用于核对课程、实训及评价的正式范围。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "课程与辅导的任务证据",
        "links": [
          {
            "label": "高中职业技术教育任务",
            "href": "https://www.onetonline.org/link/summary/25-2032.00#Tasks",
            "note": "同语旧稿收录美国职业活动。"
          },
          {
            "label": "家教和辅导职业活动",
            "href": "https://www.onetonline.org/link/summary/25-3041.00#Tasks",
            "note": "同语旧稿所列美国任务参照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年教育行业年平均工资",
        "links": [
          {
            "label": "国家统计局 2025 教育业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "依城镇单位性质查行业。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆职业学校任用文件",
        "links": [
          {
            "label": "教育部职业学校兼职教师管理办法",
            "href": "https://hudong.moe.gov.cn/srcsite/A10/s7151/202310/t20231030_1088124.html",
            "note": "第 3 条的兼职教师仍由职业学校聘请并承担专业课程或实训；校外辅导经验可在具体招聘中说明，但不能从“兼职”二字推定岗位性质相同。"
          },
          {
            "label": "教育部职业教育双师型教师认定通知",
            "href": "https://www.moe.gov.cn/srcsite/A10/s7034/202210/t20221027_672715.html",
            "note": "重点看职教专业课教师及实习指导教师的认定范围，和具体的岗位聘用要求分开。"
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "软件流程原件",
        "links": [
          {
            "label": "Canvas",
            "href": "https://community.instructure.com/zh/instructure/kb/articles/661107-how-do-i-add-a-rubric-in-a-course-using-enhanced-rubrics"
          }
        ]
      }
    ]
  },
  {
    "pairId": "career-technical-education-teachers-secondary-school-vs-tutors",
    "locale": "en",
    "title": "Career/technical education teachers, secondary school vs. Tutors: Does the job own course assessment or targeted practice?",
    "description": "A secondary CTE teacher plans and assesses a career or technical course for a class, with responsibilities for supervision and school records. A tutor uses an individual attempt to teach a narrower objective. Compare who owns the course standard, who can create practice and who records credit.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A student misses one step in a class skills task, then gets stuck in the same place during a tutoring session. The CTE teacher has a class standard and school record to manage; the tutor adapts the next individual practice. Ask who can record a grade and who supplies feedback.",
      "roleA": {
        "badgeTitle": "Career/technical education teachers, secondary school",
        "riasecLabel": "Holland top 3 SCA · profile code S",
        "aliases": "CTE",
        "keywords": "Technical curriculum, group instruction, assessment"
      },
      "roleB": {
        "badgeTitle": "Tutors",
        "riasecLabel": "Holland top 3 SCA · profile code S",
        "aliases": "Tutoring",
        "keywords": "Individual practice, evidence and feedback"
      },
      "interviewBoundaryTitle": "Does the job own course assessment or targeted practice?",
      "interviewBoundaryQuestions": [
        "Does the role teach a named career pathway and award credit?",
        "Who sets the objective and can receive the progress note?",
        "What state assignment or school approval applies?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report S and S. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "A technical course and an individual learning gap",
      "summary": "The teacher sets a course task and published assessment criteria.",
      "ariaLabel": "CTE / Tutoring",
      "leftZoneTitle": "CTE",
      "leftSteps": [
        {
          "title": "Define competency",
          "detail": "Start from course competencies, student work and school approval."
        },
        {
          "title": "Teach the class",
          "detail": "Teach and supervise technical learning, and assess class work."
        },
        {
          "title": "Record assessment",
          "detail": "Deliver lesson plans, class assessments and progress records."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Course outcome",
        "line1": "Use the stated criteria to assess the submitted work.",
        "line2": "Do not change formal grades based on an outside summary alone."
      },
      "lowerBridge": {
        "title": "Practice outcome",
        "line1": "The tutor identifies a specific concept and tests another example.",
        "line2": "A permitted summary can inform the teacher without changing the formal assessment."
      },
      "rightZoneTitle": "Tutoring",
      "rightSteps": [
        {
          "title": "Read an attempt",
          "detail": "Start with a learner's attempt and agreed target."
        },
        {
          "title": "Check one concept",
          "detail": "Provide focused help and check a comparable attempt."
        },
        {
          "title": "Report progress",
          "detail": "Deliver a short individual learning record and new practice."
        }
      ]
    },
    "matrix": {
      "title": "Course credit and individual practice outputs",
      "summary": "A technical course and an individual learning gap\n\nIn school technical education, the work begins with what a class is expected to learn, which practical experience is authorized and how the instructor is expected to observe skills. A tutor starts with an individual goal, identifies where the learner gets stuck and checks whether evidence of progress can be reproduced. A course grade, a supervision record and a private tutoring note have different owners and purposes. A good handoff makes it possible to tell whether a support action changed what a student can do.\n\nUse the same broad topic but two deliverables for a portfolio. For the class, prepare a plain-language objective, a paper activity, a plan for different experience levels and an assessment idea. For a tutor, prepare a short example, one observed misconception and a way to check a nearby problem. In an actual school setting, assess permissions, equipment and supervision separately. A practice sheet can illustrate instructional reasoning without asking a student to operate a machine or share personal records.\n\nFind out how a new instructor spends time. A school program may require records, alignment to a course sequence, industry coordination, supervised lab time and feedback from an administrator. An individual tutoring opening may require flexible scheduling, progress reports and recovery work after a missed session. The titles do not answer how much paid preparation applies. Ask the employer to show which deliverables matter on the first review and whether ownership or curriculum design changes over time.\n\nCompare terms on a common calendar. Include guaranteed weeks, salary or hours, lesson preparation, assessments, training, lesson supply costs and policies about cancellations or group size. A high tutoring rate can be for a narrow set of paid meetings with no guarantee about bookings; a salary can cover specified duties that extend beyond the timetable. For CTE roles, check current state routes and local assignment requirements. Private tutoring and formal school appointment have distinct responsibilities and possibly distinct protections.\n\nCareer changers can transfer communication, feedback and material preparation without inferring authorization. Someone from tutoring can practice assessing evidence for a group and adapting a lesson for different starting points. Someone from CTE can practice defining a single learner’s starting goal and using a second prompt before reporting progress. Ask who owns program results and who can see a learner record. The distinction matters if a position is mostly administrative or requires licensed duties.\n\nCheck whether the posting serves a whole timetable, a class program or a short engagement with an individual learner. Technical education can combine lesson design, practical supervision, assessment and school procedures. Tutoring can require diagnosing an immediate need and preparing a separate problem or example to test progress. Work that looks like teaching may include equipment oversight or records as a separate assignment. Use a recruitment notice and its applicable framework before inferring what a new hire must be allowed to do.\n\nA clear work sample can explain an approved paper activity and identify which stages require an instructor to check them. A tutoring note can describe a learning goal, one observation, the alternative example and the evidence for the next session. Do not infer a grade change or permission to use school records. Give each document a reader who can act on it. This makes your experience easier to assess than a list of textbooks or software.\n\nWhen comparing workload, include responsibility for different student levels and project dates. Technical instructors may have recurring school-year duties, department reviews and coordination with school staff or related partners. Tutors may have fewer guaranteed hours and additional preparation or cancellations. Check which working periods are paid, where state school requirements apply and what is provided as training. Two rates may have very different preparation and supervision obligations.\n\nAsk what the employer includes in a higher grade. For technical education, it may recognize responsibility for a course sequence, assessments or approved practical instruction. For tutoring, it may recognize developing a learning plan, seeing measurable progress or handling a specified subject or age range. Look for documented criteria and feedback. Make sure a job promised as teaching will not spend all of its guaranteed hours on equipment lists, scheduling or handing out standard material.\n\nLos Angeles Unified lists career technical teaching across K–12 and adult education, with the relevant California credential. Its Extended Day Tutor flyer is for current district employees and lists part-time individual or small-group instruction, a learning plan and progress records. Ask which teaching assignment is available, who records the official result, and how preparation and follow-up are paid. The tutor flyer describes one program’s requirements.",
      "roleAColumn": "CTE",
      "roleBColumn": "Tutoring",
      "expandButtonLabel": "Show 3 more: Limits, Work tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Start from course competencies, student work and school approval.",
          "roleB": "Start with a learner's attempt and agreed target.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Teach and supervise technical learning, and assess class work.",
          "roleB": "Provide focused help and check a comparable attempt.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Follow state and district assignment rules.",
          "roleB": "Tutoring does not imply authority to award school credit.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver lesson plans, class assessments and progress records.",
          "roleB": "Deliver a short individual learning record and new practice.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Class schedules, shop supervision and equipment access shape the week.",
          "roleB": "Session schedules, preparation and learner availability affect hours.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work tools",
          "roleA": "Assignment rubric and course learning outcomes",
          "roleB": "Tutor observation log and a parallel prompt",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "School appointments can include lesson and shop supervision.",
          "roleB": "Ask whether canceled appointments and preparation time are paid.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A group drawing assessment and one learner's follow-up",
      "summary": "A class portfolio and a tutoring worksheet use the same technical drawing topic.",
      "triggerLabel": "Evidence differs: ",
      "triggerBody": "The school drawing criterion has three fields. A practice note concerns one field only.",
      "triggerCaveat": "Only evaluate a simulated label and result table. No workshop or equipment operation.",
      "rows": [
        {
          "stage": "Course record",
          "roleLabel": "CTE",
          "tone": "roleA",
          "verifiedFacts": "The school has the actual submitted record.",
          "openGaps": "One field is incomplete under the course criterion.",
          "actionAndApproval": "The CTE teacher records the result in class assessment."
        },
        {
          "stage": "Practice record",
          "roleLabel": "Tutoring",
          "tone": "roleB",
          "verifiedFacts": "The learner can identify the symbol in one prompt.",
          "openGaps": "A wrong label still appears in a new context.",
          "actionAndApproval": "Practice the naming requirement and report results without updating credit."
        }
      ],
      "recoveryAcceptanceTitle": "Record two distinct decisions",
      "recoveryAcceptanceCriteria": "State which record supports class assessment and what the tutor can share.",
      "defenseLayerNote": "A tutor can send observations within permission. The assigned teacher owns the course assessment."
    },
    "payAndCerts": {
      "title": "May 2025 employee wages and route-specific work terms",
      "summary": "National employee pay gives a benchmark. Compare school contracts and hourly tutoring separately.",
      "salaryHeading": "U.S. teaching wage medians",
      "salaryBody": "U.S. May 2025 OEWS national annual medians are $66,270 for Secondary Career/Technical Education Teachers (25-2032) and $43,350 for Tutors (25-3041), a $22,920 difference between national employee estimates. Tutors report annual P10, P25, P75 and P90 wages of USD 29,430, 35,000, 54,860 and 75,990. The 90th-percentile tutor estimate is above the CTE teacher median. OEWS measures gross straight-time pay for employees and omits employer benefits. National annual wages at P10, P25, P50, P75 and P90, in that order. Secondary career and technical education teachers: $50,040, $60,590, $66,270, $80,060, $101,340.\n\nCompare school contract length, class preparation and supervision with tutoring contact hours, cancellations, travel and progress notes. Self-employment income is outside these wage estimates.\n\nBLS describes typical entry requirements. Licensure, course assignments and tutor screening are set by the relevant program and authorities. Over the same five years, put paid industry work or paid tutoring hours on the income side. Subtract coursework, exam and credential costs after reimbursement. Put supervised teaching or tutoring preparation time on the calendar, then compare the terms of the first paid offer that each route actually permits.",
      "certs": [
        {
          "name": "Secondary CTE teaching authorization",
          "officialScope": "States set criteria for teaching a technical subject. California's Designated Subjects credential and Washington's CTE certificate provisions are two separate examples.",
          "workplaceBoundary": "A trade credential is separate from a school teaching appointment and individual tutoring.",
          "verificationTips": "Find the rules for the assignment and verify hours, industry experience and scope with the employer.",
          "officialLinks": [
            {
              "label": "California CTC CTE credential leaflet",
              "href": "https://www.ctc.ca.gov/credentials/leaflets/cl-888/",
              "note": "Designated Subjects CTE route."
            },
            {
              "label": "Washington CTE certificate rule",
              "href": "https://apps.leg.wa.gov/wac/default.aspx?cite=181-77-041",
              "note": "State certificate requirements example."
            }
          ]
        },
        {
          "name": "Tutor preparation and employer screening",
          "officialScope": "BLS describes some college in the tutoring subject as typical preparation. Some employers prefer prior teaching experience or a state teaching credential.",
          "workplaceBoundary": "A program’s tutoring criteria cover its own assignments. Secondary CTE course authorization is a separate state-specific inquiry.",
          "verificationTips": "Check the subject, student group and any screening, training or safeguarding procedures in the actual posting.",
          "officialLinks": [
            {
              "label": "BLS Tutors: How to Become a Tutor",
              "href": "https://www.bls.gov/ooh/education-training-and-library/tutors.htm#tab-4",
              "note": "See typical education and employer preferences."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask how preparation and assessment are paid",
      "interviewChecklistQuestions": [
        {
          "label": "CTE",
          "question": "Do shop supervision and preparation fall within contracted hours?"
        },
        {
          "label": "Tutoring",
          "question": "Are session cancellations and preparation paid?"
        }
      ]
    },
    "checklist": {
      "title": "Pick a teaching responsibility to compare",
      "summary": "Find out whether you will lead a course or coach during set sessions.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Define competency",
          "summary": "Use a competency and submitted work to explain a grade decision.",
          "interviewQuestions": [
            "Does the role teach a named career pathway and award credit?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read an attempt",
          "summary": "Explain how a specific misunderstanding was checked.",
          "interviewQuestions": [
            "Who sets the objective and can receive the progress note?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Teach the class",
          "summary": "Ask about curriculum, school supervision and required assessment.",
          "interviewQuestions": [
            "Which practice and safety responsibilities are supervised?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Check one concept",
          "summary": "Ask how individual materials, progress notes and session changes are handled.",
          "interviewQuestions": [
            "How are tutor records carried back to the school?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What state assignment or school approval applies?"
      ],
      "crossTrackNote": "A combined job can still give one person the official grade decision.",
      "offlinePrintHint": "Bring an anonymized rubric or a targeted practice note."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · a course criterion and a tutoring note",
      "summary": "Use the two practice records and the stated sharing rule. This is a classroom documentation exercise, with no equipment use.",
      "publicLinks": [
        {
          "label": "Technical education occupational tasks",
          "href": "https://www.onetonline.org/link/summary/25-2032.00#Tasks",
          "note": "Course planning and technical teaching context. The worksheet is simulated."
        }
      ],
      "factSummary": "Practice V4. An artifact needs an ID, revision number and unit label. ID and revision are present, but units are missing. The class record counts each field equally. Learner L reads a unit symbol correctly in a practice prompt but omits the unit label on two practice drawings.\n\nOnly the assigned CTE teacher records the result of this class assessment. Tutor creates a new paper prompt for L to include the unit label and shares only the specific learning point with the assigned teacher, without sharing the course record.\n\nThe paper drawing identifies artifact V4 and revision 2. Its dimension box has no unit. The class assessment checks each of the three fields equally. For a tutor’s probe, use a different sketch with a new dimension and a blank unit box. Ask L to label it without prompting, then record that one observation. The tutor does not assign or revise a class grade, and the teacher does not infer successful labeling from recognition alone.\n\nWrite the official assignment and new practice card on separate lines. A practice observation can be shared with the teacher but cannot change the grade. Keep the rubric evidence attached to the official submission.",
      "taskA": {
        "title": "Assess the submitted artifact",
        "instruction": "Report the artifact result and who enters it. State which field is missing."
      },
      "taskB": {
        "title": "Write an individual practice note",
        "instruction": "Name L's gap and one observation for the new prompt. State who receives a permitted brief note."
      },
      "rubricTitle": "Secondary CTE task context",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: identify the omitted label.",
        "CTE: count correct fields and name the assigned assessor.",
        "Tutor: design one observable follow-up.",
        "Tutor: share a learning note only."
      ],
      "sampleAnswerA": "Class artifact meets 2/3 fields. Missing units. The assigned CTE teacher records this class assessment.",
      "sampleAnswerB": "L can recognize a unit symbol, but omits the label on drawings. Give a different paper drawing and check if the learner adds the units without prompting. Send the specific observation to the teacher without changing the class assessment.",
      "publicLinksHeading": "Original reference: ",
      "factSummaryHeading": "Desk exercise record: ",
      "sampleAnswerALabel": "First work sample: ",
      "sampleAnswerBLabel": "Second work sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore different ways to teach a technical concept",
      "summary": "Check which responsibilities you want to repeat.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find adjacent education jobs",
          "description": "Compare course leadership with individualized help.",
          "purposeHint": "Check the professional boundaries of each.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a question about course credit",
          "description": "Record who owns the assessment and who reports practice.",
          "purposeHint": "Use it when reviewing job descriptions.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore common S activities",
          "description": "Try leading a paper task and giving targeted feedback.",
          "purposeHint": "Observe which kind of teaching you prefer.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Consider workload and supervision",
          "description": "Reflect on class responsibility and learner schedules.",
          "purposeHint": "Ask about the planning and support teams.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "CTE",
          "href": "/en/career/jobs/career-technical-education-teachers-secondary-school"
        },
        {
          "label": "Tutoring",
          "href": "/en/career/jobs/tutors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How does a CTE teacher differ from a tutor?",
        "answer": "A CTE teacher teaches and assesses an approved course for a group. A tutor responds to an individual's needs and tracks practice progress."
      },
      {
        "id": "question-2",
        "question": "Does industry experience authorize school teaching?",
        "answer": "Industry experience alone does not authorize school teaching. California's Designated Subjects credential addresses instruction in the named career education subject. Check the assignment and state credential."
      },
      {
        "id": "question-3",
        "question": "Can I compare a school salary with a tutoring rate?",
        "answer": "Use the same period and include preparation, canceled sessions, school duties and documentation. The national medians do not price a private contract. Put school appointment pay, session rates, preparation, cancellations and materials on separate lines. For one role, check whether technical instruction, curriculum ownership and formal assessments are credited in the written grade. For the other, ask how new practice items, documented feedback and paid preparation count. If the position amounts to classroom supervision without instruction or feedback, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately. For a contract, include unpaid preparation, waiting, travel and follow-up in the hours denominator when those activities are required. Compare an employee offer’s guaranteed pay and paid hours separately."
      },
      {
        "id": "question-4",
        "question": "Can a tutor set a student's course grade?",
        "answer": "Not by virtue of tutoring. Confirm the program's assessment authority and what evidence can be shared."
      },
      {
        "id": "question-5",
        "question": "Can a tool decide the formal course assessment?",
        "answer": "It can check predefined fields and flag gaps. The assigned teacher decides how the course assessment applies."
      },
      {
        "id": "question-6",
        "question": "What can I bring to a teaching interview from work as a tutor?",
        "answer": "Bring a de-identified performance example and the feedback you gave. You could use Canvas rubrics to attach criteria to an assignment and demonstrate how your comments connect to those criteria. Mark whether the criteria belong to a formal course or are a private practice aid."
      },
      {
        "id": "authorized-work-example-1",
        "question": "How do teaching, tutoring and assessment of technical work overlap?",
        "answer": "A secondary career and technical education teacher generally works with a school course, its standards, group instruction, assignments and formal assessment. An individual tutor can respond to a specific misconception, prepare a fresh task, check progress and communicate a narrow observation. A useful practice observation is not permission to change the student’s official grade. Look up the requirements for teaching at the relevant school or district and check what the tutoring provider expects. Before accepting an offer, ask what the first independent deliverable is: a documented sequence, an assessment and feedback on class work, or an individual progress record. A combined position can assign separate responsibilities without merging them into one verdict."
      },
      {
        "id": "authorized-work-example-2",
        "question": "What evidence can you use when switching between the two roles?",
        "answer": "For teaching, choose a public technical learning goal, organize a lesson without any real student data, and show how an assessment measures the same skill. For tutoring, show how you would recognize an error, pick a new prompt that does not give away the answer and pass an observation to the responsible teacher if appropriate. Use only a paper activity rather than operational or hazardous instruction. Explain whose decision it is to assign a grade. To compare the offers, list work with a group, preparation time, availability of classroom materials or support, paid work after the lesson, and required training. If a teaching or tutoring opening is seasonal, use the actual guaranteed months."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Technical education and tutoring evidence",
        "links": [
          {
            "label": "Technical education occupational tasks",
            "href": "https://www.onetonline.org/link/summary/25-2032.00#Tasks",
            "note": "Course planning and technical teaching context. The worksheet is simulated."
          },
          {
            "label": "Tutor activities",
            "href": "https://www.onetonline.org/link/summary/25-3041.00#Tasks",
            "note": "Individual instruction and evaluation."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "U.S. teaching wage medians",
        "links": [
          {
            "label": "May 2025 CTE occupation wage series",
            "href": "https://data.bls.gov/oesprofile/?major_group=250000&measure=13&occupation=252032&year=2025",
            "note": "National annual employee median."
          },
          {
            "label": "May 2025 tutoring occupation wage series",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=250000&measure=13&occupation=253041&year=2025",
            "note": "National estimate for 25-3041."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Secondary career and technical education teachers national wage table",
            "href": "https://www.onetonline.org/link/localwages/25-2032.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      },
      {
        "id": "local-employer-records",
        "title": "Same-market employer records",
        "links": [
          {
            "label": "Los Angeles Unified | Career Technical Education teacher",
            "href": "https://careers.lausd.org/hr/job/Adult-EdCareer-Tech-Ed-Teacher-%2819990010%29/1238282700/",
            "note": "District role listing spans K–12 and adult education and identifies California credential eligibility."
          },
          {
            "label": "Los Angeles Unified | ASAP teacher-tutor program",
            "href": "https://studentsupportprograms.lausd.org/apps/pages/ASAP",
            "note": "District program Purpose and Objectives describe review of academic records, individual plans, and tutoring in individual or small-group settings."
          },
          {
            "label": "Los Angeles Unified | ASAP program FAQ",
            "href": "https://media.edlio.net/db2c3101/b97bb0ab/8e68c49a/98a7bab947a14cfeb88b7aa901ec5a84?_=ASAP+FAQs+Updated+8-22-24.pdf",
            "note": "District FAQ pp. 1–3 cover after-school tutoring, Welligent records, MAP Growth progress checks and the district-employee credential requirement."
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "Software workflow reference",
        "links": [
          {
            "label": "Canvas",
            "href": "https://community.instructure.com/zh/instructure/kb/articles/661107-how-do-i-add-a-rubric-in-a-course-using-enhanced-rubrics"
          }
        ]
      }
    ]
  },
  {
    "pairId": "career-technical-education-teachers-secondary-school-vs-tutors",
    "locale": "zh-TW",
    "title": "技術型高中專業與技術科目教師 vs 課業輔導與家教老師：問工作是課程評量還是個別練習",
    "description": "技術型高中專業與技術科目教師規劃群科課程、班級練習及評量。課業輔導與家教老師先找一位學員需要補強的觀念。兩邊都教技能，正式成績、個人回饋及可分享資料不同。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "技能課上有位學生漏做一步，課後個別練習又卡在同一處。技高專技教師要處理全班的實作與正式評量，家教要調整這一位學生的下一個練習。面談時問清誰可登分、誰交個別回饋。",
      "roleA": {
        "badgeTitle": "技術型高中專業與技術科目教師",
        "riasecLabel": "何倫 前三維 SCA · 檔案碼 S",
        "aliases": "專業群科",
        "keywords": "技高群科、課務、評量"
      },
      "roleB": {
        "badgeTitle": "課業輔導與家教老師",
        "riasecLabel": "何倫 前三維 SCA · 檔案碼 S",
        "aliases": "課輔家教",
        "keywords": "個別教學、作業回饋、追蹤"
      },
      "interviewBoundaryTitle": "問工作是課程評量還是個別練習",
      "interviewBoundaryQuestions": [
        "哪個群科或專業科目適用？",
        "個別學習紀錄應給哪位窗口？",
        "可分享家教的學習結果到什麼程度？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 S 與 S。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "正式課程與補強一個觀念",
      "summary": "任課教師說明課程要求。",
      "ariaLabel": "專業群科 / 課輔家教",
      "leftZoneTitle": "專業群科",
      "leftSteps": [
        {
          "title": "讀群科要求",
          "detail": "讀群科教學及校內授課任務。"
        },
        {
          "title": "帶班級練習",
          "detail": "安排班級練習、實習輔導及課程考核。"
        },
        {
          "title": "做課程評量",
          "detail": "交教案、學生作品及評量表。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "班級教學",
        "line1": "用已知標準檢查作業並登記。",
        "line2": "個別回饋可提供教學線索。"
      },
      "lowerBridge": {
        "title": "家教回饋",
        "line1": "先釐清一項可觀察的卡點。",
        "line2": "依約定分享，不取代正式成績。"
      },
      "rightZoneTitle": "課輔家教",
      "rightSteps": [
        {
          "title": "看個別作品",
          "detail": "看一小段練習及學員需求。"
        },
        {
          "title": "用新例確認",
          "detail": "針對一個觀念換題確認並留學習紀錄。"
        },
        {
          "title": "留回饋",
          "detail": "交學習狀態、換題再練活動及個別回饋。"
        }
      ]
    },
    "matrix": {
      "title": "班級教學和個別輔導的工作成果",
      "summary": "正式課程與補強一個觀念\n\n技職課程與家教都要讓人學會新的事。課程端要核班級目標、教材、實習安排、校方核定的工作與如何評量；個別輔導著重一人卡在哪裡、可以用何種材料做第二次確認、摘要可以交給誰。成果紀錄有各自的讀者，不能用一張出席表代表個別學生已會操作。\n\n用同一個主題準備兩份作品。技職課可交目的、紙上案例、不同程度的安排、觀察結果和需要另經核准的實習。家教端可交一個作答片段、判斷依據、要改用的例題及回饋。實習安全、實地作業和個別資料的權限應回任教機構或委託規範，不用實際工具和他人原始紀錄做展示。\n\n工作職稱如果同時含教學、班務、產學合作與個別指導，先問交哪張表、誰讀、持續多久。任教資格、技術專業、機構聘任和可獨立負責的實習，分成不同活動核。想由輔導進入班級授課，補共同評量與時間管理；想從授課轉去個別支持，練如何用不同題面檢查同一學習要點。\n\n用同一期比較受僱與按堂。技職端可能需要固定課表、備課、教研、實習監督及班級聯繫；家教端要核車程、家長或校方回覆、準備和取消的給付。先將已承諾時數寫出，另列可選課或之後才可取得的時數。比較工作成長時，問是否能在導師閱覽後獨立準備課程，還是主要做代課與教材搬運。\n\n收到學生的學習紀錄，不要假設可換地方用。課程階段依各校規管理評量及回饋，家教要核可供委託者與本人看的範圍。教學助理可留課堂安排與進度，涉及正式課程、特殊服務或學籍，尤其要知道該交哪一位。入職面談問初次交件要查的原規定，有助於辨識這是哪一種學習工作。\n\n職校可以從整班課程、教材、評量、設備權限與校務安排看要招的老師。家教一對一要看究竟誰要練什麼、卡在哪段、是否能在近似的題目上再做一次。若職校需要校外實習或參訪，應先核教師、學校及合作單位各自權責，不讓自主家教的經歷被誤讀為正式課程授權。\n\n新人試教或面談不必實際用機台，可交教學目標、書面案例和需主管、教師或實習窗口另核的條件。另寫一份家教進度單，標明個人目標、有無提示和後續檢查。課堂如果有同分數但不同成因，可做不同的學習協助。說明教師能改規劃還是提出建議，及輔導者只有回饋權限。\n\n在校內外都有教學履歷的人，可問職缺主要需要群體授課、專業科目、課務或家長溝通。若既要寫教材又要留個別學情，核誰可取得哪些資料、誰能對正式成績負責。兩份職缺的訓練可能分別是教研、專業認證、團體活動或單一學科，不必假設任何一張證照能覆蓋所有學生支持。\n\n待遇比較先列保證時段與備課，另記寒暑、改約、教研、實習及臨時補課。家教若只有每堂收入，要核準備、材料、交通、臨時取消和工作回報是否包含；受僱端則查聘期、實作責任和可支持的訓練。若有未來續聘或依學生數才開班，不將這些當一開始就有的全年條件。\n\n教學可累積怎樣的作品也不同。想受託帶整班就需要說明多種程度都能藉重材料達成共同目的；想帶個人則需要有可以驗證不是偶然答對的題目。請用人單位說清第一次實際教學有誰看、能否取得回饋，目前的工作是照既定流程或一起做教材，避免只按一次面試題估未來。\n\n同一個課題還能分課程資源與個人進度。學校一側查教材、實習安排、教材版次及校務程序；家教一側查教材準備、單人回饋與是否另給付。各寫誰能做職務決定，不能從兩邊都會教就判斷待遇。",
      "roleAColumn": "專業群科",
      "roleBColumn": "課輔家教",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "讀群科教學及校內授課任務。",
          "roleB": "看一小段練習及學員需求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "安排班級練習、實習輔導及課程考核。",
          "roleB": "針對一個觀念換題確認並留學習紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "依任用與專業科目權責執行。",
          "roleB": "授課、家教回饋與校內成績分開。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交教案、學生作品及評量表。",
          "roleB": "交學習狀態、換題再練活動及個別回饋。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "課程準備和實習場域會影響時段。",
          "roleB": "時段依學員、家庭與媒合單位配合。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "實務工具",
          "roleA": "課堂評量規準與實習紀錄",
          "roleB": "錯誤類型紀錄與同難度的新題",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作安排",
          "roleA": "技高課程查群科、實習場域和授課分工。",
          "roleB": "個別課輔要確認改期、備課及課後回覆。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "圖樣需標單位，學員卻漏寫了",
      "summary": "兩份作業剛好都漏了單位，但目的不同。",
      "triggerLabel": "同題不同用：",
      "triggerBody": "正式作業檢查三項，家教題只查單位是否會填。",
      "triggerCaveat": "只看模擬圖樣欄位，不做任何實作。",
      "rows": [
        {
          "stage": "課堂評量",
          "roleLabel": "專業群科",
          "tone": "roleA",
          "verifiedFacts": "正式提交的圖樣可看。",
          "openGaps": "單位缺漏。",
          "actionAndApproval": "按課程辦法記下結果。"
        },
        {
          "stage": "個別追蹤",
          "roleLabel": "課輔家教",
          "tone": "roleB",
          "verifiedFacts": "學生認得單位符號。",
          "openGaps": "到新圖仍未標單位。",
          "actionAndApproval": "換例試做並列個別回饋。"
        }
      ],
      "recoveryAcceptanceTitle": "查證兩種回饋",
      "recoveryAcceptanceCriteria": "完成課堂評量與個別回饋，各自標明權責。",
      "defenseLayerNote": "個別觀察可協助教學，正式課程結果由任課教師登記。"
    },
    "payAndCerts": {
      "title": "臺灣教師聘任與家教鐘點",
      "summary": "不同給付制度應按實際授課和受聘身分核。",
      "salaryHeading": "教師待遇與職類統計",
      "salaryBody": "技術型高中教師的聘任、待遇依適用規定和聘用身分核對。勞動部職類別薪資調查可作受僱背景，沒有可直接和家教鐘點相比的兩職數字。\n\n教師待遇要看學校與任用類別；家教核鐘點、備課、交通、取消及必要的回饋。 表 3 與教育業表 17 的「補教業教師」只涵蓋該職類的全時受僱者。表 3 的 114 年 7 月平均經常性薪資為新臺幣 37,254 元，教育業表 17 同月為 37,253 元。兩表的 113 年平均全年薪資所得均為 45.7 萬元。不能當成個別家教的鐘點收入，也沒有技術型高中老師同口徑可直接相比。\n\n比較時先統一實際投入工時和薪資週期，再列正式聘約與承攬的給付差別。 勞動部 114 年調查表 3 與教育業表 17 是受僱職類資料，題內無可配對的專任與接案鐘點。",
      "certs": [
        {
          "name": "技高專業及技術教師遴聘",
          "officialScope": "技高專業或技術科目有多條資格路徑。例如專科以上畢業，有相關乙級以上技術士證並有兩年相關業界實務；或具相關職業訓練師資格，在職業訓練中心從事訓練工作滿三年。辦法也有高中畢業搭配資格與年資、以及業界特殊成就的路徑。",
          "workplaceBoundary": "專任遴聘由學校公開甄選、教評會審查，再報主管機關審核發給專技教師證書。家教與課輔須依各自的聘約與身分判斷。 公校一般教師甄選可另外列該科教師證和業界年資。先查學校公告的任用類型，不可把一般甄選和專業及技術教師遴聘當成同一個程序。",
          "verificationTips": "先核聘任類型及專業群科。114 年 11 月 20 日修正生效後，初次取得證書且符合未取得師資職前教育或八學分證明等條件者，及生效前已聘任而後初次轉任他校者，須自取得證書起兩年內完成指定大學教育專業學分班八學分並取得證明。證書會附補修條件，未依規定辦理得廢止。",
          "officialLinks": [
            {
              "label": "高級中等學校專業及技術教師遴聘辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0040014",
              "note": "第三條列專業、技術與特殊科目資格；第四、五條列公開甄選、審查與發證程序。"
            },
            {
              "label": "教師待遇條例",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0150046",
              "note": "核正式教師待遇適用範圍。"
            },
            {
              "label": "公立高中｜115 學年度教師甄選簡章",
              "href": "https://www.thvs.mlc.edu.tw/wp-content/uploads/sites/62/2026/04/1150002733_1.pdf",
              "note": "看一般甄選所列教師證及相關業界經驗，限這份公校原件。"
            },
            {
              "label": "全國法規資料庫｜專業及技術教師遴聘辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0040014",
              "note": "第 3 條可查專業及技術教師各個資格路徑。"
            }
          ]
        },
        {
          "name": "短期補習班教學人員聘僱",
          "officialScope": "教育部管理準則要求短期補習班聘請有其開設科目專業資格的教學人員。成立與聘僱程序另查所在地規定。",
          "workplaceBoundary": "補習班職缺、數位學伴計畫和技高專技教師有不同的聘用場域。先查用人單位將工作列在哪一類。",
          "verificationTips": "問清課程科目、實際面對的學生、需呈驗的資格及備課與回饋是否計入工時。",
          "officialLinks": [
            {
              "label": "教育部短期補習班設立及管理準則",
              "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=GL001234",
              "note": "見補習班教學人員的聘用條件。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談要核工作時數",
      "interviewChecklistQuestions": [
        {
          "label": "專業群科",
          "question": "設備教室與課後時段怎麼排？"
        },
        {
          "label": "課輔家教",
          "question": "改期、取消與教材是否計費？"
        }
      ]
    },
    "checklist": {
      "title": "用兩種教學成果看想做的事",
      "summary": "比較班級課程與個別作業的工作量。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "讀群科要求",
          "summary": "能說明哪項作品證據對到教學目標。",
          "interviewQuestions": [
            "哪個群科或專業科目適用？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看個別作品",
          "summary": "說明哪一道新題檢查原本的卡點。",
          "interviewQuestions": [
            "個別學習紀錄應給哪位窗口？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "帶班級練習",
          "summary": "問專業科目、授課時段及實習工作。",
          "interviewQuestions": [
            "有哪些訓練或產業經驗要求？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "用新例確認",
          "summary": "問學生需求、教材、回饋和時間。",
          "interviewQuestions": [
            "家教需要追蹤幾次或定期回報嗎？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "可分享家教的學習結果到什麼程度？"
      ],
      "crossTrackNote": "兼做課輔時，分辨受聘身分及權限。",
      "offlinePrintHint": "可帶匿名作品評量和一則個別教學回饋。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 技高圖樣和個別練習",
      "summary": "依模擬圖樣及評量規則完成兩份短件。",
      "publicLinks": [
        {
          "label": "技高專業及技術教師遴聘辦法",
          "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=FL008709",
          "note": "臺灣職務背景；題面規則為教學模擬。"
        }
      ],
      "factSummary": "模擬 V4，正式圖樣需要編號、版次、單位三欄，前兩欄有寫，單位空白，各欄等權。學員 L 會認單位符號，但兩張習作都忘了標。\n\n任課教師登記正式評量。家教用新紙樣看 L 是否自行標單位，只向教師分享一項學習觀察。\n\n紙本圖卡寫構件 V4、版次 2，下方尺寸欄缺單位。量表三欄等權，能認出符號不等於正式圖上已有標示。家教另出一張不同尺寸的紙樣，讓 L 自行在空欄填單位，不先提示與示範答案。只向教師回報這一次有否自己填寫，不另訂正式分數。任課教師依正式作業記填了幾欄、應有幾欄以及應補的項目。\n\n正式作業和新紙卡用不同編號。正式評量只依題面三個等權欄；認得符號沒有代表原作業已寫單位。家教在新卡只記獨立補標結果及是否有提示，把觀察交教師。教師留原作業、給分依據和是否後續重新評量；本次家教的回條不能作學校成績。\n\n評閱日期和練習日期分兩張紙記。學校那張只按原圖和等權準則；家教那張留提示與自主作答的結果。即使換卡補上單位，也只回報一條學習進展，不能把原作業改成有標。正式結果交任課教師決定。",
      "taskA": {
        "title": "交課程檢核",
        "instruction": "算符合比例，寫缺項及由誰登記。"
      },
      "taskB": {
        "title": "交課輔觀察",
        "instruction": "寫觀察到的卡點、如何回查及可交資料。"
      },
      "rubricTitle": "技高職務參考",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：找出單位欄。",
        "課程端：依三欄計結果。",
        "課程端：任課教師登記。",
        "家教端：新例可查學習，僅交約定觀察。"
      ],
      "sampleAnswerA": "符合 2/3 欄，缺單位，由任課教師登記。",
      "sampleAnswerB": "L 能說出符號，畫圖時漏標單位。換一張圖，看是否能自行填，將這點回覆任課教師。",
      "publicLinksHeading": "工作原始資料：",
      "factSummaryHeading": "紙上題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "比較技高與課輔的工作內容",
      "summary": "拿一份要交的課程或學習資料做比較。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看其他教學職務",
          "description": "比較專業群科、課程準備和個別教學。",
          "purposeHint": "注意學校實際聘任。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條評量權責的問題",
          "description": "記課輔回饋及課程成績各由誰核。",
          "purposeHint": "面談時核對。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "探索 SCA 與 S 的活動",
          "description": "比較帶班和陪學一位學生。",
          "purposeHint": "以教學活動看偏好。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "看看改課、改期怎麼協作",
          "description": "想想自己喜歡哪種準備節奏。",
          "purposeHint": "用結果追問時間安排。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "專業群科",
          "href": "/zh-TW/career/jobs/career-technical-education-teachers-secondary-school"
        },
        {
          "label": "課輔家教",
          "href": "/zh-TW/career/jobs/tutors"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "技高教師和家教主要差在哪裡？",
        "answer": "技高教師負責群科課程及正式評量。家教針對個別學習問題協助練習及追蹤。可對照新竹光復高中的專技教師公開甄選和政大職涯平台刊登的一對一理化指導。前者先核任教科別和聘用資格，後者核學生範圍、實際授課和排課條件。"
      },
      {
        "id": "question-2",
        "question": "專業及技術教師要怎麼確認資格？",
        "answer": "查遴聘辦法適用條件、學校科目及聘任身分，再核個案要求。"
      },
      {
        "id": "question-3",
        "question": "可以用職類薪資推家教鐘點嗎？",
        "answer": "不能直接換算。用實際授課、備課、交通及缺席規則算同期間的報酬。 把學校敘薪或聘期、鐘點、備課、取消和材料分開。依兩個職務實際責任，核對實作課程、正式評量及校內責任、同目標的換題複核及課後回饋是否進職等及調薪條件。只看顧課堂而無教學或複核的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "家教可改正式評量嗎？",
        "answer": "依法及校內分工由任課者或授權人辦理。家教可提供經同意的學習觀察。"
      },
      {
        "id": "question-5",
        "question": "工具能判斷學員是否真正理解嗎？",
        "answer": "可整理欄位及練習紀錄，應由教師判讀作品，並用不同題目確認。"
      },
      {
        "id": "question-6",
        "question": "如何示範我能把個別回饋轉為課堂材料？",
        "answer": "可用 Canvas 評分規準將技術作業拆成可觀察的條件，用已去識別的作品示範如何標註。帶兩份交件：一份是技高課程的評量規準，另一份是家教安排下一次練習的回饋。"
      },
      {
        "id": "authorized-work-example-1",
        "question": "技高專業課程的評量與個別家教回饋，可以合成同一份嗎？",
        "answer": "技高或專業課程教師依當期教學安排制定學習目標、課堂實作和評分，並按校內權責辦理正式紀錄。家教或課業輔導可按特定學習困難換題觀察，將已會及仍需練習的部分回饋；不能因此代任課教師修改成績。看學校的遴聘、課綱和班級條件，也看個別輔導的對象、同意與交件。選兩種職缺時，問要負責一個學期教案與評量，還是要持續給個別學習者明確的進度觀察，哪一種需較多備課、紀錄和來回覆核。"
      },
      {
        "id": "authorized-work-example-2",
        "question": "試教、磨教材和學生回饋都有薪嗎？",
        "answer": "實際聘書需分聘期、授課、備課、評量、材料與課後輔導。學校職缺可有多班、教師共備和校務安排，家教則另看節數保障、改約或取消、交通及事後回覆。想轉家教的人可展示如何把大課程拆成一個能再做的問題；想應徵技高教師要準備整段教學、評量依據和任用條件。紙上示範不使用真實個案、實際設備或進入校務系統。讓審查人能看懂你提供哪種成果及哪一步由教師決定。報酬最後以同地、同級和相近工時對齊。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "臺灣課程聘任與學習協助",
        "links": [
          {
            "label": "技高專業及技術教師遴聘辦法",
            "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=FL008709",
            "note": "臺灣職務背景；題面規則為教學模擬。"
          },
          {
            "label": "光復高中｜115 學年度專業及技術教師甄選",
            "href": "https://www.kfsh.hc.edu.tw/article/4/detail/19749",
            "note": "學校公開甄選公告與附件入口。"
          },
          {
            "label": "政大職涯平台｜個別理化指導職缺",
            "href": "https://cd.nccu.edu.tw/job/view/4356",
            "note": "雇主公開樣本列一對一或一對二授課及排課。"
          },
          {
            "label": "暨南大學數位學伴計畫",
            "href": "https://general.ncnu.edu.tw/p/404-1026-777.php?Lang=zh-tw",
            "note": "校方的個別學習協助案例。"
          },
          {
            "label": "技術教育任務參照",
            "href": "https://www.onetonline.org/link/summary/25-2032.00#Tasks",
            "note": "同語舊稿收錄的美國職務參考。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "教師待遇與職類統計",
        "links": [
          {
            "label": "勞動部職類別薪資調查",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "受僱薪資，不能直接變家教鐘點。"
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
            "label": "表 17 勞動部行業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435017.ods"
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "系統流程原件",
        "links": [
          {
            "label": "Canvas",
            "href": "https://community.instructure.com/zh/instructure/kb/articles/661107-how-do-i-add-a-rubric-in-a-course-using-enhanced-rubrics"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cargo-and-freight-agents-vs-light-truck-drivers",
    "locale": "zh",
    "title": "货运代理与单证操作员 vs 轻型卡车司机：问承运约定和签收谁负责",
    "description": "货运代理与单证操作员协调运单、承运方与异常。轻型卡车司机按派车任务配送，并记录是否交接妥当。在岗时要区分订好一票货、到过地址和确认签收。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "运单已订好，司机到了地址，但收货人还没签收。货运代理核承运安排和异常文件，轻型卡车司机记录实际到场和交件结果。订单已经受理与货物已签收要分开写。",
      "roleA": {
        "badgeTitle": "货运代理与单证操作员",
        "riasecLabel": "霍兰德 前三维 CER · 档案码 CE",
        "aliases": "货运单证",
        "keywords": "托运、运单、状态跟进"
      },
      "roleB": {
        "badgeTitle": "轻型卡车司机",
        "riasecLabel": "霍兰德 前三维 RCE · 档案码 RC",
        "aliases": "配送",
        "keywords": "配送任务、签收与回单"
      },
      "interviewBoundaryTitle": "问承运约定和签收谁负责",
      "interviewBoundaryQuestions": [
        "谁可以和承运方改约？",
        "无签收时保留哪些证据？",
        "哪位能把待核改成已送达？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CE 与 RC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "订舱单和送达记录",
      "summary": "单证侧提供货号、数量和到达要求。",
      "ariaLabel": "货运单证 / 配送",
      "leftZoneTitle": "货运单证",
      "leftSteps": [
        {
          "title": "核托运资料",
          "detail": "读托运指令、件数和承运需求。"
        },
        {
          "title": "安排承运",
          "detail": "建单、协调承运方并跟踪异常。"
        },
        {
          "title": "跟进异常",
          "detail": "交可核的运单及异常交接。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "签收回单证",
        "line1": "司机交签收或到访记录。",
        "line2": "单证侧按实际证据处理异常。"
      },
      "lowerBridge": {
        "title": "运单给配送",
        "line1": "司机核当天安排及交接条件。",
        "line2": "要改约由相应负责人确认。"
      },
      "rightZoneTitle": "配送",
      "rightSteps": [
        {
          "title": "读派单",
          "detail": "读派单与车辆任务范围。"
        },
        {
          "title": "核站点记录",
          "detail": "执行获批配送并记回单。"
        },
        {
          "title": "交回单",
          "detail": "交签收凭证或异常原因及时间。"
        }
      ]
    },
    "matrix": {
      "title": "安排运输和执行配送不是同一种交付",
      "summary": "订舱单和送达记录\n\n从揽货到收件，可以按单据变化区分岗位。货代核货物、约定的交付点、对接的运输资源与业务范围；轻型货车岗位核装车回执、实际路线时段、是否获授权接收或交付。客户问货到没有时，前者可说明已确认的计划，实际签收仍要用相应记录，不能按调度时间默认任务完成。\n\n模拟的交件可用同一票不同版本。货代写订单、包装或品名、运输范围与改约是否批准；司机写车辆和驾驶任务、装载及到场时点、签收状态与异常。出现差一件或对方临时改变收货点，保留原状态与请求，查派单或委托方是否有权改，不能以个人消息代表整个调度。\n\n工作是否成长，要沿交接找。如果每天主要抄单、扫签收，和能协调装载与目的地、受监督核释放信息并看到异常后续不同。司机职位也不都是相同路线，问是否要等待、搬运、跑陌生地点，以及有无已授权的替班或上游支持。货代如果参与定价与合同，权限和责任应随之明确。\n\n跑车及货代都能按保障工资、计件或班次结算，但各种补助与成本应分开。纸面写固定收入、路线时间、签收和额外等待、交通设备及非正常改约。如果自备车辆，另列必要运营成本和保障，不能按同样的标价视为同量收入。单独核运输经营和车辆登记适用规则，能开一种车并不自动许可经营所有业务。\n\n换岗可先拿公开或模拟的派单记录读一遍。物流方要知道货物核对、路线和实际回执，哪一个原因会把案件退回；驾驶方若往调度转，补跨承运人、预约、运量及临时变更协调。把当时看到的证据与下游给的反馈分开写，更容易说明你是在执行还是在设计一项交付。\n\n不同地点对同一票货的数量可有不同记录。客户写订购件数、提货写包装箱、车上写实装、仓库写可签收。货代对书面安排及承运双方沟通，司机对实际任务和配送结果。处理异常前先用相同单位、时间和版本比，避免误把一箱多件和实际短少写成同一个问题。\n\n交付位置或时间变化时，司机应该按权限确认下一站和路线，货代查有哪位能改委托，谁将新条件通知收货方。客户口头说“直接送过来”需看法律与单位流程，不能给超出范围的正式时间保证。如收到收件确认，也要看那条记录涉及部分还是整批，下一位才能知道是否仍有待补或返送货物。\n\n工作要求驾驶同时搬运、产生费用、与多个客户沟通时，要按书面说明拆开。货代是在报价、追协调和留全链记录，还是只交接某班的仓单，亦应确认。问同一天中发货、等待和跨地点的时间怎样被记录，能否看可核的回单。只有录入层的机会适合做基础训练，接手跨界面沟通才会有持续进阶的可能。\n\n想了解待遇，可从一次常规配送和一次改约分开。照书面合同列底薪、每单计酬、已支付的等待、车和设备投入；货代核底薪、客户变更、夜间和出货后问题。有的安排需要额外人员或车辆，费用由谁付要核清。职位名称和行业平均只说明一点线索，不能代替给付方式或行动许可。\n\n转岗时把你已知的材料和要补的技能写出来。曾司机能描述地点、路程与现场交接规则，去货代侧需补托运条件、分配资源、委托授权及书面说明。以往做计划的人要补如何记录实际签收、保护运单与对异常前后保留时间。面试可用纸面数据展示如何将现状回给有权人，既不用卸货也不用上路。\n\n若想用一条交货记录准备面试，可以给调度负责人一份预约、异常或书面变更记录，并给收货端一份实际送达、验收或仍待点收的摘要。让各自能核对日期、件数和负责方，不用包含私人住址。遇材料未返回时，问能不能在职责内继续查和多久该升级。\n\n写明交付失败后能否改派、有谁同意、退件费用由哪份条款决定。\n\n先看谁对运输段的实际状态负责。司机可以在路线上记录何时到、货物是否交给指定接收人、是否取得签收和未交原因。货代或单证岗从订舱、运单、派送信息与签收凭据中追整票状态，发现缺证据时向站点、承运商或客户要求确认。即使调度预测某批件次日可达，也不能把到场尝试或保留件标为实际交付。回看一票货的周转时，可分提货、装车、送货、已签和待补单几个状态，再问哪一份才是客户可查的正式记录。负责整理一个公用台账不等于拥有客户对外通知和结算的批准权。\n\n大陆普通道路货运还要看合同主体。《民法典》货运合同节分别规定托运信息、收货地点变更和收货检验。交付前由托运人提出变更要求，并按规定承担由此造成的承运人损失。承运人到货后依法通知已知收货人，收货人按约定或合理期限验货。货代经办人受理改约须核对委托，司机回填到场与签收情况。若岗位在网络货运承运平台，另核平台以承运人身份签约与实际承运人履行的分工。\n\n用人材料给出两条可核的路线：鸿安船务天津分公司的单证操作岗负责制单、核对和归档，海运操作岗另列报关资料交接与费用确认。武汉市江汉区刊载的 2023 年招聘样本中，瀚海星辰物流客服跟进运单和回单，司机负责送货与数量清点。问清实际职位属于国际单证、国内跟单还是城配履约，再要求看脱敏的交件样例。",
      "roleAColumn": "货运单证",
      "roleBColumn": "配送",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "读托运指令、件数和承运需求。",
          "roleB": "读派单与车辆任务范围。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "建单、协调承运方并跟踪异常。",
          "roleB": "执行获批配送并记回单。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "申报、理赔和对外改约需对应授权。",
          "roleB": "准驾、货物和线路要符合实际适用条件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交可核的运单及异常交接。",
          "roleB": "交签收凭证或异常原因及时间。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "承运截点和客户时段会影响排程。",
          "roleB": "出勤、等待和回单耗时影响班次。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "常用工作材料",
          "roleA": "订舱记录、货运单据和异常台账",
          "roleB": "派单清单、到访时间及签收回执",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "实际工作环境",
          "roleA": "货代看承运截点和交接时差。",
          "roleB": "配送前问清等候、退回和重复投递怎么算工时。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "到访有记录，送达仍待核",
      "summary": "有人到过目的地，记录却缺签收。",
      "triggerLabel": "一项缺签：",
      "triggerBody": "两处的回单证据不同。",
      "triggerCaveat": "只做模拟派单核对，不上车。",
      "rows": [
        {
          "stage": "运单侧",
          "roleLabel": "货运单证",
          "tone": "roleA",
          "verifiedFacts": "派单已列两送达点。",
          "openGaps": "有一项未签。",
          "actionAndApproval": "登记待确认并发起跟进。"
        },
        {
          "stage": "司机侧",
          "roleLabel": "配送",
          "tone": "roleB",
          "verifiedFacts": "一处有签收。",
          "openGaps": "另一处只记录尝试。",
          "actionAndApproval": "分开记状态和时间。"
        }
      ],
      "recoveryAcceptanceTitle": "签收查验要求",
      "recoveryAcceptanceCriteria": "把实际数量、签收证据和待办分开。",
      "defenseLayerNote": "到过地点不能替代签收。正式状态依权限更新。"
    },
    "payAndCerts": {
      "title": "交通运输行业背景",
      "summary": "区分城镇单位和规模以上企业的总体。",
      "salaryHeading": "2025 年交通运输、仓储和邮政业",
      "salaryBody": "国家统计局中国大陆 2025 年交通运输、仓储和邮政业年平均工资，城镇非私营单位人民币 133,981 元、城镇私营单位 73,133 元。\n\n该行业在规模以上企业表 7 的合计为 127,560 元。不同总体都不单列两职业，不用来相减。\n\n实际报价比较时，把底薪、路线或班次、等候、加班和车辆费用分开。",
      "certs": [
        {
          "name": "普通货运从业与准驾",
          "officialScope": "依实际车型核准驾要求；总质量 4,500 千克及以下车辆从事普通货运，按交通运输部规定免相应驾驶员从业资格。",
          "workplaceBoundary": "特殊运输、超出范围及车辆准驾另核。单证职位不能代替正式报关主体所需条件。",
          "verificationTips": "查车辆登记、货物和派单，再查单位及海关授权。",
          "officialLinks": [
            {
              "label": "交通运输部｜现行道路货物运输及站场管理规定",
              "href": "https://xxgk.mot.gov.cn/gz/202602/t20260213_4200294.html",
              "note": "见现行修改后的条文，对重型与普通轻型货运覆盖分别核。"
            },
            {
              "label": "海关货物申报办事指南",
              "href": "https://online.customs.gov.cn/static/pages/guides/000629002001/000629002001.html",
              "note": "核申报资格、主体和材料。"
            }
          ]
        },
        {
          "name": "国际货运代理企业备案",
          "officialScope": "商务部的备案办法适用于依法注册登记的国际货代企业和分支机构。",
          "workplaceBoundary": "备案主体是符合范围的企业。单证岗位按企业授权处理订舱及档案，承运所需准驾和运输资质另核。",
          "verificationTips": "问招聘方做国内配载还是国际货代，核对业务主体及谁有权接受委托和签发文件。",
          "officialLinks": [
            {
              "label": "商务部国际货代企业备案办法",
              "href": "https://www.mofcom.gov.cn/zfxxgk/zc/gz/art/2021/art_fbb5e7fe0eef48d79f5168feb2166f0b.html",
              "note": "见备案对象和分支机构范围。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "按职责核薪资与准入",
      "interviewChecklistQuestions": [
        {
          "label": "货运单证",
          "question": "承运截点后的跟进怎么算？"
        },
        {
          "label": "配送",
          "question": "等待与加班如何纳入工资？"
        }
      ]
    },
    "checklist": {
      "title": "选想负责的运输凭证",
      "summary": "用运单与驾驶交接对照日常。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核托运资料",
          "summary": "可按件、站点和文书对上记录。",
          "interviewQuestions": [
            "谁可以和承运方改约？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "读派单",
          "summary": "区分到访、尝试送达和签收。",
          "interviewQuestions": [
            "无签收时保留哪些证据？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "安排承运",
          "summary": "问承运截点和异常客服窗口。",
          "interviewQuestions": [
            "客户异常由谁接手？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "核站点记录",
          "summary": "问车辆、路线、等待与回单时间。",
          "interviewQuestions": [
            "车型和日常任务范围怎么核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "哪位能把待核改成已送达？"
      ],
      "crossTrackNote": "兼岗时保留单证和签收各自责任。",
      "offlinePrintHint": "带一张可公开说明的异常记录。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 哪一站只能算到访",
      "summary": "用两站模拟回单和派单数量对账。",
      "publicLinks": [
        {
          "label": "货运代理职业任务",
          "href": "https://www.onetonline.org/link/summary/43-5011.00#Tasks",
          "note": "同语旧稿收录美国任务，题面为模拟。"
        }
      ],
      "factSummary": "模拟 L2。A 站 7 箱，有签收，题面未给签收时间。B 站 5 箱，记录 14:20 尝试交付但未签。派单共 12 箱。\n\n只有签收算确认送达。司机交路线记录，货运单证组补查。货主授权人批准更新状态。\n\n模拟交件包的派车页记十二箱，分站点别看。A 站随件单留七箱签收及收件记录；B 站只见五箱的到场备注，确认栏目空白。不要用总数相符当成每件都收到。配送回件只写路线日志里的时间与状态，单证回件按签收据实合计，并把未证实的箱数送询。追加确认需要对应站点、单号和获准签收记录；未拿到前别把本次到场写已签。正式状态只由货主权责人在题内给定程序下更新。\n\n另列两份原件：司机路线簿留预计与实际到场及备注，单证工作台才标有无正式签收。A 站附页有收货签署，B 站没有，未记录重新预约时间；交件只写已签和仍待联系两状态。单证组补问时需要对应站点和该趟编号，若有补证要保留原到场备注，不用抹去原记录。货主授权人审阅两份档案后才更新正式送达状态。\n\n每张交件末尾另设请示范围。单证端补问 B 站收件人或授权窗口，路线端只提供到场时间和仍未签的事实。纸面材料没给客户重约日期，也没给正式送达结果，签收栏维持待核。",
      "taskA": {
        "title": "交货量对账",
        "instruction": "算已确认及待查数量、分工及最终决定人。"
      },
      "taskB": {
        "title": "交两站状态",
        "instruction": "列两站状态，注明有记录的时间和缺失的时间，说明交给谁。"
      },
      "rubricTitle": "货运任务参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：不得把 B 写为确认送达。",
        "单证：数量合计闭合。",
        "单证：写补查及审核人。",
        "配送：记 B 站尝试的时间，A 站签收时间标待查。"
      ],
      "sampleAnswerA": "7 箱确认，5 箱待查，合计 12。单证组补查，货主授权人批准更新。",
      "sampleAnswerB": "A 站 7 箱已签，时间未提供。B 站 5 箱于 14:20 尝试交付，未取得签收。两站路线记录交单证组。",
      "publicLinksHeading": "工作原证：",
      "factSummaryHeading": "离线题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "查邻近货运与配送岗位",
      "summary": "用不同运输成果选下一对。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较同类运输工作",
          "description": "看主交运单还是回单。",
          "purposeHint": "用责任判断。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "留一条签收证据提问",
          "description": "写准许的证据与更新者。",
          "purposeHint": "面谈时核。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "试 CE 与 RC 工作",
          "description": "比较协调和核配送记录。",
          "purposeHint": "找到愿意多做的活动。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看路线突变怎么交接",
          "description": "想想同事需要哪些确定信息。",
          "purposeHint": "用结果问支持。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "货运单证",
          "href": "/zh/career/jobs/cargo-and-freight-agents"
        },
        {
          "label": "配送",
          "href": "/zh/career/jobs/light-truck-drivers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "货运单证岗位和轻型司机怎么分？",
        "answer": "前者协调运单、承运和货主状态，司机承担派单及现场回单。"
      },
      {
        "id": "question-2",
        "question": "已到访能否算签收？",
        "answer": "查正式证据要求。仅到访或尝试只能写成相应状态。"
      },
      {
        "id": "question-3",
        "question": "行业工资能直接变成岗位比较吗？",
        "answer": "不能。用相同工时对比固定工资、配送范围、等待及车辆费用。 看书面聘书时，把底薪、运输趟费、候时、车辆自付和过路费分列。可以逐项核查订舱、单证复核及异常跟踪，以及签收责任、车辆与路线交接是否列入职责、评审和调薪书面条款。只抄跟踪号码、没有处置差异权的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "轻型司机要核哪些资格？",
        "answer": "依车辆总质量、用途、准驾和货运类型核条件。业务超出普通运输时另查要求。"
      },
      {
        "id": "question-5",
        "question": "系统能自动批准异常关闭吗？",
        "answer": "能提示回单缺失。确认送达和状态更新需要可核证据及授权。"
      },
      {
        "id": "question-6",
        "question": "物流轨迹能自动确认签收吗？",
        "answer": "系统可记路线和到访。经办仍需查可接受的签收凭据，状态变更由有权人决定。"
      },
      {
        "id": "follow-the-work-2",
        "question": "驾车经验怎样写成单证岗位能看的成果？",
        "answer": "驾驶经历可以带来对车辆时间、线路、站点收件及现场异常的理解。转单证还要能核同一编号的装箱数据、签收凭据、运单或货主授权，保留前后版本并说明哪些客户或站点仍要回覆。反向求职也不能把单证经验当成对应准驾或经营资格。交通运输部普通货运规则应按车辆及实际业务查，报关主体另按海关规定核。准备作品时可选纸面订单，不含真实客户地址。分别做路线回条、证据对账和用户可收的状态摘要，留清原件与后续负责人。"
      },
      {
        "id": "follow-the-work-3",
        "question": "收入比较为什么要另列等候与车辆成本？",
        "answer": "先问车辆由谁提供、等候时间怎样登记、未送达或改约由谁承担，油费与通行由谁结算。若职位为单证服务，核订舱、文件截止点、晚间客服及退补是否已纳入有薪。外包单价、企业工资和个人可兑现的收入是不同的统计对象。使用同城、同经验和同期间的书面保底为基准，再另列趟数、等候费、交通维护和非保证提成。看第一份工作能否接到完整单据合作，而不只是派送或信息录入，差异会影响以后向运营、车辆或合规方向发展。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "运单、签收和行业原证",
        "links": [
          {
            "label": "货运代理职业任务",
            "href": "https://www.onetonline.org/link/summary/43-5011.00#Tasks",
            "note": "同语旧稿收录美国任务，题面为模拟。"
          },
          {
            "label": "轻型卡车配送任务",
            "href": "https://www.onetonline.org/link/summary/53-3033.00#Tasks",
            "note": "同语旧稿美国活动。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年交通运输、仓储和邮政业",
        "links": [
          {
            "label": "国家统计局 2025 运输行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "核城镇两总体及规上表 7。"
          }
        ]
      },
      {
        "id": "cn-freight-contract-and-platform",
        "title": "大陆道路运输主体和交接依据",
        "links": [
          {
            "label": "工业和信息化部网站刊载《民法典》货运合同节",
            "href": "https://tjca.miit.gov.cn/zwgk/zcwj/flfg/art/2020/art_20cf1a2e1b854924b5caa744c8045d1f.html1",
            "note": "第 825、829、830、831 条分别支持托运信息、交付前变更、提货通知及验货期限。"
          },
          {
            "label": "交通运输部｜普通道路货运及站场管理规定",
            "href": "https://xxgk.mot.gov.cn/gz/202602/t20260213_4200294.html",
            "note": "2026 年现行文本，见经营许可及 4.5 吨及以下普通货运的例外范围。"
          },
          {
            "label": "交通运输部与国家税务总局｜网络货运承运平台经营管理办法",
            "href": "https://credit.mot.gov.cn/xinyongdongtai/202601/t20260128_4199120.html",
            "note": "第 2 条区分平台经营者与实际承运人，第 10 条列查核资质及普通小型货运的例外。仅适用于网络货运承运平台经营。"
          }
        ]
      },
      {
        "id": "cn-forwarding-employer-postings",
        "title": "国际货代与城市配送的雇主样本",
        "links": [
          {
            "label": "鸿安船务｜天津海运操作和单证操作",
            "href": "https://www.hlsholding.com.cn/zh_CN/join-us",
            "note": "天津分公司海运操作、单证操作两项职责。仅说明该雇主分工。"
          },
          {
            "label": "武汉市江汉区｜瀚海星辰物流客服及货运司机",
            "href": "https://www.jianghan.gov.cn/qzfpcjg/qfzhggj_46071/fdzdgknr/shbz/jy/202311/P020231120657476635121.pdf",
            "note": "PDF 第 29 页两项雇主职责。2023 年公开用人样本，仅用于核对交件职责。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cargo-and-freight-agents-vs-light-truck-drivers",
    "locale": "en",
    "title": "Cargo and Freight Agents vs. Light Truck Drivers: Who owns the booking and who records delivery?",
    "description": "A freight agent coordinates shipment details, carrier bookings and exceptions. A light truck driver handles the assigned pickup and delivery and records what actually happened. An approved booking matters, but it is different from confirmed delivery.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The shipment is booked and the driver has reached the address, but no one has signed for the goods. The freight agent reconciles the booking and exception record; the light truck driver records what happened at the stop. An accepted booking and a delivery receipt answer different questions.",
      "roleA": {
        "badgeTitle": "Cargo and Freight Agents",
        "riasecLabel": "Holland top 3 CER · profile code CE",
        "aliases": "Freight",
        "keywords": "Carrier booking, documents, customer tracking"
      },
      "roleB": {
        "badgeTitle": "Light Truck Drivers",
        "riasecLabel": "Holland top 3 RCE · profile code RC",
        "aliases": "Delivery",
        "keywords": "Route, pickup and delivery evidence"
      },
      "interviewBoundaryTitle": "Who owns the booking and who records delivery?",
      "interviewBoundaryQuestions": [
        "Who approves a reroute or carrier change?",
        "What proves receipt if there is no signed proof?",
        "When may an exception be marked delivered?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CE and RC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Shipment documents versus the delivery route",
      "summary": "The agent sends the shipment reference and approved delivery terms.",
      "ariaLabel": "Freight / Delivery",
      "leftZoneTitle": "Freight",
      "leftSteps": [
        {
          "title": "Check the order",
          "detail": "Review shipment instructions, weight or piece count and destination."
        },
        {
          "title": "Book and track",
          "detail": "Arrange movement, monitor status and document exceptions."
        },
        {
          "title": "Close exceptions",
          "detail": "Provide booking records, shipment updates and exception notes."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Receipt back to the agent",
        "line1": "The driver returns what was delivered and what could not be verified.",
        "line2": "The freight office follows up with the carrier or shipper."
      },
      "lowerBridge": {
        "title": "Booking to dispatch",
        "line1": "The driver verifies the assigned stops and instructions.",
        "line2": "A change in terms has to go through the responsible office."
      },
      "rightZoneTitle": "Delivery",
      "rightSteps": [
        {
          "title": "Read the route",
          "detail": "Read the dispatch sheet and current assignment."
        },
        {
          "title": "Deliver within scope",
          "detail": "Carry out authorized delivery work and record receipt or exceptions."
        },
        {
          "title": "Return receipt status",
          "detail": "Provide a route status, proof of delivery and exception notes."
        }
      ]
    },
    "matrix": {
      "title": "Carrier booking and delivery evidence",
      "summary": "Shipment documents versus the delivery route\n\nFollow a delivery beyond the order entry screen. A freight agent can verify what was booked, the request and planned resources and who handles exceptions. A light truck driver can record what actually fit, where it was delivered and whether the receiver accepted it. The booking gives one plan and the delivery receipt shows a different stage. If someone asks whether the order is complete, check which milestone the customer has asked about and the corresponding record.\n\nMake a two-sided portfolio record out of a mock delivery. The agent note identifies agreed cargo, planned window and where a changed instruction would be approved. The driver note identifies actual pickup, delivery or refusal and who confirmed the result. Changing a time or location can require both scheduling and a revised written commitment. Do not represent a marked route, unanswered message or estimated arrival as acceptance, especially when the shipper or recipient has not confirmed it.\n\nWork conditions can be read from the duty description. A driver opening may include fixed routes, variable stops, handling at the site and separated wait time. A cargo role can allocate dispatch, customer updates, quotes, tracking and escalation across teams. Ask whether a position gives experience handling exceptions or only recording events. If you would like to move to scheduling, learn what factors keep a plan viable and how the operation responds when time, space or documentation change.\n\nPut pay and actual costs on an equal basis. For driving, list guaranteed time, stops, paid waiting, vehicle or delivery expenses and mileage terms. For air or ground freight, inspect the availability requirements, overtime, shift assignment and commission or award terms. Whether staff are employees or take their own vehicle changes how to evaluate a rate. Review applicable license, employer and carrier rules locally before assuming that similar-sounding jobs give the same authority.\n\nAsk to see an actual result the first worker could check. A driver can discuss whether an off-schedule stop was accepted and what made the delivery record usable. An agent can discuss who authorized a change, which carrier followed it and what got back to the customer. Both require accurate communication and work with records. A tool can report routes or show a scan without transferring the approval for a different address or payment.\n\nOne delivery can have several counts with different meanings: booking, packages accepted for loading, actual pieces moved and quantity received. A freight agent works with the booking and authorization for changes. A driver gives actual movement and receipt records under the assignment. Compare the units, version and time before inferring a shortfall. A scan at one waypoint and an authorized return decision are different records.\n\nIf a customer moves the delivery time, find out whose approval is needed and who can tell the receiver. A freight agent can check the agreed service and the impact on other work. A driver may supply the current location and exact issue, along with the source for a reported refusal. Use a made-up work order to show where both records can be read. A portfolio with explicit ownership gives more value than vehicle or platform names alone.\n\nLook at a regular shift and a changed shift when discussing pay. Time waiting, contact with a receiver, loading, travel mileage and using a personal vehicle can affect the return from a driving job. A dispatch or freight offer may include late customer coverage, overtime or a project award. Compare actual reimbursed items and guaranteed hours. The survey measures employees at an occupation scope, and a contractor’s gross receipts cannot be substituted for that measure.\n\nA driver can record when a delivery was attempted, what arrived and whether the authorized recipient signed. The agent combines those route events with documents such as the booking, bill of lading or proof of delivery, checks the missing items and sends the next request to the responsible party. A confirmed quantity in the booking is not the same as the quantity someone received. Ask how the dispatcher records refused or incomplete stops and who can update a customer-facing status. If you prefer working with evidence across the shipment, look for an opening that includes resolution and document review. If you prefer owning a route, check loading and transfer responsibilities alongside the hours spent actually driving.",
      "roleAColumn": "Freight",
      "roleBColumn": "Delivery",
      "expandButtonLabel": "Show 3 more: Limits, Work tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Review shipment instructions, weight or piece count and destination.",
          "roleB": "Read the dispatch sheet and current assignment.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Arrange movement, monitor status and document exceptions.",
          "roleB": "Carry out authorized delivery work and record receipt or exceptions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Changes, claims and customs submissions have separate authority.",
          "roleB": "Operate only within vehicle, employer and regulatory conditions.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Provide booking records, shipment updates and exception notes.",
          "roleB": "Provide a route status, proof of delivery and exception notes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Time zones and carrier cutoffs affect office schedules.",
          "roleB": "Routes, loading responsibilities and delays affect the day.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work tools",
          "roleA": "Shipment booking record, bill of lading and exception log",
          "roleB": "Dispatch manifest, stop timestamps and proof of delivery",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "A freight desk may have carrier cutoffs or cross-time-zone handoffs.",
          "roleB": "Delivery terms can include waiting, returns and repeated stops.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A delivery stop is shown as visited, with no proof of receipt",
      "summary": "A delivery manifest lists two stops, but proof is missing at one.",
      "triggerLabel": "Receipt gap: ",
      "triggerBody": "The route log has one confirmed receipt and one attempted stop.",
      "triggerCaveat": "Use simulated dispatch and signed receipt records only. No driving or handling instructions.",
      "rows": [
        {
          "stage": "Freight desk",
          "roleLabel": "Freight",
          "tone": "roleA",
          "verifiedFacts": "The shipment and assigned stops are listed.",
          "openGaps": "One delivered status has no written proof.",
          "actionAndApproval": "Request the missing record and keep that stop pending."
        },
        {
          "stage": "Delivery record",
          "roleLabel": "Delivery",
          "tone": "roleB",
          "verifiedFacts": "One receipt is signed.",
          "openGaps": "The second stop was attempted without signature.",
          "actionAndApproval": "Return the two statuses separately."
        }
      ],
      "recoveryAcceptanceTitle": "Agree when the file closes",
      "recoveryAcceptanceCriteria": "Identify confirmed delivery, open exception and which record still needs confirmation.",
      "defenseLayerNote": "A planned or attempted stop does not prove a confirmed receipt."
    },
    "payAndCerts": {
      "title": "May 2025 national employee wages",
      "summary": "Compare published wages in the same market, then ask about route or booking hours.",
      "salaryHeading": "U.S. freight and route wages",
      "salaryBody": "U.S. May 2025 OEWS annual employee medians are $52,260 for Cargo and Freight Agents (43-5011) and $44,860 for Light Truck Drivers (53-3033). The $7,400 difference describes those national estimates. Own-account driving and other self-employed income are outside this employee measure. Light truck wage estimates at P10, P25, P75 and P90 are USD 30,800, 37,270, 52,310 and 80,310. The P75 truck estimate sits close to the freight-agent median. The employee survey excludes overtime premiums and nonwage benefits. National annual wages at P10, P25, P50, P75 and P90, in that order. Cargo and freight agents: $38,340, $45,710, $52,260, $63,390, $79,810.\n\nCheck the paid schedule, waiting, overtime and route or shift allowances. An office offer may be paid by time while a delivery contract may use a different basis. Convert to the same hours before comparing.\n\nThe BLS entry guide and the actual employer or vehicle assignment answer distinct questions. Use a five-year calendar that includes paid training, gross scheduled hours, any license or renewal costs and unpaid waiting or preparation. A dispatch offer paid by the hour and a delivery offer with per-stop incentives can produce different averages once both include the same amount of committed time.",
      "certs": [
        {
          "name": "Commercial driver licensing varies by assignment",
          "officialScope": "Start with federal vehicle classes and then confirm local requirements and exemptions for the assigned vehicle and cargo. California DMV lists a three-axle vehicle over 6,000 pounds among its Class B cases. Washington lists vehicles transporting placarded hazardous materials as a commercial license category. These examples concern vehicle and use. A delivery driver title alone does not determine the license.",
          "workplaceBoundary": "A light truck job title alone does not establish a CDL requirement.",
          "verificationTips": "Verify the actual vehicle and whether any state or federal rules attach.",
          "officialLinks": [
            {
              "label": "FMCSA commercial driver classifications",
              "href": "https://www.fmcsa.dot.gov/registration/commercial-drivers-license/drivers",
              "note": "Federal licensing scope."
            },
            {
              "label": "California DMV commercial driver licensing",
              "href": "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/commercial-driver-licenses-cdl/",
              "note": "State example."
            },
            {
              "label": "Washington rules for vehicles requiring a CDL",
              "href": "https://app.leg.wa.gov/WAC/default.aspx?cite=308-100-010",
              "note": "Washington WAC specifies covered vehicles and CDL obligations, subject to statutory exceptions."
            },
            {
              "label": "California DMV commercial license classes",
              "href": "https://www.dmv.ca.gov/portal/driver-licenses-identification-cards/commercial-drivers-license-cdl/commercial-driver-license-classes-certifications/",
              "note": "See Commercial B vehicle categories and other classes. Check all conditions and exceptions."
            }
          ]
        },
        {
          "name": "FMC ocean freight forwarder licensing",
          "officialScope": "The Federal Maritime Commission requires U.S.-based companies or sole proprietors operating as ocean freight forwarders to obtain an OTI license.",
          "workplaceBoundary": "The business license covers the regulated ocean offering. A local freight desk employee’s authority is assigned by the employer; driving credentials are determined separately.",
          "verificationTips": "Ask whether the desk books international ocean freight or coordinates domestic deliveries, and who may accept an order on the business’s behalf.",
          "officialLinks": [
            {
              "label": "Federal Maritime Commission OTI applications",
              "href": "https://www.fmc.gov/licensing-and-certification/apply-for-a-license-or-request-a-foreign-registration/",
              "note": "See the license applicant and qualifying individual requirements."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Check offer scope and credential needs",
      "interviewChecklistQuestions": [
        {
          "label": "Freight",
          "question": "What do overtime and timing coverage look like?"
        },
        {
          "label": "Delivery",
          "question": "How are route, waiting and overtime hours counted?"
        }
      ]
    },
    "checklist": {
      "title": "Choose which delivery evidence you want to handle",
      "summary": "Review carrier communication and route accountability separately.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Check the order",
          "summary": "Show how shipment and document changes stay traceable.",
          "interviewQuestions": [
            "Who approves a reroute or carrier change?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read the route",
          "summary": "Explain what the delivery paperwork can and cannot prove.",
          "interviewQuestions": [
            "What proves receipt if there is no signed proof?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Book and track",
          "summary": "Ask what happens if paperwork arrives after a carrier cutoff.",
          "interviewQuestions": [
            "Do office teams cover carrier cutoffs outside standard hours?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Deliver within scope",
          "summary": "Ask about vehicle type, routing, waiting and proof of delivery.",
          "interviewQuestions": [
            "What vehicle assignment and documentation are expected?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "When may an exception be marked delivered?"
      ],
      "crossTrackNote": "A combined job still needs clear authority for dispatch, licensing and disputed deliveries.",
      "offlinePrintHint": "Bring a de-identified exception record without any customer detail."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · which stop has proof?",
      "summary": "Use the two mock stops and required evidence rule. This is dispatch paperwork, with no vehicle operation.",
      "publicLinks": [
        {
          "label": "GSA Receiving Report",
          "href": "https://www.gsa.gov/reference/forms/receiving-report",
          "note": "U.S. government form for documenting receipt. The route and quantities are simulated."
        }
      ],
      "factSummary": "Practice route L2. Stop A has 7 cartons and a signed receipt. Stop B has 5 cartons, but its note says only 'attempted at 14:20', without a signature. The booking total is 12 cartons.\n\nOnly a signed receipt supports confirmed delivery in this exercise. The driver supplies the route record to the freight desk. The freight desk requests confirmation for an unresolved stop. The shipment owner approves the status change.\n\nUse separate dispatch and proof-of-delivery sheets. The dispatch sheet accounts for twelve cartons. At A the seven-carton receipt is signed. At B the five-carton line has an attempt note but no signature. Record what the route log actually shows and leave the receiving detail pending. Freight asks for a matching receipt under the same shipment and stop IDs. A subtotal that matches dispatch is not proof that each stop accepted its cartons.\n\nKeep the route note and the delivery evidence together but on different lines. At A the signed receipt supports delivery; at B the time of an attempt remains an attempt. No second appointment is shown. The documentation team requests a receipt with the stop and dispatch references. The shipper’s delegate alone authorizes updating the delivery status.",
      "taskA": {
        "title": "Flag incomplete evidence",
        "instruction": "Give confirmed and unresolved quantities and say who follows up."
      },
      "taskB": {
        "title": "Write the stop status",
        "instruction": "Write the status of each stop, with any listed timestamp, and what you hand to the freight desk."
      },
      "rubricTitle": "Freight occupational tasks",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: don't count B as received.",
        "Freight: reconcile 7 plus 5 to 12.",
        "Freight: identify the confirmation and approval owners.",
        "Driver: list both stops and the attempted timestamp."
      ],
      "sampleAnswerA": "Seven cartons signed and five pending, 7 + 5 = 12. The freight desk investigates the missing evidence. The shipment owner approves any status change.",
      "sampleAnswerB": "A: 7 signed. B: 5 attempted at 14:20, no signed receipt. Send the route record to the freight desk; do not mark B delivered.",
      "publicLinksHeading": "Original reference: ",
      "factSummaryHeading": "Desk exercise record: ",
      "sampleAnswerALabel": "First work sample: ",
      "sampleAnswerBLabel": "Second work sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore adjacent freight and delivery roles",
      "summary": "Use booking records and route evidence to narrow the search.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find related shipment jobs",
          "description": "Compare route responsibility and carrier coordination.",
          "purposeHint": "Choose a typical work product to examine.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a receipt exception question",
          "description": "Write down who records an attempt and who follows up.",
          "purposeHint": "Ask employers for their rules.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore CE and RC work",
          "description": "Think about planning a shipment or tracking a delivery.",
          "purposeHint": "Compare the activities behind the codes.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on changed delivery plans",
          "description": "Consider how you report when one stop is unresolved.",
          "purposeHint": "Use the result to ask about shift and support.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Freight",
          "href": "/en/career/jobs/cargo-and-freight-agents"
        },
        {
          "label": "Delivery",
          "href": "/en/career/jobs/light-truck-drivers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What does a freight agent do that a delivery driver does not?",
        "answer": "The agent coordinates bookings, documents and carrier follow-up. The driver handles assigned movement and records pickup, delivery or an exception."
      },
      {
        "id": "question-2",
        "question": "Does a route entry prove delivery?",
        "answer": "Only if it meets the defined evidence rule. A planned or attempted stop may still be unresolved."
      },
      {
        "id": "question-3",
        "question": "Do national wages include independent delivery earnings?",
        "answer": "No. Compare an actual contractor or employee offer by time, vehicle expenses, wait pay and overhead. Put base pay, per-stop rates, paid waiting and vehicle expenses on separate lines. For one role, check whether document reconciliation and exception follow-up are credited in the written grade. For the other, ask how proof of delivery, route responsibility and vehicle costs count. If the position amounts to updating tracking numbers with no exception responsibility, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately. For a contract, include unpaid preparation, waiting, travel and follow-up in the hours denominator when those activities are required. Compare an employee offer’s guaranteed pay and paid hours separately."
      },
      {
        "id": "question-4",
        "question": "Does a light truck job always require a CDL?",
        "answer": "The title alone does not establish a CDL requirement. Check the assigned vehicle class, cargo and operation under federal rules and the state licensing authority."
      },
      {
        "id": "question-5",
        "question": "Can a system clear a delivery exception on its own?",
        "answer": "It can flag a missing receipt or retain a time stamp. The owner still verifies whether the evidence supports a status change."
      },
      {
        "id": "question-6",
        "question": "Does a scanned tracking code settle a delivery dispute?",
        "answer": "A routing system can show the recorded event and time. A person checks the record against acceptable proof and the shipment owner approves status changes."
      },
      {
        "id": "follow-the-work-2",
        "question": "Which route experience shows readiness for a freight desk?",
        "answer": "Strong route experience explains more than how many stops the driver completed. It can show the records available at a customer location, who signed, what happened when access or time changed and whether evidence was good enough for the next person. A freight desk adds working with carrier instructions, cutoff times, document revisions and exceptions across a larger shipment. Prepare an invented example with an order reference, a carrier note and a receipt. Compare what a driver can attest to, which documents the desk needs to reconcile and who has the right to approve a change. Use no customer identifiers. That portfolio gives a manager a clearer picture of both your judgment and your limits."
      },
      {
        "id": "follow-the-work-3",
        "question": "How do per-stop pay and waiting affect offers?",
        "answer": "Start with the guaranteed hours or rate and the duties the employer assigns. For driving, distinguish route pay, loading, vehicle expenses, mileage, delivery attempts and time held at the site. For the freight desk, list base, after-hours support, training and deadlines for carrier and customer communication. A written rate or policy should explain paid waiting and what happens if a stop is canceled or the paperwork is not ready. Use the same time period and work location and show mileage or other expenses separately. Before accepting an office job, ask whether the role owns exception evidence or just updates statuses. Before accepting road work, ask whether responsibility ends with the handoff and what makes a delivery complete."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Shipment and route tasks and wages",
        "links": [
          {
            "label": "Freight agent tasks",
            "href": "https://www.onetonline.org/link/summary/43-5011.00#Tasks",
            "note": "Freight booking work reference. The stop and shipment data are simulated."
          },
          {
            "label": "Light truck delivery work",
            "href": "https://www.onetonline.org/link/summary/53-3033.00#Tasks",
            "note": "Delivery responsibilities and records."
          },
          {
            "label": "BLS preparation for delivery drivers",
            "href": "https://www.bls.gov/ooh/transportation-and-material-moving/delivery-truck-drivers-and-driver-sales-workers.htm#tab-4",
            "note": "Check related training expectations."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "U.S. freight and route wages",
        "links": [
          {
            "label": "Cargo and freight national May 2025 estimate",
            "href": "https://data.bls.gov/oesprofile/?major_group=430000&measure=13&occupation=435011&year=2025",
            "note": "National annual employee median for SOC 43-5011."
          },
          {
            "label": "Light truck driver national wage series",
            "href": "https://www.onetonline.org/link/localwages/53-3033.00",
            "note": "May 2025 annual employee wage under SOC 53-3033."
          }
        ]
      },
      {
        "id": "washington-cdl",
        "title": "State commercial vehicle license example",
        "links": [
          {
            "label": "Washington rules for vehicles requiring a CDL",
            "href": "https://app.leg.wa.gov/WAC/default.aspx?cite=308-100-010",
            "note": "Washington DOL scope, classes and endorsements. Read alongside the federal class criteria and the carrier's assigned vehicle."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Cargo and freight agents national wage table",
            "href": "https://www.onetonline.org/link/localwages/43-5011.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      }
    ]
  },
  {
    "pairId": "cargo-and-freight-agents-vs-light-truck-drivers",
    "locale": "zh-TW",
    "title": "貨運承攬與運輸文件人員 vs 小貨車駕駛：應徵先分貨運文件還是駕駛交件",
    "description": "貨運承攬與運輸文件人員協調託運資料、承運安排和異常。小貨車駕駛依派車工作送貨，留到場、簽收或未完成紀錄。送貨安排和收件證明有不同責任。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "託運已排好，小貨車也到了地址，收件人卻還沒簽收。貨運承攬人員核對承運安排與異常文件，駕駛留下到場和交接結果。確認已受理和已送達要分開記。",
      "roleA": {
        "badgeTitle": "貨運承攬與運輸文件人員",
        "riasecLabel": "何倫 前三維 CER · 檔案碼 CE",
        "aliases": "文件端",
        "keywords": "託運文件、承運窗口、異常"
      },
      "roleB": {
        "badgeTitle": "小貨車駕駛",
        "riasecLabel": "何倫 前三維 RCE · 檔案碼 RC",
        "aliases": "駕駛端",
        "keywords": "配送、簽單、回報"
      },
      "interviewBoundaryTitle": "應徵先分貨運文件還是駕駛交件",
      "interviewBoundaryQuestions": [
        "誰能跟承運方重約？",
        "誰核送貨證明？",
        "同時有到場和缺簽，要怎麼標狀態？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CE 與 RC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "承攬與到貨簽收",
      "summary": "先核送貨內容、數量及交付條件。",
      "ariaLabel": "文件端 / 駕駛端",
      "leftZoneTitle": "文件端",
      "leftSteps": [
        {
          "title": "讀託運資料",
          "detail": "查商品件數、交付時段及運送約定。"
        },
        {
          "title": "安排承運",
          "detail": "安排承運、紀錄貨況及補件。"
        },
        {
          "title": "處理缺件",
          "detail": "交運送文件、備註及待核事項。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "收件返回文件端",
        "line1": "駕駛回傳簽單和到訪狀態。",
        "line2": "文件端確認證據並跟進缺項。"
      },
      "lowerBridge": {
        "title": "運送約定交駕駛",
        "line1": "駕駛按已核定的派車資料作業。",
        "line2": "有變更由指定人通知。"
      },
      "rightZoneTitle": "駕駛端",
      "rightSteps": [
        {
          "title": "看派車單",
          "detail": "看派車、目的地和約定的證據。"
        },
        {
          "title": "查現場簽收",
          "detail": "執行配送和現場簽收紀錄。"
        },
        {
          "title": "回報配送",
          "detail": "交簽收、到訪或無法交付的紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "貨運文件、配送及證據的分工",
      "summary": "承攬與到貨簽收\n\n一票貨的經過可以分兩份紀錄。貨運代理看客戶的委託、貨況、運能、預計時間及承運端如何回覆；小貨車駕駛看當次派工、實際裝載、是否抵達、收件人簽收及異常。派車表是目前計畫，小貨車到達也不代表已點交；客戶問已完成時，要對到有權人留下的文件。\n\n面談作品可用自己造的貨件單。一份寫委託物件、金額或條件、是否需改派以及誰可答復；另一份寫到點時段、交付狀態、仍待核的收件條件和該找誰。貨品尺寸、包裝、簽收簿少了欄時留下缺漏，不假定名稱或電話能替代授權。只有書面一定程度明確，才會讓下游知道現在能安排什麼。\n\n職缺若統稱物流作業，需問每天交的是報價、貨量、到件或結果，也可能負責不在原路線內的例外。想走業務或調度的人，問有沒有機會跟到客戶和承運人如何確認；想走配送的人，問交付點、搬運、車種、工時、替班及寫回紀錄的要求。倉庫資料輸入與能核准調整行程不同。\n\n比較兩份聘書先列保證收入、每班或每件、加班、夜間、等候、路程及必要支出。若為自備車或接案，可以將油料、車輛折舊、維護、保險或必要費用另算，再把同一時段的實收比較。路線及貨品屬性可能受車輛、營業或用人責任限制，不能只核一張駕照和一張報價。\n\n跨角色移動的理由可以透過可核的作品說明。有配送經驗的人能交實際時點及地點的限制，轉貨代要補承攬條件、報價、聯絡紀錄及例外處理。代理轉駕駛要熟悉授權行程及交收責任。兩端共用簽收或調度系統，權責仍取決於各自雇主、委託資訊及點交程序。\n\n同一票貨會有委託件數、包裝數、實裝數與到貨量。貨代得知道客戶書面委託和有效的服務時間，駕駛負責依任務留實際狀態和交件。司機說已到點，仍要查對方有無點交和簽的範圍。找出有差的台帳時先看單位與時間，在同一基準比較才會知道是包裝變了、改派或尚待回覆。\n\n遇到改地址、改時間或拒收要先問誰具有更改委託的權限。代理側核客戶、窗口、承運人及書面回覆，駕駛側留原位置、時間、實際回條和收到的下一份派工。不是所有人能允諾新的交期。若一次只有部分完成，讓下一班看到目前可查到哪一站，仍待處理的貨物保留在例外欄。\n\n面談的用人單位也可能寫「支援配送」。查貨代是否只有掃標與排路線，或會直接查資料、處理不同的承運要求並回到接洽窗口。駕駛工作要問貨況、路線、交通、協助搬運和交件條件。要做書面的工作例，只用可公開紙本；講出哪位會收到補件及下次什麼時候查，不用實際開車或運送。\n\n只照固定指示可以學基本交件，想轉調度要補客戶條件、運能、不同路線退回與改約，想多接外勤可補如何留工時、路況與收件紀錄。請雇主說如何讀實際班表與主管給回件，知道有沒有機會跟一趟從派單到完整回條。還要核對有無設備、訓練和立即可聯繫的管理支援。\n\n用書面條款比較收入，先看底薪、按站、按時及實際保證班次。另揀車輛、油料、等候、裝卸與保險的成本。受僱端有加班、夜間和差額，接案端要看哪些時間和路線會收款。選相同期間及能比的地區、同級的工作，確定班次更改不會默認全部由駕駛或承辦人吸收。\n\n臺灣本地行業資料也看雇主，不因一個人開小貨車就能推定在運輸業。表 10 的同類駕駛是運輸及倉儲業全時受僱，若改成製造業則應另看製造業切面。表 5 製造業的「小客、貨車駕駛人員」同兩期為新臺幣 37,216 元和 49.1 萬元。這並不是同一家用人單位拆成兩種駕駛報價。\n\n實際職缺若要處理收款、跟收件人或管理別人排程，可對照書面權責和工作時間。曾任駕駛可從一份有延後、改約與回條的紙面紀錄發展成調度作品。貨運承辦的作品也不必放真實路線、個資與報價，改成自己準備的交接資料，講清當時誰負責提交改約、何人確認簽收，仍追不到哪一件。\n\n需要加派人員或要求改約時，也先核可用的派工資料與費用處理方式。\n\n司機在路線上記錄到場、卸貨與交件，確認是否收到當場簽收或無法交貨的說明。承辦人從託運、提單、派車與簽收單看整票是否查得到，遇到不符向有權人確認。兩邊雖可能看同一單號，不能把件數在計畫表吻合當成全數送達。如果站點改地址或沒有人接，司機可如實回報，承辦人要核是原約定、暫狀或正式變更。面談可問目前的狀態由哪個系統顯示、承辦與司機各何時更新、客戶收到的紙本或通知最後誰看。",
      "roleAColumn": "文件端",
      "roleBColumn": "駕駛端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "查商品件數、交付時段及運送約定。",
          "roleB": "看派車、目的地和約定的證據。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "安排承運、紀錄貨況及補件。",
          "roleB": "執行配送和現場簽收紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "公司權限與通關或理賠另按規定。",
          "roleB": "按車種、駕照與業務範圍執行。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交運送文件、備註及待核事項。",
          "roleB": "交簽收、到訪或無法交付的紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "客戶及承運時間會影響排程。 臺北市就業服務處刊載的海運運務職缺要求進出口相關能力。讀這類職缺可核日常是聯絡代理、追貨況，或審整批託運文件。",
          "roleB": "等貨、各點配合和班次影響工時。 可另外看臺灣就業通的配送職缺是否由駕駛負責實交、退件和簽收證據，並核算裝卸、等待及返程工時。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "實務工具",
          "roleA": "訂艙、託運文件與貨況追蹤紀錄",
          "roleB": "配送清冊、到場時間及簽收憑據",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作安排",
          "roleA": "空運出口承攬案例包含文件和貨況追蹤。",
          "roleB": "等候、退回和未完成交貨時間要在工作條件中釐清。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "有到場紀錄但沒有簽單",
      "summary": "兩處送貨的簽收狀態不同。",
      "triggerLabel": "簽單缺一：",
      "triggerBody": "兩站中一站只有嘗試交貨的紀錄。",
      "triggerCaveat": "只使用模擬回單，不進行駕駛。",
      "rows": [
        {
          "stage": "承攬文件",
          "roleLabel": "文件端",
          "tone": "roleA",
          "verifiedFacts": "派車資料有預計件數。",
          "openGaps": "一處未取到簽單。",
          "actionAndApproval": "列待查，向收件窗口確認。"
        },
        {
          "stage": "駕駛紀錄",
          "roleLabel": "駕駛端",
          "tone": "roleB",
          "verifiedFacts": "一處已簽。",
          "openGaps": "一處有到場時間，未簽。",
          "actionAndApproval": "把時間及待查分開回報。"
        }
      ],
      "recoveryAcceptanceTitle": "對應後續人",
      "recoveryAcceptanceCriteria": "交可追查的確認數、缺件和接手窗口。",
      "defenseLayerNote": "出車與到場不能證明收件，待查狀態要留得住。"
    },
    "payAndCerts": {
      "title": "臺灣駕駛職類薪資與貨運職缺",
      "summary": "把受僱薪資與按件或承攬給付分開。",
      "salaryHeading": "勞動部表 3 及運輸倉儲表 10",
      "salaryBody": "臺灣勞動部「小客、貨車駕駛人員」，表 3 工業及服務業 114 年 7 月平均經常性薪資新臺幣 39,632 元，113 年平均全年薪資所得 52.4 萬元。同職類表 10 運輸及倉儲業同兩期為 45,053 元／月、62.2 萬元／年。\n\n這是較寬職類，文件人員缺同口徑，需要依聘用職務核實。\n\n固定月薪、趟次、等候、加班及車輛費用應用同一期間分列。",
      "certs": [
        {
          "name": "普通與職業駕照按業務用途",
          "officialScope": "普通駕照限符合該駕照的車種及非以駕駛為職業的用途。若用營業汽車營業，或受僱以駕駛為職業，須持相應車種的職業駕照；以小貨車配送為業，招募時核小型車職業駕照及行照車種。",
          "workplaceBoundary": "同樣是小貨車，私用或偶爾移車和擔任專職配送的適用條件不同。運輸單證、調度與簽收權仍依雇主書面分工。",
          "verificationTips": "應徵時向監理機關核車種與用途。",
          "officialLinks": [
            {
              "label": "道路交通安全規則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0040013",
              "note": "查駕照、車種及業務適用。"
            },
            {
              "label": "道路交通管理處罰條例第 22 條",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0040012",
              "note": "普通駕照不得駕駛營業汽車營業，也不得以駕駛為職業。"
            }
          ]
        },
        {
          "name": "航空貨運承攬業的設立許可",
          "officialScope": "交通部管理規則訂有航空貨運承攬業的業務範圍與籌設許可程序。",
          "workplaceBoundary": "許可對象是承攬業者，文件人員依公司分工辦理訂艙及交接。配送駕駛的駕照依車種和營業用途另外核對。",
          "verificationTips": "確認職缺處理的是空運文件、倉儲交接還是實際駕駛，並問哪個單位可以承接或異動託運。",
          "officialLinks": [
            {
              "label": "航空貨運承攬業管理規則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0090005",
              "note": "見業務定義與籌設許可。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "分開問排班與接單",
      "interviewChecklistQuestions": [
        {
          "label": "文件端",
          "question": "截件後是否要輪值？"
        },
        {
          "label": "駕駛端",
          "question": "等收件與配送如何計薪？"
        }
      ]
    },
    "checklist": {
      "title": "用一張運送紀錄找偏好的工作",
      "summary": "從承運協調、配送時段和回單看日常。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "讀託運資料",
          "summary": "能把文件和承運異動對起來。",
          "interviewQuestions": [
            "誰能跟承運方重約？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "看派車單",
          "summary": "能說清哪個地址有收件證據。",
          "interviewQuestions": [
            "誰核送貨證明？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "安排承運",
          "summary": "問承運、補件及客戶聯繫的分工。",
          "interviewQuestions": [
            "會不會需要跨時區聯繫？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "查現場簽收",
          "summary": "問送貨地區、等候及簽單時間。",
          "interviewQuestions": [
            "車種與實際送貨類型是什麼？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "同時有到場和缺簽，要怎麼標狀態？"
      ],
      "crossTrackNote": "兼任兩職別把公司承攬權當成個人駕駛條件。",
      "offlinePrintHint": "面談可用去識別化的配送例外紀錄。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 到過但未簽的那一站",
      "summary": "拿模擬派單與兩處簽單寫交件。",
      "publicLinks": [
        {
          "label": "新竹縣政府與新竹物流｜低溫運輸契約",
          "href": "https://ws.hsinchu.gov.tw/Download.ashx?n=5paw56u554mp5rWB5aWR57SE5pu4LeS9jua6qy5wZGY%3D&u=LzAwMS9VcGxvYWQvMTcvcmVsZmlsZS85Mjg0LzI3MzMzNC9kYmIxYjFmNS1iNDRlLTRkNzItYmUxNy05M2UyNTJiNzhmY2UucGRm",
          "note": "第二節第 1、3 款為託運及箱件清點，第三節第 3、7 款為收件人或代領人簽收。這是特定合約，紙上案例另給數量與權責。"
        },
        {
          "label": "嘉里快遞｜貨況與簽收單常見問題",
          "href": "https://www.kerryexpress.com.tw/onlinetransport/qa_5.html",
          "note": "業者把運送狀態與簽收單分列。這份紙上題已附所需資訊，無須輸入單號。"
        }
      ],
      "factSummary": "模擬 L2，A 站 7 箱、有簽收。B 站 5 箱、只有 14:20 到場但未完成交貨紀錄。派車共 12 箱。\n\n有簽收才算確認收到。駕駛回傳派車記錄，文件端查證，貨主權責人核可變更狀態。\n\n模擬派車頁寫十二箱，依站點另對。A 站的七箱有簽收單，B 站五箱只有到場備註，收件欄空白。總量相合不表示每箱已簽。司機回單留路線紀錄的時點與狀態，單證端依可核的簽收數彙整，未證實箱數另送詢。補件要能對到站點、單號及有權簽收憑證。沒補到前 B 仍待查，貨主權責人按題設程序核可狀態。\n\n兩份附頁一張記路線、一張記簽收證明。A 站符合同趟已簽七箱，B 站只有到場，不知道何時能重派。回條保留原來的到場時間、單號、地點、箱數和缺簽的理由，沒有回覆以前不要補登。單證端分已確認、待補和預計下一次聯絡，不把十二箱合計相符視為全數簽收。若站點又提供新證明，先保留原備註，交貨主權責人批准後才能改正式狀態。\n\n在紙上表另列承辦回覆和狀態生效日。B 站只記到場、未簽，沒有下次時點；單證組可要求提供原始簽收資料。若收到回覆，要核是否與同一單號及箱數一致，再由貨主權責人確認。無論司機是否改派或等待，不能當成另一項送達已完成。",
      "taskA": {
        "title": "交貨量核對",
        "instruction": "算兩類箱數及跟進人。"
      },
      "taskB": {
        "title": "交兩站回報",
        "instruction": "列各站狀態與 B 時點，回給正確窗口。"
      },
      "rubricTitle": "貨運工作參考",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：B 未簽。",
        "文件：兩類數量閉合。",
        "文件：寫待查及核可者。",
        "駕駛：列各站狀態與件數、B 站 14:20，A 站時點未載。"
      ],
      "sampleAnswerA": "A 站 7 箱已確認，B 站缺簽收，5 箱待查，合計 12。文件端補證，貨主權責人核可更新。",
      "sampleAnswerB": "A 站 7 箱已簽，時間未載。B 站 5 箱於 14:20 嘗試但未簽，回傳文件端查證。",
      "publicLinksHeading": "工作原始資料：",
      "factSummaryHeading": "紙上題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "看看其他承攬和配送相關職務",
      "summary": "依工作成果而非貨運職稱選擇。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "比較其他運輸分工",
          "description": "核是否負責承運、駕駛或補單。",
          "purposeHint": "問清楚交件。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一條簽收與到訪提問",
          "description": "把狀態與核可人分別列。",
          "purposeHint": "帶到求職面談。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "用 CE、RC 看日常活動",
          "description": "試整理一張派單與回單。",
          "purposeHint": "留意想做的事。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "想像行程臨時變動",
          "description": "考慮同事要知道的重點。",
          "purposeHint": "依結果問上工安排。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "文件端",
          "href": "/zh-TW/career/jobs/cargo-and-freight-agents"
        },
        {
          "label": "駕駛端",
          "href": "/zh-TW/career/jobs/light-truck-drivers"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "貨運文件人員和小貨車駕駛如何分工？",
        "answer": "文件端協調承運和補件，駕駛執行配送並回傳簽單和未完成紀錄。"
      },
      {
        "id": "question-2",
        "question": "到了地址可以更新為已收到嗎？",
        "answer": "須按證據規則查簽收或核准。只到訪可記嘗試，不能替代簽收。"
      },
      {
        "id": "question-3",
        "question": "臺灣職類表可以推單趟價嗎？",
        "answer": "受僱職類薪資不是趟次給付。比較聘約要核等候時間、費用、車輛和排班。 把本薪、趟費、等待給付、車輛自付與通行成本分開。依兩個職務實際責任，核對訂艙、單據複核及異常跟進、路線與簽收責任是否進職等及調薪條件。只代錄追蹤碼、無法處理差異的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "工作要求普通還是職業駕照？",
        "answer": "純私用或非以駕駛為業，先核普通執照可駕車種。若用營業車營業，或上班主要就是駕車配送，普通執照不足。應聘小貨車配送，核車籍與相應的小型車職業駕照。"
      },
      {
        "id": "question-5",
        "question": "系統能自己補簽嗎？",
        "answer": "工具可以清楚標記少了簽單。送達需在有證據及權責明確後更新。"
      },
      {
        "id": "question-6",
        "question": "配送 App 有定位就等於交貨嗎？",
        "answer": "電子紀錄可顯示到場時間，簽收仍須有合格憑據，貨主權責人核可狀態更新。"
      },
      {
        "id": "follow-the-work-2",
        "question": "駕駛經驗能怎麼帶到承攬職務？",
        "answer": "路線及收件經驗有助於理解哪些交件在現場較易缺漏。轉做貨運承辦還要看出貨資料、託運與承運方、訂艙截點、單據版次和客戶授權。可以拿紙上練習，讓司機回條只顯示到場時間及有無簽收，讓辦公室回條分別說明哪幾箱仍待確認、需向哪個人找原件和正式狀態由誰更新。別放真實地址或客戶識別資料。反向轉職則要核車型、駕照、業務範圍和實際雇用條件，單據整理不替代資格，也不能直接換算成薪資。"
      },
      {
        "id": "follow-the-work-3",
        "question": "趟費、候時和車輛成本要怎麼比？",
        "answer": "問清楚車輛、保險、油費、通行、候時和退件，才知道每趟的實收和付出的時間。貨運承辦則要看每天載入哪些單據、錯漏由誰核對、是否跨時段聯絡承運及貨主。按同縣市及相近資歷的保證年額對照，將過路、油費和行政時段分欄，派單變動和津貼另外估算。若雇主把職稱寫成交通運輸管理，實際可能只是調度通知；反過來，單證職也可能有完整協作。看清楚你有沒有一項可獨立完成的交件，以及如何得到前後續的覆核回饋。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "承攬、配送和在地薪資",
        "links": [
          {
            "label": "貨物與貨運職務活動",
            "href": "https://www.onetonline.org/link/summary/43-5011.00#Tasks",
            "note": "同語舊稿的美國職務參照。以下為模擬。"
          },
          {
            "label": "小貨車相關任務",
            "href": "https://www.onetonline.org/link/summary/53-3033.00#Tasks",
            "note": "美國活動用來比照工作分工。"
          },
          {
            "label": "臺灣空運出口承攬工作案例",
            "href": "https://job.taiwanjobs.gov.tw/internet/index/JobDetail.aspx?EMPLOYER_ID=149713&HIRE_ID=14802485&R2=11",
            "note": "台灣就業通刊登的單一雇主範例，見空運出口通關文件管理。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "勞動部表 3 及運輸倉儲表 10",
        "links": [
          {
            "label": "勞動部小客貨車駕駛表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "工業及服務業合併職類。"
          },
          {
            "label": "運輸及倉儲業表 10",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435010.ods",
            "note": "同一合併職類的行業參考。"
          },
          {
            "label": "勞動部製造業職類薪資表 5",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435005.ods",
            "note": "查全時受僱小客及貨車駕駛人員，與表 10 受僱行業不同。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "臺灣配送職缺樣本",
        "links": [
          {
            "label": "台灣就業通嘉里大榮小客貨車司機",
            "href": "https://job.taiwanjobs.gov.tw/Internet/index/JobDetail.aspx?EMPLOYER_ID=9587&HIRE_ID=14833099&R2=11",
            "note": "雇主刊登客戶端送貨職務。用實際職缺核對派車、送貨及異常回報的範圍，另向託運職缺問承運安排如何核定。"
          }
        ]
      },
      {
        "id": "taipei-freight-desk-hiring",
        "title": "貨代端在地徵才原件",
        "links": [
          {
            "label": "臺北市就業服務處｜萬泰海運運務 OP",
            "href": "https://okwork.gov.taipei/act/act/Act/12059/vacancies/92122",
            "note": "正職樣本，刊載運務、進出口經驗及月薪；司機職務另見交付與簽收的職缺。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-instructional-coordinators",
    "locale": "zh",
    "title": "教育指导与职业顾问 vs 课程与教学协调员：先问支持学生还是维护课程",
    "description": "教育指导与职业顾问帮助个人核对选择、先修条件和下一步。课程与教学协调员整理教学材料，推动一项课程规则在不同班级准确执行。一份说明出错时，两岗分别帮助当前学生与修订后续材料。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "报名表的先修条件有歧义，一名学生今天就要选课，后面几班也会用到这张表。教育指导顾问先核这名学生的选项和期限，课程协调员追查哪些材料要一起改版送审。",
      "roleA": {
        "badgeTitle": "教育指导与职业顾问",
        "riasecLabel": "霍兰德 前三维 SCE",
        "aliases": "指导侧",
        "keywords": "选课、生涯、教育路径"
      },
      "roleB": {
        "badgeTitle": "课程与教学协调员",
        "riasecLabel": "霍兰德 前三维 SEI",
        "aliases": "课程侧",
        "keywords": "课程材料、教师支持"
      },
      "interviewBoundaryTitle": "先问支持学生还是维护课程",
      "interviewBoundaryQuestions": [
        "谁能批准先修豁免？",
        "新的课程文字谁核？",
        "反馈里哪些信息可转给课程组？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SCE 与 SEI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。 根据个人路径与课程建设活动看兴趣。"
    },
    "topology": {
      "title": "选课建议与课程说明",
      "summary": "指出学生看到的旧说明与审批后的要求。",
      "ariaLabel": "指导侧 / 课程侧",
      "leftZoneTitle": "指导侧",
      "leftSteps": [
        {
          "title": "查正式条件",
          "detail": "读学生目标、课程完成记录与正式要求。"
        },
        {
          "title": "给选课建议",
          "detail": "解释可选方案的条件，安排转介和跟进。"
        },
        {
          "title": "留跟进",
          "detail": "交选择说明、预约或跟进记录。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "课程端提更正",
        "line1": "课程侧核旧文、正式要求和证据。",
        "line2": "送负责人批准后再改公开说明。"
      },
      "lowerBridge": {
        "title": "指导端发现问题",
        "line1": "说明当前能做的选择。",
        "line2": "个别信息不放到公开材料。"
      },
      "rightZoneTitle": "课程侧",
      "rightSteps": [
        {
          "title": "找材料冲突",
          "detail": "查课程规则、教学资源及重复反馈。"
        },
        {
          "title": "拟更正",
          "detail": "改课程说明、协调教师使用并评估落实。"
        },
        {
          "title": "交审定",
          "detail": "交课程修订和执行材料。"
        }
      ]
    },
    "matrix": {
      "title": "学业决定与课程材料的分工",
      "summary": "选课建议与课程说明\n\n学生遇到选课或发展方向问题时，教育指导会核个人需求、年级安排、课程资格和下一次约定。教学协调员可以察觉同一课程问题影响多个班，并将不同教师的提议、课程地图和评估证据交课程负责方。个人方案和课程标准服务于不同层级，两组应使用去识别记录和各自授权的材料。\n\n做一份给新人看的作品，可从一条学业路径和一份课程改进报告分开。个人轨写已核前置课程、可选择条件、需要本人和课务端确认的步骤。课程轨写多份材料角色、存在的重复或缺口、待审指标和版本。受访学生对某一课的感受可以给研究线索，但不能由单一样本当成整个教材方案的成效。\n\n求职可查所在岗位是做个人指导、职业生涯教育、学位计划、师资培训还是课程开发。指导工作可能密集出现在注册、考试、毕业与招聘期间，协调工作也有教研、教材和审议的周期。档案、岗位监督和可承诺步骤都依用人单位安排。仅整理报表、寄会或回邮件，可能接触不到学习支持设计。\n\n转入另一个角色可以保留已有的沟通和记录能力，而补适合该侧的专业思路。从指导转教研，要把个别问题整理成可讨论但不过度外推的课程证据；从教学规划转指导，要从个人记录的权限、前置条件和相应的服务预约入手。了解项目是否有资深同事能反馈交件，较早就核路径，而不等到结束才发现自己只承担行政。\n\n把实际时间用进薪资。指导职位可以同时包括一对一约谈、家校联络、活动和公务记录；课程职位会面对师资交流、材料修订、审批和推广。把校历、合同月份、工时、活动或审议津贴和培训条件分开。比较相似地区等级的岗位时，核谁能解释工资标准、工作成果如何定级及是否有其他任职要求。\n\n一个学生希望转方向，指导侧可以核该生已修、可选、先修、申请及校内服务。教学协调侧可核两个年级之间的课程边界、师资共识、更新过的材料及审议期限。把咨询转教研时，先去身份和不必要细节，单列需要查证的课程资料。学生的计划由本人和有权部门确定，课程本身的调整也必须走适用程序。\n\n工作是否以解决眼前个案或组织长期教学改进为主，可以看收到的回件。指导人可能收到确认选课、实习或后续预约，教学协调员可能收到课纲、材料修订、教研检查或学期评价。若一组的观察只能给另一组参考，写明样本、时间和可引用范围，避免拿一份访谈替全校证据。\n\n入行准备可使用可转移的学习、写作和沟通能力，但核用人学校、社区或课程服务机构的资格。角色要负责受限的学生档案时，需查管理责任和传给下一位的信息。协调岗组织教研、培训或修订时，核同一资料是否供所有角色使用，有没有日后的评估。用职业样例展示从原因、判断到实际复核的链条。\n\n工作条件可能包括选课、申请或课程审核日历。看哪段时间保障、额外活动有没有给付、是否要出差参加校外教研或跨校区。行政岗和专业岗有差别，即使语言里都称“辅导”，也可能只承担联系或数据维护。对两个同地级别的岗位，先让雇主说明评定职责和培训，而不是假定同在教育业就相关。\n\n拿一份老师能给的公开材料，试写个人建议与课程建议。个人建议针对可选、可申请和还需本人确认的事项，课程建议针对材料差异和影响的学习目标。写出不同接收人、需要补查的各一项和有权决策者。这样能测自己习惯做短后续还是长期比较，也不会把学生咨询记录和教学标准混放。\n\n学校和培训机构有共享的工作基础，但受雇附加职责有差别。把工作提案、评审、发布或学生沟通的职责按岗位列出。问是否只承担活动名册、传档和提醒，还是能跟到有授权的决定并了解结论。纸面交付最好能看出你会核哪版材料、下一次由谁处理，不凭理由猜已有哪项批准。\n\n看职业岗位可直接沿两组材料找“下一位”。个人指导单交给学生及有权处理课程的办公室，前置条件需查看相应校务版次；教学协作材料交课程负责人、教师或规划小组，注意是否是征求意见还是定稿。\n\n若任务兼任两级，需要有权限文件说明个人数据不会因研究便利复制到共享区，也要问教师的改稿、入班或后续评估能否计工时。根据招聘材料选课程、学生或教师支持单位的实际分工。面试作品给出什么文件已经可供使用、哪些仍需补证，双方谁能确定自己的行动范围，才能看出真正的专业责任。",
      "roleAColumn": "指导侧",
      "roleBColumn": "课程侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "读学生目标、课程完成记录与正式要求。",
          "roleB": "查课程规则、教学资源及重复反馈。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "解释可选方案的条件，安排转介和跟进。",
          "roleB": "改课程说明、协调教师使用并评估落实。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "指导不等于允许豁免。",
          "roleB": "正式材料变更由有权人批准。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交选择说明、预约或跟进记录。",
          "roleB": "交课程修订和执行材料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "选课与咨询期会影响工作量。 北京交通大学国际教育项目的班主任岗位包含个人学业规划、学习记录和学籍事项协助。这个样本的岗位与学生日常联系，并无教学质量最终审签权。",
          "roleB": "查看开课、教研会与课程审核日历，确认支持量。 同一公告的教务考务管理岗协调教师与课表，做教学质量检查并整理评估记录。对应的是该机构的教学运行工作，课程或考试标准仍需按校规核决。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "常用工作材料",
          "roleA": "批准课程目录和咨询个案记录",
          "roleB": "课程地图、集体备课、课堂观察和题项分析",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "实际工作环境",
          "roleA": "个案工作要处理预约高峰与隐私责任。",
          "roleB": "教学协调看课程审批日历、平台维护和备课会。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "正式只要求一门，公开页说两门",
      "summary": "已经批准的先修条件与公开页不同。",
      "triggerLabel": "页面不一致：",
      "triggerBody": "指导端应按正式要求回复，课程端拟公开页更正。",
      "triggerCaveat": "只核模拟课程材料和匿名统计。",
      "rows": [
        {
          "stage": "学生指导",
          "roleLabel": "指导侧",
          "tone": "roleA",
          "verifiedFacts": "正式编号和要求可查。",
          "openGaps": "学生可能读到过时版本。",
          "actionAndApproval": "先解释正式条件和例外窗口。"
        },
        {
          "stage": "教学协调",
          "roleLabel": "课程侧",
          "tone": "roleB",
          "verifiedFacts": "两份描述不一致。",
          "openGaps": "修订尚未核准。",
          "actionAndApproval": "拟准确版本，交课程负责人。"
        }
      ],
      "recoveryAcceptanceTitle": "核现行规则",
      "recoveryAcceptanceCriteria": "还原正式要求，区分个人建议和待批准的改稿。",
      "defenseLayerNote": "指导可说明规则，无法自行改正式要求。"
    },
    "payAndCerts": {
      "title": "教育业统计与工作周期",
      "summary": "行业工资只给背景，比较的是具体工作和合同。",
      "salaryHeading": "2025 年教育行业年均工资",
      "salaryBody": "国家统计局中国大陆 2025 年教育行业年平均工资，城镇非私营单位人民币 133,539 元、城镇私营单位 63,908 元。\n\n两岗共用该行业背景，不能据此算两职业差。\n\n按同一工时比较固定工资、选课或志愿高峰、教研和跨部门材料修订。",
      "certs": [
        {
          "name": "学校心理辅导岗位和专兼职安排",
          "officialScope": "教育部中小学心理健康教育指导纲要要求建设专兼职结合的师资队伍，并明确学校心理辅导室职责。",
          "workplaceBoundary": "校内辅导岗位须根据招聘公告核岗位身份、教师资格与培养要求。涉及校外专业服务的转介由学校按规程办理。",
          "verificationTips": "问学校是否要求教师资格或专业背景，并核对辅导记录和转介的负责人。",
          "officialLinks": [
            {
              "label": "教育部中小学心理健康教育指导纲要",
              "href": "https://www.moe.gov.cn/srcsite/A06/s3325/201212/t20121211_145679.html",
              "note": "见辅导室、师资队伍与组织管理。"
            }
          ]
        },
        {
          "name": "县级教研机构心理教研岗位",
          "officialScope": "教育部中小学生心理健康工作十条措施提出建立心理健康教育教研制度，县级教研机构配备心理教研员。",
          "workplaceBoundary": "教研员可支持课程与培训，个案材料的访问、转介与对外处置依学校规程分工。学科教研岗位另按当地选聘条件。",
          "verificationTips": "核对服务学段、是否参与学校课程指导、研训交付物及选聘的教学或教研经历要求。",
          "officialLinks": [
            {
              "label": "教育部心理健康工作十条措施",
              "href": "https://www.moe.gov.cn/srcsite/A06/s3325/202510/t20251020_1417420.html",
              "note": "见教研制度、心理教研员和教师培训。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "查学期和人员范围",
      "interviewChecklistQuestions": [
        {
          "label": "指导侧",
          "question": "咨询高峰的工时如何安排？"
        },
        {
          "label": "课程侧",
          "question": "教研及培训如何计薪？"
        }
      ]
    },
    "checklist": {
      "title": "先看更想帮哪个对象",
      "summary": "对比个别学生、教师团队及正式材料。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查正式条件",
          "summary": "用已核实的要求解释一个个人选择。",
          "interviewQuestions": [
            "谁能批准先修豁免？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "找材料冲突",
          "summary": "能说明文字更新如何与正式课程对应。",
          "interviewQuestions": [
            "新的课程文字谁核？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "给选课建议",
          "summary": "查咨询高峰和回访的安排。",
          "interviewQuestions": [
            "岗位偏见学生还是维护材料？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "拟更正",
          "summary": "查改材料、评审和培训的时段。",
          "interviewQuestions": [
            "要覆盖几个学段或教研组？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "反馈里哪些信息可转给课程组？"
      ],
      "crossTrackNote": "兼岗也需列出豁免及文本审批权。",
      "offlinePrintHint": "带去标识的选课便笺或课程改订样件。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 选课前核先修要求",
      "summary": "用模拟正式规则、旧页面与匿名咨询量。",
      "publicLinks": [
        {
          "label": "教育指导职业任务",
          "href": "https://www.onetonline.org/link/summary/21-1012.00#Tasks",
          "note": "同语旧稿收录美国职业任务。"
        }
      ],
      "factSummary": "模拟 P2，正式课程要求一门入门课，旧页面写两门。一批同主题 12 次咨询中，5 次问到这处冲突。学生 L 已完成正式要求的一门。公共摘要只允许发匿名咨询次数。\n\n指导端按正式要求建议，不批豁免。协调员拟改字交课程负责人，不能传个人记录。 课程负责人也受理学生的先修例外。\n\n模拟档案有两份页：核定课程表为 P2-C，旧发布页为 P2-W。课程负责人在 P2-C 的确认栏核准一门入门课，P2-W 尚未收到更正文案。给学生的个案回执说明当前要求，自动筛选提示不是豁免。给课程端的汇总只可写十二次同主题咨询中有五次问到版本差异，不含咨询者名单、成绩截图或个人建议。更正文案需课程权责人确认后再改公共页面，纸面建议交到对方时仍只是待审。\n\n申请与公开摘要另有各自版本号。个案回执只看学生已完成的课程，可能的例外留给课程负责人；公共更正提案仅有匿名咨询次数和旧页错误，不附学生资料。修改网页须等稿件获准。\n\n申请回条可以告诉学生下一步，但准不准例外需要课程负责人回应。公开更正只说明现行规则和匿名次数。",
      "taskA": {
        "title": "说明先修条件",
        "instruction": "写 L 对这一条是否符合及豁免应找谁。"
      },
      "taskB": {
        "title": "建议修订文字",
        "instruction": "算问到冲突的比例，拟文字并写批准、共享范围。"
      },
      "rubricTitle": "指导任务参考",
      "rubricPassRule": "任选一轨，完成共用项和该轨的全部评分项。",
      "rubricItems": [
        "共同：用一门的正式规则。",
        "共同：不外传个人记录。",
        "指导：不代批豁免。",
        "课程：比例及核准人。"
      ],
      "sampleAnswerA": "L 已满足批准的一门先修课条件。需要例外时交课程负责人，个人记录仍不共享。",
      "sampleAnswerB": "5/12 约 41.7%。拟写需一门入门课，只交匿名数量和更正提案给课程负责人。",
      "publicLinksHeading": "工作原证：",
      "factSummaryHeading": "离线题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "继续查教育服务工作",
      "summary": "以个人建议与课程成果为线索。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "看相邻教育岗位",
          "description": "比较接待、教研和课程开发。",
          "purposeHint": "先核实际交付。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "存先修要求的核对问题",
          "description": "记谁批豁免、谁改课程。",
          "purposeHint": "面谈时查。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "探索 SCE 和 SEI 活动",
          "description": "尝试一次路径说明及一次课程文字核对。",
          "purposeHint": "选择想多做的一边。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看开学季如何分工",
          "description": "考虑学生需求集中时怎么交接。",
          "purposeHint": "用结果核团队安排。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "指导侧",
          "href": "/zh/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "课程侧",
          "href": "/zh/career/jobs/instructional-coordinators"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "教育指导与教学协调怎么分？",
        "answer": "指导面向个人选择，协调负责课程材料和教学实施的整体改善。"
      },
      {
        "id": "question-2",
        "question": "指导人员能直接免掉先修课吗？",
        "answer": "可以解释和转介，是否豁免由正式授权人决定。"
      },
      {
        "id": "question-3",
        "question": "教育业行业工资能直接代表两岗吗？",
        "answer": "它们共用行业背景。谈实际报价时对齐考核、课程支持与高峰工时。 看书面聘书时，把学年聘期、固定档级、延长工时和项目经费分列。可以逐项核查先修和专业选项核验、个案责任，以及课程地图、教研实施和评价反馈是否列入职责、评审和调薪书面条款。只收表或排课、不承担解释或复核的岗位，较难留下相当层级的交件证明。对齐同城、职等和聘期，将保底年额除以同口径有薪工时。未保证款和自付费用另算。"
      },
      {
        "id": "question-4",
        "question": "课程材料如何接收个案反馈？",
        "answer": "按权限给可共享的匿名统计或问题描述，不附个人记录。"
      },
      {
        "id": "question-5",
        "question": "系统能直接更新官方规则吗？",
        "answer": "可以提示不同版本。课程规则、变更和发布须由有权人员确认。"
      },
      {
        "id": "question-6",
        "question": "学生来问打不开的选课入口，哪个岗位留什么记录？",
        "answer": "指导岗记录学生适用的入学年份、课程和要核对的问题。教学协调侧留课程目录和系统执行规则的差异版本，提交有权确认的教学窗口。系统显示拦截时，先查是校规条件、待发布版本还是界面记录。"
      },
      {
        "id": "authorized-work-example-1",
        "question": "政策咨询和课程协调都看招生要求，会交同一种文件吗？",
        "answer": "教育指导从一个学生的选项与已有课程出发，回到当前规则、专业条件和承办人，说明哪些能确认、哪些需要正式办理。课程协调从学习标准、课程地图、师资和评估出发，检查对外信息是不是反映学校批准方案、教学人员的版本是否一致。对旧网页发现问题，可以提出修改，不当成已变更规则。个人记录的可共享范围要单独核，不能把个案材料发给只需看匿名趋势的人员。招聘同时写指导和教研时，核你负责个案、活动、材料改版还是学期实施。"
      },
      {
        "id": "authorized-work-example-2",
        "question": "怎样用一份公开材料展示学生服务和课程设计两种能力？",
        "answer": "找地方考试院的选科原表、专业或学校的公开课程资料，给出版本和适用年份。学生服务作品可说一个条件如何适用、哪项仍要问学校和谁确认例外。课程协调作品可将目标、教学活动、评估和发布字段核成一张表，标错的公开内容和授权人。涉及参与度和达标不要混分母。拿这些展示你怎样解释规则和用证据处理类似疑义，不公开学生身份。再问雇主是否能参加课程讨论或处理复核、薪资按何种职级、时间和聘期核。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "教育行业及任务参照",
        "links": [
          {
            "label": "教育指导职业任务",
            "href": "https://www.onetonline.org/link/summary/21-1012.00#Tasks",
            "note": "同语旧稿收录美国职业任务。"
          },
          {
            "label": "教学协调职业任务",
            "href": "https://www.onetonline.org/link/summary/25-9031.00#Tasks",
            "note": "同语旧稿的美国职业工作参照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年教育行业年均工资",
        "links": [
          {
            "label": "国家统计局教育业 2025 年工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇单位总体查询教育行。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆高校就业指导与教学职责原件",
        "links": [
          {
            "label": "景德镇学院就业指导服务中心岗位职责",
            "href": "https://jyw.jdzu.edu.cn/bmgk/gwzz.htm",
            "note": "中心负责就业指导服务，也承担就业指导课程和教师培训，说明本地岗位可能交叉。"
          },
          {
            "label": "烟台大学教务处教学督导与评价中心职责",
            "href": "https://jwc.ytu.edu.cn/jwcjj/gzzz.htm",
            "note": "工作职责列教学评估、指标和质量报告；这是一个机构的分工，不能直接推定有权批准个别学生事务。"
          }
        ]
      },
      {
        "id": "bjtu-two-education-desks",
        "title": "同校学生指导和教学运行招聘",
        "links": [
          {
            "label": "北京交通大学｜继续教育学院招聘启事",
            "href": "https://jgrsc.bjtu.edu.cn/xxgs/3d9e9df240564ee99985288116992894.htm",
            "note": "第二节逐项列班主任的学业指导及教务考务管理的教师培训、教学运行和质量记录。属于该校国际教育项目样本。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-instructional-coordinators",
    "locale": "en",
    "title": "Educational, Guidance, and Career Counselors and Advisors vs. Instructional Coordinator: Who helps a student choose, and who revises the course material?",
    "description": "An advisor helps a student interpret options, prerequisites and timing. An instructional coordinator checks whether teaching materials and guidance serve the curriculum across learners and classrooms. If a course prerequisite is confusing, one helps the current student and the other prepares a change for future users.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A prerequisite on a form is unclear. One student has to register today, and several classes will use the same form. The advisor helps the student check their options and deadline; the instructional coordinator prepares the materials change and sends it for review.",
      "roleA": {
        "badgeTitle": "Educational, Guidance, and Career Counselors and Advisors",
        "riasecLabel": "Holland top 3 SCE",
        "aliases": "Advising",
        "keywords": "Academic choices, planning, student support"
      },
      "roleB": {
        "badgeTitle": "Instructional Coordinator",
        "riasecLabel": "Holland top 3 SEI",
        "aliases": "Curriculum",
        "keywords": "Curriculum, staff materials and instructional evaluation"
      },
      "interviewBoundaryTitle": "Who helps a student choose, and who revises the course material?",
      "interviewBoundaryQuestions": [
        "Who can approve a prerequisite exception?",
        "Who signs off on updated curriculum guidance?",
        "How is one learner's question used without sharing private records?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SCE and SEI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "An advising recommendation versus a curriculum change",
      "summary": "The advisor identifies what wording confused a student and what official rule applies.",
      "ariaLabel": "Advising / Curriculum",
      "leftZoneTitle": "Advising",
      "leftSteps": [
        {
          "title": "Read program options",
          "detail": "Review the student's goals, completed work and official options."
        },
        {
          "title": "Explain the approved rule",
          "detail": "Explain course or career paths, deadlines and conditions."
        },
        {
          "title": "Record a plan",
          "detail": "Provide an individual plan or a referral and follow-up note."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Curriculum responds",
        "line1": "The coordinator prepares revised material with teaching staff.",
        "line2": "The program owner approves any published wording."
      },
      "lowerBridge": {
        "title": "Advising sends a pattern",
        "line1": "Return only an authorized, de-identified observation.",
        "line2": "Do not turn advice into approval to waive a prerequisite."
      },
      "rightZoneTitle": "Curriculum",
      "rightSteps": [
        {
          "title": "Check curriculum materials",
          "detail": "Review approved curriculum, course descriptions and recurring confusion."
        },
        {
          "title": "Propose an update",
          "detail": "Coordinate improvements to course or teaching material, and review evidence of use."
        },
        {
          "title": "Coordinate rollout",
          "detail": "Deliver an updated curriculum proposal, training material and implementation note."
        }
      ]
    },
    "matrix": {
      "title": "Individual education choices and institutional materials",
      "summary": "An advising recommendation versus a curriculum change\n\nEducation advisers and instructional coordinators can both see the effects of a weak course transition. An adviser may check the individual’s goals, prerequisites, milestones and the office that can authorize a change. A coordinator can compare requirements across courses, review existing material and identify a proposed revision for program review. One student’s concern can suggest a topic. It does not determine what a whole program needs or let an adviser approve a curriculum change.\n\nFor a portfolio, use two authorized or original documents. An advising note can name the goal, eligible path and what must be checked before the next conversation. A curriculum note can name the learning objective, current materials, relevant gaps and what evidence would make a change reasonable. Write both with the audience and version visible. Work with shared material when appropriate, but protect the identity and education records of the learner.\n\nAsk what part of the next decision the opening owns. Advising may include appointments, career plans, student support contacts and referrals, while instructional coordination may include curriculum mapping, staff development, resource changes and program review. A posting that says both student engagement and design can mean multiple duties. Learn whether the role is mainly a meeting or scheduling function, whether there is access to reviewed deliverables and who supports progression to fuller responsibilities.\n\nCompare actual contract months and work conditions. Advisers may spend a significant part of an assigned period on a registration or graduation cycle. Coordinators may plan for a review window, faculty input and rounds of edits. Ask what work is paid outside meeting time, how travel and training are counted and what responsibility supports a higher grade. A public system’s credential and salary schedule applies to that setting. A college or private employer may have different terms even if the titles share words.\n\nOne way to test a career change is to choose a single course with a clearly documented rule. For an advising move, explain which specifics affect one individual or potential applicant. For a curriculum move, examine where the course sits among related courses and which source suggests a broader improvement. Include a role that can approve the resulting change. A tool for routing messages or outlining lesson material can support either workflow. Its use does not transfer authority to accept learner or program decisions.\n\nTake a course transition from both perspectives. An adviser can identify the learner’s likely choices, prerequisites, application instructions and whoever must authorize a change. A coordinator can compare course sequences, prior materials, faculty concerns and the evidence to propose a revision. The two documents can refer to one shared question while their jurisdiction remains separate. A student support note should not be treated as authority to change an entire program.\n\nReview the outcome of actual work before comparing career options. Advising may give access to records on a particular learner’s progress and agreed next choices. A coordinator may need to explain how two sources establish a program issue and who can approve publication or a policy change. An entry role with only meeting notices or administrative work may support those outcomes without letting you own one. Ask who will review your first independent note.\n\nSketch a realistic paid year. Include scheduled appointment weeks, registration support, faculty training, annual review delays, the number of sites and any unpaid time between appointments. Ask about salary terms, grade criteria and training funding. A state certificate in one setting should be checked separately from job duties at another institution. The most helpful offer describes what you will prepare, who reviews it and how much work time the employer actually guarantees.",
      "roleAColumn": "Advising",
      "roleBColumn": "Curriculum",
      "expandButtonLabel": "Show 3 more: Limits, Work tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Review the student's goals, completed work and official options.",
          "roleB": "Review approved curriculum, course descriptions and recurring confusion.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Explain course or career paths, deadlines and conditions.",
          "roleB": "Coordinate improvements to course or teaching material, and review evidence of use.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "An advisor can interpret options within the assigned scope; exceptions need the proper owner.",
          "roleB": "Changes are proposed and approved under district or program rules.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Provide an individual plan or a referral and follow-up note.",
          "roleB": "Deliver an updated curriculum proposal, training material and implementation note.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Registration and student meetings shape the schedule.",
          "roleB": "Curriculum committees and teacher workdays affect timing.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work tools",
          "roleA": "Approved prerequisite list and an advising case log",
          "roleB": "Curriculum map, rubric and LMS revision history",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "Ask about the registration load and confidential records.",
          "roleB": "Review the calendar for observation, planning and committee meetings.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "An old prerequisite appears in a published course description",
      "summary": "A course page and an approved program record use different wording.",
      "triggerLabel": "Two versions: ",
      "triggerBody": "Advising finds the official course condition but the public course summary still uses a different phrase.",
      "triggerCaveat": "Use printed program documents and counts. No real student record is involved.",
      "rows": [
        {
          "stage": "Advisor note",
          "roleLabel": "Advising",
          "tone": "roleA",
          "verifiedFacts": "The approved prerequisite is available.",
          "openGaps": "The student may be looking at an older description.",
          "actionAndApproval": "Explain the rule and identify whom to ask about an exception."
        },
        {
          "stage": "Curriculum note",
          "roleLabel": "Curriculum",
          "tone": "roleB",
          "verifiedFacts": "Two different versions can be compared.",
          "openGaps": "The revised public wording is not approved.",
          "actionAndApproval": "Prepare a correction and route it to the program owner."
        }
      ],
      "recoveryAcceptanceTitle": "Check what can be adopted",
      "recoveryAcceptanceCriteria": "Distinguish advice based on the approved rule from a proposed correction to program materials.",
      "defenseLayerNote": "An advising note guides a decision. The approved curriculum record determines formal prerequisites."
    },
    "payAndCerts": {
      "title": "U.S. May 2025 wages and school-year terms",
      "summary": "The annual employment estimates overlap, and school schedules change the terms of an individual offer.",
      "salaryHeading": "May 2025 U.S. national annual medians",
      "salaryBody": "May 2025 OEWS annual medians are $64,330 for Educational, Guidance, and Career Counselors and Advisors (21-1012) and $77,440 for Instructional Coordinators (25-9031). The $13,110 difference compares national employee estimates. The advising 75th percentile, $82,870, exceeds the coordinator median. Instructional coordinators report USD 47,980, 60,780, 98,820 and 121,670 at P10, P25, P75 and P90. The advising P75 overlaps the coordinator range. Reported wages reflect straight-time pay, without benefit costs or overtime premiums. National annual wages at P10, P25, P50, P75 and P90, in that order. Educational, guidance and career counselors and advisors: $45,020, $51,270, $64,330, $82,870, $104,770.\n\nFor an offer, check contract days, registration peaks, teacher-development days and administration duties. Divide guaranteed salary by the same expected hours or service period. Self-employed earnings are outside OEWS.\n\nSchool counseling and other advising jobs may have different requirements. Check the assignment and state or district rules for both occupations. Compare five years starting with your current qualifications. Set tuition, aid, unpaid supervised hours and any paid school assignment on the same calendar. Include the advertised pay step when each route becomes available, without treating a master’s degree as an automatic pay increment.",
      "certs": [
        {
          "name": "School counselor credentials",
          "officialScope": "California PPS and the New York School Counselor certificate are examples of state-specific school counseling routes.",
          "workplaceBoundary": "Academic and career advising outside a regulated school assignment may use a different set of requirements.",
          "verificationTips": "Check the role's school assignment and applicable state rules.",
          "officialLinks": [
            {
              "label": "California PPS school counseling",
              "href": "https://www.ctc.ca.gov/credentials/leaflets/cl-606c/",
              "note": "California state route."
            },
            {
              "label": "New York School Counselor certification",
              "href": "https://www.nysed.gov/teaching-initiatives/school-counselor-certificate-and-content-specialty-test-cst-requirements",
              "note": "NYSED lists the current certificate and Content Specialty Test requirements for New York school counselors."
            }
          ]
        },
        {
          "name": "Instructional coordination assignment",
          "officialScope": "California CTC lists authorized coordinator assignments. A Texas district listing may also require a Texas teaching certificate.",
          "workplaceBoundary": "A district job example describes that job only.",
          "verificationTips": "Verify curriculum assignment, teacher or administrator credentials and schedule.",
          "officialLinks": [
            {
              "label": "California coordinator and developer assignments",
              "href": "https://www.ctc.ca.gov/employers/assignment-resources/services/admin-supervision/coordinator-and-developer/",
              "note": "California assignment rules."
            },
            {
              "label": "Montgomery ISD curriculum coordinator example",
              "href": "https://www.applitrack.com/montgomeryisd/onlineapp/1BrowseFile.aspx?id=72727",
              "note": "Texas employer example."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask about the academic calendar",
      "interviewChecklistQuestions": [
        {
          "label": "Advising",
          "question": "What are the meeting and registration peaks?"
        },
        {
          "label": "Curriculum",
          "question": "Are professional development and rollout duties on the same pay schedule?"
        }
      ]
    },
    "checklist": {
      "title": "Choose how you want to affect student decisions",
      "summary": "Compare an advising appointment with reviewing course materials for multiple classrooms.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Read program options",
          "summary": "Show a note that connects one person to a verified option.",
          "interviewQuestions": [
            "Who can approve a prerequisite exception?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Check curriculum materials",
          "summary": "Show why changed wording meets an approved objective.",
          "interviewQuestions": [
            "Who signs off on updated curriculum guidance?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Explain the approved rule",
          "summary": "Ask who covers registration peaks and follow-up.",
          "interviewQuestions": [
            "Does this role serve students in person or also maintain program materials?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Propose an update",
          "summary": "Ask how curriculum updates, training and rollout are scheduled.",
          "interviewQuestions": [
            "How many schools or programs does the role support?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "How is one learner's question used without sharing private records?"
      ],
      "crossTrackNote": "A small organization may combine duties while keeping public approval separate.",
      "offlinePrintHint": "Bring an anonymized advising map or curriculum change note."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · the prerequisite says two things",
      "summary": "Use the approved rule, earlier wording and a de-identified request total to write two separate records.",
      "publicLinks": [
        {
          "label": "Advising occupational work activities",
          "href": "https://www.onetonline.org/link/summary/21-1012.00#Tasks",
          "note": "Source for the role. Program record and count are for practice."
        }
      ],
      "factSummary": "Practice file P2. The approved course record requires one introductory course. An old public page says two. In a recorded session with 12 advising requests on the same topic, 5 asked about the discrepancy. Learner L has completed the one approved course. An authorized summary can share the de-identified request count only.\n\nThe advisor uses the approved record for current guidance but does not grant exemptions. The coordinator drafts corrected public wording and routes it to the program owner. No personal record can appear in the shared summary. The program owner handles requests for an exception as well as approval of public wording.\n\nThe mock index identifies the signed curriculum record as P2-C and the old public copy as P2-W. Use P2-C in the student-facing answer. The curriculum ticket cites both records and asks the authorized owner to confirm a correction before altering the public copy. The aggregate note may include the five version questions and twelve total requests; it must omit names, transcripts and individual advising details.\n\nKeep the student’s note separate from the anonymous publication change. The program owner handles exceptions and approves any published revision. Do not use a dashboard entry as waiver approval.",
      "taskA": {
        "title": "Advise on the prerequisite",
        "instruction": "Write the requirement, what it means for L and who handles any exception."
      },
      "taskB": {
        "title": "Propose a wording change",
        "instruction": "Calculate the share of requests about the discrepancy. Draft corrected wording, cite the two records, and name the approver and sharing limit."
      },
      "rubricTitle": "Advisor task reference",
      "rubricPassRule": "Choose one track. Meet the shared criteria and every criterion for that track.",
      "rubricItems": [
        "Both: the approved prerequisite is one course.",
        "Both: do not send an individual record.",
        "Advising: explain L's status without deciding an exemption.",
        "Curriculum: use the full count, cite P2-C and P2-W, and name the approval owner."
      ],
      "sampleAnswerA": "P2-C, the approved record, requires one introductory course. L has completed it and meets that requirement. The program owner handles exceptions. Do not send the personal record.",
      "sampleAnswerB": "5/12 requests, about 41.7%. Proposed wording: 'One introductory course is required.' Cite P2-C for the approved rule and P2-W for the old page. Share the anonymous count and proposal with the program owner for approval before editing; keep L’s record private.",
      "publicLinksHeading": "Original reference: ",
      "factSummaryHeading": "Desk exercise record: ",
      "sampleAnswerALabel": "First work sample: ",
      "sampleAnswerBLabel": "Second work sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare education roles by decisions and deliverables",
      "summary": "Pick an advising or course-development activity to compare next.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find adjacent education comparisons",
          "description": "Look at individual planning and program improvement responsibilities.",
          "purposeHint": "Check the normal scope of each opening.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a course-authority question",
          "description": "Note who can approve exceptions and revise public instructions.",
          "purposeHint": "Ask employers about actual examples.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore SCE and SEI activities",
          "description": "Compare discussing choices with organizing standards.",
          "purposeHint": "Reflect on the kind of education work you would repeat.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Consider busy academic periods",
          "description": "Think about how enrollment and curriculum changes affect the team.",
          "purposeHint": "Use the feedback to ask about workload.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Advising",
          "href": "/en/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "Curriculum",
          "href": "/en/career/jobs/instructional-coordinators"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What distinguishes educational advising and curriculum coordination?",
        "answer": "Advising helps the individual navigate approved options. Coordination improves teaching and course materials used across a program."
      },
      {
        "id": "question-2",
        "question": "Can an advisor change an official prerequisite?",
        "answer": "They can explain the approved requirement or refer a question to the proper authority. Changes require program approval."
      },
      {
        "id": "question-3",
        "question": "How do the wages compare if one school has a shorter work year?",
        "answer": "Compare guaranteed pay and contract days or actual hours. National employee medians use a different scope from a specific academic-year contract. Put academic-year pay, guaranteed hours, overtime and project funds on separate lines. For one role, check whether course and prerequisite review and responsibility for advising are credited in the written grade. For the other, ask how curriculum mapping, implementation and assessment review count. If the position amounts to collecting forms or setting schedules without review, assess what review evidence you will be able to build. Compare at the same metro and level: annualize guaranteed cash, divide by paid hours on the same basis and list contingent pay and expenses separately."
      },
      {
        "id": "question-4",
        "question": "Does an advising job always need a school counselor credential?",
        "answer": "Regulated school counseling assignments may require the state school counselor credential, such as California PPS. General academic or career advising can use employer-defined requirements."
      },
      {
        "id": "question-5",
        "question": "Can a tool update course rules?",
        "answer": "It can flag conflicting text. Staff and the program owner verify the official record and decide any change."
      },
      {
        "id": "question-6",
        "question": "What record helps when a catalog and a registration screen disagree?",
        "answer": "Save the applicable catalog year and the registration block as separate items. An advisor can explain the student’s options and who can approve an exception. A curriculum coordinator compares the published condition with the current implementation and routes a documented discrepancy to the authorized owner."
      },
      {
        "id": "authorized-work-example-1",
        "question": "What is the difference between an advising note and a curriculum map?",
        "answer": "An advisor helps a particular student identify a path, understand the current catalogue, and find the office that can make an exception or approve a change. An instructional coordinator can map standards, scope and sequence, lessons and assessment. If guidance across offices is inconsistent, the coordinator may document the discrepancy and assemble a proposed correction for the person with authority over the requirements. The advising note can retain only permitted student information; the curriculum document may use appropriately summarized patterns. Ask whether the opening serves individual and group advising, faculty and materials, or both. Check what gets approved and whose job it is to bring an issue all the way to publication."
      },
      {
        "id": "authorized-work-example-2",
        "question": "Does training in one role put you on a direct path to the other?",
        "answer": "The ability to interpret policy and support learners can transfer. For advising, demonstrate how to take a rule, check its effective catalogue or year, and explain the next step without promising an exception. For an instructional role, show how a learning objective maps to an assignment, what evidence the assessment captures and which version should be used. Use publicly available rules or invented files in a portfolio. Ask whether the employer expects the new hire to manage a college or school caseload, facilitate teacher coordination or maintain part of a curriculum system. Compare schedule, preparation and training in writing, along with which people have a say in the next revision."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Advising and curriculum occupations",
        "links": [
          {
            "label": "Advising occupational work activities",
            "href": "https://www.onetonline.org/link/summary/21-1012.00#Tasks",
            "note": "Source for the role. Program record and count are for practice."
          },
          {
            "label": "Instructional coordination work",
            "href": "https://www.onetonline.org/link/summary/25-9031.00#Tasks",
            "note": "Curriculum development and implementation tasks."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 U.S. national annual medians",
        "links": [
          {
            "label": "U.S. adviser annual median series",
            "href": "https://data.bls.gov/timeseries/OEUN000000000000021101213",
            "note": "May 2025 national wage observation for SOC 21-1012."
          },
          {
            "label": "Instructional coordinator national median",
            "href": "https://www.onetonline.org/link/localwages/25-9031.00?st=TX",
            "note": "Read the national row for May 2025."
          }
        ]
      },
      {
        "id": "oews-national-five-percentiles",
        "title": "U.S. May 2025 national wage tables",
        "links": [
          {
            "label": "Educational, guidance and career counselors and advisors national wage table",
            "href": "https://www.onetonline.org/link/localwages/21-1012.00",
            "note": "May 2025 OEWS annual 10th, 25th, 50th, 75th and 90th percentiles, at the stated scope."
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-instructional-coordinators",
    "locale": "zh-TW",
    "title": "學校生涯輔導教師與職涯顧問 vs 課程與教學統籌人員：學生選擇和課程改版各找誰",
    "description": "學校生涯輔導教師與職涯顧問協助當事人理解選課與生涯選項。課程與教學統籌人員照顧多班或全案的課程材料。當先修條件寫錯時，一端要先回覆學生，另一端要把新版送核。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "報名表的先修條件寫得不清楚，一位學生今天得選課，之後幾個班也會拿到同份表。生涯輔導人員先查學生可選的方案和期限，課程統籌人員核對哪些資料要一起修訂送審。",
      "roleA": {
        "badgeTitle": "學校生涯輔導教師與職涯顧問",
        "riasecLabel": "何倫 前三維 SCE",
        "aliases": "生涯輔導",
        "keywords": "生涯規劃、選課、個別理解"
      },
      "roleB": {
        "badgeTitle": "課程與教學統籌人員",
        "riasecLabel": "何倫 前三維 SEI",
        "aliases": "課程統籌",
        "keywords": "課程材料、教學協作與送核"
      },
      "interviewBoundaryTitle": "學生選擇和課程改版各找誰",
      "interviewBoundaryQuestions": [
        "哪類選課建議適用學校輔導身分？",
        "誰確認課程材料可以更新？",
        "學生問題如何去識別才可整理？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SCE 與 SEI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "個別輔導與課程使用",
      "summary": "以核定文件說清楚學生現在能怎麼選。",
      "ariaLabel": "生涯輔導 / 課程統籌",
      "leftZoneTitle": "生涯輔導",
      "leftSteps": [
        {
          "title": "讀學生需求",
          "detail": "讀個人目標、學習進度和可選資源。"
        },
        {
          "title": "核課規",
          "detail": "協助評估課程或職涯選項及條件。"
        },
        {
          "title": "留輔導建議",
          "detail": "交符合需求的路徑建議和追蹤記錄。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "課程端更正",
        "line1": "比對課文規則及對外頁面。",
        "line2": "由課程權責人核可後再公告。"
      },
      "lowerBridge": {
        "title": "輔導端說明",
        "line1": "可向課程端提供去識別的問題。",
        "line2": "個別紀錄留在原單位。"
      },
      "rightZoneTitle": "課程統籌",
      "rightSteps": [
        {
          "title": "查課程資料",
          "detail": "查課程內容、對外資料和教學需求。"
        },
        {
          "title": "整理更正版",
          "detail": "整理課程修訂、教師支持及應用回饋。"
        },
        {
          "title": "送權責者",
          "detail": "交課程改稿、教師使用資料和實施紀錄。"
        }
      ]
    },
    "matrix": {
      "title": "個別選擇和課程更正的工作成果",
      "summary": "個別輔導與課程使用\n\n生涯或修課輔導和課程協調可能都注意到同一個課程的銜接障礙。輔導端從個人情況出發，專注可選路徑、先修、學分、升學或求職安排。教學協調從課程及教學對象出發，看各年級順序、教案、師資支援和架構。學生的一筆狀況可作追查線索，還不能代表一整班或一個學程有問題。\n\n想把兩種能力帶進面談，可用一份可公開的課務資料，分出個人指導和課程修訂。指導頁寫目前條件，哪些還需本人或課務端回覆，下次談什麼。課程頁寫目標、版本、兩份資料中具體差異、誰讀下一版或有哪些評量缺口。若沒有公開或同意的學生資料，就用模擬的匿名記錄，不給對方實際學籍或姓名。\n\n應徵時詢問這份工作是聯繫和通知，或會看解題依據。指導職缺可能重排會議、課程導覽、升降轉介與幫學生理解選擇。協調類可能重教學材料、教師交流、學習證據及會議前審。若主要經手臨時活動、寄資料和數字報表，想更往教學或個別輔導發展要知道未來可跟哪件有導師複核的工作。\n\n比較待遇時對齊聘期、工時和工作地點，另外問活動排在校外、夜間或不同校區是否有交通、加班及支援。若工作兩邊都需要進修，查資源是否列為保障，以及哪些課程是要先自己出費。教研能否獨立交材料、學涯能否跟進建議，不見得會計在同一種職等，因此用聘書比較，而非只比總月薪。\n\n想轉學涯或教學工作，兩端可共用閱讀規章、記錄及向別人解釋的能力。從個人諮詢走到課程設計，需要學如何提出一組可以被企畫或教研小組核的證據；相反方向先學以個人需要和資料權責為限。問有沒有時間觀察一份資料怎樣回到真正決定，避免把填表順手誤解成職務能自行核准。\n\n生涯輔導的資料包括個人狀況、可選課程、學分、入學或後續聯絡；課程協調的資料包括教案、學程、評量、教育資源、師資意見與改版回覆。遇到兩邊共用一個困難要分清誰觀察、哪份材料是否可提供。個案經驗可以讓課程組開始查證，沒有足夠資料不能當成全班核過。\n\n準備職業作品時可先核文件的讀者。學涯單要讓學生及可提供服務的角色理解能做的選項和須確認時間；教學統籌要讓教師、學校及審議人看到材料之間的落差、版本及為何需要改。遇到課務審核、紀錄轉寄、照片或試卷，依適用規範，避免面試分享個資或教學內文。\n\n想在工作中取得進階經驗，要透過課程調整與個案支援各找一個回看點。只轉寄教材與通知、或只處理轉介排程，也會學行政流程，但不表示有機會獨立做課程建議或職涯分析。問雇主可有哪種正式覆核、如何保留改版紀錄，學員資料進到哪一站，確認書面權限。\n\n工作時段宜先核實校曆與班表。學涯可能配合面談、申請、就業活動和選課週；課程可能有教研、團體討論、資料修正和學校決定。照正式聘用文件核時數、假期、交通、訓練和必要工作責任。若計畫經費或兼任尚未確認續聘，就不能寫成可保證收入。\n\n要作職涯選擇，也可比較遇到同一教學修訂時誰需要做長期追查。一筆個人面談要核適用資料、聯絡及回饋，課程端要查改版有無授權、紀錄是否適用每一班及如何評量。把授權人和長短週期寫入作品，能看你較適合清楚回覆學生個別需求，還是留意跨班學習的制度。\n\n若職缺要求從學生導覽走到課程營運，請對方指出不同時段的主管和能交哪些文件。使學生取得資訊與改學校正式課程不應混在一個權限。說明哪個工作範圍有督導回饋、是否有帶領，與紙面薪資同看，可避免把未來也許能學的技能預先算進職務。\n\n有興趣由行政作業走到較專業的工作，可問導師或教研窗口會不會返還評閱結果。要從一份學生諮詢推到課程建議，先去識別、找其他依據及教學目標，不能只靠單一觀察。課程文件也要看有權覆核人與已生效日期。\n\n若改案要併入次年課程，核審議、教師通知及學生回覆用的是哪一版。",
      "roleAColumn": "生涯輔導",
      "roleBColumn": "課程統籌",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "讀個人目標、學習進度和可選資源。",
          "roleB": "查課程內容、對外資料和教學需求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "協助評估課程或職涯選項及條件。",
          "roleB": "整理課程修訂、教師支持及應用回饋。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "輔導或職涯顧問的權限按聘任及實際服務。",
          "roleB": "課程對外發布由實際權責人核定。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交符合需求的路徑建議和追蹤記錄。",
          "roleB": "交課程改稿、教師使用資料和實施紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "輔導、註冊及轉銜有不同忙段。",
          "roleB": "教學會議、開課與說明會影響時間。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "實務工具",
          "roleA": "核定課程清單與輔導紀錄",
          "roleB": "課綱、共備、評量規準和教材修訂表",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作安排",
          "roleA": "註冊與轉銜時段可能集中，先核個案保管分工。",
          "roleB": "共備、試教及評量調整的時程由團隊協調。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "學生看到的先修資料過時",
      "summary": "正式課程文件和對外網頁寫法不一樣。",
      "triggerLabel": "課規打架：",
      "triggerBody": "現行規則與網頁不符，需分別回覆與修正。",
      "triggerCaveat": "使用模擬課規與去識別化數量。",
      "rows": [
        {
          "stage": "選課輔導",
          "roleLabel": "生涯輔導",
          "tone": "roleA",
          "verifiedFacts": "正式課規已核對。",
          "openGaps": "學生引用舊頁。",
          "actionAndApproval": "先解釋能採用的先修條件。"
        },
        {
          "stage": "課程資料",
          "roleLabel": "課程統籌",
          "tone": "roleB",
          "verifiedFacts": "找到兩種版本。",
          "openGaps": "新版文案待核。",
          "actionAndApproval": "交核可人確認後更新。"
        }
      ],
      "recoveryAcceptanceTitle": "核現行版本",
      "recoveryAcceptanceCriteria": "把當下可建議的選項和仍要核可的更正分開。",
      "defenseLayerNote": "輔導建議不等於核可課程變更。"
    },
    "payAndCerts": {
      "title": "臺灣聘用條件按身分比較",
      "summary": "學校編制、教學企劃和接案需拆開。",
      "salaryHeading": "職類薪資表 3 及教育業表 17",
      "salaryBody": "臺灣勞動部職類別薪資調查表 3 與教育業表 17 未獨立列課程與教學統籌職務。現有資料也未提供可和學校生涯輔導及職涯顧問直接比較的兩職薪資。\n\n學校輔導教師待遇須依適用身分，民間顧問、課程企劃與接案用實際計薪基準比較。\n\n把固定月薪、選課輔導、課程更新、教師支援及額外工時分列。",
      "certs": [
        {
          "name": "各學段專任輔導教師資格",
          "officialScope": "學校輔導教師資格依學段。國小專任自 114 學年度起有兩項資格可擇一：具國民小學加註輔導專長教師證書，或輔導、諮商、心理相關系所組畢業（含雙主修）且具國民小學合格教師證書。國中專任自 106 學年度起，採認中等學校輔導（輔導活動）科、中等學校輔導科、國民中學綜合活動學習領域輔導活動專長、國民中學綜合活動領域輔導專長或中等學校輔導教師證書。高中專任採認中等學校輔導（輔導活動）科、中等學校輔導科、高級中等學校輔導科或中等學校輔導教師證書。",
          "workplaceBoundary": "校內課程統籌若由教師或行政兼辦，按任用條件。民間企劃職務另查雇主要求。",
          "verificationTips": "分別核教師資格、心理諮商證照及職涯輔導經驗是否為實際職缺條件。",
          "officialLinks": [
            {
              "label": "學生輔導法施行細則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070066",
              "note": "第二至第四條按國小、國中、高中列專任及兼任輔導教師的資格與進用條件。"
            },
            {
              "label": "教師待遇條例",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0150046",
              "note": "查教師待遇適用身分。"
            },
            {
              "label": "國中專任輔導教師資格 第 3 條",
              "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0070066&flno=3"
            },
            {
              "label": "高中專任輔導教師資格 第 4 條",
              "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=H0070066&flno=4"
            }
          ]
        },
        {
          "name": "輔導人員職前訓練與在職進修",
          "officialScope": "《學生輔導法》對初任輔導教師、專業輔導人員的職前訓練與學年度進修有規定。",
          "workplaceBoundary": "這些要求隨聘任身分適用。學校若另外交付課程行政，需核對聘書、授課安排及學生個案資料權限。",
          "verificationTips": "應徵時分別問職前訓練、每學年進修，以及輔導和課程工作各由哪個單位督導。",
          "officialLinks": [
            {
              "label": "教育部學生輔導法",
              "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=GL001380",
              "note": "核對輔導人員的定義、任用與訓練條文。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "按聘任身分核工作",
      "interviewChecklistQuestions": [
        {
          "label": "生涯輔導",
          "question": "註冊及選課高峰有多少支援？"
        },
        {
          "label": "課程統籌",
          "question": "改課及協助教師如何安排工時？"
        }
      ]
    },
    "checklist": {
      "title": "想協助個人或改善課程",
      "summary": "用輔導紀錄和課程改稿了解兩邊。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "讀學生需求",
          "summary": "把一項選擇的理由對到正式規定。",
          "interviewQuestions": [
            "哪類選課建議適用學校輔導身分？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "查課程資料",
          "summary": "解釋一處課程資訊怎麼改才符合已核定規則。",
          "interviewQuestions": [
            "誰確認課程材料可以更新？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核課規",
          "summary": "問輔導排程、督導和轉介制度。",
          "interviewQuestions": [
            "職務以個別引導或團體活動為主？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "整理更正版",
          "summary": "核課程開發、內容維護與教師支援工時。",
          "interviewQuestions": [
            "同時要統籌幾份課程？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "學生問題如何去識別才可整理？"
      ],
      "crossTrackNote": "兼課務時分清學生資料與公開更新權。",
      "offlinePrintHint": "帶去識別的選課流程或課程說明紀錄。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 同一門課的先修條件",
      "summary": "看模擬核定資料、舊網頁及匿名次數。",
      "publicLinks": [
        {
          "label": "陽明交通大學｜衝堂修課申請表",
          "href": "https://www.nycu.edu.tw/userfiles/aach/files/20231011094712155.pdf",
          "note": "表內分課程、教師意見與辦理欄，題內規則按紙面資料。"
        }
      ],
      "factSummary": "模擬 P2。核定要求一門入門課，舊頁寫兩門。同一議題的 12 次諮詢有 5 次問版本。學生 L 已修完這一門。共享資料僅可包含匿名次數。\n\n輔導端解釋條件，無權核准豁免。統籌端擬更正，課程權責人核可。不得轉交個別紀錄。 先修例外由課程權責人受理。\n\n模擬索引分核定課程紀錄 P2-C 及舊公開頁 P2-W。P2-C 由課程權責人核定一門入門課；P2-W 仍未收到更正文件。學員回條用當前條件，畫面提示不是豁免。統籌件可以列同題十二次諮詢中五次問到版次差異，不含姓名、成績或個案建議。更正文案須經課程權責人核可，送交還不等於已核定或更新公開頁。\n\n個案回條只記學生已修的科目與現行先修規定，若需例外另交課程負責人。公開摘要只列匿名的主題數及舊頁待更正，保留目前頁面版本，不附姓名、課程記錄或私下建議。送出更正提案之後也須等課程端確認才能修改公告。\n\n課程負責人尚未核准新頁，公開內容照現況列待更正。個案回條只讓具權責者查收。",
      "taskA": {
        "title": "寫個別選課說明",
        "instruction": "寫 L 對這項條件是否已符合及可找的例外窗口。"
      },
      "taskB": {
        "title": "寫課程頁更正",
        "instruction": "算問題所占比例，提正確文字與核可、共享範圍。"
      },
      "rubricTitle": "輔導職務參考",
      "rubricPassRule": "任選一軌，完成共用項及所選軌的所有評分項目。",
      "rubricItems": [
        "共同：依一門入門課。",
        "共同：不分享個別紀錄。",
        "輔導端：不替人核定豁免。",
        "課程端：算比率並寫核可人。"
      ],
      "sampleAnswerA": "L 已完成核定的一門入門課，符合該先修要求。若需例外，交課程權責人，個別紀錄留在原處。",
      "sampleAnswerB": "5/12 約 41.7%。更正為需要一門入門課。只給匿名次數與改稿給權責人核可。",
      "publicLinksHeading": "工作原始資料：",
      "factSummaryHeading": "紙上題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "找兩種教育分工的鄰近職務",
      "summary": "用選課建議與課程資料來比較。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "查其他教育或課務工作",
          "description": "區分個別輔導、教師支援與教材開發。",
          "purposeHint": "問實際產出。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一則先修條件提問",
          "description": "記哪些是個別建議、哪些要正式核定。",
          "purposeHint": "面談時核權責。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "體驗 SCE 與 SEI 活動",
          "description": "試一份個人選擇及一條課程更正。",
          "purposeHint": "用來看日常偏好。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "觀察開課前怎麼協作",
          "description": "想想師生要收到什麼資訊。",
          "purposeHint": "看自己想怎麼支援。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "生涯輔導",
          "href": "/zh-TW/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "課程統籌",
          "href": "/zh-TW/career/jobs/instructional-coordinators"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "學校生涯輔導與課程統籌差在哪？",
        "answer": "輔導協助個人理解學業與職涯選擇，課程統籌處理課程材料和實施的一致性。"
      },
      {
        "id": "question-2",
        "question": "輔導老師可以修改正式課程條件嗎？",
        "answer": "可以解釋和回報矛盾，核可更動要由有權者處理。"
      },
      {
        "id": "question-3",
        "question": "怎麼比較學校和民間教育職缺？",
        "answer": "分清聘任與接案、實際服務對象及工作時段，以同一期間列固定與額外給付。 把學年聘期、職等、加班及計畫費分開。依兩個職務實際責任，核對先修與升學資料核對及個案責任、課程架構、教研推動與評量複核是否進職等及調薪條件。只收表或排課、未負責說明和複核的工作較難留下獨立負責成果。以同縣市同職等的保證年額對照有薪時數，另列自付支出與達標才發的給付。"
      },
      {
        "id": "question-4",
        "question": "學生的問題可轉給課程端嗎？",
        "answer": "可以依同意及權限提供必要的去識別摘要，個別紀錄按適用規定保管。"
      },
      {
        "id": "question-5",
        "question": "工具能判斷應以哪個版本為準嗎？",
        "answer": "工具可示警文字不同。正式效力和是否更新仍需課程權責人核對。"
      },
      {
        "id": "question-6",
        "question": "看到系統暫時開放加選，就符合先修條件嗎？",
        "answer": "不一定。中正大學選課系統的說明有暫時允許加選、再按時程篩選先修的例子。輔導端先說明畫面顯示與篩選結論的差別，課程端核選課規則版本和生效時點，再由校方權責窗口處理。"
      },
      {
        "id": "authorized-work-example-1",
        "question": "學生輔導與課程協調發現同一處規定不一致，會怎麼分工？",
        "answer": "學生輔導要看個別學生目前修課、可用路徑與承辦窗口，確認公開資訊用到哪個版本。課程工作要檢查課綱、課程計畫、共備、教案和評量能否對上，必要時整理改版項送課程權責人。把舊網頁和核定課程分開，對學生回覆所查到的現行資料，向課程端則提供可分享的摘要，不帶個案姓名。面談可問你最初會獨立主責升學資訊、個別輔導還是教學支援，是否能參加討論及覆核，該用哪一份流程處理例外。"
      },
      {
        "id": "authorized-work-example-2",
        "question": "將教務和教研工作放在一起比，先看什麼交件？",
        "answer": "教務協作或輔導可展示把公告改寫成學生看得懂的條件，列可處理與待查事項。課程端可展示一份客觀的對應，從課綱或課程計畫找到學習活動、評量和重用條件，保留已核版本及審議人。涉及評量紀錄的資料要查權限，用公開或紙上示例替代個別學生檔。工作待遇另按正式任用或委託、學年聘期、授課或會議時段、備課、訓練與變動薪酬比較。先找到你想獨立負責的工作文件，才能知道該補課程設計、制度解釋、評量或溝通。"
      }
    ],
    "sourceGroups": [
      {
        "id": "school-counselling-curriculum-record",
        "title": "同校生涯輔導與課程審議原件",
        "links": [
          {
            "label": "臺北市立成淵高中｜113 學年度期初課發會議資料",
            "href": "https://www.cyhs.tp.edu.tw/uploads/1730170842269m97JGqEu.pdf",
            "note": "「行政組織與運作」列輔導、教學及課發會任務。這是單一學校的組織實例，實際任用與個案資料權限另核。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "臺灣輔導與教學統籌資料",
        "links": [
          {
            "label": "學校生涯與教育輔導活動",
            "href": "https://www.onetonline.org/link/summary/21-1012.00#Tasks",
            "note": "同語舊稿的美國職務參照，以下是模擬資料。"
          },
          {
            "label": "課程與教學統籌職務活動",
            "href": "https://www.onetonline.org/link/summary/25-9031.00#Tasks",
            "note": "同語舊稿的美國職務參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "職類薪資表 3 及教育業表 17",
        "links": [
          {
            "label": "勞動部工業及服務業表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "全時受僱職類總表。"
          },
          {
            "label": "勞動部教育業表 17",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435017.ods",
            "note": "同調查的教育業背景。"
          }
        ]
      },
      {
        "id": "documented-software-workflow",
        "title": "系統流程原件",
        "links": [
          {
            "label": "國立中正大學",
            "href": "https://kiki.ccu.edu.tw/~ccmisp05/online_help.html"
          }
        ]
      }
    ]
  },
  {
    "pairId": "materials-scientists-vs-physicists",
    "locale": "zh",
    "title": "材料科学研究人员 vs 物理学家：测试差异多大，才能拿来选材料？",
    "description": "材料科学研究人员用配方、工艺和结构理解材料性能。物理学家从可检验的模型出发解释实验或观测。一组材料数据可以进入两种报告：一份说明样品性能，一份核对模型适用条件。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同批两组材料在同一测试中升温不同，一份报告要比较样品，另一份要判断模型预期是否成立。材料科学研究人员核配方、结构和实测表现；物理学家查预期所需的条件以及本次能验证到哪里。",
      "roleA": {
        "badgeTitle": "材料科学研究人员",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "材料侧",
        "keywords": "材料组成、结构、表征"
      },
      "roleB": {
        "badgeTitle": "物理学家",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "物理侧",
        "keywords": "理论模型、观测、分析"
      },
      "interviewBoundaryTitle": "按要解决的研究问题选",
      "interviewBoundaryQuestions": [
        "岗位要承担哪些表征或材料体系？",
        "研究偏理论、数据还是观测？",
        "谁决定一项结果可作为选材依据？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IRC 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "样品表征和物理解释",
      "summary": "先确定样品历史、测量及研究范围。",
      "ariaLabel": "材料侧 / 物理侧",
      "leftZoneTitle": "材料侧",
      "leftSteps": [
        {
          "title": "查样品",
          "detail": "查样品来源、处理与性能问题。"
        },
        {
          "title": "核材料性能",
          "detail": "表征性能，分析结构及历史对性能的关系。"
        },
        {
          "title": "报范围",
          "detail": "交样品状态、性能表及结论边界。"
        }
      ],
      "centerZoneTitle": "两条线",
      "upperBridge": {
        "title": "模型结论回课题组",
        "line1": "物理侧写预测及尚不能解释的差。",
        "line2": "课题负责人决定是否需要补证或建议应用。"
      },
      "lowerBridge": {
        "title": "材料数据交模型",
        "line1": "材料侧交状态和条件。",
        "line2": "模型侧查条件能否适用。"
      },
      "rightZoneTitle": "物理侧",
      "rightSteps": [
        {
          "title": "记假设",
          "detail": "先写预测及适用条件。"
        },
        {
          "title": "读测量",
          "detail": "对比观测与模型，整理误差和解释范围。"
        },
        {
          "title": "说明能否验证",
          "detail": "交模型和观测证据、限制及进一步问题。"
        }
      ]
    },
    "matrix": {
      "title": "面对同一观测时要证明什么",
      "summary": "样品表征和物理解释\n\n材料科学和物理学从同一组测量可以提出两种问题。材料侧想知道组成、制造过程和使用条件怎样关联到性能；物理方向想知道模型适用到哪里、读数是否与预期相符、还缺哪些能区分解释的证据。两侧都写测量与变化，但研究结果是否可以支持产品选择，或者能否用于更通用的理论说明，要分别找适用范围和复核人。\n\n面谈样本可用一张纸面测量表或公开论文图。材料侧列具体样件、配方或工艺版本（如适用）、性能指标和已知限制；物理侧列模型条件、单位、仪器记录、基准与异常。表头不足以证明跨条件可比，交稿注明还要谁查重复、误差或条件，不能直接从一条变化推论永久失效或理论已经得到证明。\n\n岗位可能在高校、实验室、承包方或工业团队，实际产出可能是验证报告、材料选型建议、测量记录、程序说明或论文与演示。问从试制、计量到项目审核能接触几次，将要在什么资质和授权下工作。不披露专有样品及设备计划，作品以允许公开的资料或模拟件展示如何找问题和完成交接。\n\n两个岗位都可能涉及数据、仪器与研究进展，但项目期限和团队角色决定投入。拿固定保证薪、合同或经费期限、训练、外部测量及班次放在同一时期，一家制造企业的项目职位和一个研究经费聘任不能按表面工资比。让对方说明能承担何种检验或研究材料，以及转岗要补现场质量体系或统计方法。\n\n移动方向时拆开技能。材料侧转物理可带仪器误差、条件控制与批间比较，但要补理论假设和一般适用性的说明；物理端转材料可带建模与量测，需把发现落成样件、工艺和性能的工作指标。两种作品都要不超授权范围，用一套相同指标解释不同读者为何要复核。\n\n有些实验记录可以给两个团队用，但结论不同。若不同批次样品的读数变化，材料端需要带上原料、拉伸或热性能等被核项目的历史、试验前提和预期用途，物理端可能研究量测和模型条件。两个报告都写可重复性、单位和哪些影响仍难区分；产品审批、研究结论和试验记录不是一项权限。\n\n职位被称作研究员时，核工作是选择适用材料、处理数据与测试记录，还是主导假设、实验设计及模型比较。只负责保管样件和登记结果也可能在流程中很重要，却看不到对象选择、问题追查和批准责任。参加一个完整的复核项目有助于知道训练方向，最好查真实记录体系和项目交付条件。\n\n把未来想练的技能和现在可提供的样本对齐。如果要转材料，可展示如何说出真实使用条件和比较项目；如果要转物理，可展示怎样从误差、单位和数据来源说限制。遇见公开实验材料只作数据阅读，不擅自修改装置。两组书面样本各注明最后谁可批准使用，不要用一条测值代替系统或规模化评价。\n\n核报酬时可向实际单位问保障和项目里程碑，分别查科研聘任、工程安排、夜间测时、外部设备申请及必须自付的课程开销。一项兼职或合同的报价若包含论文、样件结果、图稿和会议，有哪些必须投入工时也写明。没有同市场同口径数据，就使用已承诺数值、经常的排班和一次特殊任务分开作报价比较。\n\n看一个完整记录，从样件识别、数值单位到最后负责人读到的报告，区分哪些只是材料选择因素、哪些能用于物理假设。面谈请教能否看到这样的复核，判断新岗位是否会逐步累积独立读证和写结论的能力。\n\n材料工作要让用途、批次和试验条件一起进入判断。单次观测可以说明哪份样品在何种条件下呈现怎样的性质；要转成选材，仍要核不同时点或批次能否重复、是否满足应用条件及谁批准。物理研究会进一步追问差异来自什么机制、能否通过假设和观测量联系起来，及需哪些证据才能排除竞争解释。一个方法能核某段条件下的读数，并不等于模型被验证。看招聘时问第一份工作是维护材料清单、设计模拟、处理结果还是形成选用建议，及能由哪个项目负责人和同行复核。\n\n两条路线有真实交叉。沈阳材料科学国家研究中心把计算设计、制备和性能评价放在同一研发链，物理研究所凝聚态理论和材料计算研究室则可把材料现象当作物理问题来建模。看一份岗位说明时，先查主要交件是特定材料和用途下的实测性能，还是要说明模型、假设与何种观测支持判断。不要凭院系名预判每天做哪一类工作。",
      "roleAColumn": "材料侧",
      "roleBColumn": "物理侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起点",
          "roleA": "查样品来源、处理与性能问题。",
          "roleB": "先写预测及适用条件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "表征性能，分析结构及历史对性能的关系。",
          "roleB": "对比观测与模型，整理误差和解释范围。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权责",
          "roleA": "按授权操作和审核，签发另看制度。",
          "roleB": "持续区分假设与测量、有证与待核。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "交样品状态、性能表及结论边界。",
          "roleB": "交模型和观测证据、限制及进一步问题。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "仪器排期、样品准备及项目进度会影响工时。",
          "roleB": "计算、仪器使用与审稿走不同排程。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "常用工作材料",
          "roleA": "测试报告、样品追溯与失效分析记录",
          "roleB": "模型假设、仪器记录和不确定度说明",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "实际工作环境",
          "roleA": "产业测试会遇到选材交付和外部委托。",
          "roleB": "研究计划需核仪器资源与成果复审时程。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "两个值可比较，制样条件尚未证实",
      "summary": "两个样品数值不同，模型需要一项没记录的制样条件。",
      "triggerLabel": "条件未录：",
      "triggerBody": "材料侧可报告数值差，模型侧仍要核假设。",
      "triggerCaveat": "只读模拟数据，不进实验室、不提供工艺。",
      "rows": [
        {
          "stage": "材料记录",
          "roleLabel": "材料侧",
          "tone": "roleA",
          "verifiedFacts": "两值的单位及测试条件相同。",
          "openGaps": "制样历史未核一致。",
          "actionAndApproval": "交描述差值及缺项。"
        },
        {
          "stage": "模型记录",
          "roleLabel": "物理侧",
          "tone": "roleB",
          "verifiedFacts": "模型只预言特定条件下的数值。",
          "openGaps": "样品条件不完整。",
          "actionAndApproval": "保留模型是否成立待核。"
        }
      ],
      "recoveryAcceptanceTitle": "留可复查结论",
      "recoveryAcceptanceCriteria": "说明可比的数字、缺的条件和有权复核者。",
      "defenseLayerNote": "得到差值与证明物理解释是两件事。"
    },
    "payAndCerts": {
      "title": "科研服务行业与实际研究聘用",
      "summary": "两岗共用行业参考，不能算职业差。",
      "salaryHeading": "2025 年科学研究和技术服务业",
      "salaryBody": "国家统计局中国大陆 2025 年科学研究和技术服务业年平均工资为城镇非私营单位人民币 182,064 元、城镇私营 83,560 元。\n\n两岗可共同参考各自雇主匹配的行业及单位性质。\n\n按实际聘约比固定薪酬、项目奖金、仪器外业、测试周期、经费保障和聘期。",
      "certs": [
        {
          "name": "材料科学与工程研究生培养入口",
          "officialScope": "教育部研究生教育目录将材料科学与工程列为 0805，允许授工学或理学学位。",
          "workplaceBoundary": "目录说明培养及学位类别。入职时另看材料验证、工艺、表征或研发项目实际要求的专业轨道。",
          "verificationTips": "准备报告说明样品批次、对照条件、仪器方法和结果适用范围，问用人单位看重哪类研究训练。",
          "officialLinks": [
            {
              "label": "教育部研究生教育学科专业目录",
              "href": "https://fx.xwapp.moe.gov.cn/article/202209/63214de5f858056a22552341.html",
              "note": "查 0805 材料科学与工程。"
            }
          ]
        },
        {
          "name": "物理学研究训练与岗位范围",
          "officialScope": "教育部研究生目录将物理学列为 0702。中科院物理所的凝聚态理论和材料计算研究室展示交叉研究的一个方向。",
          "workplaceBoundary": "物理学训练的入口是专业学习和项目经历。院所和企业分别按招聘岗位确定模型推导、计算或仪器观察要求。",
          "verificationTips": "问拟加入的团队如何分配理论、实验和数据复核，提交能说明个人贡献的研究材料。",
          "officialLinks": [
            {
              "label": "中国科学院物理研究所凝聚态理论和材料计算研究室",
              "href": "https://www.iop.cas.cn/jgsz/kyxt/njtll/",
              "note": "见研究方向和团队职责线索。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "核科研岗位条件",
      "interviewChecklistQuestions": [
        {
          "label": "材料侧",
          "question": "仪器排期和换样加班怎么计？"
        },
        {
          "label": "物理侧",
          "question": "聘期、项目和现有经费怎么约定？"
        }
      ]
    },
    "checklist": {
      "title": "选更想承担的研究成果",
      "summary": "对照表征报告和模型复核说明两类工作。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "查样品",
          "summary": "能把样品史和可用结论对起来。",
          "interviewQuestions": [
            "岗位要承担哪些表征或材料体系？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "记假设",
          "summary": "说明一项缺测如何影响模型可检验性。",
          "interviewQuestions": [
            "研究偏理论、数据还是观测？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "核材料性能",
          "summary": "问样品来源、仪器使用及数据谁复核。",
          "interviewQuestions": [
            "样品制备和测量是本组都做吗？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "读测量",
          "summary": "问计算、实验和发表的安排。",
          "interviewQuestions": [
            "计算资源和报告评审怎么排？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "谁决定一项结果可作为选材依据？"
      ],
      "crossTrackNote": "交叉合作时，查谁确认结果可外推。",
      "offlinePrintHint": "用去标识的样品表或模型图演示。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面试做 · 两个观测值能说明多少",
      "summary": "只用虚拟样品表和预测条件。纸面报告使用材料传热比选的既有记录，不复做试验。",
      "publicLinks": [
        {
          "label": "材料科学职业任务",
          "href": "https://www.onetonline.org/link/summary/19-2032.00#Tasks",
          "note": "同语旧稿所列美国任务参照。"
        },
        {
          "label": "浙江省工程质量检测报告示例",
          "href": "https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3162/site/attach/0/21c6d07177ec4c5990c03604c4e0a5f1.pdf",
          "note": "查供暖通风空调系统用绝热材料检测报告的样品和检测项目栏，M8 温升为虚拟记录。"
        }
      ],
      "factSummary": "模拟 M8，同一次观测中两个样品 A、B 的相对各自基线的温升为 48、52 摄氏度。模型在制样历史等同假设下预测温升差 5 摄氏度，表中未证明制样历史相同。课题负责人核应用建议。\n\n观测差用 B 减 A。材料侧报描述结果，物理侧核上述假设，不提出实际应用决定。\n\n这是一份隔热材料的模拟初筛报告 M8-R2。检验收件表记录了两个样品的读数，并确认抄录无误、使用同一响应刻度。随件目录列出报告封面、观察记录、数据汇总和模型备注，没有制备卡、制备日期或负责人签认。简报只在项目组内部流转。若你走材料筛选线，交件的读者是要确定下一轮验证的负责人；用三列分别写记录所见、还缺哪份材料、哪个岗位决定是否提请选材。若走物理模型线，读者是另一位要复核假设的人；先写模型比较成立的条件，再写在当前资料下能做的数值对照。不要把缺失档案当成两样品相同的证据。无需解释仪器设置或重新做任何试验。",
      "taskA": {
        "title": "交样品数值比较",
        "instruction": "写观察差、缺证和应用决策人。"
      },
      "taskB": {
        "title": "交模型证据判断",
        "instruction": "比较观察与模型数字，说明结论边界。"
      },
      "rubricTitle": "材料任务参考",
      "rubricPassRule": "任选一轨，核对共用缺件项及该轨的判断和交件。",
      "rubricItems": [
        "共同：指出制样历史缺证。",
        "材料：差值与建议决定人。",
        "物理：算条件预测差异。",
        "物理：不从表中确认模型。"
      ],
      "sampleAnswerA": "M8-R2 记 A 温升 48 摄氏度、B 温升 52 摄氏度，B 多升 4 摄氏度。这里只能交样品读数差。制备卡和制备日期均缺，无法确认制备过程一致。请记录缺件，交课题负责人决定是否补证或进行后续选材评估。",
      "sampleAnswerB": "本表观察差 4 摄氏度，模型在制备可比时预计温升差 5 摄氏度，两者相差 1 摄氏度。制备记录缺失，无法确认适用条件，所以不能把差 1 判为模型通过或未通过。需要回查两份制备卡及日期。",
      "publicLinksHeading": "工作原证：",
      "factSummaryHeading": "离线题面：",
      "sampleAnswerALabel": "甲线样答：",
      "sampleAnswerBLabel": "乙线样答：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "沿研究问题找相近岗位",
      "summary": "先挑表征、计算或观测的成果。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "比较邻近理工岗位",
          "description": "查实验、建模和材料评估分工。",
          "purposeHint": "问清主交付。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "存一条条件核查问题",
          "description": "记下缺证时谁可确认结论。",
          "purposeHint": "就具体研究场景问。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德兴趣",
          "tone": "roleA",
          "title": "用 IRC 比两种任务",
          "description": "做一次样品表解释和一次假设核对。",
          "purposeHint": "据兴趣选择下一步。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "回看科研不确定性沟通",
          "description": "想想如何告诉合作者尚不能说什么。",
          "purposeHint": "用结果问核查方式。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看档案",
      "profileLinks": [
        {
          "label": "材料侧",
          "href": "/zh/career/jobs/materials-scientists"
        },
        {
          "label": "物理侧",
          "href": "/zh/career/jobs/physicists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "材料科学和物理工作的区别是什么？",
        "answer": "材料科学用成分、工艺、结构解释性能。物理工作可验证模型或解释变化。"
      },
      {
        "id": "question-2",
        "question": "两类研究会合作吗？",
        "answer": "会。材料团队交样品和测量，物理团队可能用它检验预测，最后按研究分工复核。"
      },
      {
        "id": "question-3",
        "question": "行业工资能直接比较两岗吗？",
        "answer": "用相同城市和职级先比较固定工资、书面绩效、项目补贴和合同期限；把未承诺的奖励另列。材料岗定级可核独立负责选材验证、供应商数据或项目报告的范围，物理岗则关注模型、数据质量和可复现成果是否计入考核。如果职位长期只要求转录读数、维护表格，又没有分析和复核机会，留意升档证据够不够。把保证发放的月薪和月数折成年额，再单列加班、出差与项目津贴。行业均值不代表两岗各自的工资。"
      },
      {
        "id": "question-4",
        "question": "实验室认可会授权个人签报告吗？",
        "answer": "认可范围在机构层面。操作、数据审核及签字仍要查具体授权。"
      },
      {
        "id": "question-5",
        "question": "工具能解释性能差别的原因吗？",
        "answer": "工具可汇总数据和列假设。还需要审核证据能不能支撑具体解释。"
      },
      {
        "id": "question-6",
        "question": "分析工具能自行作选材或研究判断吗？",
        "answer": "计算工具可复现数值，负责人仍要检查试样是否可比、模型假设和授权范围。"
      },
      {
        "id": "follow-the-work-2",
        "question": "怎样为应用和物理研究各做一份作品？",
        "answer": "用公开报告和自行整理的教学例子，不使用生产参数或保密工艺。材料侧在样品卡上列批次、处理史、测量条件、结果和应用问号，把不确定留给下一轮验证。物理侧列模型、输入条件、预测与实测的比较，以及什么观察会改变你的结论；最后说明哪个因素在题面内没受控制。认清温度、温升、热阻及热导率各用什么单位，不只看数字大小。面谈时先核成果被谁使用，是研发、客户、质量团队或学术同行。若职位名称写科研，真正在岗也可能承担质量支持、报告审查和条件确认。"
      },
      {
        "id": "follow-the-work-3",
        "question": "怎么核两类研究岗位的入行代价？",
        "answer": "两岗可以共享实验记录、误差和书面报告，但材料研发还要学选材目标、检验标准、批次变动和项目责任；物理研究还要学适用的模型、研究设计或数值方法。匹配当前职缺时查学位、行业经验与作品到底需哪一项。对相同工资要核正式雇用与固定研究期，以及设备、领域会议和发表的安排。项目聘用的待遇只按有保证的期限，不把续约当确定。问可参与一次数据复核或材料评估的时间。如果偏好长期机制研究，核团队有没有让你设计比较和解释误差，而不是长期只登记读数。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "科研行业与两岗任务",
        "links": [
          {
            "label": "材料科学职业任务",
            "href": "https://www.onetonline.org/link/summary/19-2032.00#Tasks",
            "note": "同语旧稿所列美国任务参照。"
          },
          {
            "label": "物理学家职业任务",
            "href": "https://www.onetonline.org/link/summary/19-2012.00#Tasks",
            "note": "同语旧稿收录模型与观测工作参照。"
          },
          {
            "label": "检测实验室能力认可标准",
            "href": "https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=4B62BB2C0A67DCEAB975CF9A012FCA49",
            "note": "看实验室及认可范围，再核单位授权。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 年科学研究和技术服务业",
        "links": [
          {
            "label": "国家统计局 2025 年科研技术服务业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按不同城镇单位总体核行业行。"
          }
        ]
      },
      {
        "id": "cn-occupational-primary",
        "title": "材料研究与物理研究的本地工作出处",
        "links": [
          {
            "label": "中国科学院金属研究所：沈阳材料科学国家研究中心",
            "href": "https://imr.cas.cn/jgsz/synl/",
            "note": "公开研究方向与计算、制备、性能评价、应用之间的联系。"
          },
          {
            "label": "中国科学院物理研究所：凝聚态理论和材料计算研究室",
            "href": "https://www.iop.cas.cn/jgsz/kyxt/njtll/",
            "note": "凝聚态领域基础理论研究的实际机构方向。"
          },
          {
            "label": "中国科学院物理研究所：光物理实验室",
            "href": "https://www.iop.cas.cn/jgsz/kyxt/gxwl/",
            "note": "物理机制与材料在光学领域的应用基础研究交叉。"
          }
        ]
      },
      {
        "id": "local-employer-role-evidence",
        "title": "大陆研究机构岗位对照",
        "links": [
          {
            "label": "中科院福建物构所科研岗位公告",
            "href": "https://fjirsm.cas.cn/rczp/202611/t20261102_8301991.html",
            "note": "区分前沿研究、技术集成和工程示范。"
          },
          {
            "label": "中科院物理所凝聚态物质科学数据中心招聘",
            "href": "https://iop.cas.cn/zszp/zp/202602/t20260202_8122230.html",
            "note": "该团队并列材料与凝聚态物理方向。应聘前看研究任务，而非仅凭学位名称猜学科边界。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "materials-scientists-vs-physicists",
    "locale": "en",
    "title": "Materials Scientists vs. Physicists: When is a test result ready to guide material selection?",
    "description": "A materials scientist connects composition, processing, structure and measured performance. A physicist builds or tests a model of a phenomenon. When the same observation reaches both desks, one may use it to compare samples, while the other asks whether it supports a prediction under stated assumptions.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Two material samples heat up differently in one test. One report must compare the samples; another must say what the measurements can test about a model. The materials scientist traces composition and performance. The physicist checks the conditions a prediction requires.",
      "roleA": {
        "badgeTitle": "Materials Scientist",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Materials",
        "keywords": "Sample structure, properties and application"
      },
      "roleB": {
        "badgeTitle": "Physicists",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Physics",
        "keywords": "Theoretical models, measurement, observed effects"
      },
      "interviewBoundaryTitle": "Ask whether the result must select a material or test an explanation",
      "interviewBoundaryQuestions": [
        "Which methods and material systems matter in the job?",
        "What models, measurements or analytical results will I own?",
        "Who approves a claim for use outside the study?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IRC and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Characterization and a model prediction",
      "summary": "Sample history and measured conditions allow a physicist to assess whether a prediction is appropriate.",
      "ariaLabel": "Materials / Physics",
      "leftZoneTitle": "Materials",
      "leftSteps": [
        {
          "title": "Check sample history",
          "detail": "Read sample history and agreed performance question."
        },
        {
          "title": "Compare properties",
          "detail": "Compare material properties under a documented test and interpret structure and processing effects."
        },
        {
          "title": "Report conditions",
          "detail": "Deliver a characterization report, uncertainties and sample traceability."
        }
      ],
      "centerZoneTitle": "Tracks",
      "upperBridge": {
        "title": "Prediction back to study",
        "line1": "The physicist reports what the model assumes and the range it covers.",
        "line2": "The study lead decides how much evidence is needed before recommending a material change."
      },
      "lowerBridge": {
        "title": "Characterization to model",
        "line1": "Send measured units, sample IDs and test limitations.",
        "line2": "Keep an uncontrolled factor unresolved."
      },
      "rightZoneTitle": "Physics",
      "rightSteps": [
        {
          "title": "State a model",
          "detail": "Start from a hypothesis or physical relation and a stated range."
        },
        {
          "title": "Check observations",
          "detail": "Compare observations with predictions and explain unresolved differences."
        },
        {
          "title": "Report limits",
          "detail": "Deliver a model report, observed comparison and uncertainty notes."
        }
      ]
    },
    "matrix": {
      "title": "Difference in question, method and evidence",
      "summary": "Characterization and a model prediction\n\nOne measurement can raise a materials question and a physics question. A materials scientist might check how an authorized sample, composition or process affects the reported behavior and whether a proposed material suits an application. A physicist may examine the model, measurement conditions and whether an effect persists under relevant comparisons. When making career decisions, identify what the employer wants confirmed and which evidence can support that scope. A single data point cannot establish a general mechanism or fitness for production.\n\nA paper sample can start with a public plot, a version of a work record or a small invented data set. The materials note can name the specimen and intended property, list the reviewed evidence and make clear what qualification is still missing. The physics note can specify conditions, units, a reference and what would help decide between explanations. Distinguish someone who designs a scientific check from a person who authorizes a commercial material choice. Employers, labs and project reviewers can assign those duties differently.\n\nCompare where you will spend your time. A materials role can include selecting candidate materials, documenting a process and coordinating someone else’s testing. A physics role can include models, observations, instrumentation and reporting methods. Some jobs focus on a single measurement or supporting record. Ask whether the job offers review of the conditions, evidence and final interpretation. A routine logging assignment can build reliability skills while providing little exposure to independent decisions.\n\nA move between careers can begin with a shared capability, such as using careful units and version references or explaining uncertainty to a reviewer. A material project may ask you to go from measurement to a choice about a product and record which criteria actually apply. Work focused on physics may require defending the model assumptions and stating what is still unexplained. A simulation, tool or plotting routine can organize results without assigning ownership of the conclusion.\n\nUse a single timeline to compare opportunities. Identify salary and guaranteed term, available time with a supervisor, paid access to necessary training, field or laboratory shifts and what happens if project funding changes. Check whether a title comes with responsibility for a verified result or contributes one part for others to sign off. Wage distributions at the published occupation scope do not explain an individual’s raise or whether a particular appointment is renewable.\n\nAsk which decision comes after the measurements. A materials project may need a process or property comparison for an engineering reviewer. A physics project may need a defensible statement about the measurement conditions or model. Use an existing public graph or a made-up sample, keep units and specimen history, and identify what needs a second review. The study team’s interpretation is distinct from approval to use a result to change a product.\n\nWhen comparing research or manufacturing offers, identify fixed pay, project funding and expected dates, along with travel, measurement windows and training. Ask what your first deliverable will be and who reviews the conclusion, especially if a posting mainly lists sample setup and result transcription. A longer or higher-paying assignment has different career value if it includes a role in deciding what the results can support.\n\nStart with the intended use, sample identity and the conditions under which a value was obtained. A materials scientist may compare candidates, characterize variability and give a review team a reason to keep, retest or reject one option. A physicist may focus on which model explains the observation and how alternate explanations could be distinguished. National Institute of Standards and Technology reference material documents illustrate why reported measurements specify conditions and uncertainty. One documented value from one sample does not itself establish performance for a different material or setting. In a job description, ask whether you will maintain measurements, explain findings, develop a model, or recommend material use under known constraints.\n\nCompare both roles using an approved sample history and the intended reader of the measurement note.",
      "roleAColumn": "Materials",
      "roleBColumn": "Physics",
      "expandButtonLabel": "Show 3 more: Limits, Work tools, Work setting",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Inputs",
          "roleA": "Read sample history and agreed performance question.",
          "roleB": "Start from a hypothesis or physical relation and a stated range.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Work",
          "roleA": "Compare material properties under a documented test and interpret structure and processing effects.",
          "roleB": "Compare observations with predictions and explain unresolved differences.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Use lab authorization and report measurable scope before making recommendations.",
          "roleB": "Model and measurement assumptions must be explicit. Research approval remains with the responsible team.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof",
          "roleA": "Deliver a characterization report, uncertainties and sample traceability.",
          "roleB": "Deliver a model report, observed comparison and uncertainty notes.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Limits",
          "roleA": "Instrument bookings and the time needed to prepare samples affect schedules.",
          "roleB": "Computational work, instrument time and publication reviews vary by group.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work tools",
          "roleA": "Test report, sample traceability and failure analysis notes",
          "roleB": "Model assumptions, instrument logs and uncertainty notes",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Work setting",
          "roleA": "An industrial project may need a materials decision by a delivery date.",
          "roleB": "Research schedules can depend on shared facilities or review cycles.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One measured difference is smaller than the study needs to interpret",
      "summary": "Two samples differ under the same recorded test, but the model assumes a condition missing from measurement records.",
      "triggerLabel": "Missing condition: ",
      "triggerBody": "Two samples have measured performance values; a recorded condition required by the model is absent.",
      "triggerCaveat": "Use teaching data only. No lab or material processing is part of the exercise.",
      "rows": [
        {
          "stage": "Materials record",
          "roleLabel": "Materials",
          "tone": "roleA",
          "verifiedFacts": "Both numbers have the same unit.",
          "openGaps": "The model's condition was not recorded.",
          "actionAndApproval": "Describe the observed difference and request the missing condition."
        },
        {
          "stage": "Model record",
          "roleLabel": "Physics",
          "tone": "roleB",
          "verifiedFacts": "The prediction includes a stated assumption.",
          "openGaps": "There is no evidence that the measurement used that condition.",
          "actionAndApproval": "Avoid claiming model agreement and write what needs confirmation."
        }
      ],
      "recoveryAcceptanceTitle": "Close the review only with evidence",
      "recoveryAcceptanceCriteria": "Report the difference, the limits of the comparison and the review owner.",
      "defenseLayerNote": "Numbers can be compared descriptively without justifying an explanation or material selection."
    },
    "payAndCerts": {
      "title": "U.S. employee wages and research routes",
      "summary": "Compare the exact occupations, then check research training, funding and conditions.",
      "salaryHeading": "May 2025 U.S. annual medians for research roles",
      "salaryBody": "May 2025 U.S. OEWS reports annual employee medians of $117,790 for Materials Scientists (19-2032) and $172,250 for Physicists (19-2012). The $54,460 difference is between national employee estimates. At P10, P25, P75 and P90, materials science reports USD 66,820, 89,990, 150,550 and 197,290, and physics reports USD 82,110, 111,720, 222,760 and 274,110. Materials science P90 reaches above the physics median. The survey reports straight-time gross wages and excludes benefits and overtime premiums.\n\nCheck research appointment length, lab or computation duties, and expense and travel terms using the same time period. OEWS does not cover independent earnings.\n\nBLS lists a bachelor's as typical entry for materials scientists and doctoral or professional education for physicists in its national table. Some federal physics positions take a bachelor's. A Corning, New York staff role illustrates materials characterization; an Oak Ridge, Tennessee postdoctoral opening illustrates a more specific computational physics route. Put the two routes on a five-year calendar: compare salary and employer training on the early materials route with stipend or assistantship, net tuition and any fees on the doctoral route. If an offer pays for school, check what it covers. Calculate both totals through year five and mark whether a postdoctoral appointment falls inside that period.",
      "certs": [
        {
          "name": "Materials science degree preparation",
          "officialScope": "BLS describes a bachelor’s in chemistry or a related physical science as typical entry preparation for chemists and materials scientists, with some research positions requiring graduate study.",
          "workplaceBoundary": "A characterization job and a research lead position can have different degree and instrument expectations. Check the actual assignment and required employer training.",
          "verificationTips": "Identify the methods and classes named in the job notice and prepare a materials work sample with its uncertainty documented.",
          "officialLinks": [
            {
              "label": "BLS Chemists and Materials Scientists preparation",
              "href": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm#tab-4",
              "note": "See typical entry education and graduate research tracks."
            }
          ]
        },
        {
          "name": "Physics research training",
          "officialScope": "BLS reports that research and academic physicist positions typically need a PhD, while some related technician and research assistant jobs accept bachelor’s training.",
          "workplaceBoundary": "A physics credential or degree is evaluated for the actual role. Lab access, instrument use and authority to sign off on a result are assigned separately.",
          "verificationTips": "Ask whether the posting is for staff research, a postdoctoral appointment or a supporting role and what independent work it expects.",
          "officialLinks": [
            {
              "label": "BLS Physicists and Astronomers preparation",
              "href": "https://www.bls.gov/ooh/life-physical-and-social-science/physicists-and-astronomers.htm#tab-4",
              "note": "See research education and related entry roles."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask named employers about methods and conditions",
      "interviewChecklistQuestions": [
        {
          "label": "Materials",
          "question": "How do lab access and characterization responsibilities affect a job band?"
        },
        {
          "label": "Physics",
          "question": "Which appointment type and funded period apply?"
        }
      ]
    },
    "checklist": {
      "title": "Select a material study or a physical model to discuss",
      "summary": "Use work products to see the kind of question each employer expects you to answer.",
      "skillsHeading": "Skills",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Check sample history",
          "summary": "Show how a conclusion follows from the tested conditions.",
          "interviewQuestions": [
            "Which methods and material systems matter in the job?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "State a model",
          "summary": "Explain which unobserved condition prevents a strong interpretation.",
          "interviewQuestions": [
            "What models, measurements or analytical results will I own?"
          ]
        }
      ],
      "conditionsHeading": "Job terms",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Compare properties",
          "summary": "Ask which instruments, sample history and materials count as relevant experience.",
          "interviewQuestions": [
            "Is sample prep covered by a shared facility?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Check observations",
          "summary": "Ask whether you will infer properties, test a model or help with measurement.",
          "interviewQuestions": [
            "How much work is simulation versus instrument scheduling?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who approves a claim for use outside the study?"
      ],
      "crossTrackNote": "A joint project can connect both results while assigning review differently.",
      "offlinePrintHint": "Bring a de-identified plot and its assumptions or measurement provenance."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · what can a two-sample study support?",
      "summary": "Read practice measurements and the model note. Do not infer a laboratory method or material recommendation that the sheet does not supply.",
      "publicLinks": [
        {
          "label": "Materials science occupation tasks",
          "href": "https://www.onetonline.org/link/summary/19-2032.00#Tasks",
          "note": "Work context; sample values are simulated."
        },
        {
          "label": "NIST heat-transmission data dictionary",
          "href": "https://srdata.nist.gov/insulation/Home/Instructions",
          "note": "See specimen thickness, mean temperature and heat transmission property fields. M8 uses invented observations."
        }
      ],
      "factSummary": "Practice report M8. Samples A and B under the same documented observation have temperature rises of 48 and 52 degrees Celsius above their stated baselines. The model predicts a 5-degree Celsius difference in those rises when sample preparation history is equivalent. The packet does not confirm that histories are equivalent. The study lead approves any application recommendation.\n\nCompute the observed difference as B minus A. Any model comparison must keep the preparation assumption open. The materials desk reports the observation. The physics desk reports whether the model can be assessed. Do not make an application decision.\n\nThe two entries come from a simulated thermal-response screening report, revision M8-R2. Acquisition notes say both values use the same reporting scale and were transcribed correctly. The entries do not include the sample preparation cards or the dates on which the samples were prepared. Mark those items as missing rather than silently treating the blanks as proof of equivalence. The study lead asked for a summary to circulate within the project team. For the materials track, the brief should separate what the record shows, which document to request, and who may make a selection decision. For the physics track, state the condition on the model, compare the numbers descriptively, and say what would have to be established before comparing prediction and measurement as a validation result.",
      "taskA": {
        "title": "Write the sample comparison",
        "instruction": "Report the observed difference, missing evidence and who approves a recommendation about use."
      },
      "taskB": {
        "title": "Write a model check",
        "instruction": "Compare the observed difference with the prediction. Say what cannot be judged and why."
      },
      "rubricTitle": "Materials occupation evidence",
      "rubricPassRule": "Choose one track. Apply the shared missing-evidence criterion and the criteria for the work product you chose.",
      "rubricItems": [
        "Both: retain the missing preparation history.",
        "Materials: report observed difference and decision owner.",
        "Physics: compare with the conditional prediction.",
        "Physics: avoid concluding model validity from this sheet."
      ],
      "sampleAnswerA": "M8-R2 records a rise of 48°C for A and 52°C for B, so B rose 4°C more. Preserve the scale and revision in the note. Ask for both preparation cards before interpreting the comparison as a controlled test, and give this record to the study lead for any decision about selection.",
      "sampleAnswerB": "The measured difference is 4°C and the model predicts 5°C only under equivalent preparation. The numeric gap is 1°C on the common scale. Label that a descriptive difference, not a failed or passed model test. A later reviewer needs the two preparation records to decide whether the condition was satisfied.",
      "publicLinksHeading": "Original reference: ",
      "factSummaryHeading": "Desk exercise record: ",
      "sampleAnswerALabel": "First work sample: ",
      "sampleAnswerBLabel": "Second work sample: ",
      "rubricHeading": "Check shared and track-specific criteria",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare research jobs through their outputs",
      "summary": "Find out which questions, settings and work products suit you.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Browse related materials and physical science roles",
          "description": "Look at characterization and predictive modeling assignments.",
          "purposeHint": "Use a real artifact to judge the work.",
          "ctaLabel": "Browse pairs",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save a research-evidence question",
          "description": "Note the missing condition and approval owner.",
          "purposeHint": "Ask what happens with incomplete observations.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Interests",
          "tone": "roleA",
          "title": "Explore shared IRC tasks",
          "description": "Compare organizing sample records with testing an hypothesis.",
          "purposeHint": "Use specific work to distinguish the same interests.",
          "ctaLabel": "Try RIASEC",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on communicating uncertainty",
          "description": "Think about what you include when reporting a result.",
          "purposeHint": "Check how teams review uncertain findings.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read profiles",
      "profileLinks": [
        {
          "label": "Materials",
          "href": "/en/career/jobs/materials-scientists"
        },
        {
          "label": "Physics",
          "href": "/en/career/jobs/physicists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "How does a materials scientist differ from a physicist?",
        "answer": "Materials science often asks how composition and processing affect performance. Physics often tests an explanation or prediction within a defined range."
      },
      {
        "id": "question-2",
        "question": "Can the same project use both roles?",
        "answer": "Yes. The materials team may characterize samples and the physics team may explain the phenomenon. Review each conclusion against its evidence and scope."
      },
      {
        "id": "question-3",
        "question": "What goes into a materials or physics offer?",
        "answer": "Compare base salary, lab travel or shift allowances, any performance pay and the months each funding line guarantees. Convert to pay per contracted hour over the same term. Ask whether grade or promotion depends on accepting a test report, leading a validation file or owning a publishable model. A job devoted to routine sample entry or updating an existing model can offer useful training, but check whether it gives a path to those higher-responsibility deliverables."
      },
      {
        "id": "question-4",
        "question": "Do all physics jobs require a PhD?",
        "answer": "BLS lists doctoral or professional training as typical for physicists. Some federal positions accept a bachelor’s degree; check related coursework. Materials scientists may enter with a bachelor’s degree, while certain research roles require graduate study."
      },
      {
        "id": "question-5",
        "question": "What should a team check when diffraction peaks differ between samples?",
        "answer": "Check measurement comparability first. For powder X-ray diffraction, NIST distinguishes standards for line position and shape from an instrument-response standard. A materials report should identify the specimens, preparation history and the reference used to check the instrument. A physics report should state which prediction the data test and what would count against it. Software can compare peaks and log the analysis settings. The project team still needs evidence to distinguish an actual difference in specimens from a change in preparation or measurement."
      },
      {
        "id": "question-6",
        "question": "Can an analysis notebook validate a physical model?",
        "answer": "It can repeat a calculation or surface a statement that does not match the file. A researcher still checks assumptions and the evidence that makes the comparison valid."
      },
      {
        "id": "follow-the-work-2",
        "question": "Which portfolio artifacts suit the two research roles?",
        "answer": "Choose a public data set or work you can show. A materials sample can include a material and lot description, controlled conditions, relevant units, variability and a narrow claim about where the candidate merits further review. A physics sample can include a stated hypothesis, a measurable prediction, a comparison and a discussion of alternative explanations. A plot without the units, preparation history or coverage cannot serve both purposes by itself. Show how the data would be checked, who would receive the evidence and what the next experiment or observation would need to distinguish. Do not describe or expose an employer’s confidential experimental parameters or unpublished results."
      },
      {
        "id": "follow-the-work-3",
        "question": "How compare training and employment conditions?",
        "answer": "Look for the actual environment and deliverable. A materials position can involve a laboratory, engineering or manufacturing support setting. An employer may ask for a defined characterization or development artifact. A research physicist may need specialized mathematical or experimental training, and expectations can depend on whether the work is in a lab, a government agency, education or applied research. Check which degree and expertise the particular role expects. Compare guaranteed pay for the same number of months, time on a fixed-term project, travel, availability of mentoring and other written requirements. Consider whether you are likely to earn a documented skill such as writing an evaluation or validating a model in the time the offer gives you."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Research work and wages",
        "links": [
          {
            "label": "Materials science occupation tasks",
            "href": "https://www.onetonline.org/link/summary/19-2032.00#Tasks",
            "note": "Work context; sample values are simulated."
          },
          {
            "label": "Physics occupational tasks",
            "href": "https://www.onetonline.org/link/summary/19-2012.00#Tasks",
            "note": "See modeling, measurement and physical explanation."
          },
          {
            "label": "Corning staff materials role in New York",
            "href": "https://corningjobs.corning.com/job/Corning-Staff-Materials-Scientist-Engineer-NY-14831/1426990200/",
            "note": "Named employer example, not an occupation-wide requirement."
          },
          {
            "label": "Oak Ridge computational physics role in Tennessee",
            "href": "https://jobs.ornl.gov/job/Oak-Ridge-Postdoctoral-Research-Associate%2C-MPEX-Boundary-and-PMI-Modeling-TN-37830/1434573600/",
            "note": "Specialized postdoctoral example."
          },
          {
            "label": "BLS physics and astronomy entry",
            "href": "https://www.bls.gov/ooh/life-physical-and-social-science/physicists-and-astronomers.htm",
            "note": "Check federal jobs versus research and academic routes."
          },
          {
            "label": "BLS materials science work and entry",
            "href": "https://www.bls.gov/ooh/life-physical-and-social-science/chemists-and-materials-scientists.htm",
            "note": "Separate the materials scientist’s work and entry routes from the chemist figures in the combined handbook profile."
          },
          {
            "label": "APS private-sector research and development profile",
            "href": "https://www.aps.org/careers/advice/research-private-sector",
            "note": "U.S. career guide for industry R&D work, including experimental or theoretical studies, literature and patent work, and team deliverables."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "May 2025 U.S. annual medians for research roles",
        "links": [
          {
            "label": "U.S. materials national employee wages",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=190000&measure=13&occupation=192032&year=2025",
            "note": "May 2025 OEWS 19-2032 median."
          },
          {
            "label": "U.S. physics national employee wages",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=190000&measure=13&occupation=192012&year=2025",
            "note": "May 2025 OEWS 19-2012 median."
          }
        ]
      },
      {
        "id": "public-materials-measurement",
        "title": "Examples of thermal measurement and uncertainty",
        "links": [
          {
            "label": "NIST thermal property measurements",
            "href": "https://www.nist.gov/programs-projects/transport-property-measurements-semiconductors-and-energy-materials/thermal",
            "note": "Overview of measurement work and reference uses."
          },
          {
            "label": "NIST thermophysical measurement uncertainty",
            "href": "https://www.nist.gov/publications/assessing-measurement-uncertainty-thermophysical-properties",
            "note": "Evidence for the distinction between measurement conditions and uncertainty."
          },
          {
            "label": "NIST diffraction reference materials",
            "href": "https://www.nist.gov/mml/mmsd/standards-and-tools/reference-materials",
            "note": "Distinguishes the line-position and line-shape standards from the instrument-response standard."
          }
        ]
      }
    ]
  },
  {
    "pairId": "materials-scientists-vs-physicists",
    "locale": "zh-TW",
    "title": "材料科學研究員 vs 物理研究人員：量測值不同，什麼時候能用來做材料選擇？",
    "description": "材料科學研究員關心成分和結構如何影響性能。物理研究人員從現象和可檢驗的預測找證據。用了一樣的觀測值，一邊可以做樣品比較，另一邊還要查模型所需條件。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "兩組材料在同一測試中的升溫不同，一份報告要比較樣品，另一份要說觀測值能不能檢驗模型。材料科學研究員核對成分、結構及表現，物理研究人員查預測需要的條件與本次證據的界線。",
      "roleA": {
        "badgeTitle": "材料科學研究員",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "材料研究",
        "keywords": "材料結構、物性、表徵分析"
      },
      "roleB": {
        "badgeTitle": "物理研究人員",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "物理研究",
        "keywords": "模型、物理量、實驗或資料"
      },
      "interviewBoundaryTitle": "從要解的問題看職務",
      "interviewBoundaryQuestions": [
        "實際使用哪些表徵工具？",
        "研究重心偏理論、實驗還是分析？",
        "誰有權確認成果可應用？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IRC 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "材料表徵及驗證物理模型",
      "summary": "樣品資料為模型檢查的輸入。",
      "ariaLabel": "材料研究 / 物理研究",
      "leftZoneTitle": "材料研究",
      "leftSteps": [
        {
          "title": "核樣品",
          "detail": "看樣品組成及製備紀錄。"
        },
        {
          "title": "讀表徵",
          "detail": "用已核證據描述材料結構及物性。"
        },
        {
          "title": "交樣品結論",
          "detail": "交量測紀錄、樣品條件與限制。"
        }
      ],
      "centerZoneTitle": "兩條線",
      "upperBridge": {
        "title": "研究判讀回組內",
        "line1": "物理端交模型假設與比較限制。",
        "line2": "研究計畫的權責人決定是否補證。"
      },
      "lowerBridge": {
        "title": "資料交模型",
        "line1": "列樣品歷史、單位及已知條件。",
        "line2": "缺項不能當成已確認。"
      },
      "rightZoneTitle": "物理研究",
      "rightSteps": [
        {
          "title": "列假設",
          "detail": "從可驗證的物理問題出發。"
        },
        {
          "title": "對觀察值",
          "detail": "比模型、實驗或觀測結果，列誤差。"
        },
        {
          "title": "寫解釋限制",
          "detail": "交模型條件、比對、解釋和未核項。"
        }
      ]
    },
    "matrix": {
      "title": "表徵與物理模型有哪些不同",
      "summary": "材料表徵及驗證物理模型\n\n材料分析與物理研究可能讀同一份量測結果，但要確認的事不同。材料端問樣件、組成、製程、測試前提和性能可否支持選材或後續規格；物理端問模型、基準、誤差條件及哪些差異仍無法解釋。若結果可能用於工程或製造，另查使用端的條件，不能把一個平均數寫成整批都符合。\n\n面談作品可用已公開的圖或自製的資料卡。材料頁列樣件代碼、不同環境、關鍵性質和須誰回查；物理頁列待驗假設、實際量測、可用比較、仍待核的誤差與重跑條件。保留單位與所用的資料版本，並註明只能支持什麼。不要取用前雇主未同意的配方、設備或原始研究資料。\n\n職缺在研究、工廠、顧問及學校可能有不同交件。材料端會經手選用、製程驗證、品管及跨組討論；物理端會經手量測、模型設定、資料檢查或研究方法的審閱。若角色只做一種量測或照紀錄表登錄，有機會累積精確度，不一定能做到問題設計。問誰給回件、能否看最終受理及何時開始獨立提方案。\n\n工作選擇也看需要投入的時間。受僱於開發團隊、計畫或以特定工作服務時，合約可能有不同保障。先列本薪、聘期、值班、儀器時間、外業、交通和培訓。再核是否可同時做研究與專案，哪些成果由有授權的人簽核。職等以可負責的交件和管理範圍實際比，不把學歷或一份國外調查換成個人薪資預期。\n\n可轉移的本領包括定義數值、判讀不確定性與說明如何復核。材料轉物理還要練說清數據如何限制理論，物理轉材料則要學產品需求、性能規格和製程批次如何綁到資料。兩邊作品用相同單位、版次及關鍵記錄，大幅減少看錯結果的風險，還是各由適當權責人決定下一步。\n\n若同一份數據可能支持不同用途，材料端需要保留批次、製程、樣件、使用條件及要符合哪些性質。物理端可記模型、量測值、基線與誤差，以及哪些現象尚須查。兩邊都不因資料位在同一試算表就能合併原因，也不依描繪趨勢決定是否通過產品或研究審查。\n\n做科技業或研究機構的求職比較，可問誰負責挑材料、設計要查的變項、做紀錄與確定結論。若時間都用在支援場地、貼標籤和照表登錄，和負責解讀失敗、排重測或說明材料限制的工作有差。問會否有原資料可讀，哪些部分已能接手及可看到批准結果。這些比隨意猜統計職稱接近哪一個更能選職務。\n\n從研究或製造往另一側移動，要補缺一種任務，而不是將原經驗全面轉寫。材料發展較需要讓性能與工程規格能交用，物理研究可進一步檢查誤差、不同模型與可泛化假設。紙面作品不給實際實驗步驟，能指出樣品資料與量測條件是否適用，給誰再覆核，就能幫面談準備。\n\n用相同的聘期比較月薪、差旅、研習、設備時段與專案金。研究有可能隨計畫或特定試驗收尾，工廠有可能因量產或合作外勤需要額外時間。不把報告未接案或將支持的預算當固定收入。問具體晉用和調薪的條件，包括能否讀數據、整理過程、擔任複核或跟決策人一起說明結果。\n\n另一個工作條件是否要與產線、設備、合作研究者或負責管理資源的人頻繁對接，須以實際職缺核。材料端可查是否會參與選材，物理端看研究用哪些方法、如何授權使用結果。留一份當時能取得及可用的資料清單，不必為面試揭露保密資料或假設能熟任權責。\n\n可另問研究與製造同時需要回覆時的排程，哪些只要求寫原始數字，哪些要說明條件、誤差或材料能否採用。\n\n材料研究可將批次、用途、來源和測量條件整理到候選評估，讓權責人決定是否要補測和採用。物理研究可能從觀察出發，用方程式和假設說明現象，核哪一項比較能排除其他解釋。兩份報告都需要寫明是什麼量測、單位及限制。溫升資料只代表在該條件下的變化，不能直接當不同情境下的熱傳性質或選用保證。面談可以問團隊哪一種報告需講製備、誤差及批次，哪一種需交代理論或數值模型，再看何時有機會主責而非只做例行紀錄。\n\n問測值、樣品來歷和研究結論是不是在相同文件上由同一個人覆核。\n\n臺北研究職可用中研院兩份文件了解交件。應用科學研究中心的職缺聚焦半導體光電元件與量測，物理研究所公開的重力波研究工作則以物理計算與資料分析為主。另一份物理所雷射光譜實驗室職缺兼有材料性質量測與物理問題，兩職可能同處一個團隊。選職缺時可先問是交元件量測或試驗報告，還是交模型、資料比較和不確定度說明。也要查受聘單位對成果的複核與發表安排。",
      "roleAColumn": "材料研究",
      "roleBColumn": "物理研究",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "看樣品組成及製備紀錄。",
          "roleB": "從可驗證的物理問題出發。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作",
          "roleA": "用已核證據描述材料結構及物性。",
          "roleB": "比模型、實驗或觀測結果，列誤差。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "操作、資料複核與簽核按單位安排。",
          "roleB": "保留假設與結論邊界，外推需證據。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交件",
          "roleA": "交量測紀錄、樣品條件與限制。",
          "roleB": "交模型條件、比對、解釋和未核項。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "設備、量測及樣品準備影響時段。",
          "roleB": "理論計算、儀器實驗或分析分工不同。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "實務工具",
          "roleA": "量測報告、樣品追溯與失效分析文件",
          "roleB": "模型假設、儀器紀錄及不確定度說明",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "工作安排",
          "roleA": "產業材料案的驗證受交件及委託條件限制。",
          "roleB": "學研團隊須協調儀器時段、計畫里程碑和發表。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "兩個值不同但模型條件未對齊",
      "summary": "樣品觀察有差，但少了一項模型必要資訊。",
      "triggerLabel": "條件缺一：",
      "triggerBody": "差值能算，資料不足以判定所用材料機理。",
      "triggerCaveat": "僅看模擬數值，不做實驗或製備。",
      "rows": [
        {
          "stage": "材料表徵",
          "roleLabel": "材料研究",
          "tone": "roleA",
          "verifiedFacts": "觀測值同單位。",
          "openGaps": "還沒有樣品製備紀錄的一致證明。",
          "actionAndApproval": "附條件交描述差異。"
        },
        {
          "stage": "模型判讀",
          "roleLabel": "物理研究",
          "tone": "roleB",
          "verifiedFacts": "模型列了等同假設。",
          "openGaps": "是否符合尚不可查。",
          "actionAndApproval": "保留未核，不替研究負責人定案。"
        }
      ],
      "recoveryAcceptanceTitle": "送審前查範圍",
      "recoveryAcceptanceCriteria": "說出差值、解釋限制及下一步交給誰。",
      "defenseLayerNote": "紙面數字不能確認模型或實做步驟。"
    },
    "payAndCerts": {
      "title": "臺灣研究職務聘用與薪資資料",
      "summary": "以同一聘期與工作條件作比較。",
      "salaryHeading": "職類別薪資調查背景",
      "salaryBody": "勞動部職類別薪資調查涵蓋 114 年 7 月經常性薪資與 113 年全年薪資所得。可用來了解受僱職類背景；沒有分列兩個研究職稱的可比新臺幣薪資。\n\n了解職缺時，分開固定月薪、計畫聘期、儀器排班、差旅及研究加給。學研職位和產業研究需要核不同給付條件。 表 3 及專業、科學及技術服務業表 15 均未獨立列出材料科學家與物理學家。物理、化學及地球科學技術員是另一項分類，不能拿來估兩個研究職務；機械或化學工程師的行業列也不因技能相近而等同。用聘用地點、實際單位及工作範圍核待遇。\n\n以實際工時與聘期比較，再看儀器或分析工作占比。",
      "certs": [
        {
          "name": "工研院材料研發的產業方向",
          "officialScope": "工研院材料及化工相關單位公布材料研發的產業與技術方向，可用來確認想申請的團隊做哪類應用。",
          "workplaceBoundary": "不同職缺可能著重材料配方、驗證或量測。該單位的技術領域不等同於所有材料職缺的學歷門檻。",
          "verificationTips": "帶可分享的材料測試紀錄，請用人單位說明期待的研究訓練、方法及報告責任。",
          "officialLinks": [
            {
              "label": "工研院材料相關技術與工作",
              "href": "https://www.itri.org.tw/ListStyle.aspx?DisplayStyle=32&MGID=1345441373141331762&MmmID=1345421407326047462&SiteID=1",
              "note": "查產業方向後另核該職缺的任用條件。"
            }
          ]
        },
        {
          "name": "中研院物理職缺的研究與技術軌",
          "officialScope": "中央研究院物理研究所公布研究及技術職缺，可按公告核對研究領域、學歷、申請資料和職務類別。",
          "workplaceBoundary": "研究職和技術支援職任務不同。取得學位後，儀器使用、人員訓練及資料公開仍按單位授權。",
          "verificationTips": "先讀同一公告的職級與職責，再準備能回應其模型、量測或工程支援需求的作品。",
          "officialLinks": [
            {
              "label": "中研院物理研究所職缺",
              "href": "https://www.phys.sinica.edu.tw/brow.php?fid=9&id=72",
              "note": "核對研究及技術職缺公告各自所列條件。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "確認研究方向及聘期",
      "interviewChecklistQuestions": [
        {
          "label": "材料研究",
          "question": "量測或共用設備時段如何計工時？"
        },
        {
          "label": "物理研究",
          "question": "聘期和研究經費保障如何評估？"
        }
      ]
    },
    "checklist": {
      "title": "比較你想常做的研究交件",
      "summary": "從材料觀測與物理證據了解實際工作。",
      "skillsHeading": "技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核樣品",
          "summary": "能把樣品差異與材料問題連起來。",
          "interviewQuestions": [
            "實際使用哪些表徵工具？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "列假設",
          "summary": "能說清哪一筆資料讓模型判讀受限。",
          "interviewQuestions": [
            "研究重心偏理論、實驗還是分析？"
          ]
        }
      ],
      "conditionsHeading": "工作條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "讀表徵",
          "summary": "問儀器、樣品與檢查責任。",
          "interviewQuestions": [
            "樣品製備與分析分工如何安排？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "對觀察值",
          "summary": "查理論、實驗及資料工作的分工。",
          "interviewQuestions": [
            "是否需要長時間量測或跨組討論？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "誰有權確認成果可應用？"
      ],
      "crossTrackNote": "兼做兩側時請分開確認模型和性能的審查依據。",
      "offlinePrintHint": "帶可公開的量測表或模型限制說明。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 是材料差，還是模型條件不同",
      "summary": "依模擬表計差值及可判定範圍。題面使用隔熱材料比選的既有量測紀錄，無須操作或重做測試。",
      "publicLinks": [
        {
          "label": "工研院材料相關工作參考",
          "href": "https://www.itri.org.tw/ListStyle.aspx?DisplayStyle=32&MGID=1345441373141331762&MmmID=1345421407326047462&SiteID=1",
          "note": "本地研究場域參考，題面為模擬。"
        },
        {
          "label": "標準檢驗局｜材料試驗報告標示紀錄",
          "href": "https://www.bsmi.gov.tw/wSite/fp?ctNode=8318&mp=111&xItem=105917",
          "note": "參考防火門議題所列試驗報告指定編號。M8 的溫升值是紙上資料。"
        }
      ],
      "factSummary": "模擬 M8。同一觀測樣品 A、B 相對各自基線的溫升為 48、52 攝氏度。模型在樣品製備紀錄等同時預估溫升差 5 攝氏度，但未見歷史等同資料。是否應用由計畫權責人核定。\n\n觀察差用 B 減 A。材料端列觀察，物理端核能否比較模型，不提出任何實作建議。\n\n這份模擬隔熱材料初篩報告版次為 M8-R2。讀值記錄表確認兩處數值使用同一量測刻度，也已核對無抄寫錯誤。附件只有封面、彙整值、觀察紀錄和模型備註，沒有兩份樣品製備卡、日期或簽認欄。此次摘要僅提供計畫團隊內部複核。走材料線，先整理讀值、欠缺的文件和後續決定權人。走物理線，把模型假設定義清楚，再描述數字呈現的差，並說明還不能作哪一類判斷。題內資料不足的地方要留待查，不用推估現場配置或操作，後續驗證交由原計畫團隊。",
      "taskA": {
        "title": "交樣品比較",
        "instruction": "算觀察差、缺資料與決定者。"
      },
      "taskB": {
        "title": "交模型核對",
        "instruction": "列觀察差與條件預測差，寫出不能確認什麼。"
      },
      "rubricTitle": "材料研究參考",
      "rubricPassRule": "任選一軌，核對共用缺件項及該軌應交的內容。",
      "rubricItems": [
        "共同：保留樣品製備紀錄待查。",
        "材料：差值、權責人。",
        "物理：比較條件預測和觀察。",
        "物理：保留模型未核。"
      ],
      "sampleAnswerA": "M8-R2 的 A 溫升 48 攝氏度、B 溫升 52 攝氏度，B 多升 4 攝氏度。這是目前資料能說明的觀察差。製備卡與日期未附，兩件樣品的製備是否相同仍待查。送計畫權責人決定是否補件及後續材料評估。",
      "sampleAnswerB": "觀察差 4 攝氏度，模型在兩件製備條件相同時預估溫升差 5 攝氏度，兩者相差 1 攝氏度。缺樣品製備卡和日期，不能把描述數字當模型驗證結果。先向團隊確認能否補回適用條件所需證據。",
      "publicLinksHeading": "工作原始資料：",
      "factSummaryHeading": "紙上題面：",
      "sampleAnswerALabel": "甲線樣答：",
      "sampleAnswerBLabel": "乙線樣答：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "接著查材料與物理的職務",
      "summary": "從實驗、表徵與模型選一個要了解的方向。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "查相鄰理工研究工作",
          "description": "比較物性、模型與觀察的成果。",
          "purposeHint": "看出主力活動。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "存一則缺資料的提問",
          "description": "把觀察、假設及審查人記下。",
          "purposeHint": "面談核實。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "試配對兩種 IRC 活動",
          "description": "比較讀樣品表與解釋模型。",
          "purposeHint": "看願意做哪邊。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "回看證據不全怎麼交接",
          "description": "想想如何讓他人追查限制。",
          "purposeHint": "用評估準備合作提問。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看檔案",
      "profileLinks": [
        {
          "label": "材料研究",
          "href": "/zh-TW/career/jobs/materials-scientists"
        },
        {
          "label": "物理研究",
          "href": "/zh-TW/career/jobs/physicists"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "材料研究與物理研究差在哪？",
        "answer": "材料研究追樣品成分、製程與性能。物理研究從模型、物理量及可檢驗的預測理解現象。"
      },
      {
        "id": "question-2",
        "question": "看到材料性能有差可以證明假設嗎？",
        "answer": "要查比較條件及模型假設。描述差值和確認假設是不同結論。"
      },
      {
        "id": "question-3",
        "question": "研究職務薪資如何比較？",
        "answer": "比較同地同職等，先列固定月薪、書面績效、計畫津貼和聘期，把未承諾的獎金另列。材料端可查選材驗證、供應商資料及專案報告的責任是否明列職等。物理端可查模型、資料品質及可重現成果是否納入升等。只抄錄讀值和管理試算表、沒有安排分析與複核責任的職缺，較難累積上述證據。以保證月薪乘書面發薪月數，再另列加班、出差與研究津貼。職類或產業調查不能把合併數字拆給兩職。"
      },
      {
        "id": "question-4",
        "question": "兩邊的作品怎麼整理？",
        "answer": "材料可帶可公開的樣品比較，物理可帶模型假設及量測如何對照。"
      },
      {
        "id": "question-5",
        "question": "工具可以直接替研究定結論嗎？",
        "answer": "工具能整理統計與資料來源，研究及審查人員仍核資料品質及解釋範圍。"
      },
      {
        "id": "question-6",
        "question": "分析軟體可以取代研究複核嗎？",
        "answer": "軟體可以重算和整理結果。研究人員仍須確認樣品條件、資料來源及模型範圍。"
      },
      {
        "id": "follow-the-work-2",
        "question": "怎樣把同一組資料做成兩種研究作品？",
        "answer": "用可公開的資料和紙上例子。材料作品可包括樣品編號、名稱、批次或製備方式紀錄、要檢驗的特性、使用目的和仍待回查的條件。物理作品可列模型假設、可查的比較量、資料整理方式與不能判定的變因。如果新資料缺了測量時間或樣品處理，保留待查而不補成完整證明。面談時把軟體名稱、你實際用於哪一步及誰核方法說清楚。沒有權限的實驗室原始資料不帶出，改用公開文件顯示流程。這樣評審也能看清你交的是選材依據，或是物理機制分析。"
      },
      {
        "id": "follow-the-work-3",
        "question": "如何看聘期、進修與設備代價？",
        "answer": "先核聘期、年資敘薪、研究經費、值勤、進修與可使用的設備。專案給付可能在研究到期前有保障，到期後需另核是否續聘；企業職缺也可能較重視送驗、跨廠區協作和交期。把設備受訓、專案移轉、投稿或參加學術活動列為實際工時和費用。待遇比較仍用同縣市同樣資歷的書面條件，不以合併職類薪資估精確職稱差。希望做材料設計就問能否參與候選條件和驗證；希望做物理解釋則問模型決定、資料取得和同行審查是否在這份工作範圍。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "本地研究場域與薪資參照",
        "links": [
          {
            "label": "工研院材料相關工作參考",
            "href": "https://www.itri.org.tw/ListStyle.aspx?DisplayStyle=32&MGID=1345441373141331762&MmmID=1345421407326047462&SiteID=1",
            "note": "本地研究場域參考，題面為模擬。"
          },
          {
            "label": "中央研究院物理研究所研究及技術職務",
            "href": "https://www.phys.sinica.edu.tw/brow.php?fid=9&id=72",
            "note": "本地研究及研究技術方向。"
          },
          {
            "label": "物理學研究任務",
            "href": "https://www.onetonline.org/link/summary/19-2012.00#Tasks",
            "note": "同語舊稿所列美國職務參照。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "職類別薪資調查背景",
        "links": [
          {
            "label": "勞動部職類別薪資調查報告",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "受僱職類背景，無精確雙職比較。"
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
            "label": "勞動部表 15｜專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "含研究發展服務業欄，未獨立列材料科學家與物理學家。"
          }
        ]
      },
      {
        "id": "paired-market-records",
        "title": "臺灣職務的具名原件",
        "links": [
          {
            "label": "中研院應用科學研究中心元件與量測職缺",
            "href": "https://www.sinica.edu.tw/tw/recruitment_content/53/10913",
            "note": "具名研究職可核元件量測與跨科系需求。"
          },
          {
            "label": "中研院物理所各研究職缺",
            "href": "https://www.phys.sinica.edu.tw/news.php?id=job",
            "note": "重力波研究職務列物理計算與資料分析等任務。"
          },
          {
            "label": "中研院物理所雷射光譜實驗室徵才",
            "href": "https://www.phys.sinica.edu.tw/~laser/file/recruit.pdf",
            "note": "同一實驗室明列材料物理及量測，有交集工作的直接刊例。"
          }
        ]
      }
    ]
  }
];
