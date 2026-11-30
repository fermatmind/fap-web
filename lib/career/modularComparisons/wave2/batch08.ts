import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch08: readonly ModularComparisonSpec[] = [
  {
    "pairId": "interior-designers-vs-set-and-exhibit-designers",
    "locale": "zh",
    "title": "室内设计师 vs 布景与展陈设计师：谁改底图，谁改观看顺序？",
    "description": "从材料与照明清单到展具、场景和制作交接，比较长期空间使用和一次展示如何分工。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "展柜尺寸对得上，观众一停下来却会挡住主通道。室内设计师先守住入口、通行和长期使用条件；布景与展陈设计师改观看位置、展板或展示顺序，并更新制作图。喜欢研究空间怎样持续被使用，可以走室内设计。想把剧本或策展内容变成观众看得见的体验，可以看布景、展陈。",
      "roleA": {
        "badgeTitle": "室内设计师",
        "riasecLabel": "霍兰德 前三维 ARC · 档案码 AR",
        "aliases": "室内空间设计",
        "keywords": "长期使用、动线与施工图纸"
      },
      "roleB": {
        "badgeTitle": "布景与展陈设计师",
        "riasecLabel": "霍兰德 前三维 AER · 档案码 A",
        "aliases": "布景设计、展陈设计",
        "keywords": "展项叙事、观看位置与制作"
      },
      "interviewBoundaryTitle": "别只问有没有现场工作",
      "interviewBoundaryQuestions": [
        "谁维护含开口、照明和通行条件的底图？",
        "开幕前改变展板内容或展具位置时，谁负责发布新版制作单？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 AR 与 A。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一张底图如何交给场馆制作团队",
      "summary": "室内侧交固定条件，展陈侧交展示内容如何落地。",
      "ariaLabel": "底图和内容制作单在动线与版本处交汇",
      "leftZoneTitle": "把房间需求落实到图纸",
      "leftSteps": [
        {
          "title": "核用途和边界",
          "detail": "列出使用人、入口、固定位置和明确保留的通行带。"
        },
        {
          "title": "确定需要协调的条件",
          "detail": "记录材料、照明与待复测尺寸。"
        },
        {
          "title": "发出版本",
          "detail": "把可用的图纸、变更记录和核对人交下游。"
        }
      ],
      "centerZoneTitle": "两次图纸交接",
      "upperBridge": {
        "title": "回传制作和观看安排",
        "line1": "标出展具、停留区、顺序与冲突。",
        "line2": "施工或制作前需按项目流程复核。"
      },
      "lowerBridge": {
        "title": "提交底图条件",
        "line1": "标入口、主通道和不可移动的设施。",
        "line2": "把待复测尺寸与已确认记录分开。"
      },
      "rightZoneTitle": "把内容变成可制作的空间",
      "rightSteps": [
        {
          "title": "核对剧本或大纲",
          "detail": "确认主要位置与观众先看到什么。"
        },
        {
          "title": "排展示与观看点",
          "detail": "将展具和人的停留空间一起标到图纸。"
        },
        {
          "title": "同步内容和制作版本",
          "detail": "把最新图形、文字与制作尺寸交给落实单位。"
        }
      ]
    },
    "matrix": {
      "title": "交接给谁决定日常工作",
      "summary": "另有三行查看作品、节点及转岗。\n\n室内设计与布景展陈可共用房间图和材料，但负责的成果不一样。室内一侧把使用者、尺度、用途、组织方要求及需要正式确认的部分写入底图或协调图。展陈一侧确定参观或拍摄的顺序、立面、停留位置、制作要求及哪些方案符合当前预算与场地限制。展品图上的移动不代表室内工程已改。\n\n可以从一个现场改位子的问题看谁接。若观众停留处影响通道，先保持已确认的室内条件与现场要求。展陈团队提出新的展示角度、说明怎样保留顺序、核放置位置和制作能力；室内团队可重新检查空间及可能需核的规范。施工、搭设、用电和现场验收遵从授权，不拿模拟图当现场可用的许可。\n\n选作品，室内可交一份画有净距、门路、使用分区、布局条件和错误待核的平面。展陈可交一份路径、展具、材料、成本、装拆时间与新展点的交件。控制在可公开场地或自编材料。若还没拿到正式测量，把待查尺寸和复核负责人写在记录里，不自行给最终签章或开幕状态。\n\n看职缺要分设计、绘图、项目协调、现场沟通和实物制作。室内职位可能只画图，也可能随设计意向到细部材料、供应方和现场审核。展陈职位也可能只做图像陈列，或要顾到场地限制、访问顺序及后续制作。岗位如果提供机会接跨专业协调，核哪些能独立做，哪些由专业签审者负责。\n\n办公室、住宿、公共展厅和外景各有安排。岗位说会运用软件，要追问重测哪个位置、如何核批准版与放置说明，及有谁处理用户反馈。看可公开的竣工或撤展内容，能判断报告只对图，还是能解释设计有没有合适的用途与时段。不把会用软件、会制图推作拥有执业、施工或验收资格。\n\n谈待遇时把底薪、保证月数、现场出行、材料及设备、赶版和改稿费分开。室内可能需配合现场、法规或专业审核，展陈可能按展期、制作与撤场的时间安排。书面预算包括哪些工作、展期换挡是否另计、谁出交通和材料，要从真实合同判断。按同城同级相比，并说明转换所需的训练。\n\n可从阅读材料过渡到用装置与空间做判断。做过室内草图的人能带平面、尺寸和供应协调去展陈，但仍要练叙事、参观中停顿和做到可制作。做过展陈的人能带材料、速度和展具限制去室内，但要了解日常用途、兼容设施与项目权责。两边都练保留来源和版本，不以展厅照片证明通道、合规或可搭建。\n\n在面试中问有没有机会看到同一空间从设计、展示审查到运行，再找初级与独立岗位区别。室内侧要理解会处理怎样的错误和复核，展陈侧要理解撤展后怎样总结绊住进度的点。投递作品可用一张已许可的平面与一份小的复核日志说明下一步，而不用真实管线、安全或控制图。\n\n判断项目深度，还可看两份关键记录从何而来。室内一侧从使用要求、核过的尺寸、设备与材料接口来整理，展陈一侧从藏品或布景对象、参观或拍摄的位置、制作材料及成本来整理。设计初期可比草图，实际实施前要有相应的审核、批准版及现场确认。选入门职位时要问自己能不能看到这两类文件最终如何合上。\n\n材料被更换时，室内侧可能要核适用、维护、采购和施工计划，展陈侧可能更在乎运输、搭建空间、展示效果与使用期。现场限制或书面授权任一不明，都只提交拟议。作品把建议、能负责的工作及需要谁正式签分开，读者能理解绘制与准入的差别。\n\n如果两个职位都要跨除了图纸以外的任务，问是参与方案、材料选定、施工配合、观众体验还是只是协调时点。把晚间、预演、搭设和重出图费用各写入比较。适合的岗位应让人有机会获得一次实际、获准回看的反馈。\n\n图纸上还可另标已确认的使用条件、制作方暂应答的资料和实施前接收人。",
      "roleAColumn": "室内空间交付",
      "roleBColumn": "展示与制作交付",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "先问的问题",
          "roleA": "空间用来做什么，谁进出，哪些条件不能改？",
          "roleB": "观众看什么、停在哪儿，故事如何由前到后展开？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "交件",
          "roleA": "底图、材料和照明协调信息及变更记录。",
          "roleB": "展示空间、模型、展具或布景制作单。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "改动影响",
          "roleA": "要尽快找到相关专业和使用方，核长期影响。",
          "roleB": "要同步更新渲染稿、文字或制作单，防止工厂按旧稿做。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "责任",
          "roleA": "编制或协调图纸，签署与报审须按项目要求分配。",
          "roleB": "提出内容或制作修订，按场馆、导演或项目方权限审批。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "作品集",
          "roleA": "一套底图和一次空间、材料的取舍。",
          "roleB": "一份能追到内容稿和最终制作版的方案。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作节点",
          "roleA": "问清复测、客户修改和施工交接是否包含在本岗。",
          "roleB": "问清进场、安装和撤展是否归设计方。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "双向转岗",
          "roleA": "把动线能力用在展览，再补叙事和制作标注。",
          "roleB": "用展具落地经验转室内，再补长期用途、材料与照明。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "印厂收到旧名称，场馆也发现动线冲突",
      "summary": "教学情境把文字改动和空间复核放进同一条版本链。",
      "triggerLabel": "新版展名和旧版图纸需要对照：",
      "triggerBody": "内容方给出新标题，展台位置也可能压到保留区。",
      "triggerCaveat": "两个变更不能相互替代，分别建立审查记录。",
      "rows": [
        {
          "stage": "核固定条件",
          "roleLabel": "室内图纸侧",
          "tone": "roleA",
          "verifiedFacts": "底图明确要保留主通道。",
          "openGaps": "变更后尚未由出图方复核。",
          "actionAndApproval": "在图上标冲突并交项目负责人复核。"
        },
        {
          "stage": "核内容到制作",
          "roleLabel": "展示图稿侧",
          "tone": "roleB",
          "verifiedFacts": "内容方已标注新版名称。",
          "openGaps": "制作端收到的文件是否同步仍待核。",
          "actionAndApproval": "将新版标题和位置建议一并发给现场对接人，等确认后交制作。"
        }
      ],
      "recoveryAcceptanceTitle": "给下一方的版本清单",
      "recoveryAcceptanceCriteria": "列出当前有效图纸、内容稿、待确认项和批准人。",
      "defenseLayerNote": "视觉稿里改完字，还要检查制作单与标签用的是否同一版。"
    },
    "payAndCerts": {
      "title": "大陆行业工资与专业训练",
      "summary": "两个行业参考覆盖的企事业总体不同，不能求职业工资差。",
      "salaryHeading": "国家统计局的两个不同观察口径",
      "salaryBody": "2025 年国家统计局规模以上企业就业人员年平均工资表 7 中，科学研究和技术服务业为 173,855 元，是室内侧引用的行业参考。\n\n布景与展陈侧引用文化、体育和娱乐业城镇非私营 129,447 元、私营 64,015 元的行业年平均工资。规模以上企业与城镇单位统计总体不同，两边都不是单职业工资。\n\n项目报价要分需求梳理、绘图和改版、现场配合与撤展等范围。如果是员工岗位，核底薪、绩效基数、加班和出差；独立接单则把外包、交件周期与返工费用另列。",
      "certs": [
        {
          "name": "专业学习路径",
          "officialScope": "教育部职业教育专业教学标准分别列出建筑室内设计和展示艺术设计。",
          "workplaceBoundary": "专业标准说明学习目标，与具体工程的签署、报审职责分别核对。",
          "verificationTips": "读对应专业标准，再向雇主核学历、提交成果和岗位权限。",
          "officialLinks": [
            {
              "label": "建筑设计类标准目录｜440106 建筑室内设计",
              "href": "https://www.moe.gov.cn/s78/A07/zcs_ztzl/2017_zt06/17zt06_bznr/bznr_zyjyzyjxbz/gdzyjy_zk/zk_tmjzdl/tmjzdl_jzsjl/",
              "note": "看图纸、材料和空间任务。"
            },
            {
              "label": "艺术设计类标准目录｜550110 展示艺术设计",
              "href": "https://www.moe.gov.cn/s78/A07/zcs_ztzl/2017_zt06/17zt06_bznr/bznr_zyjyzyjxbz/gdzyjy_zk/zk_whysdl/whysdl_yssjl/",
              "note": "看展示设计与制作训练。"
            }
          ]
        },
        {
          "name": "展陈设计的专业训练与项目审查",
          "officialScope": "教育部高职本科文化艺术大类专业简介可用来核对展示艺术设计的项目训练和培养方向。",
          "workplaceBoundary": "展陈作品集可以展示方案及打样能力。进场及结构、消防等验收责任仍须按场馆和具体项目确认。",
          "verificationTips": "让项目方说明谁看提案、谁复核安装图、哪些局部必须交有相应资格的单位。",
          "officialLinks": [
            {
              "label": "教育部高职本科文化艺术大类专业简介",
              "href": "https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/zyjyycrjys/zyjygjjxbztx/17zt06_bznr/bznr_zdzyxxzyml/gaozhiben/wenhua/202209/P020220905588984413087.pdf",
              "note": "查展示艺术设计的专业简介。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "核实岗位要求再比费用",
      "interviewChecklistQuestions": [
        {
          "label": "驻场与返工",
          "question": "需要跟现场修改、展具安装或撤场吗，额外天数怎么计？"
        },
        {
          "label": "版本与签署",
          "question": "谁定下一版，谁对外提交或签署？"
        }
      ]
    },
    "checklist": {
      "title": "作品集里想讲哪一种判断",
      "summary": "各选一项能展示的技能和一项能接受的工作条件。",
      "skillsHeading": "作品说清为什么改",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "用底图解释一条通行要求",
          "summary": "能说明来源、图纸位置和由谁核现场。",
          "interviewQuestions": [
            "岗位推进到施工阶段后，设计师要交哪些图？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "用制作图解释一个观看顺序",
          "summary": "从大纲追到标签、展柜与制作清单。",
          "interviewQuestions": [
            "制作团队采用哪个文件作为有效版本？"
          ]
        }
      ],
      "conditionsHeading": "工作时间与现场",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "节点更新",
          "summary": "看你是否接受客户复核后反复协调材料。",
          "interviewQuestions": [
            "修改会集中在方案还是施工配合阶段？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "开幕与安装时段",
          "summary": "看你是否愿意跟搭建和撤场。",
          "interviewQuestions": [
            "安装谁盯图纸和现场尺寸，有晚班如何安排？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "请举一个开工前必须经过正式签审的改动。"
      ],
      "crossTrackNote": "会绘图可以两边用，作品还要说明空间长期条件还是展示叙事决定了你的修改。",
      "offlinePrintHint": "带一个有改版过程的作品，把确认过的条件和后续责任标出来。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：给展柜换个停留点",
      "summary": "任选一轨。以教学尺寸作答，不据此设计真实场地。",
      "publicLinks": [
        {
          "label": "布景与展陈工作说明",
          "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm",
          "note": "用于角色背景，答题用下列图签。"
        }
      ],
      "factSummary": "图签 S6：主通道需留 2.0 米，甲展柜的当前停留区只留 1.5 米。顺序卡写甲第一、乙第二。备选 B 将甲的停留点向通道外移 0.6 米，不移动展柜也不改顺序。\n\n制作方还未核停留点可否落在新处。项目负责人批准新版。\n\n只用纸面 S6，不到现场施工。先在底图页把现有通道、保留底线和展柜次序标清。用差值核目前是否不足；在方案页列移动量、受影响的停留位置和仍未确定的制作条件。备选 B 仅为说清可以保留的图面安排，本题无其他场地的实测或规范。\n\n两条回件都留最后批准人，还没有制作方回条就留待查。不自行允诺展厅可以开放或图纸已经验收，提交时区分当前图、拟改图和审阅后才会生效的图。",
      "taskA": {
        "title": "室内侧提修改意见",
        "instruction": "算通道差值，写保留的底图条件、待查和批准人。"
      },
      "taskB": {
        "title": "展陈侧回传制作需求",
        "instruction": "算差值，选一个保留顺序的方案，写待查与批准人。"
      },
      "rubricTitle": "对照纸面图签评分",
      "rubricPassRule": "符合两项共用及本轨一项即可。",
      "rubricItems": [
        "共用：从图签复算通道宽度差。",
        "共用：制作方核新位置，项目负责人批准。",
        "室内：主通道保留 2.0 米。",
        "展陈：选 B 且甲在乙之前。"
      ],
      "sampleAnswerA": "差值 2.0−1.5＝0.5 米。底图继续保留 2.0 米通道。请制作方核停留点新位置，项目负责人批准修订。 现状只留 1.5 米。修订页保留 2.0 米要求，待制作方核拟改停留位置，尺量和顺序都要回对应图版，不视为验收。",
      "sampleAnswerB": "通道短 0.5 米。选 B，甲仍先于乙；制作方未核新位置，待确认后报项目负责人批准。 方案 B 移 0.6 米、展柜不动。只推荐供审，在制作方没确认前保持拟议，不用纸面推算写可以开放。",
      "publicLinksHeading": "任务背景：",
      "factSummaryHeading": "展柜图签：",
      "sampleAnswerALabel": "室内侧回执：",
      "sampleAnswerBLabel": "展陈侧回执：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "把两种设计方向继续比深一点",
      "summary": "按还缺的求职信息选一个入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "更多岗位",
          "meta": "相邻空间设计",
          "tone": "neutral",
          "title": "看第三个空间设计岗位",
          "description": "对照长期使用、实体制作和现场交接怎么分。",
          "purposeHint": "扩大求职范围时参考",
          "ctaLabel": "寻找相关空间设计对照",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "准备面谈",
          "meta": "项目权限",
          "tone": "neutral",
          "title": "记录图纸发版问题",
          "description": "把方案修改、材料核对和制作签发分开记录。",
          "purposeHint": "投简历前核岗位描述",
          "ctaLabel": "保存设计交接问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣方向",
          "meta": "空间与叙事",
          "tone": "roleA",
          "title": "对照自己喜欢的设计任务",
          "description": "区分你偏好规划、材料协调还是把内容安排成场景。",
          "purposeHint": "不知道从哪个作品开始时参考",
          "ctaLabel": "探索空间工作兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "现场期限",
          "tone": "roleB",
          "title": "检视布置和交件节奏",
          "description": "看看驻场、客户反馈和开幕期限是否适合。",
          "purposeHint": "面试比较排期时使用",
          "ctaLabel": "评估项目工作方式",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两份单岗资料",
      "profileLinks": [
        {
          "label": "室内设计职业档案",
          "href": "/zh/career/jobs/interior-designers"
        },
        {
          "label": "布景与展陈职业资料",
          "href": "/zh/career/jobs/set-and-exhibit-designers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "怎么知道岗位做室内还是展陈？",
        "answer": "看图纸要解决的是长期使用、动线和材料，还是由内容和观众视线推动的展示安排。博物馆项目可以同时有两个分工。"
      },
      {
        "id": "pay",
        "question": "两个岗位的行业平均工资能直接比较吗？",
        "answer": "所引用的行业数据存在统计总体差异，不能按数字求岗位差。实际报价还需区分画图、改版、驻场和制作范围。拿同地区同职级的施工图岗与展陈制作岗比，问清施工图、现场复核和变更责任是否进入定级。\n\n按同城同项目规模比保底月薪与净项目报酬。项目先扣制作、运输、外包、返工，再除以约定的制作和现场时段，不把报销算工资。职级看是否参加设计复核和制作验收；只描图不累积这些决策记录。"
      },
      {
        "id": "approval",
        "question": "会出施工图就有签署权限吗？",
        "answer": "出图职责和正式签署、报审权限需要分开核。请雇主说明项目角色和适用要求。"
      },
      {
        "id": "switch",
        "question": "室内转展陈可以带什么作品？",
        "answer": "展示怎么用一张动线图安排参观顺序，再补内容情节、制作尺寸和版本交付。"
      },
      {
        "id": "automation",
        "question": "三维软件能自动认可展柜摆放吗？",
        "answer": "软件可以显示路线冲突或更新渲染。真实尺寸、现场落实和版本批准仍要由项目人员核对。"
      },
      {
        "id": "schedule",
        "question": "开幕附近的工作和普通设计有什么差别？",
        "answer": "检查有没有安装、现场调整与撤展安排，明确有多少额外工时以及谁能签发变更。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-pay",
        "title": "大陆行业统计原表",
        "links": [
          {
            "label": "文化体育娱乐与技术服务工资数据",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "对照表 2、5 与表 7 的不同总体。"
          }
        ]
      },
      {
        "id": "roles",
        "title": "设计任务参照",
        "links": [
          {
            "label": "室内职业的图纸与现场工作",
            "href": "https://www.bls.gov/ooh/arts-and-design/interior-designers.htm",
            "note": "查看职责和工作环境。"
          },
          {
            "label": "布景与展示职业的制作职责",
            "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm",
            "note": "查看展具和制作配合。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "interior-designers-vs-set-and-exhibit-designers",
    "locale": "en",
    "title": "Interior Designer vs. Set and Exhibit Designer: Who Owns the Room?",
    "description": "Compare room plans, finishes and long-term use with the story, sightlines and build package for a set or exhibit.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A gallery needs a clear path to its exit, but the first display stop narrows it. The interior designer protects the room's circulation and fixed conditions. The exhibit designer revises the display and viewing sequence, then makes the change legible to fabricators. Choose interiors if you want to design how a room works over time. Choose sets or exhibits if you want to translate a script or content brief into an audience experience.",
      "roleA": {
        "badgeTitle": "Interior Designers",
        "riasecLabel": "Holland top 3 ARC · profile code AR",
        "aliases": "Interior designer",
        "keywords": "Space planning, finish schedules, lighting coordination"
      },
      "roleB": {
        "badgeTitle": "Set and Exhibit Designers",
        "riasecLabel": "Holland top 3 AER · profile code A",
        "aliases": "Set designer, exhibit designer",
        "keywords": "Audience sightlines, labels, fabrication and installation"
      },
      "interviewBoundaryTitle": "Ask which drawing you would own",
      "interviewBoundaryQuestions": [
        "Who checks dimensions and fixed building constraints before the room plan is released?",
        "Who approves a display move that changes the content order or fabrication package?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report AR and A. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One gallery plan, two design packages",
      "summary": "Separate the long-term space constraints from the presentation decisions that the show can change.",
      "ariaLabel": "Interior constraints and presentation plans meet at dimensions and signed revision notes",
      "leftZoneTitle": "Coordinate the occupied room",
      "leftSteps": [
        {
          "title": "Understand use",
          "detail": "Document entrances, circulation, fixed services and the client brief."
        },
        {
          "title": "Coordinate choices",
          "detail": "Describe the finishes and lighting needs in a coordinated record."
        },
        {
          "title": "Issue room information",
          "detail": "Send a drawing with unresolved dimensions marked for confirmation."
        }
      ],
      "centerZoneTitle": "Two documents to exchange",
      "upperBridge": {
        "title": "Return the audience layout",
        "line1": "Mark viewing stops, case footprints and conflicts.",
        "line2": "Send a versioned revision for the shared review."
      },
      "lowerBridge": {
        "title": "Hand off the fixed constraints",
        "line1": "Provide dimensions, access points and the path to keep clear.",
        "line2": "Indicate the drawing version and the responsible design lead."
      },
      "rightZoneTitle": "Build a viewing sequence",
      "rightSteps": [
        {
          "title": "Read the story brief",
          "detail": "Identify the exhibit's sequence or the script's requirements."
        },
        {
          "title": "Fit the devices to the space",
          "detail": "Consider what the audience will see and where fabricators need dimensions."
        },
        {
          "title": "Issue the fabrication package",
          "detail": "Provide the revised placement, model or drawing and note pending approvals."
        }
      ]
    },
    "matrix": {
      "title": "Compare the two types of design work",
      "summary": "Open the last three rows to compare preparation, schedules and changing tracks.\n\nIndoor design and exhibit design can share a room drawing without assigning the same decisions. Interior staff can identify the intended use, required clearance, circulation, material constraints and where a professional review belongs. An exhibit designer can use the same drawing to set a visitor sequence, choose positions and communicate the arrangement to the people who build it. A temporary layout can fit a narrative on paper while still needing checks from the people who own the space.\n\nWork through one change before deciding which career suits you. If a display obstructs a route, the exhibit designer can propose a different viewing point and retain the sequence and visual goals. An interior designer can compare the resulting layout against the current building use and coordinated requirements. The teams can check which measurements are confirmed and who must review the next edition. The review should not treat a marked option as permission to enter, fabricate or reopen an actual location.\n\nA portfolio can show which part of the decision you own. For the interior sample, prepare an existing plan, a statement of intended use, a retained access condition and an open field check. For the exhibit sample, record a visitor perspective, sequence, selected props or fixtures, estimated preparation and what the build team still needs to verify. Share only original or authorized material. A useful reviewer can see how the proposed choice affects what someone can actually use.\n\nAsk how the employer organizes its first assignments. Some interior openings concentrate on drawings or specification records, while others involve coordination with a client, site staff and professional reviewers. Some exhibit openings concentrate on props or imagery while others include ordering, installation, staffing and removal. The position title cannot determine how much field work takes place or who signs a change. Request a written description and a shareable example.\n\nMovement between the roles can build from dimensions, materials and revision control. An interior designer entering exhibit work may need to learn how an installation supports a story, visitor action or camera view and how to hand details to fabricators. An exhibit designer entering interior work may need to learn lasting restrictions on use, building coordination and the scope of professional review. Identify which responsibilities a new employee actually owns before investing in a program or certificate.\n\nCheck the kind of rights and permissions that govern the job. Registration or a protected title applies under specific state rules and cannot be inferred from software use. A hired studio or venue may retain separate authority to approve use, fabrication or opening conditions. In an interview, ask who approves a revised plan and which field records form part of that decision. Use state and project sources rather than assuming that an informal design approval covers building work.\n\nPay can reflect site checks, long-term coordination, event hours, urgent changes and time spent preparing files. Compare guaranteed pay, paid review and travel, a contractor’s actual fees, revision costs and mandatory expenses on one calendar. Ask who can confirm a higher grade and whether it reflects independent details, coordination or an approved design package. A project budget describes several people’s work and cannot be treated as one designer’s pay.\n\nChoose an entry job by looking for an answer to what happens next. If a plan only gets a temporary recommendation, can you see the returned fabrication or facilities notes? If it is accepted, will you learn which information carried the decision? A focused work sample can record the first version and a later proposed change with verification and approval separated. That gives a stronger account of readiness than a list of display styles or modeling applications.\n\nPut two different revisions on your desk: a room change that affects everyday use and an installation change that affects what visitors see first. The interior revision should show requirements, clearances and the person who can verify it. The exhibit revision should show sequence, viewing point and what the fabricator needs to check. A client can respond to each proposal without approving the other. Find an entry role where you can learn why a revision was accepted.\n\nCompare an in-house venue role with a design studio or building team. One can provide different access to production, signage and delivery; another can provide experience coordinating a permanent space and reviewing drawings. Ask which tasks use reviewed dimensions, licensed or registered participation and evidence from another trade. A portfolio should state what was measured, what is only a candidate and who has authority to act.\n\nReview how an employer prices revisions and time on site. A plan check or material change can be paid as part of the role or as additional work. An exhibition’s setup, removal and schedule can be separate from design fees. Use written terms to link compensation and ownership rather than estimating a rate from project size.",
      "roleAColumn": "Occupied space",
      "roleBColumn": "Set or exhibit experience",
      "expandButtonLabel": "Show 3 more: Portfolio, Schedule, Moving across",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "First brief",
          "roleA": "A room's use, occupants, circulation and fixed conditions.",
          "roleB": "A scene or exhibit story, the viewing sequence and the build constraints.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Main deliverable",
          "roleA": "Room plans with finishes, lighting coordination and construction information.",
          "roleB": "Drawings or models for display, fabrication and installation.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Check at the point of conflict",
          "roleA": "Protect the room's required circulation and identify what another discipline must confirm.",
          "roleB": "Move or revise the element while preserving the story's must-have sequence.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Approval",
          "roleA": "Confirm who owns the room plan and who may sign or submit changes.",
          "roleB": "Confirm who can approve the show layout or authorize fabrication.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Portfolio",
          "roleA": "Show a layout, a material decision and a revision from the same project.",
          "roleB": "Show a content brief, model and marked-up drawing used for a build.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Schedule",
          "roleA": "Ask how client review and field visits fit the job.",
          "roleB": "Ask how opening, rehearsal, installation or teardown affect time on site.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Moving across",
          "roleA": "Circulation plans transfer; add storytelling and fabrication notation.",
          "roleB": "Installation coordination transfers; add long-term room programming and finish schedules.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A viewing stop starts to block the gallery path",
      "summary": "Use this illustrative gallery handoff to see who revises which drawing.",
      "triggerLabel": "A case fits; the standing zone does not: ",
      "triggerBody": "The case fits on the plan, but its marked stop overlaps circulation.",
      "triggerCaveat": "The initial fit check did not include the space occupied by viewers.",
      "rows": [
        {
          "stage": "State the room constraint",
          "roleLabel": "Interior planning",
          "tone": "roleA",
          "verifiedFacts": "The room drawing marks an entrance and protected path.",
          "openGaps": "The overlap needs review against a revised placement.",
          "actionAndApproval": "Protect the marked path and return the constraint to the layout owner."
        },
        {
          "stage": "Reissue the viewing layout",
          "roleLabel": "Exhibit design",
          "tone": "roleB",
          "verifiedFacts": "The viewing order calls for this case first.",
          "openGaps": "The build team has not confirmed the alternate position.",
          "actionAndApproval": "Show a proposed revision and let the project lead approve the coordinated drawing before the build."
        }
      ],
      "recoveryAcceptanceTitle": "What the lead reviews",
      "recoveryAcceptanceCriteria": "A coordinated space plan shows the clear route, viewing order, version and confirmation still needed.",
      "defenseLayerNote": "Sharing a floor plan does not pass approval authority or settle local requirements."
    },
    "payAndCerts": {
      "title": "U.S. wages, project fees and title rules",
      "summary": "Employee wage medians can be compared. Independent project fees need a separate comparison.",
      "salaryHeading": "May 2025 annual employee medians",
      "salaryBody": "May 2025 U.S. OEWS annual median wages were $67,190 for interior designers (27-1025) and $75,240 for set and exhibit designers (27-1027). National annual wage estimates in order P10, P25, P50, P75 and P90. Interior design: $41,420, $51,840, $67,190, $85,740, $114,140. Set and exhibit design: $41,750, $52,830, $75,240, $104,030, $135,410.\n\nThese are national employee wage estimates in U.S. dollars. The $8,050 difference does not include self-employment.\n\nFor project work, compare the net fee after reimbursable and unreimbursed costs and the time it covers, including setup, revisions and removal. Compare employee offers by pay period, site travel, promised overtime arrangements and the approval work assigned.",
      "certs": [
        {
          "name": "State title and scope rules",
          "officialScope": "New Jersey regulates the Certified Interior Designer title. Florida requires DBPR registration and a seal to sign and seal interior design documents for permitting. A design portfolio supports hiring; the permit role depends on the state and the scope of the project.",
          "workplaceBoundary": "Title certification is a separate question from what a project may require for signing or submissions.",
          "verificationTips": "Match the job title and work scope to the current state rules.",
          "officialLinks": [
            {
              "label": "New Jersey interior design title statute",
              "href": "https://www.njconsumeraffairs.gov/Statutes/interior-design-law.pdf",
              "note": "See the Certified Interior Designer provisions."
            },
            {
              "label": "Florida DBPR on interior design services",
              "href": "https://www2.myfloridalicense.com/services-requiring-a-dbpr-license/",
              "note": "Interior design entry separates general design from signing and sealing documents for permitting."
            }
          ]
        },
        {
          "name": "Set and exhibit design training",
          "officialScope": "BLS lists a bachelor’s in theater design, exhibit design or a related field as typical preparation and describes plans, models and CAD among relevant skills.",
          "workplaceBoundary": "A production or venue may set portfolio and project requirements. That selection does not grant authority to approve building, electrical or safety work.",
          "verificationTips": "Ask who reviews the initial concept and who must sign off on installation and venue compliance.",
          "officialLinks": [
            {
              "label": "BLS Set and Exhibit Designers: preparation",
              "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm#tab-4",
              "note": "See typical education and project preparation."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Confirm what the fee or salary covers",
      "interviewChecklistQuestions": [
        {
          "label": "Site and deadline",
          "question": "Does compensation cover opening-week or installation work, and how are extra days handled?"
        },
        {
          "label": "Revision authority",
          "question": "Who may approve design changes that affect fabrication or site conditions?"
        }
      ]
    },
    "checklist": {
      "title": "Pick which document you are most eager to develop",
      "summary": "Connect something from your portfolio to the work that will occupy your time.",
      "skillsHeading": "Show a decision in your portfolio",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Room plan with a durable constraint",
          "summary": "Show how a client function or circulation need affected the drawing.",
          "interviewQuestions": [
            "Would I carry the room plan through construction review?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Exhibit package with an audience decision",
          "summary": "Show how you translated content into placement and made a revision traceable.",
          "interviewQuestions": [
            "Would I work directly with the shop and on-site installers?"
          ]
        }
      ],
      "conditionsHeading": "What happens close to handoff",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Field measurements and client review",
          "summary": "Consider how much site work suits your week.",
          "interviewQuestions": [
            "Who coordinates site verification when the room conditions differ from the drawing?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Opening or production changes",
          "summary": "Consider the pace of final installation and adjustments.",
          "interviewQuestions": [
            "When are evening or weekend calls expected?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What can a new designer approve and what must be marked for review?"
      ],
      "crossTrackNote": "Shared drafting skills are useful. The room designer and the exhibit designer answer different questions with the drawing.",
      "offlinePrintHint": "Bring one before-and-after drawing and mark the brief, the revision and the person who approved it."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: save the main route",
      "summary": "Choose a package. Work from the dimensions in the training packet.",
      "publicLinks": [
        {
          "label": "BLS exhibit design work description",
          "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm",
          "note": "Read for role context; the exercise has complete materials below."
        }
      ],
      "factSummary": "Training gallery G3. Drawing S requires a clear 1.8 m path. Layout C places case P first. Its viewing area overlaps the path by 0.4 m, leaving a clear 1.4 m. The marked option B moves the stop by 0.5 m away from the path without moving the case or changing its place in the sequence. No fabrication clearance check has been recorded. \n\nThe project lead must approve any revised plan.\n\nWork from this paper diagram only. The room note records the required clear route, current clearance and a constraint to preserve. The exhibit note records the viewing order, the selected option and whatever remains unverified at the new stop. Keep the current diagram and candidate diagram separate. Neither a dimension on the study sheet nor a suggested viewing point establishes actual site approval.",
      "taskA": {
        "title": "Room designer note",
        "instruction": "State the path deficit and one constraint to retain. Write what still needs checking and who approves."
      },
      "taskB": {
        "title": "Exhibit designer note",
        "instruction": "State the path deficit, recommend a marked option that keeps the story order, and identify the remaining check and approver."
      },
      "rubricTitle": "Check the route, approval and your track",
      "rubricPassRule": "Use both shared checks and one of the track checks.",
      "rubricItems": [
        "Both: calculate the difference between required and available path width.",
        "Both: identify fabrication clearance as unverified and the lead as approver.",
        "Interior: preserve the 1.8 m minimum on the revised room drawing.",
        "Exhibit: use option B and retain case P first."
      ],
      "sampleAnswerA": "The route is 0.4 m below the drawing's requirement (1.8 − 1.4). Keep the 1.8 m clear zone on the room plan. Fabrication clearance has not been verified; the lead approves the coordinated revision. The new stop remains a drawing proposal until fabrication clearance is checked. Hold the original route requirement.",
      "sampleAnswerB": "There is a 0.4 m deficit. Option B shifts the stop 0.5 m on paper against the 0.4 m overlap and leaves case P first. Keep the clearance pending fabrication review. Flag the open fabrication check and submit the marked plan for approval by the project lead. Retain case P and its place in the sequence. Mark option B as a recommendation with the fabrication issue still open.",
      "publicLinksHeading": "Exhibit duty reference: ",
      "factSummaryHeading": "Gallery G3 sketch key: ",
      "sampleAnswerALabel": "Room note example: ",
      "sampleAnswerBLabel": "Exhibit note example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Make the next design search more specific",
      "summary": "Choose a tool for the question you still need to answer.",
      "cards": [
        {
          "id": "compare",
          "badge": "Explore",
          "meta": "Related studios",
          "tone": "neutral",
          "title": "Compare a third spatial design role",
          "description": "Check how another job balances long-term use, production and client review.",
          "purposeHint": "Use if you are also looking at an adjacent studio",
          "ctaLabel": "See another spatial design pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Prepare your portfolio",
          "tone": "neutral",
          "title": "Record a question about drawing authority",
          "description": "Capture a specific drawing or decision to ask about at interview.",
          "purposeHint": "Use to compare two studios",
          "ctaLabel": "Save a drawing approval question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Design activities",
          "tone": "roleA",
          "title": "Explore interest in spatial and visual tasks",
          "description": "Consider room programming, fabrication coordination and storytelling.",
          "purposeHint": "Use before choosing a portfolio emphasis",
          "ctaLabel": "Explore spatial design interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Project rhythm",
          "tone": "roleB",
          "title": "Assess site and deadline fit",
          "description": "Think about client meetings, site verification and opening deadlines.",
          "purposeHint": "Use when deciding between project environments",
          "ctaLabel": "Explore design project work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "The individual design occupations",
      "profileLinks": [
        {
          "label": "Interior design occupational profile",
          "href": "/en/career/jobs/interior-designers"
        },
        {
          "label": "Set and exhibit design occupational profile",
          "href": "/en/career/jobs/set-and-exhibit-designers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choice",
        "question": "When should I pick exhibits over interiors?",
        "answer": "Choose exhibit or set work if you want to build an audience experience around a story or script. Choose interiors if you want to design durable layouts and coordinate finishes, lighting and occupied use."
      },
      {
        "id": "pay",
        "question": "Can I compare my freelance exhibit fee with an interior salary?",
        "answer": "Compare fee, billable scope, expenses and time first. The employee median does not cover self-employed work or show what you will keep from a fee. For offers in the same market and grade, check whether you issue construction drawings, coordinate fabrication or only update renderings.\n\nCompare guaranteed employee pay at the same market and grade separately from net project fees. Subtract fabrication, outside labor, delivery and rework from the latter, then divide by the committed hours. Grade design ownership and vendor acceptance separately from drafting-only work."
      },
      {
        "id": "title",
        "question": "Does an interiors portfolio grant the right to use a certified title?",
        "answer": "No. For example, New Jersey has a regulated certified title. Check the state and the proposed duty before assuming what you can call yourself or submit."
      },
      {
        "id": "move",
        "question": "Which skills transfer between the two jobs?",
        "answer": "Drawing coordination, checking dimensions and communicating revisions transfer. Interiors adds long-term use and materials. Exhibit and set work adds audience experience, content and fabrication planning."
      },
      {
        "id": "tools",
        "question": "Can design software confirm a drawing for installation?",
        "answer": "It can track revisions and display a circulation conflict. The project team still checks measured conditions and has the revision approved."
      },
      {
        "id": "timing",
        "question": "What should I ask about installation week?",
        "answer": "Ask when you would need to be on site, who can request and approve changes, and whether breakdown or overnight work is part of the assignment."
      }
    ],
    "sourceGroups": [
      {
        "id": "work",
        "title": "Occupational work and pay",
        "links": [
          {
            "label": "BLS interior design work and wages",
            "href": "https://www.bls.gov/ooh/arts-and-design/interior-designers.htm",
            "note": "See What They Do and Pay."
          },
          {
            "label": "BLS set and exhibit design duties",
            "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm",
            "note": "See duties, work environment and pay separately."
          },
          {
            "label": "May 2025 exhibit and set designer wage row",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=270000&measure=13&occupation=271027&year=2025",
            "note": "National SOC 27-1027 median."
          },
          {
            "label": "Interior designer national OEWS profile",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=270000&measure=13&occupation=271025&year=2025",
            "note": "May 2025 U.S. national employee median for SOC 27-1025."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Interior design national wage data",
            "href": "https://www.onetonline.org/link/localwages/27-1025.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Set and exhibit design national wage data",
            "href": "https://www.onetonline.org/link/localwages/27-1027.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "interior-designers-vs-set-and-exhibit-designers",
    "locale": "zh-TW",
    "title": "室內設計師 vs 佈景與展場設計師：從動線到展具怎麼分工？",
    "description": "看室內設計如何處理長期空間使用，展場設計如何安排觀看與製作，並比較臺灣職缺可核對的待遇。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "展櫃放得進去，觀眾停下來看時卻擋住主要走道。室內設計師要維持出入口與空間使用條件。佈景與展場設計師要調整觀展位置，並把最新版交給製作團隊。喜歡做空間配置與材料協調，可以看室內設計。想讓劇本或展覽內容變成可觀看的場景，可以看佈景與展場職缺。",
      "roleA": {
        "badgeTitle": "室內設計師",
        "riasecLabel": "何倫 前三維 ARC · 檔案碼 AR",
        "aliases": "室內空間設計",
        "keywords": "丈量、動線、材料與圖說"
      },
      "roleB": {
        "badgeTitle": "佈景與展場設計師",
        "riasecLabel": "何倫 前三維 AER · 檔案碼 A",
        "aliases": "佈景設計、展場設計",
        "keywords": "觀展動線、故事、製作與佈展"
      },
      "interviewBoundaryTitle": "面談時問清兩張圖的負責人",
      "interviewBoundaryQuestions": [
        "誰維護包含出入口與固定條件的底圖？",
        "現場需要改展櫃或展籤時，哪個角色核對圖稿並通知製作？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 AR 與 A。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "同一個展場怎麼交付空間與內容",
      "summary": "用圖說版次把長期使用條件和展示配置連起來。",
      "ariaLabel": "空間圖說與展示配置透過動線和製作版本互相確認",
      "leftZoneTitle": "留出空間日常使用條件",
      "leftSteps": [
        {
          "title": "現況與需求",
          "detail": "核對入口、固定設施與場地用途。"
        },
        {
          "title": "協調材料和照明",
          "detail": "將影響施工或使用的條件標到圖說。"
        },
        {
          "title": "交付底圖",
          "detail": "將已確認與待丈量尺寸標清楚，再交展場端。"
        }
      ],
      "centerZoneTitle": "圖說上的兩次交接",
      "upperBridge": {
        "title": "回傳展示方案",
        "line1": "標展具、停留點和觀看順序。",
        "line2": "需要更動的地方統一送設計或場館主管確認。"
      },
      "lowerBridge": {
        "title": "標示不可占用的範圍",
        "line1": "保留主要走道與出入口條件。",
        "line2": "附上採用的圖說版本。"
      },
      "rightZoneTitle": "把內容整理成看得懂的場景",
      "rightSteps": [
        {
          "title": "讀劇本、展覽提要或展示簡報",
          "detail": "辨認觀眾先看到什麼，以及場景要傳達的資訊。"
        },
        {
          "title": "排視線和展具",
          "detail": "將觀看點、展示構件及佈展條件寫入配置。"
        },
        {
          "title": "更新製作資料",
          "detail": "同步校稿結果、尺寸與圖檔版本。"
        }
      ]
    },
    "matrix": {
      "title": "從交付圖說判斷徵才方向",
      "summary": "可再展開三列查看作品、現場與轉職。\n\n室內和展示可以共用現況圖，實際交不同的案。室內一側讀空間用途、通行、尺寸、材料及已核定的建築條件；展演一側讀展品順序、視線、停留、展具、文字和觀眾服務。裝展碰到走道重疊，可讓展務提出把停留點挪開的方案；室內仍要守住原圖的使用條件，並確認哪種改動須另送專業覆核。\n\n使用同一張底圖的事不宜合併成同一份批准。室內的正式圖說需核適用法規、業主、承辦與有資格人員；展陳圖可說器材、動線、施工或撤場前後，實際是否能放、可用哪個時段、會不會影響通行要回機構。若收到展覽工程的單價或活動日期，不能從價目上看全部位置均已量過、驗收完畢。\n\n作品可以先交一份空間圖和一份展品草圖。室內樣張標通路、分區、尺寸來源與新測繪點；展務樣張標敘事、進出順序、訪客停看和製作條件。先分已知、擬議、待核與審圖角色，不用真實案場的保密資料。遇到需測量、材料防火或設備責任的事，向有資格者核，不用在試做真的搭場。\n\n應徵時可問有哪些真正的實務方向。室內工作可能在住家、旅館、公司或門市，需要不同樣本與協作；展務可能在博物館、表演、影視或臨時活動，製作及撤場時間不同。問裝完後的回饋誰提供、有無施工或驗收人和作品能否經核公開。不要僅憑廣告上同一個繪圖工具當作職務一致。\n\n想從助理走向獨立，可比較不同文件的負責深度。室內可從改圖、材料整理轉到圖面與現場複核及業主確認。展陳可從搭設支援、視覺提案轉到可參觀的展點、敘事、展具及預算。工作的變化需要機構確認可承作項目，有些需專業訓練或資格。問遇到場地條件改變時怎樣停止或重新提案。\n\n待遇不只看畫的張數。受僱有固定薪、工時、外勤和其他津貼；接案有出圖、修改、材料、裝撤及超過期程是否計費。先核交通、軟體費及現場時段，確定哪幾項已有承諾。同一城市同職等比較之後，再看室內或展覽的一次實際案能累積多少可被覆核的能力。未確定的檔期不算全年穩定給付。\n\n若要從室內轉展務，可以帶現場尺寸、材質、動線和版本資料，補故事、視線及製作時間；展務轉室內需要看常態空間、設備、功能、法規與專業簽證。兩者對應的主管和使用者不同，問要交草圖、發包圖或使用建議。可用公開空間示意選擇，説明怎樣把問題送給適當的人。\n\n熟工具與懂場地也可用一次面談區分。問誰能改現用圖、誰和展具製作者確認、誰回頭向使用者說能不能用。進階工作常含可由下一位讀的版次和責任，只有整理出圖格式不一定接觸到重點。用兩張未含實際個資或業務的資料佐證，關鍵是查哪些證據、一級哪項決定由誰。\n\n室內需看居住、專業場所或公共空間的使用要求，展陳需看藏品、畫面、位置、製作及實際會經過的參觀者。兩份圖都寫易讀的尺寸與動線，但換一個理由會影響材料、尺度、設備和誰覆核。面談可用公開案例分情況說明，若只有擬議尺寸，先查哪位可實測並把結果和版號留給其他人。\n\n如果一個展動線要重新設計，留作品順序、空間要求、現場可查的尺寸及尚未有的製作證明。室內變更發包前，查有沒有專業人可覆核；展陳用可拆方案時，也要記放置、運送、搭裝及撤除的時段。真正的設計工作會把風險、負責人與範圍講清，能學到哪幾項要看雇主安排。\n\n比較設計師與展務的薪資，先請對方說是否要用自有軟體、配合外勤、做幾版及有無調課。可能還涉及預演或正式開放前的晚間安排。若做這些事在書面有計，對齊保底與工時；若尚未承諾，先獨立保留，避免將不同形式的事情一律列為月薪。\n\n成熟職位也可能要留哪種成品摘要。需要後續協調時，問來的是校圖、實地驗收回件或展具選擇及參觀回饋。知情、已審、獲批、已做完是不同狀態，按各自原件留進職涯資料。",
      "roleAColumn": "室內長期使用",
      "roleBColumn": "展場與佈景製作",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "先處理的需求",
          "roleA": "空間用途、通行、固定設施、材料與照明。",
          "roleB": "內容順序、觀看距離、呈現形式及場地限制。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "交件",
          "roleA": "平面圖、圖說、材料與照明資訊。",
          "roleB": "場景或展示配置、製作圖與佈展交接資料。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "遇到衝突",
          "roleA": "找出何處違反底圖的固定條件並通知相關專業。",
          "roleB": "調整配置或停留點，同時保留必須的內容順序。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "核准",
          "roleA": "確認由誰核定圖說、驗收及申報事項。",
          "roleB": "確認主辦方、場館或製作主管的核准權限。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "作品集",
          "roleA": "放一張圖呈現使用需求如何改變配置。",
          "roleB": "附一份策展或劇本需求，呈現一處製作決策。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "時間安排",
          "roleA": "問丈量、試樣和現場協調會占多少工作時間。",
          "roleB": "問佈展、開幕與撤展是否需要在場。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "轉換職務",
          "roleA": "動線與圖說能力可用，再學內容與展具製作。",
          "roleB": "製作與現場協調可以帶走，再學長期用途、材料和照明。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "場館要修展籤，也要保留主要走道",
      "summary": "紙上情境示範改版之後要通知哪些人。",
      "triggerLabel": "觀展停留點畫到保留區：",
      "triggerBody": "展場配置的停留點壓到圖說所標的走道，製作端也還沒收到新版展籤。",
      "triggerCaveat": "兩個衝突要分項確認，展籤改完不代表空間圖說已核定。",
      "rows": [
        {
          "stage": "留下固定條件",
          "roleLabel": "室內配置端",
          "tone": "roleA",
          "verifiedFacts": "底圖已有保留走道與入口。",
          "openGaps": "新版尺寸未確認。",
          "actionAndApproval": "將衝突點標回圖說並等專案窗口回覆。"
        },
        {
          "stage": "回傳內容與尺寸",
          "roleLabel": "展示製作端",
          "tone": "roleB",
          "verifiedFacts": "新版展籤已由內容方提供。",
          "openGaps": "展具和停留位置的最後版本未定。",
          "actionAndApproval": "把新版展籤和建議配置送主管，經確認再通知製作。"
        }
      ],
      "recoveryAcceptanceTitle": "專案窗口如何收件",
      "recoveryAcceptanceCriteria": "核對展示內容、通行、圖檔版本和哪些人還沒回覆。",
      "defenseLayerNote": "紙上練習的限制不代表真實場地的法定規格。"
    },
    "payAndCerts": {
      "title": "臺灣薪資原表和接案條件",
      "summary": "室內設計師有職類數字；佈景與展場端仍缺同口徑資料。",
      "salaryHeading": "室內設計師的兩筆調查資料",
      "salaryBody": "勞動部職類別薪資調查表 3 的室內設計師，平均經常性月薪為新臺幣 50,555 元（114 年 7 月），113 年平均全年薪資所得 71.0 萬元。表 15 限專門設計業，同職類分別為 49,985 元與 68.7 萬元。這些數字涵蓋調查所列有全時受僱身分的員工。\n\n本頁沒有找到對等涵蓋佈景與展場設計師的臺灣單職薪資，不能從這兩列推算兩職差額。\n\n比較聘用條件時拆開本薪、夜間佈展給付、外勤與年度給付；接案則另看製作外包、改版次數、工期和驗收付款。",
      "certs": [
        {
          "name": "受管制室內裝修",
          "officialScope": "專業設計技術人員可憑建築師證書，或持室內設計乙級以上技術士證並完成適用講習。施工技術人員另有建築師、土木或結構工程技師等路徑，也可依規定以相關乙級證照搭配講習申請。",
          "workplaceBoundary": "送審裝修圖說由開業建築師或專業設計技術人員署名。變更分間牆並被認定涉及公共安全時，須由開業建築師簽證。設計、施工和簽證各按登記範圍。",
          "verificationTips": "請僱用或委託單位以書面確認案型、送審人與應具資格。",
          "officialLinks": [
            {
              "label": "建築物室內裝修管理辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070148",
              "note": "查室內裝修業、專業技術人員、審查和許可。"
            },
            {
              "label": "建築物室內裝修管理辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0070148",
              "note": "第 16、17 條列設計與施工資格，第 25 條列裝修圖說的署名及簽證。"
            }
          ]
        },
        {
          "name": "舞台與展場設計專題",
          "officialScope": "北藝大劇場設計學系的課程包含劇場藝術設計、技術設計及舞台相關實作，提供舞台設計養成的實例。",
          "workplaceBoundary": "學歷與作品可供徵聘審查。展場施工、館方許可與驗收需要查清另外的規定和權責。",
          "verificationTips": "作品集保留平面、模型及變更說明，並問場館哪一方提供可用材料和進場限制。",
          "officialLinks": [
            {
              "label": "北藝大劇場設計學系招生介紹",
              "href": "https://admissionex.tnua.edu.tw/tnua/cac/introduction/",
              "note": "見科系課程和實務養成。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談與接案前查清條件",
      "interviewChecklistQuestions": [
        {
          "label": "駐場時間",
          "question": "丈量、佈置、開幕和撤場期間哪些時段要到，如何計費或補休？"
        },
        {
          "label": "設計權限",
          "question": "職缺是否包括簽認、申報、監工或只是圖說與現場協調？"
        }
      ]
    },
    "checklist": {
      "title": "用作品選擇空間設計的工作重點",
      "summary": "各挑一項能力和一項想確認的條件。",
      "skillsHeading": "作品呈現的具體取捨",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "拿一張底圖說明通行",
          "summary": "找一處因使用需求或現況而調整的配置。",
          "interviewQuestions": [
            "修訂圖說與材料表時，需要聯繫哪些專業？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "拿一張配置解釋觀眾到哪裡停",
          "summary": "追展示內容、展籤版次與製作圖如何連起來。",
          "interviewQuestions": [
            "內容改稿後，現場和製作團隊如何取得新版？"
          ]
        }
      ],
      "conditionsHeading": "看現場時間怎麼分",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "丈量與現場協調",
          "summary": "考慮能否配合工班、業主及設計圖說確認。",
          "interviewQuestions": [
            "哪個階段需要定期到現場？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "佈展與延長工時",
          "summary": "考慮自己是否能配合開幕前的趕工及撤場。",
          "interviewQuestions": [
            "大型展場跟小型專案的駐場要求是否不同？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "若有圖說和現場不一致，哪位同事可以核准變更？"
      ],
      "crossTrackNote": "會畫圖可在兩邊使用，作品要再說明是長期使用或敘事內容促成那次調整。",
      "offlinePrintHint": "面談帶一份已標來源與待確認欄位的設計案例。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：重排一處觀展停留點",
      "summary": "任選一軌，只依下方展場教學圖說作答。",
      "publicLinks": [
        {
          "label": "展示設計工作內容參考",
          "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm",
          "note": "閱讀角色背景即可，解題尺寸均在下面。"
        }
      ],
      "factSummary": "教學圖說 H8 要保留 1.6 公尺走道。甲櫃目前的停留區只留下 1.2 公尺。內容順序甲在乙前。方案乙將停留點向外移 0.5 公尺，遮入走道的部分便可移開，展櫃與順序不變。\n\n新位置尚未由製作方查核，展務主管核准改版。\n\n這是 H8 紙面比較，不是進場指示。把走道原要求、現圖可用寬度、展品順序及擬改停留點分欄。第一份回件寫寬度差及必須保留的底圖條件。第二份回件核擬改後能不能維持敘事順序，另列還要向製作方查哪一點。\n\n題面沒有給實地尺寸或公開動線許可，檢查結果放交付時由展務主管核定；不要將兩份擬議寫成已採用的配置。",
      "taskA": {
        "title": "室內端圖說便條",
        "instruction": "計算走道不足的寬度，寫必須保留的圖說條件、待查與核准人。"
      },
      "taskB": {
        "title": "展場端交接便條",
        "instruction": "計算寬度差，選合適方案，說明順序、待查與核准人。"
      },
      "rubricTitle": "確認三個答題重點",
      "rubricPassRule": "共用兩條及本軌一條都要符合。",
      "rubricItems": [
        "共用：用圖說尺寸計算不足的走道寬度。",
        "共用：製作方尚未確認新位置，展務主管核准改版。",
        "室內：保留走道 1.6 公尺。",
        "展場：用方案乙並保留甲先乙後。"
      ],
      "sampleAnswerA": "1.6 減 1.2，走道少 0.4 公尺。圖說保留 1.6 公尺，請製作方查新位置，最後由展務主管核准。 先以現圖差額註記，底圖仍用原要求。新停留點未有製作回件，不把擬改送成真正可用。",
      "sampleAnswerB": "差 0.4 公尺。選方案乙，甲依然先於乙。新位置交製作方查核，結果連同新版給展務主管核准。 方案乙只移停留點，保持櫃與次序，提交場地及製作確認，展務主管還未核准改版。",
      "publicLinksHeading": "展示職務：",
      "factSummaryHeading": "教學圖說摘錄：",
      "sampleAnswerALabel": "室內端便條：",
      "sampleAnswerBLabel": "展場端便條：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "替下一次設計職缺面談準備資料",
      "summary": "依尚未確認的工作內容選一個入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "看另一組",
          "meta": "相鄰設計職務",
          "tone": "neutral",
          "title": "比較不同空間工作",
          "description": "比較圖說、現場協調與內容製作的責任。",
          "purposeHint": "仍在看不同產業時使用",
          "ctaLabel": "換一組空間職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記錄條件",
          "meta": "設計交接問題",
          "tone": "neutral",
          "title": "寫下圖說與展具的責任",
          "description": "整理想問的丈量、動線與現場核准。",
          "purposeHint": "用在投履歷前",
          "ctaLabel": "記錄圖說交接問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索興趣",
          "meta": "何倫活動",
          "tone": "roleA",
          "title": "看看自己較喜歡哪種空間任務",
          "description": "從配置、內容閱讀與製作挑出比較有興趣的環節。",
          "purposeHint": "初次接觸這些工作時使用",
          "ctaLabel": "探索空間設計興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作節奏",
          "meta": "工期和現場",
          "tone": "roleB",
          "title": "比較協調與佈展節奏",
          "description": "評估改版、晚間進場與開幕期限會怎樣影響生活。",
          "purposeHint": "用來比較現有職缺",
          "ctaLabel": "檢視設計工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "各自的職務檔案",
      "profileLinks": [
        {
          "label": "室內設計師職務說明",
          "href": "/zh-TW/career/jobs/interior-designers"
        },
        {
          "label": "佈景與展場設計職務檔案",
          "href": "/zh-TW/career/jobs/set-and-exhibit-designers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "室內設計和佈景展場最容易在哪裡搞混？",
        "answer": "兩邊都會畫配置，但室內重點是空間用途與固定條件，展場端則要讓內容、視線和製作配合。"
      },
      {
        "id": "pay",
        "question": "同樣做設計，薪水能直接用同一份職類表比嗎？",
        "answer": "手邊的室內設計職類數字不能拿來代入展場。看兩份職缺時，請先分開月薪、加給、現場與成果核准責任。比同縣市、同職等的報價時，核是出施工圖說、跟佈展製作，還是只更新展示稿。\n\n同縣市同案型比較保證本薪與淨專案費。承作費先扣製作、運輸、外包和重作，再按承諾的工時折算，報銷不算本薪。定級看設計圖說和製作驗收的權責，單做描圖較少這類實績。"
      },
      {
        "id": "authority",
        "question": "負責畫圖可以簽核送審嗎？",
        "answer": "一般配置提案與受管制室內裝修的資格不同。後者要查室內裝修業登記、專業技術人員及審查許可，不能單憑公司要求你畫圖就推定有資格簽認。"
      },
      {
        "id": "move",
        "question": "從佈景轉室內，哪一類經驗能用？",
        "answer": "修正現場問題、對圖和製作溝通都可沿用，另補材料、照明細節與長期空間用途。"
      },
      {
        "id": "digital",
        "question": "模型軟體能獨立確認展具可裝嗎？",
        "answer": "能幫忙比對配置和版次。團隊仍須核實尺寸、安裝條件及使用限制，並取得有權人員核准。"
      },
      {
        "id": "timing",
        "question": "面談要先問設計時間還是佈展工時？",
        "answer": "可以問兩項的分工。是否跟著佈展、開幕和撤場，會改變時段、計薪與需要到場的天數。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw",
        "title": "臺灣職類薪資調查",
        "links": [
          {
            "label": "表 3 各行業室內設計師列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "114 年 7 月月薪和 113 年全年所得分欄。"
          },
          {
            "label": "表 15 專門設計業職類列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "確認行業子列與逐職類範圍。"
          }
        ]
      },
      {
        "id": "work",
        "title": "工作內容參考",
        "links": [
          {
            "label": "室內設計職務與交件",
            "href": "https://www.bls.gov/ooh/arts-and-design/interior-designers.htm",
            "note": "參考空間和使用需求的分工。"
          },
          {
            "label": "佈景與展場製作職務",
            "href": "https://www.bls.gov/ooh/arts-and-design/set-and-exhibit-designers.htm",
            "note": "可參考內容、佈展與製作工作。"
          }
        ]
      },
      {
        "id": "taiwan-occupational-approval-boundary",
        "title": "適用職責和正式審查原規定",
        "links": [
          {
            "label": "臺灣建築物室內裝修適用範圍",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=D0070148",
            "note": "查室內裝修的定義、從業者、審查與許可，不能以展覽名稱推定適用或免除。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "investment-fund-managers-vs-treasurers-and-controllers",
    "locale": "zh",
    "title": "投资基金经理 vs 司库与财务控制员：账上有，不等于钱可用",
    "description": "比较组合决策、资金头寸与财务对账，理解到账、入账、付款和授权是怎样分开的。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一笔款已经登记，银行回单却没出来，赎回明天到期。基金经理要判断组合计划能否在合同和限额内执行。司库确认钱何时可付，财务控制员解释台账为什么和回单不同。若想做组合与风险判断，先看基金路径。若更喜欢验证资金和账目、安排付款和审核，先看司库或财控。",
      "roleA": {
        "badgeTitle": "投资基金经理",
        "riasecLabel": "霍兰德 前三维 ECI",
        "aliases": "基金经理、投资组合管理",
        "keywords": "组合限额、赎回、决策理由"
      },
      "roleB": {
        "badgeTitle": "司库与财务控制员",
        "riasecLabel": "霍兰德 前三维 CES · 档案码 CE",
        "aliases": "资金主管、财务控制",
        "keywords": "头寸、付款、对账和内控"
      },
      "interviewBoundaryTitle": "看清资金、账务和投资授权",
      "interviewBoundaryQuestions": [
        "谁批突破组合限额的例外事项？",
        "银行还没确认到账时，谁可以签发付款指令？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECI 与 CE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "现金预测如何加入组合判断",
      "summary": "先对上日期和资金状态，再看哪种决定能由谁提出。",
      "ariaLabel": "组合侧提到期义务，资金与财控侧回传到账状态和内控记录",
      "leftZoneTitle": "组合侧写清授权与假设",
      "leftSteps": [
        {
          "title": "列清到期事项",
          "detail": "在组合判断中写出限额、赎回和预计资金。"
        },
        {
          "title": "检查假设",
          "detail": "分开银行确认与预计流入，列有无到账的两种判断。"
        },
        {
          "title": "提出组合意见",
          "detail": "说明方案的适用条件和需要升级的决定。"
        }
      ],
      "centerZoneTitle": "两份互相补充的记录",
      "upperBridge": {
        "title": "回传实际头寸",
        "line1": "列可用余额及预期结算时点。",
        "line2": "财控同时记录本次台账和银行材料的差异。"
      },
      "lowerBridge": {
        "title": "发回风险与期限",
        "line1": "标注赎回时点、可用现金口径与仍缺的材料。",
        "line2": "超权限事项交指定审批人。"
      },
      "rightZoneTitle": "资金与财控侧验证可用性",
      "rightSteps": [
        {
          "title": "区分银行确认与账务登记",
          "detail": "按时间查余额、回单、台账与待付清单。"
        },
        {
          "title": "解释资金状态",
          "detail": "列已扣、在途、预计和已可用项。"
        },
        {
          "title": "提交有权处理的人",
          "detail": "司库更新资金预案，财控保留对账和必要的复核记录。"
        }
      ]
    },
    "matrix": {
      "title": "三类金融工作各能定什么",
      "summary": "展开可看作品集、工作节奏与转岗。\n\n基金投资和司库、财务控制可以讨论同一笔资金，要回答的却是用途不同。组合人员看约定、投资比例、流动性以及需要何时支持申购赎回；资金岗核银行可用余额、可能的敞口、付款和回执；财务控制核入账、对账和内部批准。台账有入账不能直接写已经能动用，组合可行也不代表正式可交易或付款。\n\n遇到赎回或大额付款，不同岗位应把时间、金额与责任写清。在承诺前先核资金截止与现可用项。投资侧可报告有待确认的情境、可能需要调整的投资安排，并让有权的人看；司库／财控侧则保留已记、待到账、银行确认及负责编制记录的权限。若只收到客户或同事口头消息，继续核具体落账，不放行任何交易。\n\n作品可以用两份自制台账说明工作决策。投资端列所有权、用途、时间与约束，写风险或需使用的证据和假设；司库端列账面、已清算、可用条件和待确认事项，让管理者能对照同一时段。资料中的返回状态只是纸上信息，不能用来拟定真实操作。监管许可、商业条款、内部授权和实际批准各自证明。\n\n选职位时看雇主是公募或私募管理、银行、企业总部、服务机构或同一组公司。投资岗位可能做研究、组合协助、绩效核算或授权决策；司库及控制端可能做付款支持、流动性、预算、财务报告与内部控制。问有没有带教、看得到哪份审批以及能否跟到结论；不能从“经理”两字认定管理资金规模或独立决策。\n\n核能不能跨岗，需要看已有能力如何迁移。组合人员熟时间、现金安排和场景，但转财控要学总账、报告、付款权限及审计；司库转组合要补产品条款、投资限制、组合风险和能否对客户作何说明。证书如专业水平，不等同注册与签发。带一个不含真实资产信息的纸面情况，展示会查谁最终批准。\n\n比较待遇把保底、绩效、递延、可能追回、项目补助、执业培训与实际工时拆开。考虑是否要处理时点外报告、跨市场、周末付款或跨时区协调，具体以岗位合同与排班为准。奖金与某项业绩的联系看正式规定，不把资产管理规模、公司获利、审批总额随意换算为个人收入。\n\n再看入行的低附加值任务。只汇总报告、转录金额或按模板公告可能练到准确性，但不见得看到用途、风险、复核或付款。若职位可参与开例外、读原件、对接内控与管理，可更快理解什么决定已合规。向面试者核单个过去案如何回来、是不是可以看反馈、是否明确后续谁对原件负责。\n\n遇到组合资产与企业资金同时需要核，用汇总期和计价范围分开记录。单日的可用资金是某一时点数据，不能直接代替季度预算或投资策略。出现在同一报告的值也可能一个来自银行、一个来自分析假设。先标足哪些还不能用、谁可批准改变递进，在相同聘期内比较实际工作量。\n\n看一个待支付项目，首先区分这个日期是会计记账、银行确认、可动用还是合同要求。投资经理在同一时间有投资限制、组合或产品义务、需核的假设，不得将条件计划当已向客户成立；司库看账户、时点、拨付及由谁核；财控检查收付、凭据与适用内控。共同的现金数字不让这三项含义合并。\n\n求职可以把两份岗位的监督与证照写在同一便笺比较。对碰投资组合或受监管认知，查当地、机构及产品适用的规则；对负责内部财务、账户和核准付款，查书面授权及可执行范围。雇主期望哪项可提供训练，是否报销，和市场统计划分无关。\n\n面谈可问最近变更发生在预计到账、书面审批或实际支付的哪一期。能参与一起核余额或评估组合的人，得到的技能与只维护报表不同。有资料给受托人或外部时再核数据权限。用有监督和可见回件的项目比较未来一年角色价值。",
      "roleAColumn": "基金组合决策",
      "roleBColumn": "司库与财控",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "首要问题",
          "roleA": "组合是否在基金合同与授权内满足目标和到期义务？",
          "roleB": "何时实际可付款，账上记录为什么和银行不同？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "日常交付",
          "roleA": "组合决策理由、风险与现金假设。",
          "roleB": "资金预测、付款审核材料或对账与内控记录。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "依据",
          "roleA": "投资目标、敞口、限额、结算时点。",
          "roleB": "银行余额、回单、付款队列与账簿。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "审批",
          "roleA": "做组合决定或按限额向有权人员提交。",
          "roleB": "资金审批和会计审核可以分别由不同责任人处理。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "面试作品",
          "roleA": "解释一项赎回怎样影响组合和现金要求。",
          "roleB": "用示例记录说明预计、过账和到账三者的区别。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作节奏",
          "roleA": "查投研会议、风险复核和结算节点。",
          "roleB": "查资金排期、关账及报告周期，确认是不是同一岗位承接。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "转岗补课",
          "roleA": "已有资金判断可用，再补会计口径和内控流程。",
          "roleB": "已有头寸和证据经验可用，再补组合限额和风险分析。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "台账已登记，到账仍待确认",
      "summary": "教学案例把赎回、会计记录和银行信息放在同一时序上。",
      "triggerLabel": "预计收款晚于需要确认的节点：",
      "triggerBody": "台账有一笔款，银行未确认，赎回期限已在通知中列明。",
      "triggerCaveat": "提交两种方案时分别写清现金是否已可用。",
      "rows": [
        {
          "stage": "把到账假设写入组合说明",
          "roleLabel": "基金经理侧",
          "tone": "roleA",
          "verifiedFacts": "赎回日期和币种已确定。",
          "openGaps": "当前记录不能确认预计款可按时用。",
          "actionAndApproval": "给出条件判断并向有权限的人提交。"
        },
        {
          "stage": "验证回单和对账差异",
          "roleLabel": "资金与财控侧",
          "tone": "roleB",
          "verifiedFacts": "台账存在一笔应收记录。",
          "openGaps": "缺可用余额变化的佐证。",
          "actionAndApproval": "把预计到账单独标注并通知等待资金确认的人。"
        }
      ],
      "recoveryAcceptanceTitle": "交接达到什么状态",
      "recoveryAcceptanceCriteria": "记录须标明现金、到期、待核项及决策负责人。",
      "defenseLayerNote": "对账完成也可能仍有在途款，不用一份对账单代替支付确认。"
    },
    "payAndCerts": {
      "title": "大陆金融业工资与岗位责任",
      "summary": "两岗同引金融业工资，个别岗位的固定薪、绩效制度和授权仍须展开比较。",
      "salaryHeading": "同一套金融业城镇单位年均数据",
      "salaryBody": "2025 年国家统计局表 2 与表 5：金融业城镇非私营单位就业人员税前年平均工资 211,164 元，城镇私营单位 140,451 元。两岗引用同一背景，无独立职业工资差。\n\n应聘时比较同城、同期的固定薪，再将奖金周期、绩效条件和回拨规则分开。\n\n投资岗核何种组合工作进入考核；司库或财控岗核资金安排、授权或报告质量是否影响职级。同时确认是否仅做数据汇总。",
      "certs": [
        {
          "name": "公募基金经理任职注册",
          "officialScope": "基金业协会自律规则对公募基金经理等投资管理人员的任职注册设有条件。",
          "workplaceBoundary": "适用规章要求流动性风险评估与监测岗位独立于投资管理部门，基金经理承担相应直接责任。具体产品审批流程仍须核机构制度。",
          "verificationTips": "核目标基金、人员注册和雇主的授权流程，不能把教学例外安排当成真实机构规则。",
          "officialLinks": [
            {
              "label": "公募基金投资管理人员注册自律规则",
              "href": "https://fg.amac.org.cn/governmentrules_3854/zcgz_zlgz/zlgz_cyry/zlgz_cyry_zzgl/202606/t20260617_27846.html",
              "note": "核注册办理、注册条件及岗位范围。"
            },
            {
              "label": "公募开放式基金流动性风险管理规定",
              "href": "https://www.csrc.gov.cn/csrc/c101877/c1029552/content.shtml",
              "note": "见流动性监测岗位与基金经理责任。"
            }
          ]
        },
        {
          "name": "企业财资业务的内控授权",
          "officialScope": "财政部资金活动应用指引明确企业资金活动的授权审批及不相容岗位分离。",
          "workplaceBoundary": "财资岗据内部授权编制资金计划、核对账务和办理支付流程。公募基金投资任职另受基金自律规则约束。",
          "verificationTips": "询问谁编制资金计划、谁复核、谁签支付，以及替岗时需何种书面授权。",
          "officialLinks": [
            {
              "label": "财政部资金活动内控应用指引解读",
              "href": "https://kjs.mof.gov.cn/zhengcejiedu/201005/t20100528_320204.htm",
              "note": "查职责权限与资金收支审批。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈拆开定级和奖金",
      "interviewChecklistQuestions": [
        {
          "label": "职级权限",
          "question": "是整理投研数据、建议组合变化，还是在权限内决定？"
        },
        {
          "label": "考核依据",
          "question": "资金计划和月末报表分别由谁审核，实际考核哪一项？"
        }
      ]
    },
    "checklist": {
      "title": "喜欢组合判断还是喜欢把账和资金弄清楚",
      "summary": "各选一条能展示的技能与工作节奏。",
      "skillsHeading": "可核对的作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "写有条件的组合说明",
          "summary": "从目标约束、金额和结算预期说明可行判断。",
          "interviewQuestions": [
            "研究员建议超出限额时，谁接收风险说明？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "解释台账与回单差异",
          "summary": "写清已登记、在途和银行可用金额，能逐项回查。",
          "interviewQuestions": [
            "账务确认和资金调拨是两个职位分别办吗？"
          ]
        }
      ],
      "conditionsHeading": "工作节奏",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "风险与投委会",
          "summary": "了解多长时间整理一次敞口和流动性判断。",
          "interviewQuestions": [
            "临近赎回时，是否需要另做短期资金方案？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "资金排期与关账",
          "summary": "考虑是否适合反复核单据、跟付款审批。",
          "interviewQuestions": [
            "月末遇到款项未达如何安排复核和日报？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "谁有权限把预测款纳入当日付款计划？"
      ],
      "crossTrackNote": "看职位描述中真正能作出的判断，再对照你想积累的作品。",
      "offlinePrintHint": "面谈带一条从期初余额到可用现金的例子，指出核对人与审批人。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：一笔未到账的应收",
      "summary": "选组合或资金线。下方金额只用于教学判断，不涉及真实资金操作。",
      "publicLinks": [
        {
          "label": "基金管理任务参照",
          "href": "https://www.onetonline.org/link/details/11-3031.03",
          "note": "背景阅读，做题只需看下列教学表。"
        }
      ],
      "factSummary": "教学表 K2：周一 9 点可用余额 64 万元，台账另登记预计款 22 万元，银行没有到账确认。周二中午前应付赎回 80 万元。\n\n规则只计算实际可用余额。基金经理可写条件方案，司库／财控核回单与过账；资金委员会审批例外安排。\n\n只核 K2 纸面资金，明确同一笔预计款并非新增第二笔。先记银行可用余额与台账日期，标周二中午付款截止，保留到账尚不确定。基金经理交两个条件情境；司库财控写余额证据、有待银行确认的记录和谁核准例外。\n\n在草稿标识这不是可发送付款指令的文件。即使账务显示已记，新款仍须按题设时间证实可以使用；若证据晚到，向资金委员会报未决而不是认定缺口已补。",
      "taskA": {
        "title": "组合侧说明",
        "instruction": "分别算银行确认前的资金缺口，以及 22 万元全数到账可用后的余额，写明谁可批准例外。"
      },
      "taskB": {
        "title": "资金侧说明",
        "instruction": "算缺口，区分过账与可用资金，写要补的资料和例外权限。"
      },
      "rubricTitle": "三项验收条件",
      "rubricPassRule": "符合两项共用及本轨一项。",
      "rubricItems": [
        "共用：按已可用金额复算缺口。",
        "共用：指出资金委员会可批例外。",
        "组合：分别写预计款未到账的缺口及全额可用后的余额。",
        "资金：说明缺银行确认，未清款仍不计入。"
      ],
      "sampleAnswerA": "未到账时 80−64＝16 万元缺口。若 22 万元全额到账并可用，支付后 64+22−80＝6 万元。例外由资金委员会批准。 22 万元只用来写条件结果，不计当前可用余额。若截止前未能确认，仍按未到情境送委员会。",
      "sampleAnswerB": "缺 16 万元。22 万元只有台账记录，需银行回单或可用余额证据；先保留未到账状态。资金委员会决定例外安排。 留存原台账与银行核对项，记实际确认时点。即使是账务已经登记，也要等待可用状态，不在本题批准支付。",
      "publicLinksHeading": "任务出处：",
      "factSummaryHeading": "现金记录：",
      "sampleAnswerALabel": "组合意见示例：",
      "sampleAnswerBLabel": "资金意见示例：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "把金融岗位的权限继续问具体",
      "summary": "按你下一步想确认的职位情况找一个入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "比较岗位",
          "meta": "机构财务",
          "tone": "neutral",
          "title": "看看另一个资金或控制方向",
          "description": "调查预算、支付、结算与组合决策的工作区别。",
          "purposeHint": "考虑第三条方向时使用",
          "ctaLabel": "寻找其他金融职业对比",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记录问题",
          "meta": "权限边界",
          "tone": "neutral",
          "title": "写下组合与现金审批问题",
          "description": "明确面谈要问的授权、预测与报告责任。",
          "purposeHint": "用于对照两份招聘信息",
          "ctaLabel": "保留一条财务面谈问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "活动偏好",
          "meta": "霍兰德",
          "tone": "roleA",
          "title": "看看愿意一直核哪些信息",
          "description": "区分敞口判断、重复对账与跨部门资金沟通。",
          "purposeHint": "职业方向不确定时使用",
          "ctaLabel": "查看金融活动兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "会议与结算周期",
          "tone": "roleB",
          "title": "对照投资和财务节奏",
          "description": "考虑市场变动、付款期限及财务关闭周期。",
          "purposeHint": "适合对照用工条件",
          "ctaLabel": "探索金融决策节奏",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "分读职业档案",
      "profileLinks": [
        {
          "label": "投资基金经理岗位档案",
          "href": "/zh/career/jobs/investment-fund-managers"
        },
        {
          "label": "司库与财务控制员职业档案",
          "href": "/zh/career/jobs/treasurers-and-controllers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "司库和财务控制员工作一样吗？",
        "answer": "司库主要关心现金什么时候可用。财务控制员核账、报告与控制。基金经理则在授权内把这些输入转成组合决定。"
      },
      {
        "id": "pay",
        "question": "金融行业均值能比较哪个岗位好？",
        "answer": "行业表只有一套背景。比同城同周期的固定薪，再看绩效触发、授权责任和是否只负责整理材料。不要把有条件奖金当成保底。同城同职级比较时，核是否能签出组合决定、负责付款排期，或负责关账及内控意见。\n\n固定部分以同城同级保证计薪期计，再列递延、归属、兑现门槛和扣回。基金岗看是否承担配置建议和授权下的执行责任，资金岗看预测及流动性复核。纯录单、转报告与能复核差额的职责分开定级。"
      },
      {
        "id": "authority",
        "question": "账面记了应收，就可以批准付款吗？",
        "answer": "要核银行可用状态和批准权限。对账只确认财务记录与证据关系，付款计划还要资金确认。"
      },
      {
        "id": "entry",
        "question": "初次面谈该展示什么？",
        "answer": "投资方向展示如何在目标、限额和现金假设下做判断；资金和财控方向展示一份可重查的余额和差异说明。"
      },
      {
        "id": "technology",
        "question": "系统能自动确定资金可用吗？",
        "answer": "它能整理银行与台账数据。使用前仍应核到账状态、截止时间和授权记录。"
      },
      {
        "id": "switch",
        "question": "财务侧转基金管理，经验能复用吗？",
        "answer": "资金和核证经验可用。还应补组合限制、风险敞口和投资判断如何记录。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn",
        "title": "金融业工资范围",
        "links": [
          {
            "label": "金融业 2025 城镇单位分表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "表 2 与表 5 按单位行业及所有制分列。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "组合和财务分工",
        "links": [
          {
            "label": "基金投资记录任务",
            "href": "https://www.onetonline.org/link/details/11-3031.03",
            "note": "参考组合管理和投资决策。"
          },
          {
            "label": "司库与财控职责",
            "href": "https://www.onetonline.org/link/details/11-3031.01",
            "note": "查现金、资金报告和控制工作的不同。"
          }
        ]
      },
      {
        "id": "fund-governance",
        "title": "公募任职和流动性责任",
        "links": [
          {
            "label": "公募基金投资管理人员注册自律规则",
            "href": "https://fg.amac.org.cn/governmentrules_3854/zcgz_zlgz/zlgz_cyry/zlgz_cyry_zzgl/202606/t20260617_27846.html",
            "note": "核注册办理、注册条件及岗位范围。"
          },
          {
            "label": "公募开放式基金流动性风险管理规定",
            "href": "https://www.csrc.gov.cn/csrc/c101877/c1029552/content.shtml",
            "note": "见流动性监测岗位与基金经理责任。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "investment-fund-managers-vs-treasurers-and-controllers",
    "locale": "en",
    "title": "Fund Manager vs. Treasurer or Controller: Which Cash Decision Do You Own?",
    "description": "Compare portfolio decisions with treasury cash planning and controller oversight, using a redemption due before a receipt settles.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A fund has a redemption due tomorrow and a book entry for a receipt that has not reached the bank. The fund manager decides how to respond within the portfolio mandate. Treasury identifies cash that will actually be available, and the controller explains how the records reconcile. Choose fund management for portfolio judgment, treasury for funding and payment timing, or controllership for evidence and reporting.",
      "roleA": {
        "badgeTitle": "Investment Fund Managers",
        "riasecLabel": "Holland top 3 ECI",
        "aliases": "Investment fund manager",
        "keywords": "Portfolio mandate, exposures, liquidity judgment"
      },
      "roleB": {
        "badgeTitle": "Treasurers and controllers",
        "riasecLabel": "Holland top 3 CES · profile code CE",
        "aliases": "Treasurer, controller",
        "keywords": "Cash availability, reconciliation, reporting controls"
      },
      "interviewBoundaryTitle": "Ask how the approval tree works",
      "interviewBoundaryQuestions": [
        "Who approves a portfolio exception?",
        "Who verifies a receipt and who can release funds?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECI and CE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One forecast, three responsibilities",
      "summary": "A booked amount becomes a useful decision input when its settlement status is explicit.",
      "ariaLabel": "Fund decision and corporate finance inputs meet in a cash availability handoff",
      "leftZoneTitle": "Test the portfolio plan",
      "leftSteps": [
        {
          "title": "Read the mandate",
          "detail": "Identify required limits and forecast obligations."
        },
        {
          "title": "Check timing",
          "detail": "Compare expected receipts and payments without treating forecasts as settled funds."
        },
        {
          "title": "Submit the rationale",
          "detail": "Record how the decision accounts for exposure, liquidity and authorization."
        }
      ],
      "centerZoneTitle": "A dated forecast travels both ways",
      "upperBridge": {
        "title": "Return available cash",
        "line1": "Show confirmed balances and settlement dates for treasury.",
        "line2": "Keep posting status and bank evidence distinguishable for the controller."
      },
      "lowerBridge": {
        "title": "Send back the portfolio decision",
        "line1": "List obligations, deadlines, and assumptions still open.",
        "line2": "Use the named approver for exceptions."
      },
      "rightZoneTitle": "Establish the finance evidence",
      "rightSteps": [
        {
          "title": "Separate cash from accounting",
          "detail": "Compare the bank record with the ledger and payment file."
        },
        {
          "title": "Communicate the timing",
          "detail": "Identify which receipts are cleared and which are expected."
        },
        {
          "title": "Document the approval gate",
          "detail": "Route any authorized funding or reporting action to its owner."
        }
      ]
    },
    "matrix": {
      "title": "Compare the decisions and the records behind them",
      "summary": "Expand for portfolio preparation, cycle timing and career moves.\n\nFollow a payment and a portfolio decision separately. A fund manager may need to relate a scheduled redemption to investment restrictions, expected settlement and current liquidity. A treasurer may need to know the money available by a specific cutoff. A controller may need to verify what has been posted and which approvals support it. Whether the same employee assists all three does not change which record supports each conclusion.\n\nUse a dated example in a portfolio. The investment note can state a contractual requirement, confirmed resources and a conditional plan. The cash or control note can state the ledger entry, bank status, transfer authority and what must still be confirmed. Do not treat expected settlement, a ledger entry and cleared availability as interchangeable. A paper record can demonstrate transparent judgment without promising a trade, payment, credit arrangement or change in exposure.\n\nAsk what part of the business a job owns. Portfolio staff can conduct investment research, support monitoring or work under an assigned committee process. Treasury staff can coordinate liquidity, banking and funding. Control staff can own close, financial evidence and process verification. A shared job description might combine some tasks while assigning sign-off separately. Verify registration, regulated activity, internal authority and training rather than inferring them from the word manager.\n\nAn entry opportunity becomes clearer if you follow a decision to its actual next owner. Can you prepare a short cash exception note, calculate a scenario and see what the reviewer asks for? Is there an opportunity to understand the mandate or only to format a report? Ask what can be shared with the committee or client, which files must stay inside the organization and whether there is an internal review for a role change.\n\nChanging teams can bring usable skills. Investment staff can bring a habit of tracing limits and effects to the portfolio record. Treasury staff can bring value date, payment support and stakeholder coordination. Control staff can bring evidence preservation, reconciliations and process discipline. Additional study should target actual job duties, from investment restrictions to banking operations or financial statements. A professional credential is distinct from regulator registration or authority to commit cash.\n\nCompare compensation by the employer’s actual calendar. The investment side may have a base salary and a variable award with conditions; the treasury and control side may have fixed pay, financial-close support or program responsibilities and a different bonus basis. Check eligible periods, deferral, possible reversal and training costs. Do not convert the value of assets managed or payments processed into a personal income figure.\n\nIf a role concerns coordination across locations or time zones, check the normal workday, cutoff records and coverage during leave. A participant can prepare a recommendation before it becomes eligible for the right reviewer, and that recommendation should identify unresolved evidence and authority. Lack of visibility into the outcome can be a real limitation if the aim is learning risk ownership. Read one anonymized work sample from before the decision and one from after it.\n\nFor a useful interview, ask who would own technical or commercial questions if a receipt arrives after a cutoff. One team may explain the effect on the plan; another may correct the bank evidence and notify an authorized person. Preserve the difference between a reported balance and permission to use it. These choices reveal the nature of the actual work without disclosing proprietary investments or executing any transaction.\n\nBefore comparing a portfolio desk and a treasury desk, look for the same date in several records. One may show when an amount was posted. Another may show when it cleared. A funding condition may specify when the money has to be available. The fund assistant can use the conditional plan to communicate risk. The treasury or control employee can verify the bank and accounting support. Neither a ledger entry nor a proposed plan should be represented as an authorized payment.\n\nLook at a first supervised assignment. Investment work may ask for exposure, timing or a source supporting a proposed allocation. Treasury work may ask for usable balance, known payments and who approves exceptional funding. Control work may ask whether reconciliation, evidence and authorizations match. Read how the company assigns these functions. The worker can identify an exception without owning the decision, and no portfolio should contain a real client’s data.\n\nCompare compensation with the actual holdings, work duties and the employer’s contract kept separate. Fund roles can have more than one way of rewarding work. Treasury and control roles can differ by banking coverage, close duties or audit support. Ask whether the guaranteed amount includes hours around cutoffs, whether variable pay is deferred and which expenses or training the employer covers. The size of a fund and the amount of a payment do not determine what an individual earns.\n\nAn interview can ask about a situation where cash to meet a deadline is uncertain. The correct work habit is to show both possible states and the record necessary for the next decision. A portfolio reviewer should be able to see the original amount, unchanged payment timing and recommended follow-up. Acknowledgment, clearance and transaction approval remain separate checkpoints. This shows the value of accurate records without soliciting investment advice.",
      "roleAColumn": "Portfolio mandate",
      "roleBColumn": "Cash and financial control",
      "expandButtonLabel": "Show 3 more: Portfolio task, Work cycle, Transition",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Primary decision",
          "roleA": "What positions or exposures fit the mandate given expected cash needs?",
          "roleB": "When is cash actually available, and how should the accounts show the balance?",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Deliverable",
          "roleA": "Investment rationale with limits and liquidity assumptions.",
          "roleB": "Treasury forecast or controller reconciliation and review record.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Working inputs",
          "roleA": "Mandate, exposures, expected redemptions and settlement dates.",
          "roleB": "Bank evidence, ledger records, commitments and approved payment files.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Approval",
          "roleA": "Decisions stay within delegated portfolio authority.",
          "roleB": "Treasury and controllership can have different approval roles and system access.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Portfolio task",
          "roleA": "Explain how a redemption changes a portfolio forecast.",
          "roleB": "Show a bank-to-ledger reconciliation with dates and an authorized response.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work cycle",
          "roleA": "Ask how risk review and mandate checks shape the week.",
          "roleB": "Ask how cash planning, month-end close and reporting deadlines divide the work.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Transition",
          "roleA": "Financial evidence and controls transfer, but learn the reporting process.",
          "roleB": "Cash analysis transfers, but learn investment mandates and portfolio exposures.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A book entry appears ahead of the bank receipt",
      "summary": "A training case shows what each desk can confirm before a redemption is due.",
      "triggerLabel": "Projected receipt has no bank confirmation: ",
      "triggerBody": "A ledger shows a receivable. The treasury record does not show a cleared receipt.",
      "triggerCaveat": "Separate an expected inflow from a settled amount.",
      "rows": [
        {
          "stage": "Update the portfolio assumption",
          "roleLabel": "Fund decision desk",
          "tone": "roleA",
          "verifiedFacts": "A redemption has a recorded due date.",
          "openGaps": "Additional funds may arrive, but settlement is not verified.",
          "actionAndApproval": "Send a dated base case and a conditional case through normal portfolio review."
        },
        {
          "stage": "Verify evidence and timing",
          "roleLabel": "Finance control desk",
          "tone": "roleB",
          "verifiedFacts": "An entry exists in the ledger.",
          "openGaps": "The bank has not confirmed availability.",
          "actionAndApproval": "Return the unconfirmed status, designate a follow-up owner and route any funding exception for approval."
        }
      ],
      "recoveryAcceptanceTitle": "Evidence to close the loop",
      "recoveryAcceptanceCriteria": "Both records state what is confirmed, what is conditional and who approves a change.",
      "defenseLayerNote": "Reconciliation can explain an entry without proving the funds can be spent."
    },
    "payAndCerts": {
      "title": "Financial manager wage data and actual responsibilities",
      "summary": "The national wage survey groups both roles under one parent occupation.",
      "salaryHeading": "May 2025 OEWS parent group only",
      "salaryBody": "For May 2025, U.S. OEWS reports a national median annual wage of $166,570 for Financial Managers (11-3031). Both profiles use that parent group. There are no separate national medians here for a fund manager and a treasurer or controller. National annual wage estimates in order P10, P25, P50, P75 and P90. Financial managers, common parent group: $94,310, $125,490, $166,570, $219,980, $323,270.\n\nNew York ($219,880) and Texas ($164,860) are also estimates for the same parent group, in different states. They cover wage-and-salary jobs in U.S. dollars, excluding self-employment and nonproduction bonuses. They cannot establish a role-level pay gap.\n\nFor an offer, compare guaranteed annual pay with separate performance terms and approval duties. Fund roles can tie metrics to a portfolio mandate; treasury and control roles can tie responsibilities to cash or reporting. Verify the actual scorecard rather than assuming an incentive.",
      "certs": [
        {
          "name": "Liquidity governance for covered funds",
          "officialScope": "SEC Rule 22e-4 establishes liquidity risk management programs for covered funds. The SEC guide describes designated administration and board oversight.",
          "workplaceBoundary": "A role on the investment or finance side follows the fund's program and assigned responsibilities. The training case assigns exception approval to its own committee.",
          "verificationTips": "Check whether the rule covers the fund and identify its designated program administrator and written approval policy.",
          "officialLinks": [
            {
              "label": "SEC liquidity risk management guide",
              "href": "https://www.sec.gov/files/secg-liquidity.htm",
              "note": "See Rule 22e-4 applicability, program administration and board oversight."
            }
          ]
        },
        {
          "name": "Certified Treasury Professional eligibility",
          "officialScope": "AFP describes qualifying corporate cash, treasury or finance experience for the CTP credential and publishes its eligibility routes.",
          "workplaceBoundary": "CTP recognizes professional preparation. Corporate payment, borrowing and reporting authority still comes from the organization.",
          "verificationTips": "Ask whether the employer requires the credential and which payment or liquidity decisions are delegated.",
          "officialLinks": [
            {
              "label": "AFP Certified Treasury Professional eligibility",
              "href": "https://ctpcert.financialprofessionals.org/before-you-apply/eligibility",
              "note": "Check experience and alternate eligibility routes."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Check how responsibility translates into an offer",
      "interviewChecklistQuestions": [
        {
          "label": "Bonus terms",
          "question": "What performance period, threshold and compliance conditions are used?"
        },
        {
          "label": "Role access",
          "question": "Does the job own a portfolio decision, payment authority or financial sign-off?"
        }
      ]
    },
    "checklist": {
      "title": "Choose the financial record you want to own",
      "summary": "Use a work sample to show the boundary between a decision and its evidence.",
      "skillsHeading": "Decision work you can demonstrate",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Document a liquidity assumption",
          "summary": "Label which balances are confirmed and which depend on future settlement.",
          "interviewQuestions": [
            "What exposure change matters most when a redemption is due?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Reconcile two records",
          "summary": "Explain what is available and why a different amount appears in the ledger.",
          "interviewQuestions": [
            "Who authorizes a payment if the forecast changes?"
          ]
        }
      ],
      "conditionsHeading": "Cycles to ask about",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Mandate and risk review",
          "summary": "Check how far ahead departures from the portfolio limits are reviewed.",
          "interviewQuestions": [
            "Does an investment committee approve exceptions?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Cash and close deadlines",
          "summary": "Check which days you would reconcile balances or prepare reports.",
          "interviewQuestions": [
            "Are treasury and controllership separate teams?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who receives the earliest warning if a projected receipt might miss a deadline?"
      ],
      "crossTrackNote": "The same cash number can answer a liquidity or an accounting question. Identify which question a role has authority to settle.",
      "offlinePrintHint": "Bring a sample report and mark who interprets, verifies and signs the decision."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: can the fund rely on this receipt?",
      "summary": "Choose a desk. Use the simulated cash records only; no investment recommendation is needed.",
      "publicLinks": [
        {
          "label": "O*NET fund management tasks",
          "href": "https://www.onetonline.org/link/details/11-3031.03",
          "note": "Background only. Use the training sheet to calculate."
        }
      ],
      "factSummary": "Cash sheet Q2. At 9:00 on Monday the bank shows $72,000 cleared. A $28,000 receipt is posted in the ledger but not cleared at the bank. A $90,000 redemption is due Tuesday at noon.\n\nThe rule permits counting only cleared cash. The fund manager may send a conditional plan; finance verifies posting versus clearance. Only the cash committee may approve exceptional funding.\n\nUse the Q2 desk sheet as of Monday 9:00. Put the bank amount, ledger-only receipt and Tuesday noon deadline in separate fields. State the timing and availability assumption behind the second calculation. In the finance note, link the ledger entry to a bank confirmation or leave it pending. This paper exercise does not authorize anyone to trade, borrow or start a payment.",
      "taskA": {
        "title": "Fund decision note",
        "instruction": "Calculate the shortfall while the receipt is pending and the balance if the full $28,000 clears before redemption. Identify the exception approver."
      },
      "taskB": {
        "title": "Finance review note",
        "instruction": "Calculate the gap, distinguish posting from clearance and identify what finance must confirm and who can approve the exception."
      },
      "rubricTitle": "Three checks per desk",
      "rubricPassRule": "Meet the two shared checks and the check assigned to your desk.",
      "rubricItems": [
        "Both: calculate the shortfall from the cleared amount.",
        "Both: name the cash committee as exception authority.",
        "Fund: show the pending-receipt shortfall and the balance after full clearance.",
        "Finance: distinguish a posted receipt from available bank cash and request clearance evidence."
      ],
      "sampleAnswerA": "Pending clearance, $90,000 − $72,000 leaves an $18,000 gap. If the full receipt clears in time, $72,000 + $28,000 − $90,000 leaves $10,000 after redemption. The cash committee approves exceptions. Treat clearance before the deadline as a condition. Keep the posted receipt out of the current available balance.",
      "sampleAnswerB": "Cleared balance is $72,000, so the gap is $18,000. The $28,000 posted receipt is not cleared. Request bank evidence and mark it pending. Cash committee approval is required for exceptional funding. Record a bank clearance time if it is obtained, preserving the original ledger entry. Until then, keep the gap open.",
      "publicLinksHeading": "Occupation reference: ",
      "factSummaryHeading": "Cash sheet Q2: ",
      "sampleAnswerALabel": "Fund note example: ",
      "sampleAnswerBLabel": "Finance note example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore other portfolio and finance decisions",
      "summary": "Choose a tool that lets you check one assumption about the work.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Explore finance roles",
          "tone": "neutral",
          "title": "Compare another cash or reporting role",
          "description": "See differences in who owns advice, bank evidence and sign-off.",
          "purposeHint": "Use when considering another finance path",
          "ctaLabel": "Find another finance pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Record",
          "meta": "Interview prompt",
          "tone": "neutral",
          "title": "Save a question about authority",
          "description": "Note who approves funding, exposure exceptions and reporting.",
          "purposeHint": "Use before speaking with a hiring manager",
          "ctaLabel": "Capture a finance approval question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Work activities",
          "tone": "roleA",
          "title": "Explore interest in portfolios or controls",
          "description": "Consider the difference between assessing exposures and validating evidence.",
          "purposeHint": "Use before focusing on a single path",
          "ctaLabel": "Explore finance task preference",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Reporting cycles",
          "tone": "roleB",
          "title": "Check your preferred decision rhythm",
          "description": "Compare market-driven review periods with funding and close deadlines.",
          "purposeHint": "Use when evaluating the actual work setting",
          "ctaLabel": "Explore decision pacing",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual finance occupations",
      "profileLinks": [
        {
          "label": "Investment fund managers occupation profile",
          "href": "/en/career/jobs/investment-fund-managers"
        },
        {
          "label": "Treasury and controllership occupation profile",
          "href": "/en/career/jobs/treasurers-and-controllers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "Why does one team care about settlement and another about the accounts?",
        "answer": "Settlement tells treasury whether cash is available. A controller checks what the records should show. The fund manager needs both to make a portfolio decision within the mandate."
      },
      {
        "id": "pay",
        "question": "Can I treat the national median as my expected base pay?",
        "answer": "It is one parent occupation figure. Compare same-market offers by guaranteed pay, compensation period and bonus rules. A role handling reconciliation only carries different responsibilities from delegated portfolio or funding decisions; verify how the job grade is defined. At the same grade and in the same city, verify which portfolio, payment or reporting sign-off would actually be assigned.\n\nCompare guaranteed base over the same pay periods and keep deferred compensation, vesting triggers and clawbacks separate. Evidence for grading includes portfolio recommendations within mandate or a cash forecast you can defend. A data-entry role has less responsibility than pricing or reviewing decisions."
      },
      {
        "id": "entry",
        "question": "Which work sample helps differentiate the tracks?",
        "answer": "For fund management, show the link between mandate, exposure and a decision note. For financial control or treasury, show a timed comparison of bank evidence, ledger entries and commitments."
      },
      {
        "id": "authority",
        "question": "Who can approve a cash exception?",
        "answer": "The documented authority holder decides. A person who prepared the forecast or signed a reconciliation does not necessarily control payment release."
      },
      {
        "id": "tech",
        "question": "Can finance dashboards determine whether funds are available?",
        "answer": "A dashboard can compare scheduled receipts and account feeds. Confirm whether the entry shows expected, posted or cleared activity before acting."
      },
      {
        "id": "switch",
        "question": "What transfers from treasury to fund management?",
        "answer": "Settlement timing and evidence review transfer. Add portfolio mandates, exposure analysis and documented investment decision authority."
      }
    ],
    "sourceGroups": [
      {
        "id": "roles",
        "title": "Occupational responsibilities",
        "links": [
          {
            "label": "Fund policy and portfolio work",
            "href": "https://www.onetonline.org/link/details/11-3031.03",
            "note": "Use the detailed occupational subrole."
          },
          {
            "label": "Treasury and controller tasks",
            "href": "https://www.onetonline.org/link/details/11-3031.01",
            "note": "Compare financing, cash and reporting duties."
          }
        ]
      },
      {
        "id": "pay",
        "title": "Parent occupation wage evidence",
        "links": [
          {
            "label": "New York financial manager pay",
            "href": "https://www.onetonline.org/link/localwages/11-3031.03?st=NY",
            "note": "Parent occupation 11-3031."
          },
          {
            "label": "Texas financial manager pay",
            "href": "https://www.onetonline.org/link/localwages/11-3031.01?st=TX",
            "note": "Same parent occupation, different state."
          },
          {
            "label": "OEWS coverage and pay measures",
            "href": "https://www.bls.gov/oes/methods_25.pdf",
            "note": "Check the basis for covered employee wages."
          }
        ]
      },
      {
        "id": "fund-governance",
        "title": "Covered-fund liquidity responsibilities",
        "links": [
          {
            "label": "SEC liquidity risk management guide",
            "href": "https://www.sec.gov/files/secg-liquidity.htm",
            "note": "See Rule 22e-4 applicability, program administration and board oversight."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Financial managers, common parent group national wage data",
            "href": "https://www.onetonline.org/link/localwages/11-3031.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "investment-fund-managers-vs-treasurers-and-controllers",
    "locale": "zh-TW",
    "title": "投信基金經理人 vs 財會控制主管與資金主管：確認誰能決定或核准",
    "description": "從贖回、預計入帳和銀行可用餘額，比較投資組合決策、資金調度與財務覆核的職務分工。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一筆贖回隔天就要付款，帳上有應收款，銀行卻還沒確認可動用。基金經理人要說明投資組合和現金需求如何符合基金授權。資金主管安排收付款，財會控制主管核對帳務和證據。先想你最想處理的是投資部位、可用資金，還是紀錄和財會控制。",
      "roleA": {
        "badgeTitle": "投信基金經理人",
        "riasecLabel": "何倫 前三維 ECI",
        "aliases": "基金經理人、投資組合經理",
        "keywords": "基金契約、投資部位、流動性"
      },
      "roleB": {
        "badgeTitle": "財會控制主管與資金主管",
        "riasecLabel": "何倫 前三維 CES · 檔案碼 CE",
        "aliases": "財會控制、資金管理",
        "keywords": "對帳、付款排程、現金預估"
      },
      "interviewBoundaryTitle": "確認誰能決定或核准",
      "interviewBoundaryQuestions": [
        "遇到投資組合超出原定限制，要交哪個層級？",
        "付款窗口、財會覆核與撥款核准各由誰負責？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECI 與 CE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "同一筆應收款在三份紀錄裡",
      "summary": "把基金期限、可用餘額和帳務狀態放到同一個時間點。",
      "ariaLabel": "基金側交期限與部位，財會及資金側回覆核對結果和可用餘額",
      "leftZoneTitle": "基金端整理決策條件",
      "leftSteps": [
        {
          "title": "確認到期與限制",
          "detail": "列出贖回、資金假設及投資部位限制。"
        },
        {
          "title": "分列條件",
          "detail": "把銀行已確認與尚未確認的款項分開。"
        },
        {
          "title": "交付決策記錄",
          "detail": "說明有哪些選擇取決於收到哪一筆證據。"
        }
      ],
      "centerZoneTitle": "現金與投資各自保留紀錄",
      "upperBridge": {
        "title": "回覆可用餘額",
        "line1": "資金窗口提供可動用金額和截止時間。",
        "line2": "財會端留存帳務與銀行證明的差異。"
      },
      "lowerBridge": {
        "title": "回傳期限和決策需求",
        "line1": "基金端交代贖回、限制與尚待核准的安排。",
        "line2": "需核准的例外轉給授權主管。"
      },
      "rightZoneTitle": "財會與資金端覆核",
      "rightSteps": [
        {
          "title": "把已扣、在途和入帳分開",
          "detail": "逐項對照銀行證明和帳務資料。"
        },
        {
          "title": "標記待補項目",
          "detail": "說明哪筆款已可用、哪筆是預計。"
        },
        {
          "title": "依權責送出",
          "detail": "把對帳差異及付款所需文件分別交給對應窗口。"
        }
      ]
    },
    "matrix": {
      "title": "看三種金融責任如何放進同一張表",
      "summary": "展開末三列可比較作品、工作周期與轉職。\n\n基金經理與財會或司庫可能同時接到贖回和資金資訊，但各要核不同事。基金端看適用契約、組合限制、時間和可用的安排。資金端查銀行可用額度、過帳和實際可動用時間，財務控制端核科目、授權、支出和證據。同一筆款可在帳上看到且銀行尚未結清，不代表已經能支付。\n\n可用同一張非真實案例的時程做兩份回件。投資側先列遇到哪個資金使用期限、若有新增流動性資源可能做什麼、還要由誰確認。資金側先列銀行、帳務、可能的入帳及可動用時點與適用條件。沒有截止前的確認時，情境仍只是推算；不直接用它發起交易、付款或對客戶承諾。\n\n職缺可在投信、基金管理、銀行、企業總部、共同服務或財會。投資端可能做研究、組合跟進、績效、資產及內部風險；司庫端可能核資金、期間和銀行記錄；財控可能負責對帳、內部制度及文件。職位名稱可能互用，真正工作看每天需交的資料、下一位覆核和是否有對外授權。\n\n初期的工作可先比較有沒有機會看回覆。制式彙整、匯出帳務或交資料，會練完整性，未必參與資金用途與風險判斷。從基金研究和回算開始也能轉控制，需再學銀行版本、內控與付款節點。司庫或財控轉基金，需補投資規範、申贖、績效和資產角色，再問哪一項依法有資格要求。\n\n作品集避免使用真實帳戶、資產價值、客戶或私有交易資料。自製一份到帳與會計時間不同的文件，列哪些確認、有什麼證據、要等何人核可。基金側判斷期限及用途，資金端核可用與支付授權。展示能還原當時欄位與回覆分工，也寫緊急項是提報還是最後決定。\n\n待遇先分固定薪、獎金與遞延，另核工時、業績、基金規模、公司的內控責任與培訓費，不把同一個金額當直接年薪。管理資產與個人待遇之間有書面給付條件才採用。查跨市場、夜間關帳、臨時協調及特別專案是否計酬，以同縣市同等級書面保障作第一欄。\n\n用面談來查哪些工作有專業權限。投資端看需不需要登錄、會議授權以及可接觸哪個產品；資金與財控端看付款、用印、帳務確認及對外會計有何區別。即使只做分析，也要問看得見哪些後續、由誰指出建議中的限制。見得到結果和能承諾結果分開算。\n\n若兩個雇主都說經常有緊急資金任務，請看實際時段表與補償。少有的例外不能顯示整體工作時數或代表某行業較刺激。作品也要留目前、可能與已核三個階段，說明收到新資料後如何不動原紀錄而轉下一級，讓面談者看出你適合哪類管理任務。\n\n應徵時可核三種不同的時間。投資端需要掌握契約與資產可用證據，資金端需查銀行確認和是否能用，財控端留會計記帳及有權支持。不是對方附上報表就能確定當日有款。即使要擬備案，先留原截止和拿到的材料，等授權確認再更新。\n\n獨立工作或當助理的責任也值得另看。只幫忙更改試算表、放資料夾的職缺，和能記下當時憑據、提出受約束的方案及看到實際政策回饋不同。若可參與會議，先問需不需要資格、誰能決定、何種資料可供約定的對象，不把團隊權限當個人資格。\n\n工作逐步增加責任，會先在哪份文件有名字，要確實查。基金側常要核組合、申贖或風險資料，資金與財務控制還要看現金、授權、付款、資訊與帳、結算。參與與最終決策分開，若兩份工作同時有證照門檻，問是法定行為、訓練、團隊期待還是職等。\n\n實際待遇有時包含保底、年底支給、績效、延遲及部門決定，不是一人完成所有準備時段都有額外給付。把核對時點、跨區工作、必要訓練和差旅費放到相同聘期。基金或公司賺多少不會自動證明每位人員能得到多少，依制度條款找可復算的保證值。\n\n比較基金與資金職缺的角色時，查誰負責記入當天確認及何人可例外核可。",
      "roleAColumn": "投資部位與基金",
      "roleBColumn": "資金管理及財會控制",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "首要判斷",
          "roleA": "投資部位和流動性是否符合基金條件？",
          "roleB": "何時可以付款，帳務有沒有相應證明？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "主要交付",
          "roleA": "基金決策理由、部位與現金假設。",
          "roleB": "資金預估、付款安排或財會對帳與內控紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "查哪些資料",
          "roleA": "基金契約、投資部位、預定交易和贖回資料。",
          "roleB": "銀行餘額、在途款、帳簿及待付清單。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "決策權",
          "roleA": "在授權內作成或提出投資決定。",
          "roleB": "資金調度、會計覆核與撥款可分屬不同角色。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "作品示例",
          "roleA": "給一份假設變動時仍看得懂的組合說明。",
          "roleB": "給一份標示資金到帳、過帳及實際可付差異的調節表。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作週期",
          "roleA": "問風險會議和結算時點怎麼影響日常工作。",
          "roleB": "問付款日、月結及出報表是不是同一批人負責。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "轉向另一端",
          "roleA": "可帶走資金判讀經驗，再補財會紀錄和控制知識。",
          "roleB": "可帶走對帳與現金判讀，再補投資部位和基金契約的分析。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "帳上有入帳資料，銀行尚未入庫",
      "summary": "紙上案例只用來比較回覆，不觸及真實付款或買賣。",
      "triggerLabel": "付款期限早於款項確認：",
      "triggerBody": "清單上有一筆預計收款，贖回有確定截止時間。",
      "triggerCaveat": "兩個時間點之間的資料尚未對齊。",
      "rows": [
        {
          "stage": "標示條件與期限",
          "roleLabel": "基金端",
          "tone": "roleA",
          "verifiedFacts": "贖回期限已寫在通知裡。",
          "openGaps": "預計款還未確認可動用。",
          "actionAndApproval": "就當前可用資金寫一個方案，另列有新證據時的條件。"
        },
        {
          "stage": "核實帳務和資金狀態",
          "roleLabel": "財會和資金端",
          "tone": "roleB",
          "verifiedFacts": "帳務有一筆預計款。",
          "openGaps": "相關銀行證據還沒回覆。",
          "actionAndApproval": "提報差異，列出待補文件及下次確認時間。"
        }
      ],
      "recoveryAcceptanceTitle": "交接完畢的條件",
      "recoveryAcceptanceCriteria": "對上金額、時間、資料來源和下一位核對者。",
      "defenseLayerNote": "完成帳務覆核不會自動等於付款可以放行。"
    },
    "payAndCerts": {
      "title": "臺灣職缺怎麼比較待遇和權限",
      "summary": "現有本地材料不足以從職稱分出兩組單職薪資。",
      "salaryHeading": "同口徑職缺薪資仍缺",
      "salaryBody": "封存資料沒有兩職同口徑的臺灣單職薪資。\n\n投信法人職務與企業財會職務也可能用不同給薪結構，請先核實聘用類型和薪資期間。\n\n將同縣市、職級和聘期的本薪換成同一年度，再分列獎金條件及風險控制或財報責任。只協助整理投資或帳務資料的職缺，與可實際作成投資、核准調度或覆核報表的職缺，應核對不同的職級與放行條件。",
      "certs": [
        {
          "name": "投信基金經理人資格與登錄",
          "officialScope": "投信運用證券投資信託基金須指派具資格的基金經理人。有證券投資分析人員資格是一種路徑；通過投信投顧業務員測驗，並在專業投資機構從事投資分析或決策兩年以上，也是其中一種。受規範的業務執行前，由所屬投信向同業公會登錄。",
          "workplaceBoundary": "基金管理資格與企業司庫、財務控制的內部授權分開。查本人是否受指派及完成適用登錄，再判是否有投資決策權。",
          "verificationTips": "按實際任用核資格、由誰辦理登錄，以及何時可以執行指派業務。",
          "officialLinks": [
            {
              "label": "金管會投信事業業務人員管理規則",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL032796",
              "note": "第 5 條查資格，第 7 條查業務人員登錄。"
            },
            {
              "label": "證券投資信託事業負責人與業務人員管理規則",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL032796",
              "note": "第五條列基金經理人資格，第七條列執行前的事業登錄。"
            }
          ]
        },
        {
          "name": "公開發行公司內部控制",
          "officialScope": "金管會準則將財務報表編製流程等列入公開發行公司建立內部控制制度的範圍。",
          "workplaceBoundary": "企業財務人員的編製、覆核和簽核權依職位及公司分工，與投信基金經理人的資格登錄分開。",
          "verificationTips": "詢問公司角色是會計結帳、資金調度或內控覆核，再查職缺指定資格與正式簽核權。",
          "officialLinks": [
            {
              "label": "金管會公開發行公司內控制度處理準則",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL021141",
              "note": "核對公開發行公司與財報流程控制的範圍。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "把具體工作放進面談提問",
      "interviewChecklistQuestions": [
        {
          "label": "組合授權",
          "question": "是準備決策資料，還是在一段明確授權內管理部位？"
        },
        {
          "label": "資金與月結",
          "question": "資金預估、撥款和報表覆核由哪些職位承擔，工作期間和獎金怎麼列？"
        }
      ]
    },
    "checklist": {
      "title": "想接的是投資判斷、支應付款或對帳",
      "summary": "選一份作品和一項工作條件帶到面談。",
      "skillsHeading": "可拿來說明的工作成果",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "在契約與現金限制下寫判斷",
          "summary": "列部位、期限與假設，讓審查者重看依據。",
          "interviewQuestions": [
            "投資建議在會議前要有哪一份風險資料？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "從帳冊回查可用資金",
          "summary": "示範怎麼分出已入帳、銀行未確認與實際可動用。",
          "interviewQuestions": [
            "預估款過了時間仍未收到，哪一組先更新？"
          ]
        }
      ],
      "conditionsHeading": "工作節奏與審查",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "投資例外審查",
          "summary": "評估是否喜歡追蹤到期日及重新說明決策。",
          "interviewQuestions": [
            "誰負責更新投資限制與贖回時間？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "支出日和關帳",
          "summary": "評估反覆對帳及協調付款的時間。",
          "interviewQuestions": [
            "月結遇到臨時調度，對帳與審核會同時由這個角色處理嗎？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "有帳務不符時，由誰說明資料，誰決定應暫緩付款？"
      ],
      "crossTrackNote": "基金和財務都會讀現金預估，先找出這份工作要你對什麼決定負責。",
      "offlinePrintHint": "面談時帶一張訓練對帳表，標出確認資料的人及核准人。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：贖回之前核可用資金",
      "summary": "任選一軌，依下方教學紀錄作答。",
      "publicLinks": [
        {
          "label": "資金與財會控制職務參考",
          "href": "https://www.onetonline.org/link/details/11-3031.01",
          "note": "供背景使用。解題用下方教學數字。"
        }
      ],
      "factSummary": "教學表 N3：週一 8:30 銀行可動用新臺幣 52 萬元，另有 18 萬元列在帳務紀錄，但銀行未確認到帳。週二中午前需支付贖回 65 萬元。\n\n規定只採已可動用款項。基金端可提條件版方案，財會和資金端查帳與銀行證明，例外由資金委員會核准。\n\n只用 N3 的週一銀行餘額和帳務記錄，不把這筆已登錄的收款當成額外一筆入帳。先記銀行時間、贖回截止，標記尚無銀行證明。基金端交未核與如期到帳兩個情況；財會資金端交銀行確認、帳務原件和待處理負責人。\n\n紙面試做沒有授權發起付款或融資。若回件晚過截止，照未確認估法送資金委員會，等實際到帳再更新，不補造銀行紀錄。",
      "taskA": {
        "title": "基金端備忘",
        "instruction": "分別計算銀行尚未確認時的缺口及 18 萬元全數確認可用後的餘額，並註明誰可核准例外。"
      },
      "taskB": {
        "title": "財會及資金端回覆",
        "instruction": "算缺口，區分帳務和可用餘額，註明待補證明與核准者。"
      },
      "rubricTitle": "三項自評",
      "rubricPassRule": "兩項共用加本線一項。",
      "rubricItems": [
        "共用：依銀行可用餘額算缺口。",
        "共用：指出例外由資金委員會核准。",
        "基金：未確認與全數可用的兩種結果都須寫。",
        "財會及資金：把已登錄但未確認可動用列成待查。"
      ],
      "sampleAnswerA": "尚未確認時，65 減 52 等於缺 13 萬元。若 18 萬元全數到帳且可動用，支付後為 52 加 18 減 65，剩 5 萬元。例外由資金委員會核准。 如果 18 萬元確認前就到期，不能用條件餘額補目前缺口。以兩欄標示假設與需要核決的事項。",
      "sampleAnswerB": "目前少 13 萬元。18 萬元只有帳務紀錄，補銀行到帳或可用餘額資料前先不計。例外由資金委員會核准。 把原本的帳務及銀行證明分檔，等可動用狀態確認再回填；目前交資金委員會而非在承辦端核可。",
      "publicLinksHeading": "職務對照：",
      "factSummaryHeading": "銀行與帳務表：",
      "sampleAnswerALabel": "基金端範例：",
      "sampleAnswerBLabel": "財會端範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "接著確認想找哪一種金融職缺",
      "summary": "依想弄懂的部位管理或財會分工選入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "換一組",
          "meta": "相鄰金融職務",
          "tone": "neutral",
          "title": "比較其他資金、風控或財會工作",
          "description": "看報告、調度和投資決策落在哪個角色。",
          "purposeHint": "還在看幾個領域時使用",
          "ctaLabel": "再找一組金融職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "職缺備忘",
          "meta": "面談提問",
          "tone": "neutral",
          "title": "記下決策及覆核的權限",
          "description": "把想問的對帳、投資授權和撥款窗口放到一處。",
          "purposeHint": "帶去比對兩項職缺",
          "ctaLabel": "儲存財會面談問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索活動",
          "meta": "何倫職業興趣",
          "tone": "roleA",
          "title": "看看更喜歡部位判斷或財會核對",
          "description": "對照投研、資金時間表和紀錄核對等活動。",
          "purposeHint": "方向還不確定時使用",
          "ctaLabel": "探索金融工作的偏好",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "投資與月結",
          "tone": "roleB",
          "title": "評估兩類工作節奏",
          "description": "比較投資會議、付款期限和關帳壓力是否合適。",
          "purposeHint": "想確認工作環境時使用",
          "ctaLabel": "檢視金融工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查兩類職務資料",
      "profileLinks": [
        {
          "label": "投信基金經理人職務檔案",
          "href": "/zh-TW/career/jobs/investment-fund-managers"
        },
        {
          "label": "財會控制與資金主管職務檔案",
          "href": "/zh-TW/career/jobs/treasurers-and-controllers"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "財會控制和資金管理是在做同一件事嗎？",
        "answer": "財會控制處理紀錄、報表與內控。資金管理則核可用餘額與付款時間。投資組合端會用到其中的資料，但決策範圍仍按基金授權。"
      },
      {
        "id": "salary",
        "question": "兩個職稱的薪資怎麼比？",
        "answer": "將同地區同職等的兩份待遇換算至相同聘期，比保證給付、獎金條件及核准責任。確認職務是不是只彙整資料，還是要對部位或資金安排負責。相同職級下，再核哪些投資部位、付款排程和財會覆核責任會反映在聘用條件。\n\n同縣市同級，以保證計薪期折算本薪。延後發放、既得條件與追回分列。基金看授權範圍內的配置建議，財控看流動性預測及複核。若只輸入資料、轉報表，不能比照負有建議或審查責任的職等。"
      },
      {
        "id": "approval",
        "question": "帳上記了一筆預計款，就能匯出嗎？",
        "answer": "仍須查銀行可用餘額、到帳時間與核准流程。帳務狀態和可以付款是兩件事。"
      },
      {
        "id": "entry",
        "question": "面談要交哪種作品？",
        "answer": "基金端可交含期限與風險假設的組合決策摘要，財會與資金端可交一份具資料來源的對帳及可用現金說明。"
      },
      {
        "id": "tool",
        "question": "系統能直接決定資金可不可以用嗎？",
        "answer": "系統可以匯整帳務及銀行資料。人員須核對資料欄位是預估、已登錄或銀行確認，再按權限處理。"
      },
      {
        "id": "move",
        "question": "資金主管轉投資管理，哪些能力可沿用？",
        "answer": "可以沿用看資金時點和可用餘額的能力。另要了解基金契約、投資部位限制和決策紀錄要求。"
      }
    ],
    "sourceGroups": [
      {
        "id": "roles",
        "title": "工作任務參照",
        "links": [
          {
            "label": "基金管理職務細項",
            "href": "https://www.onetonline.org/link/details/11-3031.03",
            "note": "用於投資部位與基金決策的任務對照。"
          },
          {
            "label": "資金與財會控制職務細項",
            "href": "https://www.onetonline.org/link/details/11-3031.01",
            "note": "用於資金調度、報表與內部控制對照。"
          }
        ]
      },
      {
        "id": "fsc-scope",
        "title": "臺灣投信資格與登錄",
        "links": [
          {
            "label": "金管會投信事業業務人員管理規則",
            "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL032796",
            "note": "第 5 條查資格，第 7 條查業務人員登錄。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "surveying-and-mapping-technicians-vs-surveyors",
    "locale": "zh",
    "title": "测量与制图技术员 vs 测量师：点位有冲突谁能签？",
    "description": "比较外业记录、图件修订与成果审签，分清技术员交付、注册测绘师职责和机构测绘资质。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "图纸打包前，核验报告发现一个点有两种编号，另一个点缺原始记录。技术员先保留两套证据并标出缺项。测量师判断需要补哪些证据，以及成果能否进入审签。想把现场信息整理成可审核图件，可以先看技术岗。想承担从测量方案到证据复核的责任，再核测量师岗位的实际项目和资格要求。",
      "roleA": {
        "badgeTitle": "测量与制图技术员",
        "riasecLabel": "霍兰德 前三维 RCI",
        "aliases": "测绘技术员、制图技术员",
        "keywords": "点位编号、外业记录、图件版本"
      },
      "roleB": {
        "badgeTitle": "测量师",
        "riasecLabel": "霍兰德 前三维 CRI",
        "aliases": "测量专业工作、测绘成果复核",
        "keywords": "成果范围、依据、责任签署"
      },
      "interviewBoundaryTitle": "问两件和签审有关的事",
      "interviewBoundaryQuestions": [
        "技术员在出图前可以改哪些数据，在哪留修改痕迹？",
        "哪些成果文书需要注册人员签署，单位资质覆盖哪些专业范围？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RCI 与 CRI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "从外业记录到审查过的图件",
      "summary": "先记数据从哪里来，再判断冲突可否解决。",
      "ariaLabel": "现场外业和图件组交原始材料，测量师回审查意见及限度",
      "leftZoneTitle": "把点位与原始记录对齐",
      "leftSteps": [
        {
          "title": "整理记录",
          "detail": "按点号、来源、时间整理原稿与图件。"
        },
        {
          "title": "标出异常",
          "detail": "对重复点号或缺原始记录的项注明待核。"
        },
        {
          "title": "提交版本",
          "detail": "注明工作底图和可据以复核的原始档案。"
        }
      ],
      "centerZoneTitle": "两次图件传递",
      "upperBridge": {
        "title": "回传可发布的边界",
        "line1": "列可接受、待补证和暂不签发的项。",
        "line2": "正式成果仍需按授权签审。"
      },
      "lowerBridge": {
        "title": "提交含冲突的点位清单",
        "line1": "保留单据、图件与变更记录。",
        "line2": "说明查到的证据和暂不能确定的结论。"
      },
      "rightZoneTitle": "审核证据与成果",
      "rightSteps": [
        {
          "title": "核实作业范围",
          "detail": "对照任务、基准与需交付的成果。"
        },
        {
          "title": "评价资料矛盾",
          "detail": "对照旧档、现测和项目要求，说明能够确认到哪里。"
        },
        {
          "title": "形成审查意见",
          "detail": "记录待复核处理，按资格和机构职责签审。"
        }
      ]
    },
    "matrix": {
      "title": "谁写图、谁核证据、谁担责",
      "summary": "前四行看日常，另外三行看准备、工期与转岗。\n\n测绘和制图工作从同一处点位开始，岗位的确认责任不同。技术员可按授权记录既有坐标、测量资料、缺档和版本，制图时对齐单位、图层和来源索引。测量专业人员可核适用依据及不同来源的冲突，确定还有什么需现场复核或资料除误，并按有权范围签发。收了两份冲突记录不等于有一个已知正确。\n\n取一个图上点位和现场原记载不同的情况，可在纸面保留日期、所用标识与原文件，就哪个位置受影响写待核。技术员不能帮老资料“调成一致”来完成制图；专业岗位要明确是否能用旧资料现有范围及还需由什么角色补证。改动不丢原始坐标或批准人，批次未收不预设已测。\n\n找工作看应用是地籍、工程、道路、地形、建成状态或空间数据。制图与点位核对可在室内，也可能跟外业，会有不同训练与工作周期。测量人员可能要现场核地物、与权利相关方沟通或出成果；具体依据所在地测量和项目规则，不因为会用同一软件就取得一样责任。\n\n作品可以做一份纸面的点位更正。技师交当前版和留档、点位编号、待补来源与受理人；测量岗说明冲突如何影响相关范围、何时能签和哪些受限制。把未解决的坐标、单位缺失或版本冲突下移至例外记载，不打算实际测量。用授权的公共例或自制记录，避免工作资料或他人地点身份被带出。\n\n面谈看每天进度是否能从外业数据看到图件查验，再问谁可以调图、改点、结案或对外提交。新手负责数据准备也很重要，能接到经授权处理的异常会练判断。如果工作只是跟现场跑与不停抄值，不一定看实践的审查。测量资格和企业能承接某类项目，也不能用受雇证书来代替。\n\n职级与待遇要核出勤、加班、经费、现场交通和施工规定。外业岗位有不同环境、时段与实际任务，内业也有交图时间、客户修正与可复核的改版。把固定工资、项目与差旅保底、住宿、交通和培训另列。同城同层比较前写清多少户、多少图、跨地区期限和最终责任。\n\n职业转换可从读同一卷图和原档开始。原先做绘图能带空间资料和版本去接测量支持，但要补当地业界资格、作业复核及在监督下的责任。原先做测量能带现场数据、纸本索引和误差说明到制图，需训练怎样让数据在图面被下一位正确读。两边都不能增加无证据的坐标或确认某处边界。\n\n当地区发布新的规范或坐标工具时，不写一个默认可用的承诺。查专业人员和用人单位的授权、日期和范围，保留原始项目及所用规则。面谈可以问“这张图被交到何处、怎么知道可以用于批复或施工图引用”，听清楚的是建议、修正还是有法律效力的结果，再算岗位的责任收益。\n\n若单位写 CAD、测量和地理数据都做，问有哪些设备只需要了解，有哪些地点要跟外业，哪一种成果要给受委托者看。内业可交可验证位置、字段、版本及缺件，专业测量可查有争议的来源、边界及正式权责。既有文件需要保密时，不经授权不能用来作面试作品。\n\n谈跨到另一个工作可以用源验对照：原始现场记录若少时点，先保留现有状态及已知地点，等下一位核；新版图若改变一个位置，必须能追到原记录及复核原因。能以一种方法列缺项，不等于有权发布最终坐标。求职查实际主管、报告效力、资质要求和可接受的专业技能。\n\n决定自己适不适合外业，可问一个实际周的行程、时段、客户与图件交付，不推测多雨天气或赶项目一定加班。按合同同城同级比较外行补贴、住宿、仪器、资质维护和带教。若岗位多数只有修改记录，需要核有没有机会接第一次有审核的图或去场地看到数据来源。\n\n还可请面试方说明成果交付适用哪种文件，有无既有图和现场验收的同步要求。",
      "roleAColumn": "外业与制图技术",
      "roleBColumn": "测量方案与成果复核",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要交件",
          "roleA": "带点号来源的外业记录、工作图和异常记录。",
          "roleB": "依据清楚的成果意见，或在权限范围内完成签审。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作资料",
          "roleA": "原始记录、点位编号、底图和版本变更。",
          "roleB": "项目任务、历史成果、现测数据及机构质量要求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "遇到矛盾",
          "roleA": "把资料一并留存，让审核者能逐项返回原件。",
          "roleB": "说明当前证据支持或不足以支持哪些结论。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "发出权限",
          "roleA": "形成或编辑工作稿，未经授权不对外交付成果。",
          "roleB": "签署权限与项目责任需要核注册、单位资质和所签文件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入行作品",
          "roleA": "示范图上一处修改怎样追溯到原始记录。",
          "roleB": "示范不同证据优先级和结论限度如何写清楚。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工期压力",
          "roleA": "核实外业、制图和复核准备分别用多少时间。",
          "roleB": "核实项目要求、客户交接及质量审核会影响哪些节点。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "技能迁移",
          "roleA": "已有记录与图件技能，补任务计划、证据审查和资格要求。",
          "roleB": "已有成果审查能力，再熟悉团队出图流程、版本和外业交接。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一个点有两份互相冲突的来源",
      "summary": "练习组要在成果打包前留下一份能回查的说明。",
      "triggerLabel": "同编号来源不同：",
      "triggerBody": "两份资料的编号相同，但标记的位置不一致。",
      "triggerCaveat": "先记冲突，不从自动检查提示推定哪份记录是真。",
      "rows": [
        {
          "stage": "登记点位异常",
          "roleLabel": "制图记录侧",
          "tone": "roleA",
          "verifiedFacts": "两份记录都保存在本次资料包。",
          "openGaps": "哪一条对应项目实际位置还不确定。",
          "actionAndApproval": "保留原件，标注问题，交审核人员。"
        },
        {
          "stage": "评价成果可用性",
          "roleLabel": "测量复核侧",
          "tone": "roleB",
          "verifiedFacts": "项目要求申报点位来源。",
          "openGaps": "本组证据不足以证明冲突点可签。",
          "actionAndApproval": "列补证要求，按规定处理暂留或退回。"
        }
      ],
      "recoveryAcceptanceTitle": "成果审核前再确认",
      "recoveryAcceptanceCriteria": "送审人能找到每项原始出处、最新版本和不确定点。",
      "defenseLayerNote": "登记冲突不等同改正冲突，正式判断要留记录。"
    },
    "payAndCerts": {
      "title": "大陆行业工资和测绘签署职责",
      "summary": "两岗引用的是同一套行业工资，职业差额要用可比的实际职位。",
      "salaryHeading": "2025 年科研技术服务业年平均工资",
      "salaryBody": "国家统计局 2025 年城镇单位工资表 2、表 5 中，科学研究和技术服务业非私营单位就业人员税前年平均工资为 182,064 元，私营单位为 83,560 元。两岗同引这两张表，两个数按所有制分列，不能用来推算职业工资差。\n\n比较同城同等级 Offer 时，把基础工资、外业津贴、交通和可能的驻场天数换到同一周期。\n\n只处理图件与承担正式成果责任不同。查后者是否需要登记执业、在对应资质机构工作并纳入职级考核。",
      "certs": [
        {
          "name": "注册测绘师与测绘单位资质",
          "officialScope": "注册测绘师制度规定个人执业，机构测绘资质属于另一项要求。",
          "workplaceBoundary": "个人能签哪些成果文书，还要看执业范围、机构承接范围与项目分工，技术员的图件编辑职责不能替代。",
          "verificationTips": "向雇主分开查个人注册、单位资质和本项目的正式签署要求。",
          "officialLinks": [
            {
              "label": "注册测绘师执业管理办法试行公开文本",
              "href": "https://ghzyj.gz.gov.cn/zwgk/newzcfg/xlcj/content/mpost_9455912.html",
              "note": "核执业范围、签署文书和责任。"
            },
            {
              "label": "中华人民共和国测绘法地方公开文本",
              "href": "https://ghzyj.sh.gov.cn/zcwj/chgl/20241206/20ccf288b2a140498c5ebab69d1306c5.html",
              "note": "核公开地图审核适用范围。"
            }
          ]
        },
        {
          "name": "大地测量员职业技能标准",
          "officialScope": "人力资源社会保障部和自然资源部发布的大地测量员国家职业技能标准列出职业能力要求。",
          "workplaceBoundary": "技能评价可支持外业及资料处理岗位申请。测绘成果的审核和签署另按成果类别及单位资质确认。",
          "verificationTips": "核对招聘工种是否为大地测量，问清外业记录、基准核验与签审职责由谁承担。",
          "officialLinks": [
            {
              "label": "两部委大地测量员等职业技能标准通知",
              "href": "https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/rcrs_4225/jnrc/202112/t20211227_431372.html",
              "note": "见职业技能标准发布范围。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈用项目实际要求确认",
      "interviewChecklistQuestions": [
        {
          "label": "外业与内业",
          "question": "外业出差、驻场和内业改图各占哪些时段？"
        },
        {
          "label": "成果签审",
          "question": "谁负责审核工作底图，谁可在正式成果上签字？"
        }
      ]
    },
    "checklist": {
      "title": "选你愿意负责的测绘证据",
      "summary": "用一条历史记录测试自己更喜欢整理、核证还是承担正式责任。",
      "skillsHeading": "作品展示重点",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "说明数据来源",
          "summary": "给出一个可以追到记录原件的点号索引。",
          "interviewQuestions": [
            "重复点出现时谁确认变更？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "说明证据能支持的范围",
          "summary": "展示如何把可以确认与仍待核实的点分开。",
          "interviewQuestions": [
            "最终成果的责任签署人是谁？"
          ]
        }
      ],
      "conditionsHeading": "工作环境",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "现场与制图安排",
          "summary": "核查有没有长时间外业和集中处理图件。",
          "interviewQuestions": [
            "外业一天留下的数据由谁整理？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "成果责任和客户沟通",
          "summary": "问清究竟负责审查、签审还是两者。",
          "interviewQuestions": [
            "成果发出后返工或异议由谁回应？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "哪份图件是工作版本，哪份需要正式审签？"
      ],
      "crossTrackNote": "两岗都读图。分界在交可复核的工作资料，还是对证据与成果作出授权判断。",
      "offlinePrintHint": "挑一份项目样例，把数据、修改、复核和签署对应的角色填清楚。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：把两个待核点标在表上",
      "summary": "任选一轨，只读下面的教学资料，不判断实际边界。",
      "publicLinks": [
        {
          "label": "测量与制图的职业任务",
          "href": "https://www.onetonline.org/link/summary/17-3031.00#Tasks",
          "note": "用于理解角色，和教学编号无关。"
        }
      ],
      "factSummary": "教学习题 T9 有 P1–P6 六点。P3 的现场单与图件写了不同来源，P5 无原始记录，其余各有唯一来源。\n\n规则要求以上两类问题标为待核，不得据此签发。记录员可保留和标记，项目测量审核人批准改图。\n\n仅有 T9 的纸面索引，未给现场测量值、地图坐标或授权发布。分别核六个点，有来源不冲突的可以标材料齐备；P3 和 P5 进入单独的补证表。待核条目包括受影响点、现有两份或缺失的原始记录、下一位及书面状态。\n\n图件审核人拿到新的证据可按程序决定改图，登记人员可写安排不能直接签发坐标。两轨均须在原图仍保留的情况下写接手人。",
      "taskA": {
        "title": "制图人员交接",
        "instruction": "圈出待核点并计数，说明要留或要补的资料，注明审批人。"
      },
      "taskB": {
        "title": "测量审核说明",
        "instruction": "圈出待核点并计数，写哪些结论不能确认，注明改图审批人。"
      },
      "rubricTitle": "三项交接自查",
      "rubricPassRule": "两条共用和本轨一条必须满足。",
      "rubricItems": [
        "共用：列出符合待核条件的点并复算总数。",
        "共用：指出项目测量审核人审批。",
        "制图侧：保留 P3 两份记录，补 P5 原记录。",
        "测量侧：证据解决前不确认冲突与缺项。"
      ],
      "sampleAnswerA": "P3 和 P5 共两个待核点。P3 两份记录都留，P5 需要补原始记录，改图交项目测量审核人批准。 P3 的两份原件分别归档，交审核人核对来源；P5 原记录尚未收到，提交索引标待核。",
      "sampleAnswerB": "待核点两处，P3、P5。冲突未排除且原始资料缺失前不签发相关点位结论；改图由项目测量审核人批准。 不同来源及没有来源是两个问题，确认前不把两点画成已证实的位置。",
      "publicLinksHeading": "任务参考：",
      "factSummaryHeading": "点位教学表：",
      "sampleAnswerALabel": "制图交接示例：",
      "sampleAnswerBLabel": "成果审核示例：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "延伸对比其他测量与空间岗位",
      "summary": "按你下一步要核哪一项工作选入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "更多方向",
          "meta": "空间数据岗位",
          "tone": "neutral",
          "title": "看看另一种空间技术工作",
          "description": "比较外业记录、图件制作和成果签审分别由谁负责。",
          "purposeHint": "适合也在比较第三种岗位",
          "ctaLabel": "查相邻空间技术方向",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下问题",
          "meta": "面谈工作单",
          "tone": "neutral",
          "title": "记录签审与现场分工",
          "description": "把版本权限、驻场和数据来源的疑问整理起来。",
          "purposeHint": "带去下一次岗位面谈",
          "ctaLabel": "保存测绘面谈问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "职业兴趣",
          "meta": "任务偏好",
          "tone": "roleA",
          "title": "看看更喜欢制图还是证据判断",
          "description": "想想是否喜欢记录细节、校对数据或评估矛盾。",
          "purposeHint": "对岗位活动不熟时使用",
          "ctaLabel": "了解空间任务兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作风格",
          "meta": "现场与办公室",
          "tone": "roleB",
          "title": "评估想要的测绘工作节奏",
          "description": "对照外业、图件交付和报告审核与自己的工作习惯。",
          "purposeHint": "拿来比实际工作条件",
          "ctaLabel": "探索测绘工作方式",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看两类职业档案",
      "profileLinks": [
        {
          "label": "测量与制图技术员工作档案",
          "href": "/zh/career/jobs/surveying-and-mapping-technicians"
        },
        {
          "label": "测量师工作档案",
          "href": "/zh/career/jobs/surveyors"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "技术员做过图件，就能直接做测量师的工作吗？",
        "answer": "制图经验能帮助理解数据与成果，但需要补方案设计、证据审查等任务。涉及签字还要按个人、机构和项目分别核授权。"
      },
      {
        "id": "pay",
        "question": "能看出测量师比制图技术员多赚多少吗？",
        "answer": "行业数据做不到。用同地区、工期和岗位等级的固定薪对比，再分列外业时间、津贴及签审是否纳入职级或绩效。同地区同等级先辨岗位是只录点、出工作图，还是参加成果复核；各自核外业津贴和责任如何计入。\n\n同城同级把有保障的外业、内业工时分列，差旅、交通、设备和无薪转场不算底薪；超时按合同另计。定级看能否核坐标、记录缺项及负责有效图件，而非只有跟车和搬器具。"
      },
      {
        "id": "approval",
        "question": "为什么要同时核个人注册和机构资质？",
        "answer": "个人执业和单位承接是不同职责。面试时问清单位可做哪些业务，个人对什么成果签署并承担责任。 项目成果审签不代替行政审核。依法应审的公开地图由主管部门审核。"
      },
      {
        "id": "entry",
        "question": "没有项目经验先准备什么作品？",
        "answer": "可做一份有点号、原始出处和修订痕迹的教学地图。想走审查方向，再说明哪个证据能支持什么。"
      },
      {
        "id": "auto",
        "question": "软件能判断哪个点位正确吗？",
        "answer": "它能提示重复、空项或图层对不上。位置结论仍需由审核人查原始证据、基准与项目范围。"
      },
      {
        "id": "time",
        "question": "哪些岗位需要经常去现场？",
        "answer": "核每个招聘岗位的外业天数、室内出图比例以及是否随项目驻场。单凭岗位名很难判断。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn",
        "title": "大陆行业工资原表",
        "links": [
          {
            "label": "科研与技术服务业统计表 2／5",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按城镇单位所有制列的行业税前年平均。"
          }
        ]
      },
      {
        "id": "task",
        "title": "技术作业和成果审查参考",
        "links": [
          {
            "label": "测绘技术员任务索引",
            "href": "https://www.onetonline.org/link/summary/17-3031.00#Tasks",
            "note": "查记录与图件职责。"
          },
          {
            "label": "测量师职责索引",
            "href": "https://www.onetonline.org/link/summary/17-1022.00#Tasks",
            "note": "查测量方案与成果审查。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "surveying-and-mapping-technicians-vs-surveyors",
    "locale": "en",
    "title": "Surveying Technician vs. Surveyor: Who Resolves a Record Conflict?",
    "description": "Compare field point records and mapping work with the surveyor’s evidence review, boundary responsibility and state licensure.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A point ID appears twice in a field file, and a prior record shows a different corner. The technician preserves both entries and shows where they came from. The surveyor weighs the evidence and decides what can be concluded or certified. Choose technician work if you want to build a dependable field-to-map record. Choose surveying if you want to plan, evaluate and eventually take responsibility for the deliverable.",
      "roleA": {
        "badgeTitle": "Surveying and mapping technicians",
        "riasecLabel": "Holland top 3 RCI",
        "aliases": "Survey technician, mapping technician",
        "keywords": "Point records, field notes, drawing revisions"
      },
      "roleB": {
        "badgeTitle": "Surveyors",
        "riasecLabel": "Holland top 3 CRI",
        "aliases": "Surveyor",
        "keywords": "Survey evidence, boundary conclusions, certification"
      },
      "interviewBoundaryTitle": "Ask where data work ends and sign-off begins",
      "interviewBoundaryQuestions": [
        "Who may change a point code after the field crew submits a record?",
        "Which projects require a licensed surveyor to certify the result?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RCI and CRI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "From field collection to a reviewed map",
      "summary": "Trace the data origin and leave a record of exceptions a reviewer can follow.",
      "ariaLabel": "Field and mapping evidence link to the surveyor's scope and document review",
      "leftZoneTitle": "Prepare the technician record",
      "leftSteps": [
        {
          "title": "Index the field record",
          "detail": "Match point IDs to field notes, source and recorded time."
        },
        {
          "title": "Record conflicting entries",
          "detail": "Preserve both readings and mark where they appear in the drawing."
        },
        {
          "title": "Issue the review packet",
          "detail": "Show the map version and the entries awaiting disposition."
        }
      ],
      "centerZoneTitle": "Exchange record and decision",
      "upperBridge": {
        "title": "Return a scoped decision",
        "line1": "Identify approved revisions or remaining uncertainty.",
        "line2": "Keep certification separate from a draft change."
      },
      "lowerBridge": {
        "title": "Send a traceable point list",
        "line1": "Provide the working map with notes and the original evidence links.",
        "line2": "Flag ambiguous identifiers so a reviewer can find both versions."
      },
      "rightZoneTitle": "Review the survey evidence",
      "rightSteps": [
        {
          "title": "Confirm the assignment",
          "detail": "Identify the required reference, deliverable and limits."
        },
        {
          "title": "Compare records",
          "detail": "Review current and prior evidence and document unresolved differences."
        },
        {
          "title": "Approve within scope",
          "detail": "Record the decision and certify only if the requirements are met."
        }
      ]
    },
    "matrix": {
      "title": "A field-to-map record and its responsible reviewer",
      "summary": "Open the remaining three rows for preparation, setting and mobility.\n\nThe same point can appear in a field record, a digital drawing and a review sheet. A surveying or mapping technician can retain the original information, identify the source and maintain a controlled draft. A surveyor can analyze conflicting evidence in the assigned scope and establish what must be reviewed before any signed result is issued. A clean drawing does not prove that the position was verified or that the person who made it may certify the work.\n\nKeep two values in the paper record when they conflict. A responsible technician can identify the point, version, observation and reader who needs to know. A surveyor can state what type of claim cannot be supported and what evidence or authorization must precede a revision. Do not average or silently overwrite conflicting values. The records can support a recalc or later review without inventing a field observation or treating a training sketch as a certificate.\n\nAn entry role may focus on collecting assigned field information, managing points in CAD, updating an index or preparing a map under review. A professional role may be responsible for evidence, field interpretation, boundary decisions and approved reports, depending on private or public work and state law. Ask which documents the employer wants to see and whether a trainee gets feedback after the next review. A title alone does not identify permission to modify a project record.\n\nCreate a safe sample using your own drawing or an authorized public resource. Walk the reader through the original point record, source and status, then add a version showing two unresolved items. In the technician note, identify what needs to be retained and who can receive the follow-up. In the survey note, explain whether each conclusion is covered and how it can be reviewed. Do not use an unapproved property record or conduct field work for a portfolio test.\n\nAsk who supervises the work, what experience counts and when an assignment requires registration under state practice law. A CAD or mapping qualification can help describe software preparation. It does not transfer the authority to sign a survey or turn a site worker into an independent practitioner. When moving toward that responsibility, check the state board, work setting and actual supervision, along with access to approved training.\n\nCompare field and office demands rather than guessing from a title. Work may include site travel, hours that depend on access and weather, focus on records and drafting, or work with a contractor and reviewer. Ask what is paid in a scheduled day, whether travel or equipment support is reimbursed and what the next grade requires. A recruiter can describe an actual mix of surveying, mapping and intake, while a national median cannot tell you the employee’s costs.\n\nSwitching from technician to surveyor can keep clean records and spatial reasoning while teaching evidence review and regulated responsibility. Switching from survey to mapping can use source analysis and precise documentation while adding organization of larger datasets and the reader’s map purpose. Both can learn who will review work and how to respond to a changed source. Select a sample that explains the record before choosing training mainly for a brand of software.\n\nBefore accepting an opening, ask what happens when a field record conflicts with an older map. Which person makes the source judgment, what can a technician mark independently, and when can a new version be sent? A written example can reveal whether the role gives repetitive editing or controlled professional development. Know which authority can answer when different sources remain credible.\n\nA reported position may come from an older plan, a field log, a coordinate file or a revised drawing. An entry worker can compare the identifiers, version, coordinate basis and notes before marking an exception. A professional reviewer can decide whether a position is fit for its intended legal or engineering purpose when evidence is adequate. A software display can organize multiple records. It cannot decide what to certify when those records conflict.\n\nIn an interview ask whether you will only clean drawing files or also see the original notes and reviewer feedback. Check field assignments, project type and the jurisdiction’s requirements for supervised work. A surveyor may own a document with professional implications and a mapping technician may own a high-quality draft. The exact sign-off and delegated responsibilities follow state law and the actual project. No title or skill automatically fixes a missing source.\n\nUse a case with a field version and a drawing update to practice the two records. The technician’s note can preserve an exception and name the next source to request. The professional review can explain what can be represented, where evidence is missing and when another check becomes necessary. Include the date and current limits. Keep a portfolio free of actual private addresses, measured points or unapproved client data.\n\nSalary and professional scope should be discussed on the same calendar. Mature roles may take on more field work, travel or review, while support roles may divide time among drawing, point entry and documentation. Put guaranteed pay, site and travel costs, training and field hours in writing. Ask how preparation for a license is supported and who verifies experience. This is more informative than comparing the number of drawing tools named.\n\nA professional reviewer can require corroborating evidence before a new map is issued.",
      "roleAColumn": "Field and map production",
      "roleBColumn": "Survey evidence and sign-off",
      "expandButtonLabel": "Show 3 more: Preparation, Work setting, Transition",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Deliverable",
          "roleA": "A plotted or edited map with a traceable point file and exception notes.",
          "roleB": "A survey deliverable with documented basis, uncertainty and, when authorized, certification.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "First records",
          "roleA": "Field book, point IDs and drawing revisions. The task may involve GIS layers tied to a recorded coordinate reference.",
          "roleB": "Assignment, current observations, earlier plans or boundary records.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "When data conflict",
          "roleA": "Flag both versions and show where each came from.",
          "roleB": "Evaluate available evidence and set the disposition or request more.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "Prepare records and working drawings within the team's process.",
          "roleB": "Determine which conclusions the evidence supports and sign only under authorized scope.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Preparation",
          "roleA": "Build practice with field notes, geometry and mapping software.",
          "roleB": "Check the degree, supervised experience and state licensing path appropriate to the work.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work setting",
          "roleA": "Ask how field collection and office map production are divided.",
          "roleB": "Ask who reviews survey evidence, handles clients and signs final work.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Transition",
          "roleA": "Data traceability transfers; build supervised evidence judgment and preparation for licensure.",
          "roleB": "Review experience helps coordinate crews; learn the team's data standards and drawing tools.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A map package contains two readings for the same point",
      "summary": "A training record tests whether the team can stop an unsupported revision from reaching the client.",
      "triggerLabel": "The field note and drawing disagree: ",
      "triggerBody": "The working file repeats a point identifier with two sources.",
      "triggerCaveat": "A discrepancy is established; a final location is not.",
      "rows": [
        {
          "stage": "Keep both observations visible",
          "roleLabel": "Technician desk",
          "tone": "roleA",
          "verifiedFacts": "Two record sources carry the same point label.",
          "openGaps": "One entry may have been assigned the wrong label.",
          "actionAndApproval": "Send the discrepancy and source records to the designated survey reviewer."
        },
        {
          "stage": "Set evidentiary limits",
          "roleLabel": "Survey review",
          "tone": "roleB",
          "verifiedFacts": "An earlier record is also available.",
          "openGaps": "The available material does not establish which point belongs to the current assignment.",
          "actionAndApproval": "Identify what evidence is still needed before authorizing a change."
        }
      ],
      "recoveryAcceptanceTitle": "Ready for the next reviewer",
      "recoveryAcceptanceCriteria": "Report the unresolved point, sources, map version and person who can authorize a decision.",
      "defenseLayerNote": "A software warning can make the conflict visible, but only the underlying evidence can resolve it."
    },
    "payAndCerts": {
      "title": "American wage and licensing evidence",
      "summary": "The same national survey publishes separate medians for the two occupations.",
      "salaryHeading": "May 2025 national annual wages",
      "salaryBody": "May 2025 BLS OEWS national median annual wages were $54,240 for surveying and mapping technicians (17-3031) and $75,440 for surveyors (17-1022), a difference of $21,200. These U.S. dollar estimates cover wage-and-salary jobs and exclude self-employed work. National annual wage estimates in order P10, P25, P50, P75 and P90. Surveying and mapping technicians: $37,520, $45,430, $54,240, $66,700, $81,630. Surveyors: $46,880, $58,170, $75,440, $98,130, $125,590.\n\nThe occupational training table lists high school completion and supervised on-the-job preparation for technicians. It lists a bachelor's degree and internship or residency for surveyors. These are typical pathways. State licensure governs independent public surveying or certification of legal documents.\n\nCompare actual offers in one market and time period. Itemize guaranteed pay, travel time, field allowances and responsibility for approving or signing work.",
      "certs": [
        {
          "name": "Surveyor licensing",
          "officialScope": "BLS describes state licensure for surveyors who certify legal documents or provide surveying services to the public. California’s Professional Land Surveyor pathway includes state-specific testing. Texas issues Registered Professional Land Surveyor registration and requires Texas-specific examination among its steps.",
          "workplaceBoundary": "Preparing working maps or field records is separate from authority to certify a survey.",
          "verificationTips": "Check the state board and approved scope for the position before counting experience toward a license.",
          "officialLinks": [
            {
              "label": "BLS surveyor entry and licensure discussion",
              "href": "https://www.bls.gov/ooh/architecture-and-engineering/surveyors.htm",
              "note": "See the section on education, experience and state licensure."
            },
            {
              "label": "California Professional Land Surveyor application",
              "href": "https://bpelsg.ca.gov/applicants/lsappintro.shtml",
              "note": "Qualifying experience and examinations for California practice."
            },
            {
              "label": "Texas Registered Professional Land Surveyor registration",
              "href": "https://pels.texas.gov/rpls.htm",
              "note": "Texas requirements and state-specific exam for registration."
            }
          ]
        },
        {
          "name": "Surveying and mapping technician preparation",
          "officialScope": "BLS describes high school or equivalent and on-the-job training as typical for surveying and mapping technicians.",
          "workplaceBoundary": "A technician can support field records and map production within the assignment. Survey review and licensing requirements are set separately by state and work scope.",
          "verificationTips": "Ask how an early field record is checked and who may approve a boundary or deliverable.",
          "officialLinks": [
            {
              "label": "BLS Surveying and Mapping Technicians preparation",
              "href": "https://www.bls.gov/ooh/architecture-and-engineering/surveying-and-mapping-technicians.htm#tab-4",
              "note": "See education and training."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Verify field and signing responsibilities",
      "interviewChecklistQuestions": [
        {
          "label": "What needs a license?",
          "question": "Will I prepare drafts, work under supervision or be accountable for final certification?"
        },
        {
          "label": "Travel",
          "question": "Are field travel days and time away from the office paid separately?"
        }
      ]
    },
    "checklist": {
      "title": "Which part of the evidence chain interests you?",
      "summary": "Pick a work sample and one condition to verify.",
      "skillsHeading": "Show where evidence came from",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Index a duplicate point",
          "summary": "Show how a working map points back to two distinct notes.",
          "interviewQuestions": [
            "Who reviews the file before the team changes an identifier?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Explain an unresolved conflict",
          "summary": "Show what additional record would help support a conclusion.",
          "interviewQuestions": [
            "Who may certify the result for this type of project?"
          ]
        }
      ],
      "conditionsHeading": "Check the work arrangement",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Field and office split",
          "summary": "Consider whether you prefer collection, drafting or both.",
          "interviewQuestions": [
            "How much time is scheduled for processing before a field packet is due?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Independent review",
          "summary": "Consider client contact and document responsibility.",
          "interviewQuestions": [
            "Can a junior reviewer take a record through to certification or only prepare the draft?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "How does the team mark a drawing that is still under review?"
      ],
      "crossTrackNote": "Both roles read a map. One prepares a reliable working record, and the other must decide how the record supports the conclusion.",
      "offlinePrintHint": "Bring a map revision that shows its source trail and sign-off status."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: label the unresolved points",
      "summary": "Choose a desk. The exercise concerns training records, not real property boundaries.",
      "publicLinks": [
        {
          "label": "O*NET surveying preparation tasks",
          "href": "https://www.onetonline.org/link/summary/17-3031.00#Tasks",
          "note": "Role context only; all exercise evidence is written below."
        }
      ],
      "factSummary": "Training index V5 lists P1 through P5. P2 appears at coordinate 35 in one record and 53 in another, and P4 has no source note. The remaining points have one identified source.\n\nMark a point when its coordinates conflict or it lacks a source. A draft may keep an unresolved point marked, but no disputed position can be certified. The technician may record exceptions. The assigned survey reviewer may approve a revised map.\n\nWork from the V5 training index. A handoff has an identifier, both known sources or the missing source, and the role that can review the result. Preserve the original values and map version. Treat the remaining locations as documented in the packet only, rather than representing field validation. Do not average conflicting points. A paper exercise cannot supply a new survey position or approval.",
      "taskA": {
        "title": "Technician handoff",
        "instruction": "List and count the marked points, describe which record must be retained or requested and name the person who can authorize a revision."
      },
      "taskB": {
        "title": "Survey review response",
        "instruction": "List and count the marked points, state what cannot be certified and name the authorized reviewer."
      },
      "rubricTitle": "Audit your note",
      "rubricPassRule": "Complete two shared checks and your desk's check.",
      "rubricItems": [
        "Both: identify and count all points meeting the exception rule.",
        "Both: identify the assigned survey reviewer as the approver.",
        "Technician: retain both P2 notes and request the P4 source.",
        "Surveyor: withhold a location conclusion until conflicting or missing evidence is addressed."
      ],
      "sampleAnswerA": "Mark P2 and P4, two points total. Retain both notes for P2 and request the missing P4 source. Only the assigned survey reviewer may approve a new map version. For P2 retain 35 and 53 as separate records with their original source. For P4 request the missing source note.",
      "sampleAnswerB": "Two points, P2 and P4, remain unresolved. The conflict and missing source prevent a certification decision for those points. The assigned survey reviewer approves an evidence-supported revision. The correct P2 coordinate and any position claim for P4 are unsupported. Keep the draft marked until evidence is available.",
      "publicLinksHeading": "Field role context: ",
      "factSummaryHeading": "Point index V5: ",
      "sampleAnswerALabel": "Technician note example: ",
      "sampleAnswerBLabel": "Survey review example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Compare neighboring mapping careers",
      "summary": "Pick one remaining question about field time, drafting or review authority.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Related roles",
          "tone": "neutral",
          "title": "Compare another field or geospatial role",
          "description": "See which jobs own observations, maps or formal judgments.",
          "purposeHint": "Use if you want a third route",
          "ctaLabel": "Find another mapping career pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Record",
          "meta": "Recordkeeping and sign-off",
          "tone": "neutral",
          "title": "Write down a certification question",
          "description": "Keep an example of the work you want to perform and the authority it requires.",
          "purposeHint": "Bring to an interview",
          "ctaLabel": "Save a field-to-map question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Activity preference",
          "tone": "roleA",
          "title": "Explore instrument and evidence tasks",
          "description": "Compare your interest in collection, records and interpreting spatial evidence.",
          "purposeHint": "Useful before choosing a single route",
          "ctaLabel": "Explore geospatial work interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work rhythm",
          "meta": "Field and office balance",
          "tone": "roleB",
          "title": "Assess your fieldwork preferences",
          "description": "Consider travel, notes, drawing reviews and independent deadlines.",
          "purposeHint": "Use to evaluate actual positions",
          "ctaLabel": "Explore mapping work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual surveying roles",
      "profileLinks": [
        {
          "label": "Surveying and mapping technician profile",
          "href": "/en/career/jobs/surveying-and-mapping-technicians"
        },
        {
          "label": "Surveyor occupational profile",
          "href": "/en/career/jobs/surveyors"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "Is a technician just a beginning surveyor?",
        "answer": "The occupations have different responsibilities. The technician collects or processes data for review. The surveyor plans the work, judges the evidence and may certify a result if authorized."
      },
      {
        "id": "pay",
        "question": "How should I read the national wage gap when comparing offers?",
        "answer": "Start with offers from the same market and work period. Compare guaranteed pay, site travel and overtime, then check whether the job only edits records or adds field responsibility and authorized review. Find out how those duties affect its level. At the same grade and location, check whether the job only records points or also takes part in evidence review before certification.\n\nUse guaranteed paid field and office hours at the same location and grade. Leave vehicle expenses, travel time, overtime and equipment on separate lines. The paid scope can include checking coordinates, field evidence or release documentation. A crew helper who only transports equipment will have fewer of those deliverables."
      },
      {
        "id": "entry",
        "question": "Should I study mapping or prepare for a license?",
        "answer": "Mapping preparation helps if the role builds working records. If the goal is independent review or signing, check the education, supervised experience and licensure route with the relevant state."
      },
      {
        "id": "automation",
        "question": "Can mapping software settle a boundary conflict?",
        "answer": "It can flag duplicate labels, identify missing fields or show the recorded geometry. A reviewer must determine which source applies and whether the evidence can support a conclusion."
      },
      {
        "id": "mobility",
        "question": "Which technician skills transfer to surveyor work?",
        "answer": "Field documentation, coordinate literacy and drawing review transfer. Evidence evaluation and knowledge of the applicable rules and liability take separate preparation."
      },
      {
        "id": "work",
        "question": "How can I tell whether a job is mostly fieldwork?",
        "answer": "Ask for the field-to-office schedule and who enters, checks and reviews data before delivery. Job titles alone do not specify the split."
      }
    ],
    "sourceGroups": [
      {
        "id": "tasks",
        "title": "Occupational work and preparation",
        "links": [
          {
            "label": "Field and mapping technician tasks",
            "href": "https://www.onetonline.org/link/summary/17-3031.00#Tasks",
            "note": "See collection and records."
          },
          {
            "label": "Surveyor responsibility reference",
            "href": "https://www.onetonline.org/link/summary/17-1022.00#Tasks",
            "note": "See planning and evidence review."
          },
          {
            "label": "National education and training table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Read the two separate occupations."
          }
        ]
      },
      {
        "id": "wages",
        "title": "May 2025 U.S. employee wage estimates",
        "links": [
          {
            "label": "Survey and mapping technician annual wage row",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=170000&measure=13&occupation=173031&year=2025",
            "note": "National SOC 17-3031."
          },
          {
            "label": "Surveyor wage row",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=170000&measure=13&occupation=171022&year=2025",
            "note": "National SOC 17-1022."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Surveying and mapping technicians national wage data",
            "href": "https://www.onetonline.org/link/localwages/17-3031.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Surveyors national wage data",
            "href": "https://www.onetonline.org/link/localwages/17-1022.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "surveying-and-mapping-technicians-vs-surveyors",
    "locale": "zh-TW",
    "title": "測量與製圖技術人員 vs 測量專業人員：圖面差異怎麼交接？",
    "description": "比較外業、圖面編修與測量成果的責任，並釐清國土測繪、助理甄試和實際招募條件的差別。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "新增點位的圖跟舊有資料對不起來。測量與製圖技術人員先把底圖、外業紀錄和點號對好。測量專業人員要確認方法和基準能否支持成果，並交代簽署界線。偏好整理現場觀測和圖面，可以看技術職。想從規劃一路做到成果審查，可以看測量專業方向。",
      "roleA": {
        "badgeTitle": "測量與製圖技術人員",
        "riasecLabel": "何倫 前三維 RCI",
        "aliases": "測量助理、製圖技術職",
        "keywords": "點號、圖層、外業紀錄"
      },
      "roleB": {
        "badgeTitle": "測量專業人員",
        "riasecLabel": "何倫 前三維 CRI",
        "aliases": "測量規劃與成果覆核",
        "keywords": "作業基準、證據、簽署"
      },
      "interviewBoundaryTitle": "面談時先拿一張工作圖問權責",
      "interviewBoundaryQuestions": [
        "技術同仁能更改哪些圖層或點號？何時交給覆核人員？",
        "什麼成果會對外提供，誰可以正式簽署？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RCI 與 CRI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "把現地觀測做成能覆核的圖資",
      "summary": "點號、來源和圖說版次是兩端共用的線索。",
      "ariaLabel": "技術端提供外業與圖面紀錄，專業端回覆已確認和仍待查證的範圍",
      "leftZoneTitle": "技術端留下證據",
      "leftSteps": [
        {
          "title": "整理外業資料",
          "detail": "核對點號、紀錄與圖面的位置。"
        },
        {
          "title": "標出差異",
          "detail": "保留重複點號或缺來源的欄位。"
        },
        {
          "title": "附上工作版本",
          "detail": "標明更動、時間與原始資料存放處。"
        }
      ],
      "centerZoneTitle": "準備兩次交接",
      "upperBridge": {
        "title": "接收覆核意見",
        "line1": "辨認允許更新和暫不出件的範圍。",
        "line2": "記下準備修改與核定的人。"
      },
      "lowerBridge": {
        "title": "交附來源的圖資",
        "line1": "連結點號、觀測紀錄與圖面。",
        "line2": "清楚寫尚未釐清的項目。"
      },
      "rightZoneTitle": "專業端確認成果",
      "rightSteps": [
        {
          "title": "查工作要求",
          "detail": "說明使用的基準及交付範圍。"
        },
        {
          "title": "核實證據",
          "detail": "比較現有觀測、舊有成果與缺漏。"
        },
        {
          "title": "交付結論及限制",
          "detail": "列明可用的圖件和未解決事項，依權責簽署。"
        }
      ]
    },
    "matrix": {
      "title": "測量職缺的任務並排看",
      "summary": "其餘三列說明作品、工時和轉向。\n\n測量製圖與測量師都要看點位，但要交的成果及確認責任不同。技術端可依授權保留現場本、圖層、識別與座標來源，列需要覆核的點。測量專業端查地籍或工程用途、原資料效力與相衝突的位置，有適用權責時才簽查。圖件看起來合理不能表示每個位置已測驗或可對外採認。\n\n同一點位在紙本、圖上和另份驗收紀錄有不同值時，可以先查時間、不同使用目的和來源。製圖者保留原檔並報尚未排除的衝突，不能合成中間數。測量覆核人按本職任務提出條件或後續查核，該簽的還須有原證與授權。若某份文書不能代表這點位，就應另行索取。\n\n面談樣本可以用自製紙上點位索引，先列版本、看見的數值、出自什麼地方及要向誰補。技術端可交一份圖件和採樣紀錄差異，測量端交是否可以核位置或送圖的說明。兩者不需要真的進場測量或用真實人與地點。無法對外使用的地籍或工程資料不要放作品，只談證據的結構。\n\n有的公司測地形、地籍、施工或其他空間資料，外業與內業比例不一。問聘書的現場範圍、圖檔、交件與使用權，確認角色會見到哪一次原件或覆核。想進專業測量，核當地受監督與證書的實際規定；想學製圖，問誰提供規格及點位發現歧異要怎麼交件。\n\n初期的轉職經驗也看工作對象。做過 CAD、GIS 和資料庫可協助整理點位、版次和標註，但不是專業資格。測量職務看是不是需要判讀、接觸外業、處理原資料與正式成果。部分工作會領到野外、交通或超時費，家附近的內業也可能要外勤核資料。不要僅依一份公告推全市場。\n\n工作如果按時、按案、出圖或含多日外業，先核保障額、加班費、休假、交通、必要設備和訓練。跨地區時間或補測遇延期是否照算，要看業主和雇主的約定。技師仍可在支援階段就做重要資料，測量師可能有專案、審圖、管理及品質責任。依同城同級的書面要求與時段算。\n\n從製圖轉測量需要補適用證照、職務的實際完成與指導；從測量轉製圖可帶入時間、資料品質和地點的說明，再掌握成果格式與使用者。通用能力是能找到原資料、保留異動，再告訴別人什麼可以確定。問題若是界址或成果，要查誰被指派覆核，不以練習卡代替授權。\n\n求職時一份可用面談題是要求說明圖件怎樣成為定稿。誰收原檔、哪個欄需現地確認、若座標與圖說不符要保留哪些，送誰最終判斷。能回看已授權的整段成果，比只看軟體的表格或量測數字更能辨識技術和專業各自負責什麼，也有助於評估學習與待遇。\n\n若一份圖面改版，先辨曆日、點位、座標系統、使用目的、舊材料和判定角色。製圖職可保留不同來源，不改掉有差的座標；測量專業者查哪個資料有足夠依據、是否涉及可出具有效成果，按受指派範圍與地區規定。新的圖看起來齊備仍須有人實地或原始覆核。\n\n內外業安排要看實際單位和工作型態。地籍、工地、管線、建築與資料維護都可能需要 GIS 或 CAD，也有設備狀態、行程、必須到現場的限制。問雇主哪一件工作由誰核、幾個版本需要留、指導人能不能回到現場或圖說說明。不從軟體與本職名字推估協作責任。\n\n面談可給一份已允許分享的圖或自己編的內容。技術端留點位、圖層和來源，確定難以判讀需要哪位下一站的人。專業端可說是否已有證據支持位置或範圍、還需什麼輸入及職務權責。不能用候選稿或輸入框表示已完成專業簽證。這一比較可以關注工作而不附真實場址。\n\n比較到職第一年，除了週末、交通和日照，要問是否有技師帶、能否參加資料或圖說判斷與完成一次正式交接。部分職缺先整理資料、畫出圖框及補附件，後續有機會學到實地核對與進階繪圖。其他可能從頭到尾按既有素材轉檔，成長機會不同。\n\n待遇以書面同地同級比，將固定月數、交通住宿、外業補助、津貼、資格維持和真正值班放一起。若同在一間公司但要負責不同現場，另查保證會排幾天、請假替補和取得適用測量帶訓。問職等對成果、會同勘查或跨師所的權責怎麼衡量，才能算哪種職缺值得。\n\n如果圖件需要交給公部門或案場人員，請說明批准人、適用的尺度、版本與現地來源，別讓未核點位出現在可採用欄。",
      "roleAColumn": "外業紀錄及製圖",
      "roleBColumn": "規劃及測量成果",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "最常核的紀錄",
          "roleA": "外業手冊、點號、草圖與圖資來源。",
          "roleB": "委託範圍、基準、舊資料和要交付的成果。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "成果",
          "roleA": "可查原始來源的工作圖、點位和異常清單。",
          "roleB": "方法與限度有記錄的成果或核定意見。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "資料不同時",
          "roleA": "保留兩份資料與對應圖層，提請覆核。",
          "roleB": "查哪筆紀錄與本次需求相符，缺證時留下限制。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "權責",
          "roleA": "整理或編修工作圖，正式核定由指定人員依規定辦理。",
          "roleB": "按法域、案件類型和授權範圍負責審查或簽署。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "作品準備",
          "roleA": "做一份點號能追到原始紀錄的圖資索引。",
          "roleB": "做一份說明兩筆資料何以不宜直接合併的證據摘要。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作安排",
          "roleA": "問一天有多少時間在現地或回辦公室製圖。",
          "roleB": "問需不需要聯絡委託人、處理覆核和現場佐證。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "職涯變動",
          "roleA": "圖面、紀錄和觀測經驗可用，另補測量規劃和責任界線。",
          "roleB": "審查身分可帶動協作，仍須熟悉團隊的圖資登錄方式。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一個點在底圖上有兩種位置",
      "summary": "教學案例模擬資料交付前的差異紀錄。",
      "triggerLabel": "外業編號與圖面不一致：",
      "triggerBody": "兩份文件寫相同點號，當中的圖面位置不同。",
      "triggerCaveat": "現有資料只能確認差異，尚不能判定哪個位置可採用。",
      "rows": [
        {
          "stage": "留下兩份來源",
          "roleLabel": "測量助理端",
          "tone": "roleA",
          "verifiedFacts": "外業紀錄和底圖都已留存。",
          "openGaps": "打錯點號或使用不同版本尚待查。",
          "actionAndApproval": "整理差異及原始來源，交專業覆核人員。"
        },
        {
          "stage": "確認能否送出",
          "roleLabel": "專業覆核端",
          "tone": "roleB",
          "verifiedFacts": "交付要求是圖面能追到原始紀錄。",
          "openGaps": "現有來源不足以簽署有疑義的點。",
          "actionAndApproval": "註明待補文件與下一步，在被授權的範圍內核定。"
        }
      ],
      "recoveryAcceptanceTitle": "讓覆核人員接得上",
      "recoveryAcceptanceCriteria": "交接要有待查點、來源、當前版次與聯繫窗口。",
      "defenseLayerNote": "圖資工具可以對出差異位置，無法單靠提示決定法律或成果效力。"
    },
    "payAndCerts": {
      "title": "臺灣職缺待遇和測繪權責",
      "summary": "目前材料無同口徑的兩項單職薪資。可用市場、聘期、工作位置和資格責任核聘用條件。",
      "salaryHeading": "先分外業勤務與正式成果工作",
      "salaryBody": "勞動部表 3「測量師及製圖師」合併職類，全時受僱者在 114 年 7 月平均經常性薪資 51,257 元，113 年全年平均薪資所得 72.5 萬元。\n\n表 15 專業、科學及技術服務業中，建築、工程服務及技術檢測、分析服務業的同一職類為 48,576 元、69.5 萬元。這是同一職類不同樣本範圍，沒有把兩個細職稱分列，無法估算職稱差。\n\n比較同縣市、聘期與職等，把本薪、外業加給、交通、駐點及正式成果責任改用同一期間。只要修圖或填寫點號的工作與要覆核、對外出件的工作不同，面談時核其如何影響職等和給付。",
      "certs": [
        {
          "name": "國土測繪與人員任用",
          "officialScope": "《國土測繪法》是查國土測繪業務的法源。國土測繪中心也有具名測量助理甄試樣本。",
          "workplaceBoundary": "助理甄試條件不能代替正式簽署與執業條件。應查該職缺的工作和所適用的業務規定。",
          "verificationTips": "面談時分別核招募資格、業務範圍與成果簽署者。",
          "officialLinks": [
            {
              "label": "國土測繪法條文",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060090",
              "note": "查適用業務和人員規定。"
            },
            {
              "label": "內政部國土測繪中心測量助理甄試",
              "href": "https://www.moi.gov.tw/News_Content.aspx?n=11&s=340138&sms=9009",
              "note": "具名職缺樣本，不能推定整個職類。"
            }
          ]
        },
        {
          "name": "測量技術士的工程與地籍類別",
          "officialScope": "教育部證照資料庫將測量技術士分為工程測量與地籍測量。國土測繪法對一定級別的測量技術士列有資格用途。",
          "workplaceBoundary": "應先查工作屬工程或地籍，再區分測繪業人員資格和測量技師的執業及簽核權。",
          "verificationTips": "詢問外業量測、資料檢核及成果簽章由誰負責，並查雇主接受的類別和級別。",
          "officialLinks": [
            {
              "label": "教育部測量技術士證照資料",
              "href": "https://me.moe.edu.tw/license/view.php?frm=3&lid=136",
              "note": "見工程測量與地籍測量。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "帶著三類工作時間去問",
      "interviewChecklistQuestions": [
        {
          "label": "外業與製圖",
          "question": "外業、電腦製圖及跨地點交通各占多少時間？"
        },
        {
          "label": "覆核與簽署",
          "question": "誰告知本案成果可使用，哪項工作會納入職等或專業責任？"
        }
      ]
    },
    "checklist": {
      "title": "你喜歡留紀錄還是核成果",
      "summary": "從作品和工作條件各選一項。",
      "skillsHeading": "面談作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "做圖資來源索引",
          "summary": "讓別人循點號找到原外業紀錄。",
          "interviewQuestions": [
            "點號不一致時，工作圖要怎麼備註？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "做一份證據說明",
          "summary": "示範資料可用和待查之處。",
          "interviewQuestions": [
            "哪種案件由專業人員核定圖面？"
          ]
        }
      ],
      "conditionsHeading": "出勤與職務責任",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "現地觀測及製圖",
          "summary": "思考是否適合頻繁外出、回來編修資料。",
          "interviewQuestions": [
            "一週幾天會外出？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "成果覆核與溝通",
          "summary": "思考是否願意常向客戶說明證據侷限。",
          "interviewQuestions": [
            "提交成果前會與誰共同覆核？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "正式圖面跟工作圖版本如何區分？"
      ],
      "crossTrackNote": "兩職都接觸圖資。選擇時看職缺要你留存什麼、覆核什麼或簽核什麼。",
      "offlinePrintHint": "帶一份去除機密資訊的圖面，標出來源、改版和核定欄。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：查閱兩種待核點",
      "summary": "任選一軌。用教學索引寫回覆，不處理真實地籍。",
      "publicLinks": [
        {
          "label": "測量與製圖工作內容",
          "href": "https://www.onetonline.org/link/summary/17-3031.00#Tasks",
          "note": "背景資料，題目所需都在索引。"
        }
      ],
      "factSummary": "教學索引 G5 有六個點 A1 到 A6。A2 在一份原紀錄的座標是 26，另一份是 62，A6 沒附原紀錄，其餘都有一筆可查來源。\n\n教學規定：來源矛盾或缺件就留待查，不得簽發該點成果。製圖端可註記，指定成果覆核人員才可核准改版。\n\n僅用 G5 的六點紙上索引，不去丈量場地，也無法從題卡提供實際簽發。回件先列點號、兩份現有來源或缺的那份、目前狀態及負責覆核的人。已留一份來源的點只說有可查材料，不推定它們早已正式簽證。\n\n保留原圖版與資料順序，座標衝突不可取平均。測量或製圖端可以指出兩點要補，只有指定成果覆核者有放出核准稿的權責。\n\n先在回件抄原索引版次，列兩個點的目前待查狀態及與哪份資料對應，方便下一位依原件追查。",
      "taskA": {
        "title": "製圖端交班",
        "instruction": "數出待查點，說明保留與待補紀錄，寫明核准人。"
      },
      "taskB": {
        "title": "覆核端回覆",
        "instruction": "指出待查點及筆數，說明不能簽發的結論及核准人。"
      },
      "rubricTitle": "三項答題檢查",
      "rubricPassRule": "兩項共用加本線一項。",
      "rubricItems": [
        "共用：清點並列出符合待查的點。",
        "共用：指定成果覆核人員核准改版。",
        "製圖：保留 A2 兩來源並要求補 A6 原紀錄。",
        "覆核：缺證時暫不簽發兩點成果。"
      ],
      "sampleAnswerA": "A2 和 A6 共兩點待查。保留 A2 兩份來源，請補 A6 原紀錄。指定成果覆核人員核准改版。 A2 的 26 和 62 都要保留，待另一道證據釐清；A6 另請提供對應的原紀錄，兩點各註記。",
      "sampleAnswerB": "兩點待查，即 A2、A6。來源矛盾和缺件未處理前，兩點都不簽發。指定成果覆核人員核准改版。 保持兩點待查，暫不能認定 A2 的正確座標或 A6 位置。待原件補核後送成果覆核人依程序核准。",
      "publicLinksHeading": "測繪職務參考：",
      "factSummaryHeading": "圖面索引摘錄：",
      "sampleAnswerALabel": "製圖端範例：",
      "sampleAnswerBLabel": "覆核端範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "把測繪方向再問具體一點",
      "summary": "依尚未確認的外業、製圖或覆核工作選一項。",
      "cards": [
        {
          "id": "compare",
          "badge": "看相鄰職務",
          "meta": "空間與圖資",
          "tone": "neutral",
          "title": "再比一組圖資工作",
          "description": "比較其他職務是整理現況、編修圖面還是核定成果。",
          "purposeHint": "還在比較幾種工作時參考",
          "ctaLabel": "尋找相鄰空間工作",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "寫下問題",
          "meta": "面談備忘",
          "tone": "neutral",
          "title": "核對出勤與正式圖面",
          "description": "把想問的外業時間、工作版本及核准人放在一起。",
          "purposeHint": "適合比對兩份徵才",
          "ctaLabel": "整理測繪面談問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索興趣",
          "meta": "何倫活動",
          "tone": "roleA",
          "title": "看看喜歡外業或核資料",
          "description": "想想動手觀測、細節紀錄和判讀矛盾的活動偏好。",
          "purposeHint": "職涯方向不清楚時使用",
          "ctaLabel": "比較空間活動興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "現地與辦公",
          "tone": "roleB",
          "title": "檢視適合的外業工時",
          "description": "評估出勤、製圖、紀錄整理及專案期限。",
          "purposeHint": "評估職缺安排時使用",
          "ctaLabel": "探索外業與製圖節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查兩個單職檔案",
      "profileLinks": [
        {
          "label": "測量與製圖技術人員職務檔案",
          "href": "/zh-TW/career/jobs/surveying-and-mapping-technicians"
        },
        {
          "label": "測量專業人員職務檔案",
          "href": "/zh-TW/career/jobs/surveyors"
        }
      ]
    },
    "faqs": [
      {
        "id": "choice",
        "question": "外業測量助理和測量專業人員差在哪？",
        "answer": "助理可協助觀測、定位資料和製圖。專業人員則依工作核對測量基準、成果與責任。先看委託單位或公司的實際委託和核定流程。"
      },
      {
        "id": "salary",
        "question": "外業多一點會有多少薪資差？",
        "answer": "要用同縣市、職等及聘期的兩份待遇逐項比。本薪、外業津貼和交通請分開，另外查是否僅整理資料或負責正式成果評量。同職等職缺也要分清填點位、編修工作圖和參與成果覆核的責任。\n\n同縣市同職等分外業和內業的保證有薪時數；交通、轉場、加班和器材另列。定級看查核點位、保管圖資和圖件交付的範圍。只跟車搬器材時，較難累積可驗收成果。"
      },
      {
        "id": "approval",
        "question": "繪圖經驗能讓我獨立簽署成果嗎？",
        "answer": "繪圖工作與成果簽署分開。須查該業務的規定、任用範圍以及指定負責人。"
      },
      {
        "id": "entry",
        "question": "初次面談要帶什麼？",
        "answer": "技術端可以帶點號及原始紀錄索引。專業端可準備一份說明成果適用範圍與不確定項目的案例。"
      },
      {
        "id": "system",
        "question": "圖資軟體能自己決定哪筆點位正確嗎？",
        "answer": "軟體可指出重複標示或資料缺項。是否採用仍由人員檢查原紀錄、基準和用途。"
      },
      {
        "id": "shift",
        "question": "測量工作每天都在外面嗎？",
        "answer": "要看團隊分工。職缺可能安排外業、回辦公室製圖或覆核，面談時查一週出勤比例與駐點。"
      }
    ],
    "sourceGroups": [
      {
        "id": "roles",
        "title": "職務工作內容參考",
        "links": [
          {
            "label": "技術職的現地與製圖內容",
            "href": "https://www.onetonline.org/link/summary/17-3031.00#Tasks",
            "note": "參照圖資、點號與觀測紀錄。"
          },
          {
            "label": "測量規劃與成果的職務內容",
            "href": "https://www.onetonline.org/link/summary/17-1022.00#Tasks",
            "note": "參照規劃基準和覆核工作。"
          }
        ]
      },
      {
        "id": "taiwan-occupational-approval-boundary",
        "title": "適用職責和正式審查原規定",
        "links": [
          {
            "label": "臺灣國土測繪法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0060090",
            "note": "核測繪業、專業人員與有權提交成果的適用規範。"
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
            "note": "表 3 全行業與表 15 建築、工程服務及技術檢測、分析服務業「測量師及製圖師」列。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "loan-interviewers-and-clerks-vs-loan-officers",
    "locale": "zh",
    "title": "贷款面签与信贷文员 vs 信贷专员：资料收齐后谁继续办？",
    "description": "看贷款材料的收件、补件、贷前调查和送审怎样分工，区分资料完整、调查意见及最终审批。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "客户临近送审时补上传了一张收入证明。文员标清哪份有效、哪项授权还缺。信贷专员询问用途、核对调查证据并送有权岗位审查。喜欢把材料收准、留得住版本，可以看受理文员。想跟进客户需求、贷前调查和批准条件，可以看信贷专员。",
      "roleA": {
        "badgeTitle": "贷款面签与信贷文员",
        "riasecLabel": "霍兰德 前三维 CES",
        "aliases": "信贷文员、贷款受理",
        "keywords": "收件、凭证版本、补件记录"
      },
      "roleB": {
        "badgeTitle": "信贷专员",
        "riasecLabel": "霍兰德 前三维 CES",
        "aliases": "银行信贷专员",
        "keywords": "贷款用途、贷前调查、送审意见"
      },
      "interviewBoundaryTitle": "面试先查送审与发回",
      "interviewBoundaryQuestions": [
        "谁确认末次提交的资料可以使用？",
        "谁负责贷前调查，谁有权批准授信？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CES 与 CES。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "从三份已收材料到下一步审查",
      "summary": "受理查文件，专员查调查条件，两岗共享同一份状态记录。",
      "ariaLabel": "收件和贷前调查在材料清单、时间及送审状态处连接",
      "leftZoneTitle": "文员维护申请材料",
      "leftSteps": [
        {
          "title": "记录收到什么",
          "detail": "逐类登记申请材料及上传时间。"
        },
        {
          "title": "标清版本和缺项",
          "detail": "把替代材料和待补授权分开记录。"
        },
        {
          "title": "移交索引",
          "detail": "按流程将有效资料与缺项送审查岗。"
        }
      ],
      "centerZoneTitle": "两份交接证明",
      "upperBridge": {
        "title": "回传调查和送审状态",
        "line1": "标注待补项、负责人员和书面意见。",
        "line2": "不要用送审状态向客户承诺结果。"
      },
      "lowerBridge": {
        "title": "把清单交给调查侧",
        "line1": "清单列有效版本、保留版本和缺项。",
        "line2": "没有看到的资料不标已核。"
      },
      "rightZoneTitle": "专员组织调查与送审",
      "rightSteps": [
        {
          "title": "厘清贷款请求",
          "detail": "核客户所报用途、期限与申请材料。"
        },
        {
          "title": "组织贷前证据",
          "detail": "把已查、客户陈述和待核条件分列。"
        },
        {
          "title": "请有权岗位复查",
          "detail": "送审并记录下一步要补的资料。"
        }
      ]
    },
    "matrix": {
      "title": "看两份岗位描述写的是什么动作",
      "summary": "展开可比较准备、工作节奏和转岗。\n\n一份申请同时经过受理与专员时，保留谁看了哪份原件。文员可以核身份证明、收入资料、申请用途与授权的状态，按来源与版次建索引。专员可以根据岗位权限解释下一步、补收材料并向审查人提出方案。支持、申请评估和审批决定有不同条件，不把齐备率写成贷款通过的概率。\n\n举个纸面交件例，客户后来给了更新的收入材料，受理岗先看发送人、适用期间和哪份已确认替代。专员看新收入、现有授权和后续哪些资料可使用，仍缺合适的授权就按书面程序跟进。两边都可以写明对现有材料可作什么判断、下一位是谁，不在备注栏补造经过或获批日期。\n\n岗位名称可叫受理、助理、经办、客户经理、放款专员或不同条线。先查业务是住房抵押、消费贷款、企业融资或其他；再查提供的是文书、补件、客户沟通、审查建议、业务审批或放款。工作在不同机构有不同规则，不从软件账号、过去审批或培训测试直接推断能够独立定客户的终审结果。\n\n准备职业作品可用一份模拟四栏索引与一份补件函要点。受理角色写当前版本、缺少来源及复核，贷款专员写谁可解释要求、谁可接受新材料、多久会更新状态。客户资料只给被允许的人看。面试不用真实证件、贷款利率、账号或未公开制度，指出怎么问、怎么记及怎么保留待核即可。\n\n转岗从流程读起。文员有准确记录、解释缺项和归档能力，转贷款专员要核产品种类、阅读实际收入或业务资料的责任和可在授权下沟通的环节。专员转运营或质量要更熟悉版本、材料返还及并发处理，不能靠维持审批效果替代质量。入门时问是否由专人审第一份自己交的案卷。\n\n如果只接客户线索、机械提醒和归档，不一定会接触完整的原件复核或有依据的沟通；如果有资格看退件，可学到为什么部分材料没用、哪个岗位做了下一项审查。招聘如果只写审批效率，要问效率是对谁的动作、怎样识别需补资产和行为范围、能不能跟到书面回执。\n\n薪酬可看保底、已完成案件奖励、常规排班、接外勤、培训与是否附业务收入。不要用批复额度、经手材料量或客户说口头同意推算工资。问不同等级需做哪些材料判断、能否提交风险建议、谁负责管理客户与变更。按地区同等级列同周期保底，另列可能不能领取的部分与实际交通、沟通花时。\n\n当岗位在公司或外部服务，也要比工作授权。受理可能只按雇主说明收材料，外部服务包括取得联系、证明来源处理或另具资格，专员可能具备参与沟通的权限，也需遵守地区和产品限制。贷款政策和对客承诺不属于所有支持岗位可执行的工作，依原文件逐项核。\n\n面试复盘中可以问若一份授权丢失、贷款状态何时被谁更新。让单位说明自己能核材料内容、书面同意还是最终审批，之后如何在系统或文书里保持之前版本可回查。看职责有没有完整交件、人工指引和真实接收方，别只看“经办”两个字或以多办几件换来必然升等。\n\n比较发展时记录实际培训与工资的对接。受理独立核版本和归档是否算一个岗位级别，专员提出有原证的初步意见是否需持牌或只需内部授权。工作完成以后谁看回访、案外问题是交哪个主管，依合同和主管制度才能确定。带过往可分享的核件过程，不把在场的人名或客户案号当能力证书。\n\n客户修改用途时，不仅要知道说了什么，还要核有效文件、时间和是否仍可使用已收证明。文员将资料变化列在索引，不自行通知已可放款；专员可跟进真实业务授权并把评估与补件问题给对的人。对不同申请类型应清楚哪个部门核决定，不能用客户经理称呼代表可以自行给条件。\n\n申请材料本身也区分须原件、可接受的副本、只能内部查阅及应保留的历史。面试样本宜展示在缺数据时怎样向正确人提出问题和留下一次提交，而不提出有权操作具体客户。若工作要长期处理私密数据或异地见面，需核用人制度、公开信息范围及实际给付。\n\n两个岗位都可能有催办进度，真正差别在能不能解释资料、能不能明确适用权限以及有无获批准的评估责任。做职业计划时，把只整理材料、按书面条件联系、可写专业意见和有资格决定分成四种能力。比较聘书时给这些工作安排实际工时、培训和职等，不以核批准时限为个人薪酬目标。\n\n想了解低附加值任务时询问以后能否见到资料被退回原因、是否可复核当前版及新接手人。对一组真实规则，还要核谁可读取收入或个人资料、谁负责对账，不让作品引用雇主的账号、个人证件或隐私。\n\n另查不同贷款产品需要的材料清单与最新版本，明确收件确认、审查建议和批准如何交接。",
      "roleAColumn": "面签、受理与归档",
      "roleBColumn": "贷前调查与送审",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "首要交件",
          "roleA": "申请资料有效版本、补件清单和留痕。",
          "roleB": "贷前调查材料、客户需求与送审意见。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "输入",
          "roleA": "身份、收入、用途和授权文件。",
          "roleB": "客户陈述、经核资料、调查要求和审批流程。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "确认的事",
          "roleA": "资料是否到齐、有效版本是哪一份。",
          "roleB": "信息如何支持用途、条件与待补事项。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "批准范围",
          "roleA": "登记与沟通不直接产生贷款决定。",
          "roleB": "提请审查或提出建议，按授权决定能否同意。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入职准备",
          "roleA": "展示一份清晰的超期或缺项记录。",
          "roleB": "展示怎样把材料整理成可验证的调查意见。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作节奏",
          "roleA": "核收件量、补件以及临近窗口的排期。",
          "roleB": "核客户跟进、调查和送审的时间比。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "换方向",
          "roleA": "用台账能力过渡，补贷前调查和风险判断。",
          "roleB": "用客户与审查经验过渡，补文件和交接的精细化记录。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "送审前一小时客户又补了一份材料",
      "summary": "教学案例把更新版本、调查需要和审批状态分别写清楚。",
      "triggerLabel": "收入证明出现前后两个版本：",
      "triggerBody": "最新证明已收到，授权书仍没附件，审批系统无结论。",
      "triggerCaveat": "完成收件不能据此标成已批准。",
      "rows": [
        {
          "stage": "更新材料清单",
          "roleLabel": "文员侧",
          "tone": "roleA",
          "verifiedFacts": "最新收入证明在收件列表。",
          "openGaps": "客户是否能及时补授权尚未确认。",
          "actionAndApproval": "记录有效版本与缺件，交信贷专员。"
        },
        {
          "stage": "更新下一步",
          "roleLabel": "信贷专员侧",
          "tone": "roleB",
          "verifiedFacts": "用户递交了新文件。",
          "openGaps": "调查意见尚未复核。",
          "actionAndApproval": "按权限联系补件并把已核和待核事项送有权审批岗。"
        }
      ],
      "recoveryAcceptanceTitle": "合格的送审记录",
      "recoveryAcceptanceCriteria": "可辨别已收、核实、送审及已批准的状态，下一责任人可找到原件。",
      "defenseLayerNote": "录入、报审与决定是不同动作，不用同一个状态表示。"
    },
    "payAndCerts": {
      "title": "大陆金融业工资背景与岗位分工",
      "summary": "所用行业统计来自同一金融业，两份职位待遇应按用工条件拆开。",
      "salaryHeading": "2025 年金融业城镇单位年平均工资",
      "salaryBody": "国家统计局 2025 年城镇单位工资表 2、表 5 中，金融业城镇非私营单位就业人员税前年均工资为 211,164 元，城镇私营单位为 140,451 元。两岗共用这些行业数据，不能计算两个岗位的工资差。\n\n比较相同地区、职级和计薪周期，分开基本薪、绩效、客户任务和入职培训。\n\n有的工作以收件、台账为主，有的要承担调查和客户沟通。请核这类职责是否进入定级和考核，再算实际报价。",
      "certs": [
        {
          "name": "贷款调查人员的资料核实职责",
          "officialScope": "金融监管总局《个人贷款管理办法》要求贷款人在受理后核实申请材料并形成调查意见。",
          "workplaceBoundary": "受理或调查岗按机构范围核材料并留痕，调查记录可供审查，贷款批准权限另核。",
          "verificationTips": "问是否负责初件受理、尽职调查或风险初评，核记录留存与退补流程。",
          "officialLinks": [
            {
              "label": "金融监管总局个人贷款管理办法",
              "href": "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1151064&generaltype=1&itemId=4214",
              "note": "见第十四条关于受理后的调查核实。"
            }
          ]
        },
        {
          "name": "个人贷款审贷分离与授权审批",
          "officialScope": "《个人贷款管理办法》要求明确审批权限，实行审贷分离及授权审批。",
          "workplaceBoundary": "岗位有贷款建议职责时，是否能签批以及额度上限须以机构授权为准。",
          "verificationTips": "请面试官说明提交、审查和最终批准各由谁负责，以及超授权案件怎样上送。",
          "officialLinks": [
            {
              "label": "金融监管总局个人贷款审批条文",
              "href": "https://www.nfra.gov.cn/cn/view/pages/rulesDetail.html?docId=1151064&generaltype=1&itemId=4214",
              "note": "见第二十一条关于审批权限。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈把考核说具体",
      "interviewChecklistQuestions": [
        {
          "label": "资料或调查",
          "question": "本岗拥有哪个送审步骤，是否负责给出调查意见？"
        },
        {
          "label": "绩效条件",
          "question": "整理材料和跟进客户能否分别计入考核，什么时间认定？"
        }
      ]
    },
    "checklist": {
      "title": "更愿意核完整资料，还是处理贷款请求",
      "summary": "从作品和工作条件各挑一项。",
      "skillsHeading": "能说明责任的作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "列出有效版本",
          "summary": "用演示清单标出各证明的版本和缺失状态。",
          "interviewQuestions": [
            "怎样记录客户撤回或替换材料？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "写出贷前核查摘要",
          "summary": "写清资料支持哪些事实、哪些需要确认。",
          "interviewQuestions": [
            "调查意见由谁复核和批准？"
          ]
        }
      ],
      "conditionsHeading": "看工作时间给到哪里",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "受理窗口",
          "summary": "看看是否喜欢频繁补件和临近截止整理。",
          "interviewQuestions": [
            "晚到材料按到件时间还是预约处理？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "客户沟通",
          "summary": "了解是否要同时查资料和解释流程。",
          "interviewQuestions": [
            "一次申请需要在几个环节联系客户？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "审批中发现仍缺证，谁负责更新申请人，记录在哪？"
      ],
      "crossTrackNote": "贷款专员也会收件，判断岗位重心要看哪项申请决定与你的工作有关。",
      "offlinePrintHint": "带一份教学材料清单，划出你最愿意负责的两种动作。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：补件快到截止时间",
      "summary": "任选一边，用教学材料判断当前状态，无需判断客户能否贷款。",
      "publicLinks": [
        {
          "label": "贷款受理任务参考",
          "href": "https://www.onetonline.org/link/summary/43-4131.00#Tasks",
          "note": "用于理解工作，作答只读以下清单。"
        }
      ],
      "factSummary": "教学习题 D7：需要身份、收入、用途、授权四类。身份和用途均齐，收入第 3 版是有效件，替代第 2 版。授权缺失。\n\n文员可更新索引，专员可沟通补件并送审，只有审批负责人可作决定。\n\nD7 纸面文件的四栏分别填身份、收入、用途和授权；旧版收入保留在历史栏而不替代当前版。完成度按材料类别计，不把两份收入文件当两个类别。文员交资料来源及状态，贷款专员写缺项向哪里补和原交件仍是第几版，最后由审批人决定。\n\n不能根据前三类齐就宣布贷款获批、已发出或有权先查额外资料。练习页不使用真实个人证件、账户及信用内容。补到授权后，按当前委托和适用流程再提交，不覆盖原件。",
      "taskA": {
        "title": "文员交接",
        "instruction": "写有效收入版次、齐备多少类和缺件，并标决定人。"
      },
      "taskB": {
        "title": "专员说明",
        "instruction": "写版次、完成度、应联系补哪项及决策权限。"
      },
      "rubricTitle": "自查两轨交件",
      "rubricPassRule": "两条共用加本轨一条。",
      "rubricItems": [
        "共用：按四类核数量及有效版。",
        "共用：审批负责人作贷款决定。",
        "文员：登记授权缺件。",
        "专员：沟通授权补件并等待审批。"
      ],
      "sampleAnswerA": "收入第 3 版有效，齐备 3／4 类，缺授权文件。索引记下并交专员，审批负责人决定。 索引写收入第 2 版仅留历史，第 3 版有效。四栏需授权的那一栏单列待补，不将两份收入累计。",
      "sampleAnswerB": "收入使用第 3 版，四类已齐三类。联系客户补授权后才能送齐，贷款由审批负责人决定。 客户确认授权前保持待审，核是否为本人的适用文件，不作授信承诺。交接保留版次和缺项以供核对。",
      "publicLinksHeading": "职责任务：",
      "factSummaryHeading": "资料版本单：",
      "sampleAnswerALabel": "文员交接摘要：",
      "sampleAnswerBLabel": "专员交接摘要：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "继续比较贷款流程上的工作",
      "summary": "按想弄清的职责或条件选一项。",
      "cards": [
        {
          "id": "compare",
          "badge": "下一组",
          "meta": "相关金融岗位",
          "tone": "neutral",
          "title": "看看其他信用或审核职务",
          "description": "比较客户沟通、权限与交件分别由谁负责。",
          "purposeHint": "还在看几个岗位时用",
          "ctaLabel": "查别的信用审核方向",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面谈工作单",
          "meta": "材料与授权",
          "tone": "neutral",
          "title": "记一条送审问题",
          "description": "写下想问雇主的版本记录、客户联系与审批分工。",
          "purposeHint": "带去下一轮面谈",
          "ctaLabel": "保存受理与审查问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣探索",
          "meta": "任务偏好",
          "tone": "roleA",
          "title": "看看更喜欢查文件或沟通",
          "description": "把材料留痕与客户调查作为不同活动来比较。",
          "purposeHint": "了解工作日常时试",
          "ctaLabel": "探索信贷工作兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作节奏",
          "meta": "截止和客户",
          "tone": "roleB",
          "title": "核对希望的跟进强度",
          "description": "对照现场收件、补件频率和多个审批节点。",
          "purposeHint": "看具体职位时使用",
          "ctaLabel": "评估贷款工作方式",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "阅读两份职业资料",
      "profileLinks": [
        {
          "label": "贷款面签与信贷文员岗位档案",
          "href": "/zh/career/jobs/loan-interviewers-and-clerks"
        },
        {
          "label": "信贷专员岗位档案",
          "href": "/zh/career/jobs/loan-officers"
        }
      ]
    },
    "faqs": [
      {
        "id": "work",
        "question": "两岗都接触客户，有什么分界？",
        "answer": "受理侧负责材料与文件状态，专员侧组织贷前调查与后续沟通。具体审批由有权岗位处理。"
      },
      {
        "id": "pay",
        "question": "金融业平均工资能算出两岗差多少吗？",
        "answer": "不能。用同城、同岗位等级的基本薪和绩效条件对比，问清工作只是收件，还是要调查、跟进与送审。再核这些职责如何影响考核。同职级还要核收件之后是否继续负责调查、送审或贷后跟踪。\n\n同城同级先按保底月数折算，再核件数奖金是受理、审批、放款还是到账时计，撤单或冲回另列。定级可看能否独立解释缺件或做书面复核。只录入材料不等同于能审查或签批。"
      },
      {
        "id": "entry",
        "question": "新入行可以准备什么？",
        "answer": "文员可以准备一份清楚的材料索引，专员可以准备一份写有证据来源与待核事项的调查意见样例。"
      },
      {
        "id": "authority",
        "question": "把文件打包送上去，能告诉客户通过了吗？",
        "answer": "不能从送审状态得出批准。可以按岗位权限告知已收文件、要补什么和当前进度。"
      },
      {
        "id": "auto",
        "question": "系统可以自动判申请通过吗？",
        "answer": "系统可登记版本和提醒缺件。审批动作由有权的岗位按流程核实并确认。"
      },
      {
        "id": "transfer",
        "question": "文员转信贷专员要补哪块？",
        "answer": "材料核验和沟通可以延用，再练贷款用途核实、贷前调查及向审批人说明证据强弱。"
      }
    ],
    "sourceGroups": [
      {
        "id": "pay",
        "title": "大陆金融业统计来源",
        "links": [
          {
            "label": "2025 年金融业城镇单位工资表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "表 2、表 5 按单位所有制。"
          }
        ]
      },
      {
        "id": "work",
        "title": "个人工作职责参照",
        "links": [
          {
            "label": "贷款收件与文员任务",
            "href": "https://www.onetonline.org/link/summary/43-4131.00#Tasks",
            "note": "对照资料和沟通工作。"
          },
          {
            "label": "贷款专员调查与送审",
            "href": "https://www.onetonline.org/link/summary/13-2072.00#Tasks",
            "note": "对照申请及贷款流程。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "loan-interviewers-and-clerks-vs-loan-officers",
    "locale": "en",
    "title": "Loan Clerk vs. Loan Officer: From Intake to Review",
    "description": "Compare documenting a loan application with discussing the request and routing it for an authorized decision.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A borrower uploads a revised document an hour before review. The clerk identifies the active version and records what is missing. The loan officer clarifies the purpose and terms, and moves the request to the person authorized to decide. Choose intake work if you like keeping documents traceable. Choose loan officer work if you want more client discussion and responsibility for advancing the credit request.",
      "roleA": {
        "badgeTitle": "Loan Interviewers and Clerks",
        "riasecLabel": "Holland top 3 CES",
        "aliases": "Loan clerk, loan intake clerk",
        "keywords": "Application files, document requests, completeness records"
      },
      "roleB": {
        "badgeTitle": "Loan Officers",
        "riasecLabel": "Holland top 3 CES",
        "aliases": "Loan officer",
        "keywords": "Borrower discussion, credit review and decision routing"
      },
      "interviewBoundaryTitle": "Ask which actions the posting covers",
      "interviewBoundaryQuestions": [
        "Does the work stop at verifying that the file is complete?",
        "Would I take residential mortgage applications or offer terms, and what authorization does that require?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CES and CES. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Trace one application through two desks",
      "summary": "Start with a complete version history and keep the decision status visible.",
      "ariaLabel": "Intake builds the file and the officer adds context for authorized review",
      "leftZoneTitle": "Build the intake packet",
      "leftSteps": [
        {
          "title": "Receive the application",
          "detail": "Log the request date and identify the submitted documents."
        },
        {
          "title": "Track revisions",
          "detail": "Record the newest version, missing items and follow-up owner."
        },
        {
          "title": "Route the file",
          "detail": "Send the complete packet or a clear list of items still needed."
        }
      ],
      "centerZoneTitle": "Handoff for review",
      "upperBridge": {
        "title": "Return a decision or request",
        "line1": "Note which authorized reviewer needs evidence or has decided.",
        "line2": "Notify the borrower only within the role's authority."
      },
      "lowerBridge": {
        "title": "Transfer active documents",
        "line1": "Include the current version and borrower-provided information.",
        "line2": "Keep past versions if the process requires them."
      },
      "rightZoneTitle": "Clarify purpose and conditions",
      "rightSteps": [
        {
          "title": "Confirm the request",
          "detail": "Check the loan purpose, needed timeline and conditions."
        },
        {
          "title": "Gather underwriting context",
          "detail": "Separate borrower statements from verified evidence."
        },
        {
          "title": "Advance the request",
          "detail": "Provide a recommendation or route it for decision under lender policy."
        }
      ]
    },
    "matrix": {
      "title": "Compare document handling with credit responsibility",
      "summary": "The last three rows cover preparation, client workload and mobility.\n\nA loan file has two different states: the status of the documents and the status of the decision. An interviewer or clerk may check the active versions, contact the appropriate person about a missing item and maintain the index. An officer may discuss the required materials, assemble a submission or make a recommendation under assigned authority. A complete document file does not itself authorize a loan or allow someone to make a commitment in the lender’s name.\n\nTake a revised income document. The intake view can show the old version, valid period, source and whether a reviewer accepts the new one as current. The officer can consider what the file supports in that product and what still needs an applicant response before review. A new attachment does not fill a separate consent requirement. Use written roles and the applicable process; do not infer access to other financial information from a prior conversation or a complete identity row.\n\nScope can vary across residential origination, commercial credit, consumer products and internal operations. Ask which work needs a regulated authorization, who supervises entry activity and whether employment or contractor status changes the applicable rules. Document handling and appointment support need defined permissions. A lender’s credit decision still belongs to the authorized role. An office name or training course does not settle the authority for a specific regulated activity.\n\nIn a portfolio, create a synthetic checklist and a short contact note. One can show the four required records, which version counts, evidence already received and the entry awaiting consent. The other can explain what to ask the borrower, who should receive what and when the file can next be reviewed. Do not show actual financial details or imply that a requested document is already on file. Show the reviewer how to check the version without repeating it publicly.\n\nFor an entry role, ask whether you will see a file again after intake. Someone who files documents may learn accuracy and communication but not the conditions used by the review desk. A more involved assignment can teach how to resolve duplicates, check dates and report what still blocks the handoff. An officer position can offer practice with borrower communication and decision boundaries if it is assigned and reviewed. Ask when a mentor checks the first independent example.\n\nCompare the written terms of the two offers. Include base salary or guaranteed hours, commission or award conditions, desk coverage, applicant meetings, training and expenses. A posted amount for a loan does not represent a worker’s pay. Confirm which steps a role can own, what grade credits a quality review or appropriate product experience and which work happens without a payment guarantee. Put the two offers into the same market and period before comparing.\n\nA change between internal processing, regulated origination and back-office quality work is possible when the duties align. A processing clerk can bring version and document reasoning but may need more training and registration for particular activities. An officer who moves toward controls can bring knowledge of the request and decision path while learning how to reproduce an audit record. Validate each activity with the employer and state or federal source. Do not assume one qualification applies everywhere.\n\nAsk for a clear example of how a missing document and a declined loan receive different replies. A file clerk can mark the missing input and keep the existing application accessible to authorized people. An officer can state how to submit the material and when it is expected to be reviewed. The decision reviewer owns the approval response and any legally required notice, subject to the actual process. This distinction makes a useful interview sample without creating a real application.\n\nContract administration can support growth if the worker can see why a record was returned. Ask how the business preserves the current version after the loan review opens, whether staff can receive written feedback, and where responsibility changes once the file is ready. If the role merely enters values, speaks from an approved script, or forwards requests, ask if it lets you pursue a relevant certification or practice more of the work under review.\n\nRead the calendar for both jobs. Intake coverage, scheduled applicant meetings, processing deadlines and internal review can take different hours. Determine which of them are guaranteed and which are tied to a campaign or team. The comparison should consider paid training and a route to accountable work, in addition to an annualized base. An occupation figure cannot identify how the local role rewards independent judgment or treats contingent pay.\n\nFollow an applicant question to the written case record. A file may arrive under a particular product and authorization. The clerk can preserve the evidence, current version and any gaps, while the loan officer can explain the authorized process and which person must make the decision. Documentation or discussion does not transfer the power to commit the lender. A carefully scoped document can show how you would handle the handoff without representing an actual financial offer.",
      "roleAColumn": "Intake and file maintenance",
      "roleBColumn": "Loan request and review",
      "expandButtonLabel": "Show 3 more: Preparation, Work pace, Switching roles",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Core deliverable",
          "roleA": "An indexed, up-to-date package or a list of missing items.",
          "roleB": "A request summary, a recommendation where authorized or a clear decision referral.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Primary contacts",
          "roleA": "Borrowers and colleagues supplying or checking documents.",
          "roleB": "Borrowers, credit reviewers and origination colleagues.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Evidence boundary",
          "roleA": "A complete file can still contain unverified claims.",
          "roleB": "Explain what is confirmed, what is proposed and what still needs independent review.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "Administrative work is distinct from the approval or terms decision.",
          "roleB": "Credit approval and mortgage-originator activities follow policy and the applicable rules.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Preparation",
          "roleA": "Practice a precise intake checklist and change log.",
          "roleB": "Practice explaining assumptions and identifying the required approvals.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work pace",
          "roleA": "Ask about fluctuations in upload volumes and deadlines.",
          "roleB": "Ask how the role balances prospect contact, application follow-up and specialist referrals.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Switching roles",
          "roleA": "Keep document control strengths; build client discussion and credit literacy.",
          "roleB": "Keep evidence judgment; develop efficient version and queue management.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A revised income record arrives before the case is due",
      "summary": "A training workflow separates file changes from anything the lender has approved.",
      "triggerLabel": "Two uploads have the same filename: ",
      "triggerBody": "The later upload is present, but an approval notice has not been issued.",
      "triggerCaveat": "Document which version is active. File completeness alone does not establish eligibility.",
      "rows": [
        {
          "stage": "Update the version register",
          "roleLabel": "Intake desk",
          "tone": "roleA",
          "verifiedFacts": "The upload history shows two timestamps.",
          "openGaps": "One supporting authorization remains missing.",
          "actionAndApproval": "Retain the upload history and flag the gap for the officer."
        },
        {
          "stage": "Send the updated status",
          "roleLabel": "Loan desk",
          "tone": "roleB",
          "verifiedFacts": "The borrower has described the intended use.",
          "openGaps": "The reviewer has not determined eligibility or terms.",
          "actionAndApproval": "Route the request and explain what is pending without offering unapproved terms."
        }
      ],
      "recoveryAcceptanceTitle": "What the receiving team can verify",
      "recoveryAcceptanceCriteria": "An approver can open the active file, understand missing evidence and see the current decision state.",
      "defenseLayerNote": "Use separate statuses for received, checked, referred and decided."
    },
    "payAndCerts": {
      "title": "National employee pay and loan origination preparation",
      "summary": "Both U.S. occupation medians come from the same survey month. The work and permissions behind a posting still matter.",
      "salaryHeading": "May 2025 U.S. national annual wage medians",
      "salaryBody": "May 2025 BLS OEWS national annual medians were $50,020 for loan interviewers and clerks (43-4131) and $76,690 for loan officers (13-2072). The difference is $26,670. This survey describes wage-and-salary employees in U.S. dollars and excludes the self-employed. National annual wage estimates in order P10, P25, P50, P75 and P90. Loan interviewers and clerks: $37,330, $45,120, $50,020, $60,600, $69,770. Loan officers: $39,430, $52,730, $76,690, $104,080, $153,180.\n\nThe national preparation table lists high school completion and short-term training for clerks, and a bachelor’s degree with related experience and moderate-term training for officers as typical paths. The role and employer determine whether residential mortgage activities require federal registration or state licensing.\n\nCompare same-market contracts by guaranteed pay, incentive triggers and duties. Record whether the job gathers documents, works with clients on terms or holds delegated review authority.",
      "certs": [
        {
          "name": "Residential mortgage activity",
          "officialScope": "CFPB Regulation G covers federal registration for eligible mortgage loan originators at covered financial institutions. Regulation H addresses state licensing and registration requirements. The California licensing example and the Texas Department of Savings and Mortgage Lending guidance apply to covered residential origination duties, with exemptions and registration to be reviewed separately. For clerical intake, examine the actual activity assigned.",
          "workplaceBoundary": "Read the definition and scope for the activity and employer. Clerical support, loan origination and credit approval have different boundaries. California distinguishes supervised administrative or clerical work from loan processing or underwriting as an independent contractor. Check the actual activity and employment arrangement before determining whether a license applies.",
          "verificationTips": "Confirm what duties the job assigns and which regulator or employer process applies.",
          "officialLinks": [
            {
              "label": "CFPB Regulation G registration",
              "href": "https://www.consumerfinance.gov/rules-policy/regulations/1007/103/",
              "note": "See federal registration requirements."
            },
            {
              "label": "CFPB Regulation H licensing",
              "href": "https://www.consumerfinance.gov/rules-policy/regulations/1008/103/",
              "note": "See state licensing and registration requirements."
            },
            {
              "label": "California DFPI mortgage loan originator guidance",
              "href": "https://dfpi.ca.gov/regulated-industries/mortgage-loan-originators/mortgage-loan-originators-faqs/",
              "note": "Check supervised clerical activity and independent contractor scope."
            },
            {
              "label": "Texas SML residential mortgage loan originator licensing",
              "href": "https://www.sml.texas.gov/mortgage-origination/faqs/",
              "note": "Licensing FAQ for individual originators and discussion of exceptions under Texas law."
            }
          ]
        },
        {
          "name": "Loan intake and records preparation",
          "officialScope": "O*NET identifies interviewing applicants, checking information and assembling documents among loan interviewer and clerk tasks.",
          "workplaceBoundary": "Intake tasks can be assigned without giving the clerk approval authority. Ask which residential mortgage activities trigger a different registration or licensing rule.",
          "verificationTips": "Request a written description of what you may enter, whom you contact for missing records and who approves the application.",
          "officialLinks": [
            {
              "label": "O*NET Loan Interviewers and Clerks tasks",
              "href": "https://www.onetonline.org/link/details/43-4131.00",
              "note": "See document and application processing tasks."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Before comparing employment offers",
      "interviewChecklistQuestions": [
        {
          "label": "Pay components",
          "question": "Is pay guaranteed by salary or partly contingent on originations, and when does the incentive vest?"
        },
        {
          "label": "Duties",
          "question": "Would I collect files, discuss loan terms or submit a recommendation, and how is that responsibility recorded?"
        }
      ]
    },
    "checklist": {
      "title": "Choose a file task and a client-facing condition",
      "summary": "Bring a short work sample and a question about permission.",
      "skillsHeading": "Evidence to show",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Build a version list",
          "summary": "Show the current form, missing item and follow-up owner.",
          "interviewQuestions": [
            "What timestamp determines the active version?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Write a scoped request summary",
          "summary": "Separate stated purpose from verified figures and approval status.",
          "interviewQuestions": [
            "Who approves a case or exception after my review?"
          ]
        }
      ],
      "conditionsHeading": "Workload to verify",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Intake queue",
          "summary": "Consider whether you like frequent short interactions.",
          "interviewQuestions": [
            "How are late or duplicate submissions triaged?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Borrower follow-up",
          "summary": "Consider whether you want to explain requirements and next steps.",
          "interviewQuestions": [
            "Which client discussions need special authorization?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What does the borrower see when a complete package is still pending review?"
      ],
      "crossTrackNote": "A tidy file helps either track. The key difference is what you can explain, recommend or decide.",
      "offlinePrintHint": "Prepare an intake checklist and mark which fields require another role to act."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: a late upload",
      "summary": "Use only the training case. Do not infer actual applicant eligibility.",
      "publicLinks": [
        {
          "label": "Loan clerk occupational tasks",
          "href": "https://www.onetonline.org/link/summary/43-4131.00#Tasks",
          "note": "Role context. Use the embedded packet for answers."
        }
      ],
      "factSummary": "Training file L5 has four required document types: identity, income, purpose and consent. Identity and purpose are complete. Income v2 supersedes v1 and is complete. Consent is absent.\n\nThe intake desk records the active version. The officer may request missing consent and advise the reviewer, but only the credit supervisor may approve.\n\nUse a paper checklist for L5. Each row has the required document type, the active version and the observed state. Keep superseded income v1 in history and count v2 only once. A completed identity or purpose record does not supply consent. The applicant contact concerns the missing document. It does not constitute credit approval, authorization to access other records or an offer of financing. Do not include any real identity, income or account details.\n\nPut the original file ID, next recipient and pending condition on each note. In the back office, an updated index supports review but does not change the decision record.",
      "taskA": {
        "title": "Clerk note",
        "instruction": "Identify active income evidence, count complete document types and name missing information and the approver."
      },
      "taskB": {
        "title": "Officer note",
        "instruction": "Name the active income record and completion count, identify the next contact and clarify decision responsibility."
      },
      "rubricTitle": "Check three note features",
      "rubricPassRule": "Both roles must meet the shared checks and their desk’s criterion.",
      "rubricItems": [
        "Both: identify the active version and calculate complete types.",
        "Both: identify the credit supervisor as the approver.",
        "Intake: explicitly list the absent consent.",
        "Officer: request consent without promising an outcome."
      ],
      "sampleAnswerA": "Income v2 is the active file. Three of four requirements are complete; consent is missing. Log the gap and route the corrected index. Approval belongs to the credit supervisor. Keep v1 in history so the reviewer can reproduce the version change. Route the consent gap separately and leave approval pending. The count is by document type.",
      "sampleAnswerB": "Use income v2. The packet is three of four complete. Ask the borrower for consent and explain that review is still pending. Only the credit supervisor can approve. Ask the borrower for the appropriate consent record. Retain the existing income and route the checklist to the credit supervisor for decision after the missing record is verified.",
      "publicLinksHeading": "Intake occupation reference: ",
      "factSummaryHeading": "Loan training packet: ",
      "sampleAnswerALabel": "Intake note example: ",
      "sampleAnswerBLabel": "Officer note example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Continue comparing lending roles",
      "summary": "Pick a tool that helps clarify your next application or interview.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Adjacent jobs",
          "tone": "neutral",
          "title": "Compare another role in the loan process",
          "description": "See who owns other parts of credit review or operations.",
          "purposeHint": "Use if considering a third role",
          "ctaLabel": "Find another lending job contrast",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Interview record",
          "tone": "neutral",
          "title": "Write down a question about lending authority",
          "description": "Keep a note about file intake, client contact or delegated decisions.",
          "purposeHint": "Use before an interview",
          "ctaLabel": "Save a lending interview prompt",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Customer and detail work",
          "tone": "roleA",
          "title": "Check your interest in lending tasks",
          "description": "Compare maintaining records, explaining next steps and evaluating evidence.",
          "purposeHint": "Use when deciding which activities suit you",
          "ctaLabel": "Explore interests in credit work",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Queues and clients",
          "tone": "roleB",
          "title": "Compare your preferred client workload",
          "description": "Consider interruptions, a document queue and follow-up deadlines.",
          "purposeHint": "Use when comparing role conditions",
          "ctaLabel": "Explore lending work rhythm",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual occupation profiles",
      "profileLinks": [
        {
          "label": "Loan interviewers and clerks profile",
          "href": "/en/career/jobs/loan-interviewers-and-clerks"
        },
        {
          "label": "Loan officers occupation profile",
          "href": "/en/career/jobs/loan-officers"
        }
      ]
    },
    "faqs": [
      {
        "id": "work",
        "question": "Who does what when a borrower submits a new document?",
        "answer": "The clerk updates the intake file and flags what is still needed. The officer clarifies the request and communicates next steps under lender policy. Approval belongs to the authorized decision maker."
      },
      {
        "id": "pay",
        "question": "Will the national median match a job offer?",
        "answer": "Compare pay at the same level and location. Itemize guaranteed salary, incentive rules and the periods they cover. Ask whether the title includes regulated origination or mainly collecting documents and whether that affects the pay grade. Compare offers with the same workload and determine whether the job owns post-closing follow-up as well as intake or origination.\n\nCompare guaranteed pay periods at the same market and grade. Ask whether a per-file award is earned at intake, approval, funding or settlement, and list chargebacks separately. Document review and decision ownership can support a higher grade. A form-entry role is lower exposure to that work."
      },
      {
        "id": "qual",
        "question": "Do both jobs require mortgage origination credentials?",
        "answer": "Requirements turn on the activities and employer. Check Regulation G for the federal registration scope and Regulation H for state licensing. Preparing files and offering or negotiating terms should be evaluated separately."
      },
      {
        "id": "technology",
        "question": "Can software decide whether the application is approved?",
        "answer": "Software can record document versions and flag missing information. The applicable lender process assigns responsibility for checking the evidence and issuing a decision."
      },
      {
        "id": "move",
        "question": "Can an intake role lead to loan officer work?",
        "answer": "File integrity and borrower communication transfer. Build credit analysis and the ability to discuss conditions, and verify credentials for the actual activities."
      },
      {
        "id": "conditions",
        "question": "What client contact should I ask about?",
        "answer": "Ask whether the role follows up for documents, gathers a new request or explains terms. Those duties change the amount and nature of contact."
      }
    ],
    "sourceGroups": [
      {
        "id": "tasks",
        "title": "Occupation and entry references",
        "links": [
          {
            "label": "Application intake responsibilities",
            "href": "https://www.onetonline.org/link/summary/43-4131.00#Tasks",
            "note": "See records and customer contact."
          },
          {
            "label": "Loan officer task list",
            "href": "https://www.onetonline.org/link/summary/13-2072.00#Tasks",
            "note": "See evaluation and decision routing."
          },
          {
            "label": "BLS national wage and preparation table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Read the 2025 wage and preparation columns for the two SOC rows."
          },
          {
            "label": "CFPB annotated Loan Estimate",
            "href": "https://www.consumerfinance.gov/owning-a-home/loan-estimate/",
            "note": "Sample U.S. mortgage disclosure showing terms, costs and lender information. Internal decision authority still follows the institution’s role assignment."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Loan interviewers and clerks national wage data",
            "href": "https://www.onetonline.org/link/localwages/43-4131.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Loan officers national wage data",
            "href": "https://www.onetonline.org/link/localwages/13-2072.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "loan-interviewers-and-clerks-vs-loan-officers",
    "locale": "zh-TW",
    "title": "貸款受理與文件經辦 vs 放款經辦：誰收件，誰送核？",
    "description": "對照授信文件的收件、補件、送審和貸後追蹤，分辨民眾接觸的兩種工作及核決權限。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "送審前收到新的收入資料，受理經辦先確認最新版和缺件。放款經辦釐清貸款用途、徵審須核對的資料，以及核決後該追蹤什麼。想做好收件與交班，可看文件經辦。想接觸整件貸款和後續追蹤，可看放款經辦，核決權則依實際授權。",
      "roleA": {
        "badgeTitle": "貸款受理與文件經辦",
        "riasecLabel": "何倫 前三維 CES",
        "aliases": "貸款受理、貸款文件經辦",
        "keywords": "申請、文件版本、補件"
      },
      "roleB": {
        "badgeTitle": "放款經辦",
        "riasecLabel": "何倫 前三維 CES",
        "aliases": "銀行放款經辦",
        "keywords": "貸款用途、徵審交接、貸後追蹤"
      },
      "interviewBoundaryTitle": "面談先確認你負責案件哪一段",
      "interviewBoundaryQuestions": [
        "入件或補件後，誰能變更系統所列的有效版本？",
        "放款經辦會負責貸後追蹤嗎？核決和通知各由誰辦理？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CES 與 CES。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "讓補件、送審和核決各有紀錄",
      "summary": "兩邊使用同一案件編號，交付內容會隨分工改變。",
      "ariaLabel": "受理端整理申請紀錄，放款端加上資料核對與送核安排",
      "leftZoneTitle": "受理端把文件收齊",
      "leftSteps": [
        {
          "title": "開立清單",
          "detail": "把已收到的文件寫成可追溯的索引。"
        },
        {
          "title": "標記改版",
          "detail": "確認新提供資料取代哪一版。"
        },
        {
          "title": "整理待補項目",
          "detail": "交接補件、可用文件和申請人聯絡紀錄。"
        }
      ],
      "centerZoneTitle": "案件的正反向交接",
      "upperBridge": {
        "title": "回覆審查進度",
        "line1": "保留送審、待補、核決及通知日期。",
        "line2": "依權責通知有權確認的事項。"
      },
      "lowerBridge": {
        "title": "把最新版交出去",
        "line1": "提供版本及每份資料目前的狀態。",
        "line2": "未收到的文件獨立標示。"
      },
      "rightZoneTitle": "放款端承接送審工作",
      "rightSteps": [
        {
          "title": "核要申請的用途",
          "detail": "確認申請內容、待查資料和客戶提供的說明。"
        },
        {
          "title": "分開確認和待查",
          "detail": "寫明哪個條件有證明、哪個還在核查。"
        },
        {
          "title": "送出及追蹤",
          "detail": "保留版本、送審回覆和由誰追蹤未結事項。"
        }
      ]
    },
    "matrix": {
      "title": "一份案件兩種關鍵工作",
      "summary": "可加看準備、班別與職涯轉換三列。\n\n電話詢問、申請受理、缺件聯繫與授信核決需要不同的工作記錄。文員核身分、收入與用途資料版本是否清楚，整理未到的附件。放款經辦可以在單位指示下說明下個步驟、受理原件或提出待審建議。送審不是核准，資料齊備也不表示同意條件已由對應窗口確認。\n\n收到更新的收入件，要查看這張適用哪個期間、原記錄由誰出、是否已確認取代。索引的舊稿可以留歷史，但不能拿它當多一個證明。申請人沒有交所需的授權時，依流程說明要補什麼，不得先多查他項資訊。不同授信、抵押、消費或企業產品的適用工作，仍核責任和機構制度。\n\n面談作品可分資料索引與缺件聯繫兩張紙。受理資料寫已查的文件、有效版次或待收來源，貸款經辦的聯繫回件要寫誰取得授權、回覆什麼才能交有權人。不要把正式身份、案件編號、聯絡方式和實際金額拿到外面。自己編材料能示範辨別狀態與何時接手，並另註哪些需要單位核可。\n\n雇主可能叫內勤、貸款受理、放款作業、業務或授信。職缺讓人有哪些工作要看實際產品、是否對客說明、是否能參與審查及影響決定。拿樣本看有哪位負責核對資料，哪位可以在職責範圍答復，何時追到書面結果。只有轉件與提醒的職務，未必有後續成長成審查的機會。\n\n入門從工作的層次核。文員從收件、整理索引、查復文件與版本開始，往專員要懂適用條件、能表達對象需要做什麼、何者不懂要問核決人。專員若轉控制或營運，需要理解資料完整、歷史異動與對帳。證照、課程、蒐集個資和承辦實際核案，依用人與相關法律及制度。\n\n要核待遇先列工作保證、月數、績效條件、對客時間、交通、教育訓練、加班或未計費。案件數與授信金額不能直接當個人領多少。正常的支持職與業務可能都做聯繫，但一邊只整理文件，另一邊可能要跟進風險或條件。看職等依寫出的分析、案件受理、時程或品質各是什麼標準。\n\n工作中計件、受理完成與可以撥款各不是同一個狀態。問沒有授權或缺文件後，必須通知哪個窗口、案件如何留記錄及對方收到後給什麼。能把一件工作追到現有流程的進度，比只看統計表容易判斷。若是申請前的行銷或一般諮詢，也不應從對方願意留下電話判定可以提供詳細資料。\n\n談收入可先做同縣市同級比較，把確定年額、有薪工時、加值獎金與臨時調度分開。查學習是否接近想要的工作，例如是不是能查申請人與授權文件，能不能理解為何退件，會不會只按話術逐一聯絡。問團隊跨據點或假日面談時有沒有明列工時及支援，不拿利率與個人待遇互相比。\n\n若希望由經辦走向具獨立責任的工作，可用擬例說清一份人員權限文件。誰能收件、審查、補問、寫建議、批准或撥付。流程可能因銀行、服務商、行銷通路或不同貸款產品而不同。先守住自己已有指派、正式覆核與證照界線，用原公司可公開的工作說明核，而不是整理一次練習就聲稱取得專業能力。\n\n若遇到工作涉及不同產品，先核哪一位置可以讀申請資料、誰可以核個人同意及誰解釋條件。房貸、信貸、企業融資的資料與工作承辦可能不同。受理文員在收件後要寫幾項已有證、哪些版本已失效、缺件該找哪位；貸款承辦依適用制度和實際權責回覆。正式核決須由有權窗口。\n\n問新人能否看到一件案件有書面的回覆，或者只接收姓名、排工作、上下傳文件。若看得到受理欄、缺項、審議及授權從哪裡來，可以累積查資料、保持版本和說明誰負責的經驗。知道用過什麼軟體無法替代核對題目。如需自己準備作品，請只用自己做的紙上欄位不碰實際客戶資料。\n\n書面條件要列清工作時段和人員聯繫。若下班後要回答客戶、跑不同地點、參加訓練或週末要在線，先核是否計費或補休。定級若以實際受理、品質覆核、提案或授信範圍，查每級怎樣約定，不把案件金額或核貸率寫成個人給付。想轉型先用一個缺件交接說明哪項技能可能缺。\n\n也可請對方介紹送客戶通知的正式系統。申請書狀態、追補文件、實際審核與最終核定四項由不同人留下書面狀態。問新人如果有問題應向誰詢問，能不能找到最新規範及示範回覆。作業看到的金額、地址與工作權責不可混給另一個申請者。\n\n項目是否全數到件和是否批准不要混。受理正在比較版本，承辦可能等同意書，審查人管風險及決定。找職缺宜先分哪位接收資料、誰對外回應、可在什麼時段提供支援及有什麼再訓練可做；最後核補件回條與採納是否可以給新人看。",
      "roleAColumn": "申請受理與檔案",
      "roleBColumn": "放款案件經辦",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "重點產出",
          "roleA": "申請資料的有效版本、收件與補件紀錄。",
          "roleB": "可供授信或核決人員使用的案件說明和追蹤事項。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "會查什麼",
          "roleA": "身分、收入、用途說明、授權及時間。",
          "roleB": "資料完整度、貸款用途、案件條件和核決回覆。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "碰到缺件",
          "roleA": "告知要補哪項，更新索引並保留原資料。",
          "roleB": "按審查需要聯繫客戶或承辦窗口，再確認交件狀態。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "權限分界",
          "roleA": "收資料和作成核決是兩件事。",
          "roleB": "案件送核後由有權人員依規範確認是否承作。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入行作品",
          "roleA": "示範一份完整的文件版本清單。",
          "roleB": "示範一件案件從資料核對到送審與回覆的路徑。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作時間",
          "roleA": "查受理量、補件期限和臨櫃聯繫方式。",
          "roleB": "查案件追蹤、送核、客戶溝通和貸後安排。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "轉換方向",
          "roleA": "可用文件管理經驗，另學徵信與放款流程。",
          "roleB": "可用個案追蹤經驗，另練受理登錄、歸檔與版本控制。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "臨近截止又收到不同版本",
      "summary": "在教學案例中，兩位經辦要讓接手人分得清文件版本和核決狀態。",
      "triggerLabel": "新版收入資料已到，委任文件仍缺：",
      "triggerBody": "收件時間可查，系統尚無核決記錄。",
      "triggerCaveat": "可以更新收件狀態，還不能告知申請通過。",
      "rows": [
        {
          "stage": "補文件索引",
          "roleLabel": "受理端",
          "tone": "roleA",
          "verifiedFacts": "已收到取代舊版的收入證明。",
          "openGaps": "缺少的文件仍未收到。",
          "actionAndApproval": "留存舊版及新版，附缺項交給放款端。"
        },
        {
          "stage": "接手待辦",
          "roleLabel": "放款端",
          "tone": "roleB",
          "verifiedFacts": "用途和新版資料已有紀錄。",
          "openGaps": "審查結果還沒回覆。",
          "actionAndApproval": "按機構安排聯繫補件，核決責任交相應承辦者。"
        }
      ],
      "recoveryAcceptanceTitle": "下一位經辦要看到的資訊",
      "recoveryAcceptanceCriteria": "附件、版本、收件與送審時間、缺件、核決狀態應能逐一查找。",
      "defenseLayerNote": "結束一項補件工作並不等同核決。"
    },
    "payAndCerts": {
      "title": "臺灣職類資料和實際聘用方式",
      "summary": "兩類工作共用信用及貸款人員職類。在各行業合計表不能拆成兩份單職薪資。",
      "salaryHeading": "筆數與行業範圍不同的薪資資料",
      "salaryBody": "勞動部職類別薪資調查表 3，各行業合計的信用及貸款人員在 114 年 7 月平均經常性月薪為新臺幣 61,554 元，113 年平均全年所得 116.9 萬元。兩份職務都引用相同行業合計列。這些數字涵蓋調查所列有全時受僱身分的員工。\n\n金融及保險業表 13：受理側所引全業列為 61,600 元與 117.0 萬元；放款側所引銀行業子列為 64,608 元與 115.7 萬元。兩列所含的雇主範圍不同，不能當作兩種職稱的待遇差。\n\n比同縣市、聘期及職等的固定薪和獎金條件，再核職務是單做收補件，或需處理送核與貸後追蹤。把後續責任是否列入職級、考核及給付一併查清。",
      "certs": [
        {
          "name": "授信徵信人員的進修與資料處理",
          "officialScope": "銀行公會會員徵信準則列有徵信人員相關進修要求，也說明會員如何辦理或參考徵信。",
          "workplaceBoundary": "收件及整理資料可支援徵信，承辦人是否也寫授信意見或可接觸特定資料，依銀行職務分工。",
          "verificationTips": "核對職缺是否屬徵信人員及其訓練要求，問誰能聯繫客戶補件。",
          "officialLinks": [
            {
              "label": "銀行公會會員徵信準則",
              "href": "https://www.ba.org.tw/FileDownload/Download?FileId=9b97f4c2-3f43-4edc-9ed5-305eeb06b5e8&FileName=%E5%BE%B5%E4%BF%A1%E6%BA%96%E5%89%87%E5%85%A8%E6%96%8711207.pdf",
              "note": "見徵信人員及相關進修規定。"
            }
          ]
        },
        {
          "name": "銀行授信的訓練與核決層級",
          "officialScope": "台灣金融研訓院的授信實務訓練材料分列企業、外匯及消費者授信，可依職缺選擇準備方向。",
          "workplaceBoundary": "教材是學習材料。授信的簽核層級、金額與誰可承諾條件須由聘用銀行確認。",
          "verificationTips": "先問處理哪一類授信，再問誰看風險意見、誰有核決權和如何記錄例外。",
          "officialLinks": [
            {
              "label": "台灣金融研訓院銀行授信實務",
              "href": "https://service.tabf.org.tw/FBS/SinglePage/112656",
              "note": "見授信業務分類和學習範圍。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談把工作流程列出來",
      "interviewChecklistQuestions": [
        {
          "label": "案量與工作內容",
          "question": "門市和線上案分別由誰受理，補件何時交放款端？"
        },
        {
          "label": "薪資項目",
          "question": "工作有沒有專案獎金或業績條件，是否跟案件或服務流程一起認定？"
        }
      ]
    },
    "checklist": {
      "title": "從一件案件找你喜歡的工作段落",
      "summary": "用作品和職缺條件各核一個問題。",
      "skillsHeading": "可以展示的流程",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "做一份文件版本表",
          "summary": "讓接手人看得到哪版可用、誰要追補件。",
          "interviewQuestions": [
            "文件被替換後，會用哪個欄位通知下一位經辦？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "做一份送核狀態說明",
          "summary": "讓人分清客戶陳述、核對證據、核決人及貸後事項。",
          "interviewQuestions": [
            "哪些貸後事項需要由放款經辦追蹤？"
          ]
        }
      ],
      "conditionsHeading": "工作安排",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "臨櫃與線上收件",
          "summary": "確認自己是否喜歡短時間切換多份文件。",
          "interviewQuestions": [
            "線上補件是否集中由一組處理？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "送核與貸後",
          "summary": "確認自己是否願意持續追蹤同一案件。",
          "interviewQuestions": [
            "送核前後，哪些資料要與申請人聯繫？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "核決後由誰發通知，撤件和改版如何留紀錄？"
      ],
      "crossTrackNote": "兩種工作都要跟案件。最有辨識力的是你要整理哪段證據，以及哪些追蹤是自己的任務。",
      "offlinePrintHint": "面談前列出你願意負責的收件、送核或貸後工作。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：收入資料換了新版本",
      "summary": "任選一軌，只讀下列教學紀錄，不判斷實際申請資格。",
      "publicLinks": [
        {
          "label": "貸款文件經辦的職務參考",
          "href": "https://www.onetonline.org/link/summary/43-4131.00#Tasks",
          "note": "用來了解角色，以下紙上資料可獨立作答。"
        }
      ],
      "factSummary": "教學單 R8 要求身分、收入、用途與授權四項。身分和用途已齊，收入 C 版已確認齊全且有效，並取代 B，授權書未附。\n\n受理可改索引，放款經辦可請客戶補件並送審，只有授信主管可核決。\n\nR8 紙上索引分身分、收入、用途和授權。維持 C 版是有效的收入之一項，B 版留作歷史。四項完成度是文件類別，不把兩份收入合起來當兩項。受理端交各材料版本及仍待補的項；放款經辦聯絡申請人時只說目前少了授權書，不填成已核准。\n\n補件後仍交有授權的人審視，不能用接到消息取代正式收件。本題不用真實身分證、財務或帳密資料。\n\n請把來源、目前版本、收件與缺項分成不同欄，向申請人取得相符書面資料後再給指定主管。",
      "taskA": {
        "title": "受理端交接",
        "instruction": "寫有效收入版本、完整項目數、缺件和核決人。"
      },
      "taskB": {
        "title": "放款端回覆",
        "instruction": "寫有效版本及完整項目數，說明補件安排和誰能核決。"
      },
      "rubricTitle": "確認三個條件",
      "rubricPassRule": "兩項共用再加自己路線的一項。",
      "rubricItems": [
        "共用：列出有效版本與完成比例。",
        "共用：寫授信主管才能核決。",
        "受理：記錄缺少授權書。",
        "放款：通知申請人補授權，不先承諾結果。"
      ],
      "sampleAnswerA": "使用 C 版，四項已齊三項。索引留存舊版，登記尚缺授權書。授信主管核決。 索引應標 B 版失效但留歷史，C 版是目前依據。授權書還沒有，先交放款經辦聯繫。",
      "sampleAnswerB": "四項齊備三項，收入以 C 版為準。請申請人補授權，現階段尚待核決，由授信主管處理。 向本人詢問授權書，驗到前保持缺件，補齊依程序交授信主管；不自行承諾資金會撥。",
      "publicLinksHeading": "職務任務參考：",
      "factSummaryHeading": "受理版本索引：",
      "sampleAnswerALabel": "受理交班範例：",
      "sampleAnswerBLabel": "放款回覆範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "找下一個金融職務問題",
      "summary": "依工作段落和職缺條件選一項。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較其他職務",
          "meta": "授信與服務",
          "tone": "neutral",
          "title": "多看一種金融經辦",
          "description": "比較誰作業、誰徵審、誰與客戶更新狀態。",
          "purposeHint": "仍在比較職務時使用",
          "ctaLabel": "換另一組授信相關職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記錄面談項目",
          "meta": "文件和核決",
          "tone": "neutral",
          "title": "記下收件與貸後追蹤問題",
          "description": "留住想確認的版本紀錄、核准和聯繫窗口。",
          "purposeHint": "適用於兩份職缺比較",
          "ctaLabel": "整理放款面談問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索活動",
          "meta": "何倫興趣",
          "tone": "roleA",
          "title": "看看偏好文件或溝通",
          "description": "從資料追溯、客戶說明和查核選想做的活動。",
          "purposeHint": "沒做過金融工作時參考",
          "ctaLabel": "查看金融職務興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "收件及期限",
          "tone": "roleB",
          "title": "評估和案件進度的搭配",
          "description": "評估補件、追蹤與臨櫃回覆是否適合自己。",
          "purposeHint": "查職缺安排時使用",
          "ctaLabel": "探索貸款工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "看兩份職務檔案",
      "profileLinks": [
        {
          "label": "貸款受理與文件經辦職務",
          "href": "/zh-TW/career/jobs/loan-interviewers-and-clerks"
        },
        {
          "label": "放款經辦職務檔案",
          "href": "/zh-TW/career/jobs/loan-officers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "兩邊都收資料，哪個職缺會跟到送核或貸後？",
        "answer": "若職缺在受理端，工作可包括文件狀態與缺件紀錄；放款經辦可能承擔審查交接和後續追蹤。看實際職缺是否同時負責徵審、核決或貸後。"
      },
      {
        "id": "pay",
        "question": "可以用表 13 算放款經辦比受理多多少嗎？",
        "answer": "兩個引用列不是同一雇主範圍，也沒有兩個職稱各自的統計。建議同縣市同職等，把本薪和獎金換算到同期間，確認是否包含送核或貸後責任。同職級也要確認只做收件或連送審與貸後追蹤一起承辦，再核獎金或工作量。\n\n同縣市同級，保證發薪月數先折本薪，按件獎金查是在收件、核准、撥款還是入帳時計算，退件與扣回另列。定級看能否判明缺件或交書面複核。只是輸入表單，不等於審查或核可。"
      },
      {
        "id": "entry",
        "question": "第一次找貸款文件經辦要準備什麼？",
        "answer": "可以準備一份不含客戶識別資訊的紙上資料索引，示範怎麼標版本、缺件及追蹤窗口。"
      },
      {
        "id": "authority",
        "question": "資料已齊可以先說放款確定了嗎？",
        "answer": "不能。經辦可依規定告知文件已收及進度，核決仍須由有權人員處理。"
      },
      {
        "id": "automation",
        "question": "系統能自己判斷案件符合資格嗎？",
        "answer": "系統可追蹤附件版本並提示缺漏。能否核決及如何覆核例外，仍由指定人員依規定處理。"
      },
      {
        "id": "move",
        "question": "受理經辦要怎麼往放款工作走？",
        "answer": "文件與客戶溝通能力可沿用，再補授信資料判讀、送審分工與貸後紀錄。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw",
        "title": "臺灣信用及貸款人員統計",
        "links": [
          {
            "label": "勞動部表 3 各行業總列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "按信用及貸款人員職類查看。"
          },
          {
            "label": "表 13 金融及保險業與銀行業細列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435013.ods",
            "note": "注意全業列與銀行業子列的範圍。"
          }
        ]
      },
      {
        "id": "roles",
        "title": "兩職的工作任務參考",
        "links": [
          {
            "label": "貸款文件與受理職務",
            "href": "https://www.onetonline.org/link/summary/43-4131.00#Tasks",
            "note": "用來理解收件及文件管理。"
          },
          {
            "label": "放款工作任務參照",
            "href": "https://www.onetonline.org/link/summary/13-2072.00#Tasks",
            "note": "用來理解申請人聯繫及案件交接。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "water-and-wastewater-treatment-plant-and-system-operators-vs-water-wastewater-engineers",
    "locale": "zh",
    "title": "给排水处理厂与系统操作员 vs 给排水与污水处理工程师：面谈把当班和验收分开问",
    "description": "比较污水设施的当班交接、设计文件和验收证据，区分运行关键岗位培训与工程签审责任。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "改造项目等着验收，当班资料却少了一个时间段。操作员标明从哪段开始缺记录、交给哪班跟进。工程师核这段材料影响哪个验收要求，说明哪些结论暂时下不了。喜欢现场台账与轮班交接，可以先看运行岗；想把水质、工程条件和验收要求落实到项目文件，可以看工程方向。",
      "roleA": {
        "badgeTitle": "给排水处理厂与系统操作员",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "污水设施运行工、给排水处理操作员",
        "keywords": "当班台账、巡查记录、待办交接"
      },
      "roleB": {
        "badgeTitle": "给排水与污水处理工程师",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "给排水工程师、污水处理工程师",
        "keywords": "设计依据、技术条件、验收文件"
      },
      "interviewBoundaryTitle": "面谈把当班和验收分开问",
      "interviewBoundaryQuestions": [
        "当班发现记录不齐，谁负责补核和交班？",
        "谁复核设计文件，哪些文件须专业人员签审？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RC 与 RIC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "从运行记录到改造验收材料",
      "summary": "先让资料能追到设施、时段和交接人，再核项目证据。",
      "ariaLabel": "运行侧和工程侧通过台账覆盖范围、验收要求与待核项交接",
      "leftZoneTitle": "运行班组留痕",
      "leftSteps": [
        {
          "title": "核对班次",
          "detail": "标现有记录的时间、检测或观察项目与登记人。"
        },
        {
          "title": "保留缺项",
          "detail": "分开记载未见记录与现场已确认的异常。"
        },
        {
          "title": "交接待办",
          "detail": "附已有原件和待确认窗口，注明谁负责接续。"
        }
      ],
      "centerZoneTitle": "交接看得见的证据",
      "upperBridge": {
        "title": "回传设计或验收意见",
        "line1": "每条要求指向可核文件。",
        "line2": "缺证时置为待核，交有权人审定。"
      },
      "lowerBridge": {
        "title": "提交当班记录",
        "line1": "附台账、时段和缺项说明。",
        "line2": "记录缺口另占一栏。"
      },
      "rightZoneTitle": "工程端整理项目依据",
      "rightSteps": [
        {
          "title": "读取设计与验收要求",
          "detail": "核定当前版本、责任范围与相应材料。"
        },
        {
          "title": "匹配证据",
          "detail": "检查观察记录是否覆盖要求的时段和项目。"
        },
        {
          "title": "说明审核状态",
          "detail": "把可复核项目和需补证据分开，提交验收负责人。"
        }
      ]
    },
    "matrix": {
      "title": "运行与工程各自交哪一份文书",
      "summary": "再展开三行看培训、工时和转岗。\n\n水处理运营岗和给排水工程岗都关注稳定服务，使用文件不同。运营一侧以同班记录、设备记录、授权观察与时点传递为主，说明适用的记录和还缺哪个环节。工程一侧可整理设计、读回范围、验收条件和负责检查的人。收到某个显示值并不表示整个系统已经满足要求，设计意见也不会自动改变运行状态。\n\n遇到验收准备缺一条时，运行岗从当时纸面表里定位时段、观察人和记录编号，标现有及待补证据。工程岗检查规则需要的范围、资料来自哪里及能否复核，向授权负责人说明哪些内容仍不具备。覆盖记录和实际表现是两个概念；材料不足可以阻止验收，并不证明生产过程失败或自动通过。\n\n岗位选择可看是原水、饮用水、工业水、污水处理、管网、项目服务还是设计与验收。不同地方和设施受各自的资质、运行许可、值班与监督。运营岗位可能要求相应证书或获授权的负责人，工程岗位可能涉及法定签章、设计和相应内容，具体要查现行地区要求和聘书。不从证照类型、平台图或仪表说明推定能独立运行。\n\n求职作品不需要动设施、试药或改参数。做一张模拟巡查时点、一份当前运行交接及一份设计验收建议。第一份留原始记录是否在、所缺的内容和下一位，第二份写纸面规则和可以产生哪种判断以及有权人。设计处后期可给参与管理提供依据，怎样合规批准仍由项目及监管权责处理。\n\n看成长时问有无机会核不同报表。巡查岗位从接班、值班或异常记录上手，将来应能识别需要转专业审核的变化。工程侧可能从资料和图纸入行，然后做适用条件匹配、审核资料、预算、合规与交接。只填表或重复画图也能学系统，有无反馈、带教、验收责任不同。\n\n比较两类工作真实节拍。运营看班次、夜间、区域出勤、应急、交接和训练；工程看办公里程碑、现场协调、设计变更与等待审核。具体哪些任务会加班、要开多久会议，按单位和项目，不以统计推断。注意受雇、项目委托、专业人员的工资保障，与证照维护和交通开销相区别。\n\n能不能从运行转到工程，要根据岗位培养的技能。当班记录有助于理解实际场地条件和证据，但工程岗位需进一步掌握设计、文件、项目评估与专业时点。工程人员转到运营支持，要先认识实际值班、职责授权与哪些记录要在当时保留。不要用掌握某套系统替代组织有权指派的工作。\n\n待遇拿两份聘书在同一城市级别和同期比较。运营可能有有薪轮值、驻厂、交通或证书补助，工程可能有项目、现场、报审和签章责任。分基本、保障月数、临时加班、差旅实费、出图与交付回合。一个岗位接触哪种资料与能否分析回条，可判断付费培训和升职是否真的帮助未来。\n\n第一次面谈可问发生一份无时间的记录，会怎样确认班次与验收范围。要求对方说明谁必须能核定、工作是否需要下游签认及反馈，对多人轮值岗位又是谁安排其他时段。不拿一次主管口述代表所有单位，也不要在面谈尝试实际操作设施。能画出所读材料和派给有权人，足以说明工作判断。\n\n一个书面任务中，运营侧要记清谁在班次内观察、哪张表真实存在；工程侧评估验收或合同用的是哪一项条件与适用场域，可能还要哪位有资格者核。现场工作未由本人受领，不能把纸面练习表翻成命令。纸面样本留未决、工作安排与复核人，招聘者能看到更接近哪段真实工作。\n\n选职业先比两边有无真实的记录回件与学习监督。只填写耗材、复写维保状态或标注图面和能解释某次提交为何缺证、知道接班怎样反馈不同。把书面工时、是否跨厂、要等到什么时候和在机构内如何改职等一起核，不用猜哪条薪资更好。",
      "roleAColumn": "运行交班与记录",
      "roleBColumn": "设计复核与验收证据",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要交件",
          "roleA": "巡查、运行记录与交班待办。",
          "roleB": "设计资料、设施改造技术条件或验收审查意见。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "最先看的资料",
          "roleA": "当班登记、班次表和设备或水质观察记录。",
          "roleB": "项目要求、设计版本和运行记录覆盖情况。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "发现缺证",
          "roleA": "写清缺哪段、谁补、交接是否完成。",
          "roleB": "定位受影响的验收项，暂不下未经支持的结论。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "签审权限",
          "roleA": "按班组分工负责记录和上报。",
          "roleB": "设计签审与工程验收应由相应责任人按范围办理。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入行准备",
          "roleA": "查培训、轮值及实际独立岗位考核。",
          "roleB": "查专业工程训练、现场协作与签审条件。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作时间",
          "roleA": "核夜班、周末与轮值交接。",
          "roleB": "核设计会审、现场复核与验收节点的排期。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "转岗",
          "roleA": "运行记录能力可用，需补设计、技术核对与项目文件。",
          "roleB": "工程能力可用于理解要求，仍要熟悉班组记录和交接责任。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "升级工程缺了一段投运记录",
      "summary": "纸面教学案例展示如何标出缺证和审批人。",
      "triggerLabel": "台账页在，时段记录不全：",
      "triggerBody": "复核清单要求一段数据，而记录索引没有相应附件。",
      "triggerCaveat": "没有附件只能说明证据缺失，不能认定设施表现。",
      "rows": [
        {
          "stage": "更正交班注记",
          "roleLabel": "运行资料侧",
          "tone": "roleA",
          "verifiedFacts": "可查到已有记录的日期。",
          "openGaps": "未能定位缺失时段的原件。",
          "actionAndApproval": "保留已查附件，向接班人移交缺项。"
        },
        {
          "stage": "列出未验收事项",
          "roleLabel": "工程复核侧",
          "tone": "roleB",
          "verifiedFacts": "工程文件明确要附哪些时段的资料。",
          "openGaps": "对应材料尚不具备。",
          "actionAndApproval": "把受影响要求写为待复核，由项目负责人审定。"
        }
      ],
      "recoveryAcceptanceTitle": "验收负责人能回查什么",
      "recoveryAcceptanceCriteria": "可回查记录来源、项目版本、缺项和授权人。",
      "defenseLayerNote": "运行交班完成与工程验收通过是两个状态。"
    },
    "payAndCerts": {
      "title": "行业工资参照与专业条件",
      "summary": "两个行业门类都不是岗位统计，先看用工单位实际行业和责任。",
      "salaryHeading": "大陆 2025 年城镇单位分行业数据",
      "salaryBody": "国家统计局 2025 年城镇单位表 2、表 5：运行侧引用电力、热力、燃气及水生产和供应业，非私营单位就业人员税前年均 160,897 元，私营 66,451 元。\n\n工程侧引用水利、环境和公共设施管理业，分别为 70,172 元、49,527 元。它们是相应行业和所有制口径，不能当成两岗收入差。\n\n对比同地区、同工期的实际报价，将固定薪、轮班、待命和现场津贴拆开。运行岗核是否只录台账或需独立值班，工程岗核是协助出图还是承担设计复核。请确认责任与职级、培训和报酬的关系。",
      "certs": [
        {
          "name": "城镇排水与污水处理关键岗位培训",
          "officialScope": "《城镇排水与污水处理条例》要求相关维护运营单位技术负责人及关键岗位人员经专业培训并考核合格。",
          "workplaceBoundary": "确认设施类型和岗位是否列入要求。班组独立值守还需看单位分工。",
          "verificationTips": "对照岗位说明及用人单位的培训、考核安排。",
          "officialLinks": [
            {
              "label": "城镇排水与污水处理条例",
              "href": "https://xzfg.moj.gov.cn/front/law/detail?LawID=1826",
              "note": "查维护运营单位和关键岗位的要求。"
            }
          ]
        },
        {
          "name": "注册公用设备工程师制度",
          "officialScope": "给水排水专业工程设计涉及相应注册公用设备工程师制度。",
          "workplaceBoundary": "编制、复核、签章和项目验收须分别确认责任，不从招聘名称推定。",
          "verificationTips": "核项目及单位要求、需注册的责任和签审流程。",
          "officialLinks": [
            {
              "label": "注册公用设备工程师制度文件",
              "href": "https://rsj.beijing.gov.cn/xxgk/2024zcwj/202406/t20240617_3717376.html",
              "note": "查适用专业与注册职责。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "把运行与项目条件具体化",
      "interviewChecklistQuestions": [
        {
          "label": "运行授权",
          "question": "轮班、交接、待核记录分别由谁确认？"
        },
        {
          "label": "工程审核",
          "question": "设计与验收分别交哪些文件，它们由谁签审？"
        }
      ]
    },
    "checklist": {
      "title": "哪一份记录值得你持续做好",
      "summary": "拿一份工作样例交代范围与责任，再核排班。",
      "skillsHeading": "作品可以体现",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "留一张可接班的台账",
          "summary": "说明缺什么、已有哪份凭据和下一个联系的人。",
          "interviewQuestions": [
            "各班需要同步哪些待核记录？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "留一张工程复核表",
          "summary": "显示每个项目要求如何对应原件。",
          "interviewQuestions": [
            "谁能关闭缺证或需补件的验收项？"
          ]
        }
      ],
      "conditionsHeading": "工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "轮班及交接",
          "summary": "考虑夜间轮值和接班时的待办量。",
          "interviewQuestions": [
            "班组临时缺人如何安排补位？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "设计和现场节点",
          "summary": "了解是否随项目阶段改变工作地点。",
          "interviewQuestions": [
            "施工到验收阶段会需要多少现场时间？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "遇到复核缺件，谁把信息传给现场和下一位审批人？"
      ],
      "crossTrackNote": "喜欢对现场记录负责与喜欢判断设计和验收依据，是两种不同的日常。",
      "offlinePrintHint": "面谈时挑一份涉设施记录的教学样例，划出观察、复核和批准。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：把缺项放回验收清单",
      "summary": "任选一轨，仅用教学记录判断证据覆盖，不做现场操作。",
      "publicLinks": [
        {
          "label": "运行岗位职责参照",
          "href": "https://www.onetonline.org/link/summary/51-8031.00",
          "note": "背景阅读，求解以教学表为准。"
        }
      ],
      "factSummary": "纸面清单 Q9 有五个验收时段 A1–A5。A2 没附记录，A4 附件没有时间，其余三项记录和时间齐全。\n\n要两者齐全才算覆盖。运行组可标缺，工程组可提出复核意见，只有项目负责人可批准验收。\n\nQ9 的时段表只看书面记录和相应时间，不能看出真实工况，不给处置方式。第一轨把五个时段编号展开，一列写原记录、一列写有没有证据时点。第二轨核覆盖率和还能否交验收结论。将缺原文件与缺时间分开，缺时点的旧文件应保留，不能猜测它属于当时的那段。\n\n在交件末尾留运行、工程及项目审批人的职责，不进行现场验证、设备控制或水质判断。待补件回来了，另记时间与对应原件，再请授权人核。",
      "taskA": {
        "title": "值班交班单",
        "instruction": "数出有效覆盖和待查项，写缺的内容，并注明谁批准。"
      },
      "taskB": {
        "title": "工程复核单",
        "instruction": "数覆盖项，列未覆盖时段和目前能否据此下验收结论，注明权限。"
      },
      "rubricTitle": "对照三条要点",
      "rubricPassRule": "两项共用及一项本轨要求。",
      "rubricItems": [
        "共用：根据五个时段复算覆盖。",
        "共用：验收批准属于项目负责人。",
        "运行：区分 A2 未附与 A4 缺时间。",
        "工程：明确证据不足处不作验收完成判断。"
      ],
      "sampleAnswerA": "五个时段有三项覆盖。A2 没附件，A4 没时间，留待补证。验收由项目负责人批准。 已覆盖 A1、A3、A5，A2 正文缺附件，A4 对应附件在而时间待核。两个缺项分别请补，原始索引保留。",
      "sampleAnswerB": "覆盖 3／5 即 60%。A2、A4 缺对应证据，无法判断这两段达到验收条件；项目负责人批准。 按五段为分母，未覆盖不等于已发现该段不合格，也不能从三段已覆盖批准全部验收。",
      "publicLinksHeading": "运行来源：",
      "factSummaryHeading": "验收窗口索引：",
      "sampleAnswerALabel": "交班单示例：",
      "sampleAnswerBLabel": "工程复核示例：",
      "rubricHeading": "先核本轨评分和适用的共用项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "顺着同一设施再看一个岗位",
      "summary": "按你希望核实的职业选择、岗位授权或工时选一项。",
      "cards": [
        {
          "id": "compare",
          "badge": "继续比较",
          "meta": "其他设施工作",
          "tone": "neutral",
          "title": "看看相邻的运行或工程岗位",
          "description": "把巡查、质量记录和设施设计边界再对一组。",
          "purposeHint": "正在了解第三个岗位时使用",
          "ctaLabel": "查找相邻设施岗位对照",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "留住问题",
          "meta": "面谈备忘",
          "tone": "neutral",
          "title": "记录轮班或验收的职责",
          "description": "把下一班、工程组与批准人分开记下。",
          "purposeHint": "用于比较两地报价",
          "ctaLabel": "保存设施面谈问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "职业兴趣",
          "meta": "实际任务",
          "tone": "roleA",
          "title": "看看更喜欢当班记录还是设计审核",
          "description": "想一想轮值记录、工程推理和现场沟通的差异。",
          "purposeHint": "未选方向时参考",
          "ctaLabel": "探索给排水工作兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "班表与项目节点",
          "tone": "roleB",
          "title": "对照运行班表和工程时限",
          "description": "判断轮替和项目现场时间是否能配合。",
          "purposeHint": "比较具体用工条件时使用",
          "ctaLabel": "评估设施工作节奏",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看职业档案",
      "profileLinks": [
        {
          "label": "给排水处理操作岗位档案",
          "href": "/zh/career/jobs/water-and-wastewater-treatment-plant-and-system-operators"
        },
        {
          "label": "给排水与污水处理工程职业档案",
          "href": "/zh/career/jobs/water-wastewater-engineers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "两岗都看台账，为什么做的不是一份工作？",
        "answer": "运行岗把观察和缺项交给下一班。工程岗按设计及验收文件判断哪些观察足以支撑结论。"
      },
      {
        "id": "pay",
        "question": "行业均值能看出两个岗位待遇差吗？",
        "answer": "不能当职业差。比相同地区和工期，拆固定薪、夜班、驻场和待命，再核是否负责独立值班或工程审签，以及这些任务是否影响职级。同职级先区分日常资料录入、独立值班和设计验收支持，再把夜间与驻场时间计进相同周期。\n\n若书面时薪 32 元、每周保证 40 小时及每年 50 个带薪周，固定部分为 64,000 元；仅为演算，不是市场行情。按同一期间比月薪岗位，夜班待命、差旅与加班另列。只抄值班日志而无独立复核，不等同于主持交接或设计验收。"
      },
      {
        "id": "qual",
        "question": "运行培训和工程注册是同一条件吗？",
        "answer": "两者不同。运行关键岗位核专业培训、考核及设施分工。工程签审要查对应专业注册与项目责任。"
      },
      {
        "id": "entry",
        "question": "刚入行可以拿什么面试？",
        "answer": "运行侧可用一张带有缺项、时段、接班人的样例台账。工程侧可用项目审查表，指出每项要求的证据和待补文件。"
      },
      {
        "id": "auto",
        "question": "软件能判断工程通过验收吗？",
        "answer": "它可以搜寻时间段并汇总缺项。审查及验收由有权限的人员按实际要求确认。"
      },
      {
        "id": "shift",
        "question": "怎么知道哪种岗位更适合排班？",
        "answer": "把夜班、周末值守和工程现场里程碑分别询问，按实际岗位的时间安排比较。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn",
        "title": "大陆工资和工作分工",
        "links": [
          {
            "label": "国家统计局 2025 城镇单位水务及环境行业表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "核行业门类和所有制。"
          },
          {
            "label": "运行观察和交接职责",
            "href": "https://www.onetonline.org/link/summary/51-8031.00",
            "note": "职业任务参照。"
          },
          {
            "label": "给排水设计与工程任务",
            "href": "https://www.onetonline.org/link/summary/17-2051.02",
            "note": "职业任务参照，资格另核。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "water-and-wastewater-treatment-plant-and-system-operators-vs-water-wastewater-engineers",
    "locale": "en",
    "title": "Water Treatment Operator vs. Water and Wastewater Engineer: Ask who signs which record",
    "description": "Compare the shift handoff with engineering design and acceptance review, including U.S. wage scope and authorization.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "At a wastewater plant, an operator checks equipment, tracks water quality and keeps a record the next shift can use. A water engineer may use pipe flows or capacity assumptions to compare design options for a utility upgrade. At handoff, the operator explains what the plant record supports. The engineer explains what can go into the design or acceptance package and who must review it.",
      "roleA": {
        "badgeTitle": "Water and wastewater treatment plant and system operators",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Water treatment operator, wastewater plant operator",
        "keywords": "Shift record, operating observations, handoff"
      },
      "roleB": {
        "badgeTitle": "Water and Wastewater Engineers",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Water or wastewater engineer",
        "keywords": "Design basis, infrastructure documents, acceptance review"
      },
      "interviewBoundaryTitle": "Ask who signs which record",
      "interviewBoundaryQuestions": [
        "Who confirms the shift record before it is handed over?",
        "Which design or acceptance documents require a registered professional or project approver?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RC and RIC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "How shift records become engineering evidence",
      "summary": "Good handoffs preserve time coverage, document version and the next responsible person.",
      "ariaLabel": "Shift observation and engineering acceptance review exchange record coverage and open items",
      "leftZoneTitle": "Keep the operational record useful",
      "leftSteps": [
        {
          "title": "Identify the shift and item",
          "detail": "Record what the log covers and which observation is missing."
        },
        {
          "title": "Mark what cannot be confirmed",
          "detail": "Distinguish an absent entry from an observed result."
        },
        {
          "title": "Hand the note to the next owner",
          "detail": "Provide the log, exception and expected follow-up."
        }
      ],
      "centerZoneTitle": "What the records carry",
      "upperBridge": {
        "title": "Return the evidence requirement",
        "line1": "Show which criterion can be reviewed and which needs a supporting record.",
        "line2": "Only the authorized party closes the acceptance file."
      },
      "lowerBridge": {
        "title": "Send the observation window",
        "line1": "Attach the available records and documented time range.",
        "line2": "Keep the missing interval visible on the cover sheet."
      },
      "rightZoneTitle": "Review the design or project change",
      "rightSteps": [
        {
          "title": "Read the acceptance criteria",
          "detail": "Check the current project document and its required evidence."
        },
        {
          "title": "Compare the available record",
          "detail": "Identify whether the observation covers each review requirement."
        },
        {
          "title": "Document the boundary",
          "detail": "State which items remain open and who reviews disposition."
        }
      ]
    },
    "matrix": {
      "title": "Two jobs, two responsible documents",
      "summary": "The work diverges well before a project reaches acceptance. In a public utility or industrial treatment facility, an operator monitors equipment and water-quality records over the shift and documents exceptions for the next crew. An engineer working for a utility or consultant may compare capacity, layout or hydraulic model assumptions and explain the trade-offs in a design memo. Use those two artifacts to ask what new staff actually own. The shift log supports operational continuity. The engineering memo supports a design or investment decision.\n\nOpen the final three rows to compare training, scheduling and changing tracks.\n\nAn operator and an engineer may look at the same facility without answering the same question. The operations side can determine which observation was recorded, what time it describes and who can identify a missing record. The engineering side can determine what the current design or acceptance document requires, what evidence is in scope and who decides whether the requirement was met. A coverage record does not by itself establish a process result.\n\nConsider a record that reached the next shift without a time. An operator can keep the original, identify the period that needs confirmation and route the missing detail to the appropriate person. An engineering reviewer can retain the issue as a gap and say how it affects a specified acceptance decision. Treat a blank record differently from evidence of failure. The valid decision follows the project’s authority and cannot come from a test sheet or a training exercise.\n\nChoose the workplace before deciding which training to seek. Work can concern drinking water or wastewater, a municipal or industrial facility, design or project services, or an operational support team. State certification and professional engineering practice serve distinct roles. Check the facility type, certification class, supervised experience and design qualifications in the applicable law and employer documents. Neither an engineering credential nor an operator certificate establishes authority for every facility or for all discharges.\n\nA portfolio does not require operating a plant. Use a synthetic shift record, a dated list of reviewed documents and a paper acceptance note. The operator’s handoff can show the time, observed state, missing evidence and next reader. The engineer’s note can show the requirement, reviewed scope and why a project decision is open. Keep these separate from instructions to use a real process or change equipment. A good reader can reproduce how each judgment follows from the paper information.\n\nLook for growth on the job. An operations role may begin with supervised records and develop into a wider shift scope, review coordination and accountability for a named area. An engineering role may move from collecting data to preparing design or acceptance evidence under appropriate supervision. Work concentrated on logging or copying drawings can build useful accuracy without exposure to how another reviewer applies the requirement. Ask what follow-up loop exists before comparing titles.\n\nAsk how the work is actually scheduled. Operations can involve shifts, sites, equipment records and availability plans, depending on the employer. Engineering can involve field reviews, design deadlines, public project stages and coordination with operations. Check paid time, training, travel and review commitments against the written job. A general job description should not be used to infer frequency of night work, a particular physical load or independence at a specific plant.\n\nPay research should use the published scope and the same offer period. Separate salary or hourly rate, guaranteed hours, shift premium or on-call terms, overtime, travel and paid certification. Review what triggers advancement, such as an authorized shift role, ownership of a design record or a documented acceptance responsibility. Rates for operators and engineering categories do not establish the difference for a particular project team or explain how employers price additional duties.\n\nA real discussion with a hiring manager can start with a record that needs follow-up. Ask whether a new worker is allowed to contact the original owner, what a correct response contains and who can update the accepted version. The answer shows whether you will mainly report observations, manage handoffs or support a more formal engineering decision. It also identifies who will review your first document and whether you get the result back.\n\nRead how the job handles permits, availability and maintenance without treating every document as interchangeable. An operations plan can identify a responsible shift and access scope. A design record can explain what a system is expected to do. A permit can define legal conditions. Those documents can be used together only for their stated purpose. A case that requires regulatory or professional judgment must go to the right role, not to the person who read the latest operations note.\n\nAsk about a day in the actual facility instead of assuming the role split. Check which employee can report an observation, what evidence goes into a handoff and which approved person owns an acceptance recommendation. Routine logging can provide a start, but a development role should offer feedback on why a record was returned or accepted. Compare paid shifts, training support, travel and emergency availability against the written agreement. Review the operator license or certification and any professional engineering responsibilities with the applicable state, facility and assignment. A salary statistic for civil engineering does not identify the pay of a water project specialist.\n\nName the next reviewer and the acceptance record before leaving the item pending.",
      "roleAColumn": "Treatment operations",
      "roleBColumn": "Water and wastewater engineering",
      "expandButtonLabel": "Show 3 more: Training, Work schedule, Changing tracks",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Core deliverable",
          "roleA": "A shift log that connects equipment observations, water-quality readings and open exceptions.",
          "roleB": "A design package with treatment or pipe layout, model assumptions and trade-offs for review.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Main input",
          "roleA": "Facility records, shift schedule and assigned operating documentation.",
          "roleB": "Design assumptions, project requirements and evidence supplied by operations or project teams.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Response to a missing record",
          "roleA": "Mark the interval left open and hand the gap over.",
          "roleB": "Determine which criterion lacks evidence and request specific documentation.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Authority",
          "roleA": "Follow assigned facility duties and applicable certification limits.",
          "roleB": "Separate technical review, professional signing and project acceptance authority.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Training",
          "roleA": "Check facility type, operator grade and supervised preparation.",
          "roleB": "Check engineering degree preparation, supervised design and relevant registration.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work schedule",
          "roleA": "Ask how evening, weekend and on-call coverage is arranged.",
          "roleB": "Ask when site visits or project milestone reviews change the office schedule.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Changing tracks",
          "roleA": "Use operating knowledge and strengthen design documentation skills.",
          "roleB": "Translate design knowledge into clear, usable shift and handoff records.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "An upgrade review request arrives with an incomplete log",
      "summary": "A paper case shows what the operator and project engineer can responsibly report.",
      "triggerLabel": "One observation window is missing: ",
      "triggerBody": "The shift record gives a timestamp for some observations but not all windows needed by the review sheet.",
      "triggerCaveat": "The paperwork supports an evidence gap, not a finding that the facility failed or passed.",
      "rows": [
        {
          "stage": "Record the missing interval",
          "roleLabel": "Operations desk",
          "tone": "roleA",
          "verifiedFacts": "The log shows which interval has no attached entry.",
          "openGaps": "The status for that interval is unknown.",
          "actionAndApproval": "Attach the available log and notify the documented reviewer."
        },
        {
          "stage": "Map evidence to the review sheet",
          "roleLabel": "Engineering desk",
          "tone": "roleB",
          "verifiedFacts": "The project sheet names the required observation windows.",
          "openGaps": "One window has no verified source.",
          "actionAndApproval": "List the open item and send the review summary to the acceptance owner."
        }
      ],
      "recoveryAcceptanceTitle": "What the next owner can check",
      "recoveryAcceptanceCriteria": "The file identifies the log, version and missing evidence, with acceptance still assigned to the authorized reviewer.",
      "defenseLayerNote": "A shift record and an engineering acceptance decision serve distinct purposes."
    },
    "payAndCerts": {
      "title": "U.S. wages and qualification scope",
      "summary": "The operator figure is occupation-specific. The engineering figure is a broader civil-engineering reference.",
      "salaryHeading": "May 2025 national annual wage references",
      "salaryBody": "May 2025 U.S. BLS OEWS annual employee wage median for operators (51-8031) was $60,020. The $100,840 median on the engineering side covers Civil Engineers (17-2051), a parent category including other work. These are U.S. wage-and-salary estimates in dollars. They exclude self-employment and cannot establish a specific water and wastewater engineer premium. National annual wage estimates in order P10, P25, P50, P75 and P90. Water and wastewater treatment plant and system operators: $39,110, $48,040, $60,020, $74,780, $91,060. Civil engineers, broad engineering cross-reference: $68,240, $79,930, $100,840, $129,680, $163,220.\n\nBLS lists high school or equivalent preparation and on-the-job training for operators, and a bachelor's degree in engineering for the civil engineering path. Certification or professional registration depends on role and jurisdiction.\n\nFor real offers, compare base pay, shift differentials, on-call time and travel in the same market. Check whether the role primarily records observations or takes on design review and documentation responsibility affecting its grade.",
      "certs": [
        {
          "name": "Arizona operator certification",
          "officialScope": "Arizona DEQ describes the relevant certificate for facility type and grade.",
          "workplaceBoundary": "Certification scope is facility- and role-dependent; confirm duties with the facility.",
          "verificationTips": "Ask what qualification is required before independent duty.",
          "officialLinks": [
            {
              "label": "Arizona DEQ operator certification scope",
              "href": "https://azdeq.gov/ensuring-your-operator-has-correct-certification-facility",
              "note": "Match the actual facility type and grade."
            }
          ]
        },
        {
          "name": "Arizona engineering registration",
          "officialScope": "Arizona registration rules distinguish professional practice and signature requirements.",
          "workplaceBoundary": "Working on design documentation does not automatically assign signing or sealing authority.",
          "verificationTips": "Check which plans require professional sign-off and who supervises the work.",
          "officialLinks": [
            {
              "label": "Arizona technical registration board rules",
              "href": "https://apps.azsos.gov/public_services/Title_04/4-30.pdf",
              "note": "Read the rules for applicable professional duties."
            }
          ]
        },
        {
          "name": "Texas engineering registration example",
          "officialScope": "Texas describes a professional engineer licensing route with education, examination and experience components.",
          "workplaceBoundary": "It illustrates engineering licensure, which is separate from certifying water treatment facility operators or accepting a particular project.",
          "verificationTips": "Check whether the design work requires a Texas PE and who holds signing authority.",
          "officialLinks": [
            {
              "label": "Texas professional engineer licensing",
              "href": "https://pels.texas.gov/lic_basic.htm",
              "note": "Check the Texas PE pathway and education, examination and experience requirements."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions about the appointment",
      "interviewChecklistQuestions": [
        {
          "label": "Shift coverage",
          "question": "What is the relief arrangement for nights or absences?"
        },
        {
          "label": "Review responsibilities",
          "question": "Who prepares acceptance documentation and who signs it?"
        }
      ]
    },
    "checklist": {
      "title": "Which evidence record do you want to own?",
      "summary": "Compare the work sample and the work schedule before choosing a route.",
      "skillsHeading": "Samples you could prepare",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Write a clean shift handoff",
          "summary": "Keep incomplete items open and specify a follow-up owner.",
          "interviewQuestions": [
            "Which fields are required before the next shift takes over?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Explain a review matrix",
          "summary": "Connect evidence records to acceptance criteria without assigning an unsupported result.",
          "interviewQuestions": [
            "Who owns the final acceptance decision?"
          ]
        }
      ],
      "conditionsHeading": "Where the time goes",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Rotating shifts",
          "summary": "Consider the hours and handoff rhythm you can sustain.",
          "interviewQuestions": [
            "How are overnight or holiday shifts covered?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Milestone and site work",
          "summary": "Check the balance of design, documentation and coordination.",
          "interviewQuestions": [
            "How often does the job require site review or commissioning support?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Would I prepare records, review them or be responsible for final authorization?"
      ],
      "crossTrackNote": "Experience reading operation logs helps either track. Engineering review adds design responsibility and an explicit evidence standard.",
      "offlinePrintHint": "Bring one de-identified training record and mark who made each recorded decision."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: check record coverage",
      "summary": "Choose a desk. Work only with the training review index.",
      "publicLinks": [
        {
          "label": "O*NET operations responsibilities",
          "href": "https://www.onetonline.org/link/summary/51-8031.00",
          "note": "Optional background. Use the index below for all exercise facts."
        }
      ],
      "factSummary": "Training index J6. A review requires six observation windows R1–R6. R2 has no record and R5 lacks a timestamp; the other four have a record and timestamp.\n\nThe review rule requires both elements to count a window. Operations may mark gaps. Engineering may recommend which criteria stay open. Only the project lead may approve acceptance.\n\nUse the paper index to verify document coverage only. One column records the window identifier and another records the source identifier and timestamp. Keep a gap with no source separate from a source without a time. Preserve each original and request missing material from its owner. Do not infer water quality, plant performance or operating instructions from one acceptance index. The operations reader prepares the document status; the engineering reader reports what can be supported.",
      "taskA": {
        "title": "Operation handoff",
        "instruction": "List and count supported windows and gaps. State what is missing and who can approve."
      },
      "taskB": {
        "title": "Engineering review",
        "instruction": "Calculate coverage, identify which windows lack evidence, state the current review status and name the approver."
      },
      "rubricTitle": "Check two shared points and one role point",
      "rubricPassRule": "Satisfy the shared and role-specific conditions.",
      "rubricItems": [
        "Both: calculate supported windows out of the six required.",
        "Both: identify the project lead as acceptance authority.",
        "Operations: distinguish the missing entry and the missing timestamp.",
        "Engineering: keep review open for unsupported windows without claiming an operational result."
      ],
      "sampleAnswerA": "R1, R3, R4 and R6 are supported, four of six windows. R2 lacks the record and R5 lacks a timestamp. List the two as gaps and forward the original index. Only the project lead may approve acceptance. Retain the untimed R5 record as a distinct item. Request R2 itself rather than inventing a replacement.",
      "sampleAnswerB": "Coverage is 4/6, about 66.7%. R2 and R5 lack the required evidence, so acceptance remains open; the records do not establish how the facility performed then. The project lead decides acceptance. Keep both missing pieces on the written list. Coverage supports review of those recorded windows and does not establish a failed or approved operational condition.",
      "publicLinksHeading": "Operations task reference: ",
      "factSummaryHeading": "Observation index J6: ",
      "sampleAnswerALabel": "Operation handoff example: ",
      "sampleAnswerBLabel": "Engineering review example: ",
      "rubricHeading": "Check the applicable criteria for each track",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore other utility occupations",
      "summary": "Choose one action that matches the kind of work you want to check.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Other utility roles",
          "tone": "neutral",
          "title": "Compare an adjacent infrastructure role",
          "description": "Check the responsibilities around laboratory records, operations and project documents.",
          "purposeHint": "Use when considering a third route",
          "ctaLabel": "See another utility career comparison",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Shift and acceptance roles",
          "tone": "neutral",
          "title": "Save a question about review ownership",
          "description": "Carry a specific shift or project sign-off question into an interview.",
          "purposeHint": "Use before comparing schedules",
          "ctaLabel": "Record an infrastructure job question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Work tasks",
          "tone": "roleA",
          "title": "Explore interest in monitoring and design",
          "description": "Compare your preference for shift records, technical design and review.",
          "purposeHint": "Use early in the search",
          "ctaLabel": "Explore utility activity interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Shifts and deadlines",
          "tone": "roleB",
          "title": "Explore your fit with plant and project schedules",
          "description": "Consider rotating cover, interruptions and documentation milestones.",
          "purposeHint": "Use to assess a position's work pattern",
          "ctaLabel": "Explore infrastructure work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read each occupation separately",
      "profileLinks": [
        {
          "label": "Water treatment operator occupation profile",
          "href": "/en/career/jobs/water-and-wastewater-treatment-plant-and-system-operators"
        },
        {
          "label": "Water and wastewater engineering profile",
          "href": "/en/career/jobs/water-wastewater-engineers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "What is the simplest way to tell the two roles apart?",
        "answer": "An operator's record explains activity and exceptions during a shift. An engineer describes a design or evaluates whether recorded evidence supports project requirements."
      },
      {
        "id": "pay",
        "question": "Can the two posted medians be subtracted as a job premium?",
        "answer": "The operator figure is for one occupation. The engineers’ figure covers a broader group, so their difference is not a job premium. Compare written offers in the same location and at similar responsibility levels. For example, $32 an hour at forty guaranteed hours for fifty paid weeks is $64,000, before any night, standby or overtime payments. Compare that with the engineering salary for the same period and hours. Keep travel reimbursement separate. Ask whether the operator grade covers independent shift handoff and whether the engineering grade includes design review or acceptance evidence. A role that only transcribes logs offers less exposure to those responsibilities."
      },
      {
        "id": "cert",
        "question": "Are treatment operation and engineering registration interchangeable?",
        "answer": "No. Operator certification concerns facility type and responsibilities. Engineering registration concerns professional practice requirements and signing authority. Verify each under the applicable jurisdiction."
      },
      {
        "id": "software",
        "question": "Can a dashboard confirm a project is accepted?",
        "answer": "It can group timestamps and surface gaps. The designated staff assess evidence adequacy and authorize acceptance."
      },
      {
        "id": "move",
        "question": "What operations experience helps with engineering work?",
        "answer": "A good understanding of facility records and review gaps transfers. Add the design background and supervised practice appropriate to the position."
      },
      {
        "id": "shift",
        "question": "Which scheduling question matters most?",
        "answer": "Ask about shift coverage and call-out arrangements for operations, or site and acceptance milestones for engineering. Match the answer to the actual offer."
      }
    ],
    "sourceGroups": [
      {
        "id": "work",
        "title": "Task and wage evidence",
        "links": [
          {
            "label": "Water system operation tasks",
            "href": "https://www.onetonline.org/link/summary/51-8031.00",
            "note": "Read the occupation's assigned work."
          },
          {
            "label": "Water engineering task details",
            "href": "https://www.onetonline.org/link/summary/17-2051.02",
            "note": "Read design and specialty review duties."
          },
          {
            "label": "Operator 2025 wage row",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=510000&measure=13&occupation=518031&year=2025",
            "note": "National occupation SOC 51-8031."
          },
          {
            "label": "Engineer wage reference",
            "href": "https://www.onetonline.org/link/localwages/17-2051.02",
            "note": "The national BLS wage data are for parent SOC 17-2051."
          },
          {
            "label": "BLS operator education and work setting",
            "href": "https://www.bls.gov/ooh/production/water-and-wastewater-treatment-plant-and-system-operators.htm",
            "note": "See typical preparation and shift context."
          },
          {
            "label": "BLS civil engineering preparation",
            "href": "https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm",
            "note": "Use the parent occupation and check specialization with employers."
          }
        ]
      },
      {
        "id": "verified-national-occupation-wages",
        "title": "Official occupational wage distribution source",
        "links": [
          {
            "label": "Water and wastewater treatment plant and system operators national wage data",
            "href": "https://www.onetonline.org/link/localwages/51-8031.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          },
          {
            "label": "Civil engineers, broad engineering cross-reference national wage data",
            "href": "https://www.onetonline.org/link/localwages/17-2051.00",
            "note": "OEWS May 2025 annual national wage percentiles. Use the wider scope when identified."
          }
        ]
      }
    ]
  },
  {
    "pairId": "water-and-wastewater-treatment-plant-and-system-operators-vs-water-wastewater-engineers",
    "locale": "zh-TW",
    "title": "淨水與廢汙水處理操作人員 vs 水與廢污水工程師：拿班表與驗收表分別問",
    "description": "看當班巡查、交班和設備紀錄如何轉成工程覆核材料，並比較臺灣職類調查、輪班和設計責任。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "工程驗收等一份運轉紀錄，交班單卻少一個時段。操作人員先寫哪段有資料、哪段待查。工程師核對該缺口影響哪個驗收項目，交由有權人員審查。喜歡把廠內觀察和交班整理清楚，可看操作職。想評估供水、處理工程或改善案的設計及文件，可看工程方向。",
      "roleA": {
        "badgeTitle": "淨水與廢汙水處理操作人員",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "淨水操作、廢汙水處理操作",
        "keywords": "運轉紀錄、班別、交接"
      },
      "roleB": {
        "badgeTitle": "水與廢污水工程師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "水處理工程、廢污水工程",
        "keywords": "設計資料、驗收條件、證據審查"
      },
      "interviewBoundaryTitle": "拿班表與驗收表分別問",
      "interviewBoundaryQuestions": [
        "下一班要收到哪些紀錄才能確認接手？",
        "設計、審查及驗收文件分別由哪些人簽核？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RC 與 RIC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "運轉資料如何進入驗收紀錄",
      "summary": "操作端留證據，工程端判斷證據能支撐哪一項要求。",
      "ariaLabel": "操作交班和工程查核在時間、紀錄版本及待辦責任交接",
      "leftZoneTitle": "操作組整理當班資料",
      "leftSteps": [
        {
          "title": "列出紀錄範圍",
          "detail": "核對班別、時間、資料名稱與記錄人。"
        },
        {
          "title": "註記缺件",
          "detail": "區分缺少佐證和已有觀察。"
        },
        {
          "title": "交接待辦",
          "detail": "讓下一班查到原始紀錄及待補負責人。"
        }
      ],
      "centerZoneTitle": "兩次交件互相對照",
      "upperBridge": {
        "title": "回覆驗收條件",
        "line1": "工程端把每項要求對應到資料來源。",
        "line2": "缺資料而無法判定的項目維持待查。"
      },
      "lowerBridge": {
        "title": "交運轉紀錄",
        "line1": "附件和時段放在同一張清單。",
        "line2": "指出尚未確認的時段。"
      },
      "rightZoneTitle": "工程組準備覆核",
      "rightSteps": [
        {
          "title": "查契約與設計資料",
          "detail": "看目前適用的需求和驗收項目。"
        },
        {
          "title": "核對觀察時段",
          "detail": "確認資料能覆蓋哪些設計或驗收條件。"
        },
        {
          "title": "提交覆核意見",
          "detail": "把待補紀錄及未完成的項目送專案主管。"
        }
      ]
    },
    "matrix": {
      "title": "兩份工作各要保留什麼",
      "summary": "展開三列可看帶訓、工時和轉職準備。\n\n處理廠工作與給排水工程都需要資料能回查，看的文件不同。操作人員先找同一班次、時間、地點或系統的紙本紀錄，再核收到什麼、缺哪份及接班人。工程人員查設計圖、驗收範圍、適用的證據及原規定。哪個時段查得到只表示文件覆蓋，不從紙面自認知道水質或現場可用。\n\n如果接班或點交等不到時間與附件，操作一側可照程序寫原紀錄、相關班次、缺件和回覆人。工程一側把需要的量測或文件留在審查表中，說哪些結論尚未證立。等有權人收到原件，再核是否符合要件。不能把未到的狀態寫成已驗收，也不能用前次資料直接填新的時段。\n\n應徵可從系統類型、機構、地區和用途查。飲用水、污水、公共或工業設施可能有不同管理、訓練和時段。操作側要看班表、職缺需要的專責人員型態與有權承擔的工作；工程側要看設計、報審及簽章、業主與實際施工合作。工作與證照應分別查現行規定，不從報表或一個雇主說法泛化。\n\n用紙面只檢查能否找到當時的文件。操作端寫交班紀錄、可查的附件、誰接收，不列實際處理方式；工程端寫適用的驗收條件、現在可確認什麼、等待相符證據。在工作樣本標明出處，不帶真實廠區部署或操作記載，不為面談重製設備工作。不確定的內容保留未核，等合適的人給回件。\n\n職缺會說負責水質、設備或驗收，先問第一份書面交件由誰閱。操作新人可以向他人學如何保留監看記錄、移交班次和通報，工作升級另須實際授權和訓練。工程新人可以整理設計、點交、數值讀法、監督窗口及追缺例，不從照圖描圖就判作正式有資格。需要專業工作，找機構的責任人指導。\n\n時數與給付依實際合約、班表和地區。操作可能有值班、輪班、交通、機構訓練；工程可能有專案、外勤、設計復核、技師責任及會議。都要在保障薪資之外，把輪值、夜間或特殊津貼另填，問能否計入真正的工時。若只照工作站處理、不讀回覆，評估能否進階比只算職稱差更有意思。\n\n想轉到工程，能帶現場紀錄、時間基準和運作影響的知識，補設計目的、許可、工程驗收及系統資料適用性的理解。工程人員轉操作，需補真正班表、交接和持相應資格的要求，不直接用過去工程經驗換運轉權限。兩邊都可寫進作品說哪一個紀錄還欠及新資料要給誰。\n\n如果一個人要跟工程、廠務和委託單位一起工作，問三方誰能對外答覆、誰可以核定、誰送原件和回條。試做可以留一張不同紀錄同時進來的說明，記原始案和待補，練習知道什麼證據還不夠。工作後拿得到審查結果有助於建立專業判讀，不純看完成幾份表單。\n\n最後比兩份實際工作，列必須在場的時段、資料編寫與回查、證照維持和有無帶訓。不要把全國薪資、調查職類或委託合同當承諾。核有無時間做必要的資料整理、是否有權讀相關證明和負責哪個窗口。在適用機構與人員授權下，才談自己可從哪段走到下一個職務。\n\n另外可從一次新設或維護的例行交接來看。操作端依時間、現場及受指派事項留原始記載，工程端核指定條件是否已有證據符合，並保留哪一項仍應另找合格人。業主或管理單位再依實際程序決定是否驗收，不自行把文件覆核改成操作判斷或公告。\n\n不需要進入設施裡也能做面談樣本。用已公開的說明或自己編的紀錄表，畫哪個角色看哪張紙、誰在什麼時間回，幾個時段的資料還缺。好樣本會把現有範圍、仍要核的事和主管另決定的條件寫明。遇到同一數字會用於兩種工作，先分當班紀錄、品質查核及依規定實際的驗收。\n\n談待遇可從一週或一個月估時數，核哪個人是輪班、外勤或依期限給圖，輪值和專案是否有明文的津貼。若雇主要人持資格但沒有提供訓練，或工作主要整理報表，需要問由誰指導讀回原件。把必須自費的課程、交通和現場時段扣除或另列。",
      "roleAColumn": "廠內操作及交班",
      "roleBColumn": "水務工程與驗收覆核",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要成果",
          "roleA": "設備或運轉觀察、交班紀錄及待辦。",
          "roleB": "設計文件、證據對照和驗收意見。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "先查的材料",
          "roleA": "輪班表、運轉紀錄和檢驗或維護相關文件。",
          "roleB": "工程規格、設計資料和對應的現場紀錄。 檢查流量單位、排放許可條件與驗收資料是否指向同一案。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "紀錄缺漏",
          "roleA": "標示未查到的欄位或時間，交下一位處理。",
          "roleB": "再看欠缺資料會影響哪一項驗收要求。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "核准分工",
          "roleA": "按廠內權責進行巡查、記錄或回報。",
          "roleB": "釐清是整理設計資料、簽核設計還是核准驗收。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "練習作品",
          "roleA": "一張有資料來源和接班人欄的交班表。",
          "roleB": "一份用原件對照設計或驗收要求的證據表。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工時",
          "roleA": "詢問夜間與例假日班表、交班時段。",
          "roleB": "詢問會議、現勘與驗收日期怎麼安排。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "轉換職務",
          "roleA": "可活用運轉紀錄，再練工程文件與要求核對。",
          "roleB": "可用設計背景協助看紀錄，另熟悉班組日常和通報分工。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "工程覆核找不到一段資料",
      "summary": "用紙面例子分辨紀錄缺漏和工程判斷。",
      "triggerLabel": "有交班單，少一段原始紀錄：",
      "triggerBody": "運轉文件可查到大部分時段，另有一段未附。",
      "triggerCaveat": "資料不足的時段維持待查，不推定當時設備表現。",
      "rows": [
        {
          "stage": "標交班缺漏",
          "roleLabel": "操作窗口",
          "tone": "roleA",
          "verifiedFacts": "已有紀錄可查時段及來源。",
          "openGaps": "缺漏區間仍未取得文件。",
          "actionAndApproval": "記下待補項，將已有附件交下一班。"
        },
        {
          "stage": "核對驗收需求",
          "roleLabel": "專案工程窗口",
          "tone": "roleB",
          "verifiedFacts": "驗收表列出必要紀錄。",
          "openGaps": "尚無原始資料可以支持該時段的要求。",
          "actionAndApproval": "標待查，交專案主管決定是否核准。"
        }
      ],
      "recoveryAcceptanceTitle": "下一位覆核者能讀到什麼",
      "recoveryAcceptanceCriteria": "紀錄保有時間、原件、待補欄及核准角色。",
      "defenseLayerNote": "完成交班不是工程驗收已完成。"
    },
    "payAndCerts": {
      "title": "臺灣職類調查與班別待遇",
      "summary": "環境工程師職類可提供參照。操作端仍須查相同設施類型的聘用條件。",
      "salaryHeading": "環境工程師的兩筆調查參照",
      "salaryBody": "勞動部表 3 工業及服務業各職類中，「環境工程師」平均經常性月薪為新臺幣 58,044 元（114 年 7 月），113 年全年平均薪資所得為 88.7 萬元。表 7「用水供應及污染整治業」總計欄，同職類為 49,740 元與 69.3 萬元。用水供應業的細行業欄未揭露該列。這些數字涵蓋調查所列有全時受僱身分的員工。\n\n操作側也有較廣的參照列。表 3「焚化爐、水處理及氣（液）體設備操作員」是月薪 48,822 元、全年 76.4 萬元；表 7 同職類在合計欄是 42,374 元與 64.5 萬元，廢水及污水處理業欄為 37,563 元與 49.5 萬元。同一細行業環境工程師列為 49,585 元與 66.2 萬元。兩側都是較寬職類，數字只能比較該細行業的職類背景。\n\n同縣市、聘期、職級的報價可分本薪、輪值加給、夜間待命和現場工作，再核是只整理資料、獨立值班還是負責設計覆核。請確認職務責任有無反映在職等。",
      "certs": [
        {
          "name": "一般操作、專責人員與工程覆核",
          "officialScope": "廠內輪班操作按設施與工作授權辦理，廢（汙）水處理專責人員須另按設置管理辦法查資格及職務。",
          "workplaceBoundary": "工程設計、依法需技師簽證的文件及業者許可依各自規定辦理，專案驗收則由契約與授權指定。",
          "verificationTips": "詢問機構是否設置專責人員、誰作技師簽證、誰核准驗收。",
          "officialLinks": [
            {
              "label": "環境部廢（汙）水處理專責設置管理辦法",
              "href": "https://oaout.moenv.gov.tw/law/LawContent.aspx?id=GL006058",
              "note": "核設置條件與專責人員資格。"
            },
            {
              "label": "水污染防治法條文",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=O0040001",
              "note": "查適用排放許可、簽證與行政要求。"
            }
          ]
        },
        {
          "name": "受託代操作的專責資格",
          "officialScope": "環境部《水污染防治措施及檢測申報管理辦法》另規範受託代操作人員。依法應置專責人員的事業或系統，受託者須具同等級資格；若須設專責單位，受託代操作人員須具甲級資格。",
          "workplaceBoundary": "判斷工作是廠內日常操作、依法設置的專責工作，還是受託代操作。工程人員對設計的覆核依另一條授權。",
          "verificationTips": "先核設置或委託文件，再請雇主明確指出所需級別及交班、申報和工程覆核的分工。",
          "officialLinks": [
            {
              "label": "環境部水污染防治措施及檢測申報管理辦法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=O0040054",
              "note": "查代操作及專責人員資格。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談把班別和工程項目列清",
      "interviewChecklistQuestions": [
        {
          "label": "操作職",
          "question": "交班、夜班、設施維護支援需要哪些帶訓或證明？"
        },
        {
          "label": "工程職",
          "question": "設計、現勘、驗收與正式簽核分別由誰負責？"
        }
      ]
    },
    "checklist": {
      "title": "比較你想長期負責哪一份資料",
      "summary": "找一份作品和一項工時條件核對。",
      "skillsHeading": "可展示的成果",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "寫一張可接手的交班紀錄",
          "summary": "列原件、缺項、時間和下次確認人。",
          "interviewQuestions": [
            "當班工作未結案時要通知哪一組？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "做一張工程證據表",
          "summary": "對照驗收項目、文件及待補資料。",
          "interviewQuestions": [
            "誰確認驗收項目可以結案？"
          ]
        }
      ],
      "conditionsHeading": "班表與專案",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "夜班和臨時輪值",
          "summary": "核交班時間、待命及出勤如何列在聘用條件。",
          "interviewQuestions": [
            "輪班有人請假時怎麼調班？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "設計會議與現勘",
          "summary": "核要留多少時間給工地會議及專案文件。",
          "interviewQuestions": [
            "不同工程階段要到現場幾天？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "驗收缺件時，誰負責向現場或下一班追資料？"
      ],
      "crossTrackNote": "兩類職務都會看紀錄。前者重在班別交接與留存；後者重在工程要求、證據和責任範圍。",
      "offlinePrintHint": "面談前找一份教學紀錄，劃分觀察、覆核與核准。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上練習：驗收表還缺哪一段",
      "summary": "任選一邊。只用教學文件判讀，不做設施操作。",
      "publicLinks": [
        {
          "label": "水務操作職務資料",
          "href": "https://www.onetonline.org/link/summary/51-8031.00",
          "note": "作為職務背景。以下索引足夠作答。"
        }
      ],
      "factSummary": "表 W7 列出 S1 至 S8 八段。S2 缺原始附件，S7 附件沒有時間，其餘六段有紀錄和時間。\n\n規範寫明兩樣皆有才算覆蓋。操作人員可註記，工程人員可提覆核意見，專案主管核准驗收。\n\nW7 只核紙面時段是否有原始附件和時間，不能用來驗設備或判水質。先在每個時段欄寫能查的紀錄，再分有時間、無時間、整份未收的狀態，保留同一原始索引。操作端可列缺項送查；工程端核有效覆蓋的分母與尚未具備的資料，不能替專案主管作決定。\n\n有時間的舊紀錄也要核實是哪一段，不能將別的時段補到缺欄。回件寫出哪份新附件或時點仍待確認，不操作系統、不測試或示範現場，以紙上工作分工比較。",
      "taskA": {
        "title": "操作交班便條",
        "instruction": "清點覆蓋段數和未覆蓋的兩段，寫缺漏和核准人。"
      },
      "taskB": {
        "title": "工程覆核便條",
        "instruction": "算覆蓋比例，列缺證段與可確認的驗收狀態，註明核准人。"
      },
      "rubricTitle": "三項對照",
      "rubricPassRule": "符合共用兩項與本線一項。",
      "rubricItems": [
        "共用：根據八段索引計算相符數量。",
        "共用：專案主管核准驗收。",
        "操作：分清 S2 缺附件與 S7 缺時間。",
        "工程：缺少資料的段落維持待查。"
      ],
      "sampleAnswerA": "八段有六段可算覆蓋。S2 缺附件，S7 缺時間，兩段待補。專案主管核准驗收。 六段 S1、S3、S4、S5、S6、S8 有紀錄和時間。S2 請補原件、S7回查時間，兩者仍在待補表。",
      "sampleAnswerB": "覆蓋六段，共八段，為 75%。S2、S7 的證據仍缺，兩段待查，需由專案主管核准驗收。 六個已記錄不代表另外兩段已失敗，也不建立整批驗收。先找對應紀錄及時間，正式驗收仍由專案主管核准。",
      "publicLinksHeading": "操作職務參照：",
      "factSummaryHeading": "工程驗收索引：",
      "sampleAnswerALabel": "交班便條範例：",
      "sampleAnswerBLabel": "工程覆核範例：",
      "rubricHeading": "核對兩軌各自適用的評分項目",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "再比較一個水務相關職缺",
      "summary": "依還在確認的責任或工時選一個方向。",
      "cards": [
        {
          "id": "compare",
          "badge": "看相鄰職務",
          "meta": "設施與工程",
          "tone": "neutral",
          "title": "多比較一組水務工作",
          "description": "看看設備維護、採樣紀錄和工程查核怎麼分。",
          "purposeHint": "正在看其他方向時用",
          "ctaLabel": "尋找相鄰設施工作",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記錄面談事項",
          "meta": "班表和驗收",
          "tone": "neutral",
          "title": "寫下交班或核准權問題",
          "description": "把輪班、現勘及驗收文件的工作量記下來。",
          "purposeHint": "用於比對兩份職缺",
          "ctaLabel": "整理水務面談問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索興趣",
          "meta": "何倫職業活動",
          "tone": "roleA",
          "title": "看看會喜歡哪種水務任務",
          "description": "想想較喜歡巡查紀錄、文件覆核或設計。",
          "purposeHint": "想了解工作日常時試",
          "ctaLabel": "探索水務活動興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "輪班和現場時間",
          "tone": "roleB",
          "title": "檢視適合的水務工作節奏",
          "description": "比較值班、交接、設計期限及外勤頻率。",
          "purposeHint": "要衡量職缺安排時參考",
          "ctaLabel": "查看水務工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查閱兩份職務資料",
      "profileLinks": [
        {
          "label": "淨水與廢汙水操作職務檔案",
          "href": "/zh-TW/career/jobs/water-and-wastewater-treatment-plant-and-system-operators"
        },
        {
          "label": "水與廢污水工程職務檔案",
          "href": "/zh-TW/career/jobs/water-wastewater-engineers"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "操作員和工程師都查紀錄，差別在哪裡？",
        "answer": "操作端留下設施觀察及待辦；工程端用資料判斷能否支持設計與驗收要求。註記缺件和核定工程是分開的工作。"
      },
      {
        "id": "pay",
        "question": "可以把環境工程師的平均薪資當水務工程師的起薪嗎？",
        "answer": "它是合併職類背景。可將同縣市、同職級的本薪、輪班、現勘給付換成同時段，另核是否負責正式工程覆核及加給。同聘期同職等的報價另核是否獨立值班，或負責設計與驗收文件，避免只比表面月薪。\n\n假設兩個職缺在同縣市同等級，每週保證四十小時、五十個有薪週，就用基本時薪乘兩個數字後再比年薪。加班、輪值、差旅與專案費分開。只抄值班日誌的職缺，無法提供獨立交接或設計複驗的實績。"
      },
      {
        "id": "scope",
        "question": "操作班組也會負責驗收嗎？",
        "answer": "操作班組可提供交班與觀察紀錄。廢（汙）水處理專責人員有獨立的設置及資格規定。技師簽證、行政許可與工程驗收依各自規範，由有權人員處理。"
      },
      {
        "id": "work",
        "question": "應徵前可以練習什麼？",
        "answer": "操作方向做有時間、資料及待辦的交班單；工程方向做一份把設計要求連到原件的對照表。"
      },
      {
        "id": "technology",
        "question": "系統沒找到紀錄就代表設施出問題嗎？",
        "answer": "系統可以標示缺項或格式不同，原因和設施狀態仍要用紀錄與人員覆核確認。"
      },
      {
        "id": "time",
        "question": "面談要先問哪種夜間或現場工作？",
        "answer": "操作端可問夜班、例假日和交班。工程端可問設計階段現勘與驗收頻率，兩者影響的工時不同。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw",
        "title": "臺灣職類原表",
        "links": [
          {
            "label": "勞動部表 3｜環境工程師及設備操作職類",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "工業及服務業全體按職類分列。"
          },
          {
            "label": "勞動部表 7 用水供應及污染整治業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435007.ods",
            "note": "以總計及用水供應、廢水與污水處理細欄讀兩個職類。"
          }
        ]
      },
      {
        "id": "tasks",
        "title": "職務工作內容參照",
        "links": [
          {
            "label": "水處理設施操作工作任務",
            "href": "https://www.onetonline.org/link/summary/51-8031.00",
            "note": "作當班紀錄和交班職務參照。"
          },
          {
            "label": "水與廢污水工程任務",
            "href": "https://www.onetonline.org/link/summary/17-2051.02",
            "note": "作設計與工程文件職務參照。"
          }
        ]
      }
    ]
  }
];
