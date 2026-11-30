import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch04: readonly ModularComparisonSpec[] = [
  {
    "pairId": "electricians-vs-telecommunications-line-installers-and-repairers",
    "locale": "zh",
    "title": "电工 vs 电信线路安装与维修人员：图纸写 C2，现场标 C3，光纤报告只到 A 段",
    "shortTitle": "电工 vs 电信线路装维",
    "description": "同一间设备间，一份记录要证明回路可用，一份记录要证明区段已通且工单闭合。本文比较图纸版本、工单区段、送电与签收各自由谁决定，并给一份含负载率与芯数覆盖率的纸面对照练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "电工交付配电证据：回路编号与有效图纸的对应、绝缘与送电前检查记录。电信线路安装与维修人员交付线路证据：工单区段、接续与链路测试、用户或网管签收。同一设备间可以同时有两类工单。验收人按各自合同、检测责任和授权确认，每份工单只证明自己的验收范围。",
      "roleA": {
        "badgeTitle": "电工",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "招聘里写作电工、维修电工、电气安装工、水电工。物业与家装把给排水也塞进“水电工”时，要先问清是否只做电气部分。",
        "keywords": "回路编号、图纸版本、绝缘测试、送电前检查"
      },
      "roleB": {
        "badgeTitle": "电信线路安装与维修人员",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "招聘里写作电信线路工、装维人员、宽带装维、光缆接续员、线路维护员。装维偏用户端，线路维护偏户外段，考核与工单系统分开。",
        "keywords": "工单区段、光缆接续、链路测试、用户签收"
      },
      "interviewBoundaryTitle": "进场前问清三件事：哪版图纸有效、工单归哪段、谁签验收",
      "interviewBoundaryQuestions": [
        "这套活以哪一版图纸或变更单为准？现场改了编号由谁签发更正？",
        "工单覆盖哪一段？上一段的测试报告能不能沿用到这一段？",
        "验收记录由谁签字，签字人不在场时能不能代签？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RC 与 RC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一间设备间，两条互不替代的验收线",
      "summary": "配电侧按图纸版本核回路，通信侧按工单区段核链路。两条线各自出记录，在设施负责人收哪份回执这一步合流。",
      "ariaLabel": "配电安装验收与通信线路工单闭环的分工与交接",
      "leftZoneTitle": "配电这一侧",
      "leftSteps": [
        {
          "title": "核图纸版本",
          "detail": "确认批准版次与变更单，把回路编号、容量与现场标签逐项对齐"
        },
        {
          "title": "安装与标识",
          "detail": "按图施工，箱内标识与图纸一致，隐蔽部位留影像与验收签认"
        },
        {
          "title": "送电前检查",
          "detail": "绝缘、接地与保护整定须由持证人员按规程测完、留下仪表编号，才具备申请送电的条件；本页只讲责任落点，不写操作步骤"
        }
      ],
      "centerZoneTitle": "同一间设备间、同一张施工进度表",
      "upperBridge": {
        "title": "施工界面",
        "line1": "停电窗口与作业票",
        "line2": "桥架孔洞与接地端子移交"
      },
      "lowerBridge": {
        "title": "验收交接",
        "line1": "回路验收与送电记录",
        "line2": "区段测试与签收记录"
      },
      "rightZoneTitle": "通信这一侧",
      "rightSteps": [
        {
          "title": "领工单与区段",
          "detail": "确认工单覆盖的路段、芯数与两端标识，前置段报告单独归档"
        },
        {
          "title": "敷设与接续",
          "detail": "按路由施工，接续盒与盘留按规范固定，每芯留测试余量"
        },
        {
          "title": "测试与闭环",
          "detail": "逐芯测衰减与通断，未测的写未测，再交用户或网管签收"
        }
      ]
    },
    "matrix": {
      "title": "都在设备间动手，签的字不是一回事",
      "summary": "按签字权、记录对象、交付物、出错后果、节奏、入行与越界点七项对照，前五项默认展开。\n\n看建筑综合布线岗位时，可把工程验收规范中的签收范围与雇主实际工单对照。建筑综合布线的验收文件并不能据以推定线路人员有配电送电权。\n\n北京交通大学雄安校区一项公开招标把供电配套与通信光缆的交件分开。上海长宁区公开的景观照明技术规范则给出该类工程的分工例，施工方自检并提交测试记录，建设方组织验收。找工作时，通信工程的验收要求另核适用的综合布线规范和项目合同。签字人以项目合同、法定职责和书面授权为准。",
      "roleAColumn": "电工",
      "roleBColumn": "电信线路安装与维修人员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "signature",
          "dimension": "谁签这份记录",
          "roleA": "施工方提交配电检查记录。由合同指定的验收方核对，送电授权按场所制度另查。",
          "roleB": "施工方提交区段自检结果。上海长宁发布的景观照明规范规定，此类项目由建设单位组织验收。通信工程按适用规范和合同确认。用户签收只记录服务交付。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "批准版次图纸、变更单、回路标识、绝缘与接地实测值、送电申请。",
          "roleB": "工单号与区段、芯序、接续记录、逐芯测试值、签收时间。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份能追到具体回路的验收包，改动处有版本依据。",
          "roleB": "一份能追到具体区段的闭环单，未测与不合格项都留在单上。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "回路错标或漏测会导致误送电、保护误动，返工要重新停送电。",
          "roleB": "区段错记会让后续故障定位跑到别的段，用户报障反复上门。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "配电需和土建排程对齐。向雇主核白天、夜间或周末的停电窗口，以及收尾加班是否另计。",
          "roleB": "按工单派工，室内装机与户外线路段交替，恶劣天气改约。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "招聘条件中可要求低压电工作业证；建筑施工现场另按住建部门对特种作业人员的要求核。两者都要在面谈时逐项确认。",
          "roleB": "由用人单位组织培训后上岗的情况可见于公开岗位，涉登高与有限空间作业时另核相应资格，须逐岗确认。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "现场改了标签却不出变更单，用旧图签字。",
          "roleB": "拿上一段的测试报告顶这一段的工单，签收栏空白先报完成。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "图纸写 C2、现场标 C3；工单要 B 段、报告却是 A 段",
      "summary": "纸面情境：设备间改造收尾。配电侧 24 个回路中 6 个有签核通过记录；通信侧 12 芯光缆测了 10 芯，用户签收栏空白。",
      "triggerLabel": "两份记录都对不上自己的依据：",
      "triggerBody": "配电：批准图纸第 3 版标 C2，现场标签写 C3，该回路额定 32 A、实测负载 26 A。通信：当前工单要求 B 段，随工报告写 A 段，12 芯中 2 芯未测。",
      "triggerCaveat": "回路编号、电流值、芯数与图纸版次均为纸面设定，只用于练习核对顺序与归档，不对应任何真实工程。",
      "rows": [
        {
          "stage": "先确认依据哪一版",
          "roleLabel": "电工",
          "tone": "roleA",
          "verifiedFacts": "图纸第 3 版标 C2，现场标签 C3；额定 32 A，实测 26 A，负载率 26/32 = 81.25%。",
          "openGaps": "变更单没有随记录归档，无法判断 C3 是笔误还是改号。",
          "actionAndApproval": "暂停该回路送电前检查，向设施负责人申请图纸复核；标签更正并留变更单后才出验收记录。"
        },
        {
          "stage": "说明这一段在不在工单里",
          "roleLabel": "电信线路安装与维修人员",
          "tone": "roleB",
          "verifiedFacts": "工单要求 B 段，报告为 A 段；12 芯已测 10 芯，覆盖率 10/12 ≈ 83.3%。",
          "openGaps": "A 段报告能否部分复用须由线路负责人判断，报告本身没写复用条件。",
          "actionAndApproval": "补测 B 段与未测 2 芯；未测项在记录上标“未测”，不写“合格”。"
        },
        {
          "stage": "两份回执怎么归档",
          "roleLabel": "设施负责人复核（模拟）",
          "tone": "roleA",
          "verifiedFacts": "配电侧 24 个回路有 6 个签核通过，占 6/24 = 25%；通信侧签收栏空白。",
          "openGaps": "剩下 18 个回路的验收排期未定，用户改约时间也没写。",
          "actionAndApproval": "两份回执分别归档、分别签字；一份齐全不能顶另一份，缺项列整改清单并定复查日。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次交接站得住",
      "recoveryAcceptanceCriteria": "图纸版次与现场标签一致；未测芯数与未验收回路都写进记录；两份回执各有负责人签字；整改项有复查日期。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂电，而在证据对象不同：一份证明这个回路可以送电，一份证明这一段链路通了且工单闭合。"
    },
    "payAndCerts": {
      "title": "薪酬：两套行业表覆盖不同总体",
      "summary": "建筑和电力使用规模以上企业行业表，信息传输使用城镇单位行业表。随单位登记行业参考，跨总体无法计算行业差额。",
      "salaryHeading": "先看数字属于谁",
      "salaryBody": "国家统计局 2025 年的两张表须分开读。规模以上企业分行业表里，建筑业就业人员年平均工资 79,161 元，电力、热力、燃气及水生产和供应业 164,371 元；城镇单位分行业表里，信息传输、软件和信息技术服务业非私营单位 248,752 元、私营单位 128,166 元。两组数字来自不同统计总体，前者只覆盖规模以上企业，后者覆盖城镇单位，因此既不能相减，也拼不出一个“两岗工资差”——不同总体之间连行业差都不成立。\n\n这两个职业在上述来源里都没有单职业分位。要判断手上的实际收入，只能回到具体招聘：是施工总包、物业、电网三产公司，还是通信运营商与代维公司，用工主体不同，计价方式也不同。\n\n境外参照（美国市场，不能换算）：BLS 2025 年 5 月 OEWS 口径，电工年薪中位 63,190 美元，第 10 分位 42,640、第 90 分位 108,510，另据 BLS 就业预测系列，2025 年基期约 821,000 个岗位，2025–2035 年预计增长 9%（BLS 预测表为 9.2%，职业展望手册取整为 9%），年均空缺约 72,700 个；电信线路安装与维修人员中位 74,330 美元，第 10 分位 45,310、第 90 分位 103,680，2025 年 5 月调查就业约 97,720 个岗位，同期预计 −3.4%，年均空缺约 8,000 个。后者还有按合并通信技术员口径发布的行业中位（75,680／61,390／58,360 美元），那是三个职业合起来的数字，不能当单职业行情。 另看雇主侧证据。昌宁 2023 年公告列装维 4,000 元/月起、五险，以及实习后统一安排考取相关资质的路径。海安 2025 年招募把底薪 3,500 元起、5,000–12,000 元区间、五险一金和激励分开。两个城市、两个年份的公告只用来示范怎么拆条件，不能直接相减。面谈按相同城市和工时把固定底薪、计件、值班、回修及销售激励逐项列明。",
      "certs": [
        {
          "name": "电工：低压电工作业证与施工现场特种作业",
          "officialScope": "按应急管理部《特种作业目录》与实际作业电压等级核对；房屋市政工程施工现场的低压配电作业，另按住建主管部门对建筑施工特种作业人员的要求核对。 2026 年 6 月起，持有效高压电工作业证可从事低压电工作业。持有效电工作业证从事本职工作时，可以不再考取高处作业证。实际工项仍按所适用的制度及单位授权核对。",
          "workplaceBoundary": "持证说明可以从事对应作业，不等于取得验收签字权；送电与验收仍由项目或设施方的授权岗位作出。",
          "verificationTips": "问清作业电压等级、是否涉及高处与有限空间、证书何时到期及换证由谁安排。"
        },
        {
          "name": "电信线路：登高与有限空间作业资格由用工方核定",
          "officialScope": "涉及登杆、架空或有限空间作业时，按属地应急管理要求与通信行业用工规定核对培训与证件。",
          "workplaceBoundary": "这类资格覆盖的是作业安全，不覆盖链路测试结论；能否签测试结论看岗位授权。",
          "verificationTips": "问清是用户端装维还是户外线路段，两类的工单系统与安全要求不同。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "作业范围",
          "question": "这个岗位只做电气，还是也给排水、弱电一起做？"
        },
        {
          "label": "签字权",
          "question": "验收与送电记录由谁签？我需要签哪一栏？"
        },
        {
          "label": "工单归属",
          "question": "工单从哪个系统派？跨段作业时谁协调？"
        },
        {
          "label": "加班与待命",
          "question": "停电窗口和抢修待命怎么排？夜间出勤怎么算？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的手上功夫，和能接受的作业条件",
      "summary": "技能与条件分开勾。愿意为回路负责的人，要接受被复核；愿意为区段负责的人，要接受改约与户外。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "drawing",
          "track": "roleA",
          "label": "把图纸版本管住",
          "summary": "愿意逐版核对回路编号与容量，改动处追到变更单。",
          "interviewQuestions": [
            "现场与图纸不一致时，谁有权改标签？"
          ]
        },
        {
          "id": "pretest",
          "track": "roleA",
          "label": "把送电前检查做全",
          "summary": "愿意测绝缘、接地与保护整定，记录仪表编号与数值。",
          "interviewQuestions": [
            "送电前检查表有哪些必填项？"
          ]
        },
        {
          "id": "segment",
          "track": "roleB",
          "label": "把区段与芯序对上",
          "summary": "愿意按工单核两端标识与芯序，前置段报告单独归档。",
          "interviewQuestions": [
            "跨段工单怎么拆分与交接？"
          ]
        },
        {
          "id": "linktest",
          "track": "roleB",
          "label": "把没测的写成没测",
          "summary": "愿意逐芯记录测试值，未测与不合格都不隐藏。",
          "interviewQuestions": [
            "测试记录保存多久？谁抽查？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的作业条件",
      "conditionsOptions": [
        {
          "id": "outage",
          "track": "roleA",
          "label": "按停电窗口干活",
          "summary": "能接受夜间或周末停电作业，收尾期连续加班。",
          "interviewQuestions": [
            "停电窗口一般提前几天通知？"
          ]
        },
        {
          "id": "site",
          "track": "roleA",
          "label": "工地与设备间环境",
          "summary": "能接受粉尘、噪声与狭小空间，按作业票进出。",
          "interviewQuestions": [
            "作业票与监护怎么安排？"
          ]
        },
        {
          "id": "outdoor",
          "track": "roleB",
          "label": "户外与登高",
          "summary": "能接受杆上与架空作业，按天气调整工期。",
          "interviewQuestions": [
            "登高作业的防护与搭档怎么配？"
          ]
        },
        {
          "id": "reschedule",
          "track": "roleB",
          "label": "用户改约与空跑",
          "summary": "能接受上门被改约、跨区跑空，仍按工单留痕。",
          "interviewQuestions": [
            "改约与返工怎么计算工时？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次“图纸与现场不一致”的经历问：谁发现、谁决定停、最后怎么留记录？"
      ],
      "crossTrackNote": "拿同一处机房的一张配电交底和一张线路工单。若你愿意核对设备标识、等设施人员书面放行，偏配电；若你更愿意追查上游与下游区段的缺证、补客户签收，偏线路。再查相应等候和夜间改约是否计酬。",
      "offlinePrintHint": "打印后在空白处写下你所在城市最常见的停电时段，面谈时对照对方的排班。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面核对：两处编号，三个比例",
      "summary": "选配电或线路一轨，按本轨题面复算，写一份交件。另写另一轨还缺什么、交谁验收或签收。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "北京交通大学雄安校区信息化基础设施招标",
          "href": "https://ggzyfw.beijing.gov.cn/xtggxazbgg/20260820/5677304.html",
          "note": "第 2.2–2.3 节可见同一项目的配电与通信工作范围，练习工单和数值另设。"
        },
        {
          "label": "上海长宁｜景观照明工程验收",
          "href": "https://www.shcn.gov.cn/col7559/20221129/1226510.html",
          "note": "第 10.2、10.7–10.8 节用于核对景观照明工程的自检与验收分工。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "配电轨 · 版本与负载核对",
        "instruction": "写三行：① 图纸与标签不一致时先做什么；② 负载率（26/32）；③ 24 个回路已验收占比（6/24）。 另写两轨各由谁复核及签收状态。"
      },
      "taskB": {
        "title": "通信轨 · 区段与芯数核对",
        "instruction": "写三行：① 报告区段与工单不一致时先补什么；② 芯数覆盖率（10/12）；③ 签收栏空白时记录怎么写。 另写两轨各由谁复核及签收状态。"
      },
      "rubricTitle": "自查：两个比例加一条边界",
      "rubricHeading": "每轨三项：两条共用加本轨一条",
      "rubricPassRule": "两条共用项与所选一轨那条都成立才算完成；数字与题面不符即退回。",
      "rubricItems": [
        "共用｜分别保留两轨未决状态，写清相应复核权限。",
        "共用二｜两份回执分别签字，一份不能替代另一份。",
        "配电轨｜负载率 26/32 = 81.25%，已验收 6/24 = 25%。",
        "通信轨｜覆盖率 10/12 ≈ 83.3%，未测两芯标“未测”。"
      ],
      "sampleAnswerALabel": "配电轨样答：",
      "sampleAnswerA": "第 3 版 C2 与现场 C3 不符，暂缓出具配电验收记录，交设施验收人。负载 26/32 = 81.25%，已验收 6/24 = 25%。B 段待测，线路审核员复核线路回执，用户尚未签收。两轨回执分签。",
      "sampleAnswerBLabel": "通信轨样答：",
      "sampleAnswerB": "A 段覆盖率 10/12 ≈ 83.3%，余下两芯标未测。工单要 B 段，另列待测，由线路审核员复核；用户尚未签收。C2/C3 冲突交设施验收人，配电回执暂缓。两轨回执分签。",
      "factSummary": "配电侧。 设备间改造，批准图纸第 3 版标 C2，现场标签写 C3；该回路额定 32 A，实测负载 26 A；全楼 24 个回路6 个有签核通过的验收记录。\n\n通信侧。 当前工单要求 B 段，随工报告写 A 段；光缆 12 芯已测 10 芯；用户签收栏空白。规则：配电侧图纸与标签不一致时不得出验收记录；通信侧报告区段与工单不一致时须补测并标未测。\n\n十芯已测与两芯未测都记在 A 段，B 段状态待核。配电冲突由设施验收人复核；线路回执由线路审核员复核，用户另签收。两份回执分别签署，纸面记录不授权现场作业。"
    },
    "tools": {
      "title": "先分清你要交的是回路证据还是区段证据",
      "summary": "一个签字保的是送电，一个签字保的是工单闭合。四个入口按你手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "配电与线路的签字分界",
          "description": "把签字权、记录对象与出错后果并排看。",
          "purposeHint": "两份招聘都写“负责现场安装”，看不出谁签验收时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "进场前的核对页",
          "description": "把图纸版次、工单区段与签字人写成面谈能问的几条。",
          "purposeHint": "准备面试施工或代维岗位，怕问不清权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "现场与规程偏好自评",
          "description": "看你是更愿意照图施工，还是更愿意逐段排查。",
          "purposeHint": "两个方向都沾边，想先确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "待命与户外适应测试",
          "description": "梳理你对夜班停电、登高与上门改约的接受度。",
          "purposeHint": "想进施工或通信维护，但不确定受不受得了节奏时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "电工",
          "href": "/zh/career/jobs/electricians"
        },
        {
          "label": "电信线路安装与维修人员",
          "href": "/zh/career/jobs/telecommunications-line-installers-and-repairers"
        }
      ]
    },
    "faqs": [
      {
        "id": "fiber-clears",
        "question": "光纤测通了，能说明配电也已验收吗？",
        "answer": "光纤测试只能证明报告列明区段的通信指标。配电包另核回路编号、检查记录和保护证据。作为分工示例，上海长宁公开的景观照明技术规范区分施工单位自检与建设单位组织验收。通信工程另核适用规范。具体签字以该项目合同与授权为准，缺哪项补哪项。"
      },
      {
        "id": "same-code",
        "question": "两岗兴趣接近，能不能直接互换？",
        "answer": "代码相同只说明活动偏好接近：都偏向现场器具与按规程执行。互换要看的不是代码，而是授权与资格——送电验收与链路测试结论分别归不同岗位签，持证范围也不同。想换方向，先从对方岗位的辅助工作做起更稳。"
      },
      {
        "id": "entry",
        "question": "入行要准备什么？",
        "answer": "先确认实际作业范围。低压作业按应急管理部门目录核相应电工证，有效高压电工证可从事目录内的低压作业；房屋建筑、市政工程施工岗位另核住建部门对施工特种作业的要求。线路岗位检查雇主要求，涉登高或有限空间时另查该任务需要的资格及培训。练习可用有授权的实训验收单，证明知道各栏由谁填写。"
      },
      {
        "id": "pay",
        "question": "两岗的收入怎么比？",
        "answer": "国内公开工资表不能直接比较这两个岗位。国家统计局 2025 年的 79,161 元是规模以上建筑企业就业人员年均工资，248,752 元是城镇非私营单位信息传输、软件和信息技术服务业年均工资。调查总体和行业都不同，不能用两个数算岗位差额。\n\n先分清是配电岗、电信线路岗，还是另一种线路工作，再谈同城同级待遇。把底薪、值班或出勤补贴、加班及差旅报销各列一项。配电看独立核对图纸与验收资料是否纳入定级；线路看能否独立交维护记录、查错和复核。只搬料、录工单却没有配合验收或跟师傅查错的机会，就要弄清何时能承担下一阶段工作。用担保月薪乘书面发薪月数，再按同一排班情境核加班、交通和工具费；行业统计不能替代这张账。"
      },
      {
        "id": "outage",
        "question": "停电窗口由谁定？新人能不能拒绝不安全的安排？",
        "answer": "停电窗口以该项目的书面许可及设施管理方的排程为准。涉及供电侧时，另核适用的报批权限。《安全生产法》第五十四条规定，从业人员有权拒绝违章指挥和强令冒险作业。第五十五条规定，直接危及人身安全的紧急情况下，有权停止作业，或者在采取可能的应急措施后撤离。面谈时请雇主确认许可与回报责任。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能接哪些活？",
        "answer": "AI 可以汇总获准使用的图纸版次、现场标签和分段报障。工具可按交件区分：回路侧看万用表等电工仪表对应的测试记录，光缆侧看光损耗测试记录。仪表记录由有资格或授权的人员审核。送电由电气岗位按适用职责和书面许可处理，线段是否符合验收条件则看测试报告、合同授权和指定验收人。系统生成的异常清单仍由相应人员拿原图与工单核对。"
      },
      {
        "id": "switch",
        "question": "从线路转电工，要补什么？",
        "answer": "要补三块：图纸与回路的读法、绝缘与接地测试的取值、以及施工现场的作业票与监护流程。能带走的是对现场条件的熟悉和对工单闭环的纪律。反过来转线路，要补光缆接续工艺与测试仪表，还要适应按段派工及预约变更的记录要求。"
      }
    ],
    "sourceGroups": [
      {
        "id": "instrument-records",
        "title": "仪表记录出处",
        "links": [
          {
            "label": "FOA｜光纤验收交件",
            "href": "https://www.thefoa.org/tech/ref/install/deliverables.html",
            "note": "说明光损耗记录和故障诊断记录范围，作为技术交件参考。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年规模以上企业分行业年平均工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "分别看表 7 规模以上企业与表 2、5 城镇非私营、私营单位。两种总体不用于直接相减。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜47-2111.00",
            "href": "https://www.onetonline.org/link/details/47-2111.00",
            "note": "美国电工任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜49-9052.00",
            "href": "https://www.onetonline.org/link/details/49-9052.00",
            "note": "美国电信线路安装与维修人员任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：两岗均为 RC。"
          }
        ]
      },
      {
        "id": "safety",
        "title": "作业资格与安全规程",
        "links": [
          {
            "label": "应急管理部《特种作业目录》",
            "href": "https://www.mem.gov.cn/gk/zfxxgkpt/fdzdgknr/202605/W020260526532904903760.pdf",
            "note": "按实际作业与电压等级核对是否属目录范围。"
          },
          {
            "label": "应急管理部第 19 号令",
            "href": "https://www.mem.gov.cn/gk/zfxxgkpt/fdzdgknr/202512/t20251219_589179.shtml",
            "note": "培训、考核与免培条件的条文位置，落稿前回原文核对条次。"
          },
          {
            "label": "住建部建筑施工特种作业人员管理规定",
            "href": "https://www.mohurd.gov.cn/gongkai/zhengce/gzk/art/2025/art_f3913c15c84e4bbc8d4fb21af3370fb8.html",
            "note": "房屋市政工程施工现场的作业人员范围与考核要求。"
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
            "note": "2025 年 5 月全国估计，含中位数与分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "美国 2025–2035 年的就业变化与每年空缺估计。"
          }
        ]
      },
      {
        "id": "cn-cabling-acceptance",
        "title": "建筑综合布线交付文件",
        "links": [
          {
            "label": "广东省通信管理局｜GB/T 50312-2016",
            "href": "https://gdca.miit.gov.cn/cms_files/filemanager/1702071902/attach/20224/951b4c2ea5a345e08fabf4f5153f7803.pdf",
            "note": "见总则、工程验收及第 1.0.2 条说明的验收文档范围。建筑综合布线规范不代表所有电信外线。"
          }
        ]
      },
      {
        "id": "cn-handover-local-project",
        "title": "电气与通信工程的分項交付",
        "links": [
          {
            "label": "北京交通大学雄安校区项目招标公告",
            "href": "https://ggzyfw.beijing.gov.cn/xtggxazbgg/20260820/5677304.html",
            "note": "第 2.2–2.3 项用于核对该项目的电气、通信工作范围，是单一项目。"
          },
          {
            "label": "上海长宁区公开的景观照明技术规范",
            "href": "https://www.shcn.gov.cn/col7559/20221129/1226510.html",
            "note": "第 10.2、10.7–10.8 节给出景观照明施工记录与建设单位验收的分工例。"
          },
          {
            "label": "昌宁县人社局｜中国电信装维招聘公告",
            "href": "https://www.yncn.gov.cn/info/4295/8865410.htm",
            "note": "2023 年昌宁具名岗位，公告分列装维待遇、资质与实习安排。"
          },
          {
            "label": "东城人社｜智家工程师招聘岗位",
            "href": "https://www.bjdch.gov.cn/zwgk/zdlygk/wgjyzdly/jycy/202512/t20251216_4345598.html",
            "note": "查看岗位 2 的 FTTH、开通、光缆维护与营销要求。此属一家雇主的复合岗。"
          },
          {
            "label": "海安市滨海新区｜企业招聘信息表",
            "href": "https://www.haian.gov.cn/hasbhxq/ygbz/content/3686387d-43ef-48f0-ab7e-cc09aeab407d.html",
            "note": "第 58 项为电信装维具名招聘，区分公告底薪、总区间与激励。"
          }
        ]
      },
      {
        "id": "cn-electrical-exact-credential",
        "title": "特种作业资格原文",
        "links": [
          {
            "label": "应急管理部｜2026 年特种作业目录说明",
            "href": "https://www.mem.gov.cn/xw/yjglbgzdt/202605/t20260526_605077.shtml",
            "note": "核对高压证覆盖低压以及本职作业涉及高处时的适用条件。"
          }
        ]
      },
      {
        "id": "stop-work-rights",
        "title": "《安全生产法》第五十四、五十五条",
        "links": [
          {
            "label": "《安全生产法》第五十四、五十五条",
            "href": "https://www.mem.gov.cn/fw/flfgbz/fg/202107/t20210716_416558.shtml",
            "note": "核对拒绝违章指挥、强令冒险及紧急停止作业的条件。"
          }
        ]
      },
      {
        "id": "primary-work-and-training",
        "title": "大陸電工作業資格與能力原件",
        "links": [
          {
            "label": "人社部电力电气设备安装工职业标准",
            "href": "https://www.mohrss.gov.cn/xxgk2020/fdzdgknr/rcrs_4225/jnrc/202402/W020240201347751525496.pdf",
            "note": "邻近岗位能力标准。用于现场用工核对，不代替法定作业证及项目验收授权。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "electricians-vs-telecommunications-line-installers-and-repairers",
    "locale": "en",
    "title": "Electricians vs. Telecommunications Line Installers: The Drawing Says C2, the Panel Says C3, and the Fiber Report Covers the Wrong Segment",
    "shortTitle": "Electrician vs. line installer",
    "description": "One role proves a circuit is safe to energize; the other proves a cable segment is tested and the work order is closed. This comparison separates drawing revisions, segment numbers and sign-off authority, with a desk exercise on load ratio and strand coverage.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "An electrician delivers records showing the circuit identifier, drawing revision and completed inspection evidence. A telecommunications line installer delivers a segment test package that matches the work order and accounts for the strands. In a shared equipment room, the construction contract and inspection rules identify who signs each package. A passing record on one side does not fill a gap on the other.",
      "roleA": {
        "badgeTitle": "Electrician",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Posted as electrician, maintenance electrician, electrical installer, or building trades electrician. Where a posting adds plumbing to the title, ask whether the electrical scope is the whole job.",
        "keywords": "circuit identification, drawing revision, insulation testing, energization check"
      },
      "roleB": {
        "badgeTitle": "Line installer",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Posted as line installer, premises technician, fiber splicer, cable maintenance technician, or network field technician. Premises work and outside-plant work run on different dispatch systems.",
        "keywords": "work order segment, fiber splicing, link testing, customer sign-off"
      },
      "interviewBoundaryTitle": "Three questions before you accept the badge",
      "interviewBoundaryQuestions": [
        "Which drawing revision governs this work, and who issues a field correction when a label is wrong?",
        "Which segment does the work order cover, and can a prior segment's test report be reused for it?",
        "Who signs acceptance, and what happens when that person is not on site?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RC and RC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One equipment room, two acceptance trails that never merge",
      "summary": "The power side checks circuits against a drawing revision. The telecom side checks a segment against a work order. Each produces its own record, and they meet only where the facilities lead decides which receipt to file.",
      "ariaLabel": "Division of work between electrical acceptance and telecom segment closeout",
      "leftZoneTitle": "Power side",
      "leftSteps": [
        {
          "title": "Confirm the revision",
          "detail": "Match the approved revision and any field change against circuit numbers, ratings and panel labels"
        },
        {
          "title": "Install and identify",
          "detail": "Wire to the drawing, label every conductor and leave photographic evidence of concealed work"
        },
        {
          "title": "Test before energizing",
          "detail": "Insulation, grounding and protective settings have to be measured by a licensed electrician to code, with instrument identifiers logged, before an energization request is possible; this page covers who answers for that record, not how to take the measurements"
        }
      ],
      "centerZoneTitle": "Same room, same construction schedule",
      "upperBridge": {
        "title": "Site interface",
        "line1": "Outage window and work permit",
        "line2": "Cable tray, sleeve and ground bar handover"
      },
      "lowerBridge": {
        "title": "Acceptance handover",
        "line1": "Circuit acceptance and energization log",
        "line2": "Segment test and customer sign-off"
      },
      "rightZoneTitle": "Telecom side",
      "rightSteps": [
        {
          "title": "Read the order",
          "detail": "Confirm the segment, strand count and both endpoint identifiers, and file any prior-segment report separately"
        },
        {
          "title": "Install and splice",
          "detail": "Follow the route, secure closures and slack to standard, and leave test margin on every strand"
        },
        {
          "title": "Test and close",
          "detail": "Measure loss and continuity strand by strand, mark anything untested as untested, then obtain sign-off"
        }
      ]
    },
    "matrix": {
      "title": "Both work with tools in the same room; the signature is not the same",
      "summary": "Seven dimensions: signature authority, record object, deliverable, cost of error, rhythm, entry route and the step most likely to overreach. The first five show by default.",
      "roleAColumn": "Electrician",
      "roleBColumn": "Line installer",
      "expandButtonLabel": "Show 2 more: Entry route and checks, Where people overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "signature",
          "dimension": "Who signs the record",
          "roleA": "Prepare the circuit record for the contract’s designated acceptance authority.",
          "roleB": "Submit tested segments to the assigned communications reviewer. A signed customer receipt records service delivery.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "What the record tracks",
          "roleA": "Approved revision, field change, circuit labels, measured insulation and grounding values, energization request.",
          "roleB": "Order number and segment, strand sequence, splice record, per-strand measurements, sign-off time.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What gets handed over",
          "roleA": "An acceptance package traceable to one circuit, with a documented basis for every change.",
          "roleB": "A closed work order traceable to one segment, with untested and failed items still visible on it.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "Cost of a mistake",
          "roleA": "A mislabeled or untested circuit means a wrong energization or a tripped protective device, and rework needs another outage.",
          "roleB": "A misrecorded segment sends the next technician to the wrong span, and the customer calls back.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and setting",
          "roleA": "Work follows the construction schedule. Outages land at night or on weekends, and closeout runs long.",
          "roleB": "Dispatch-driven. Indoor installs alternate with outdoor spans, and weather reschedules the day.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "Entry route and checks",
          "roleA": "Texas TDLR publishes the electrician licensing routes. For covered work in California, DIR handles individual electrician certification, while CSLB issues contractor licenses. Confirm the work scope and employer classification.",
          "roleB": "Check the contractor and individual rules for the specific assignment. California’s low-voltage C-7 classification has a limited scope. Washington requires a licensed telecommunications contractor and a certified administrator under that program.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Where people overreach",
          "roleA": "Relabeling a circuit in the field without a revision and signing against the old drawing.",
          "roleB": "Attaching the previous segment's report to this order and reporting complete before the customer signs.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Rev 3 says C2, the panel says C3, and the order wants segment B while the report covers A",
      "summary": "Paper setting: a tenant fit-out is closing out. Six of 24 circuits have acceptance records. On the telecom side, 10 of 12 strands are tested and the customer signature line is empty.",
      "triggerLabel": "Two records, each mismatched to its own basis: ",
      "triggerBody": "Power: approved revision 3 lists circuit C2, the field label reads C3, the breaker is rated 32 A and the measured load is 26 A. Telecom: the open order covers segment B, the field report covers segment A, and two of twelve strands were never tested.",
      "triggerCaveat": "Circuit numbers, current readings, strand counts and drawing revisions are paper values for practicing sequence and filing. They describe no real project.",
      "rows": [
        {
          "stage": "Establish which basis governs",
          "roleLabel": "Electrician",
          "tone": "roleA",
          "verifiedFacts": "Revision 3 lists C2; the field label reads C3; 32 A breaker with 26 A measured, a load ratio of 26/32 = 81.25%.",
          "openGaps": "No field change order is filed, so C3 could be a typo or an approved relabel.",
          "actionAndApproval": "Hold the energization check and ask the facilities lead for a drawing review. No acceptance record until the label is corrected with a filed change."
        },
        {
          "stage": "Establish what the order covers",
          "roleLabel": "Line installer",
          "tone": "roleB",
          "verifiedFacts": "Order covers segment B; the report covers segment A; 10 of 12 strands tested, coverage 10/12 ≈ 83.3%.",
          "openGaps": "Whether any part of the segment A report can be reused is the line lead's call; the report states no reuse conditions.",
          "actionAndApproval": "Keep the two strands on A marked untested. Hold B pending a matching report and the telecom reviewer’s signature."
        },
        {
          "stage": "File both receipts",
          "roleLabel": "Facilities review (simulated)",
          "tone": "roleA",
          "verifiedFacts": "Six of 24 circuits carry acceptance records, 6/24 = 25%; the telecom signature line is blank.",
          "openGaps": "No acceptance schedule exists for the remaining 18 circuits, and no reschedule time is recorded for the customer.",
          "actionAndApproval": "File and sign each receipt on its own track. A complete package on one side cannot close the other; open items go to a punch list with review dates."
        }
      ],
      "recoveryAcceptanceTitle": "When this handover would hold up",
      "recoveryAcceptanceCriteria": "The revision matches the field label; untested strands and unaccepted circuits both appear on the record; each receipt carries its own signature; every open item has a review date. All four must be true.",
      "defenseLayerNote": "The line between these jobs is not who understands electricity better. It is which object each record speaks for: one says this circuit may be energized, the other says this span is tested and the order is closed."
    },
    "payAndCerts": {
      "title": "Pay: two occupations, two published scopes, one gap that is not a raise",
      "summary": "Federal data publishes both titles separately, but the line-installer side also carries a combined communications-technician industry table that must never be used as a title figure.",
      "salaryHeading": "Whose number is it",
      "salaryBody": "The national median is $11,140 higher for telecommunications line work, but at the 90th percentile electricians are $4,830 higher. Both comparisons use May 2025 OEWS employee wages, which exclude overtime premiums and employer-paid benefits. May 2025 OEWS puts electricians at a median of $63,190 a year, with $42,640 at the 10th percentile, $49,430 at the 25th, $83,940 at the 75th and $108,510 at the 90th; the separate BLS projections series places the 2025 baseline at about 821,000 jobs, with projected growth of 9.2% over 2025–2035 with about 72,700 openings a year. Telecommunications line installers and repairers sit at a $74,330 median, $45,310 at the 10th percentile, $54,310 at the 25th, $95,850 at the 75th and $103,680 at the 90th, on 97,720 jobs in the May 2025 survey. Projected change for that title is −3.4% with about 8,000 openings a year, including openings to replace departing workers. A shrinking projection is not a layoff schedule, and a growing one does not guarantee a slot in a given metro.\n\nThe May 2025 national occupation medians are $11,140 apart. Compare actual duties, licensing and the job site separately. For applicable electrical work, some states require an individual credential. Telecom arrangements can instead involve a contractor license and an assigned administrator. Both job settings depend on the employer’s contract and the project.\n\nOne scope trap sits in the industry tables. For all three telecommunications technician occupations combined, BLS reports May 2025 annual medians of $75,680 in telecommunications, $61,390 in professional, scientific and technical services, and $58,360 among specialty trade contractors. Treat these industry-group medians as context when reading a posting. To estimate pay for line work, use the separate occupation row or the written offer. For an entry-year budget, compare the employer-paid hours during an electrical apprenticeship with the written terms of a telecommunications apprenticeship or trainee offer. The Labor Department lists fiber-optic work among telecommunications apprenticeship routes. Put the starting wage step, classroom hours, travel, fees and any reimbursement in separate columns. Ask what has to happen before the first raise and exclude any hoped-for premiums from guaranteed cash.",
      "certs": [
        {
          "name": "Electrician licensing, by state and locality",
          "officialScope": "Review the rules for the individual and the employer in the intended location. Texas publishes a state electrician licensing route. California separates DIR electrician certification and CSLB contractor licensing. Check the work class and determining authority in each location.",
          "workplaceBoundary": "A state credential covers eligibility to carry out the specified work. Check who may accept the job under the contract, the inspection authority where applicable, and the apprentice’s supervision separately.",
          "verificationTips": "Ask which state license the crew holds, whether the posting requires a master to pull permits, and how many apprenticeship hours count toward the exam.",
          "officialLinks": [
            {
              "label": "Texas TDLR Journeyman Electrician License",
              "href": "https://www.tdlr.texas.gov/ELECTRICIANS/apply/individuals/journeyman-electrician.htm",
              "note": "The state lists experience, examination and application requirements for the individual journey-level license."
            }
          ]
        },
        {
          "name": "Check state contractor scope and the employer’s sign-off",
          "officialScope": "California C-7 covers contractor work on energy-limited communications systems up to 91 volts, with low-voltage fire alarms excluded. Washington licenses telecommunications contractors and requires a certified administrator for the contractor; it does not require individual certification for telecommunications installers under that program.",
          "workplaceBoundary": "Check business licensing, individual eligibility and the project’s record-signing authority separately. Ask the employer to show the permitted work scope and the acceptance form.",
          "verificationTips": "Ask whether the role is premises or outside plant, which climbing and vault procedures are taught, and who signs the test result.",
          "officialLinks": [
            {
              "label": "California CSLB C-7 classification",
              "href": "https://cslb.ca.gov/about_us/library/licensing_classifications/Licensing_Classifications_Detail.aspx?Class=C-7"
            },
            {
              "label": "Washington L&I telecommunications contractor licensing",
              "href": "https://lni.wa.gov/licensing-permits/electrical/electrical-licensing-exams-education/telecommunications-contractor"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four things to pin down in the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Scope",
          "question": "Is this electrical only, or does the title also cover plumbing, low voltage or HVAC controls?"
        },
        {
          "label": "Signature",
          "question": "Who signs acceptance and energization, and which line of the form would I sign?"
        },
        {
          "label": "Dispatch",
          "question": "Which system issues work orders, and who coordinates when a job spans two segments?"
        },
        {
          "label": "On-call",
          "question": "How are outage windows and storm call-outs scheduled, and how is night work paid?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns to tick: the craft you want, and the conditions you can carry",
      "summary": "Skills and conditions are scored separately. Owning a circuit means being reviewed; owning a segment means being rescheduled.",
      "skillsHeading": "Craft I want to build",
      "skillsOptions": [
        {
          "id": "revision",
          "track": "roleA",
          "label": "Control the drawing revision",
          "summary": "Willing to check identifiers and ratings against each revision and trace every change to a filed order.",
          "interviewQuestions": [
            "Who has authority to relabel a circuit in the field?"
          ]
        },
        {
          "id": "energize",
          "track": "roleA",
          "label": "Complete the pre-energization set",
          "summary": "Willing to measure insulation, grounding and protective settings and log the instrument used.",
          "interviewQuestions": [
            "Which tests are mandatory before the utility energizes?"
          ]
        },
        {
          "id": "segment",
          "track": "roleB",
          "label": "Keep segment and strand aligned",
          "summary": "Willing to match both endpoints and the strand sequence to the order, filing earlier reports separately.",
          "interviewQuestions": [
            "How are multi-segment orders split between crews?"
          ]
        },
        {
          "id": "untested",
          "track": "roleB",
          "label": "Write untested as untested",
          "summary": "Willing to record every strand, including the ones that fail or were never reached.",
          "interviewQuestions": [
            "How long are test records retained, and who audits them?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can live with",
      "conditionsOptions": [
        {
          "id": "outage",
          "track": "roleA",
          "label": "Outage-window work",
          "summary": "Accepts night and weekend outages with long closeout stretches before turnover.",
          "interviewQuestions": [
            "How much notice do outages usually get?"
          ]
        },
        {
          "id": "site",
          "track": "roleA",
          "label": "Active construction sites",
          "summary": "Accepts dust, noise and tight spaces under a permit system.",
          "interviewQuestions": [
            "Who issues permits, and is a standby person required?"
          ]
        },
        {
          "id": "outdoor",
          "track": "roleB",
          "label": "Poles, ladders and weather",
          "summary": "Accepts aerial and outdoor work with schedules that move when weather does.",
          "interviewQuestions": [
            "How are climbing partners and fall protection assigned?"
          ]
        },
        {
          "id": "reschedule",
          "track": "roleB",
          "label": "Reschedules and dry runs",
          "summary": "Accepts customer no-shows and cross-town travel while still documenting each visit.",
          "interviewQuestions": [
            "How are repeat visits and travel time credited?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask for one case where the drawing and the field disagreed: who caught it, who stopped work, and what got filed?"
      ],
      "crossTrackNote": "Ask each crew for its last delayed ticket. Compare waiting for the facilities owner to accept a circuit with arranging a return visit for an incomplete span. Choose only after you know which travel, standby and repeat visits are paid.",
      "offlinePrintHint": "Print it and note the usual outage hours in your area, then compare them with the schedule you are offered."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute desk check: two identifiers, three ratios",
      "summary": "Choose the electrical or telecommunications track. Calculate the measures for your track, then state what is pending and who accepts the handoff on the other track.",
      "publicLinksHeading": "Public sources to check against: ",
      "publicLinks": [
        {
          "label": "VA electrical commissioning specification",
          "href": "https://nibs-s3-wbdg3-production.s3.us-east-1.amazonaws.com/FFC/VA/VAASC/VA%2026%2008%2000.pdf",
          "note": "Sections 1.6 and 3.1–3.2 describe documentation and inspection requirements for this specification. Exercise names and values are simulated."
        },
        {
          "label": "Fiber Optic Association installation deliverables",
          "href": "https://www.thefoa.org/tech/ref/install/deliverables.html",
          "note": "Compare the separate link test documentation and turnover package."
        }
      ],
      "factSummaryHeading": "Exercise material (paper setting): ",
      "taskA": {
        "title": "Power track: revision and load check",
        "instruction": "Three lines: (1) what you do first when the drawing and the label disagree; (2) the load ratio for 26 A on a 32 A breaker; (3) the share of circuits with acceptance records, 6 of 24. Name the reviewer and signature status on both tracks."
      },
      "taskB": {
        "title": "Telecom track: segment and strand check",
        "instruction": "Three lines: (1) which segment still needs a matching test record; (2) strand coverage for 10 of 12; (3) how the record reads while the customer line is unsigned. Name the reviewer and signature status on both tracks."
      },
      "rubricTitle": "Self-check: two ratios and one boundary",
      "rubricHeading": "Three items per track: two shared plus your own",
      "rubricPassRule": "Both shared items and the item for your chosen track must hold. Any figure that contradicts the material sends it back.",
      "rubricItems": [
        "Shared: separate the two decisions and identify the relevant authorization or review boundary.",
        "Shared two | The two receipts are signed separately and neither closes the other.",
        "Power track | 26/32 = 81.25% load, and 6/24 = 25% of circuits accepted.",
        "Telecom track | 10/12 ≈ 83.3% coverage, with the two remaining strands marked untested."
      ],
      "sampleAnswerALabel": "Power track response: ",
      "sampleAnswerA": "Hold circuit acceptance: revision 3 says C2, the panel says C3. Facilities reviews. Load is 26/32 = 81.25%; accepted circuits are 6/24 = 25%. B is pending for the telecom reviewer. Customer acceptance is unsigned. Keep both signatures separate.",
      "sampleAnswerBLabel": "Telecom track response: ",
      "sampleAnswerB": "Coverage for A is 10/12 ≈ 83.3%, with two strands untested. Keep B pending with the telecom reviewer until the B test record is available; customer acceptance is unsigned. Send the C2/C3 mismatch to facilities and hold circuit acceptance. Both receipts require separate signatures.",
      "factSummary": "Power side. Approved revision 3 lists C2; the panel label reads C3. The breaker is 32 A and the measured load is 26 A. Six of 24 circuits have signed records showing acceptance.\n\nTelecom side. The open order covers segment B; the field report covers segment A; 10 of 12 strands are tested; the customer line is unsigned. Rules: a mismatched identifier blocks the acceptance record; a mismatched segment requires a matching test record before acceptance, and untested strands stay marked untested.\n\nAll twelve strands belong to A; B is pending. Facilities reviews the circuit; the telecom reviewer signs the segment record. The customer signs acceptance separately. Neither receipt authorizes field work."
    },
    "tools": {
      "title": "Decide whether you owe a circuit record or a segment record",
      "summary": "One signature keeps a circuit dark until it is proven; the other keeps an order open until it is closed. Pick the entry that matches your material.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Where the two signatures split",
          "description": "Set authority, record object and cost of error side by side.",
          "purposeHint": "Both postings say site installation and neither says who signs.",
          "ctaLabel": "Compare both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Pre-site verification sheet",
          "description": "Turn revision control, segment scope and sign-off into questions.",
          "purposeHint": "You are interviewing with a contractor or a network operator and cannot tell where authority stops.",
          "ctaLabel": "Open the sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Site-and-procedure preference scan",
          "description": "See whether you would rather build to a drawing or trace a fault span by span.",
          "purposeHint": "Both trades appeal to you and you want evidence before choosing.",
          "ctaLabel": "Take the scan",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "On-call and outdoor readiness",
          "description": "Assess how you handle night outages, climbing and repeated reschedules.",
          "purposeHint": "You want into field work but are unsure about the hours.",
          "ctaLabel": "View your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Role profiles",
      "profileLinks": [
        {
          "label": "Electricians",
          "href": "/en/career/jobs/electricians"
        },
        {
          "label": "Telecommunications line installers and repairers",
          "href": "/en/career/jobs/telecommunications-line-installers-and-repairers"
        }
      ]
    },
    "faqs": [
      {
        "id": "fiber-proves",
        "question": "If the fiber passes, is the electrical work accepted?",
        "answer": "A passing fiber report is evidence for the communications link. Check the electrical package separately and have the person authorized for acceptance under that contract or inspection regime decide whether it is complete. A worker’s electrical safety role does not itself assign contractual acceptance."
      },
      {
        "id": "same-code",
        "question": "Both roles show RC. Does that make them interchangeable?",
        "answer": "The shared code only says both attract people who like tools, site conditions and procedure. The deliverables differ: the electrical track supplies circuit inspection evidence and the telecom track supplies a segment test record. Who may approve energization or accept a segment is defined separately by applicable rules and the project’s written authorization. Moving across means starting on the other trade's helper tasks under supervision, not swapping titles."
      },
      {
        "id": "entry",
        "question": "What do employers actually check at entry?",
        "answer": "Electrical apprenticeships are one entry route. Check the state or local licensing rules for the particular work, including whether the trainee must be registered and who must supervise it. Telecommunications employers set training requirements for the job. Safety qualifications depend on assigned duties. To show what you can document, present a mock circuit inspection record or a segment test summary with a clear review trail."
      },
      {
        "id": "pay-gap",
        "question": "The line installer median is higher. Should I follow the number?",
        "answer": "May 2025 national OEWS employee medians are $63,190 for electricians and $74,330 for telecommunications line installers, a $11,140 gap. At the 90th percentile the order reverses, $108,510 versus $103,680. Use both points when reading an offer.\n\nUse the national medians as a market reference, then price the job terms separately. Start with the base rate and guaranteed hours, then list overtime, callout guarantees, paid travel and any documented allowances. Ask how the electrical employer credits apprentice progression or independent sign-off and how the line employer credits documented testing and restoration responsibility. A title upgrade accompanied only by repetitive ticket entry or material staging offers little evidence of broader responsibility. Compare offers in the same metro and at the same level on annual guaranteed pay, paid training, travel and tool costs. Show overtime and allowances as scenarios using the written rates and expected hours."
      },
      {
        "id": "stop-work",
        "question": "Can a new hire refuse work without a permit or a verified de-energization?",
        "answer": "OSHA distinguishes flagging a safety concern to an employer from a legally protected refusal of dangerous work. The protection depends on the circumstances, including a genuine imminent danger, a reasonable risk of death or serious harm, insufficient time for ordinary enforcement and, when possible, an unresolved request to the employer. Ask the employer about its safety reporting and stop-work policy and use the official OSHA guidance to understand federal protections."
      },
      {
        "id": "ai",
        "question": "What can AI take over in these two jobs?",
        "answer": "AI can reconcile authorized drawings, labels and tickets. O*NET describes voltmeters and ohmmeters in circuit work. FOA separates span-loss records from OTDR troubleshooting traces. Ask which record each job submits and who can accept it. Electrical personnel follow the applicable authorization for energizing a circuit. The designated telecom reviewer uses the test record and the contract to decide whether the span meets acceptance requirements. A flagged mismatch goes back to the original drawing or work order."
      },
      {
        "id": "switch",
        "question": "What transfers if I move from line work to electrical?",
        "answer": "Drawing literacy, test discipline and comfort with outage windows transfer. What has to be added is circuit theory, insulation and grounding practice, and the permit routine of a construction site. The reverse move needs splicing craft and instrument work, plus tolerance for dispatch-driven days that reschedule without notice."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Task and context records",
        "links": [
          {
            "label": "O*NET OnLine | 47-2111.00",
            "href": "https://www.onetonline.org/link/details/47-2111.00",
            "note": "Task and context detail for electricians."
          },
          {
            "label": "O*NET OnLine | 49-9052.00",
            "href": "https://www.onetonline.org/link/details/49-9052.00",
            "note": "Task detail for telecommunications line installers and repairers."
          },
          {
            "label": "O*NET interest inventory data",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC source: both occupations carry RC."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection tables",
        "links": [
          {
            "label": "BLS OEWS national tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 estimates with median and percentile values by occupation."
          },
          {
            "label": "BLS projections table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 employment change and average annual openings."
          }
        ]
      },
      {
        "id": "licensing",
        "title": "Licensing and task credentials",
        "links": [
          {
            "label": "OSHA electrical safety standards",
            "href": "https://www.osha.gov/electrical",
            "note": "Employer duties for qualified and unqualified persons, plus lockout/tagout references."
          },
          {
            "label": "OSHA fall protection overview",
            "href": "https://www.osha.gov/fall-protection",
            "note": "Requirements that attach to pole, ladder and elevated line work."
          }
        ]
      },
      {
        "id": "employment-scope-rules",
        "title": "Individual certification and worker protection",
        "links": [
          {
            "label": "California DIR electrician certification FAQ",
            "href": "https://www.dir.ca.gov/dlse/ecu/ecu_faq.htm",
            "note": "Individual eligibility and role in relation to a C-10 contractor."
          },
          {
            "label": "OSHA workers’ right to refuse dangerous work",
            "href": "https://www.osha.gov/workers/right-to-refuse",
            "note": "Conditions on protected refusal under federal OSHA."
          }
        ]
      },
      {
        "id": "detailed-national-percentiles",
        "title": "May 2025 OEWS National Wage Percentiles",
        "links": [
          {
            "label": "Electricians national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/47-2111.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          },
          {
            "label": "Telecommunications line installation national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/49-9052.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          },
          {
            "label": "BLS telecommunications technicians, Pay",
            "href": "https://www.bls.gov/ooh/installation-maintenance-and-repair/telecommunications-equipment-installers-and-repairers-except-line-installers.htm",
            "note": "The Pay section places the three occupation medians and the combined occupation-group industry medians in separate tables."
          }
        ]
      },
      {
        "id": "us-electric-work-acceptance",
        "title": "Electrical safety and acceptance roles",
        "links": [
          {
            "label": "OSHA 29 CFR 1910.333",
            "href": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333",
            "note": "Distinguish the rule’s qualified-person duties from the project acceptance signature."
          },
          {
            "label": "U.S. Department of Labor: how apprenticeship works",
            "href": "https://www.apprenticeship.gov/help/how-apprenticeship-different-other-types-work-based-training-models",
            "note": "Registered apprenticeship combines employer-paid work and instruction."
          },
          {
            "label": "U.S. Department of Labor: telecommunications apprenticeships",
            "href": "https://www.apprenticeship.gov/apprenticeship-industries/telecommunications",
            "note": "See fiber optics and the Alaska telecommunications apprentice example."
          }
        ]
      }
    ]
  },
  {
    "pairId": "electricians-vs-telecommunications-line-installers-and-repairers",
    "locale": "zh-TW",
    "title": "電工 vs 電信線路裝修人員：圖說寫 C2，現場標 C3，光纖報告只到 A 段",
    "shortTitle": "電工 vs 電信線路裝修",
    "description": "同一間機房，一份紀錄要證明迴路可以送電，一份要證明區段測試完成且工單結案。本文比較圖說版次、工單區段、送電與簽收各由誰決定，並附一份算負載率與芯數覆蓋率的紙上核對練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "電工交付的是配電側的可用證據：迴路編號與核定圖說一致、絕緣與接地實測有紀錄，驗收由設施或專案的電氣負責人簽。電信線路裝修人員交付的是線路側的結案證據：工單區段、接續與鏈路測試、使用者或網管簽收，由線路負責人簽。兩個職務可以在同一間機房同一天施工，但一份工單完成，不能證明另一份驗收通過。",
      "roleA": {
        "badgeTitle": "電工",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "職缺上寫電工、水電師傅、電氣安裝人員、廠務電氣人員。廠務與住宅修繕把給排水一起併進「水電」時，要先問清楚電氣範圍佔多少。",
        "keywords": "迴路編號、圖說版次、絕緣測試、送電前檢查"
      },
      "roleB": {
        "badgeTitle": "電信線路裝修人員",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "職缺上寫線路裝修、寬頻裝機、光纜接續、線路維護、網路外勤。裝機偏使用者端，維護偏戶外段，派工系統與考核分開。",
        "keywords": "工單區段、光纜接續、鏈路測試、簽收紀錄"
      },
      "interviewBoundaryTitle": "進場前問清楚：哪一版圖說算數、工單涵蓋哪一段、誰簽驗收",
      "interviewBoundaryQuestions": [
        "這件工作以哪一版圖說或變更通知為準？現場改編號由誰簽認？",
        "工單涵蓋哪一段？前一段的測試報告能不能沿用到這一段？",
        "驗收紀錄由誰簽？簽核人不在場時可不可以代簽？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RC 與 RC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一間機房，兩條不能互相取代的驗收線",
      "summary": "配電側依圖說版次核迴路，通信側依工單區段核鏈路。兩條線各自出紀錄，最後在設施負責人收哪一份回執時交會。",
      "ariaLabel": "配電驗收與電信線路工單結案的分工與交接",
      "leftZoneTitle": "配電這一側",
      "leftSteps": [
        {
          "title": "核對版次",
          "detail": "確認核定版次與變更通知，把迴路編號、容量與現場標示逐項對齊"
        },
        {
          "title": "配線與標示",
          "detail": "依圖施工，盤內標示與圖說一致，隱蔽處留影像與查驗簽認"
        },
        {
          "title": "送電前檢查",
          "detail": "絕緣、接地與保護設定須由持證人員依規程測完、留下儀表編號，才具備申請送電的條件；本頁只講責任落點，不寫作業步驟"
        }
      ],
      "centerZoneTitle": "同一間機房、同一張施工進度表",
      "upperBridge": {
        "title": "施工介面",
        "line1": "停電時段與工作許可",
        "line2": "線槽穿孔與接地端子移交"
      },
      "lowerBridge": {
        "title": "驗收交接",
        "line1": "迴路驗收與送電紀錄",
        "line2": "區段測試與簽收紀錄"
      },
      "rightZoneTitle": "通信這一側",
      "rightSteps": [
        {
          "title": "讀工單與區段",
          "detail": "確認涵蓋路段、芯數與兩端標識，前段報告單獨歸檔"
        },
        {
          "title": "佈纜與接續",
          "detail": "依路由施工，接續盒與餘裕依規範固定，每芯留測試餘量"
        },
        {
          "title": "測試與結案",
          "detail": "逐芯測衰減與通斷，未測就寫未測，再交使用者或網管簽收"
        }
      ]
    },
    "matrix": {
      "title": "都在機房動手，簽的名不是同一件事",
      "summary": "依簽核權、紀錄對象、交付物、出錯後果、節奏、入行查核與越界點七項對照，前五項預設展開。\n\n中華電信 115 年遴選簡章在同一文件列出「電力空調維運管理」與「電信線路建設與維運」。前者負責受配電與備援電力等設備維運，後者是線路建設、測試及外勤。兩者都是該公司的工程師職階。想比較第一年工作，先問站房設備與外勤區段分別由誰交接，以及報到時的實際班別、外勤及測試要求。該簡章的學歷與遴選條件只適用這一雇主。",
      "roleAColumn": "電工",
      "roleBColumn": "電信線路裝修人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "signature",
          "dimension": "誰簽這份紀錄",
          "roleA": "設施或專案的電氣負責人簽驗收與送電紀錄；施工端提供證據，不自己核准自己。",
          "roleB": "線路負責人簽區段測試結果；使用者簽收只代表服務到場，不代表鏈路數值合格。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "核定版次圖說、變更通知、迴路標示、絕緣與接地實測值、送電申請。",
          "roleB": "工單號與區段、芯序、接續紀錄、逐芯測試值、簽收時間。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一份能追到特定迴路的驗收包，每處修改都有版次依據。",
          "roleB": "一份能追到特定區段的結案單，未測與不合格都留在單上。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "迴路錯標或漏測會導致誤送電、保護誤動，復工要再排一次停電。",
          "roleB": "區段錯記會讓下一次查修跑到別的段，使用者反覆報修。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "配電工作要和土建排程對齊。問清停電能否安排在日班、夜間或假日，以及收尾加班如何計算。",
          "roleB": "依派工出勤，室內裝機與戶外路段交替，天候不佳就改期。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "室內配線與工業配線等技術士職類、以及用電場所專任人員的電匠資格，按實際工作與電壓等級查核。",
          "roleB": "先查職缺列的到職訓練及現場指派條件。涉及登桿或局限空間時，另查適用的安全要求。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "現場改了標示卻不出變更通知，用舊圖說簽認。",
          "roleB": "拿前一段的測試報告頂這一段工單，簽收欄空白先報完工。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "圖說寫 C2、現場標 C3；工單要 B 段、報告卻是 A 段",
      "summary": "紙上情境：機房改建收尾。配電側 24 個迴路中 6 個有簽核通過紀錄；通信側 12 芯光纜測了 10 芯，簽收欄空白。",
      "triggerLabel": "兩份紀錄都對不上自己的依據：",
      "triggerBody": "配電：核定圖說第 3 版標 C2，現場標示寫 C3，該迴路額定 32 A、實測負載 26 A。通信：目前工單要求 B 段，隨工報告寫 A 段，12 芯中 2 芯未測。",
      "triggerCaveat": "迴路編號、電流值、芯數與圖說版次都是紙上設定，只用來練習核對順序與歸檔，不對應任何真實工程。",
      "rows": [
        {
          "stage": "先確認依哪一版",
          "roleLabel": "電工",
          "tone": "roleA",
          "verifiedFacts": "圖說第 3 版標 C2，現場標示 C3；額定 32 A，實測 26 A，負載率 26/32 = 81.25%。",
          "openGaps": "變更通知沒有隨紀錄歸檔，無法判斷 C3 是筆誤還是改編號。",
          "actionAndApproval": "暫停該迴路送電前檢查，向設施負責人申請圖說複核；標示更正並補齊變更通知後才出驗收紀錄。"
        },
        {
          "stage": "說明這一段在不在工單內",
          "roleLabel": "電信線路裝修人員",
          "tone": "roleB",
          "verifiedFacts": "工單要求 B 段，報告為 A 段；12 芯已測 10 芯，覆蓋率 10/12 ≈ 83.3%。",
          "openGaps": "A 段報告能否部分沿用，須由線路負責人判斷，報告本身沒寫沿用條件。",
          "actionAndApproval": "補測 B 段與未測 2 芯；未測項在紀錄上標「未測」，不寫「合格」。"
        },
        {
          "stage": "兩份回執怎麼歸檔",
          "roleLabel": "設施負責人複核（模擬）",
          "tone": "roleA",
          "verifiedFacts": "配電側 24 個迴路有 6 個簽核通過，佔 6/24 = 25%；通信側簽收欄空白。",
          "openGaps": "其餘 18 個迴路的驗收排程未定，使用者改期時間也沒寫。",
          "actionAndApproval": "兩份回執分別歸檔、分別簽核；一份齊備不能頂另一份，缺項列缺失清單並訂複查日。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次交接站得住",
      "recoveryAcceptanceCriteria": "圖說版次與現場標示一致；未測芯數與未驗收迴路都寫進紀錄；兩份回執各有負責人簽核；缺失項有複查日期。四項齊備才算完成。",
      "defenseLayerNote": "兩個職務的分界不在誰更懂電，而在證據對象不同：一份證明這個迴路可以送電，一份證明這一段鏈路通了且工單結案。"
    },
    "payAndCerts": {
      "title": "薪資：裝修職類有公開數值，電信線路未單列",
      "summary": "勞動部職類別薪資調查的職類名稱涵蓋電力、電子與資通訊設備裝修（含水電工），未逐一點名線路裝修，因此數字只能作粗參照。",
      "salaryHeading": "先看這組數字屬於哪個職類",
      "salaryBody": "勞動部職類別薪資調查 114 年 7 月與 113 年全年資料：表 3（工業及服務業全體、依職類分列）中，「電力、電子、資通訊設備裝修人員（含水電工）」平均經常性月薪 42,990 元、平均全年薪資所得 65.2 萬元；表 8 的「機電、管道及其他建築設備安裝業」同一職類為月薪 40,768 元、全年 52.2 萬元。\n\n這個職類名稱只明列電力、電子與資通訊設備裝修（含水電工），沒有逐一點名線路裝修。因此電工方向可以把它當寬職類參考。它沒有分出專做電信線路裝修的職務，不能當作這一職務的另一筆數據，也不能算出兩職差額。\n\n要看實際行情，回到聘用形式：營造與機電承攬可按日薪、點工或月薪外加叫修給付計價。若電信裝機工作按件或品質另發獎金，和底薪分開計；若廠務電氣有輪班津貼與分紅，分別核對條件。面談時問清楚本薪、津貼、件數獎金與待命費各佔多少，比看職類均值有用。",
      "certs": [
        {
          "name": "用電場所專任電氣技術人員",
          "officialScope": "場所按受電條件配置高、中、初級人員。例如高級可由電機技師或法規列舉的甲級技術士擔任，中級可用甲種電匠或對應乙級技術士，初級可用乙種電匠或對應丙級技術士。室內配線、工業配線等技術士須對照列舉職類及級別。",
          "workplaceBoundary": "由場址依法配置及登記。法定定期檢驗的紀錄由場所負責人與專任電氣技術人員簽章；專案驗收權則查該案契約與授權。電器承裝業的人員資格另依承裝業規定。",
          "verificationTips": "確認是用電場所專任職缺還是承裝業職缺，再查場所受電條件、資格級別及登記義務。",
          "officialLinks": [
            {
              "label": "用電場所及專任電氣技術人員管理規則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0130071",
              "note": "第五條核配置，第六條核資格全表及較高資格的適用情形。第十條核定期檢驗紀錄與簽章。"
            }
          ]
        },
        {
          "name": "電信線路：以雇主訓練與作業防護為主",
          "officialScope": "一般通信線路職缺先查雇主的技能與派工條件。若職缺屬電信事業依法遴用職務，乙級工程人員資格有勞動部丙級以上通信技術或網路架設技術士證這條路。甲級其中一路是持乙級以上同類技術士證，再具合規電信工作年資滿三年並取得證明。甲級可負責監督電信事業設備作業，乙級業務範圍是連接公眾電信網路的設備施工及維護。",
          "workplaceBoundary": "這類訓練與認證處理的是作業安全與工藝，不包含鏈路測試結果的簽核權。",
          "verificationTips": "請雇主列出本職屬甲級還是乙級遴用、採哪條資格途徑，以及何種年資證明可接受。公司承裝登記、技術士證與職安訓練各自核對。",
          "officialLinks": [
            {
              "label": "NCC｜甲級電信工程人員資格",
              "href": "https://ncclaw.ncc.gov.tw/FLAW/FLAWDOC01.aspx?flno=4&id=FL094203",
              "note": "第 4 條第 2 款第 4 目為乙級以上技術士證加相關工作經驗三年。"
            },
            {
              "label": "NCC｜乙級電信工程人員資格",
              "href": "https://ncclaw.ncc.gov.tw/FLAW/PrintFLAWDOC01.aspx?flno=5&id=FL094203",
              "note": "第 5 條第 6 款為丙級以上通信技術或網路架設技術士證。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談要問到的四件事",
      "interviewChecklistQuestions": [
        {
          "label": "工作範圍",
          "question": "這個職缺只做電氣，還是給排水、弱電一起做？"
        },
        {
          "label": "簽核權",
          "question": "驗收與送電紀錄由誰簽？我要簽哪一欄？"
        },
        {
          "label": "派工方式",
          "question": "工單從哪個系統派？跨段施工誰協調？"
        },
        {
          "label": "待命與加班",
          "question": "停電時段與搶修待命怎麼排？夜間出勤怎麼計？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的手上功夫，與能接受的現場條件",
      "summary": "技能與條件分開勾。願意為迴路負責的人，要接受被複核；願意為區段負責的人，要接受改期與戶外。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "revision",
          "track": "roleA",
          "label": "把圖說版次管住",
          "summary": "願意逐版核對迴路編號與容量，每處修改都追到變更通知。",
          "interviewQuestions": [
            "現場與圖說不一致時，誰有權改標示？"
          ]
        },
        {
          "id": "pretest",
          "track": "roleA",
          "label": "把送電前檢查做齊",
          "summary": "願意測絕緣、接地與保護設定，記錄儀表編號與讀值。",
          "interviewQuestions": [
            "送電前檢查表有哪些必填欄位？"
          ]
        },
        {
          "id": "segment",
          "track": "roleB",
          "label": "把區段與芯序對上",
          "summary": "願意依工單核兩端標識與芯序，前段報告單獨歸檔。",
          "interviewQuestions": [
            "跨段工單怎麼拆給不同班組？"
          ]
        },
        {
          "id": "untested",
          "track": "roleB",
          "label": "把沒測的寫成沒測",
          "summary": "願意逐芯記錄測試值，未測與不合格都不省略。",
          "interviewQuestions": [
            "測試紀錄保存多久？由誰抽查？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的現場條件",
      "conditionsOptions": [
        {
          "id": "outage",
          "track": "roleA",
          "label": "照停電時段施工",
          "summary": "能接受夜間或假日停電作業，收尾期連續加班。",
          "interviewQuestions": [
            "停電時段通常提前幾天通知？"
          ]
        },
        {
          "id": "site",
          "track": "roleA",
          "label": "工地與機房環境",
          "summary": "能接受粉塵、噪音與狹小空間，依工作許可進出。",
          "interviewQuestions": [
            "工作許可與監護人怎麼安排？"
          ]
        },
        {
          "id": "outdoor",
          "track": "roleB",
          "label": "戶外與登桿",
          "summary": "能接受桿上與架空作業，依天候調整工期。",
          "interviewQuestions": [
            "登高作業的防護與搭檔怎麼配？"
          ]
        },
        {
          "id": "reschedule",
          "track": "roleB",
          "label": "使用者改期與空跑",
          "summary": "能接受上門被改期、跨區跑空，仍照工單留紀錄。",
          "interviewQuestions": [
            "改期與回修怎麼計算工時？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「圖說與現場不一致」的經驗問：誰發現、誰決定停工、最後留下什麼紀錄？"
      ],
      "crossTrackNote": "面試時各問一件跨班的延誤案：受配電要等誰確認設備圖號及驗收，外勤線務怎麼排回修及通知客戶。把待命費、空跑、回修與交通時間寫成兩欄，再選可負擔的班表。",
      "offlinePrintHint": "列印後在空白處寫下你所在縣市常見的停電時段，面談時對照對方的排班。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上核對：兩處編號，三個比例",
      "summary": "選配電或線路一軌，依該軌題面計算及交件。另寫另一軌欠缺的紀錄與有權驗收或簽收的窗口。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "勞動力發展署｜電信線路裝修職能基準",
          "href": "https://icap.wda.gov.tw/File/datum/106057001v2.pdf",
          "note": "用 T2.1–T2.3 理解工作及紀錄分類，題內資料為模擬。"
        },
        {
          "label": "全國法規資料庫｜用電場所專任電氣技術人員管理規則",
          "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0130071",
          "note": "參考第十條的檢驗紀錄與權責。題內簽核設定以虛擬材料為準。"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "配電軌 · 版次與負載核對",
        "instruction": "寫三行：① 圖說與標示不一致時先做什麼；② 負載率（26/32）；③ 24 個迴路已驗收佔比（6/24）。 另寫兩線複核人及簽收狀態。"
      },
      "taskB": {
        "title": "通信軌 · 區段與芯數核對",
        "instruction": "寫三行：① 報告區段與工單不一致時先補什麼；② 芯數覆蓋率（10/12）；③ 簽收欄空白時紀錄怎麼寫。 另寫兩線複核人及簽收狀態。"
      },
      "rubricTitle": "自查：兩個比例加一條界線",
      "rubricHeading": "每軌三項：兩條共用加本軌一條",
      "rubricPassRule": "兩條共用項與所選一軌那條都成立才算完成；數值與題面不符即退回。",
      "rubricItems": [
        "共用｜分開兩線的待查事項，說明適用的核可權責。",
        "共用二｜兩份回執分別簽核，一份不能取代另一份。",
        "配電軌｜負載率 26/32 = 81.25%，已驗收 6/24 = 25%。",
        "通信軌｜覆蓋率 10/12 ≈ 83.3%，未測兩芯標「未測」。"
      ],
      "sampleAnswerALabel": "配電軌樣答：",
      "sampleAnswerA": "圖說第 3 版為 C2、現場為 C3，暫緩配電驗收，交設施驗收人。負載 26/32 = 81.25%，驗收 6/24 = 25%。B 段待測，交線路審核員複核；客戶尚未簽收。兩份回執分簽。",
      "sampleAnswerBLabel": "通信軌樣答：",
      "sampleAnswerB": "A 段覆蓋率 10/12 ≈ 83.3%，其餘兩芯標未測。B 段另列待測，交線路審核員；客戶尚未簽收。C2/C3 衝突交設施驗收人，暫緩配電驗收。兩份回執分簽。",
      "factSummary": "配電側。 機房改建，核定圖說第 3 版標 C2，現場標示寫 C3；該迴路額定 32 A，實測負載 26 A；全棟 24 個迴路有 6 個的驗收紀錄已簽核通過。\n\n通信側。 目前工單要求 B 段，隨工報告寫 A 段；光纜 12 芯已測 10 芯；簽收欄空白。規則：配電側圖說與標示不一致時不得出驗收紀錄；通信側報告區段與工單不一致時須補測並標未測。\n\n十芯已測、兩芯未測均記在 A 段，B 段待查。設施驗收人複核配電，線路審核員簽核區段紀錄，客戶另簽收。兩份回執分別簽核，紙上紀錄不授權現場作業。"
    },
    "tools": {
      "title": "先分清你要交的是迴路證據還是區段證據",
      "summary": "一個簽名保住的是送電，一個簽名保住的是工單結案。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職務對照",
          "tone": "neutral",
          "title": "配電與線路的簽核分界",
          "description": "把簽核權、紀錄對象與出錯後果並排看。",
          "purposeHint": "兩份職缺都寫「負責現場安裝」，看不出誰簽驗收時使用。",
          "ctaLabel": "對照兩職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "進場前的核對頁",
          "description": "把圖說版次、工單區段與簽核人寫成面談能問的幾條。",
          "purposeHint": "準備面談營造或代維職缺，怕問不清權限時使用。",
          "ctaLabel": "打開核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "現場與規程偏好自評",
          "description": "看你是更願意照圖施工，還是更願意逐段查修。",
          "purposeHint": "兩個方向都沾邊，想先確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "待命與戶外適應測驗",
          "description": "梳理你對夜間停電、登高與上門改期的接受度。",
          "purposeHint": "想進營造或通信維護，但不確定受不受得了節奏時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "電工",
          "href": "/zh-TW/career/jobs/electricians"
        },
        {
          "label": "電信線路裝修人員",
          "href": "/zh-TW/career/jobs/telecommunications-line-installers-and-repairers"
        }
      ]
    },
    "faqs": [
      {
        "id": "fiber-clears",
        "question": "光纖測通了，能不能算配電也驗收完成？",
        "answer": "不能。鏈路測試過關只說明這一段的衰減與通斷在容許範圍內；配電驗收要證明迴路編號、絕緣與保護設定都合格。兩份驗收紀錄分開查。回到契約、驗收表和書面授權，確認誰能簽各項結果；只有線路測試紀錄時，配電驗收仍待核。"
      },
      {
        "id": "same-code",
        "question": "兩職興趣接近，可以直接互換嗎？",
        "answer": "代碼相同只表示活動偏好接近：都偏向現場器具與照規程執行。能不能互換要看授權與資格，送電驗收與鏈路測試結果分別由不同職務簽，訓練路徑也不同。想轉向，先從對方職務的助手工作做起比較穩。"
      },
      {
        "id": "entry",
        "question": "入行要準備什麼？",
        "answer": "先分用途：用電場所專任職務按受電條件確認高、中、初級資格與登記。找承裝業職缺則查承裝業的人員資格，不能沿用場所專任的辦法。電信線路先看通信技術（電信線路）檢定規範的電纜、光纜與綜合佈線範圍；若職缺屬業者依法遴用的電信工程人員，再查甲、乙級資格。工單簽核依書面授權。派工、防護訓練及登桿作業另向雇主查證。把曾經填過的紀錄及自己的簽核範圍寫清楚。"
      },
      {
        "id": "pay",
        "question": "兩邊的聘書怎麼比？",
        "answer": "勞動部表 3 的全時受僱裝修職類，114 年 7 月平均經常性薪資為新臺幣 42,990 元，113 年平均全年薪資所得 65.2 萬元。表 8 機電及管道安裝業的同一職類分別為 40,768 元及 52.2 萬元，兩張表都沒有提供電工與電信線路人員各自的薪資。\n\n先記本薪、發薪月數、加班及值勤津貼，再列工地交通或工具由誰負擔。配電職缺可核是否把圖說核對、文件驗收或帶訓寫入職等；線路職缺可核是否把障礙追查、現場紀錄和複核責任列入升等。只跑腿及輸入工單又沒有可回看的交件紀錄，對下一職等的幫助有限。兩份聘書按同縣市、同職等及同時數比較，固定給付折成年額，其他項目依條件另列。"
      },
      {
        "id": "outage",
        "question": "停電時段誰決定？新人能不能拒絕沒把握的作業？",
        "answer": "先向雇主確認誰排停電時段，再從案場書面工作許可找有權核准的人。兩邊工單時段不一致時，請各工單指定的窗口確認。停工是另一項權利。依《職業安全衛生法》第 18 條，發現立即危險之虞時，勞工可在不危及其他工作者下停工退避，並立即向直屬主管報告。"
      },
      {
        "id": "ai",
        "question": "AI 在兩個職務能接手哪些工作？",
        "answer": "AI 可整理獲准使用的圖說、標示與報修紀錄。勞動力發展署的室內配線檢定列三用電表；電信線路職能基準列光源光功率計及光時域反射計。兩類儀表對應不同交件，試做只核紙面紀錄。受配電是否送電，依電氣工作權責及書面許可處理。外線區段是否驗收，依合約、測試紀錄及指定窗口確認。系統標出的差異仍交各自權責人查原圖和工單。"
      },
      {
        "id": "switch",
        "question": "從線路轉電工，要補什麼？",
        "answer": "要補三塊：圖說與迴路的讀法、絕緣與接地測試的取值、以及工地的工作許可與監護流程。能帶走的是對現場條件的熟悉與工單紀律。反過來轉線路，要補光纜接續工藝與測試儀表，還要適應依段派工及改約的紀錄要求。"
      }
    ],
    "sourceGroups": [
      {
        "id": "instrument-records",
        "title": "儀表與職能原件",
        "links": [
          {
            "label": "勞動力發展署｜室內配線技術士技能檢定規範",
            "href": "https://ws.wda.gov.tw/Download.ashx?icon=..pdf&n=MDA3MDDlrqTlhafphY3nt5otMTA4LnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMzE1L1JlbEZpbGUvMTAyMzkvOTkwOTMvMjAxOTA1MzAxMzU4MTUwLnBkZg%3D%3D",
            "note": "核對電工儀表欄的三用電表。為職能範圍參照。"
          }
        ]
      },
      {
        "id": "local-occupation-evidence",
        "title": "臺灣線路與用電職務原件",
        "links": [
          {
            "label": "勞動力發展署：通信技術（電信線路）技術士技能檢定規範",
            "href": "https://ws.wda.gov.tw/Download.ashx?n=MTU2MDDpgJrkv6HmioDooZMo6Zu75L%2Bh57ea6LevKeimj%2BevhC5wZGY%3D&u=LzAwMS9VcGxvYWQvMzE1L1JlbEZpbGUvMTAyMzkvOTkwMzkvMjAxOTA1MzAxNDUwNTQwLnBkZg%3D%3D",
            "note": "查電纜、光纜與建築綜合佈線的技術範圍。"
          },
          {
            "label": "電信工程人員資格取得與遴用及電信工程業管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=K0060134",
            "note": "查第 4 至 6 條資格及第 10 至 12 條遴用與配置。"
          }
        ]
      },
      {
        "id": "tw-wage",
        "title": "職類薪資與分類出處",
        "links": [
          {
            "label": "勞動部職類別薪資調查 PSDN 查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "表 3 為工業及服務業全體、依職類分列；表 8 為機電、管道及其他建築設備安裝業。"
          },
          {
            "label": "主計總處職業標準分類",
            "href": "https://www.stat.gov.tw/public/Attachment/05320393571.pdf",
            "note": "職類層級與細類職稱的對照依據。"
          },
          {
            "label": "勞動部表 3｜全體依職類分列",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "第 246 列核對機電設備裝修職類。"
          },
          {
            "label": "勞動部表 8｜營建工程業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435008.ods",
            "note": "第 91 列區分營建細業與職類。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜47-2111.00",
            "href": "https://www.onetonline.org/link/details/47-2111.00",
            "note": "美國電工任務與工作情境。"
          },
          {
            "label": "O*NET OnLine｜49-9052.00",
            "href": "https://www.onetonline.org/link/details/49-9052.00",
            "note": "美國電信線路裝修任務條目。"
          },
          {
            "label": "O*NET 興趣類型原始資料",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代碼來源：兩個職務都是 RC。"
          }
        ]
      },
      {
        "id": "law",
        "title": "資格與作業規定",
        "links": [
          {
            "label": "用電場所及專任電氣技術人員管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0130071",
            "note": "第五、六條：場所配置與資格；第十條：定期檢驗紀錄與簽章。"
          },
          {
            "label": "全國法規資料庫｜電器承裝業管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=J0030054",
            "note": "承裝業登記和人員規定；用電場所專任職務另依法定配置。"
          },
          {
            "label": "勞動部技能檢定中心",
            "href": "https://www.wdasec.gov.tw/",
            "note": "室內配線（00700）、工業配線（01300）等職類的當年度簡章與級別。"
          },
          {
            "label": "全國法規資料庫｜職業安全衛生設施規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0060009",
            "note": "登高、局限空間與活線作業的防護要求。"
          }
        ]
      },
      {
        "id": "tw-electric-line-employers",
        "title": "臺灣本地職務與工程資格",
        "links": [
          {
            "label": "NCC｜電信工程人員資格取得與遴用辦法",
            "href": "https://ncclaw.ncc.gov.tw/FLAW/FLAWDAT0201.aspx?id=FL094203",
            "note": "一般裝修技能與事業依法遴用的人員資格分開。"
          },
          {
            "label": "勞動力發展署｜電信線路裝修職能基準",
            "href": "https://icap.wda.gov.tw/File/datum/106057001v2.pdf",
            "note": "用 T2.1–T2.3 理解工作及紀錄分類，題內資料為模擬。"
          },
          {
            "label": "台灣就業通｜羣控電機工作職缺",
            "href": "https://job.taiwanjobs.gov.tw/Internet/index/JobDetail.aspx?EMPLOYER_ID=829233&HIRE_ID=14840857&R2=11",
            "note": "核對控制線路、檢查與 AutoCAD 工作，單一雇主。"
          },
          {
            "label": "台灣就業通｜中嘉寬頻公司職缺",
            "href": "https://job.taiwanjobs.gov.tw/internet/jobwanted/company_desc2.aspx?EMPLOYER_ID=1081888&jumpArea=TuJobList",
            "note": "比對室外與住戶端裝維、訓練及獨立派工條件，單一雇主。"
          }
        ]
      },
      {
        "id": "stop-work-rights",
        "title": "《職業安全衛生法》第 18 條",
        "links": [
          {
            "label": "《職業安全衛生法》第 18 條",
            "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=N0060001&flno=18",
            "note": "查立即危險之虞時的停止作業、退避及報告條件。"
          }
        ]
      },
      {
        "id": "primary-work-and-training",
        "title": "臺灣室內配線技術士技能範圍",
        "links": [
          {
            "label": "勞動部室內配線技術士技能檢定規範",
            "href": "https://ws.wda.gov.tw/Download.ashx?n=MDA3MDDlrqTlhafphY3nt5otMTA4LnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMzE1L1JlbEZpbGUvMTAyMzkvOTkwOTMvMjAxOTA1MzAxMzU4MTUwLnBkZg%3D%3D",
            "note": "查規範甲級的工作範圍及圖說能力。技能範圍不能取代工地指派及驗收權。"
          }
        ]
      },
      {
        "id": "paired-employer-evidence",
        "title": "同市場雇主文件",
        "links": [
          {
            "label": "中華電信 115 年遴選簡章 第四與第六類",
            "href": "https://www.cht.com.tw/home/cht/-/media/web/pdf/recruit-and-training/recruit/2025/115_1141231.pdf?sc_lang=zh-tw",
            "note": "第 6 頁與第 11 頁列同公司電力空調維運及電信線路建設維運的工作範圍。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "acute-care-nurses-vs-clinical-nurse-specialists",
    "locale": "zh",
    "title": "急症护理护士 vs 临床护士专员：交班漏了一项，谁去改流程",
    "shortTitle": "急症护理 vs 临床护理专员",
    "description": "当急症班发现同类交接遗漏反复出现，当班护士先把眼前一班需要追踪的事项交清。临床护理专员既能为特定患者群提供专业护理及个案会商，也能支持护理团队，把多个班次揭示的问题转成改进方案。医院由谁批准试行，要另查院内授权。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "当急症班发现同类交接遗漏反复出现，当班护士先把眼前一班需要追踪的事项交清。临床护理专员既能为特定患者群提供专业护理及个案会商，也能支持护理团队，把多个班次揭示的问题转成改进方案。医院由谁批准试行，要另查院内授权。",
      "roleA": {
        "badgeTitle": "急症护理护士",
        "riasecLabel": "霍兰德 前三维 SIR · 档案码 SI",
        "aliases": "招聘里写作急诊护士、重症监护护士、病区责任护士、值班护士。同样是“护士”，急诊、ICU 与普通病房的排班与考核差别很大。",
        "keywords": "病情观察、护理记录、床旁交接、待跟进项"
      },
      "roleB": {
        "badgeTitle": "临床护士专员",
        "riasecLabel": "霍兰德 前三维 SIC",
        "aliases": "招聘可见专科护士、临床护理顾问等相近岗位名称。国内专科护士培训资格要核项目与认定方，美国 CNS 资格要另查州护理委员会。",
        "keywords": "跨班次比对、流程缺口、带教、试行评估"
      },
      "interviewBoundaryTitle": "入职前问清三件事：记录归谁、改进谁批、出科谁定",
      "interviewBoundaryQuestions": [
        "这个岗位的护理记录由谁审核？漏项按什么标准追责？",
        "流程改进方案由谁批准试行？试行期多长、由谁评估？",
        "岗位名称与院内职称怎么对应？有没有任命文件？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SI 与 SIC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一个病区，一条记录线和一条改进线",
      "summary": "记录线在班次内闭合，改进线跨班次收集证据。两条线在“这个改动要不要试行”这个节点交给护理管理方。",
      "ariaLabel": "急症护理班次交接与临床护理改进的分工",
      "leftZoneTitle": "班次这一侧",
      "leftSteps": [
        {
          "title": "观察与记录",
          "detail": "按护理级别记录生命体征、用药与反应，异常写清时间与处理"
        },
        {
          "title": "标出待跟进",
          "detail": "把要复查的项目、复查时间与责任人写进交班单，不留口头项"
        },
        {
          "title": "床旁交接",
          "detail": "当面核对管路、用药与待办，接班方确认后才算交清"
        }
      ],
      "centerZoneTitle": "同一份护理记录与同一张交班单",
      "upperBridge": {
        "title": "跨班改进回到当班",
        "line1": "跨班次比对结论",
        "line2": "试行范围与批准人"
      },
      "lowerBridge": {
        "title": "当班记录交临床护理专员",
        "line1": "当班观察与处置",
        "line2": "待复查项目与时限"
      },
      "rightZoneTitle": "改进这一侧",
      "rightSteps": [
        {
          "title": "抽样比对",
          "detail": "取若干班次的交班单，按同一张核对表找缺项与位置"
        },
        {
          "title": "定位环节",
          "detail": "分清是没写、没交，还是模板字段本身缺失"
        },
        {
          "title": "提案与带教",
          "detail": "给出改动方案与评估指标，报管理方批准后再试行"
        }
      ]
    },
    "matrix": {
      "title": "都在同一病区，负责的时间跨度不一样",
      "summary": "按责任范围、记录对象、交付物、出错后果、节奏、入行与越界点七项对照，前五项默认展开。\n\n照护层看专员是否需要直接接触相应患者。团队层看护士遇到复杂交接时找谁会商、谁负责研习和复核。组织层看谁能对一类反复漏项重做流程并回查结果。只审核文件或只跟班，接触到的是不同层次的工作。\n\n深圳的专科护士管理办法给出一个地方实例：医疗机构可安排会商、带教与专科护理工作，并按规定书面授权。西工大医院的急诊公开招聘另列临床工作和不同院区轮转。两条路径面谈时分别核排班、能否在岗接受培训、由谁验收带教，以及改进项目的工作时间怎样计入排班。\n\n深圳市第二人民医院发布的招聘原件分列急诊科护士与康复专科护士，前者查急诊经验，后者将专科护士证书列作优先条件之一。山东第一医科大学附属医院的急诊专科培训则另列质量改进与带教案例。先问轮班中实际交什么记录，再问改进工作有没有单独的时间、范围和批准人。\n\n郎溪县中医院的护理岗位名录把急诊预分诊、观察及急诊病房护士列为一线，另列可全院共享的 N3 或 N4 专科护士。可对照这份同院文件问清：第一类入职后归哪个班组交接，第二类跨病区工作有哪些写入聘任和排班，向谁提交质量观察。该院专科护士是国内岗位样本，与美国 CNS 的执业类别各有适用条件。",
      "roleAColumn": "急症护理护士",
      "roleBColumn": "临床护士专员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "scope",
          "dimension": "对什么负责",
          "roleA": "本班病人：观察到什么、做了什么、下一班要接着看什么。",
          "roleB": "一类反复出现的问题：在哪些班次、哪个环节断掉，怎么改才可评估。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "护理记录、交班单、待复查项与时限、接班确认。",
          "roleB": "抽样清单、缺项统计、根因描述、方案与评估指标。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份下一班能直接用的交接，包含未完成项与责任人。",
          "roleB": "一份能交给管理方决策的改进提案，含试行范围与观察指标。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "缺项可能影响交班追查，按院方记录规则保留未确认事项，事件级别另核。",
          "roleB": "方案脱离实际会白耗人力，还会让一线对改进失去信任。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "三班轮转，交接固定占时间，突发变化随时打断计划。",
          "roleB": "核院方排班及是否需要参与不同班次的带教，项目会议所占工时按岗位单确认。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "先取得护士执业证书并完成注册，再经科室带教与独立值班考核。",
          "roleB": "核同岗位公告所列的专科培训和改进职责，再问护理部是否需要另行任命。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "口头交代代替书面记录，接班方没确认就算交清。",
          "roleB": "未经批准就以专员身份改模板、定指标，让一线以为制度已变。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "连续三个班次漏写“谁去追复查结果”",
      "summary": "纸面情境：病区 32 张床，当班 8 名护士。抽查 12 份交班单，3 份写全了待复查项、时限与责任人。",
      "triggerLabel": "同一类漏项在不同班次重复出现：",
      "triggerBody": "交班单模板有待复查栏，但没写“谁跟进”。当班护士把 3 项待复查口头交代给接班同事，接班方忙着处置新入院病人，其中 1 项到第二天上午才被追。专员比对 12 份单子，发现缺“责任人”的有 8 份。",
      "triggerCaveat": "床位数、人数、单数与追查时间为纸面设定，只用于练习核对与提案结构，不涉及任何真实病例或临床处置。",
      "rows": [
        {
          "stage": "把本班记录补齐",
          "roleLabel": "急症护理护士",
          "tone": "roleA",
          "verifiedFacts": "当班记录为 8 名护士对 32 张床，人员与床位为 1:4；3 项待复查中 1 项延迟追查。",
          "openGaps": "延迟追查的具体原因只有口头说明，记录里没有写。",
          "actionAndApproval": "在护理记录补记待复查项、时限与跟进人，当面与接班方确认；延迟项按病区规定上报。"
        },
        {
          "stage": "算出漏项有多集中",
          "roleLabel": "临床护士专员",
          "tone": "roleB",
          "verifiedFacts": "12 份交班单中 3 份完整，完整率 3/12 = 25%；缺“责任人”字段的 8 份，占 8/12 ≈ 66.7%。",
          "openGaps": "抽样只覆盖一个病区两周，其他病区是否同样缺项未取数。",
          "actionAndApproval": "出具比对说明，表单缺专栏，样本里有记录缺责任人。个人因素是否影响还待核。提出增设字段与交班复核两种方案。"
        },
        {
          "stage": "谁能批准试行",
          "roleLabel": "护理管理方（模拟）",
          "tone": "roleA",
          "verifiedFacts": "方案含试行范围、两周观察期与两项指标：完整率、延迟追查次数。",
          "openGaps": "试行期人力是否增加、系统能否加字段，均未确认。",
          "actionAndApproval": "由护理管理方批准试行范围与周期；专员负责培训与数据回收，病区护士长负责排班配合。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次改进站得住",
      "recoveryAcceptanceCriteria": "当班记录补齐并有接班确认；比对说明写清样本量与口径；试行有书面批准、范围与周期；两周后能用同一口径复算完整率。四项齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂护理，而在责任的时间跨度：一个对这一个班次负责，一个对这类问题在多个班次的表现负责。"
    },
    "payAndCerts": {
      "title": "薪酬：同一个行业口径，两个职业看到同一组数字",
      "summary": "公开工资统计把卫生和社会工作作为一个行业门类发布，两岗拿到同一组数，说明来源分不出岗位层级。",
      "salaryHeading": "为什么给不出职业级结论",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，卫生和社会工作行业非私营单位就业人员年平均工资 146,266 元，私营单位 75,631 元，均为税前、含该行业全部岗位。两岗只能参考同一组行业数字。原表既未按职业细分，也不能从这一行辨认医院、社区卫生机构与护理院的用工差别。\n\n境外参照（美国市场，不能换算）：BLS 2025 年 5 月 OEWS 把注册护士作为一个整体发布，年薪中位 97,550 美元，第 10 分位 68,940、第 25 分位 80,330、第 75 分位 112,350、第 90 分位 137,470，调查受雇人数为 3,379,720 人。就业预测另以 2025 年 3,465,400 人为基期，至 2035 年预计增长 5.6%，年均空缺约 180,800 个。临床护士专员没有单列的工资与就业数字，公开页面只给注册护士合并口径，因此不能把上面这组数当成专员的薪资。\n\n把具体聘书的岗位等级、固定给付、夜班和加班、条件绩效以及试用期条款列开。医院、社区机构和护理院的发薪方式须核实际聘任及书面条件；行业汇总没有这三个场景的分岗数据，无法推出哪个场景更稳定或保障更强。跨机构比较应对齐岗位级别和有薪工时。",
      "certs": [
        {
          "name": "护士执业证书与注册",
          "officialScope": "按《护士条例》完成护理或助产专业课程与临床实习，通过护士执业资格考试，并向拟执业地卫生健康主管部门申请注册取得执业证书。",
          "workplaceBoundary": "注册解决的是能不能执业，不决定能不能独立值班；独立值班、给药与专科操作权限由医院按培训与考核授权。",
          "verificationTips": "问清注册是否已办、变更执业地点怎么走、独立值班前有哪些考核。"
        },
        {
          "name": "临床护士专员：院内任命先于名称",
          "officialScope": "本页未取得与“临床护士专员”一一对应的法定职称依据；是否以专科培训经历或院内任命来确定，须向护理部与院内文件核对。培训证书本身不构成准入。",
          "workplaceBoundary": "可以提出改进方案与开展带教，但改动模板、调整人力配置须经护理管理方批准，不能以专员身份直接改制度。",
          "verificationTips": "要求书面岗位说明，写清汇报对象、可批准事项与考核指标。"
        }
      ],
      "interviewChecklistTitle": "面谈要问到的四件事",
      "interviewChecklistQuestions": [
        {
          "label": "班次安排",
          "question": "三班怎么轮？夜班一个月几个？"
        },
        {
          "label": "带教与考核",
          "question": "独立值班前要过哪些考核？谁签字？"
        },
        {
          "label": "记录责任",
          "question": "护理记录由谁审核？漏项怎么认定？"
        },
        {
          "label": "改进权限",
          "question": "这个岗位能批准什么？改流程要走哪一级？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：能承受的班次，和想练的本事",
      "summary": "技能与条件分开勾。愿意守班次的人，要接受随时被打断；愿意做改进的人，要接受提案被驳回。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "observe",
          "track": "roleA",
          "label": "把观察写成可交接的句子",
          "summary": "愿意写清时间、数值与处理，不留“继续观察”这类空话。",
          "interviewQuestions": [
            "病区的护理记录有哪些必填字段？"
          ]
        },
        {
          "id": "handoff",
          "track": "roleA",
          "label": "把待办交到人",
          "summary": "愿意逐项确认复查时间与责任人，接班方点头才算交清。",
          "interviewQuestions": [
            "床旁交接用统一表单还是口头加记录？"
          ]
        },
        {
          "id": "audit",
          "track": "roleB",
          "label": "用同一把尺子抽样",
          "summary": "愿意定好核对表再抽单，样本量与口径写清楚。",
          "interviewQuestions": [
            "质量抽查的样本量怎么定？"
          ]
        },
        {
          "id": "proposal",
          "track": "roleB",
          "label": "把方案写到能批",
          "summary": "愿意写清试行范围、周期与两项可复算的指标。",
          "interviewQuestions": [
            "改进方案由哪个委员会审？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "shift",
          "track": "roleA",
          "label": "三班轮转",
          "summary": "能接受夜班与节假日排班，作息随班次调整。",
          "interviewQuestions": [
            "夜班费怎么算？连续夜班有上限吗？"
          ]
        },
        {
          "id": "interrupt",
          "track": "roleA",
          "label": "随时被打断",
          "summary": "能接受计划被突发情况打断，仍把记录补齐。",
          "interviewQuestions": [
            "人手不足时谁来决定减收病人？"
          ]
        },
        {
          "id": "project",
          "track": "roleB",
          "label": "项目与带教并重",
          "summary": "能接受项目期集中开会与培训，同时保留临床时间。",
          "interviewQuestions": [
            "项目时间是不是被临床任务挤掉？"
          ]
        },
        {
          "id": "pushback",
          "track": "roleB",
          "label": "提案被驳回",
          "summary": "能接受方案因人力或系统限制被否，再改再提。",
          "interviewQuestions": [
            "被否的方案有没有反馈记录？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次交班漏项的经历问：谁发现、怎么补、后来改了什么？"
      ],
      "crossTrackNote": "带一张虚拟的交班事项清单和一份跨班次质量记录。前者考你怎样把同一位患者的待办交给接班人，后者考你是否愿意追相同指标、向不同病区核记录并等待试行批准。问医院给后者多少专门工时。",
      "offlinePrintHint": "打印后在空白处写下你能接受的连续夜班上限，面谈时对照对方的排班表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：交班单或改进提案",
      "summary": "任选一轨。两轨都注明 H07 和改表、试行的状态及权限。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "西北工业大学医院｜急诊护士招聘",
          "href": "https://renshi.nwpu.edu.cn/info/1326/34405.htm",
          "note": "看公告第二、三部分的工作要求与注册条件，限招聘实例。"
        },
        {
          "label": "北京清华长庚医院｜护理质量管理",
          "href": "https://www.btch.edu.cn/hltd/hlts/51497.htm",
          "note": "看质量监测、制度执行与反馈方式，限本机构制度。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "班次轨 · 补一份交班单",
        "instruction": "算护士与床位比例。在 H07 填待查事项、时限、接班人和能否结单。注明改表、试行由谁批准。"
      },
      "taskB": {
        "title": "改进轨 · 写一段提案",
        "instruction": "计算完整率及缺责任人占比，提一项两周复核指标。注明 H07 待谁确认、改表与试行由谁批准。"
      },
      "rubricTitle": "自查：两个比例加一条权限",
      "rubricHeading": "每轨三项：两条共用加本轨一条",
      "rubricPassRule": "两条共用项与所选一轨那条都成立才算完成；数字与题面不符即退回。",
      "rubricItems": [
        "共用｜H07 留待接班人确认，改表与试行仍待核准。",
        "共用二｜改模板和试行都要护理管理方书面批准，专员只提案。",
        "交接轨｜写清 8 名护士对 32 张床为 1:4，列 H07 索引复核、16:20、林宁和待签收。",
        "改进轨｜完整率 3/12 = 25%，缺责任人 8/12 约 66.7%，写明两周试行和同病区复核范围。"
      ],
      "sampleAnswerALabel": "班次轨样答：",
      "sampleAnswerA": "8 名护士对 32 床为 1:4。林宁当天 16:20 前核对 H07 索引和已签附件。H07 待接班人签收，保持未结。专员只提案，改表及试行待护理管理方书面批准。",
      "sampleAnswerBLabel": "改进轨样答：",
      "sampleAnswerB": "完整率 3/12 = 25%，缺责任人 8/12 ≈ 66.7%。拟在同病区试行两周，沿用原定义重算完整率。专员只提案，改表及试行待护理管理方书面批准，H07 待接班人签收。",
      "factSummary": "抽样情况。 某病区 32 张床、当班 8 名护士；抽查 12 份交班单，3 份写全待复查项、时限与责任人，8 份缺责任人。\n\n规则。 交班单必须有待复查项、复查时间与跟进人三项；缺项须当面补记。改动模板与两周试行均须护理管理方书面批准，专员只提案与带教。\n\n模拟抽查以已列出的十二张记录为分母，漏责任人与缺其他栏位可以同时发生，不能据此推算其他栏的缺失数。交班线交本班分派与接收状态，改进线交抽查比例及下一轮可复核指标。两份记录都写明改模板由护理管理者批准，即使当前只是补交班栏，也不能替单位改表。举例只用纸面记录，保留还未确认的责任项，不给任何处置意见。\n\n另附不含病人资料的纸面例件 H07。待复查：把未归档的已签交接附件对上 H07 索引；时限：接班当天 16:20；会签人员表指定接班人林宁跟进。交班人按当前版录入三项；H07 签收栏空白，接班人没有确认。例件只考记录完整性，不提供照护指示。"
    },
    "tools": {
      "title": "先分清你要守一个班次，还是改一类问题",
      "summary": "一个签字保的是这一班交清，一个提案保的是同类问题能被复算。四个入口按阶段选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "班次责任与改进责任",
          "description": "把时间跨度、记录对象与批准链并排看。",
          "purposeHint": "两个岗位都叫护士，看不出谁改流程时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "入职前的提问页",
          "description": "把班次、带教、记录责任与批准权限写成面谈问题。",
          "purposeHint": "准备面试病区或护理质量岗位，怕问不清权限时使用。",
          "ctaLabel": "打开提问页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "照护与规范偏好自评",
          "description": "看你更愿意守床边，还是更愿意整理流程。",
          "purposeHint": "两个方向都想试，先确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "轮班与项目节奏测试",
          "description": "梳理你对夜班、打断与项目周期的接受度。",
          "purposeHint": "想进临床但不确定受不受得了轮班时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "急症护理护士",
          "href": "/zh/career/jobs/acute-care-nurses"
        },
        {
          "label": "临床护士专员",
          "href": "/zh/career/jobs/clinical-nurse-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-as-cns",
        "question": "国内的“专科护士”就是临床护士专员吗？",
        "answer": "先分清该院公告说的是专科培训认定、职称还是岗位安排。深圳专科护士管理办法和医院临床改进职责各有适用范围，不能靠中文名称把它们对应为同一个临床护士专员岗位。向护理部核对书面职责及改变工作流程的批准权限。"
      },
      {
        "id": "choose",
        "question": "两个方向怎么选？",
        "answer": "看你想对什么负责。愿意对当班病人的观察与交接负责、接受轮班与随时打断，选床旁；愿意跨班次比对、写方案、带教同事，且能接受提案要层层批准，选改进方向。本站展示的兴趣前三项为 SIR 与 SIC，第三项是活动偏好差异。聘任层级和资格另核。\n\n西北工业大学校医院的急诊科护士公告列有效执业证、急诊临床工作和两校区轮转。这是该院校内招聘，要求和工作地点以目标单位的公告为准。北京清华长庚医院公开的护理质量工作则区分护理部、科组和科室的查核，另有指标和持续改进计划。比较岗位时，确认日常交件是当班记录，还是质量指标、问题归因及下一轮复核计划。第二种职责须按该院实际岗位和授权核实。"
      },
      {
        "id": "entry",
        "question": "入行需要什么条件？",
        "answer": "先按《护士条例》第七条核对护理或助产学习、临床实习、资格考试和执业注册。独立值班要核医院培训考核。应聘质量改进方向时，再查护理部书面岗位要求，核对该机构是否要求专科训练或另行任命。"
      },
      {
        "id": "pay",
        "question": "怎样对照临床当班与护理专员的待遇？",
        "answer": "先比医院聘书中的档级和有薪班次。国家统计局 2025 年卫生和社会工作门类的非私营年均工资为 146,266 元，私营为 75,631 元。两项都是城镇单位行业平均，无法拆出急症当班护士或临床专员的工资。\n\n先核岗位是受聘临床当班、专科直接照护，还是包含护理实践改进的正式岗位。固定档级、夜班加成、津贴、项目补助分别列。临床看专科病例交接、带教及班组责任是否计级，专员则看复杂病例支持、实践评估和改进项目责任是否计级。仅帮忙收表却没有评估反馈或项目参与，不能代替专科实践履历。同城同级按保底薪期与实际付费班次测算年包，另列夜班、继续教育和通勤成本。"
      },
      {
        "id": "authority",
        "question": "专员能不能直接改交班模板？",
        "answer": "本题的专员可比对记录、提出修订建议、组织培训和回收反馈。谁批准正式模板，查医院现行文件的责任人和适用范围。北京清华长庚公开的护理质量材料能说明监测与改进怎样分工，其他医院以自己的书面职责为准。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能做什么？",
        "answer": "能接手的是整理与提示：把交班单字段结构化、统计缺项分布、把多班次记录并成时间线、起草方案初稿。不能接手的是判断与签名：病人情况变化怎么处置、方案能不能试行，都要有资质的人核对后决定。模型标出的缺项仍要回到原记录确认。"
      },
      {
        "id": "switch",
        "question": "从床旁转改进方向，要补什么？",
        "answer": "要补三块：抽样与核对表设计、指标口径（完整率怎么算、样本怎么取）、以及提案与审批流程。能带走的是对一线节奏的理解，知道哪个环节最容易漏。反过来从改进转床旁，要补独立值班考核与专科操作，还要重新适应轮班。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位就业人员工资表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "卫生和社会工作：非私营 146,266 元、私营 75,631 元。门类口径，未分职业与岗位层级。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜29-1141.01",
            "href": "https://www.onetonline.org/link/details/29-1141.01",
            "note": "美国急症护理护士任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜29-1141.04",
            "href": "https://www.onetonline.org/link/details/29-1141.04",
            "note": "美国临床护士专员任务条目，页面标注 Bright Outlook。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：SI 与 SIC。"
          }
        ]
      },
      {
        "id": "regulation",
        "title": "执业与注册依据",
        "links": [
          {
            "label": "《护士条例》全文",
            "href": "https://xzfg.moj.gov.cn/front/law/detail?LawID=209",
            "note": "第七条执业注册、第二十四条在职培训；引用前核最新修正状态。"
          },
          {
            "label": "国家卫健委办公厅｜护理专业医疗质量控制指标通知",
            "href": "https://jnmhc.jinan.gov.cn/col14575/art/2020/art_14575_4724791.html",
            "note": "见国卫办医函〔2020〕654 号及附件 2，支持机构质量指标和反馈职责。具体岗位授权按院内文件。"
          },
          {
            "label": "卫健委｜护理专业医疗质量控制指标（2020 年版）",
            "href": "https://www.nhc.gov.cn/wjw/c100175/202008/d692ccb3aa894fa495691ee0d1af6c3c/files/1643270698966_93646.pdf",
            "note": "可核医院护理指标和定义。试做床位分母不替代国家质量指标口径。"
          },
          {
            "label": "国家卫生健康委公报｜进一步改善护理服务行动计划",
            "href": "https://www.nhc.gov.cn/bgt/c100261/202308/47b93fcca26e4f8989ceaa9900b6d637/files/1733795780526_34637.pdf",
            "note": "2023–2025 行动计划定位责任制护理与质量改进，使用时保留历史时期。"
          },
          {
            "label": "国家卫生健康委公报｜2026 年基层医疗质量相关要求",
            "href": "https://www.nhc.gov.cn/bgt/c100270fg/202605/862891628c9442f9835d6b259332161c/files/2026%E5%B9%B4%E5%9B%BD%E5%AE%B6%E5%8D%AB%E7%94%9F%E5%81%A5%E5%BA%B7%E5%A7%94%E5%91%98%E4%BC%9A%E5%85%AC%E6%8A%A5%E7%AC%AC3%E6%9C%9F-20260522153513428.pdf",
            "note": "限定对应基层机构的护理职责与记录质控，不外推成所有医院的授权。"
          },
          {
            "label": "国家卫生健康委｜医疗质量管理办法",
            "href": "https://www.nhc.gov.cn/wjw/c100221/202201/d2633bf795e443b6a879f27e408539f3/files/%E5%8C%BB%E7%96%97%E8%B4%A8%E9%87%8F%E7%AE%A1%E7%90%86%E5%8A%9E%E6%B3%95.pdf",
            "note": "核护理制度和门急诊的质量管理由机构负责，具体权限仍依院内文件。"
          },
          {
            "label": "国家卫生健康委公报｜临床专科能力建设",
            "href": "https://www.nhc.gov.cn/bgt/c100262/202310/ac0290e6ab144129b9315bd6125ebc5f/files/1733795782801_32310.pdf",
            "note": "专科质控部分说明采集、分析和反馈，不把质控专员自动等同某一护理专业资格。"
          },
          {
            "label": "国家卫生健康委｜全国护理事业发展规划",
            "href": "https://www.nhc.gov.cn/wjw/c100395/202209/417ec152424842c5a0a9822bed7c989c/files/1733795747457_55987.pdf",
            "note": "2021–2025 规划区分急症专科岗位培训、新人和护理管理岗位培训。"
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
            "note": "2025 年 5 月全国估计；注册护士为合并口径，未单列临床护士专员。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "美国市场 2025–2035 年的就业变化与每年空缺量估计。"
          }
        ]
      },
      {
        "id": "local-work-examples",
        "title": "中国大陆急诊床旁与院内质控的实际分工",
        "links": [
          {
            "label": "北京清华长庚医院：护理质量监控",
            "href": "https://www.btch.edu.cn/hltd/hlts/51497.htm",
            "note": "医院公开的护理质量指标、科组与科室分工和持续改进工作。"
          },
          {
            "label": "西北工业大学医院：急诊科护士校内招聘",
            "href": "https://renshi.nwpu.edu.cn/info/1326/34405.htm",
            "note": "院方历史样本，列有效执业证、急诊临床护理、校区轮转和工作调配。"
          },
          {
            "label": "深圳市卫健委｜专科护士培训和管理办法",
            "href": "https://www.szgm.gov.cn/szgm/132104/ylfw/132366/content/post_10861848.html",
            "note": "第 25、27 条可核地方专科工作平台及医疗机构授权。仅作深圳实例。"
          },
          {
            "label": "山东第一医科大学｜急诊专科护士实践培训报道",
            "href": "https://www.sdfmu.edu.cn/info/1255/136016.htm",
            "note": "具名培训基地将质量工具用于带教；没有全国工作频率含义。"
          },
          {
            "label": "深圳市第二人民医院急诊及康复专科护理用工公告",
            "href": "https://jyzd.fjtcm.edu.cn/2026/0107/c1500a110771/page.htm",
            "note": "招聘附件区分急诊科一线护士与康复专科护士条件，适用该院区招聘。"
          },
          {
            "label": "东华大学校医院｜护理招聘",
            "href": "https://web.dhu.edu.cn/rschu/2026/0409/c23256a374628/page.htm",
            "note": "按公告核门急诊职责及聘用安排，限于具名用人单位。"
          }
        ]
      },
      {
        "id": "cn-emergency-quality-work",
        "title": "急诊轮班与质量改进的本地样本",
        "links": [
          {
            "label": "西北工业大学医院｜急诊护士招聘",
            "href": "https://renshi.nwpu.edu.cn/info/1326/34405.htm",
            "note": "看公告第二、三部分的工作要求与注册条件，限招聘实例。"
          },
          {
            "label": "北京清华长庚医院｜护理质量管理",
            "href": "https://www.btch.edu.cn/hltd/hlts/51497.htm",
            "note": "看质量监测、制度执行与反馈方式，限本机构制度。"
          }
        ]
      },
      {
        "id": "paired-employer-evidence",
        "title": "同城或同单位原件",
        "links": [
          {
            "label": "郎溪县中医院护理岗位设置名录",
            "href": "https://www.lxxzyy.net/static/upload/file/20250822/1755871348629312.pdf",
            "note": "附 1 的一线急诊临床岗位和共享专科岗位出自同院表。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "acute-care-nurses-vs-clinical-nurse-specialists",
    "locale": "en",
    "title": "Acute Care Nurses vs. Clinical Nurse Specialists: One Missing Handoff Field, Two Kinds of Accountability",
    "shortTitle": "Bedside nurse vs. CNS",
    "description": "When the same handoff field keeps going missing, an acute care nurse first makes the current patient handoff usable. A clinical nurse specialist may also provide direct care for a defined patient population, consult with bedside nurses and lead changes across units. The employer assigns approval for a unit-wide change.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "When the same handoff field keeps going missing, an acute care nurse first makes the current patient handoff usable. A clinical nurse specialist may also provide direct care for a defined patient population, consult with bedside nurses and lead changes across units. The employer assigns approval for a unit-wide change.",
      "roleA": {
        "badgeTitle": "Acute care nurse",
        "riasecLabel": "Holland top 3 SIR · profile code SI",
        "aliases": "Posted as staff nurse, ICU nurse, ED nurse, charge nurse or med-surg RN. The same license covers very different units, and orientation length varies with the unit rather than the title.",
        "keywords": "patient observation, nursing record, bedside handoff, pending follow-up"
      },
      "roleB": {
        "badgeTitle": "Clinical nurse specialist",
        "riasecLabel": "Holland top 3 SIC",
        "aliases": "Search for clinical nurse specialist or CNS. State boards set advanced practice or CNS credentials. Clinical nurse educator and nursing quality specialist are adjacent job titles with duties that can overlap.",
        "keywords": "cross-shift audit, practice gap, staff coaching, pilot measures"
      },
      "interviewBoundaryTitle": "Three questions before the first shift",
      "interviewBoundaryQuestions": [
        "Who reviews my documentation, and what counts as a missed item?",
        "If I propose a practice change, who approves a pilot and how is it evaluated?",
        "Does this title carry an APRN license, or is it an internal assignment? Which document says so?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SI and SIC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One unit, a shift loop and a practice loop",
      "summary": "The shift loop closes inside a shift. The practice loop collects evidence across shifts. They meet where nursing leadership decides whether a change gets a trial.",
      "ariaLabel": "Division of work between bedside handoff and unit practice improvement",
      "leftZoneTitle": "Shift side",
      "leftSteps": [
        {
          "title": "Observe and chart",
          "detail": "Record vitals, medications and responses at the required interval, with time and action on any change"
        },
        {
          "title": "Name the follow-up",
          "detail": "Write the repeat item, its due time and the person who owns it; no verbal-only tasks"
        },
        {
          "title": "Hand off at the bedside",
          "detail": "Confirm lines, drips and pending items face to face; the handoff is not closed until the receiving nurse agrees"
        }
      ],
      "centerZoneTitle": "One nursing record and one handoff sheet",
      "upperBridge": {
        "title": "Approved pilot to shift staff",
        "line1": "Cross-shift comparison result",
        "line2": "Pilot scope and approving manager"
      },
      "lowerBridge": {
        "title": "Shift records to practice lead",
        "line1": "Shift observations and interventions",
        "line2": "Pending rechecks and deadlines"
      },
      "rightZoneTitle": "Practice side",
      "rightSteps": [
        {
          "title": "Sample the sheets",
          "detail": "Pull handoffs from several shifts and score them against one checklist"
        },
        {
          "title": "Locate the break",
          "detail": "Separate a missing field from a field nobody fills in, and a form gap from a habit"
        },
        {
          "title": "Propose and coach",
          "detail": "Offer the change with its measures, then train staff once leadership approves a pilot"
        }
      ]
    },
    "matrix": {
      "title": "Same unit, different time horizon of responsibility",
      "summary": "Seven dimensions: scope of accountability, record object, deliverable, cost of error, rhythm, entry route and the step most likely to overreach. Five show by default.\n\nCalifornia’s nursing board describes three spheres of CNS practice: patients, nursing personnel and organizations. A posting can combine direct patient care, consultation or education for staff, and a program to improve care. Ask which population it covers, how much time is on the unit and how outcomes are reviewed. The title alone does not tell you which tasks take most of the week.\n\nTwo University of Kansas Health System postings make the distinction concrete. Its Kansas City emergency department RN listing assigns direct nursing and coordination of care and education. The system’s acute-care CNS listing at Wescoe Pavilion assigns consultation, mentoring and improvement across patients, nurses and the system. Those are employer examples. Ask which unit owns the care record and which team owns a documented practice change.\n\nBoston Children’s Hospital lists bedside registered nurses and clinical nurse specialists on the same medical-surgical ICU team. Its team guide assigns the bedside RN responsibility for the patient’s nursing care and describes the CNS working with bedside nurses to maintain quality. Ask which outputs you own at shift change and which improvement work carries across shifts. This is a pediatric ICU example and cannot establish the authority to change a form or conduct a pilot at another hospital.\n\nAsk how each job gets feedback after a handoff. An RN might need to see which report field the incoming team could use. An improvement lead needs a way to collect feedback across shifts, record any unresolved questions and take the proposed change back to the team that can approve it.",
      "roleAColumn": "Acute care nurse",
      "roleBColumn": "CNS role",
      "expandButtonLabel": "Show 2 more: Entry route and checks, Where people overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "scope",
          "dimension": "What you answer for",
          "roleA": "This assignment, this shift: what you saw, what you did, what the next nurse must continue.",
          "roleB": "A recurring problem: which shifts break, at which step, and whether a fix can be measured.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "What the record holds",
          "roleA": "Nursing notes, handoff sheet, pending rechecks with due times, receiving nurse's confirmation.",
          "roleB": "Sampling frame, gap counts, root-cause description, proposal and measures.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What gets delivered",
          "roleA": "A handoff the next nurse can act on, including what is unfinished and who owns it.",
          "roleB": "A proposal leadership can decide on, with pilot scope and two computable measures.",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "Cost of a mistake",
          "roleA": "A missed item changes when a patient gets reassessed, which is a safety event, not a paperwork note.",
          "roleB": "A proposal blind to staffing burns hours and teaches the unit to ignore the next one.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and setting",
          "roleA": "Rotating shifts with fixed handoff windows, interrupted by whatever arrives at the door.",
          "roleB": "Check whether the appointment includes teaching or quality review across shifts. Ask the unit to confirm protected project hours and coverage.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "Entry route and checks",
          "roleA": "State RN licensure or applicable practice privilege; ask how the unit assigns orientation, preceptors, specialty floats and charge duties.",
          "roleB": "Check graduate preparation and the state board route. Texas licenses CNS as an APRN role. California uses a CNS certificate and requires an active California RN license.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Where people overreach",
          "roleA": "Trading a verbal note for a written one, then treating the handoff as complete.",
          "roleB": "Changing a form or a metric without approval, so staff believe the policy already moved.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Three shifts in a row leave out who chases the repeat lab",
      "summary": "Paper setting: a 32-bed unit staffed by eight nurses on the shift. Of 12 handoff sheets sampled, three name the repeat item, its due time and its owner.",
      "triggerLabel": "One gap recurring across shifts: ",
      "triggerBody": "The handoff sheet has a pending-recheck field but no owner field. A nurse gave three rechecks verbally; the receiving nurse was admitting a new patient, and one recheck slipped to the next morning. The specialist scored 12 sheets and found 8 missing an owner.",
      "triggerCaveat": "Bed counts, staffing, sheet counts and elapsed time are paper values for practicing audit and proposal structure. They involve no real patient and no clinical decision.",
      "rows": [
        {
          "stage": "Close the shift record",
          "roleLabel": "Acute care nurse",
          "tone": "roleA",
          "verifiedFacts": "Eight nurses for 32 beds, a 1:4 assignment; one of three rechecks was chased late.",
          "openGaps": "The reason for the delay exists only in conversation; the record does not say why.",
          "actionAndApproval": "Add the recheck, its due time and its owner to the record, confirm them at the bedside, and report the delay under unit policy."
        },
        {
          "stage": "Size the gap",
          "roleLabel": "CNS",
          "tone": "roleB",
          "verifiedFacts": "Three of 12 sheets complete, 3/12 = 25%; eight missing the owner field, 8/12 ≈ 66.7%.",
          "openGaps": "The sample covers one unit over two weeks; no other unit was sampled.",
          "actionAndApproval": "Report that the template has no owner field and sampled sheets omit an owner. The review cannot determine individual causes. Compare adding a field with adding a handoff check."
        },
        {
          "stage": "Who may approve a pilot",
          "roleLabel": "Nursing leadership (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The proposal names pilot scope, a two-week window and two measures: completion rate and late-chase count.",
          "openGaps": "Whether staffing allows the check, and whether the EHR can add a field, are both unanswered.",
          "actionAndApproval": "Leadership sets scope and duration; the specialist trains and collects data; the unit manager adjusts assignments."
        }
      ],
      "recoveryAcceptanceTitle": "When this improvement would hold up",
      "recoveryAcceptanceCriteria": "The shift record is complete and confirmed by the receiving nurse; the audit states its sample and definition; the pilot has written approval, scope and dates; the same measure can be recomputed after two weeks. All four must hold.",
      "defenseLayerNote": "The difference is not who knows nursing better. It is the time horizon of accountability: one role answers for a single shift, the other answers for how a class of problem behaves across many."
    },
    "payAndCerts": {
      "title": "Pay: one published aggregate, and a title that disappears inside it",
      "summary": "Federal data publishes registered nurses as one group. The CNS title has no separate wage series, so any CNS figure is either the parent group or an employer survey.",
      "salaryHeading": "Read the statistical subject first",
      "salaryBody": "May 2025 OEWS puts registered nurses at a median of $97,550 a year: $68,940 at the 10th percentile, $80,330 at the 25th, $112,350 at the 75th and $137,470 at the 90th, from the wage survey. The separate BLS projections series places the base employment of the registered nurse group at about 3.47 million, with 5.6% projected growth for 2025–2035 and about 180,800 openings a year. Those numbers describe the registered nurse occupational group as a whole. OEWS measures straight-time gross pay for employees and excludes overtime premiums, self-employment and employer benefit costs.\n\nClinical nurse specialists do not get their own line. O*NET carries the occupation at 29-1141.04 but shows the parent registered nurse aggregate for wages and employment, which is why a search for a CNS salary tends to return the same $97,550. That figure is the federal registered-nurse occupational median, which includes a range of settings and roles. In a CNS offer, ask the employer to identify the grade, covered population and any written certification premium. Check the actual contract for what is guaranteed.\n\nThe distribution matters more than the median here, and part of it is visible in the industry cuts. BLS reports industry medians of $100,220 for registered nurses in hospitals (NAICS 622) and $84,300 in nursing and residential care facilities (NAICS 623), on the same national basis. That $15,920 difference is an industry comparison, not a shift or specialty premium. Differential pay, per-diem rates and union scales are set by the employer, and this data does not quantify them, so ask the unit for its shift differential schedule rather than assuming a figure. Compare two timelines before comparing annual cash. An RN offer can identify a paid orientation and the transition to unit shifts. A CNS route may also require graduate study and supervised hours. California’s Board lists several education pathways. Ask the specific program for duration, tuition, placement travel and fees, subtract guaranteed employer reimbursement, and check how many paid shifts you can keep during it.",
      "certs": [
        {
          "name": "RN license, then unit authorization",
          "officialScope": "An RN practices under the applicable state license or compact privilege. State boards specify eligibility for licensure and renewal. The NCLEX-RN belongs to the licensure route. Within the legal scope, employers set orientation and competency requirements for medication assignments, charge duties and specialty floats.",
          "workplaceBoundary": "For an offer, separate state practice authority from facility assignments and any preceptorship. Ask which staff the unit requires to complete supervised practice and how it documents readiness for each assignment.",
          "verificationTips": "Ask which assignments require competency review, who completes it and whether supervised shifts are paid."
        },
        {
          "name": "Clinical nurse specialist: compare the state application routes",
          "officialScope": "Texas lists clinical nurse specialist as an APRN role and specifies education, certification and licensure requirements. California BRN requires a current, clear and active California RN license for CNS certification and publishes multiple methods of qualifying.",
          "workplaceBoundary": "Check the state authorization for the activity in question. Unit practice changes also need the applicable approval inside the nursing organization.",
          "verificationTips": "Ask for the state license category in writing, then ask separately which committees the role may bring proposals to.",
          "officialLinks": [
            {
              "label": "California BRN clinical nurse specialist application instructions",
              "href": "https://www.rn.ca.gov/pdfs/applicants/cns-instruct.pdf",
              "note": "General eligibility and the application methods."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four items to settle before accepting",
      "interviewChecklistQuestions": [
        {
          "label": "Assignment",
          "question": "What is the typical assignment ratio, and how does it change on nights?"
        },
        {
          "label": "Orientation",
          "question": "How long is orientation, and who signs off before I take a full assignment?"
        },
        {
          "label": "Documentation",
          "question": "Who audits my charting, and what counts as a missed item?"
        },
        {
          "label": "Authority",
          "question": "If I propose a practice change, which council reviews it and how long does a pilot run?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the shifts you can carry, and the work you want to own",
      "summary": "Skills and conditions are ticked separately. Holding a shift means accepting interruption; shaping practice means accepting rejection.",
      "skillsHeading": "Work I want to own",
      "skillsOptions": [
        {
          "id": "charting",
          "track": "roleA",
          "label": "Chart so the next nurse can act",
          "summary": "Willing to write time, value and response instead of \"continue to monitor\".",
          "interviewQuestions": [
            "Which fields does the unit treat as mandatory?"
          ]
        },
        {
          "id": "handoff",
          "track": "roleA",
          "label": "Hand off to a person, not a hallway",
          "summary": "Willing to confirm each pending item and its owner before leaving.",
          "interviewQuestions": [
            "Is handoff done at the bedside with a standard tool?"
          ]
        },
        {
          "id": "audit",
          "track": "roleB",
          "label": "Audit with one ruler",
          "summary": "Willing to fix the checklist and the sample size before scoring anything.",
          "interviewQuestions": [
            "How is the audit sample sized, and who reviews the results?"
          ]
        },
        {
          "id": "proposal",
          "track": "roleB",
          "label": "Write a proposal that can be approved",
          "summary": "Willing to state pilot scope, duration and two measures that can be recomputed.",
          "interviewQuestions": [
            "Which committee approves a practice pilot?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can sustain",
      "conditionsOptions": [
        {
          "id": "rotation",
          "track": "roleA",
          "label": "Rotating shifts",
          "summary": "Accepts nights, weekends and a body clock that moves with the schedule.",
          "interviewQuestions": [
            "How is night differential paid, and how many nights run in a row?"
          ]
        },
        {
          "id": "interruption",
          "track": "roleA",
          "label": "Constant interruption",
          "summary": "Accepts that the plan for the shift will be rewritten by admissions.",
          "interviewQuestions": [
            "Who decides to hold admissions when staffing drops?"
          ]
        },
        {
          "id": "project",
          "track": "roleB",
          "label": "Project time that survives",
          "summary": "Accepts meetings and coaching blocks, provided clinical coverage does not erase them.",
          "interviewQuestions": [
            "Is project time protected on the schedule, or absorbed by staffing?"
          ]
        },
        {
          "id": "rejection",
          "track": "roleB",
          "label": "Proposals that come back",
          "summary": "Accepts a no on staffing grounds and revises rather than escalating.",
          "interviewQuestions": [
            "Is there a written record of why a proposal was declined?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask for one handoff failure: who caught it, what was added to the record, and whether the form changed."
      ],
      "crossTrackNote": "Try naming one unresolved handoff item and its next owner. Then read a week of simulated audit results and decide which handoff field deserves review. If the second task fits, ask whether the CNS schedule includes time to follow cases across shifts.",
      "offlinePrintHint": "Print it and write down the number of consecutive nights you can absorb, then compare it with the unit's posted rotation."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: a handoff or a pilot proposal",
      "summary": "Choose either track. Both tracks report who can resolve H07 and who must approve the form change and pilot.",
      "publicLinksHeading": "Public sources to check against: ",
      "publicLinks": [
        {
          "label": "AHRQ handoff primer",
          "href": "https://psnet.ahrq.gov/primer/handoffs",
          "note": "See the I-PASS action list and synthesis by receiver. Use only for interpreting a simulated record."
        },
        {
          "label": "AHRQ TeamSTEPPS measurement",
          "href": "https://www.ahrq.gov/teamstepps-program/curriculum/implement/pre/measure.html",
          "note": "See how a team chooses and tracks measures. The role and record counts in the exercise are simulated."
        }
      ],
      "factSummaryHeading": "Exercise material (paper setting): ",
      "taskA": {
        "title": "Shift track: complete one handoff",
        "instruction": "Compute the nurse-to-bed ratio. Record the index check, due time, owner and acknowledgment status on H07. Name who can approve both the form change and the pilot."
      },
      "taskB": {
        "title": "Practice track: draft a proposal",
        "instruction": "Compute both audit rates. Propose one measure to repeat in the same unit after two weeks. State who can acknowledge H07 and who must approve the form change and pilot."
      },
      "rubricTitle": "Self-check: two ratios and one authority line",
      "rubricHeading": "Three items per track: two shared plus your own",
      "rubricPassRule": "Both shared items and the item for your chosen track must hold. Any figure that contradicts the material goes back.",
      "rubricItems": [
        "Shared: keep H07 pending acknowledgment by the receiving nurse, and keep the form change and pilot pending approval.",
        "Shared two | Both form changes and the pilot need written approval from nursing leadership. The specialist only proposes.",
        "Shift track | Label 8 nurses to 32 beds as a simulated 1:4 nurse-to-bed ratio. Record H07, the index check, 4:20 p.m., Jo Lin and acknowledgment pending.",
        "Practice track | Report 3/12 complete (25%) and 8/12 missing an owner (about 66.7%). Propose a repeat check in the same unit after two weeks."
      ],
      "sampleAnswerALabel": "Shift track response: ",
      "sampleAnswerA": "The recorded ratio is 8 nurses to 32 beds, or 1:4. Jo Lin matches the signed attachment to H07’s index by 4:20 p.m. H07 remains open until the receiving nurse acknowledges it. The specialist proposes. Nursing leadership must approve both the form change and the pilot in writing.",
      "sampleAnswerBLabel": "Practice track response: ",
      "sampleAnswerB": "Completion is 3/12 = 25%; missing an owner is 8/12 ≈ 66.7%. Propose a two-week pilot in the same unit and recalculate completion using the existing definition. The specialist proposes. Nursing leadership must approve the form change and pilot in writing. H07 remains open pending the receiving nurse’s acknowledgment.",
      "factSummary": "Sample. A 32-bed unit with eight nurses on the shift. Twelve handoff sheets were scored: three name the recheck, its due time and its owner; eight omit the owner.\n\nRules. A handoff must name the recheck, the due time and the owner. A missing item is corrected face to face before the shift ends. Nursing leadership must approve any form change or two-week trial in writing. The specialist proposes and trains.\n\nThe omissions can overlap. Compute only the given measures and state leadership’s approval responsibility on either track.\n\nPaper record H07 is supplied separately from the audit totals. The pending recheck is to match a signed handoff attachment to the packet index. It is due at 4:20 p.m. that day. The assignment slip identifies receiving nurse Jo Lin as its owner. H07 has an empty acknowledgment line. This fixture concerns documentation only and contains no clinical instruction."
    },
    "tools": {
      "title": "Decide whether you answer for a shift or for a pattern",
      "summary": "One signature closes a handoff; one proposal closes a gap. Four entries, chosen by where you are.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Shift duty versus practice duty",
          "description": "Place time horizon, record object and approval chain side by side.",
          "purposeHint": "Both postings say nursing and neither says who can change a protocol.",
          "ctaLabel": "Compare both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Unit interview question sheet",
          "description": "Turn ratios, orientation, chart review and approval paths into questions.",
          "purposeHint": "You are interviewing for a unit or a quality role and cannot see where authority ends.",
          "ctaLabel": "Open the question sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Care-and-structure preference scan",
          "description": "See whether you would rather hold a bedside or rework a process.",
          "purposeHint": "You want clinical work but are unsure which side of it.",
          "ctaLabel": "Take the scan",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Rotation and project-load profile",
          "description": "Assess how you handle nights, interruption and long approval cycles.",
          "purposeHint": "You are ready to apply but unsure about the schedule.",
          "ctaLabel": "View your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual occupation pages",
      "profileLinks": [
        {
          "label": "Acute care nurses",
          "href": "/en/career/jobs/acute-care-nurses"
        },
        {
          "label": "Clinical nurse specialists",
          "href": "/en/career/jobs/clinical-nurse-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "is-cns-np",
        "question": "Is a clinical nurse specialist the same as a nurse practitioner?",
        "answer": "The roles are distinct. Compare the population, required education and whether the posting assigns direct patient management, consultation or unit-wide improvement. Check the specific state’s APRN categories and the employer’s stated privileges before assuming either role may prescribe."
      },
      {
        "id": "pick",
        "question": "How do I choose between bedside and specialist work?",
        "answer": "Ask what you want to answer for at the end of a week. Bedside means a set of patients and a handoff that has to be clean today. Specialist work means a pattern that takes months to shift and several approvals to test. The interest codes differ by one letter, which reflects more structured comparison work, not seniority.\n\nCompare two sample work assignments from the University of Kansas Health System. The emergency RN posting describes coordination of care and education with patients, families and care teams. The full-time day CNS posting includes mentoring, evidence-based practice and quality improvement. When comparing offers, check how much time is protected for teaching or project follow-up and whether there is an assigned unit, a cross-unit remit, or a mix. These postings describe specific jobs; schedules and scopes vary by employer and department."
      },
      {
        "id": "entry-route",
        "question": "What do units actually verify before hiring?",
        "answer": "Confirm the RN authority for the intended work location and the employer’s unit orientation. Texas CNS licensure uses an eligible RN license or multistate privilege plus the Texas APRN route. California’s CNS certificate requires an active California RN license and the Board’s applicable application pathway. Graduate preparation and certification documents depend on the state route."
      },
      {
        "id": "pay-scope",
        "question": "How should I compare shift and specialist offers?",
        "answer": "Compare the offered pay grades and the paid shift pattern. The May 2025 national OEWS $97,550 median applies to the registered nurse occupation as a whole. It does not price either acute care nursing or clinical nurse specialist work separately.\n\nBreak each offer into base pay, guaranteed hours, differentials, education support and contingent stipends. Ask whether the shift grade credits precepting or responsibility for complex handoffs. For a specialist post, ask how complex care, practice evaluation and project ownership enter the grade. A job that merely gathers audit forms with no feedback or participation may not build those qualifications. Annualize guaranteed pay for the same metro and grade. If training is part of the move, put both offers on a 12-month calendar and confirm which course or placement weeks allow paid work. Model nights, tuition and travel separately."
      },
      {
        "id": "change-form",
        "question": "Can a specialist just fix the handoff form?",
        "answer": "No. The form belongs to the unit or the nursing department, and a change has to be approved and communicated with a start date so staff know which version applies. A specialist can show the gap, propose three options and run the training, but changing the document alone creates a second version in circulation."
      },
      {
        "id": "ai",
        "question": "What can AI do in these roles?",
        "answer": "It can structure and surface: parsing handoff text into fields, counting missing owners across a sample, assembling a timeline from several shifts, drafting a proposal skeleton. It cannot assess a patient or approve a practice change. Every flagged omission still needs a person to check the original record, because the note may be complete in a place the model did not read."
      },
      {
        "id": "switch",
        "question": "What transfers from bedside to a specialist role?",
        "answer": "Credibility with staff and a working knowledge of where documentation breaks. What has to be added is sampling design, measure definitions and the approval route. Moving the other way means re-entering orientation and proving independent practice again, which some specialists find harder than the clinical content."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Task and role references",
        "links": [
          {
            "label": "O*NET OnLine | 29-1141.01",
            "href": "https://www.onetonline.org/link/details/29-1141.01",
            "note": "Task and context detail for acute care nurses."
          },
          {
            "label": "O*NET OnLine | 29-1141.04",
            "href": "https://www.onetonline.org/link/details/29-1141.04",
            "note": "Task detail for clinical nurse specialists; wage and employment data follow the parent group."
          },
          {
            "label": "O*NET interest classification data",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC source: SI and SIC."
          },
          {
            "label": "NCSBN clinical nurse specialist role",
            "href": "https://ncsbn.org/nursing-regulation/practice/aprn/aprn-consensus-model-toolkit.page",
            "note": "See Scope of Practice → Clinical Nurse Specialist; advanced practice framework, subject to state authorization."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection tables",
        "links": [
          {
            "label": "BLS OEWS national tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 estimates; registered nurses appear as one occupation."
          },
          {
            "label": "BLS projections for registered nurses",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 growth and average annual openings for the licensed group."
          },
          {
            "label": "BLS Occupational Requirements Survey: Registered Nurses",
            "href": "https://www.bls.gov/ors/factsheet/pdf/registered-nurses.pdf",
            "note": "This ORS profile includes CNS in the RN family. Its requirements measures are distinct from the OEWS wage survey."
          }
        ]
      },
      {
        "id": "licensure",
        "title": "Licensure and advanced practice",
        "links": [
          {
            "label": "NCSBN NCLEX-RN test plan",
            "href": "https://nclex.com/test-plans.page",
            "note": "Exam content outline used by state boards."
          },
          {
            "label": "Texas Board of Nursing APRN page",
            "href": "https://www.bon.texas.gov/applications_advanced_practice_registered_nurse.asp.html",
            "note": "One state's APRN categories, including CNS, with education and certification conditions."
          },
          {
            "label": "California BRN clinical nurse specialist application instructions",
            "href": "https://www.rn.ca.gov/pdfs/applicants/cns-instruct.pdf",
            "note": "Active California RN license and alternative CNS application methods."
          }
        ]
      },
      {
        "id": "clinical-nurse-specialist-practice",
        "title": "Clinical nurse specialist practice and patient scope",
        "links": [
          {
            "label": "California BRN clinical nurse specialist practice",
            "href": "https://www.rn.ca.gov/practice/cns.shtml",
            "note": "California’s direct and indirect care, nursing personnel, and organization scope."
          },
          {
            "label": "Texas Board of Nursing position statements",
            "href": "https://bon.texas.gov/practice_bon_position_statements_content.asp",
            "note": "The advanced practice passage lists CNS as an APRN role in Texas."
          },
          {
            "label": "California BRN advanced practice program listings",
            "href": "https://www.rn.ca.gov/education/apprograms.shtml",
            "note": "See CNS education programs, routes and the Board’s note about approval status."
          },
          {
            "label": "NIH Clinical Center: Clinical Nurse Specialists",
            "href": "https://www.cc.nih.gov/nursing/cns",
            "note": "Public hospital example shows patient, nursing practice and organizational roles."
          }
        ]
      },
      {
        "id": "local-work-examples",
        "title": "U.S. emergency and specialist nursing employer examples",
        "links": [
          {
            "label": "University of Kansas Health System: Emergency Department RN",
            "href": "https://jobs.kansashealthsystem.com/job/kansas-city/clinical-nurse-rn-emergency-department-evergreen/38901/78443737456",
            "note": "Responsibilities describe emergency nursing, care coordination and education at the Kansas City site."
          },
          {
            "label": "University of Kansas Health System: Acute Care Clinical Nurse Specialist",
            "href": "https://jobs.kansashealthsystem.com/job/kansas-city/clinical-nurse-specialist-cns-acute-care-full-time/38901/100370083008",
            "note": "Health-system example centered on mentoring, evidence-based practice and quality improvement."
          },
          {
            "label": "Stanford Children’s Health: Pediatric Clinical Nurse Specialist",
            "href": "https://careers.stanfordchildrens.org/job/palo-alto/pediatric-clinical-nurse-specialist-picu-crrt/47520/102822657712",
            "note": "Palo Alto specialist posting includes education, consultation and practice development and asks for California BRN CNS recognition."
          }
        ]
      },
      {
        "id": "local-employer-records",
        "title": "Same-market employer records",
        "links": [
          {
            "label": "Boston Children’s Hospital MSICU Care Team",
            "href": "https://www.childrenshospital.org/sites/default/files/2025-05/msicu-information-booklet-2025.pdf",
            "note": "The care-team section identifies both bedside registered nurses and clinical nurse specialists and describes their distinct responsibilities."
          }
        ]
      }
    ]
  },
  {
    "pairId": "acute-care-nurses-vs-clinical-nurse-specialists",
    "locale": "zh-TW",
    "title": "急症護理師 vs 臨床護理專家：交班漏了一項，誰去改流程",
    "shortTitle": "急症護理 vs 臨床護理專家",
    "description": "同一欄交班資料反覆漏填時，急症護理師先確認本班需交代的事項、待複核紀錄及交接對象。臨床護理專家的工作可涉及特定病人群的專業照護、護理人員會商，以及跨單位的改善。實際承辦與試行權須查院方的聘用及權責。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一欄交班資料反覆漏填時，急症護理師先確認本班需交代的事項、待複核紀錄及交接對象。臨床護理專家的工作可涉及特定病人群的專業照護、護理人員會商，以及跨單位的改善。實際承辦與試行權須查院方的聘用及權責。",
      "roleA": {
        "badgeTitle": "急症護理師",
        "riasecLabel": "何倫 前三維 SIR · 檔案碼 SI",
        "aliases": "職缺上寫急診護理師、加護病房護理師、病房責任護理師、值班護理師。同樣是護理師，急診、加護與一般病房的排班與考核差別很大。",
        "keywords": "病情觀察、護理紀錄、床邊交接、待追蹤事項"
      },
      "roleB": {
        "badgeTitle": "臨床護理專家",
        "riasecLabel": "何倫 前三維 SIC",
        "aliases": "職缺上寫護理專家、護理品質管理師、臨床護理教育師、進階護理師。臺灣沒有一個完全對應的法定名稱，名稱相近的專科護理師屬於另一套制度。",
        "keywords": "跨班比對、流程缺口、帶訓、試辦評估"
      },
      "interviewBoundaryTitle": "到職前問清楚：紀錄誰審、改善誰准、職稱怎麼對應",
      "interviewBoundaryQuestions": [
        "我的護理紀錄由誰審閱？漏項依什麼標準認定？",
        "流程改善由誰核准試辦？試辦多久、由誰評估？",
        "這個職稱在院內屬於進階制度、教育訓練職務，還是專案任命？有無書面說明？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SI 與 SIC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "同一個病房，一條紀錄線與一條改善線",
      "summary": "紀錄線在班內結案，改善線跨班收集證據。兩條線在「這個改動要不要試辦」交給護理主管。",
      "ariaLabel": "急症護理交班與臨床護理改善的分工",
      "leftZoneTitle": "班別這一側",
      "leftSteps": [
        {
          "title": "觀察與記錄",
          "detail": "依護理級別記錄生命徵象、給藥與反應，異常寫清時間與處理"
        },
        {
          "title": "標出待追蹤",
          "detail": "把要複查的項目、時限與負責人寫進交班單，不留口頭項"
        },
        {
          "title": "床邊交接",
          "detail": "當面核對管路、給藥與待辦，接班方確認後才算交清"
        }
      ],
      "centerZoneTitle": "同一份護理紀錄與同一張交班單",
      "upperBridge": {
        "title": "跨班改善回到當班",
        "line1": "跨班比對結論",
        "line2": "試辦範圍與核准人"
      },
      "lowerBridge": {
        "title": "當班紀錄交臨床護理專家",
        "line1": "當班觀察與處置",
        "line2": "待複查項目與時限"
      },
      "rightZoneTitle": "改善這一側",
      "rightSteps": [
        {
          "title": "抽樣比對",
          "detail": "取若干班別的交班單，依同一張檢核表找缺項與位置"
        },
        {
          "title": "定位環節",
          "detail": "分清是沒寫、沒交，還是表單欄位本身不足"
        },
        {
          "title": "提案與帶訓",
          "detail": "提出改法與評估指標，報主管核准後才試辦"
        }
      ]
    },
    "matrix": {
      "title": "都在同一個病房，負責的時間跨度不同",
      "summary": "依責任範圍、紀錄對象、交付物、出錯後果、節奏、入行查核與越界點七項對照，前五項預設展開。\n\n求職先分清三層交件：面向病人的直接照護、支援團隊時的會商與教育、以及把重複缺漏改成跨班改善計畫。跨班稽核僅是其中一種工作；比對職缺時，核是否要接觸病人群、要支援幾個單位及誰負責評估改善成效。\n\n臺大醫院 2025 年急診院內平調簡則列診間照護支援、科內教學與假日排班。同院臨床護理專家的出院規劃職掌列跨科部教育、轉銜成果追蹤與照護品質。比較聘書時，可問服務範圍在單一科部或跨團隊，以及排班、追蹤責任和授權；平調簡則限當時院內甄選。",
      "roleAColumn": "急症護理師",
      "roleBColumn": "臨床護理專家",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "scope",
          "dimension": "對什麼負責",
          "roleA": "本班病人：看到什麼、做了什麼、下一班要接著看什麼。",
          "roleB": "一類反覆出現的問題：在哪幾個班別、哪個環節斷掉，怎麼改才可評估。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "護理紀錄、交班單、待複查項目與時限、接班確認。",
          "roleB": "抽樣清單、缺項統計、原因描述、方案與評估指標。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一份下一班能直接用的交接，含未完成項與負責人。",
          "roleB": "一份能交主管決定的改善提案，含試辦範圍與觀察指標。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "漏項可能影響後續追蹤。先依院方標準留紀錄，是否達通報門檻另查。",
          "roleB": "方案脫離現場會白耗人力，也讓下一次改善沒人願意配合。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "三班輪替，交接佔固定時間，突發狀況隨時打斷計畫。",
          "roleB": "查院方是否編列跨班教育或品質覆核工時，也要確認會議與臨時支援如何排班。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "先取得護理師證書並完成執業登記，再經單位帶訓與獨立值班考核。",
          "roleB": "在護理師基礎上另需進階訓練與院內任命，名稱須與院內制度對齊。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "用口頭交代代替書面紀錄，接班方沒確認就算交清。",
          "roleB": "未經核准就改表單、定指標，讓臨床以為制度已經改了。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "連續三個班別漏寫「誰去追複查結果」",
      "summary": "紙上情境：病房 32 床，當班 8 位護理師。抽查 12 份交班單，3 份寫齊待複查項目、時限與負責人。",
      "triggerLabel": "同一類漏項在不同班別重複出現：",
      "triggerBody": "交班單有「待複查」欄，但沒有「誰追」欄。當班護理師把 3 項口頭交代給接班同事，接班方忙著處理新入院病人，其中 1 項到隔天上午才被追。專家比對 12 份單子，缺負責人的有 8 份。",
      "triggerCaveat": "床數、人數、單數與追蹤時間都是紙上設定，只用來練習核對與提案結構，不涉及任何真實病人或臨床處置。",
      "rows": [
        {
          "stage": "把本班紀錄補齊",
          "roleLabel": "急症護理師",
          "tone": "roleA",
          "verifiedFacts": "當班表記為 8 位護理師對 32 床，人員與床位比 1:4；3 項待複查中 1 項延遲追蹤。",
          "openGaps": "延遲原因只有口頭說明，紀錄裡沒寫。",
          "actionAndApproval": "在護理紀錄補記待複查項目、時限與追蹤人，當面與接班方確認；延遲項依病房規定通報。"
        },
        {
          "stage": "算出漏項有多集中",
          "roleLabel": "臨床護理專家",
          "tone": "roleB",
          "verifiedFacts": "12 份交班單中 3 份完整，完整率 3/12 = 25%；缺負責人欄位 8 份，佔 8/12 ≈ 66.7%。",
          "openGaps": "抽樣只涵蓋一個病房兩週，其他單位是否同樣缺項未取樣。",
          "actionAndApproval": "出具比對說明，表單未設專欄，抽樣中有紀錄欠缺負責人。是否涉及其他因素仍待查，先比較新增欄位和交班複核。"
        },
        {
          "stage": "誰能核准試辦",
          "roleLabel": "護理主管複核（模擬）",
          "tone": "roleA",
          "verifiedFacts": "方案含試辦範圍、兩週觀察期與兩項指標：完整率、延遲追蹤次數。",
          "openGaps": "試辦期人力是否增加、系統能否加欄位，都還沒確認。",
          "actionAndApproval": "由護理主管核定試辦範圍與期間；專家負責帶訓與資料回收，病房護理長負責排班配合。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次改善站得住",
      "recoveryAcceptanceCriteria": "當班紀錄補齊並有接班確認；比對說明寫清樣本數與認定方式；試辦有書面核准、範圍與期間；兩週後能用同一標準重算完整率。四項齊備才算完成。",
      "defenseLayerNote": "兩個職務的分界不在誰更懂護理，而在責任的時間跨度：一個對這一個班別負責，一個對這類問題在多個班別的表現負責。"
    },
    "payAndCerts": {
      "title": "薪資｜一套護理職類資料，另看院方聘書",
      "summary": "勞動部發布一套「護理人員」職類統計，急症及進階護理職務應參考同一職類背景，再用聘書核對個別待遇。",
      "salaryHeading": "先看這組數字屬於哪個職類",
      "salaryBody": "勞動部職類別薪資調查 114 年 7 月與 113 年全年資料：表 3（工業及服務業全體、依職類分列）中「護理人員」平均經常性月薪 53,166 元、平均全年薪資所得 77.5 萬元；表 18 的「醫療保健及社會工作服務業」同一職類為月薪 53,265 元、全年 77.6 萬元。\n\n這個職類沒有再分急症、專科或進階職務，這裡只有一套職類觀測，沒有拆分的兩筆職務薪資。職務高低及各種津貼另向雇主核對。\n\n以同院區、職務和班別的聘書核對實際給付。淡水馬偕公告列急診輪班與加分資格，臺大醫院的專家職掌列跨科部教育與專業會商。兩份文件可用來問排班、工作時間及任務範圍。夜班、加班、進階津貼、年終和退撫各按書面條件核對，未列明的給付留白。",
      "certs": [
        {
          "name": "護理師證書與執業登記",
          "officialScope": "依《護理人員法》經考試及格取得護理師證書，並向執業所在地主管機關辦理執業登記；登記項目含執業處所，變更時應辦理變更登記。",
          "workplaceBoundary": "證書與登記解決能不能執業，不決定能不能獨立值班；獨立值班、給藥與特定技術由醫院依訓練與考核授權。",
          "verificationTips": "問清執業登記是否已辦、跨院支援怎麼登記、獨立值班前有哪些考核。"
        },
        {
          "name": "進階制度與專科護理師的區別",
          "officialScope": "臺灣的專科護理師依主管機關規定辦理甄審與訓練，屬另一套進階制度；遇到院方以臨床護理專家名義聘人，可核是協作品質、教育或專案，以及書面工作範圍，名稱與權限依院內規定。",
          "workplaceBoundary": "兩者都不能直接變更單位作業規範；改表單、改指標須經護理主管或品質委員會核定。",
          "verificationTips": "要求書面職務說明，寫清隸屬層級、可核准事項與考核指標。"
        }
      ],
      "interviewChecklistTitle": "面談要問到的四件事",
      "interviewChecklistQuestions": [
        {
          "label": "班別安排",
          "question": "三班怎麼輪？一個月幾個夜班？"
        },
        {
          "label": "帶訓與考核",
          "question": "獨立值班前要通過哪些考核？由誰簽核？"
        },
        {
          "label": "紀錄責任",
          "question": "護理紀錄由誰審閱？漏項怎麼認定？"
        },
        {
          "label": "改善權限",
          "question": "這個職務能核准什麼？改流程要走哪一級？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：能承受的班別，與想練的本事",
      "summary": "技能與條件分開勾。願意守班別的人，要接受隨時被打斷；願意做改善的人，要接受提案被退回。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "charting",
          "track": "roleA",
          "label": "把觀察寫成可交接的句子",
          "summary": "願意寫清時間、數值與處理，不用「持續觀察」帶過。",
          "interviewQuestions": [
            "病房的護理紀錄有哪些必填欄位？"
          ]
        },
        {
          "id": "handoff",
          "track": "roleA",
          "label": "把待辦交到人",
          "summary": "願意逐項確認複查時間與負責人，接班方點頭才算交清。",
          "interviewQuestions": [
            "床邊交接用統一表單還是口頭加紀錄？"
          ]
        },
        {
          "id": "audit",
          "track": "roleB",
          "label": "用同一把尺抽樣",
          "summary": "願意先定檢核表再抽單，樣本數與認定方式寫清楚。",
          "interviewQuestions": [
            "品質抽查的樣本數怎麼定？"
          ]
        },
        {
          "id": "proposal",
          "track": "roleB",
          "label": "把方案寫到能核",
          "summary": "願意寫清試辦範圍、期間與兩項可重算的指標。",
          "interviewQuestions": [
            "改善方案由哪個委員會審？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的現場條件",
      "conditionsOptions": [
        {
          "id": "rotation",
          "track": "roleA",
          "label": "三班輪替",
          "summary": "能接受夜班與假日排班，作息隨班別調整。",
          "interviewQuestions": [
            "夜班費怎麼算？連續夜班有上限嗎？"
          ]
        },
        {
          "id": "interrupt",
          "track": "roleA",
          "label": "隨時被打斷",
          "summary": "能接受計畫被新入院或突發狀況打斷，仍把紀錄補齊。",
          "interviewQuestions": [
            "人力不足時誰決定暫停收治？"
          ]
        },
        {
          "id": "project",
          "track": "roleB",
          "label": "專案與帶訓並重",
          "summary": "能接受專案期密集開會與帶訓，同時保留臨床時間。",
          "interviewQuestions": [
            "專案時間會不會被臨床任務排掉？"
          ]
        },
        {
          "id": "rejection",
          "track": "roleB",
          "label": "提案被退回",
          "summary": "能接受方案因人力或系統限制被否，再修再提。",
          "interviewQuestions": [
            "被否的方案有沒有留下理由？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次交班漏項的經驗問：誰發現、怎麼補、後來改了什麼？"
      ],
      "crossTrackNote": "比較一班交班與跨班品質工作各要花多少時間。向病房問接班人如何回簽，向具臨床護理專家職務的單位問是否有專時做資料回顧和教學、試辦須交誰書面核定。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的連續夜班上限，面談時對照對方的排班表。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上試做：交班單或改善提案",
      "summary": "任選一軌。兩軌都填 H07 及改表、試辦的狀態與權責。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "馬偕紀念醫院｜急診護理招募",
          "href": "https://www.mmh.org.tw/news_view.php?id=11076",
          "note": "核急診輪班與加分資格。此為雇主樣本。"
        },
        {
          "label": "衛福部嘉義醫院｜護理人員交班作業程序",
          "href": "https://www.chyi.mohw.gov.tw/warehouse/%7B0F39FA6F-8E0C-4F5A-A5E2-62C183E23420%7D/LC-A04-%E6%A9%9F%E6%A7%8B%E7%97%85%E6%82%A3%E8%AD%B7%E7%90%86%E4%BA%BA%E5%93%A1%E4%BA%A4%E7%8F%AD%E4%BD%9C%E6%A5%AD%E7%A8%8B%E5%BA%8F%E6%9B%B8.pdf",
          "note": "參考第 2 頁第 5.1 節的 ISBAR 交班欄位，只做模擬紀錄判讀。"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "班別軌 · 補一份交班單",
        "instruction": "算護理人員與床位比例。在 H07 填待複核事項、時限、接班人及能否結案。寫出誰核准改表及試辦。"
      },
      "taskB": {
        "title": "改善軌 · 寫一段提案",
        "instruction": "算完整率與缺負責人佔比，提一項兩週複核指標。註明 H07 待誰簽收、改表和試辦由誰核准。"
      },
      "rubricTitle": "自查：兩個比例加一條權限",
      "rubricHeading": "每軌三項：兩條共用加本軌一條",
      "rubricPassRule": "兩條共用項與所選一軌那條都成立才算完成；數值與題面不符即退回。",
      "rubricItems": [
        "共用｜H07 待接班人簽收，改表與試辦均未核准。",
        "共用二｜改表單和試辦都須護理主管書面核准，專家只提案。",
        "交班軌｜寫出 8 位護理人員對 32 床為 1:4，列 H07 索引複核、16:20、林寧及待簽收。",
        "改善軌｜完整率 3/12 為 25%，缺負責人 8/12 約 66.7%，寫明兩週試辦及同病房的複核範圍。"
      ],
      "sampleAnswerALabel": "班別軌樣答：",
      "sampleAnswerA": "8 位護理人員對 32 床，為 1:4。林寧當天 16:20 前核對 H07 索引及已簽的附件。H07 待接班人簽收，暫不結案。專家只提案，改表與試辦待護理主管書面核准。",
      "sampleAnswerBLabel": "改善軌樣答：",
      "sampleAnswerB": "完整率 3/12 為 25%，缺負責人 8/12 約 66.7%。擬在同病房試辦兩週，依原定義重算完整率。專家只提案，改表與試辦待護理主管書面核准。H07 待接班人簽收。",
      "factSummary": "抽樣情況。 某病房 32 床、當班 8 位護理師；抽查 12 份交班單，3 份寫齊待複查項目、時限與負責人，8 份缺負責人。\n\n規則。 交班單必須有待複查項目、複查時間與追蹤人三項；缺項須當面補記。改表單及試辦兩週均須護理主管書面核准，專家只能提案與帶訓。\n\n這份模擬交班查核以十二張為同一份樣本，漏填接手人和漏填其他欄位可能重疊。班次線的交件包含當班分派與待確認的欄位，照護改善線的交件包含抽查比例及兩週後可用同一標準重算的指標。有補件仍按原表填，兩線都要註明表單變更由護理主管核定。無法從樣本推回個別病人或其他時段，不做實際照護處置。\n\n另附不含病人資料的紙本例件 H07。待複核事項為將已簽交班附件對回 H07 索引；時限是接班當天 16:20。分工單載明由接班護理師林寧跟進。H07 簽收欄目前空白。例件只考紀錄與簽收，不提供照護指示。"
    },
    "tools": {
      "title": "先分清你要守一個班別，還是改一類問題",
      "summary": "一個簽名保住的是這一班交清，一個提案保住的是同類問題能被重算。四個入口依階段選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職務對照",
          "tone": "neutral",
          "title": "班別責任與改善責任",
          "description": "把時間跨度、紀錄對象與核准鏈並排看。",
          "purposeHint": "兩個職缺都寫護理，看不出誰能改流程時使用。",
          "ctaLabel": "對照兩職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "到職前的提問頁",
          "description": "把班別、帶訓、紀錄責任與核准權限寫成面談問題。",
          "purposeHint": "準備面談病房或護理品質職缺，怕問不清權限時使用。",
          "ctaLabel": "打開提問頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "照護與規範偏好自評",
          "description": "看你更願意守在床邊，還是更願意整理流程。",
          "purposeHint": "兩個方向都想試，先確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "輪班與專案節奏測驗",
          "description": "梳理你對夜班、打斷與專案週期的接受度。",
          "purposeHint": "想進臨床但不確定受不受得了輪班時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "急症護理師",
          "href": "/zh-TW/career/jobs/acute-care-nurses"
        },
        {
          "label": "臨床護理專家",
          "href": "/zh-TW/career/jobs/clinical-nurse-specialists"
        }
      ]
    },
    "faqs": [
      {
        "id": "is-np",
        "question": "臨床護理專家就是專科護理師嗎？",
        "answer": "不是。專科護理師在臺灣有主管機關規定的甄審與訓練制度，正式使用職稱要有證書。高雄榮總的外傷科徵才列出急診、外傷病房與加護病房的工作場域，是單一雇主例子。遇到院方以臨床護理專家名義聘人，可核是協作品質、教育或專案，以及書面工作範圍。名稱相近但制度不同，要看書面職務說明與院內進階規定，不能憑職稱互推權限。"
      },
      {
        "id": "choose",
        "question": "床邊與改善兩條路怎麼選？",
        "answer": "看你想對什麼交代。願意對當班病人的觀察與交接負責、接受輪班與隨時被打斷，選床邊；願意跨班比對、寫方案、帶訓同事，且能接受提案要層層核定，選改善。本站展示的興趣前三項分別為 SIR 與 SIC。聘任層級和資格另查。"
      },
      {
        "id": "entry",
        "question": "入行要準備什麼？",
        "answer": "先取得護理師證書並辦理執業登記；個別單位的工作安排另核訓練與院內授權。馬偕淡水急診的甄選樣本要求護理師證書，急救證照列為優先，班別包括白班、小夜和必要的大夜支援。臨床改善方向可看臺大醫院的臨床護理專家職掌，例如出院準備、跨科部教育和轉銜品質。核職缺時分開看法定專科護理師資格、院內臨床專家職務及品質工作任命，並確認各自負責的範圍。"
      },
      {
        "id": "pay",
        "question": "如何比較急症病房與臨床專員的薪資？",
        "answer": "先按聘書比薪級與班表。勞動部表 18「醫療保健及社會工作服務業」的護理人員，114 年 7 月平均經常性薪資為新臺幣 53,265 元，113 年平均全年薪資所得為 77.6 萬元，沒有分列急症病房與臨床護理專家。\n\n比較同院區層級、同工時的固定薪級和有條件給付。急症班別逐一列夜班、輪班與臨床指導津貼；專員另核複雜個案支持、護理實務評估及改進專案是否進職等或專案分工。只有彙整稽核表、無法參與檢視和改進的職缺，不一定能累積專科責任。以保證月薪和發薪月數折成年額，再用同樣的值勤時數另計津貼、進修及交通。"
      },
      {
        "id": "form",
        "question": "專家能不能直接改交班表單？",
        "answer": "不能。表單屬於病房或護理部的作業規範，改動要經主管或品質委員會核定，並公告適用版本與生效日。專家的權限是比對證據、提出方案、帶訓與回收資料；擅自改會出現兩個版本同時流通，反而製造新的漏項。\n\n可用臺大醫院護理品質管理小組的公開職掌當例子：有品管專責護理師，也有主管與督導，評核包含流程、成果與特殊問題。成大醫院則曾招募血液透析室的品質管理個管師。應聘時先核工作是提報指標、帶試行或主持正式核定；這三種安排可由不同職位承接。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手哪些工作？",
        "answer": "能接手的是整理與提示：把交班文字拆成欄位、統計缺項分布、把多班紀錄併成時間線、起草方案初稿。不能接手的是判斷與簽核：病人狀況怎麼處理、方案能不能試辦，都要有資格的人核對後決定。模型標出的缺項仍要回到原紀錄確認。"
      },
      {
        "id": "switch",
        "question": "從床邊轉改善方向，要補什麼？",
        "answer": "要補三塊：抽樣與檢核表設計、指標認定方式（完整率怎麼算、樣本怎麼取）、以及提案與核准流程。能帶走的是對一線節奏的理解，知道哪個環節最容易漏。反過來從改善轉床邊，要重跑獨立值班考核與技術驗證，還要重新適應輪班。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local-occupation-evidence",
        "title": "臺灣醫院徵才與專科護理執業原件",
        "links": [
          {
            "label": "高雄榮總：外傷醫學科專科護理師徵才",
            "href": "https://www.vghks.gov.tw/News_Content.aspx?n=C03011BF96C680C4&s=3728FABC638314F2",
            "note": "院方樣本同列急診、外傷病房、加護病房及輪值。"
          },
          {
            "label": "專科護理師於醫師監督下執行醫療業務辦法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020185",
            "note": "查醫師監督及醫療機構的適用範圍。"
          }
        ]
      },
      {
        "id": "tw-wage",
        "title": "職類薪資與分類出處",
        "links": [
          {
            "label": "勞動部職類別薪資調查 PSDN 查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "表 3 為工業及服務業全體、依職類分列；表 18 為醫療保健及社會工作服務業。職類「護理人員」涵蓋急症與進階護理工作，兩職共用同一職類值，非職稱專屬。"
          },
          {
            "label": "主計總處職業標準分類",
            "href": "https://www.stat.gov.tw/public/Attachment/05320393571.pdf",
            "note": "職類層級與細類職稱的對照依據。"
          },
          {
            "label": "勞動部表 3｜護理人員",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "第 37 列為全體調查行業該職類。"
          },
          {
            "label": "勞動部表 18｜醫療保健及社會工作服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "第 17 列為該行業內護理人員。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜29-1141.01",
            "href": "https://www.onetonline.org/link/details/29-1141.01",
            "note": "美國急症護理任務與工作情境。"
          },
          {
            "label": "O*NET OnLine｜29-1141.04",
            "href": "https://www.onetonline.org/link/details/29-1141.04",
            "note": "美國臨床護理專家任務條目；薪資與就業沿用註冊護理師合併口徑。"
          },
          {
            "label": "O*NET 興趣類型原始資料",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代碼來源：SI 與 SIC。"
          }
        ]
      },
      {
        "id": "law",
        "title": "執業與進階制度",
        "links": [
          {
            "label": "全國法規資料庫｜護理人員法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020166",
            "note": "證書、執業登記與變更登記的規定位置，引用前核最新修正。"
          },
          {
            "label": "衛福部護理及健康照護司",
            "href": "https://dep.mohw.gov.tw/DONAHC/",
            "note": "專科護理師甄審與進階制度相關公告的發布入口。"
          }
        ]
      },
      {
        "id": "tw-role-authority",
        "title": "臺灣資格與權責原文",
        "links": [
          {
            "label": "護理人員法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020166",
            "note": "第 7 條之 1 是臺灣專科護理師制度的母法依據。"
          },
          {
            "label": "專科護理師分科及甄審辦法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020081",
            "note": "臺灣資格與美國 CNS 不應以譯名直接等同。"
          }
        ]
      },
      {
        "id": "employer-and-work-products",
        "title": "臺灣護理品質工作與徵才資料",
        "links": [
          {
            "label": "臺大醫院護理部：護理品質管理小組職掌",
            "href": "https://www.ntuh.gov.tw/nurse/Fpage.action?fid=5481&muid=7720",
            "note": "醫院原件提供品管護理師配置及組織、流程與成果評核工作。"
          },
          {
            "label": "成大醫院：血液透析室品質管理個管師甄選",
            "href": "https://personnel.hosp.ncku.edu.tw/p/406-1006-272972%2Cr2667.php?Lang=zh-tw",
            "note": "特定醫院公開的徵才樣本，與專科護理師法定名稱分開。"
          },
          {
            "label": "馬偕紀念醫院：淡水院區急診護理師",
            "href": "https://hcreg.mmh.org.tw/news_view.php?id=11076",
            "note": "2026 年 11 月院方公開樣本。核對急診護理證書、臨床照護與三班；急救證照列為優先條件。"
          },
          {
            "label": "臺大醫院護理部：臨床護理專家工作職掌",
            "href": "https://www.ntuh.gov.tw/nurse/Fpage.action?fid=8244&muid=7684",
            "note": "同院角色樣本包含整合出院準備、跨科部教育與轉銜品質，不能代替法定的專科護理師甄審。"
          }
        ]
      },
      {
        "id": "tw-emergency-records",
        "title": "臺灣急診招募及公開交班程序",
        "links": [
          {
            "label": "馬偕紀念醫院｜急診護理招募",
            "href": "https://www.mmh.org.tw/news_view.php?id=11076",
            "note": "核急診輪班與加分資格。此為雇主樣本。"
          },
          {
            "label": "衛福部嘉義醫院｜護理人員交班作業程序",
            "href": "https://www.chyi.mohw.gov.tw/warehouse/%7B0F39FA6F-8E0C-4F5A-A5E2-62C183E23420%7D/LC-A04-%E6%A9%9F%E6%A7%8B%E7%97%85%E6%82%A3%E8%AD%B7%E7%90%86%E4%BA%BA%E5%93%A1%E4%BA%A4%E7%8F%AD%E4%BD%9C%E6%A5%AD%E7%A8%8B%E5%BA%8F%E6%9B%B8.pdf",
            "note": "參考第 2 頁第 5.1 節的 ISBAR 交班欄位，只做模擬紀錄判讀。"
          }
        ]
      },
      {
        "id": "tw-hospital-roles",
        "title": "臺灣醫院的進階護理職務",
        "links": [
          {
            "label": "臺大醫院｜臨床護理專家職掌",
            "href": "https://www.ntuh.gov.tw/nurse/Fpage.action?fid=8244&muid=7684",
            "note": "列轉銜照護、跨科部在職教育與專業會商。這是院方職務設計。"
          },
          {
            "label": "臺大醫院｜2025 年急診醫學部護理師平調簡則",
            "href": "https://www.ntuh.gov.tw/ckfinder_file/ntuh/files/20251016%E6%80%A5%E8%A8%BA%E9%86%AB%E5%AD%B8%E9%83%A8_%E9%99%A2%E8%81%98%E8%AD%B7%E7%90%86%E5%B8%AB%28%E9%99%A2%E5%85%A7%E5%B9%B3%E8%AA%BF%29.pdf",
            "note": "同院原件。核對工作內容、工作時間與甄選資格三欄，公告限現任院聘護理師及當時甄選。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "bioinformatics-scientists-vs-microbiologists",
    "locale": "zh",
    "title": "生物信息学科学家 vs 微生物学家：记录重复时，谁能确认编号",
    "shortTitle": "生物信息 vs 微生物",
    "description": "同一份环境监测数据，一个负责让结果可复现、版本可追，一个负责说清样本、培养条件与报告限度。本文比较分析输出的责任、检测结论的签字权、记录冲突怎么回溯，并给一份含完整率与重复行的纸面核对。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一份样本在登记簿和结果表出现两个编号，谁查重复、谁能签发？生物信息学科学家交付可复现的分析：数据从哪来、用了哪版流程与参数、哪些记录被排除、别人照着能不能算出同一个数。微生物学家交付可解释的检测结论：样本取自哪里、培养或测序条件如何、结果在什么限度内成立、哪些部分不能报。前者能说“这个结果复现得出来”，后者能说“这个结果代表什么”，两句话不能互相替代。",
      "roleA": {
        "badgeTitle": "生物信息学科学家",
        "riasecLabel": "霍兰德 前三维 ICR",
        "aliases": "招聘里写作生信分析员、计算生物学研究员、基因组数据分析师、生物统计程序员。有的岗位偏方法开发，有的只做流程运维，写代码的比例差别很大。",
        "keywords": "分析流程、版本记录、可复现性、数据溯源"
      },
      "roleB": {
        "badgeTitle": "微生物学家",
        "riasecLabel": "霍兰德 前三维 IRC",
        "aliases": "招聘里写作微生物检验员、环境微生物研究员、菌种工程师、发酵工艺研究员。科研、监测与临床检验三种去向，报告权限完全不同。",
        "keywords": "样本登记、培养条件、结果判读、报告限度"
      },
      "interviewBoundaryTitle": "入职前问清三件事：谁出数、谁判读、谁签报告",
      "interviewBoundaryQuestions": [
        "分析流程由谁维护？参数改动要不要留审批记录？",
        "检测结论由谁签？分析岗能不能在报告上署名？",
        "样本登记与分析结果冲突时，按哪一方的记录更正？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ICR 与 IRC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。 顺序只反映侧重：一侧更靠常规型的流程与版本管理，一侧更靠现实型的样本与实验操作。"
    },
    "topology": {
      "title": "一份样本从登记到报告，要过实验与分析两道",
      "summary": "实验线管样本与结果判读，分析线管数据与可复现。两条线在“这份报告用哪一版结果”这个节点对齐。",
      "ariaLabel": "微生物检测与生物信息分析的分工与交接",
      "leftZoneTitle": "分析这一侧",
      "leftSteps": [
        {
          "title": "核输入",
          "detail": "比对样本表与读数文件，确认编号、批次与缺失项"
        },
        {
          "title": "跑流程",
          "detail": "固定流程版本与参数，记录运行环境与中间文件"
        },
        {
          "title": "交可复现结果",
          "detail": "给出脚本、参数与排除清单，让第三方能重算出同一结果"
        }
      ],
      "centerZoneTitle": "同一份样本编号与同一版结果表",
      "upperBridge": {
        "title": "数据上传",
        "line1": "原始读数与质控指标",
        "line2": "样本元数据与批次"
      },
      "lowerBridge": {
        "title": "结果回传",
        "line1": "分析输出与版本号",
        "line2": "判读范围与报告限制"
      },
      "rightZoneTitle": "实验这一侧",
      "rightSteps": [
        {
          "title": "交首份数据包",
          "detail": "用已登记样本和质控结果形成首份原始读数及批次表，交生信复核"
        },
        {
          "title": "追查数据缺项",
          "detail": "保留采样时间、保存条件及批次记录，回查编号或质控缺件"
        },
        {
          "title": "判读与报告",
          "detail": "用回传分析版本核对结果，在已验证范围内具名记录报告限制"
        }
      ]
    },
    "matrix": {
      "title": "都跟同一批数据打交道，签的不是同一句话",
      "summary": "按责任对象、记录核心、交付物、出错后果、节奏、入行与越界点七项对照，前五项默认展开。\n\n复旦大学一则微生物组研究助理启事同时要求研究记录、数据分析和实验支持。北京大学成都前沿交叉生物技术研究院另一则生物信息学研究科学家启事列出博士学历及跨团队研究要求。两则的职级和项目不同。选岗时可以据此追问：谁交原始记录、谁编写分析报告、谁复核报告中的结论。\n\n中科院东北地理与农业生态研究所公开的土壤微生物岗位有跨方向工作，说明分析与研究支撑也可能集中在一岗。遇到具备资质认定的机构，报告签发还要逐项核对授权范围。科研报告分工与法定检验检测报告分别查。\n\n北京量化健康在丰台分别招聘生物信息分析工程师和微生物研发工程师。前者负责数据分析交付、流程维护及客户技术支持，接受相关本科背景或同等项目经验。后者负责微生物研究记录和实验室设备维护，接受微生物、生物、医学及食品等相关本科背景。面试可分别问谁复核数据版本、谁保管研究记录，正式检测报告的签发权限另按项目和机构资质核对。这是一家企业的两份岗位说明。\n\n分析岗可用招聘所列的 Linux 与 Python 或 R 做可回查的版本记录，面谈时确认谁复核分析输出、遇到登记号冲突要查哪张表。微生物侧可问样本登记、设备记录以及检测报告签发权限分别归谁。",
      "roleAColumn": "生物信息学科学家",
      "roleBColumn": "微生物学家",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "结果能不能被第三方用同一套输入和参数重算出来。",
          "roleB": "结果在现有样本与方法下代表什么，哪里不能下结论。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "流程版本、参数、运行环境、输入清单与排除记录。",
          "roleB": "采样记录、培养或测序条件、质控数据、判读依据。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一套能重跑的分析与版本说明，含异常与排除项。",
          "roleB": "一份在限度内成立的检测结论，含不能报告的部分。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "流程错版会让整批结果不可比，返工要重跑全部样本。",
          "roleB": "判读越界会把污染或背景信号写成结论，影响处置决定。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "以电脑与会议为主，交付期集中，长任务要排队等算力。",
          "roleB": "实验室岗位要按任务的读取时点安排进度。是否在周末轮班，须查雇主的班表与交接安排。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "以招聘公告为准。北大研究岗位示例可核专业、学历、工具和分析记录要求。",
          "roleB": "用对应招聘公告核对专业和记录要求，科研与获资质检测分别看。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "在报告里写生物学结论，超出分析能支持的范围。",
          "roleB": "把一次培养结果当成全部样本的代表，忽略采样与批次限制。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "周报重算后多一行：登记卡把 B07 归在 007",
      "summary": "纸面情境：环境监测项目 96 个采样点，90 个记录完整。重算后结果表从 1,248 行变成 1,249 行。",
      "triggerLabel": "两版结果表行数不一致：",
      "triggerBody": "前一版导出 1,248 行，新版多一行 B07。模拟登记卡将 007 列为正号、B07 列为同一笔观察的别名，未记录采样时刻、存储或其他条件。",
      "triggerCaveat": "点位数、行数、编号与流程版本均为纸面设定，只用于练习核对顺序与版本说明，不对应任何真实检测项目。",
      "rows": [
        {
          "stage": "先确认行数差异从哪来",
          "roleLabel": "生物信息学科学家",
          "tone": "roleA",
          "verifiedFacts": "新版 1,249 行、旧版 1,248 行，差 1 行；96 个采样点中 90 个记录完整，完整率 90/96 = 93.75%。",
          "openGaps": "两个编号是否同源，脚本无法判断，需要实验侧确认。",
          "actionAndApproval": "暂停发布周报，输出差异清单与流程版本号，把编号冲突交实验侧核对。"
        },
        {
          "stage": "确认这两个编号指什么",
          "roleLabel": "微生物学家",
          "tone": "roleB",
          "verifiedFacts": "登记卡将两个编号指向同一笔观察。登记卡没有采样时刻、存储条件或批次质控结论。",
          "openGaps": "两种编号的记录原因、实际采样细节及批次质控状态仍待核。",
          "actionAndApproval": "出具记录判定：两号合并为一次观察，指定 007 为报告采用编号，B07 留作别名。"
        },
        {
          "stage": "版本怎么定稿",
          "roleLabel": "项目负责人复核（模拟）",
          "tone": "roleA",
          "verifiedFacts": "只合并这一条确认的重复记录，剩 1,248 行；6 个不完整点位单列，不进入汇总统计。",
          "openGaps": "编号规则是否要在下一批统一，尚未决定。",
          "actionAndApproval": "由项目负责人批准发布 1,248 行版本，附变更说明；编号规则修改另行提案。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次更正站得住",
      "recoveryAcceptanceCriteria": "差异清单写明行数与编号；合并依据来自登记卡而不是猜测；报告采用哪个编号有书面判定；不完整点位单列且不参与汇总。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂数据，而在谁能对哪句话负责：一个能说结果可复现，一个能说结果代表什么。"
    },
    "payAndCerts": {
      "title": "薪酬：只有行业均值可用，两个职业拿到同一组数字",
      "summary": "公开工资统计没有这两个职业的单列数据。科学研究和技术服务业门类均值只能作参照，不能当职业工资。",
      "salaryHeading": "先说清这是代理值",
      "salaryBody": "国家统计局 2025 年城镇单位工资表中，科学研究和技术服务业非私营单位就业人员年平均工资 182,064 元，私营单位 83,560 元。两数是行业门类均值，对应不同单位总体，不能拆为两个职业的工资。\n\n美国 2025 年 5 月 OEWS 年薪中位数 98,920 美元是生物科学家其他类（19-1029）的父组统计。O*NET 在生物信息学科学家页面展示该统计。微生物学家单职业中位数为 87,990 美元；单职业与父组范围不一。BLS 基期就业 59,600 人、2025–2035 年增长 4.7% 和年均空缺 4,300 是父组预测表指标，范围未缩到生物信息学。\n\n比同城同级岗位时，分开固定薪酬、项目绩效、补贴、计薪工时和经费期限。看定级是否考核可复现分析、实验结果责任或报告审核权；纯录入或批量清洗的岗位不一定接触最后的证据判断。",
      "certs": [
        {
          "name": "生物信息学：无统一准入，看交付记录",
          "officialScope": "研究分析岗位看具体招聘要求与可复核交付。涉及获资质检测或临床用途时，还要查该业务的规范。",
          "workplaceBoundary": "分析岗可以交付结果与流程说明，不能替代实验室出具检测结论；涉及临床用途时还须遵守相应的数据与报告管理规定。",
          "verificationTips": "问清流程由谁维护、代码是否入库、结果交付是否需要复核人签字。"
        },
        {
          "name": "微生物检测：资质随机构类型变化",
          "officialScope": "在检测机构承担出具报告职责时，按检验检测机构资质认定与人员授权的要求上岗；科研与教学岗位按单位实验室安全与生物安全管理执行。",
          "workplaceBoundary": "向社会出具具有证明作用的结果时，按适用资质认定范围核对授权签字人及其批准或备案。CNAS 认可属于需要另外辨明的机构范围，科研署名按本单位和项目要求。",
          "verificationTips": "问清实验室资质范围、我的授权项目清单，以及报告签发流程有几级复核。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "岗位重心",
          "question": "这个岗位是方法开发、流程运维，还是只做数据整理？"
        },
        {
          "label": "报告权限",
          "question": "我能签哪一类记录？检测报告由谁签发？"
        },
        {
          "label": "版本管理",
          "question": "分析流程与参数改动怎么留痕？谁能批准上线？"
        },
        {
          "label": "协作方式",
          "question": "样本登记与数据冲突时，按谁的记录更正？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的手上功夫，和能接受的现场",
      "summary": "技能与条件分开勾。愿意为复现负责的人，要接受被追问细节；愿意为判读负责的人，要接受限度约束。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "pipeline",
          "track": "roleA",
          "label": "把流程做成能重跑的",
          "summary": "愿意固定版本与参数，留下运行环境与中间文件。",
          "interviewQuestions": [
            "流程改动谁审批？回滚怎么做？"
          ]
        },
        {
          "id": "trace",
          "track": "roleA",
          "label": "把排除项写清楚",
          "summary": "愿意逐条说明哪些记录被排除、依据是什么。",
          "interviewQuestions": [
            "排除规则写在哪份文件里？"
          ]
        },
        {
          "id": "aseptic",
          "track": "roleB",
          "label": "把无菌操作做稳",
          "summary": "愿意按规程接种、对照与留样，记录试剂批号。",
          "interviewQuestions": [
            "质控不合格时怎么处理整批样本？"
          ]
        },
        {
          "id": "limit",
          "track": "roleB",
          "label": "把报告限度写进结论",
          "summary": "愿意写明方法检出限与不能报告的部分。",
          "interviewQuestions": [
            "报告模板里限度栏由谁填？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "screen",
          "track": "roleA",
          "label": "长时间对着屏幕",
          "summary": "能接受整天看代码与结果表，交付期连续加班。",
          "interviewQuestions": [
            "算力排队一般等多久？"
          ]
        },
        {
          "id": "interrupt-a",
          "track": "roleA",
          "label": "被反复追问细节",
          "summary": "能接受合作方要求复算与解释每一步参数。",
          "interviewQuestions": [
            "结果被质疑时谁出面解释？"
          ]
        },
        {
          "id": "bench",
          "track": "roleB",
          "label": "实验室站立作业",
          "summary": "能接受长时间在洁净区操作，穿戴防护不便。",
          "interviewQuestions": [
            "一天大概站几个小时？"
          ]
        },
        {
          "id": "weekend",
          "track": "roleB",
          "label": "按培养周期轮值",
          "summary": "能接受周末与节假日看样、记录生长情况。",
          "interviewQuestions": [
            "轮值怎么排？能不能调休？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次结果对不上的经历问：谁先发现、怎么定位、最后改了流程还是改了记录？"
      ],
      "crossTrackNote": "用一张有版本号的结果表和一张去标识的样本登记卡比工作。想追错误来自编号规则还是结果版本，先看生信岗；想把登记、缺项和报告流转查清楚，先看实验室岗。两边都问交出的复核件能否拿到反馈。",
      "offlinePrintHint": "打印后在空白处写下你能接受的连续加班周数，面谈时对照对方的交付周期。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面核对：两版结果表，三个数字",
      "summary": "选分析或实验室一轨，按题面核重复记录和缺项，留下该轨交件。另注明另一轨的待核状态和审批人。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "北京大学｜生物信息研究岗位招聘",
          "href": "https://aaib.pku.edu.cn/info/1008/1794.htm",
          "note": "按具名研究岗位核对项目经验与学历，限所示岗位。"
        },
        {
          "label": "市场监管总局｜检验检测机构监督检查材料",
          "href": "https://www.samr.gov.cn/zt/ndzt/2025n/sqxzjcgs/jcbz/art/2025/art_53b5a5f930534307a47ec811308cb673.html",
          "note": "第 3、5、7 项可比对资质范围、授权签字人和原始记录。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "分析轨 · 差异与版本说明",
        "instruction": "写三行：① 两版行数差与合并后行数；② 完整率（90/96）及六个待补点何时可列具体编号；③ 变更说明要写哪三项。 另列两项待签事项及各自审批人。"
      },
      "taskB": {
        "title": "实验轨 · 记录判读",
        "instruction": "写合并后行数、编号依据、正式编号及六个待补点位的处理。另列两项待签事项及各自审批人。"
      },
      "rubricTitle": "自查：三个数字加一条权限",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "rubricPassRule": "两条共用项与所选一轨那条都成立才算完成；数字与题面不符即退回。",
      "rubricItems": [
        "共用一｜行数对：1,249 − 1 = 1,248，并写明重复来源。",
        "共用二｜写明两项均未签：项目负责人核准分析发布，实验室有权人签发检测结论。",
        "分析轨｜完整率 90/96 = 93.75%，变更说明含版本、参数与排除项，另列六个待补点且不得编造编号。",
        "实验轨｜登记卡证实合并，采用正式编号 007，不完整点位单列且不汇总。"
      ],
      "sampleAnswerALabel": "分析轨样答：",
      "sampleAnswerA": "分析轨（纸面设定）：① 新版 1,249 行，合并后 1,248 行，多出的 B07 与 007 同一笔登记。② 完整率 90/96 = 93.75%。③ 变更说明写流程版本、参数改动与排除清单三项，附审批记录后再发布。 分析版本改动待项目负责人审批，检测结论尚未签发，待实验室有权人核签。 未完成的 6 个点单列待补，不进入汇总。题卡未给编号，向登记人索取列表。",
      "sampleAnswerBLabel": "实验轨样答：",
      "sampleAnswerB": "登记簿将 007 设为正式编号、B07 为同一访问别名。登记合并依据；六个资料不完整的站点另列待补，不纳入总计。 按登记簿合并一条重复后为 1,248 行。检测结论尚未签发，待实验室有权复核人核签。分析版本改动仍待项目负责人审批。",
      "factSummary": "两版结果。 旧版 1,248 行，新版 1,249 行，多出的一行编号 B07；登记卡把 B07 写为同一笔记录 007 的别名。\n\n采样与规则。 96 个采样点，90 个记录完整。规则：编号冲突以登记卡为准；不完整点位单列，不进入汇总；流程版本改动须写明，发布由项目负责人批准，检测结论由实验室有权人签发。两项均未签。\n\n模拟登记簿在同一条访问记录上列以 007 为正式编号，以 B07 为别名。这一证据只够说明两条编号指同一访问，未给采样时间、地点或储存记录。只合并已确认的一条重复，其他资料保持原状。两轨都写合并后总量并另列六个站点待补。本卡没有逐点编号，向登记人索取明细后再登记，不编造点位。分析方另交管线版次、参数差异和排除清单，检测结论只由有权实验室复核人签发。"
    },
    "tools": {
      "title": "先分清你要交的是可复现，还是可解释",
      "summary": "一个签名保的是能重算，一个签名保的是结论范围。四个入口按材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "分析责任与判读责任",
          "description": "把交付物、签字权与出错后果并排看。",
          "purposeHint": "两份招聘都写“处理生物数据”，看不出谁能签报告时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "入组前的核对页",
          "description": "把版本管理、授权项目与复核层级写成面谈问题。",
          "purposeHint": "准备面试实验室或生信岗位，怕问不清权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "探究与规范偏好自评",
          "description": "看你更愿意追数据链路，还是更愿意做实验判读。",
          "purposeHint": "两个方向都想试，先确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "实验室与交付节奏测试",
          "description": "梳理你对洁净区作业、轮值与交付压力的接受度。",
          "purposeHint": "想进实验室但不确定受不受得了节奏时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "生物信息学科学家",
          "href": "/zh/career/jobs/bioinformatics-scientists"
        },
        {
          "label": "微生物学家",
          "href": "/zh/career/jobs/microbiologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "distinguish",
        "question": "招聘时怎么区分这两个岗位？",
        "answer": "看交付物。写“维护分析流程、交付可复现结果、需要脚本与版本管理”的偏分析；写“负责样本接种、培养、判读与报告”的偏实验。也有岗位两者都做，这时要问清报告签发权在谁手上，以及分析结果是否需要实验侧复核。"
      },
      {
        "id": "choose",
        "question": "两个方向怎么选？",
        "answer": "看你想对哪句话负责。愿意让别人照你的流程重算出同一个结果、接受被追问每个参数，选分析；愿意对样本与判读负责、接受方法与限度的约束，选实验。兴趣代码都是三个字母，顺序不同只表示侧重不同，不代表层级。"
      },
      {
        "id": "entry",
        "question": "入行要什么条件？",
        "answer": "先从各自的招聘职责反推准备材料。北大研究岗位可核对应学历与分析工具，微生物岗位可向雇主要样本记录与结论复核要求。在具备资质认定的检测机构，另问项目范围以及谁有签发授权。"
      },
      {
        "id": "pay",
        "question": "怎样比较生物信息岗和微生物岗的聘书？",
        "answer": "先把行业统计和两份实际聘约分开。国家统计局 2025 年科学研究和技术服务业的城镇非私营单位年均工资为 182,064 元，私营单位为 83,560 元。这些数值涵盖行业中各种岗位，无法拆出生物信息与微生物的岗位差额。\n\n先拆底薪、项目绩效、排班津贴和合同期限。生信端核独立数据交件、可复核分析及版本管理是否写进定级；微生物端核有无参加记录复审、质量判断和实验室内部授权流程。只做脚本结果搬运或只录样品编号、长期没有复核反馈的岗位，要分清工作资历与可展示的成果。用同城同级的保底发薪月数折成年额，项目奖励与夜班另算；父类或行业统计只说明背景。"
      },
      {
        "id": "sign",
        "question": "分析岗能在检测报告上署名吗？",
        "answer": "科研报告的贡献署名与具备资质认定时的检测报告签发承担不同责任。行业岗位名不能认定签发资格。核对资质范围、授权签字人及原始记录，报告只在相应范围内签发。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能做什么？",
        "answer": "生成式 AI 可以整理已获准处理的字段、标出编号不一致、起草变更摘要。固定分析交给经验证的流程与版本受控脚本。分母、记录归属和分析版本由授权复核人对照原件确认，受管制报告另走签发程序。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从实验转分析，要补编程、统计与版本管理，还要习惯把过程写成别人能重跑的形式；从分析转实验，要补无菌操作、培养与判读，重新积累手上功夫。两边共通的是对数据质量的敏感，知道哪一步容易出错。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年分行业年平均工资（科学研究门类）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "科学研究和技术服务业：非私营 182,064 元、私营 83,560 元。门类代理值，非职业工资。"
          },
          {
            "label": "量化健康北京丰台双岗招募",
            "href": "https://quantibio.com/jobs/",
            "note": "分别查看「生物信息分析工程师」和「微生物研发工程师」两栏的交件、学历背景及协作要求。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜19-1029.01",
            "href": "https://www.onetonline.org/link/details/19-1029.01",
            "note": "美国生物信息学科学家任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜19-1022.00",
            "href": "https://www.onetonline.org/link/details/19-1022.00",
            "note": "美国微生物学家任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：ICR 与 IRC。"
          }
        ]
      },
      {
        "id": "lab",
        "title": "实验室与报告规范",
        "links": [
          {
            "label": "中国合格评定国家认可委员会",
            "href": "https://www.cnas.org.cn/",
            "note": "实验室认可规则与能力范围查询入口。"
          },
          {
            "label": "国家卫生健康委",
            "href": "https://www.nhc.gov.cn/",
            "note": "病原微生物实验室生物安全与相关管理文件的发布入口。"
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
            "note": "2025 年 5 月全国估计，含中位数与分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "美国 2025–2035 年就业变化与每年空缺估计。"
          }
        ]
      },
      {
        "id": "cn-research-hiring-evidence",
        "title": "两个研究雇主的招聘原文",
        "links": [
          {
            "label": "复旦大学｜微生物组研究助理岗位",
            "href": "https://hr.fudan.edu.cn/00/87/c15370a786567/page.htm",
            "note": "第 1–4 项职责同时涉及研究记录、数据分析及实验支持。仅为具体研究助理岗位。"
          },
          {
            "label": "北京大学成都前沿交叉生物技术研究院｜生物信息学方向",
            "href": "https://aaib.pku.edu.cn/info/1008/1794.htm",
            "note": "招聘公告第 2 岗列出博士学历与研究方向；适用于该研究科学家岗位。"
          },
          {
            "label": "大连理工大学｜生物分析测试中心招聘",
            "href": "https://biotech.dlut.edu.cn/info/1009/13433.htm",
            "note": "招聘岗位是微生物发酵技术员；公告在平台介绍同时说明生物信息分析方向，可用来辨认平台业务与单次招聘的范围。"
          }
        ]
      },
      {
        "id": "cn-research-role-boundaries",
        "title": "大陆研究雇主与报告监督材料",
        "links": [
          {
            "label": "中国科学院东北地理与农业生态研究所｜土壤微生物岗位",
            "href": "https://iga.cas.cn/temp/zp/202609/t20260907_8279136.html",
            "note": "见招聘方向和职责，表明具体岗位可同时包含分析与研究支撑。"
          },
          {
            "label": "中国科学院广州生物医药与健康研究院招聘",
            "href": "https://gibh.cas.cn/rczp/202603/t20260313_8158954.html",
            "note": "定位用人单位招聘职责。单一研究单位样本。"
          },
          {
            "label": "市场监管总局｜检验检测机构监督检查材料",
            "href": "https://www.samr.gov.cn/zt/ndzt/2025n/sqxzjcgs/jcbz/art/2025/art_53b5a5f930534307a47ec811308cb673.html",
            "note": "核授权签字人与报告范围的监督事项，限对应资质认定场景。"
          },
          {
            "label": "市场监管总局｜检验检测机构监督管理办法",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2025/art_bff8f35d8f114acca7643bddd77e9505.html",
            "note": "核第 2、6 条适用对象与授权签字人职责。"
          },
          {
            "label": "市场监管总局｜检验检测机构监督抽查实施细则",
            "href": "https://www.samr.gov.cn/rkjcs/zcfg/art/2026/art_bcf19309c06d4676a6fbdcb447d1404e.html",
            "note": "查人员管理项对批准或备案和授权范围的明确要求。"
          },
          {
            "label": "市场监管总局｜检验检测机构资质认定评审准则",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/rkjcs/art/2023/art_b97b0b1addbf4e8aaca43cb26f13883b.html",
            "note": "核授权签字人的技术能力条件以及原始记录要求。"
          },
          {
            "label": "市场监管总局｜检验检测机构资质认定管理办法",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/rkjcs/art/2024/art_d3ccd34c96e7467a8e3e2c2f3003f781.html",
            "note": "核资质认定主体和证明作用的适用范围。"
          }
        ]
      },
      {
        "id": "cn-bio-qualifications",
        "title": "研究岗位出具的学历及任务条件",
        "links": [
          {
            "label": "北京大学｜生物信息研究岗位招聘",
            "href": "https://aaib.pku.edu.cn/info/1008/1794.htm",
            "note": "按具名研究岗位核对项目经验与学历，限所示岗位。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "bioinformatics-scientists-vs-microbiologists",
    "locale": "en",
    "title": "Bioinformaticians vs. Microbiologists: Who Can Confirm a Duplicate Record",
    "shortTitle": "Bioinformatics vs. microbiology",
    "description": "One role makes a result reproducible and traceable to a pipeline version; the other says what the sample, the culture conditions and the reporting limit allow. The comparison covers who signs a result, how a record conflict is resolved, and a paper reconciliation exercise.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "One sample has two identifiers across the register and results sheet. Before publishing either result, find out who can confirm the match. A bioinformatics scientist documents reproducibility: which inputs were used, which pipeline version and parameters ran, which records were excluded, and whether an independent analyst would land on the same number. A microbiologist delivers interpretation: where the sample came from, how it was cultured or sequenced, what the result means inside the method's limit, and which parts cannot be reported. One can say the number reproduces; the other can say what the number is evidence of. Neither statement covers for the other.",
      "roleA": {
        "badgeTitle": "Bioinformatics scientist",
        "riasecLabel": "Holland top 3 ICR",
        "aliases": "Posted as bioinformatics analyst, computational biologist, genomics data scientist or biostatistical programmer. Some roles build methods; others only operate pipelines, and the coding share swings widely.",
        "keywords": "analysis pipeline, version control, reproducibility, data lineage"
      },
      "roleB": {
        "badgeTitle": "Microbiologist",
        "riasecLabel": "Holland top 3 IRC",
        "aliases": "Posted as microbiology technologist, environmental microbiologist, strain engineer or fermentation scientist. Research, monitoring and diagnostic labs carry different reporting authority.",
        "keywords": "sample log, culture conditions, result reading, reporting limits"
      },
      "interviewBoundaryTitle": "Three questions before the first batch",
      "interviewBoundaryQuestions": [
        "Who maintains the pipeline, and does a parameter change need approval before it runs?",
        "Who signs the final result, and may an analyst be named on it?",
        "When the sample log and the data disagree, whose record governs the correction?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ICR and IRC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One sample, two gates: bench and pipeline",
      "summary": "The bench line owns the sample and its reading. The pipeline line owns the data and its reproducibility. They meet at the question of which version a report cites.",
      "ariaLabel": "Division of work between microbiological testing and bioinformatics analysis",
      "leftZoneTitle": "Pipeline side",
      "leftSteps": [
        {
          "title": "Check the inputs",
          "detail": "Reconcile the sample sheet against the read files for identifiers, batches and missing entries"
        },
        {
          "title": "Run the versioned path",
          "detail": "Freeze pipeline version and parameters, and retain the environment and intermediate files"
        },
        {
          "title": "Hand back something rerunnable",
          "detail": "Supply scripts, parameters and the exclusion list so a third party reaches the same output"
        }
      ],
      "centerZoneTitle": "One sample identifier and one result table version",
      "upperBridge": {
        "title": "Data up",
        "line1": "Raw reads and control metrics",
        "line2": "Sample metadata and batch"
      },
      "lowerBridge": {
        "title": "Result down",
        "line1": "Output and pipeline version",
        "line2": "Interpretation range and limits"
      },
      "rightZoneTitle": "Bench side",
      "rightSteps": [
        {
          "title": "Send the initial record",
          "detail": "Hand off the raw reads, sample identifiers and controls from the documented work"
        },
        {
          "title": "Resolve record gaps",
          "detail": "Check collection and batch records for any identifiers or control results the pipeline reviewer queries"
        },
        {
          "title": "Review the returned result",
          "detail": "Check the analysis version and document what can be reported within method limits"
        }
      ]
    },
    "matrix": {
      "title": "Same dataset, two different sentences to stand behind",
      "summary": "Seven dimensions: what you answer for, what the record holds, deliverable form, error exposure, rhythm, entry route and the step most likely to overreach.\n\nThe University of Florida’s microbiology career guide illustrates public-health, environmental and industry paths. Northeastern’s bioinformatics career guide maps computational roles across healthcare and biotech. Use those program-level examples to identify a setting. Ask whether the actual vacancy owns dataset review, bench-record review, both, or a separately regulated reporting function.\n\nA U.S. Natera listing gives one product-development example of analysis and degree pathways. USAJOBS separately lists microbiology and research microbiology roles. Compare the work product and whether a workplace accepts previous research or asks for a clinical credential. Before paying for training, get a written list of prerequisites, hours, tuition and review responsibilities from the actual program or employer.\n\nThe U.S. FDA’s Human Foods Program describes a data-science function that includes bioinformaticists. Its microbiologist career profile separately describes evaluating submitted microbiological data, interpreting results and preparing reports, and identifies education and experience routes for the federal series. Compare what gets delivered to a regulatory reviewer: an analysis with traceable data, or a microbiological assessment with its supporting records. Those FDA examples describe federal work. For an offer from a hospital, university or private lab, ask for that organization’s job and approval rules.\n\nFor an analysis role, ask how BioSample and Run identifiers are tracked and which changes belong in the reproducibility note. For a laboratory role, ask which worksheet fields are checked before a report is issued and how a sample discrepancy is documented. The linked NCBI and FDA materials describe different record systems. Use each within its own setting.",
      "roleAColumn": "Bioinformatics",
      "roleBColumn": "Microbiologist",
      "expandButtonLabel": "Show 2 more: Entry route, Where people overreach",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "answer-for",
          "dimension": "What you answer for",
          "roleA": "Whether a third party, given the same inputs and parameters, arrives at the same number.",
          "roleB": "What the result means given this sample and this method, and where a conclusion would be unsupported.",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "What the record holds",
          "roleA": "Pipeline version, parameters, runtime environment, input manifest and exclusions.",
          "roleB": "Sampling record, culture or sequencing conditions, control data, basis for the reading.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "Deliverable form",
          "roleA": "A rerunnable analysis with a version note that lists anomalies and exclusions.",
          "roleB": "A conclusion that holds inside the method's limit, including what cannot be reported.",
          "defaultVisible": true
        },
        {
          "id": "error-exposure",
          "dimension": "Error exposure",
          "roleA": "A wrong pipeline version makes a whole batch incomparable, and the fix means rerunning everything.",
          "roleB": "Reading past the limit turns contamination or background signal into a finding that drives action.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Rhythm and setting",
          "roleA": "Screen and meetings, with delivery crunches and long jobs queued for compute.",
          "roleB": "Bench schedules depend on the required observation windows. Confirm weekend coverage and handoff with the laboratory.",
          "defaultVisible": true
        },
        {
          "id": "entry-route",
          "dimension": "Entry route",
          "roleA": "In the O*NET survey for bioinformatics scientists, 42% of respondents reported a master’s degree and 28% a doctorate. Confirm the degree and project requirements of the opening.",
          "roleB": "A microbiology or biotechnology background, with documented aseptic technique and reading practice.",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "Where people overreach",
          "roleA": "Writing a biological conclusion into a report that the analysis cannot support.",
          "roleB": "Treating one culture result as representative of every sample, ignoring batch and sampling limits.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The recomputed table gains a row: the register maps B07 to 007",
      "summary": "Paper setting: 96 sampling sites, 90 with complete records. The result table moves from 1,248 rows to 1,249 rows after a pipeline update.",
      "triggerLabel": "Two exports, two row counts: ",
      "triggerBody": "The prior export held 1,248 rows. The new export adds B07, an alias that the mock register assigns to the canonical entry 007. The register does not give the sampling time, storage or other collection conditions.",
      "triggerCaveat": "Site counts, row counts, identifiers and pipeline versions are paper values for practicing reconciliation and version notes. They describe no real monitoring program.",
      "rows": [
        {
          "stage": "Explain the row difference",
          "roleLabel": "Bioinformatician",
          "tone": "roleA",
          "verifiedFacts": "New export 1,249 rows, old export 1,248, a difference of one; 90 of 96 sites complete, a 93.75% completeness rate.",
          "openGaps": "Whether the two identifiers describe one visit cannot be settled in code; it needs the bench record.",
          "actionAndApproval": "Hold the weekly release, publish the diff list and pipeline version, and route the identifier conflict to the bench."
        },
        {
          "stage": "Establish what the identifiers mean",
          "roleLabel": "Microbiologist",
          "tone": "roleB",
          "verifiedFacts": "The register points both spellings to one observation. It provides no sampling time, storage conditions or batch quality-control conclusion.",
          "openGaps": "The reason for the two spellings, collection details and any batch quality-control finding remain open.",
          "actionAndApproval": "Issue the record determination: merge to one visit, adopt 007 for reporting, keep B07 as an alias."
        },
        {
          "stage": "Decide the released version",
          "roleLabel": "Program lead review (simulated)",
          "tone": "roleA",
          "verifiedFacts": "After removing the one verified duplicate, 1,248 rows remain; six incomplete sites are listed separately and excluded from aggregates.",
          "openGaps": "Whether the identifier rule changes for the next batch is still undecided.",
          "actionAndApproval": "The lead approves the 1,248-row release with a change note; any identifier rule change goes through a separate proposal."
        }
      ],
      "recoveryAcceptanceTitle": "When this correction would survive review",
      "recoveryAcceptanceCriteria": "The diff names both row counts and the identifier; the merge rests on the log rather than inference; the reporting identifier has a written determination; incomplete sites are listed separately and kept out of aggregates. All four.",
      "defenseLayerNote": "The split is not about who handles data better. It is about which sentence each role can defend: this reproduces, versus this means something specific."
    },
    "payAndCerts": {
      "title": "Pay: two separate federal series, and one proxy that cannot separate them",
      "summary": "The federal survey has a separate row for microbiologists and a wider biological scientist group for bioinformatics wages.",
      "salaryHeading": "Which number is actually about this job",
      "salaryBody": "May 2025 U.S. OEWS reports a $98,920 median for Biological Scientists, All Other (19-1029), the wage series displayed for bioinformatics by O*NET. Its 10th, 25th, 75th and 90th percentiles are $60,430, $76,800, $127,670 and $168,010. The separately published microbiologist distribution (19-1022) is $54,670 at the 10th percentile, $67,100 at the 25th, $87,990 at the median, $122,350 at the 75th and $150,000 at the 90th. One is a broader group and one is a single occupation, so subtracting the medians would not isolate a specialty pay difference.\n\nThe BLS 2025–35 projections show 20,100 microbiologist jobs in 2025 and 21,400 in 2035, growth of 6.2% and 1,500 annual openings for SOC 19-1022. The broader SOC 19-1029 group that contains bioinformatics has a 59,600 base, growth of 4.7% and 4,300 annual openings. The groups differ in scope. These are separate from the May OEWS wage survey.\n\nFor same-location offers at the same level, compare guaranteed salary, variable pay, coverage hours and funding duration. Ask whether progression depends on ownership of a reproducible analysis or the authority to review a laboratory report. A role limited to data preparation or record entry may provide little opportunity to own either deliverable. OEWS covers wage and salary jobs and excludes self-employment, overtime premiums and employer benefit costs. For a research offer, compare net tuition, whether training is on paid time and funding duration before converting it to annual cash.",
      "certs": [
        {
          "name": "Bioinformatics hiring and data access",
          "officialScope": "Check each posting for education, analysis deliverables and data-access authority. HHS applies the HIPAA Rules to covered entities and business associates. A clinical laboratory also has applicable laboratory requirements; the analyst’s job title does not determine which rules or permissions apply.",
          "workplaceBoundary": "An analyst can document an output and its version. Ask which named role the employer authorizes to release a regulated report.",
          "verificationTips": "Ask who owns the pipeline repository, whether runs are reproducible from a container, and who reviews output before it reaches a report.",
          "officialLinks": [
            {
              "label": "HHS HIPAA coverage",
              "href": "https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html",
              "note": "The rules apply to covered entities and business associates; check the organization and activity."
            }
          ]
        },
        {
          "name": "Microbiology: laboratory certification and delegated authority",
          "officialScope": "California has a clinical microbiologist scientist license for its named specialty. New York has a clinical laboratory technologist licensure route that includes microbiology in the education requirements. Each route is separate from the employer’s laboratory certification and its written assignment of report-release authority.",
          "workplaceBoundary": "These are clinical laboratory examples. Check the state, laboratory type and specific function. Research or quality work follows the employer’s named scope.",
          "verificationTips": "Ask for the delegation list, the accreditation scope, and how many review levels a report passes before release.",
          "officialLinks": [
            {
              "label": "California CDPH clinical microbiologist scientist license",
              "href": "https://www.cdph.ca.gov/Programs/OSPHLD/LFS/Pages/CLS-Microbiologist.aspx",
              "note": "See education and specialty scope."
            },
            {
              "label": "New York clinical laboratory technologist licensure",
              "href": "https://www.op.nysed.gov/professions/clinical-laboratory-technologists/full-license-requirements",
              "note": "See the education requirements and microbiology coursework."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four questions worth asking on site",
      "interviewChecklistQuestions": [
        {
          "label": "Role center",
          "question": "Is this method development, pipeline operations, or data cleanup?"
        },
        {
          "label": "Signing",
          "question": "Which records may I sign, and who releases a final report?"
        },
        {
          "label": "Versioning",
          "question": "How are pipeline and parameter changes recorded, and who approves a release?"
        },
        {
          "label": "Conflict rule",
          "question": "When the sample log and the dataset disagree, whose record wins?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the craft you want to practice, and the room you can work in",
      "summary": "Skills and conditions are separate. Reproducibility means being questioned; interpretation means living with limits.",
      "skillsHeading": "Craft worth practicing",
      "skillsOptions": [
        {
          "id": "pipeline",
          "track": "roleA",
          "label": "Build a pipeline that reruns",
          "summary": "Willing to freeze versions and parameters, and keep the environment and intermediate files.",
          "interviewQuestions": [
            "Who approves a pipeline change, and how is a rollback done?"
          ]
        },
        {
          "id": "exclusions",
          "track": "roleA",
          "label": "Document what you dropped",
          "summary": "Willing to list every excluded record with the rule that removed it.",
          "interviewQuestions": [
            "Where do exclusion rules live, and who signs off on them?"
          ]
        },
        {
          "id": "aseptic",
          "track": "roleB",
          "label": "Hold aseptic technique",
          "summary": "Willing to plate, control and retain per procedure, with reagent lots recorded.",
          "interviewQuestions": [
            "What happens to a batch when controls fail?"
          ]
        },
        {
          "id": "limits",
          "track": "roleB",
          "label": "Write the limit into the finding",
          "summary": "Willing to state the detection limit and name what cannot be reported.",
          "interviewQuestions": [
            "Who fills the limit field in the report template?"
          ]
        }
      ],
      "conditionsHeading": "Room I can work in",
      "conditionsOptions": [
        {
          "id": "screen",
          "track": "roleA",
          "label": "Long screen days",
          "summary": "Accepts full days of code and tables, with crunches before a release.",
          "interviewQuestions": [
            "How long do compute jobs usually queue?"
          ]
        },
        {
          "id": "questioned",
          "track": "roleA",
          "label": "Being asked to recompute",
          "summary": "Accepts collaborators asking for a rerun and an explanation of every parameter.",
          "interviewQuestions": [
            "Who answers when a result is challenged?"
          ]
        },
        {
          "id": "bench",
          "track": "roleB",
          "label": "Standing bench work",
          "summary": "Accepts long stretches in a clean room in protective equipment.",
          "interviewQuestions": [
            "How many hours a day are typically on your feet?"
          ]
        },
        {
          "id": "weekend",
          "track": "roleB",
          "label": "Culture-driven weekends",
          "summary": "Accepts weekend and holiday checks when a culture schedule requires them.",
          "interviewQuestions": [
            "How is the rotation built, and is time off in lieu offered?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a result that would not reconcile: who found it, how it was traced, and whether the process or the record changed."
      ],
      "crossTrackNote": "Ask which first deliverable your supervisor will review: a reproducible change note for a dataset or a sample-record exception routed for a laboratory review. Find out who can approve each document and when, then choose the feedback loop you want to own.",
      "offlinePrintHint": "Print it and write down how many consecutive crunch weeks you can take, then compare it with the release calendar."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper reconciliation: two tables, three numbers",
      "summary": "Choose one track. Verify the identifier and missing records, then state what the other track is waiting for and who signs.",
      "publicLinksHeading": "Public sources to check against: ",
      "publicLinks": [
        {
          "label": "NCBI Sequence Read Archive metadata",
          "href": "https://www.ncbi.nlm.nih.gov/sra/docs/submitmeta/",
          "note": "Distinguish BioSample and Run identifiers. Merge only where the exercise supplies an explicit alias."
        },
        {
          "label": "FDA regulatory laboratory reporting worksheets",
          "href": "https://www.fda.gov/media/187901/download?attachment=",
          "note": "Read §7.8.2.1 on consistent reporting formats. Exercise numbers come from the paper register."
        }
      ],
      "factSummaryHeading": "Exercise material (paper setting): ",
      "taskA": {
        "title": "Analysis track: diff and version note",
        "instruction": "Give the row difference and merged total, completeness and six pending sites, and the required change-note fields. Name both approvers and state whether each approval is on file."
      },
      "taskB": {
        "title": "Bench track: record determination",
        "instruction": "Give the merged row count, the reason for merging, the formal ID to report and the handling of six incomplete sites. Name both approvers and state whether each approval is on file."
      },
      "rubricTitle": "Self-check: three numbers and one authority line",
      "rubricHeading": "Check shared and track-specific criteria",
      "rubricPassRule": "Both shared items and the item for your chosen track must hold. Any figure that contradicts the material goes back.",
      "rubricItems": [
        "Shared one | Rows are right: 1,249 − 1 = 1,248, with the duplicate named.",
        "Shared two | Both approvals are pending. Identify the program lead for the pipeline release and the laboratory reviewer for the test conclusion.",
        "Analysis track | Completeness is 90/96 = 93.75%, and the note covers version, parameters and exclusions. The six incomplete sites are recorded apart with individual IDs pending.",
        "Bench track | Cite the register, report official ID 007, and keep incomplete sites out of aggregates."
      ],
      "sampleAnswerALabel": "Analysis track response: ",
      "sampleAnswerA": "The new export has 1,249 rows and the one verified B07/007 merge leaves 1,248. Completeness is 90/96 = 93.75%. Document the pipeline version, parameter changes and exclusions. Release awaits the program lead. The lab conclusion awaits the authorized reviewer. Six incomplete sites stay apart without names until the register keeper supplies the IDs.",
      "sampleAnswerBLabel": "Bench track response: ",
      "sampleAnswerB": "The register identifies B07 as an alias of 007. Merge this duplicate only, leaving 1,248 rows. Six incomplete sites stay outside the aggregate with their IDs pending. The test conclusion awaits the authorized laboratory reviewer. The pipeline change awaits program lead approval.",
      "factSummary": "Two exports. The old table has 1,248 rows and the new one has 1,249. B07 is the added row. The bench register confirms that B07 and 007 are two exported copies of one source record. It gives 007 as the official identifier. Collection time, location and storage are absent.\n\nNinety of 96 sites have complete records. List the six incomplete sites apart and exclude them from totals. The card omits their individual identifiers. Ask the register keeper before naming them.\n\nAnalysis documents pipeline version, parameter changes and exclusions. The program lead must approve the release. The authorized laboratory reviewer signs the test conclusion. Neither approval is in the case record."
    },
    "tools": {
      "title": "Decide whether you owe reproducibility or interpretation",
      "summary": "One signature says a number reruns; the other says what the number is evidence of. Four entries, chosen by material.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Analysis duty versus reading duty",
          "description": "Set deliverables, signing rights and error exposure side by side.",
          "purposeHint": "Both postings say biological data and neither says who releases the report.",
          "ctaLabel": "Compare both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Lab and pipeline question sheet",
          "description": "Turn versioning, delegated tests and review levels into questions.",
          "purposeHint": "You are interviewing at a lab or a genomics group and cannot see where authority ends.",
          "ctaLabel": "Open the question sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Investigation-and-routine preference scan",
          "description": "See whether you would rather trace a data chain or read a plate.",
          "purposeHint": "Both directions appeal to you and you want evidence first.",
          "ctaLabel": "Take the scan",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Bench and release-cycle profile",
          "description": "Assess how you handle clean-room hours, weekend checks and release pressure.",
          "purposeHint": "You want into a lab but are unsure about the schedule.",
          "ctaLabel": "View your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Occupation profiles",
      "profileLinks": [
        {
          "label": "Bioinformatics scientists",
          "href": "/en/career/jobs/bioinformatics-scientists"
        },
        {
          "label": "Microbiologists",
          "href": "/en/career/jobs/microbiologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "tell-apart",
        "question": "How do I tell these two jobs apart in a posting?",
        "answer": "Read the deliverable. A posting that asks for pipeline maintenance, reproducible outputs and script hygiene is analysis work. One that asks for plating, culture, reading and report release is bench work. Where a single role covers both, ask which signature the role carries and whether bench staff must review the output before it ships."
      },
      {
        "id": "pick",
        "question": "Which one should I aim for?",
        "answer": "Decide which sentence you want to defend. Analysis means standing behind a number that others can rerun, and answering for every parameter. Bench work means standing behind a reading and its limits. The interest codes carry the same three letters in different order, so the code will not settle it; the signature will."
      },
      {
        "id": "entry-route",
        "question": "What do employers screen for at entry?",
        "answer": "For analysis postings, confirm the education requirement and the scope of the output you would own. For a regulated clinical laboratory position, check the state title and licensing route in addition to the employer’s paperwork. California and New York use different named routes, and education is part of the credential review."
      },
      {
        "id": "pay-proxy",
        "question": "How do I compare bioinformatics and microbiology offers?",
        "answer": "Read the U.S. figures as different scopes. The May 2025 annual OEWS median of $98,920 covers the broader 19-1029 group used for bioinformatics. The $87,990 microbiologist figure is a single-occupation median. Their difference cannot establish a specialty pay premium.\n\nCompare fixed salary, funded appointment months, paid shifts and conditional project awards. For bioinformatics, ask whether reproducible analysis, dataset stewardship and review responsibility enter the grade. In microbiology, compare how document review, quality responsibilities and internal qualifications are recognized. A post restricted to uploading tables or transcribing labels, with no review feedback, may give little evidence for advancement. Annualize guaranteed pay and hours in the same labor market and grade. Then show contingent awards, training and shift costs on separate lines."
      },
      {
        "id": "who-signs",
        "question": "Can an analyst sign a test report?",
        "answer": "Only if the applicable rules and laboratory designate the individual for that function. An analysis job title alone confers no authority to release a regulated report. Ask for the named reviewer and how the report records the method and version."
      },
      {
        "id": "ai",
        "question": "What can AI take over here?",
        "answer": "Generative AI can group approved fields, flag identifier mismatches and draft change notes. Validated workflow software and version-controlled scripts handle repeatable analysis. A designated reviewer checks denominator choices, record attribution and the analysis version against the originals before approval. A regulated report goes through the laboratory’s separate release process."
      },
      {
        "id": "switch",
        "question": "What transfers between the two?",
        "answer": "Data skepticism transfers in both directions, along with a sense of which step distorts a result. Moving to analysis requires programming, statistics and version discipline. Moving to the bench requires aseptic technique and reading practice that only repetition builds. Neither move is a promotion; they are different accountabilities."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Task references with scope notes",
        "links": [
          {
            "label": "O*NET OnLine | 19-1029.01",
            "href": "https://www.onetonline.org/link/details/19-1029.01",
            "note": "Task and context detail for bioinformatics scientists."
          },
          {
            "label": "O*NET OnLine | 19-1022.00",
            "href": "https://www.onetonline.org/link/details/19-1022.00",
            "note": "Task detail for microbiologists."
          },
          {
            "label": "O*NET interest classification data",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC source: ICR and IRC."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection tables",
        "links": [
          {
            "label": "BLS OEWS national tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "National May 2025 figures with percentiles by occupation."
          },
          {
            "label": "BLS projections for life scientists",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 growth and average annual openings."
          }
        ]
      },
      {
        "id": "lab-standards",
        "title": "Laboratory and data standards",
        "links": [
          {
            "label": "CLIA program overview",
            "href": "https://www.cms.gov/medicare/quality/clinical-laboratory-improvement-amendments",
            "note": "Federal framework for laboratory certification and personnel requirements."
          },
          {
            "label": "CDC laboratory quality guidance",
            "href": "https://www.cdc.gov/labquality/index.html",
            "note": "Quality practices for testing laboratories, including competency records."
          }
        ]
      },
      {
        "id": "detailed-national-percentiles",
        "title": "May 2025 OEWS National Wage Percentiles",
        "links": [
          {
            "label": "Microbiologist national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/19-1022.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          }
        ]
      },
      {
        "id": "us-bioscience-work-settings",
        "title": "U.S. bioscience career settings and local rules",
        "links": [
          {
            "label": "University of Florida microbiology career paths",
            "href": "https://microcell.ifas.ufl.edu/careers-in-microbiology/",
            "note": "Industry, public-health and environmental occupational routes. Published by the academic program."
          },
          {
            "label": "Northeastern University bioinformatics career paths",
            "href": "https://graduate.northeastern.edu/knowledge-hub/top-bioinformatics-careers/",
            "note": "Scope of several computational roles; independent of the wage sources on this page."
          },
          {
            "label": "Natera U.S. bioinformatics scientist posting",
            "href": "https://job-boards.greenhouse.io/natera/jobs/6256153004",
            "note": "A named product development employer illustrates data analysis and degree pathways. Do not generalize from the posting."
          },
          {
            "label": "USAJOBS microbiology career series",
            "href": "https://www.usajobs.gov/careerexplorer/results/500451",
            "note": "See federal microbiology and research microbiology roles separately from clinical licensure."
          }
        ]
      },
      {
        "id": "employment-projection-exact",
        "title": "Employment projection source",
        "links": [
          {
            "label": "BLS employment projections, Table 1.2",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Compare SOC 19-1022 and 19-1029 in the 2025–35 table. The latter is a broader occupational group."
          }
        ]
      },
      {
        "id": "primary-work-and-training",
        "title": "U.S. life science roles and wage measurement",
        "links": [
          {
            "label": "Biomedical research workforce study, Table 1",
            "href": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4970602/",
            "note": "Historical U.S. research classifies bioinformatics title examples under 19-1029 and microbiology titles under 19-1022. Use Table 1 for role overlap and classification history, not current wage levels."
          },
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "Wage-and-salary scope, exclusions and notes on interpreting percentiles."
          }
        ]
      },
      {
        "id": "paired-employer-evidence",
        "title": "Same-market employer references",
        "links": [
          {
            "label": "FDA Human Foods Program data-science roles",
            "href": "https://www.fda.gov/food/science-research-food/data-science-food",
            "note": "FDA identifies bioinformaticists in the program’s research and decision-support work."
          },
          {
            "label": "FDA microbiologist career profile",
            "href": "https://www.fda.gov/about-fda/career-descriptions/microbiologist-positions-fda",
            "note": "FDA lists evaluation of submitted microbiological data, interpretation, reports and federal education and experience routes."
          }
        ]
      }
    ]
  },
  {
    "pairId": "bioinformatics-scientists-vs-microbiologists",
    "locale": "zh-TW",
    "title": "生物資訊學家 vs 微生物學家：紀錄重複時，誰能確認編號",
    "shortTitle": "生物資訊 vs 微生物",
    "description": "同一批環境監測資料，一個負責讓結果可重現、版本可追，一個負責說清樣本、培養條件與報告限度。本文比較分析產出的責任、檢測結論的簽核權、紀錄衝突怎麼回溯，並附一份含完整率與重複列的紙上核對。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "同一份樣本在登錄簿和結果表有兩個編號，先查誰有權確認。生物資訊學家負責交付可重現的分析：資料從哪來、用了哪版流程與參數、哪些紀錄被排除、別人照著能不能算出同一個數。微生物學家交付可解讀的檢測結論：樣本取自哪裡、培養或定序條件如何、結果在什麼限度內成立、哪些部分不能報。前者能說「這個結果重現得出來」，後者能說「這個結果代表什麼」，兩句話不能互相取代。",
      "roleA": {
        "badgeTitle": "生物資訊學家",
        "riasecLabel": "何倫 前三維 ICR",
        "aliases": "職缺上寫生物資訊分析師、計算生物學研究員、基因體資料分析師、生物統計程式設計師。有的職務偏方法開發，有的只維運流程，寫程式的比例差很多。",
        "keywords": "分析流程、版本紀錄、可重現性、資料溯源"
      },
      "roleB": {
        "badgeTitle": "微生物學家",
        "riasecLabel": "何倫 前三維 IRC",
        "aliases": "職缺上寫微生物檢驗員、環境微生物研究員、菌種工程師、發酵製程研究員。研究、監測與檢驗三種去向，報告權限完全不同。",
        "keywords": "樣本登錄、培養條件、結果判讀、報告限度"
      },
      "interviewBoundaryTitle": "到職前問清楚：誰出數、誰判讀、誰簽報告",
      "interviewBoundaryQuestions": [
        "分析流程由誰維護？參數改動要不要留核准紀錄？",
        "檢測結論由誰簽？分析職務能不能在報告上具名？",
        "樣本登錄與分析結果衝突時，依哪一方的紀錄更正？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ICR 與 IRC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一份樣本從登錄到報告，要過實驗與分析兩道",
      "summary": "實驗線管樣本與結果判讀，分析線管資料與可重現。兩條線在「這份報告引用哪一版結果」對齊。",
      "ariaLabel": "微生物檢測與生物資訊分析的分工與交接",
      "leftZoneTitle": "分析這一側",
      "leftSteps": [
        {
          "title": "核對輸入",
          "detail": "比對樣本表與讀值檔，確認編號、批次與缺漏項"
        },
        {
          "title": "跑流程",
          "detail": "固定流程版本與參數，記錄執行環境與中間檔"
        },
        {
          "title": "交可重現結果",
          "detail": "提供腳本、參數與排除清單，讓第三方能重算同一結果"
        }
      ],
      "centerZoneTitle": "同一份樣本編號與同一版結果表",
      "upperBridge": {
        "title": "資料上傳",
        "line1": "原始讀值與品管指標",
        "line2": "樣本中介資料與批次"
      },
      "lowerBridge": {
        "title": "結果回傳",
        "line1": "分析產出與版本號",
        "line2": "判讀範圍與報告限制"
      },
      "rightZoneTitle": "實驗這一側",
      "rightSteps": [
        {
          "title": "交第一份資料包",
          "detail": "交已登錄檢體的原始讀值、品管紀錄、編號與批次表"
        },
        {
          "title": "追查缺漏",
          "detail": "依採集時間、保存條件及批次資料回查編號或品管缺件"
        },
        {
          "title": "核看回件再出報告",
          "detail": "核對分析版次與判讀範圍，並在報告上註明方法限制"
        }
      ]
    },
    "matrix": {
      "title": "都跟同一批資料打交道，簽的不是同一句話",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行查核與越界點七項對照，前五項預設展開。\n\n中研院定序中心曾分列分析與實驗助理。實際公告依職務列學士或碩士可投，也寫出分析端維護流程的內容。疾管署另一檢驗職缺的學歷條件不同。看職缺時先確定交付的是結果版本、樣品紀錄，還是依法簽署的檢驗報告。",
      "roleAColumn": "生物資訊學家",
      "roleBColumn": "微生物學家",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "answer-for",
          "dimension": "對什麼負責",
          "roleA": "結果能不能被第三方用同一套輸入與參數重算出來。",
          "roleB": "結果在現有樣本與方法下代表什麼，哪裡不能下結論。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "流程版本、參數、執行環境、輸入清單與排除紀錄。",
          "roleB": "採樣紀錄、培養或定序條件、品管資料、判讀依據。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一套能重跑的分析與版本說明，含異常與排除項。",
          "roleB": "一份在限度內成立的檢測結論，含不能報告的部分。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "流程錯版會讓整批結果不可比，復工要重跑全部樣本。",
          "roleB": "判讀越界會把汙染或背景訊號寫成結論，影響處置決定。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "以電腦與會議為主，交付期集中，長工作要排隊等算力。",
          "roleB": "實驗室工作按各項任務的觀察時段安排。是否輪週末班，依院所或實驗室班表與交班安排。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "依雇主公告核對生命科學、統計或資訊背景及分析交付紀錄。",
          "roleB": "依實際任務核對微生物或生技背景及紀錄覆核要求。研究職缺與醫事檢驗分開查。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "在報告裡寫生物學結論，超出分析能支撐的範圍。",
          "roleB": "把一次培養結果當成全部樣本的代表，忽略採樣與批次限制。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "週報重算後多一列：登錄卡把 B07 對到 007",
      "summary": "紙上情境：環境監測計畫 96 個採樣點，90 個紀錄完整。重算後結果表從 1,248 列變成 1,249 列。",
      "triggerLabel": "兩版結果表列數不一致：",
      "triggerBody": "舊版匯出 1,248 列，新版多了一列 B07。模擬登錄卡將 007 列為主編號，B07 是同一筆觀察的別名；登錄卡未載採樣時點、保存或其他條件。",
      "triggerCaveat": "點位數、列數、編號與流程版本都是紙上設定，只用來練習核對順序與版本說明，不對應任何真實檢測計畫。",
      "rows": [
        {
          "stage": "先確認列數差異從哪來",
          "roleLabel": "生物資訊學家",
          "tone": "roleA",
          "verifiedFacts": "新版 1,249 列、舊版 1,248 列，差 1 列；96 個採樣點中 90 個紀錄完整，完整率 90/96 = 93.75%。",
          "openGaps": "兩個編號是否同源，腳本無法判斷，需要實驗端確認。",
          "actionAndApproval": "暫停發布週報，輸出差異清單與流程版本號，把編號衝突交實驗端核對。"
        },
        {
          "stage": "確認這兩個編號指什麼",
          "roleLabel": "微生物學家",
          "tone": "roleB",
          "verifiedFacts": "登錄卡把兩個編號指向同一筆觀察。卡上未載採樣時點、保存條件或批次品管結論。",
          "openGaps": "兩種編號的成因、實際採樣細節與批次品管狀態仍待查。",
          "actionAndApproval": "出具紀錄判定：兩號合併為一次觀察，指定 007 為報告採用編號，B07 留作別名。"
        },
        {
          "stage": "版本怎麼定稿",
          "roleLabel": "計畫主持人複核（模擬）",
          "tone": "roleA",
          "verifiedFacts": "只合併這一列確認的重複紀錄，剩 1,248 列；6 個不完整點位單獨列出，不進入彙總統計。",
          "openGaps": "編號規則是否要在下一批統一，尚未決定。",
          "actionAndApproval": "由計畫主持人核准發布 1,248 列版本，附變更說明；編號規則修改另行提案。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次更正站得住",
      "recoveryAcceptanceCriteria": "差異清單寫明列數與編號；合併依據來自登錄卡而不是猜測；報告採用哪個編號有書面判定；不完整點位單獨列出且不參與彙總。四項齊備才算完成。",
      "defenseLayerNote": "兩個職務的分界不在誰更懂資料，而在誰能對哪句話負責：一個能說結果可重現，一個能說結果代表什麼。"
    },
    "payAndCerts": {
      "title": "薪資｜用一個職類了解研究職缺背景",
      "summary": "勞動部公布含生態環境等工作的生命科學及生物科技專業人員職類。此為較廣的就業背景，原表未按生物資訊或微生物研究職稱分列。",
      "salaryHeading": "先看這組數字屬於哪個職類",
      "salaryBody": "勞動部職類別薪資調查 114 年 7 月與 113 年全年資料：表 3（全體調查行業、依職類分列）中「生命科學及生物科技專業人員（含生態環境）」平均經常性月薪 62,095 元、平均全年薪資所得 85.5 萬元；表 15 的「專業、科學及技術服務業」同一職類為月薪 66,213 元、全年 91.8 萬元。\n\n這個較寬職類可作生命科學、生技及生態環境工作的統計背景；原表未逐一對應生物資訊及微生物職稱，因此應把它當成同一套職類背景。個別職務的底薪與加給須查雇主的聘用條件。\n\n看具體聘用條件時，把保障月薪、計畫期限、值班給付和分紅拆開。職缺若附研究計畫，問合約何時到期、續約由誰通知；如是企業或檢驗機構職缺，按聘書確認固定薪及達到哪些條件才給加給。這些條款未寫清時，先以書面本薪和保證月數比較。",
      "certs": [
        {
          "name": "生物資訊：無強制證照，看交付紀錄",
          "officialScope": "研究職缺按雇主公告核對學歷及分析專案。醫事檢驗另查執業及紀錄規定。",
          "workplaceBoundary": "分析人員可以交付結果與版本紀錄。對外研究發布查計畫分工。環境檢測或醫事檢驗報告各自依其規範確認簽署權。",
          "verificationTips": "問清流程由誰維護、程式是否納入版本庫、結果交付是否需要複核人簽核。"
        },
        {
          "name": "微生物檢測：資格隨機構類型與授權而變",
          "officialScope": "醫事檢驗師須親自檢驗再出具報告並簽名或蓋章。醫師開單的檢驗，完成後也須在檢驗單簽章及註明日期。環境檢驗報告由檢驗室主管，或經中央主管機關評鑑核可的簽署人簽署。研究及教學成果另查單位分工。",
          "workplaceBoundary": "授權範圍決定能簽哪一類報告；超出授權項目的結果只能作內部資料，不能對外出具。",
          "verificationTips": "問清實驗室認證範圍、我的授權項目清單，以及報告簽發有幾級複核。"
        }
      ],
      "interviewChecklistTitle": "面談要問到的四件事",
      "interviewChecklistQuestions": [
        {
          "label": "職務重心",
          "question": "這個職務是方法開發、流程維運，還是只做資料整理？"
        },
        {
          "label": "報告權限",
          "question": "我能簽哪一類紀錄？檢測報告由誰簽發？"
        },
        {
          "label": "版本管理",
          "question": "分析流程與參數改動怎麼留痕？誰能核准上線？"
        },
        {
          "label": "協作方式",
          "question": "樣本登錄與資料衝突時，依誰的紀錄更正？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的手上功夫，與能接受的現場",
      "summary": "技能與條件分開勾。願意為重現負責的人，要接受被追問細節；願意為判讀負責的人，要接受限度約束。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "pipeline",
          "track": "roleA",
          "label": "把流程做成能重跑的",
          "summary": "願意固定版本與參數，留下執行環境與中間檔。",
          "interviewQuestions": [
            "流程改動誰核准？回滾怎麼做？"
          ]
        },
        {
          "id": "exclusions",
          "track": "roleA",
          "label": "把排除項寫清楚",
          "summary": "願意逐條說明哪些紀錄被排除、依據是什麼。",
          "interviewQuestions": [
            "排除規則寫在哪份文件裡？"
          ]
        },
        {
          "id": "aseptic",
          "track": "roleB",
          "label": "把無菌操作做穩",
          "summary": "願意依規程接種、對照與留樣，記錄試劑批號。",
          "interviewQuestions": [
            "品管不合格時怎麼處理整批樣本？"
          ]
        },
        {
          "id": "limits",
          "track": "roleB",
          "label": "把報告限度寫進結論",
          "summary": "願意寫明方法偵測極限與不能報告的部分。",
          "interviewQuestions": [
            "報告範本裡的限度欄由誰填？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的現場條件",
      "conditionsOptions": [
        {
          "id": "screen",
          "track": "roleA",
          "label": "長時間對著螢幕",
          "summary": "能接受整天看程式與結果表，交付期連續加班。",
          "interviewQuestions": [
            "算力排隊一般等多久？"
          ]
        },
        {
          "id": "questioned",
          "track": "roleA",
          "label": "被反覆追問細節",
          "summary": "能接受合作方要求重算並解釋每一步參數。",
          "interviewQuestions": [
            "結果被質疑時誰出面說明？"
          ]
        },
        {
          "id": "bench",
          "track": "roleB",
          "label": "實驗室站立作業",
          "summary": "能接受長時間在潔淨區操作，穿戴防護不便。",
          "interviewQuestions": [
            "一天大概站幾個小時？"
          ]
        },
        {
          "id": "weekend",
          "track": "roleB",
          "label": "依培養週期輪值",
          "summary": "能接受週末與假日看樣、記錄生長情況。",
          "interviewQuestions": [
            "輪值怎麼排？能不能補休？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次結果對不上的經驗問：誰先發現、怎麼定位、最後改了流程還是改了紀錄？"
      ],
      "crossTrackNote": "先試著替同一份訓練資料標兩種待查：結果表的版次變更找分析負責人，登錄卡的樣點缺漏找保管人。面試核對你有權查看哪些欄位，以及哪位主管會複核你的第一份成果。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的連續加班週數，面談時對照對方的交付週期。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上核對：兩版結果表，三個數字",
      "summary": "選分析或實驗室一軌，依題面核對編號和缺件，留下本軌交件。另標另一軌待查項目及核可窗口。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "環境部｜環境稽查樣品監管作業規範",
          "href": "https://oaout.moenv.gov.tw/law/LawContent.aspx?id=GL004693&media=print",
          "note": "參考第 4 點的樣品辨識與監管紀錄。練習只用模擬紀錄。"
        },
        {
          "label": "環境部｜環境檢驗測定機構管理辦法",
          "href": "https://oaout.moenv.gov.tw/law/LawContent.aspx?id=FL015905&media=print",
          "note": "第 18 條核對環境檢測報告簽署職責。"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "分析軌 · 差異與版本說明",
        "instruction": "寫三行：① 兩版列數差與合併後列數；② 完整率（90/96）與六個未完整點位如何列待補；③ 變更說明要寫哪三項。 另列兩項待簽事項及各自權責人。"
      },
      "taskB": {
        "title": "實驗軌 · 紀錄判讀",
        "instruction": "寫去重後列數、登錄依據、正式代號及六個待補點位的處理。另列兩項待簽事項及各自權責人。"
      },
      "rubricTitle": "自查：三個數字加一條權限",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "rubricPassRule": "兩條共用項與所選一軌那條都成立才算完成；數值與題面不符即退回。",
      "rubricItems": [
        "共用一｜列數對：1,249 − 1 = 1,248，並寫明重複來源。",
        "共用二｜寫明兩項均未簽：計畫主持人核准分析發布，實驗室授權人員簽發檢驗結論。",
        "分析軌｜完整率 90/96 = 93.75%，變更說明含版本、參數與排除項，另列六個待補點位且未得代號先列待補。",
        "實驗軌｜依登錄卡合併，採正式代號 007；不完整點位另列且不彙總。"
      ],
      "sampleAnswerALabel": "分析軌樣答：",
      "sampleAnswerA": "分析軌（紙上設定）：① 新版 1,249 列，合併後 1,248 列，多出的 B07 與 007 同一筆登錄。② 完整率 90/96 = 93.75%。③ 變更說明寫流程版本、參數改動與排除清單三項，附核准紀錄後再發布。 分析版本變更待計畫主持人核准，檢驗結論尚未簽發，待實驗室授權人員核簽。 六個未完整點位另列待補，不納入彙總。卡片未載代號，待登記人提供明細再補列。",
      "sampleAnswerBLabel": "實驗軌樣答：",
      "sampleAnswerB": "登記簿載 007 為正式代號，B07 為同一次紀錄別名。六個站點資料未齊，另列在例外清單、暫不彙總。 只合併登記簿證實的這一列重複，剩 1,248 列。檢驗結論尚未簽發，待實驗室授權複核人核簽。分析版本變更仍待計畫主持人核准。",
      "factSummary": "兩版結果。 舊版 1,248 列，新版 1,249 列，多出的一列編號 B07；登錄卡把 B07 列為 007 的別名。\n\n採樣與規則。 96 個採樣點，90 個紀錄完整。規則：編號衝突以登錄卡為準；不完整點位單獨列出，不進入彙總；流程版本改動須寫明，由計畫主持人核准發布，檢驗結論由實驗室授權人員簽發。兩項均尚未簽。\n\n模擬登記簿將 007 列作正式代號，B07 同列為一次紀錄的別名。資料未載採樣時點、地點或儲存資訊，不可自行補入。只合併已確認的重複列，不變更其餘紀錄。兩軌都寫去重後總數，另記六個待補點位。本卡沒有逐點代號，向登記人索取明細再補列，不能自行命名。檢驗結論由有權窗口簽發。分析端用版本、參數變化和排除清單寫變更紀錄，檢驗端按登記簿判定識別。"
    },
    "tools": {
      "title": "先分清你要交的是可重現，還是可解讀",
      "summary": "一個簽名保住的是能重算，一個簽名保住的是結論範圍。四個入口依材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職務對照",
          "tone": "neutral",
          "title": "分析責任與判讀責任",
          "description": "把交付物、簽核權與出錯後果並排看。",
          "purposeHint": "兩份職缺都寫「處理生物資料」，看不出誰能簽報告時使用。",
          "ctaLabel": "對照兩職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "到職前的核對頁",
          "description": "把版本管理、授權項目與複核層級寫成面談問題。",
          "purposeHint": "準備面談實驗室或生物資訊職缺，怕問不清權限時使用。",
          "ctaLabel": "打開核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "探究與規範偏好自評",
          "description": "看你更願意追資料鏈路，還是更願意做實驗判讀。",
          "purposeHint": "兩個方向都想試，先確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "實驗室與交付節奏測驗",
          "description": "梳理你對潔淨區作業、輪值與交付壓力的接受度。",
          "purposeHint": "想進實驗室但不確定受不受得了節奏時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "生物資訊學家",
          "href": "/zh-TW/career/jobs/bioinformatics-scientists"
        },
        {
          "label": "微生物學家",
          "href": "/zh-TW/career/jobs/microbiologists"
        }
      ]
    },
    "faqs": [
      {
        "id": "distinguish",
        "question": "招募時怎麼分辨這兩個職務？",
        "answer": "看交付物。寫「維護分析流程、交付可重現結果、需要腳本與版本管理」的偏分析；寫「負責樣本接種、培養、判讀與報告」的偏實驗。中研院定序中心曾同時徵實驗與生物資訊助理，並按工作交付分列職缺。若一職兼做兩端，問清誰複核分析資料、誰能簽發報告。"
      },
      {
        "id": "choose",
        "question": "兩個方向怎麼選？",
        "answer": "看你想對哪句話負責。願意讓別人照你的流程重算出同一個結果、接受被追問每個參數，選分析；願意對樣本與判讀負責、接受方法與限度的約束，選實驗。興趣代碼都是三個字母，順序不同只表示側重不同，不代表層級。"
      },
      {
        "id": "entry",
        "question": "入行要什麼條件？",
        "answer": "看研究職缺列出的學歷、科系與交付成果，再選可說明版本紀錄或樣本紀錄的作品。工作若涉及醫事檢驗執業或環境檢測報告，向雇主確認適用法規與授權職務。"
      },
      {
        "id": "pay",
        "question": "生資與微生物職缺的薪資要怎麼比較？",
        "answer": "勞動部表 3 生命科學及生物科技上位職類的 114 年 7 月平均經常性薪資為新臺幣 62,095 元，113 年平均全年薪資所得為 85.5 萬元。表 15 的專業、科學及技術服務業同職類為 66,213 元及 91.8 萬元。兩列都跨多種工作，應另找對應職缺的聘約。\n\n先列本薪、聘期、輪班津貼及計畫獎金；未承諾或受補助期影響的項目單獨列。生資可查資料品質、分析複核及版次交件是否列進職等，微生物端可查檢驗紀錄、品管及機構授權能否累積升等證據。只匯出試算表或輸入樣品資訊、無法參加複核的職缺較難證明獨立交件。以同地同職等及保證聘期折成年額，再另比出勤與進修成本。"
      },
      {
        "id": "sign",
        "question": "分析職務能在檢測報告上具名嗎？",
        "answer": "研究記錄的貢獻署名與正式檢測報告的簽署分開查。環境檢驗報告由實驗室主管或中央主管機關評鑑核可的簽署人簽署。醫事檢驗適用另外的執業規範。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手哪些工作？",
        "answer": "生成式 AI 可整理獲准處理的欄位、找出編號不一致並草擬變更摘要。重複執行的分析由經驗證的工作流程與受版本控管的程式處理。授權覆核人須依原件確認分母、紀錄歸屬及分析版本。受規範的報告另循實驗室簽發程序。"
      },
      {
        "id": "switch",
        "question": "兩個職務之間轉，要補什麼？",
        "answer": "從實驗轉分析，要補程式、統計與版本管理，還要習慣把過程寫成別人能重跑的形式；從分析轉實驗，要補無菌操作、培養與判讀，重新累積手上功夫。兩邊共通的是對資料品質的敏感，知道哪一步容易出錯。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local-occupation-evidence",
        "title": "臺灣求職與訓練原件",
        "links": [
          {
            "label": "中央研究院定序中心：實驗與生物資訊助理徵才",
            "href": "https://biodiv.sinica.edu.tw/joinus-20260212164246",
            "note": "同一單位分列兩種職缺與交付，適用該徵才公告。"
          },
          {
            "label": "中興大學基因體暨生物資訊研究所課程",
            "href": "https://bif.nchu.edu.tw/index.php/academics/",
            "note": "查資料分析、生命科學與微生物基因體的公開課程範圍。"
          },
          {
            "label": "國立高雄科技大學海洋生物技術系就業方向",
            "href": "https://dmb.nkust.edu.tw/p/404-1161-92620.php",
            "note": "區隔品管檢驗、產業研發與學術研究等培訓去向。"
          }
        ]
      },
      {
        "id": "tw-classification",
        "title": "職類與薪資查詢入口",
        "links": [
          {
            "label": "勞動部職類別薪資調查 PSDN",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "職類為「生命科學及生物科技專業人員（含生態環境）」；表 3 為 62,095 元、85.5 萬元，表 15 為 66,213 元、91.8 萬元，職類含多種工作，非職稱專屬。"
          },
          {
            "label": "主計總處職業標準分類",
            "href": "https://www.stat.gov.tw/public/Attachment/05320393571.pdf",
            "note": "職類層級與細類職稱的對照依據。"
          },
          {
            "label": "勞動部表 3｜生命科學與生技職類",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "第 14 列為含生態環境的合併職類。"
          },
          {
            "label": "勞動部表 15｜專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "第 14 列同一職類在本產業的資料。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜19-1029.01",
            "href": "https://www.onetonline.org/link/details/19-1029.01",
            "note": "美國生物資訊學家任務與工作情境。"
          },
          {
            "label": "O*NET OnLine｜19-1022.00",
            "href": "https://www.onetonline.org/link/details/19-1022.00",
            "note": "美國微生物學家任務條目。"
          },
          {
            "label": "O*NET 興趣類型原始資料",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代碼來源：ICR 與 IRC。"
          }
        ]
      },
      {
        "id": "lab",
        "title": "實驗室與報告規範",
        "links": [
          {
            "label": "全國法規資料庫｜傳染病防治法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0050001",
            "note": "檢驗與通報相關規定的位置，引用前核最新修正。"
          },
          {
            "label": "衛福部疾病管制署",
            "href": "https://www.cdc.gov.tw/",
            "note": "實驗室生物安全與檢驗品質相關公告的發布入口。"
          }
        ]
      },
      {
        "id": "tw-bio-report-scope",
        "title": "樣品紀錄、環境報告與醫事檢驗原件",
        "links": [
          {
            "label": "環境部｜環境稽查樣品監管作業規範",
            "href": "https://oaout.moenv.gov.tw/law/LawContent.aspx?id=GL004693&media=print",
            "note": "參考第 4 點的樣品辨識與監管紀錄。練習只用模擬紀錄。"
          },
          {
            "label": "環境部｜環境檢驗測定機構管理辦法",
            "href": "https://oaout.moenv.gov.tw/law/LawContent.aspx?id=FL015905&media=print",
            "note": "第 18 條核對環境檢測報告簽署職責。"
          },
          {
            "label": "全國法規資料庫｜醫事檢驗師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020090",
            "note": "參考第 12、14、15、17、18 條。醫事檢驗另有執業與紀錄要求。"
          },
          {
            "label": "環境部｜檢測技術紀錄規範",
            "href": "https://oaout.moenv.gov.tw/Law/LawContent.aspx?id=GL006061",
            "note": "第 15 點核原始紀錄、修正前後值及責任紀錄。"
          }
        ]
      },
      {
        "id": "tw-local-research-roles",
        "title": "研究職務及專案徵才樣本",
        "links": [
          {
            "label": "中研院生物多樣性研究中心｜NGS 人員徵才",
            "href": "https://biodiv.sinica.edu.tw/joinus-20260212164246",
            "note": "比較同一中心分析及實驗助理的交付，僅限該次徵才。"
          },
          {
            "label": "疾管署｜檢驗工作徵才 2026166",
            "href": "https://www.cdc.gov.tw/HireList/Detail?hireId=8ecudh1TK0uK-CZ_ChRKKA",
            "note": "核具名微生物相關檢驗職缺的學歷要求，非研究職缺共通門檻。"
          },
          {
            "label": "國科會求才｜中研院農業生物科技研究中心助理",
            "href": "https://www.nstc.gov.tw/folksonomy/detail/d3e6dfae-65da-430b-b661-8649c3946570?l=ch",
            "note": "核學士與碩士兩種研究職事條件及具名薪資例。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "blockchain-engineers-vs-computer-systems-analysts",
    "locale": "zh",
    "title": "区块链工程师 vs 计算机系统分析师：共享台账要留旧状态，谁定规则、谁证明做得到",
    "shortTitle": "区块链工程 vs 系统分析",
    "description": "三家机构要共用一套台账，更正时必须能看到旧状态。分析侧把业务要求写成验收条件，工程侧证明候选实现能不能满足。本文比较规则制定权、验证责任、上线批准与证照边界，并附一份纸面验收练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "计算机系统分析师把跨机构的业务交接翻成可验收的规则：谁能改、改完留什么、旧状态给谁看、出错怎么追。区块链工程师负责证明某套实现能不能满足这些规则：更正的先后顺序能不能还原、多方写入冲突怎么处理、性能够不够。分析写清规则的验收条件，工程提交实现证据。对照项目授权确认谁能批准上线，需求记录和测试证据分别签核。北京两份招聘能对照交付物：北航区块链工程岗做平台集成，北京数慧时空的需求分析岗交规格说明并跟进业务验收。两个岗位来自不同雇主，薪酬不能据此比较。",
      "roleA": {
        "badgeTitle": "区块链工程师",
        "riasecLabel": "霍兰德 前三维 CIR · 档案码 CI",
        "aliases": "招聘里写作区块链开发、智能合约工程师、分布式系统工程师、链上应用开发。有的岗位只写合约，有的要管节点与运维，差别很大。",
        "keywords": "共识与写入顺序、合约逻辑、更正追溯、性能验证"
      },
      "roleB": {
        "badgeTitle": "计算机系统分析师",
        "riasecLabel": "霍兰德 前三维 ICR · 档案码 IC",
        "aliases": "招聘里写作系统分析师、业务分析师、需求分析师、系统架构分析。同样的职称可能设在技术或业务团队，面谈核对谁可以确认需求和批准变更。",
        "keywords": "业务规则、接口约定、验收条件、变更影响"
      },
      "interviewBoundaryTitle": "立项前问清三件事：规则谁定、实现谁验、上线谁批",
      "interviewBoundaryQuestions": [
        "业务规则的最终解释权在哪个部门？分析岗能不能替业务方拍板？",
        "工程侧交付什么才算验证通过？有没有独立的测试或审计环节？",
        "上线由谁批准？出问题回滚由谁决定？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CI 与 IC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一套共享台账，规则与实现分两条线走",
      "summary": "分析线把业务交接写成可验收的条件，工程线用候选实现逐条验证。两条线在“这套实现能不能上线”这个节点合流。",
      "ariaLabel": "跨机构共享台账的规则制定与实现验证分工",
      "leftZoneTitle": "实现这一侧",
      "leftSteps": [
        {
          "title": "选型与设计",
          "detail": "确认多方写入模型、数据存放位置与权限边界"
        },
        {
          "title": "实现与自测",
          "detail": "把规则落到合约或服务逻辑，写清版本与配置"
        },
        {
          "title": "逐条验证",
          "detail": "按验收条件跑场景，记录通过、未通过与限制"
        }
      ],
      "centerZoneTitle": "同一份验收条件与同一套测试记录",
      "upperBridge": {
        "title": "条件下达",
        "line1": "写入权限与更正规则",
        "line2": "追溯深度与保留期限"
      },
      "lowerBridge": {
        "title": "结果回传",
        "line1": "逐条验证结论",
        "line2": "未通过项与限制说明"
      },
      "rightZoneTitle": "规则这一侧",
      "rightSteps": [
        {
          "title": "提交已核验的规则",
          "detail": "将各方确认的写入、更正、保留期与验收项交给工程端"
        },
        {
          "title": "确认变更影响",
          "detail": "记录改规则会动到哪些接口、报表与对账流程"
        },
        {
          "title": "核对回传证据",
          "detail": "用验收项核工程结果，未通过的另列，再交有权负责人决定是否发布"
        }
      ]
    },
    "matrix": {
      "title": "都在改同一套系统，能决定的不是同一件事",
      "summary": "按决策对象、记录核心、交付物、出错后果、节奏、入行与越界点七项对照，前五项默认展开。\n\n可把国家标准的架构交件和业务方案分开看。技术选型可参考 GB/T 42752-2023；政务项目另核《政务数据共享条例》下的系统对接、业务协同与管理职责。面试时可以拿同一项数据共享需求，问工程岗要交哪份设计与验证证据，问分析岗怎样核对既有系统接口、职责和验收。",
      "roleAColumn": "区块链工程师",
      "roleBColumn": "计算机系统分析师",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "能决定什么",
          "roleA": "技术方案与实现路径：用什么结构、怎么保证顺序、性能怎么权衡。",
          "roleB": "业务规则与验收口径：什么算更正、留多久、谁有权改。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "设计说明、合约版本、测试用例与结果、性能与容量数据。",
          "roleB": "访谈纪要、流程图、接口约定、验收清单与变更影响。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "可运行的原型与逐条验证结论，含未通过项。",
          "roleB": "一套可判定的验收条件，与受影响的流程清单。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "顺序或权限设计错了，更正历史无法还原，只能重建数据。",
          "roleB": "规则写漏了，上线后各方对“算不算改过”各说一套。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "设计与联调围绕发布安排推进。面谈核对上线窗口、值班轮换和补休。",
          "roleB": "访谈、需求复核和验收分布在不同阶段。问清要和哪些团队对齐，以及哪个窗口能处理本轮变更。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "看分布式系统与后端能力，能否讲清一次并发写入的处理。",
          "roleB": "看业务建模与接口设计，能否把模糊要求写成可验收条目。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "替业务方决定“更正要不要留痕”，把技术便利当规则。",
          "roleB": "在验收条件里写死实现方式，压缩了技术选型空间。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "三家共用一套台账，一条更正记录对不上旧状态",
      "summary": "纸面情境：三家机构共 6 条纸面记录，其中 1 条发生过更正，需要还原更正前的状态。",
      "triggerLabel": "验收条件与实现能力不一致：",
      "triggerBody": "分析侧写的条件是：任何更正必须保留旧状态，且能按时间还原。工程侧交付的原型能写入更正，但只保留最新值，历史靠一份独立日志补。测试 12 项中通过 9 项，未通过的 3 项都与追溯有关。",
      "triggerCaveat": "机构数、记录条数、测试项与通过数均为纸面设定，只用于练习核对顺序与验收判断，不对应任何真实系统。",
      "rows": [
        {
          "stage": "先确认条件写清了吗",
          "roleLabel": "计算机系统分析师",
          "tone": "roleB",
          "verifiedFacts": "条件要求保留旧状态并可按时间还原；6 条记录中 1 条发生过更正，占 1/6 ≈ 16.7%。",
          "openGaps": "“按时间还原”是否需要精确到秒，访谈记录没写。",
          "actionAndApproval": "补充时间精度与保留期限两项，回访三家机构确认后再定稿。"
        },
        {
          "stage": "证明实现做到哪一步",
          "roleLabel": "区块链工程师",
          "tone": "roleA",
          "verifiedFacts": "12 项测试通过 9 项，通过率 9/12 = 75%；3 项未通过均涉及历史还原。",
          "openGaps": "独立日志能否作为等效证据，需要业务方与分析侧共同认定。",
          "actionAndApproval": "出具逐条验证结论，标明未通过项与替代方案的限制，不自行认定“等效满足”。"
        },
        {
          "stage": "谁能批准上线",
          "roleLabel": "业务与信息化联合评审（模拟）",
          "tone": "roleA",
          "verifiedFacts": "未通过的 3 项已列为上线前置条件；替代方案写明依赖外部日志。",
          "openGaps": "外部日志的保存责任与审计权限尚未落到合同。",
          "actionAndApproval": "外部日志未证实能覆盖失败项，联合评审暂不批准上线；只做内部试运行。证据齐全后重新评审。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次验收站得住",
      "recoveryAcceptanceCriteria": "验收条件含时间精度与保留期限；测试结论逐条对应条件；未通过项有明确处置；上线决定有书面记录与责任方。四条齐了才算完成。",
      "defenseLayerNote": "两岗的分界不在谁更懂系统，而在谁有权定义“算不算做到”：规则由业务与分析侧定义，工程侧只能证明实现与条件的差距。"
    },
    "payAndCerts": {
      "title": "薪酬：两个职业都没有单列数字，只有行业代理值",
      "summary": "公开工资统计停在行业门类。信息传输、软件和信息技术服务业只能作背景，不能当这两个职业的工资。",
      "salaryHeading": "为什么这里只给行业值",
      "salaryBody": "国家统计局 2025 年城镇单位工资表里，信息传输、软件和信息技术服务业非私营单位就业人员年平均工资 248,752 元，私营单位 128,166 元。这是门类均值，含该行业全部岗位，从运维到销售都在内。区块链工程师与计算机系统分析师都没有单列职业工资，两个岗位在这一栏里无法区分。\n\n境外参照（美国市场，不能换算）：BLS 2025 年 5 月 OEWS 里，区块链工程师没有独立工资条目，公开数值属于「其他计算机类职业」（SOC 15-1299）这一残余类：中位 116,580 美元，第 10 分位 55,940、第 25 分位 79,370、第 75 分位 157,500、第 90 分位 188,470，就业约 47.1 万人，2025–2035 年预计增长 5.1%，年均空缺约 2.7 万个——这些数字全部描述该残余类，不能当区块链工程师的职业工资。计算机系统分析师则是单职业口径：中位 105,850 美元，第 10 分位 67,340、第 25 分位 82,860、第 75 分位 134,110、第 90 分位 167,710，就业约 54.4 万人，预计增长 7.9%，年均空缺约 3.29 万个。一个残余类、一个单职业，两个中位不能相减，也不能互相排序。\n\n比较用工条款时，先请用人方分别写出固定月薪、项目奖、发放条件和现金到账日。按人天结算的报价还要核谁承担空档时间、由谁验收、哪些工作不计费；有股权时要把归属与变现条件另列。只把有承诺的固定部分换算为同一年度，按同城、同资历和同工时看。",
      "certs": [
        {
          "name": "计算机系统分析师：软考属水平评价",
          "officialScope": "计算机技术与软件专业技术资格（水平）考试中的系统分析师属水平评价类，通过说明具备相应专业能力，不作为执业准入。",
          "workplaceBoundary": "证书不影响能否签需求或验收；签字权来自岗位授权与项目角色。",
          "verificationTips": "问清岗位是否把该资格纳入职级或补贴，还是仅作加分项。"
        },
        {
          "name": "区块链工程师：无统一准入，看实现记录",
          "officialScope": "核岗位的分布式系统、后端与合规培训条目。例如北航具名招聘把集成与平台职责分别列出，具体条件以当次公告为准。",
          "workplaceBoundary": "工程侧可以验证实现是否满足条件，不能替业务方认定合规或替代审计。",
          "verificationTips": "问清代码是否入库、有没有独立测试与审计环节、上线谁批。"
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "项目角色",
          "question": "我在项目里是定规则、做实现，还是两头都做？"
        },
        {
          "label": "决策权",
          "question": "需求冲突时谁拍板？我能不能直接改验收条件？"
        },
        {
          "label": "上线流程",
          "question": "上线要过哪几道评审？回滚由谁决定？"
        },
        {
          "label": "技术债",
          "question": "现有系统的文档与测试覆盖到什么程度？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的交付压力",
      "summary": "技能与条件分开勾。愿意定规则的人，要接受被各方质疑；愿意做实现的人，要接受条件反复变。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "modeling",
          "track": "roleB",
          "label": "把模糊要求写成条目",
          "summary": "愿意逐条问清谁改、留什么、给谁看，写成可判定的句子。",
          "interviewQuestions": [
            "需求评审有哪几方参加？"
          ]
        },
        {
          "id": "interface",
          "track": "roleB",
          "label": "把接口约定讲清楚",
          "summary": "愿意写明字段含义、异常返回与版本兼容规则。",
          "interviewQuestions": [
            "接口变更怎么通知下游？"
          ]
        },
        {
          "id": "consensus",
          "track": "roleA",
          "label": "把写入顺序做对",
          "summary": "愿意处理并发写入与冲突，能讲清为什么这样排序。",
          "interviewQuestions": [
            "并发冲突现在的处理方式是什么？"
          ]
        },
        {
          "id": "verify",
          "track": "roleA",
          "label": "把验证做成清单",
          "summary": "愿意逐条对验收条件跑场景，未通过项照实写。",
          "interviewQuestions": [
            "测试环境与生产数据怎么隔离？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的交付条件",
      "conditionsOptions": [
        {
          "id": "ambiguity",
          "track": "roleB",
          "label": "长期面对模糊需求",
          "summary": "能接受业务方说法前后不一致，反复确认再定稿。",
          "interviewQuestions": [
            "需求变更走什么流程？"
          ]
        },
        {
          "id": "meeting",
          "track": "roleB",
          "label": "需要参加需求审议",
          "summary": "能接受跨部门协调与评审占据半天以上。",
          "interviewQuestions": [
            "一周大概几个评审会？"
          ]
        },
        {
          "id": "oncall",
          "track": "roleA",
          "label": "上线与故障待命",
          "summary": "能接受上线窗口在夜间，故障时随时响应。",
          "interviewQuestions": [
            "值班怎么排？故障分级怎么定？"
          ]
        },
        {
          "id": "churn",
          "track": "roleA",
          "label": "条件反复调整",
          "summary": "能接受验收条件在开发中变化，返工不算意外。",
          "interviewQuestions": [
            "需求冻结在第几周？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次“做完了但业务说不是这个意思”的经历问：谁定的验收条件、后来怎么改的？"
      ],
      "crossTrackNote": "问一下最近一次验收意见被退回时，是要重写规则还是补一张验证记录。更想厘清接入方的允许条件并召集评审，选择偏分析的职位；更愿意把历史还原的证据交给复核方，选择偏实现的岗位。",
      "offlinePrintHint": "打印后在空白处写下你能接受的每月上线次数，面谈时对照对方的发布节奏。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面验收：六条记录，三个比例",
      "summary": "只看纸面材料：先判断条件够不够，再算覆盖与通过率，最后写一条上线意见。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "财政部｜政府采购需求和履约验收的指导意见",
          "href": "https://www.mof.gov.cn/gkml/caizhengwengao/2017wg/wg201702/201706/t20170602_2614096.htm",
          "note": "定位逐项采购需求、验收分工与书面记录，模拟项目角色另由题面指定。"
        },
        {
          "label": "人社部区块链工程技术人员标准：测试报告",
          "href": "https://www.mohrss.gov.cn/SYrlzyhshbzb/rencairenshi/zcwj/202102/P020210222369587479354.pdf",
          "note": "查第 3 节测试系统的交件要求。历史还原是否通过以题面记录为准。"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "实现轨 · 写验证结论",
        "instruction": "报通过率和填报率、失败处置与替代限制。另写规则轨待核项与联合评审分工。"
      },
      "taskB": {
        "title": "规则轨 · 补验收条件",
        "instruction": "报测试通过率，算填报及更正比例。列两项待补条件、实现轨待核项与联合评审分工。"
      },
      "rubricTitle": "自查：三个比例加一条权限",
      "rubricHeading": "每轨三项：两条共用加本轨一条",
      "rubricPassRule": "两条共用项与所选一轨那条都成立才算完成；数字与题面不符即退回。",
      "rubricItems": [
        "共用｜区分测试通过率与验收栏位填报率，保留各自待核事项。",
        "共用二｜参与机构共同确认政策，工程保留验证证据；替代方案走联合评审。",
        "实现轨｜9/12 = 75% 已通过，三项历史验证失败，留阻断及替代限制。",
        "规则轨｜3/4 = 75% 栏位有内容，1/6 更正约 16.7%；补时间精度和期限。"
      ],
      "sampleAnswerALabel": "实现轨样答：",
      "sampleAnswerA": "通过 9/12 = 75%，三项历史验证失败，保持阻断。外部日志缺保管人、期限及调阅权限，交联合评审，由工程提交验证证据。3/4 = 75% 的栏位有内容，不能证明要求覆盖；时间精度和期限由三方补齐。",
      "sampleAnswerBLabel": "规则轨样答：",
      "sampleAnswerB": "已有内容的栏位为 3/4 = 75%，更正 1/6 约 16.7%。补时间精度及保留期限，由三方确认。9/12 通过为 75%，三项验证失败仍阻断放行，由工程提交验证证据；外部日志缺保管人、期限和调阅权限，交联合评审。",
      "factSummary": "台账与记录。 三家机构共用 6 条记录，其中 1 条发生更正，须保留旧状态；验收表共 4 栏，3 栏已有内容。\n\n测试与规则。 原型 12 项测试通过 9 项，未通过 3 项都涉及历史还原。规则：条件未覆盖项不得上线；替代方案须写明限制并联合评审。任一轨都要列另一轨待核事项及政策、验证、替代方案的分工。\n\n模拟清单上有四栏：访问授权、可回查更正、报表使用的时区、保存期限。前三栏有内容，其中时区栏写明时区却没有时间精度；保存栏仍为空。规则轨可以提补精度与期限，三方确认政策后再定版。实现轨留三项历史测试失败，提交证据而不替业务核定规则。两份交件都保留一个未覆盖条件阻断放行的判断。\n\n外部日志未列保管人、期限和调阅权限。它须经联合评审，尚无等效结论。"
    },
    "tools": {
      "title": "先分清你能定规则，还是只能证明做得到",
      "summary": "规则错了系统再稳也没用，实现不够规则只是纸面。四个入口按你手上的材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "规则权与验证权",
          "description": "把决策对象、交付物与上线责任并排看。",
          "purposeHint": "项目里两个角色都写“负责系统设计”，看不出谁定验收时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "立项前的提问页",
          "description": "把规则归属、上线评审与回滚责任写成面谈问题。",
          "purposeHint": "准备面试甲方信息化或乙方项目岗，怕问不清权限时使用。",
          "ctaLabel": "打开提问页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "实现与规则偏好自评",
          "description": "看你更愿意写代码验证，还是更愿意梳理业务规则。",
          "purposeHint": "两个方向都做过一点，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "跨部门协作适应测试",
          "description": "梳理你对会议、需求变更与上线待命的接受度。",
          "purposeHint": "想转分析岗，但不确定受不受得了拉扯时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "区块链工程师",
          "href": "/zh/career/jobs/blockchain-engineers"
        },
        {
          "label": "计算机系统分析师",
          "href": "/zh/career/jobs/computer-systems-analysts"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-decides",
        "question": "共享台账要不要保留旧状态，谁说了算？",
        "answer": "业务方与合规要求说了算，分析岗负责把它写成可判定的条件，工程岗负责证明实现能否满足。工程按原验收条件提交验证记录。外部日志缺保管人、期限或调阅权限时保留待核，提交联合评审。变更条件须留有权人的审批。"
      },
      {
        "id": "choose",
        "question": "两个方向怎么选？",
        "answer": "看你想对哪件事负责。愿意为规则是否写全负责、能忍受反复确认，选分析；愿意为实现是否达标负责、能忍受条件变化与夜间上线，选工程。本站的兴趣前三项分别为 CIR 与 ICR，排序给出活动侧重，资历要看岗位与经验。\n\n华为云区块链实验室的开发工程师页面列技术组件迭代与产品维护，中芯国际的财务数字化岗位把业务规则、流程、数据关系和实施验收列为工作。面试时可以让对方举一个跨团队交件，分别核模块实现和复现记录、需求变更和验收依据由谁交付。两个雇主是工作分工样本，劳动条件以各自岗位为准。"
      },
      {
        "id": "entry",
        "question": "入行要什么条件？",
        "answer": "分析方向看业务建模与接口设计能力，能不能把模糊要求写成可验收条目，有实施、测试或业务经验时，可用对应的需求或验收交件证明迁移能力。工程方向看分布式系统与后端功底，能否讲清一次并发写入怎么处理。两边都不要求特定证书，项目记录比证书更有说服力。"
      },
      {
        "id": "pay",
        "question": "如何比较链上开发和系统分析的薪酬报价？",
        "answer": "比较书面薪酬报价时先分清雇用单位和工作责任。国家统计局 2025 年信息传输、软件和信息技术服务业给出非私营年均 248,752 元、私营年均 128,166 元，均为行业平均，无法拆分到链上开发和系统分析。\n\n把底薪、交付奖金、股权条件和维保值班分别列。工程岗可核签发版本、缺陷处理与验收证据是否纳入岗位等级；分析岗可核业务规则、验收条件和跨方确认是否影响定级。仅维护演示环境或照抄会议纪要又无复核职责的职位，未必能积累相应履历。用同城同等级的书面月薪与保底月数换算年额，未兑现股权和条件奖金单独列；宽口径行业工资只作背景。"
      },
      {
        "id": "signoff",
        "question": "上线单上该由谁签字？",
        "answer": "看项目章程、验收单和书面委托是否分开指定规则确认、测试复核与项目放行。一个职位可以负责交件，实际批准权限以项目授权文件为准。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能做什么？",
        "answer": "AI 可整理获准处理的访谈记录、起草字段说明和测试描述。北航招聘以长安链为平台集成的例子，北京数慧时空的需求分析岗用需求规格说明配合业务验收。规格能说明要验什么，受控版本和测试记录能说明验过什么。分析人回访业务方确认需求，工程人记录验证结果，授权人核准交付。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从工程转分析，要补访谈技巧、流程建模与验收写法，还要习惯没有最终解释权；从分析转工程，要补代码、并发与测试，重新适应被人评审代码。两边共通的是能把一件事拆成可判定的条件，这个能力迁移得最顺。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位工资（信息传输与软件业）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "信息传输、软件和信息技术服务业：非私营 248,752 元、私营 128,166 元。门类均值，两岗均未单列。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜15-1299.07",
            "href": "https://www.onetonline.org/link/details/15-1299.07",
            "note": "美国区块链工程师任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜15-1211.00",
            "href": "https://www.onetonline.org/link/details/15-1211.00",
            "note": "美国计算机系统分析师任务条目，页面标注 Bright Outlook。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：CI 与 IC。"
          }
        ]
      },
      {
        "id": "exam",
        "title": "资格考试与标准",
        "links": [
          {
            "label": "中国计算机技术职业资格网",
            "href": "https://www.ruankao.org.cn/",
            "note": "系统分析师等资格的考试安排与合格标准发布入口。"
          },
          {
            "label": "全国标准信息公共服务平台",
            "href": "https://std.samr.gov.cn/",
            "note": "软件文档与系统集成相关国家标准的检索入口。"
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
            "note": "2025 年 5 月全国估计，含中位数与分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "美国 2025–2035 年就业变化与每年空缺估计。"
          }
        ]
      },
      {
        "id": "local-work-examples",
        "title": "中国大陆技术开发与业务系统需求的雇主样本",
        "links": [
          {
            "label": "华为云区块链实验室：区块链开发工程师",
            "href": "https://www.huaweicloud.com/lab/blockchain/career.html",
            "note": "雇主列开发技术组件、模块增量迭代及已上线产品维护。"
          },
          {
            "label": "中芯国际：财务数字化需求分析师",
            "href": "https://smics.zhiye.com/socialxq?c=&jc=1&jobId=390866945&ky=&p=1%5E-1%2C3%5E-1",
            "note": "雇主列业务规则、流程、数据逻辑及与业务、IT、供应商协调验收。"
          },
          {
            "label": "区块链工程技术人员国家职业技术技能标准",
            "href": "https://www.mohrss.gov.cn/SYrlzyhshbzb/rencairenshi/zcwj/202102/P020210222369587479354.pdf",
            "note": "官方标准列架构、应用、测试、部署及运维层次，用于理解工作范围。"
          }
        ]
      },
      {
        "id": "cn-ledger-and-analyst-local-employers",
        "title": "链上开发与需求分析的本地出处",
        "links": [
          {
            "label": "北京航空航天大学｜区块链相关岗位招聘",
            "href": "https://hr.buaa.edu.cn/info/1049/7331.htm",
            "note": "第二部分为具名单位的集成与平台职责，不代表普遍任职要求。"
          },
          {
            "label": "北京数慧时空｜需求分析工程师招聘原文",
            "href": "https://jobcareer.sdu.edu.cn/eweb/jygl/index.so?id=8P9gBV7CcUCiLm1ZXWPboA&modcode=jygl_zpxxck&subsyscode=zpfw&type=ssoViewZpxx",
            "note": "山东大学就业网发布雇主原文。核职位 1 的北京地点、规格说明和业务验收检查。"
          },
          {
            "label": "湖南省工信厅｜计算机技术与软件专业资格说明",
            "href": "https://gxt.hunan.gov.cn/gxt/rkb/zgjs11/202202/t20220210_22483924.html",
            "note": "资格介绍第 2 项支持需求分析和规格文档范围，项目签字另需授权。"
          },
          {
            "label": "财政部｜政府采购需求和履约验收的指导意见",
            "href": "https://www.mof.gov.cn/gkml/caizhengwengao/2017wg/wg201702/201706/t20170602_2614096.htm",
            "note": "定位逐项采购需求、验收分工与书面记录，模拟项目角色另由题面指定。"
          },
          {
            "label": "财政部｜采购活动内部控制管理指导意见",
            "href": "https://www.ccgp.gov.cn/zcfg/mof/201607/t20160704_6992030.htm",
            "note": "比较需求制定、复核及验收分工。只用于政府采购示例。"
          },
          {
            "label": "人社部等三部门｜区块链工程技术人员职业信息",
            "href": "https://www.cac.gov.cn/2020-07/06/c_1595589182407657.htm",
            "note": "区分职业识别、职责和具体项目上线授权。"
          }
        ]
      },
      {
        "id": "cn-local-architecture-and-responsibilities",
        "title": "大陆架构标准与系统协作原件",
        "links": [
          {
            "label": "GB/T 42752-2023 区块链和分布式记账技术参考架构",
            "href": "https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=CF555522B65CE3CA20F3035A56D1A136",
            "note": "现行推荐性标准，用于技术架构比较。不能据其推断统一执业资格。"
          },
          {
            "label": "国务院令第 809 号《政务数据共享条例》",
            "href": "https://www.mee.gov.cn/zcwj/gwywj/202506/t20250604_1120657.shtml",
            "note": "第 24 条涉及系统对接及业务协同，第 33 条鼓励区块链等技术在政务数据共享应用。条例适用于政务数据共享。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "blockchain-engineers-vs-computer-systems-analysts",
    "locale": "en",
    "title": "Blockchain Engineers vs. Computer Systems Analysts: Who Writes the Rule, Who Proves It Holds",
    "shortTitle": "Blockchain engineer vs. systems analyst",
    "description": "Three organizations share one ledger, and a correction has to show its prior state. The analyst turns that requirement into testable acceptance criteria; the engineer proves whether an implementation meets them. The comparison covers decision rights, verification duty and release sign-off.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A computer systems analyst converts how organizations hand work to each other into criteria someone can test: who may write, what a correction must preserve, who needs to see the prior state, and how a dispute gets traced. A blockchain engineer proves whether a given implementation satisfies those criteria — whether ordering can be reconstructed, how conflicting writes resolve, and whether throughput holds. The business side owns the rule, the analyst writes it down, the engineer verifies the build, and release approval follows the assignment recorded for that project. Compare the named Ondo product engineering opening with the Harvard business systems role. In the former, ask what testing and release evidence you own. In the latter, ask how existing workflows, software and acceptance criteria fit together.",
      "roleA": {
        "badgeTitle": "Blockchain engineer",
        "riasecLabel": "Holland top 3 CIR · profile code CI",
        "aliases": "Posted as blockchain developer, smart contract engineer, distributed systems engineer or protocol engineer. Some roles are contract-only; others own nodes, keys and operations.",
        "keywords": "write ordering, contract logic, correction history, throughput testing"
      },
      "roleB": {
        "badgeTitle": "Systems analyst",
        "riasecLabel": "Holland top 3 ICR · profile code IC",
        "aliases": "Posted as business systems analyst, requirements analyst, IT systems analyst or solutions analyst. Sitting in IT versus sitting in the business changes how much authority the role carries.",
        "keywords": "business rules, interface contracts, acceptance criteria, change impact"
      },
      "interviewBoundaryTitle": "Three questions before the kickoff",
      "interviewBoundaryQuestions": [
        "Which group has final say on the business rule, and may an analyst decide it alone?",
        "What counts as proof that the build satisfies a criterion, and who tests independently?",
        "Who approves release, and who can order a rollback?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CI and IC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One shared ledger, two tracks: rule and build",
      "summary": "The rule track turns handoffs into testable criteria. The build track verifies a candidate against each one. They converge on the release decision.",
      "ariaLabel": "Division of work between acceptance criteria and implementation verification",
      "leftZoneTitle": "Build track",
      "leftSteps": [
        {
          "title": "Choose and design",
          "detail": "Settle the multi-party write model, where data lives and where authority stops"
        },
        {
          "title": "Implement and self-test",
          "detail": "Encode the rule in contracts or services, with version and configuration recorded"
        },
        {
          "title": "Verify criterion by criterion",
          "detail": "Run the scenarios, then report passes, failures and limitations without rounding up"
        }
      ],
      "centerZoneTitle": "One criteria set and one test record",
      "upperBridge": {
        "title": "Criteria down",
        "line1": "Write authority and correction rule",
        "line2": "Trace depth and retention period"
      },
      "lowerBridge": {
        "title": "Evidence up",
        "line1": "Per-criterion verification result",
        "line2": "Failures and stated limitations"
      },
      "rightZoneTitle": "Rule track",
      "rightSteps": [
        {
          "title": "Hand off reviewed criteria",
          "detail": "Give the build team the agreed write rights, correction rules, retention and acceptance criteria"
        },
        {
          "title": "Trace the effect of changes",
          "detail": "Record interfaces, reports and reconciliation that a criteria change would affect"
        },
        {
          "title": "Review the returned evidence",
          "detail": "Match each result to a criterion, log exceptions and refer the release decision to its owner"
        }
      ]
    },
    "matrix": {
      "title": "Both change the same system; they do not decide the same things",
      "summary": "Seven dimensions: decision rights, record subject, delivery, failure mode, cadence, entry route and overreach risk.\n\nNAVSUP’s systems analyst posting assigns requirements delivery and collaboration with development staff. NIST’s blockchain overview describes record behavior at the system level. Neither document names the release approver for a private employer. Compare employer role scope and the project’s written approval chain separately.\n\nArizona’s law addresses electronic signatures and terms using smart contracts. Delaware permits qualifying electronic corporate records, including on distributed networks. These examples concern records and agreements. Confirm sector obligations separately when checking a job description or a launch checklist.",
      "roleAColumn": "Blockchain",
      "roleBColumn": "Systems analyst",
      "expandButtonLabel": "Show 2 more: Entry route, Overreach risk",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "decision-rights",
          "dimension": "Decision rights",
          "roleA": "Technical approach: data model, ordering guarantees, and which performance trade-off to accept.",
          "roleB": "Business rule and acceptance basis: what counts as a correction, how long it is kept, who may change it.",
          "defaultVisible": true
        },
        {
          "id": "record-subject",
          "dimension": "Record subject",
          "roleA": "Design notes, contract version, test cases and results, throughput and capacity data.",
          "roleB": "Interview notes, process maps, interface contracts, acceptance list, change impact.",
          "defaultVisible": true
        },
        {
          "id": "delivery",
          "dimension": "Delivery",
          "roleA": "A running prototype and a per-criterion verdict, failures included.",
          "roleB": "A criteria set someone can test, plus the list of affected processes.",
          "defaultVisible": true
        },
        {
          "id": "failure-mode",
          "dimension": "Failure mode",
          "roleA": "Wrong ordering or authority model makes the correction history unrecoverable, and the data has to be rebuilt.",
          "roleB": "A missing rule leaves each party with its own definition of whether something changed.",
          "defaultVisible": true
        },
        {
          "id": "cadence",
          "dimension": "Cadence",
          "roleA": "Design and integration work may cluster around release windows. Ask which rotations you cover and whether after-hours time is paid.",
          "roleB": "Interviews, requirements reviews and acceptance all involve coordination. Ask which teams attend and how unresolved changes are scheduled.",
          "defaultVisible": true
        },
        {
          "id": "entry-route",
          "dimension": "Entry route",
          "roleA": "Distributed systems and backend depth; the interview probes how you handle one concurrent write. A Boston engineering opening at Fidelity puts blockchain architecture and technical review on the engineering track.",
          "roleB": "Business modeling and interface design; the interview probes whether you can turn a vague request into a testable line. Fidelity’s wallet systems analyst opening in the same city asks for interface mapping, requirements and reconciliation, even though it also asks for blockchain familiarity.",
          "defaultVisible": false
        },
        {
          "id": "overreach-risk",
          "dimension": "Overreach risk",
          "roleA": "Deciding for the business that a correction need not keep history, because the implementation is easier that way.",
          "roleB": "Writing a specific implementation into the acceptance criteria and narrowing the technical options.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One correction, no prior state: the shared ledger fails traceability",
      "summary": "Paper setting: three organizations hold six records, one of which was corrected and must show its earlier value.",
      "triggerLabel": "Criteria and implementation disagree: ",
      "triggerBody": "The criterion says every correction preserves the prior state and can be replayed in time order. The prototype accepts corrections but stores only the latest value, reconstructing history from a separate log. Nine of twelve tests pass; the three failures all concern traceability.",
      "triggerCaveat": "Organization counts, record counts, test counts and pass results are paper values for practicing acceptance judgment. They describe no real system.",
      "rows": [
        {
          "stage": "Check whether the criterion is testable",
          "roleLabel": "Systems analyst",
          "tone": "roleB",
          "verifiedFacts": "The criterion requires the prior state to survive and replay in order; one of six records was corrected, 1/6 ≈ 16.7%.",
          "openGaps": "Whether replay must resolve to the second was never settled in the interviews.",
          "actionAndApproval": "Add time precision and retention period, confirm with all three parties, then freeze the criteria."
        },
        {
          "stage": "Show how far the build gets",
          "roleLabel": "Protocol engineer",
          "tone": "roleA",
          "verifiedFacts": "Nine of twelve tests pass, 9/12 = 75%; all three failures involve reconstructing history.",
          "openGaps": "Whether the external log is acceptable as equivalent evidence is a business decision, not an engineering one.",
          "actionAndApproval": "Issue the per-criterion verdict with failures and the limitation of the alternative; do not self-certify equivalence."
        },
        {
          "stage": "Decide the release",
          "roleLabel": "Joint business and IT review (simulated)",
          "tone": "roleA",
          "verifiedFacts": "The three failures are recorded as pre-release conditions; the alternative depends on a log outside the ledger.",
          "openGaps": "Ownership and audit access for that external log are not yet in the contract.",
          "actionAndApproval": "With no evidence that the external log covers the failed requirements, the joint review withholds release. Keep the system in internal testing and return for approval once the evidence is complete."
        }
      ],
      "recoveryAcceptanceTitle": "When this acceptance would hold",
      "recoveryAcceptanceCriteria": "Criteria name time precision and retention; every test maps to a criterion; each failure has a disposition; the release decision is written with a named owner. All four.",
      "defenseLayerNote": "The split is not technical depth. It is who may define what counts as done: the business and the analyst define it, and the engineer can only show the distance between the build and the definition."
    },
    "payAndCerts": {
      "title": "Pay: one occupation with its own line, one that borrows its parent's",
      "summary": "The published blockchain figures describe the broader 15-1299 category. OEWS publishes wages for computer systems analysts as a distinct occupation.",
      "salaryHeading": "Match the number to the population",
      "salaryBody": "May 2025 OEWS reports $116,580 as the median for Computer Occupations, All Other — the 15-1299 residual category that contains blockchain engineers — with $55,940 at the 10th percentile, $79,370 at the 25th, $157,500 at the 75th and $188,470 at the 90th. The separate BLS employment projections use the same broader category, with roughly 471,200 jobs in the base year, projected growth of 5.1% through 2035 and about 27,000 openings a year. The category also holds several unrelated computer occupations, so none of it can be cited as a blockchain-engineer wage.\n\nComputer systems analysts are measured directly: a $105,850 median, $67,340 at the 10th percentile, $82,860 at the 25th, $134,110 at the 75th and $167,710 at the 90th, from OEWS. The projections for that occupation separately place base employment at about 544,400 jobs, with projected growth of 7.9% and about 32,900 annual openings.\n\nReport the two occupations at their published wage scopes. The first is a residual-category median covering several computer occupations, while the second is a single occupation. Read each on its own percentiles, and treat any blockchain salary quoted from a job posting as an employer offer rather than as an occupational statistic. For actual offers, compare the same city, role level and regular paid hours. Separate base pay, on-call terms and contingent equity from the survey wage. The OEWS measure excludes overtime premiums and employer benefit costs.",
      "certs": [
        {
          "name": "Systems analyst: certification is optional, evidence is not",
          "officialScope": "No license governs the title. The IIBA's CBAP and PMI's PBA are voluntary credentials that require documented hours of business analysis work; employers vary in whether they screen for them. Federal roles may substitute a specified number of years of experience for a degree.",
          "workplaceBoundary": "A certificate does not confer authority to sign off a requirement or accept a system. That authority comes from the project role and the governance document.",
          "verificationTips": "Ask whether the credential affects grade or pay, and who signs the requirements baseline.",
          "officialLinks": [
            {
              "label": "PMI Professional in Business Analysis",
              "href": "https://www.pmi.org/certifications/business-analysis-pba",
              "note": "See education and experience routes for this professional certification. It does not convey release authority."
            }
          ]
        },
        {
          "name": "Blockchain engineer: no license, audit exposure instead",
          "officialScope": "Check employer requirements for the title, and check the activity before assuming there is no license requirement. The Fidelity example lists distributed systems and engineering work; any regulated function needs a separate review. Where the system supports regulated activity, the compliance obligation attaches to the institution, not to the engineer's title. Arizona §44-7061 recognizes blockchain-secured signatures as electronic signatures and prevents a contract from being denied legal effect solely because it contains a smart-contract term. Delaware §224 allows company records in distributed electronic networks with prompt conversion to legible paper and additional conditions for stock ledgers. These rules concern signatures or records. Release approval remains with the authorized project or company role.",
          "workplaceBoundary": "An engineer can verify that an implementation meets a stated criterion. Confirming regulatory compliance or replacing an audit is outside that role.",
          "verificationTips": "Ask whether code is reviewed by a second team, whether contracts are audited externally, and who approves a mainnet release."
        }
      ],
      "interviewChecklistTitle": "Four things to pin down before joining",
      "interviewChecklistQuestions": [
        {
          "label": "Role split",
          "question": "Am I writing criteria, building to them, or both?"
        },
        {
          "label": "Authority",
          "question": "When two departments disagree, who decides, and can I change a criterion alone?"
        },
        {
          "label": "Release path",
          "question": "Which reviews gate a release, and who can call a rollback?"
        },
        {
          "label": "Existing debt",
          "question": "How much of the current system is documented and covered by tests?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the work you want to own, and the pressure you can take",
      "summary": "Skills and conditions are separate. Writing rules means being challenged by every party; building means criteria that move.",
      "skillsHeading": "Work worth owning",
      "skillsOptions": [
        {
          "id": "modeling",
          "track": "roleB",
          "label": "Turn vague into testable",
          "summary": "Willing to ask who changes what, what survives, and who reads it, until each line can pass or fail.",
          "interviewQuestions": [
            "Who attends the requirements review?"
          ]
        },
        {
          "id": "interface",
          "track": "roleB",
          "label": "Specify the interface",
          "summary": "Willing to define field meaning, error behavior and version compatibility in writing.",
          "interviewQuestions": [
            "How are interface changes announced downstream?"
          ]
        },
        {
          "id": "ordering",
          "track": "roleA",
          "label": "Get write ordering right",
          "summary": "Willing to handle conflicting writes and explain why the ordering rule is the one chosen.",
          "interviewQuestions": [
            "How are concurrent conflicts handled today?"
          ]
        },
        {
          "id": "verdict",
          "track": "roleA",
          "label": "Report the verdict honestly",
          "summary": "Willing to run every criterion and record failures without softening them.",
          "interviewQuestions": [
            "How is test data separated from production?"
          ]
        }
      ],
      "conditionsHeading": "Pressure I can carry",
      "conditionsOptions": [
        {
          "id": "ambiguity",
          "track": "roleB",
          "label": "Persistent ambiguity",
          "summary": "Accepts that stakeholders contradict themselves and the answer arrives on the fourth pass.",
          "interviewQuestions": [
            "What is the change-control path for requirements?"
          ]
        },
        {
          "id": "meetings",
          "track": "roleB",
          "label": "Meeting-heavy weeks",
          "summary": "Accepts that half a day can disappear into cross-department review.",
          "interviewQuestions": [
            "How many review sessions run in a typical week?"
          ]
        },
        {
          "id": "release",
          "track": "roleA",
          "label": "Night releases and on-call",
          "summary": "Accepts release windows outside business hours and pages when production breaks.",
          "interviewQuestions": [
            "How is the on-call rotation built, and how are incidents graded?"
          ]
        },
        {
          "id": "churn",
          "track": "roleA",
          "label": "Criteria that move",
          "summary": "Accepts that acceptance criteria change mid-build and rework is normal.",
          "interviewQuestions": [
            "At which week does the scope freeze?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a build that was finished but rejected: who wrote the criteria, and what changed afterward?"
      ],
      "crossTrackNote": "Bring a sample acceptance criterion and a simulated change-history report. Ask which one you would own on your first release, who can change its evidence requirements and whether you will see the reviewers’ response. Use that answer to choose between specification and implementation work.",
      "offlinePrintHint": "Print it and note how many releases a month you can absorb, then compare it with the team's calendar."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper acceptance: six records, three ratios",
      "summary": "Inspect the decision criteria and resulting records in this paper exercise.",
      "publicLinksHeading": "Public sources to check against: ",
      "publicLinks": [
        {
          "label": "GAO Agile Assessment Guide, SEVIS example",
          "href": "https://www.gao.gov/assets/d24105506.pdf",
          "note": "Pages 103 and 108–109 distinguish acceptance criteria and completion evidence."
        },
        {
          "label": "NIST IR 8202, Blockchain Technology Overview",
          "href": "https://csrc.nist.gov/pubs/ir/8202/final",
          "note": "Read the description of published history in normal operation. The project data in the exercise are simulated."
        }
      ],
      "factSummaryHeading": "Exercise material (paper setting): ",
      "taskA": {
        "title": "Build track: write the verdict",
        "instruction": "Report the test pass rate and the share of fields with entries. State the failed checks, the alternative’s limitations, the rule track’s open items and the joint reviewers’ responsibilities."
      },
      "taskB": {
        "title": "Rule track: complete the criteria",
        "instruction": "Report the test pass rate. Calculate the field-entry and correction rates, then state the two pending conditions, the build track’s open items and the joint reviewers’ responsibilities."
      },
      "rubricTitle": "Self-check: three ratios and one authority line",
      "rubricHeading": "Three items per track: two shared plus your own",
      "rubricPassRule": "Both shared items and the item for your chosen track must hold. Any figure that contradicts the material goes back.",
      "rubricItems": [
        "Shared | Separates the test pass rate from the rate of fields with entries and preserves both open decisions.",
        "Shared two | The participating organizations confirm policy. Engineering supplies evidence. The alternative goes to joint review.",
        "Build track | Reports 9/12 passed (75%), three failures, the release block and limitations of the alternative.",
        "Rule track | Reports 3/4 fields with entries (75%) and 1/6 corrected (about 16.7%). Adds timestamp precision and retention."
      ],
      "sampleAnswerALabel": "Build track response: ",
      "sampleAnswerA": "Nine of twelve checks passed (75%), with three history failures blocking release. The external log lacks a named custodian, retention and audit access. Send it for joint review with engineering’s evidence. Three of four fields have entries (75%), but that does not show all requirements are met. The participating organizations confirm the timestamp precision and retention requirements.",
      "sampleAnswerBLabel": "Rule track response: ",
      "sampleAnswerB": "Three of four fields have entries (75%); one of six records was corrected (about 16.7%). Add timestamp precision and retention, then get joint confirmation from the three organizations. Nine of twelve checks passed (75%); keep release blocked by the three failures and have engineering submit the evidence. Send the alternative log for joint review because custodian, retention and audit access are absent.",
      "factSummary": "Ledger and records. Three organizations share six records; one was corrected and must keep its prior state. The acceptance sheet has four fields; three have entries.\n\nTests and rules. The prototype passes nine of twelve tests; the three failures all concern history. Rules: an uncovered criterion blocks release, and an alternative needs its limitation stated and a joint review. Either track must record the other track’s open items and who confirms policy, submits evidence, and reviews the alternative.\n\nThe mock requirements sheet lists authorized access, reviewable corrections, the reporting timezone and the retention requirement. Only the first three have entries. The timezone field names the zone but leaves its timestamp precision open. Propose filling both detail gaps. The participating organizations confirm policy together, while the engineer submits evidence and flags the release block.\n\nThe mock alternative proposes an external log. The packet gives no owner, retention period or audit access for it. Joint review is still required. The log has not been accepted as equivalent."
    },
    "tools": {
      "title": "Decide whether you set the rule or prove the build",
      "summary": "A stable system with the wrong rule still fails; a perfect rule with no implementation is a document. Choose by the material in hand.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Rule authority versus build authority",
          "description": "Place decision rights, delivery and release duty side by side.",
          "purposeHint": "Both titles say system design and neither says who owns acceptance.",
          "ctaLabel": "Compare both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Kickoff question sheet",
          "description": "Turn rule ownership, release gates and rollback into questions.",
          "purposeHint": "You are interviewing for an in-house or consultancy role and cannot see where authority stops.",
          "ctaLabel": "Open the question sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Build-and-specify preference scan",
          "description": "See whether you would rather verify an implementation or elicit a rule.",
          "purposeHint": "You have done a bit of both and want evidence before choosing.",
          "ctaLabel": "Take the scan",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Cross-team negotiation profile",
          "description": "Assess how you handle meetings, shifting scope and release pressure.",
          "purposeHint": "You are considering analysis work and unsure about the negotiation load.",
          "ctaLabel": "View your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Two role profiles",
      "profileLinks": [
        {
          "label": "Blockchain engineers",
          "href": "/en/career/jobs/blockchain-engineers"
        },
        {
          "label": "Computer systems analysts",
          "href": "/en/career/jobs/computer-systems-analysts"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-rules",
        "question": "Who decides whether a correction keeps its old value?",
        "answer": "The business owner, constrained by whatever the regulator or auditor requires. The analyst writes that decision as a testable criterion; the engineer shows whether the build satisfies it. An engineer keeps the existing requirement. If an alternative lacks a custodian, retention terms, or audit access, send it for joint review as an open question. Document the governing approval before changing the criteria."
      },
      {
        "id": "pick",
        "question": "Which role fits me better?",
        "answer": "Ask which failure you would rather own. An incomplete rule that ships, or a build that cannot meet a clear rule. Analysis owns the first and spends its time confirming; engineering owns the second and spends its time on ordering, keys and release windows. The site displays CIR and ICR as the top three interests. Use the actual work and review responsibility to choose a role."
      },
      {
        "id": "entry-route",
        "question": "How do people actually enter these roles?",
        "answer": "Check the actual work product first. Harvard Medical School’s systems analyst example calls for defining requirements, mapping user journeys and reviewing prototypes with stakeholders. A U.S. blockchain engineer posting from Ondo Finance describes designing smart-contract systems and staying involved in their deployment, monitoring and maintenance. The jobs have different industries and experience requirements, so use them to identify the type of work, then compare the expectations of the employers you are applying to. Bring a traceable requirement and its validation evidence to an analysis interview, or an implementation and test record to a platform engineering interview."
      },
      {
        "id": "pay-compare",
        "question": "How do I compare blockchain and systems analyst offers?",
        "answer": "Start with two actual offers. In May 2025 national OEWS, $116,580 is the annual median for the 15-1299 residual group. Systems analysts have a separately measured median of $105,850. Subtracting those medians cannot isolate blockchain-engineer pay.\n\nFor the same location and level, list base pay and guaranteed months, release or on-call supplements, cash awards and equity conditions. An engineer can ask whether owning version evidence and production acceptance earns a higher grade. An analyst can ask how binding requirements and cross-team sign-off are credited. Support work limited to demonstrations or transcribing meeting notes may add less relevant responsibility than the title suggests. Compare guaranteed annual cash first and model overtime, equity or deferred bonuses separately.\n\nTwo Boston Fidelity postings show why grade belongs on the first line of your comparison. The engineering example is a vice president position, with base pay of USD 140,000–285,000 a year. The systems analyst example is manager-level, with base pay of USD 80,000–153,000. The posted bands describe the two openings and exclude conditional variable pay. Compare responsibilities at the same grade before using a band to set your own pay expectations."
      },
      {
        "id": "signoff",
        "question": "Who signs a release?",
        "answer": "Read the project charter and delegation records. They should identify who confirms the rule, who reviews the test report and who can accept the release. Confirm whether one person or separate roles own those approvals."
      },
      {
        "id": "ai",
        "question": "What can AI do in these roles?",
        "answer": "It can group approved interview notes and draft field descriptions or test cases. Fidelity’s Boston analyst posting names SQL and Postman for analysis, and its engineering posting names Hardhat among contract development tools. A tool-assisted observation still needs a record that the reviewer can trace. The analyst confirms criteria with the business owner, engineering submits the test record, and the delegated approver signs the release."
      },
      {
        "id": "switch",
        "question": "What transfers between analysis and engineering?",
        "answer": "The ability to decompose a problem into pass-or-fail statements transfers cleanly. Moving to analysis requires interview skill and tolerance for not having the final word; moving to engineering requires concurrency, testing and accepting code review. Neither move is a promotion, and neither shortens the other's learning curve much."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Task and scope references",
        "links": [
          {
            "label": "O*NET OnLine | 15-1299.07",
            "href": "https://www.onetonline.org/link/details/15-1299.07",
            "note": "Task and context detail for blockchain engineers."
          },
          {
            "label": "O*NET OnLine | 15-1211.00",
            "href": "https://www.onetonline.org/link/details/15-1211.00",
            "note": "Task detail for computer systems analysts."
          },
          {
            "label": "O*NET interest classification data",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC source: CI and IC."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection tables",
        "links": [
          {
            "label": "BLS OEWS national tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "Data collected for May 2025; blockchain headcount follows the 15-1299 group."
          },
          {
            "label": "BLS projections for computer occupations",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 growth and average annual openings."
          }
        ]
      },
      {
        "id": "practice",
        "title": "Analysis practice references",
        "links": [
          {
            "label": "IIBA business analysis body of knowledge",
            "href": "https://www.iiba.org/career-resources/a-business-analysis-professionals-foundation-for-success/babok/",
            "note": "Public overview of requirements and acceptance practice."
          },
          {
            "label": "NIST digital identity guidelines",
            "href": "https://www.nist.gov/identity-access-management",
            "note": "Reference for access control questions when a shared ledger crosses organizations."
          }
        ]
      },
      {
        "id": "employer-and-work-products",
        "title": "U.S. implementation and analyst work examples",
        "links": [
          {
            "label": "Ondo Finance: U.S. blockchain engineer example",
            "href": "https://job-boards.greenhouse.io/ondofinance/jobs/4521614009",
            "note": "Employer describes design and implementation of smart-contract systems, as well as their monitoring and maintenance."
          },
          {
            "label": "BLS: computer systems analysts, duties and work environment",
            "href": "https://www.bls.gov/ooh/computer-and-information-technology/computer-systems-analysts.htm#tab-2",
            "note": "National occupational description for working with managers, assessing systems, and designing improvements."
          },
          {
            "label": "Harvard Medical School: Business Systems Analyst example",
            "href": "https://jobs.smartrecruiters.com/harvarduniversity/3743990015072296-business-systems-analyst-harvard-integrated-life-sciences",
            "note": "Employer describes defining requirements, mapping workflows, reviewing prototypes and working with stakeholders."
          }
        ]
      },
      {
        "id": "us-ledger-and-federal-systems-examples",
        "title": "Ledger record design and a federal analyst assignment",
        "links": [
          {
            "label": "NISTIR 8202: Blockchain Technology Overview",
            "href": "https://www.nist.gov/publications/blockchain-technology-overview",
            "note": "See the scope of a shared tamper-evident ledger under normal operation. It does not assign business authority."
          },
          {
            "label": "USAJOBS: NAVSUP systems analyst example",
            "href": "https://www.usajobs.gov/job/894175300",
            "note": "Duties identify requirements delivery alongside development and technical support in one federal employer sample."
          }
        ]
      },
      {
        "id": "state-records-and-agreement-boundary",
        "title": "State examples for records and agreements",
        "links": [
          {
            "label": "Arizona Revised Statutes §44-7061",
            "href": "https://www.azleg.gov/ars/44/07061.htm",
            "note": "Supports the stated legal effect of specified blockchain signatures and contract terms in Arizona."
          },
          {
            "label": "Delaware General Corporation Law §224",
            "href": "https://delcode.delaware.gov/title8/c001/sc07/",
            "note": "Supports conditional use of distributed electronic networks for company records."
          }
        ]
      },
      {
        "id": "primary-work-and-training",
        "title": "U.S. analysis credentials and pay definitions",
        "links": [
          {
            "label": "IIBA CBAP eligibility",
            "href": "https://www.iiba.org/business-analysis-certifications/cbap/",
            "note": "Use the official application eligibility and experience history. This is a voluntary credential."
          },
          {
            "label": "BLS May 2025 OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "Use the federal wage-and-salary scope when comparing written offers."
          }
        ]
      },
      {
        "id": "fidelity-boston-hiring",
        "title": "Same-city example: Fidelity digital-asset hiring",
        "links": [
          {
            "label": "Fidelity: Boston DeFi product engineer",
            "href": "https://jobs.fidelity.com/en/jobs/2132217/vice-president-defi-product-engineer/",
            "note": "Vice president opening. Read The Role and the posted base-pay range."
          },
          {
            "label": "Fidelity: Boston wallet and DeFi systems analyst",
            "href": "https://jobs.fidelity.com/en/jobs/2136368/sr-systems-analyst-wallet-defi-yield-fidelity-digital-assets/",
            "note": "Manager-level opening. Read The Role, system interfaces and requirements, and the posted base-pay range."
          }
        ]
      }
    ]
  },
  {
    "pairId": "blockchain-engineers-vs-computer-systems-analysts",
    "locale": "zh-TW",
    "title": "區塊鏈工程師 vs 電腦系統分析師：共用帳本要留舊狀態，誰定規則、誰證明做得到",
    "shortTitle": "區塊鏈工程 vs 系統分析",
    "description": "三個單位要共用一套帳本，更正時必須看得到舊狀態。分析端把業務要求寫成可驗收的條件，工程端證明候選實作能不能滿足。本文比較規則制定權、驗證責任、上線核准與證照界線，並附一份紙上驗收練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "電腦系統分析師把跨單位的業務交接翻成可驗收的規則：誰能寫入、更正後留什麼、舊狀態給誰看、爭議怎麼追。區塊鏈工程師負責證明某套實作能不能滿足這些規則：更正順序能不能還原、多方寫入衝突怎麼解、吞吐量夠不夠。業務方與分析人員確認需求，工程端交驗證證據。上線核准依該案章程和授權辦理。 中華電信研究院的應用包含智慧存證、身分認證和保險服務。應徵工程職先查負責哪項交件，應徵系統整合職則查需求文件、既有服務介接與驗收分工。",
      "roleA": {
        "badgeTitle": "區塊鏈工程師",
        "riasecLabel": "何倫 前三維 CIR · 檔案碼 CI",
        "aliases": "職缺上寫區塊鏈開發、智能合約工程師、分散式系統工程師、鏈上應用開發。有的只寫合約，有的要管節點與維運，差別很大。",
        "keywords": "寫入順序、合約邏輯、更正追溯、效能驗證"
      },
      "roleB": {
        "badgeTitle": "電腦系統分析師",
        "riasecLabel": "何倫 前三維 ICR · 檔案碼 IC",
        "aliases": "職缺上寫系統分析師、業務分析師、需求分析師、解決方案分析。同一職稱可能設在資訊或業務單位，先查誰認定需求、誰核准變更。",
        "keywords": "業務規則、介面約定、驗收條件、變更影響"
      },
      "interviewBoundaryTitle": "立案前問清楚：規則誰定、實作誰驗、上線誰准",
      "interviewBoundaryQuestions": [
        "業務規則的最終解釋權在哪個部門？分析職務能不能替業務方決定？",
        "工程端交付什麼才算驗證通過？有沒有獨立測試或稽核環節？",
        "上線由誰核准？出問題時誰能決定回滾？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CI 與 IC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一套共用帳本，規則與實作分兩條線走",
      "summary": "分析線把業務交接寫成可驗收條件，工程線用候選實作逐條驗證。兩條線在「這套實作能不能上線」合流。",
      "ariaLabel": "跨單位共用帳本的規則制定與實作驗證分工",
      "leftZoneTitle": "實作這一側",
      "leftSteps": [
        {
          "title": "選型與設計",
          "detail": "確認多方寫入模型、資料存放位置與權限邊界"
        },
        {
          "title": "實作與自測",
          "detail": "把規則落到合約或服務邏輯，寫清版本與設定"
        },
        {
          "title": "逐條驗證",
          "detail": "依驗收條件跑情境，記錄通過、未通過與限制"
        }
      ],
      "centerZoneTitle": "同一份驗收條件與同一套測試紀錄",
      "upperBridge": {
        "title": "條件下達",
        "line1": "寫入權限與更正規則",
        "line2": "追溯深度與保存期限"
      },
      "lowerBridge": {
        "title": "結果回傳",
        "line1": "逐條驗證結論",
        "line2": "未通過項與限制說明"
      },
      "rightZoneTitle": "規則這一側",
      "rightSteps": [
        {
          "title": "交出已覆核的條件",
          "detail": "把確認的寫入、更正、保存期限與驗收條件交給工程端"
        },
        {
          "title": "看清變更影響",
          "detail": "記下規則異動牽涉的介面、報表和對帳程序"
        },
        {
          "title": "核對回傳佐證",
          "detail": "把實作結果逐項對回驗收條件，標示未通過項，再交負責人核可上版"
        }
      ]
    },
    "matrix": {
      "title": "都在改同一套系統，能決定的不是同一件事",
      "summary": "依決策對象、紀錄核心、交付物、出錯後果、節奏、入行查核與越界點七項對照，前五項預設展開。\n\n鏈結資產的開發職缺列單元測試與程式碼審查，分析職缺列 SRS、SAD、API 與 ERD。中華電信的一份招募 則把需求分析與區塊鏈實作放在同一職缺。判斷時對照各項交件與核准權限，職稱只能作為搜尋起點。",
      "roleAColumn": "區塊鏈工程師",
      "roleBColumn": "電腦系統分析師",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "decision",
          "dimension": "能決定什麼",
          "roleA": "技術方案與實作路徑：用什麼結構、怎麼保證順序、效能怎麼取捨。",
          "roleB": "業務規則與驗收標準：什麼算更正、留多久、誰有權改。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "設計說明、合約版本、測試案例與結果、效能與容量數值。",
          "roleB": "訪談紀錄、流程圖、介面約定、驗收清單與變更影響。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "可執行的原型與逐條驗證結論，含未通過項。",
          "roleB": "一套可判定的驗收條件，與受影響的流程清單。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "順序或權限設計錯了，更正歷史無法還原，只能重建資料。",
          "roleB": "規則寫漏了，上線後各方對「算不算改過」各說一套。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "平時做設計及跨系統整合測試。面談時另外核對上版時段及值班給付。",
          "roleB": "訪談、需求複核及驗收會接觸不同部門。應徵時問各部門何時參與、哪個窗口有權核定變更。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "看分散式系統與後端能力，能否講清一次併發寫入的處理。 國泰金控的臺北職缺以區塊鏈前端應用研發為主，可用既有系統作品說明自己負責哪一段。",
          "roleB": "看業務建模與介面設計，能否把模糊要求寫成可驗收條目。 同一家金控的系統分析職缺重需求訪談、規格與中台測試案例。也重視程式經驗，面談應準備曾把訪談結果寫成規格的例子。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "替業務方決定「更正不必留痕」，把技術便利當規則。",
          "roleB": "在驗收條件裡寫死實作方式，壓縮技術選型空間。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "三個單位共用一套帳本，一筆更正對不上舊狀態",
      "summary": "紙上情境：三個單位共 6 筆紙上紀錄，其中 1 筆曾更正，必須還原更正前的狀態。",
      "triggerLabel": "驗收條件與實作能力不一致：",
      "triggerBody": "分析端寫的條件是：任何更正必須保留舊狀態，且能依時間還原。工程端交付的原型能寫入更正，但只保留最新值，歷史靠一份獨立日誌補。12 項測試通過 9 項，未通過的 3 項都與追溯有關。",
      "triggerCaveat": "單位數、筆數、測試項與通過數都是紙上設定，只用來練習核對順序與驗收判斷，不對應任何真實系統。",
      "rows": [
        {
          "stage": "先確認條件寫清了嗎",
          "roleLabel": "電腦系統分析師",
          "tone": "roleB",
          "verifiedFacts": "條件要求保留舊狀態並可依時間還原；6 筆紀錄中 1 筆曾更正，佔 1/6 ≈ 16.7%。",
          "openGaps": "「依時間還原」是否需要精確到秒，訪談紀錄沒寫。",
          "actionAndApproval": "補上時間精度與保存期限兩項，回訪三個單位確認後再定稿。"
        },
        {
          "stage": "證明實作做到哪一步",
          "roleLabel": "區塊鏈工程師",
          "tone": "roleA",
          "verifiedFacts": "12 項測試通過 9 項，通過率 9/12 = 75%；3 項未通過都涉及歷史還原。",
          "openGaps": "獨立日誌能否作為等效證據，需業務方與分析端共同認定。",
          "actionAndApproval": "出具逐條驗證結論，標明未通過項與替代方案的限制，不自行認定「等效滿足」。"
        },
        {
          "stage": "誰能核准上線",
          "roleLabel": "業務與資訊聯合審查（模擬）",
          "tone": "roleA",
          "verifiedFacts": "未通過的 3 項列為上線前置條件；替代方案寫明依賴外部日誌。",
          "openGaps": "外部日誌的保存責任與稽核權限還沒寫進合約。",
          "actionAndApproval": "外部日誌尚未證明能補足未通過的項目，聯合審查暫不核准上線。先保留內部試行，補證後再送審。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次驗收站得住",
      "recoveryAcceptanceCriteria": "驗收條件含時間精度與保存期限；測試結論逐條對應條件；未通過項有明確處置；上線決定有書面紀錄與責任人。四項齊備才算完成。",
      "defenseLayerNote": "兩個職務的分界不在誰更懂系統，而在誰有權定義「算不算做到」：規則由業務與分析端定義，工程端只能證明實作與條件的差距。"
    },
    "payAndCerts": {
      "title": "薪資｜資訊通訊職類和細業別能看出什麼",
      "summary": "勞動部公布含系統分析和程式設計的資訊及通訊專業人員職類。這是可供兩個職務參照的產業背景，調查未替兩職分列薪資。",
      "salaryHeading": "先看這組數字屬於哪個職類",
      "salaryBody": "勞動部職類別薪資調查 114 年 7 月與 113 年全年資料：表 3（工業及服務業全體、依職類分列）中「資訊及通訊專業人員（含系統分析、程式設計、資料庫及網路專業人員）」平均經常性月薪 75,442 元、平均全年薪資所得 121.3 萬元；表 12 的「電腦程式設計、諮詢及相關服務業」同一職類為月薪 75,138 元、全年 112.0 萬元。\n\n表 12 同一列另載較廣的「出版影音及資通訊業」數值：月薪 80,088 元、全年 119.3 萬元。表 3 的全體、表 12 的大業別及細業別各涵蓋不同範圍，不能用來排序兩個職務。\n\n先用正式聘書確認保證月薪與固定給付。計畫津貼或獎金須看書面條件及發放日，派遣或承攬則查合約主體及結算時點。有股權時另核歸屬與變現，避免算入保證現金。各一份條件不明的聘書，先回到同地、同工時和同資歷下的固定薪。",
      "certs": [
        {
          "name": "電腦系統分析師：證照屬加分，不是准入",
          "officialScope": "臺灣沒有與此職務對應的執業證照；資訊技師考試與國際商業分析認證都屬加分條件，是否納入職等或加給由雇主決定。",
          "workplaceBoundary": "證照不影響能否簽需求或驗收；簽核權來自專案角色與治理文件。",
          "verificationTips": "問清證照是否納入職等、需求基線由誰簽，以及變更走哪個委員會。"
        },
        {
          "name": "區塊鏈工程師：無證照，看實作與稽核紀錄",
          "officialScope": "按職缺查分散式系統、後端與稽核工作經驗。鏈結資產的招募列程式碼審查；中華電信的一份招募兼列需求分析和實作。",
          "workplaceBoundary": "工程端可以驗證實作是否滿足條件，不能替業務方認定法遵，也不能取代外部稽核。",
          "verificationTips": "問清程式是否納入版本控管、合約有沒有外部稽核、主網上線由誰核准。"
        }
      ],
      "interviewChecklistTitle": "面談要問到的四件事",
      "interviewChecklistQuestions": [
        {
          "label": "職務分工",
          "question": "我在專案裡是定規則、做實作，還是兩頭都做？"
        },
        {
          "label": "決策權",
          "question": "需求衝突時誰決定？我能不能直接改驗收條件？"
        },
        {
          "label": "上線流程",
          "question": "上線要過哪幾道審查？回滾由誰決定？"
        },
        {
          "label": "技術債",
          "question": "現有系統的文件與測試覆蓋到什麼程度？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的本事，與能接受的交付壓力",
      "summary": "技能與條件分開勾。願意定規則的人，要接受被各方質疑；願意做實作的人，要接受條件反覆變。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "modeling",
          "track": "roleB",
          "label": "把模糊要求寫成條目",
          "summary": "願意逐條問清誰改、留什麼、給誰看，寫成可判定的句子。",
          "interviewQuestions": [
            "需求審查有哪幾方參加？"
          ]
        },
        {
          "id": "interface",
          "track": "roleB",
          "label": "把介面約定講清楚",
          "summary": "願意寫明欄位意義、異常回傳與版本相容規則。",
          "interviewQuestions": [
            "介面變更怎麼通知下游？"
          ]
        },
        {
          "id": "ordering",
          "track": "roleA",
          "label": "把寫入順序做對",
          "summary": "願意處理併發寫入與衝突，能講清為什麼這樣排序。",
          "interviewQuestions": [
            "併發衝突現在的處理方式是什麼？"
          ]
        },
        {
          "id": "verdict",
          "track": "roleA",
          "label": "把驗證做成清單",
          "summary": "願意逐條對驗收條件跑情境，未通過項照實寫。",
          "interviewQuestions": [
            "測試環境與正式資料怎麼隔離？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的交付條件",
      "conditionsOptions": [
        {
          "id": "ambiguity",
          "track": "roleB",
          "label": "長期面對模糊需求",
          "summary": "能接受業務方說法前後不一致，反覆確認再定稿。",
          "interviewQuestions": [
            "需求變更走什麼流程？"
          ]
        },
        {
          "id": "meeting",
          "track": "roleB",
          "label": "會議佔大量時間",
          "summary": "能接受跨部門協調與審查佔掉半天以上。",
          "interviewQuestions": [
            "一週大概幾個審查會？"
          ]
        },
        {
          "id": "release",
          "track": "roleA",
          "label": "上線與故障待命",
          "summary": "能接受上線時段在夜間，故障時隨時回應。",
          "interviewQuestions": [
            "值班怎麼排？故障分級怎麼定？"
          ]
        },
        {
          "id": "churn",
          "track": "roleA",
          "label": "條件反覆調整",
          "summary": "能接受驗收條件在開發中變化，返工不算意外。",
          "interviewQuestions": [
            "需求凍結在第幾週？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次「做完了但業務說不是這個意思」的經驗問：誰定的驗收條件、後來怎麼改的？"
      ],
      "crossTrackNote": "各挑一項會阻止上版的待查去問雇主：需求側出處未核要送哪位規則權責人，實作側更正紀錄未能還原要交誰複核。依你想負責的交件和單位給的評審時間來選。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的每月上線次數，面談時對照對方的發布節奏。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上驗收：六筆紀錄，三個比例",
      "summary": "只看紙本材料：先判斷條件夠不夠，再算覆蓋與通過率，最後寫一條上線意見。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "保誠人壽｜保險理賠聯盟鏈實際服務",
          "href": "https://www.pcalife.com.tw/zh/services-and-claims/claims/online-claims/blockchain/",
          "note": "參考申請同意及授權傳遞範圍，題內角色、表單和數量為模擬。"
        },
        {
          "label": "臺大技術交易網｜批號、產銷履歷與區塊鏈紀錄",
          "href": "https://mip.ord.ntu.edu.tw/prod1.asp?c1=02&c2=02&c3=13&ser=11924",
          "note": "臺灣原型以批號關聯履歷；題面另以測試紀錄查可否重建舊狀態。"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "實作軌 · 寫驗證結論",
        "instruction": "算測試通過率及欄位填寫比例，列失敗處置、替代限制、規則軌待查及聯合審查分工。"
      },
      "taskB": {
        "title": "規則軌 · 補驗收條件",
        "instruction": "報測試通過率，算已填和更正比例。列兩項待補條件、實作軌待查及聯合審查分工。"
      },
      "rubricTitle": "自查：三個比例加一條權限",
      "rubricHeading": "每軌三項：兩條共用加本軌一條",
      "rubricPassRule": "兩條共用項與所選一軌那條都成立才算完成；數值與題面不符即退回。",
      "rubricItems": [
        "共用｜分開測試通過率與填有內容的欄位比例，保留兩線待查。",
        "共用二｜各參與單位共同確認政策，工程交驗證紀錄；替代方案須經聯合審查。",
        "實作軌｜9/12 通過為 75%，保留三項歷史驗證失敗、放行阻擋與替代限制。",
        "規則軌｜3/4 欄有內容為 75%，1/6 曾更正約 16.7%；補時間精度與保存期限。"
      ],
      "sampleAnswerALabel": "實作軌樣答：",
      "sampleAnswerA": "9/12 項通過為 75%，三項歷史驗證失敗先擋放行。外部紀錄缺保管人、期限及調閱權限，送聯合審查，由工程交驗證紀錄。四欄已有三欄填寫（75%），不能判定所有條件已符合。時間精度及期限仍由三個單位確認。",
      "sampleAnswerBLabel": "規則軌樣答：",
      "sampleAnswerB": "3/4 欄已填為 75%，1/6 曾更正約 16.7%。補時間精度和期限，由三方確認。9/12 通過為 75%，三項歷史驗證失敗仍擋放行，由工程提交驗證紀錄。外部紀錄缺保管人、期限及調閱權限，先送聯合審查。",
      "factSummary": "帳本與紀錄。 三個單位共用 6 筆紀錄，其中 1 筆曾更正，須保留舊狀態；驗收表共 4 欄，其中 3 欄有內容。\n\n測試與規則。 原型 12 項測試通過 9 項，未通過 3 項都涉及歷史還原。規則：條件未覆蓋項不得上線；替代方案須寫明限制並經聯合審查。\n\n模擬條件表四欄為存取授權、更正回查、報表時區、保存期限。前三欄有內容，但時區欄只寫使用哪個時區，時間戳精度仍空白；保存期限欄未涵蓋。政策端提出補件，須三方確認才可定稿。實作端保留失敗項、紀錄限制及前置條件，不自行替業務決定。同一份摘要也須留下阻擋放行的缺項。\n\n模擬替代方案列外部紀錄為候選。未附保管人、保存期間及調閱權限，只能交聯合複核；現在不能認定等效。\n\n不論選哪軌，都列另一軌待查，以及誰確認政策、提交驗證紀錄與審查替代方案。"
    },
    "tools": {
      "title": "先分清你能定規則，還是只能證明做得到",
      "summary": "規則錯了系統再穩也沒用，實作不夠規則只是紙上。四個入口依手上的材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職務對照",
          "tone": "neutral",
          "title": "規則權與驗證權",
          "description": "把決策對象、交付物與上線責任並排看。",
          "purposeHint": "專案裡兩個角色都寫「負責系統設計」，看不出誰定驗收時使用。",
          "ctaLabel": "對照兩職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "立案前的提問頁",
          "description": "把規則歸屬、上線審查與回滾責任寫成面談問題。",
          "purposeHint": "準備面談甲方資訊或乙方專案職缺，怕問不清權限時使用。",
          "ctaLabel": "打開提問頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "實作與規則偏好自評",
          "description": "看你更願意寫程式驗證，還是更願意梳理業務規則。",
          "purposeHint": "兩個方向都做過一點，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "跨部門協作適應測驗",
          "description": "梳理你對會議、需求變更與上線待命的接受度。",
          "purposeHint": "想轉分析職務，但不確定受不受得了拉扯時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "區塊鏈工程師",
          "href": "/zh-TW/career/jobs/blockchain-engineers"
        },
        {
          "label": "電腦系統分析師",
          "href": "/zh-TW/career/jobs/computer-systems-analysts"
        }
      ]
    },
    "faqs": [
      {
        "id": "who-rules",
        "question": "共用帳本要不要保留舊狀態，誰說了算？",
        "answer": "業務方與法遵要求說了算，分析端負責寫成可判定的條件，工程端負責證明實作能否滿足。工程端保留原驗收條件。外部紀錄缺保管人、期限或調閱權限時，先列待查並交聯合審查。變更條件以前要留存有權人員的核准。"
      },
      {
        "id": "choose",
        "question": "兩個方向怎麼選？",
        "answer": "看你想對哪件事負責。願意為規則是否寫齊負責、能忍受反覆確認，選分析；願意為實作是否達標負責、能忍受條件變化與夜間上線，選工程。本站的興趣前三項分別為 CIR 與 ICR；資歷依職缺及經驗核對。"
      },
      {
        "id": "entry",
        "question": "入行要什麼條件？",
        "answer": "先看交件。鏈結資產同時列出兩個職缺：系統分析師整理交易流程、寫需求規格與 API 串接規範；區塊鏈開發工程師負責合約開發、多鏈整合、單元測試與程式碼審查。經濟部商業發展署的應用系統分析師公告另外明列需求轉成技術規格以及軟體品質驗收。看分析職缺可問誰確認驗收條件，看工程職缺可問誰交測試紀錄與修正結果。若一職兼兩邊，確認交件順序與最後核准上線的人。"
      },
      {
        "id": "pay",
        "question": "區塊鏈開發和系統分析的待遇如何比較？",
        "answer": "先把市場背景和聘書分開。勞動部表 12 的電腦程式設計、諮詢及相關服務業中，資訊及通訊專業人員在 114 年 7 月平均經常性薪資為新臺幣 75,138 元，113 年平均全年薪資所得 112.0 萬元，沒有分列區塊鏈開發與系統分析。\n\n同縣市同職等先拆固定底薪、維運值勤、交件績效和有條件股權。工程端看能否負責版次、驗證證據與異常交接；分析端看是否負責需求文件、驗收規則與跨方確認。若工作只維護展示環境或整理紀要、沒有參與版本交付或驗收，很難用來證明往下一職等所需的責任。保證月數乘本薪，另列待命、加班與未兌現獎金。整體產業薪資不拆給這兩種職務。"
      },
      {
        "id": "signoff",
        "question": "上線單上該由誰簽名？",
        "answer": "查專案章程、驗收紀錄及書面授權，由文件辨認規則確認、驗證複核及上線放行的各項權限。由同一人或不同職務負責，以各案安排為準。"
      },
      {
        "id": "ai",
        "question": "AI 在這兩個職務能接手哪些工作？",
        "answer": "AI 可整理獲准處理的訪談紀錄，草擬欄位說明與測試案例。國泰金控的工程職缺列 React 或 Angular，系統分析職缺則交規格書、設計測試案例，並和開發及品保人員核對結果。分析方請業務確認條件，開發方交版本及測試紀錄，有書面授權的人才可核可上線。"
      },
      {
        "id": "switch",
        "question": "兩個職務之間轉，要補什麼？",
        "answer": "從工程轉分析，要補訪談技巧、流程建模與驗收寫法，還要習慣沒有最終解釋權；從分析轉工程，要補程式、併發與測試，重新適應被審查程式碼。兩邊共通的是能把一件事拆成可判定的條件，這個能力遷移得最順。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-wage",
        "title": "職類薪資與分類出處",
        "links": [
          {
            "label": "勞動部職類別薪資調查 PSDN 查詢",
            "href": "https://pswst.mol.gov.tw/PSDN/",
            "note": "表 3 為工業及服務業全體、依職類分列；表 12 為電腦程式設計、諮詢及相關服務業。"
          },
          {
            "label": "主計總處職業標準分類",
            "href": "https://www.stat.gov.tw/public/Attachment/05320393571.pdf",
            "note": "職類層級與細類職稱的對照依據。"
          },
          {
            "label": "勞動部表 3｜資訊與通訊職類",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "第 73 列為全體調查行業的合併職類。"
          },
          {
            "label": "勞動部表 12｜出版影音及資通訊業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "第 31 列可核本業總計及電腦程式設計、諮詢及相關服務業。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜15-1299.07",
            "href": "https://www.onetonline.org/link/details/15-1299.07",
            "note": "美國區塊鏈工程任務與工作情境。"
          },
          {
            "label": "O*NET OnLine｜15-1211.00",
            "href": "https://www.onetonline.org/link/details/15-1211.00",
            "note": "美國電腦系統分析師任務條目。"
          },
          {
            "label": "O*NET 興趣類型原始資料",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代碼來源：CI 與 IC。"
          }
        ]
      },
      {
        "id": "governance",
        "title": "資訊治理與稽核參考",
        "links": [
          {
            "label": "數位發展部數位產業署",
            "href": "https://moda.gov.tw/ADI/",
            "note": "資訊服務與數位治理相關公告的發布入口。"
          },
          {
            "label": "全國法規資料庫｜個人資料保護法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=I0050021",
            "note": "跨單位共用資料時的個資義務位置，引用前核最新修正。"
          }
        ]
      },
      {
        "id": "employer-and-work-products",
        "title": "臺灣系統分析與區塊鏈工程職缺",
        "links": [
          {
            "label": "教育部 UCAN：軟體相關就業途徑及職業",
            "href": "https://ucan.moe.edu.tw/search/search_1_4.aspx?f1=ITC&f2=73",
            "note": "同一就業途徑內可比較系統分析與區塊鏈的工作名稱和內容。"
          },
          {
            "label": "鏈結資產：系統分析師與區塊鏈開發徵才",
            "href": "https://www.104.com.tw/company/1a2x6bnpjb?jobsource=m_index_job_n",
            "note": "同一雇主分列兩職。核系統分析師的需求規格與 API 規範，以及開發職缺的合約、多鏈整合、單元測試與程式碼審查。"
          }
        ]
      },
      {
        "id": "tw-ledger-consent-case",
        "title": "保險理賠的授權傳遞案例",
        "links": [
          {
            "label": "保誠人壽｜保險理賠聯盟鏈實際服務",
            "href": "https://www.pcalife.com.tw/zh/services-and-claims/claims/online-claims/blockchain/",
            "note": "參考申請同意及授權傳遞範圍，題內角色、表單和數量為模擬。"
          }
        ]
      },
      {
        "id": "tw-ledger-analyst-employer-boundaries",
        "title": "開發與系統分析分職或合併的招募例",
        "links": [
          {
            "label": "鏈結資產｜同企業開發與分析雙職",
            "href": "https://www.104.com.tw/company/1a2x6bnpjb?jobsource=m_index_job_n",
            "note": "公司資料中的職缺分列開發測試與 SRS、SAD、API、ERD 交付。"
          },
          {
            "label": "中華電信｜徵才簡章 B21-18",
            "href": "https://www.cht.com.tw/home/cht/-/media/web/pdf/recruit-and-training/recruit/2025/11421v3.pdf?sc_lang=zh-tw",
            "note": "同一職缺兼需求分析與區塊鏈實作。"
          },
          {
            "label": "台灣就業通｜中嘉數位系統分析師",
            "href": "https://job.taiwanjobs.gov.tw/Internet/index/JobDetail.aspx?EMPLOYER_ID=1081888&HIRE_ID=14745073&R2=11",
            "note": "依職缺核訪談、設計、測試與驗收。"
          }
        ]
      },
      {
        "id": "tw-blockchain-work-examples",
        "title": "臺灣區塊鏈應用與職務脈絡",
        "links": [
          {
            "label": "中華電信研究院區塊鏈研發",
            "href": "https://www.chttl.com.tw/rd_is-bt.html",
            "note": "查智慧存證、身分認證與保險應用的企業案例。"
          },
          {
            "label": "櫃買中心區塊鏈產業價值鏈",
            "href": "https://ic.tpex.org.tw/introduce.php?ic=5100",
            "note": "分開基礎技術、解決方案與系統整合。"
          }
        ]
      },
      {
        "id": "primary-work-and-training",
        "title": "跨機關介接與存證案例",
        "links": [
          {
            "label": "數位發展部政府共通應用服務",
            "href": "https://ipfs.moda.gov.tw/digital-affairs/digital-service/operations/232.html",
            "note": "查 T-Road 說明，區分傳輸資料和留存的傳輸紀錄，也可查資料提供機關的審核責任。"
          },
          {
            "label": "兆豐銀行金融區塊鏈憑證申辦說明",
            "href": "https://www.megabank.com.tw/-/media/mega/files/bank/digital-finance/012234_2022122711110691372/2022122711121781100.pdf?la=zh-tw",
            "note": "查憑證申辦分工。銀行的流程可展示業務人員與技術交件如何相接，不能當通用授權。"
          }
        ]
      },
      {
        "id": "cathay-taipei-hiring",
        "title": "臺北同一金控的兩份職缺",
        "links": [
          {
            "label": "國泰金控｜區塊鏈應用工程師",
            "href": "https://www.yourator.co/companies/Cathay-Financial-Holding/jobs/32861",
            "note": "雇主刊登，臺北信義。列前端應用、合約技術研究與金融應用。"
          },
          {
            "label": "國泰金控｜系統分析師",
            "href": "https://www.yourator.co/companies/Cathay-Financial-Holding/jobs/32748",
            "note": "雇主刊登，臺北內湖。列中台需求訪談、規格與測試案例。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cost-estimators-vs-insurance-appraisers-auto-damage",
    "locale": "zh",
    "title": "成本估算师 vs 汽车保险定损员：报价前核范围，定损前核证据",
    "shortTitle": "成本估算 vs 车险定损",
    "description": "车队年度维修要报一个承诺价，事故车要核维修项目和证据。两者都拆零件与工时，但一个对预算负责、一个对证据负责。本文比较报价假设、证据门槛、核损授权与工单留痕，并附一份含次数与证据覆盖率的纸面练习。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "成本估算师把图纸、工程量、询价与工时汇总成供审批的报价底稿，注明包含项和排除项，由公司有授权的人签发报价。车险定损员把车辆损伤证据与维修明细对上，写出有据的估损意见及待核项。核赔按保险机构分级授权办理，超出权限则转交复核。面谈时，请两边分别说明你能编制、复核或签发哪份文件。",
      "roleA": {
        "badgeTitle": "成本估算师",
        "riasecLabel": "霍兰德 前三维 CEI · 档案码 CE",
        "aliases": "招聘里写作造价员、预算员、估算工程师、投标报价专员。施工总包、专业分包与甲方成本岗，算法与责任都不一样。",
        "keywords": "工程量、报价假设、单价来源、变更与索赔"
      },
      "roleB": {
        "badgeTitle": "汽车保险定损员",
        "riasecLabel": "霍兰德 前三维 CRE",
        "aliases": "岗位也可写作查勘定损员或车损估价员。车险理赔岗可能兼做查勘，保险公估是另有监管要求的业务。问清雇主、岗位产出和签审责任。",
        "keywords": "损伤证据、维修明细、核损额度、赔付口径"
      },
      "interviewBoundaryTitle": "上岗前问清三件事：谁能定价、谁能核减、超授权怎么办",
      "interviewBoundaryQuestions": [
        "报价或定损金额超出我的权限时，报给谁核？流程要几天？",
        "单价与工时依据哪份价目表？版本多久更新一次？",
        "客户或施工方不认可金额时，由谁出面解释与复核？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CE 与 CRE。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "两份交件：报价文件与定损意见",
      "summary": "报价线把范围与假设固定下来，定损线把证据与明细对齐。两条线在“这个金额能不能对外承诺”这个节点分开。",
      "ariaLabel": "工程报价与车险定损的分工与交接",
      "leftZoneTitle": "报价这一侧",
      "leftSteps": [
        {
          "title": "读范围与图纸",
          "detail": "确认工程内容、边界与不含项，把模糊处列成待澄清清单"
        },
        {
          "title": "拆量与询价",
          "detail": "按工程量清单拆项，材料与人工分别取价，记录询价对象与日期"
        },
        {
          "title": "定假设与风险",
          "detail": "写明工期、损耗率与调价条件，把不确定性换成可核的假设"
        }
      ],
      "centerZoneTitle": "同一份零件与工时明细",
      "upperBridge": {
        "title": "范围输入",
        "line1": "工程内容与车型配置",
        "line2": "材料单价与工时定额"
      },
      "lowerBridge": {
        "title": "金额输出",
        "line1": "可承诺的报价与假设",
        "line2": "估损建议金额与待核项"
      },
      "rightZoneTitle": "定损这一侧",
      "rightSteps": [
        {
          "title": "看车与取证",
          "detail": "按部位拍照、记录拆检过程，确认损伤与事故的对应关系"
        },
        {
          "title": "对明细",
          "detail": "逐项核对零件、工时与喷漆，把无证据项单独标出"
        },
        {
          "title": "核额度与提交",
          "detail": "提交有依据的估损意见并列待核项。由另有授权的核赔岗位处理给付决定"
        }
      ]
    },
    "matrix": {
      "title": "都在拆零件与工时，承诺的对象不同",
      "summary": "按责任对象、记录核心、交付物、出错后果、节奏、入行与越界点七项对照，前五项默认展开。\n\n两份广东用人样本可对照交付。广东建设工程监理有限公司的广州造价员做工程量核算、制清单及编制预算结算。人保财险湛江分公司校招的车险查勘定损岗列损失核定、查勘报告和风险案件上报。面谈可分别问谁复核工程量和计价依据、谁核对事故材料和估损意见、哪一级负责人能核赔。两份样本的岗位级别、时间和用工条件各异，适合核对职责。",
      "roleAColumn": "成本估算师",
      "roleBColumn": "汽车保险定损员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "对什么负责",
          "roleA": "报价能不能覆盖实际成本，假设是否写清。",
          "roleB": "赔款有没有证据支撑，是否在授权与条款范围内。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "工程量清单、询价记录、单价来源、损耗与工期假设。",
          "roleB": "现场照片、拆检记录、维修明细、核损单与审批链。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什么",
          "roleA": "一份带假设与不含项的报价，能对外承诺。",
          "roleB": "分项维修估价及待核说明，交由有核赔授权的人复核。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出错的后果",
          "roleA": "漏项或低估会直接吃掉项目利润，甚至导致亏损履约。",
          "roleB": "无证据核定会造成多赔，事后追回困难并影响续保。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "核投标截止日前后工时，以及是否需要现场量核、供应商询价或月度对账。",
          "roleB": "按派案跑修理厂与停车场，案件量决定下班时间。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "对照具名造价职位的专业要求、量价软件和清单能力。",
          "roleB": "按招聘职责核需要的汽车、保险背景及是否承担复核或理赔流程。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "为中标压价，把关键工序的工时砍到做不出来。",
          "roleB": "凭经验给未拍到部位的损伤定价，或越过额度自行承诺。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一批车有年度保养报价，其中一辆还等事故补证",
      "summary": "运输公司的同一份车队交接档案包含年度保养报价和一辆车的事故估损单。采购负责人和核赔复核人分别签自己的文件。",
      "triggerLabel": "分别看保养包含什么、事故项目有什么证据：",
      "triggerBody": "车队有 8 辆车，每车每年保养 2 次，暂按每次 480 元，含机油与滤芯。事故估损单另列 6 项，5 项有照片和拆检记录。后灯 620 元只有文字说明。",
      "triggerCaveat": "模拟车队档案演示两类交件；数值与签核设置仅用于本案例。",
      "rows": [
        {
          "stage": "核年度服务范围",
          "roleLabel": "成本估算师",
          "tone": "roleA",
          "verifiedFacts": "报价覆盖 8 辆车的例行保养，事故维修另列。",
          "openGaps": "材料规格变更后是否要重报价，交采购负责人确认。",
          "actionAndApproval": "在报价写清次数、包含项和排除项，交报价负责人签发。"
        },
        {
          "stage": "核事故项目证据",
          "roleLabel": "汽车保险定损员",
          "tone": "roleB",
          "verifiedFacts": "6 项中 5 项有照片和拆检记录，后灯仅有文字说明。",
          "openGaps": "现有材料无法支持后灯列入本次核定。",
          "actionAndApproval": "估损员标记后灯待补证，保留原估损单并交核赔复核。"
        },
        {
          "stage": "分别确认两份交件",
          "roleLabel": "核赔复核人（模拟）",
          "tone": "roleB",
          "verifiedFacts": "保养报价和事故估损都在同一车队档案中，各有审批人。",
          "openGaps": "补证能否支持后灯及给付要看核赔复核；报价签发只能确认服务和价格。",
          "actionAndApproval": "有权的核赔复核人按模拟额度审查，超额转主管。补证后另登记新版本。"
        }
      ],
      "recoveryAcceptanceTitle": "什么情况算这次处理站得住",
      "recoveryAcceptanceCriteria": "报价写明含与不含；定损分项与证据一一对应；待核项单独列出且不进核定金额；两份文件各有签发人。四条齐了才算完成。",
      "defenseLayerNote": "采购可以拿保养报价比较服务范围；保险复核人逐项看损伤证据和责任，两份交件都认这个车队，各签自己的部分。"
    },
    "payAndCerts": {
      "title": "薪酬：两条数字分属两个行业，相减得到的是行业差",
      "summary": "公开表列建筑业、金融业的工资均值。先查签约单位的实际归类；任一行业均值都不能当成这两个岗位的工资。",
      "salaryHeading": "先看数字属于哪个门类",
      "salaryBody": "国家统计局 2025 年城镇单位工资表显示，建筑业非私营单位就业人员年平均工资 92,036 元、私营 66,275 元；金融业非私营 211,164 元、私营 140,451 元。四个数都是行业门类均值，含该行业全部岗位。拿 211,164 减 92,036，减出来的是行业差，不是两个职业的工资差。\n\n这两个职业在上述来源里都没有单列。施工企业、咨询公司与甲方成本部可分别设置核量、投标或项目结算职责。保险公司与公估机构聘用定损人员时，先核工作是勘估、材料复核还是核赔支持。聘书若有按案给付或绩效，再单列其计算条件。\n\n用两份具体聘书比较固定薪、项目奖、外勤成本和实际投入工时。定损工作若另有按案计酬，查计费口径、扣减、回访是否计入以及额外差旅报销。估算工作若按投标或项目节点发奖，问哪些工作没有中标也计薪。先比较书面固定年现金，再在同城、同资历和同工时下分看奖励。",
      "certs": [
        {
          "name": "成本估算：建模算量属任务能力，签章另按注册人员办理",
          "officialScope": "《注册造价工程师管理办法》规定，最终出具的工程造价成果文件由一级注册造价工程师审核并签字盖章。前置建模、算量与成果文件的签章权分开核。",
          "workplaceBoundary": "任务能力与执业签章分开：没有注册资格可以编清单、做算量，但不能在需要签章的成果文件上签字盖章；对外报价仍另由企业授权。",
          "verificationTips": "问清报价由谁签发、超授权怎么报、价目表版本由谁维护。",
          "officialLinks": [
            {
              "label": "住房城乡建设部｜《注册造价工程师管理办法》第十八条",
              "href": "https://www.mohurd.gov.cn/gongkai/zhengce/gzk/art/2022/art_17337_763852.html",
              "note": "核最终成果文件的审核与签章主体。"
            }
          ]
        },
        {
          "name": "车险定损：执业登记与核损授权两级",
          "officialScope": "在保险机构或公估机构从事查勘定损，按机构授权与监管对理赔人员的要求执行；公估从业另有行业登记与执业规定。",
          "workplaceBoundary": "授权额度决定能核到多少金额；超额度须报上级核损，不能先承诺后补批。",
          "verificationTips": "问清我的核损额度、超限流程、以及公估与保险公司两种身份的责任差异。",
          "officialLinks": [
            {
              "label": "司法部｜保险公估人监管规定",
              "href": "https://www.moj.gov.cn/pub/sfbgw/flfggz/flfggzbmgz/201803/t20180307_146146.html"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈时问清四件事",
      "interviewChecklistQuestions": [
        {
          "label": "计价依据",
          "question": "单价与工时用哪套价目表？多久更新？"
        },
        {
          "label": "签发权限",
          "question": "我出的金额由谁签？超授权怎么办？"
        },
        {
          "label": "考核方式",
          "question": "绩效按项目利润、案件量还是核减率算？"
        },
        {
          "label": "争议处理",
          "question": "客户或施工方不认可金额时，复核走哪条线？"
        }
      ]
    },
    "checklist": {
      "title": "两栏照勾：想练的本事，和能接受的跑动",
      "summary": "技能与条件分开勾。愿意报价的人，要接受利润被追问；愿意定损的人，要接受证据不足就核不了。",
      "skillsHeading": "我想练的本事",
      "skillsOptions": [
        {
          "id": "quantity",
          "track": "roleA",
          "label": "把工程量拆准",
          "summary": "愿意按清单规则逐项计量，不漏项也不重复计。",
          "interviewQuestions": [
            "清单规则用哪一版？争议怎么处理？"
          ]
        },
        {
          "id": "assumption",
          "track": "roleA",
          "label": "把假设写到台面上",
          "summary": "愿意写明工期、损耗与调价条件，不把风险藏在单价里。",
          "interviewQuestions": [
            "报价附的假设清单有固定模板吗？"
          ]
        },
        {
          "id": "evidence",
          "track": "roleB",
          "label": "把证据链拍全",
          "summary": "愿意按部位拍照、留拆检记录，让每项金额都能对上损伤。",
          "interviewQuestions": [
            "照片与旧件的留存要求是什么？"
          ]
        },
        {
          "id": "assess",
          "track": "roleB",
          "label": "把待核项说清楚",
          "summary": "愿意把无证据项单列，不为了结案先核后补。",
          "interviewQuestions": [
            "待核项多久必须闭环？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "deadline",
          "track": "roleA",
          "label": "投标期通宵赶价",
          "summary": "能接受截标前连续加班，改价反复多轮。",
          "interviewQuestions": [
            "一年大概几个投标高峰？"
          ]
        },
        {
          "id": "site-a",
          "track": "roleA",
          "label": "跑工地与供应商",
          "summary": "能接受现场核量与询价，日晒粉尘都要去。",
          "interviewQuestions": [
            "一个月大概几天在外？"
          ]
        },
        {
          "id": "shop",
          "track": "roleB",
          "label": "跑修理厂与停车场",
          "summary": "能接受按派案到处跑，现场等待时间不固定。",
          "interviewQuestions": [
            "一天大概几个案子？跨区怎么算？"
          ]
        },
        {
          "id": "pushback-b",
          "track": "roleB",
          "label": "面对客户压价",
          "summary": "能接受车主与修理厂对金额有异议，仍按证据解释。",
          "interviewQuestions": [
            "客户投诉由谁处理？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次金额被推翻的经历问：谁发现的、缺什么依据、后来怎么补？"
      ],
      "crossTrackNote": "用一页量价清单和一份脱敏估损意见比较日常。更愿意复核工程范围并追供应商报价，看造价；更愿意查现场证据和补件后怎么重出估损意见，看定损。分别问多项目高峰、出差里程和审核轮次。",
      "offlinePrintHint": "打印后在空白处写下你能接受的每月出差天数，面谈时对照对方的派案量。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面处理：保养报价与事故定损",
      "summary": "只选一轨，交计算、依据及本轨决定，再说明两边各由谁审核。",
      "publicLinksHeading": "可对照的公开原件：",
      "publicLinks": [
        {
          "label": "温岭市工程建设项目施工招标文件：工程量清单与报价",
          "href": "https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2760/site/attach/-1/2304071631582253554.pdf",
          "note": "第五章工程量清单的投标报价说明，PDF 第 53–54 页。"
        },
        {
          "label": "人保车险索赔流程：维修项目与定损材料",
          "href": "https://e.picc.com.cn/rbkt/chexian/lipeigonglue/201807/t20180727_6840.html"
        }
      ],
      "factSummaryHeading": "题面材料（纸面设定）：",
      "taskA": {
        "title": "报价轨 · 范围与总额",
        "instruction": "写三行：① 全年保养次数；② 年度拟报价；③ 假设里必须写出的两项范围。 两轨都补一句：写明报价谁复核、缺证项目怎么留待核，以及谁核赔和如何处理超额。 两轨都写明估损意见由谁签名。"
      },
      "taskB": {
        "title": "定损轨 · 证据与核定",
        "instruction": "写证据覆盖率、后灯如何处理、理赔由谁核签，并注明报价由谁核哪一部分。 两轨都补一句：写明报价谁复核、缺证项目怎么留待核，以及谁核赔和如何处理超额。说明补证后如何另出补充单。 两轨都写明估损意见由谁签名。"
      },
      "rubricTitle": "自查：两个数字加一条边界",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "rubricPassRule": "两条共用项与所选一轨那条都成立才算完成；数字与题面不符即退回。",
      "rubricItems": [
        "共用一｜分别说明报价审核、估损意见署名和理赔核签是谁负责。",
        "共用二｜边界对：无证据项不进核定，超授权须报核损。",
        "报价轨｜算出 16 次与 7,680 元，写明含机油滤芯、不含事故维修。",
        "定损轨｜算出 5/6 约 83.3%，待核项单列，补证后另出补充核定。"
      ],
      "sampleAnswerALabel": "报价轨样答：",
      "sampleAnswerA": "8 辆车 × 2 次 = 16 次，16 × 480 = 7,680 元。含机油与滤芯，不含事故维修，由报价核准人复核。后灯缺照片，单列待核，暂不计入核准赔款。定损员签估损意见。额度内由结案复核人核赔，超额交授权主管。",
      "sampleAnswerBLabel": "定损轨样答：",
      "sampleAnswerB": "6 项有 5 项具备证据，5/6≈83.3%。后灯 620 元单列待核，暂不计入核定金额，向修理厂补要照片和拆检记录，齐全后另出补充单。定损员署名，结案复核人签赔款，超额交主管。报价核准人只核书面范围和报价。",
      "factSummary": "报价侧。 8 辆车，每车每年 2 次例行保养，每次 480 元；假设含机油与滤芯，不含事故维修。\n\n定损侧。 同批一辆事故车清单 6 项，5 项有照片与拆检记录，后灯 620 元只有文字描述。规则：无证据项单列待核，不进核定金额；超授权须报核损。\n\n模拟签核表注明：正常额度内由有权的结案复核人签，超过额度交授权主管。报价核准人只核服务范围与报价，不代保险签结算。报价按年度服务次数计，结算的六行是同一份碰撞估损单，两个分母不能混用。提交时分别写本轨金额或证据覆盖、另一轨尚未结案的事项，等补件后也应另行登记，不回填覆盖原报价或原估损单。 定损员在估损意见上签名并转核赔，署名不代替赔付签发。"
    },
    "tools": {
      "title": "你更愿意编报价，还是核车损证据",
      "summary": "一个签字保的是这个价能做，一个签字保的是这笔钱有据。四个入口按材料选。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "报价承诺与核赔授权",
          "description": "把假设、证据与签发权并排看。",
          "purposeHint": "两份招聘都写“熟悉零件与工时”，看不出谁签金额时用。",
          "ctaLabel": "对照两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "上岗前的核对页",
          "description": "把价目表、核损额度与争议处理写成面谈问题。",
          "purposeHint": "准备面试造价或理赔岗位，怕问不清权限时使用。",
          "ctaLabel": "打开核对页",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "算账与跑现场偏好自评",
          "description": "看你更愿意在表格里推演，还是更愿意到现场取证。",
          "purposeHint": "两个方向都接触过，想确认偏好时做这项。",
          "ctaLabel": "测兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "出差与截止期适应测试",
          "description": "梳理你对跑现场、赶截止与客户压价的接受度。",
          "purposeHint": "想进理赔或造价岗，但不确定受不受得了节奏时用。",
          "ctaLabel": "看适应度",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗档案",
      "profileLinks": [
        {
          "label": "成本估算师",
          "href": "/zh/career/jobs/cost-estimators"
        },
        {
          "label": "汽车保险定损员",
          "href": "/zh/career/jobs/insurance-appraisers-auto-damage"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-skill",
        "question": "两岗都要拆零件和工时，转行是不是很容易？",
        "answer": "工具相似，责任不同。估算师编制报价底稿，授权人审核后对外签发。漏项会压缩项目利润；定损要把所见损伤和维修项目对上，最终赔付由具相应授权的人核定。转行要补的不是拆项，而是判断依据：一边是范围与假设，一边是证据与条款。先做辅助岗比直接换更稳。"
      },
      {
        "id": "choose",
        "question": "两个方向怎么选？",
        "answer": "看你想承担哪种错。报价错了吃利润，压力来自项目；定损错了多赔钱，压力来自证据与合规。看估算招聘是否包含工地踏勘和投标节点；看定损招聘是否包含修理厂查勘与补证。本站的兴趣前三项分别为 CEI 与 CRE，现场工作量要回到具体职位确认。\n\n住房城乡建设部发布的工程量清单计价标准针对建设工程。看施工单位的岗位，先核图纸工程量、价格依据和标书的报价边界。人保披露的车损争议案例则从损坏部件和保单条款出发，讨论修复或更换。车险侧可用一张去标识的估修单解释项目和费用如何上报，再说明谁按案件授权核定。这个保险样本只证明所列案件的处理分工。"
      },
      {
        "id": "entry",
        "question": "入行要什么条件？",
        "answer": "看对应岗位的交件。工程估算可用图纸、工程量和假设清单说明复核能力；车险定损可用损伤记录、维修项目和待补证据说明判断过程。招聘是否要求特定专业或经历，以雇主公告为准。能独立编制文件和取得签章或核赔权限分别确认。"
      },
      {
        "id": "pay",
        "question": "估算和车险查勘定损的聘书怎么比？",
        "answer": "先比聘书的保底年额和责任范围。国家统计局 2025 年城镇非私营单位年均工资，建筑业为 92,036 元，金融业为 211,164 元。两项是行业平均，差额无法说明估算员和车险查勘定损人员各自的待遇。\n\n拆清底薪、项目奖金、查勘补贴、里程报销与申请条件。估算端可核工程量复核、供应商比价和报价版本是否影响定级；定损端核查勘范围、授权额度与复核职责如何体现。只抄价表或代收照片却接触不到差异复核的工作，较难积累能够证明升级的材料。把同城同职责层级的书面收入按保底发薪月数折成年额，再从条件给付中单列自付车辆、工具和差旅。"
      },
      {
        "id": "authority",
        "question": "定损员能不能先承诺金额再补批？",
        "answer": "先区分出具维修估价与承诺赔款。定损员将维修建议和复核依据交给有权人员。超出既有授权的金额先送审，补件时另附材料并保留原始意见。"
      },
      {
        "id": "ai",
        "question": "AI 在这两个岗位能做什么？",
        "answer": "价格表与工程量清单可以先做字段比对，损伤照片可先按部位整理。核对实际损伤、确认报价范围及批准赔款需要不同岗位的判断。"
      },
      {
        "id": "switch",
        "question": "两岗之间转，要补什么？",
        "answer": "从估算转定损，要补车型结构、损伤判读与条款口径；从定损转估算，要补工程量规则、询价体系与工期假设。共通的是把一笔钱拆成可核的条目，这个能力两边都认。"
      },
      {
        "id": "manufacturing-scope",
        "question": "如果估算岗在制造厂，要看哪些交件？",
        "answer": "估算不只在工地。制造岗位会从材料用量、标准工时和制造费用估出产品成本。换料或加一道检验时，先判断该成本应落到单件、同批或整条产线，再把依据交给报价审批人。财政部成本管理指引说明标准成本的构成；它不是对外报价或签章资格规定。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计出处",
        "links": [
          {
            "label": "国家统计局｜2025 年城镇单位工资（建筑与金融门类）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "建筑业 92,036 元、金融业 211,164 元（非私营）；私营分别为 66,275 与 140,451 元。门类均值，未分职业。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "职业任务对照",
        "links": [
          {
            "label": "O*NET OnLine｜13-1051.00",
            "href": "https://www.onetonline.org/link/details/13-1051.00",
            "note": "美国成本估算师任务与工作情境。"
          },
          {
            "label": "O*NET OnLine｜13-1032.00",
            "href": "https://www.onetonline.org/link/details/13-1032.00",
            "note": "美国汽车保险定损员任务条目。"
          },
          {
            "label": "O*NET 兴趣类型原始表",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代码来源：CE 与 CRE。"
          }
        ]
      },
      {
        "id": "practice",
        "title": "执业与监管依据",
        "links": [
          {
            "label": "住房和城乡建设部",
            "href": "https://www.mohurd.gov.cn/",
            "note": "工程造价与计价依据相关文件的发布入口。"
          },
          {
            "label": "国家金融监督管理总局",
            "href": "https://www.nfra.gov.cn/",
            "note": "保险理赔与公估机构监管规定的发布入口，引用前核最新版本。"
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
            "note": "2025 年 5 月全国估计，含中位数与分位。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "美国 2025–2035 年就业变化与每年空缺估计。"
          }
        ]
      },
      {
        "id": "work-products-local",
        "title": "工程计价与车险定损工作原证",
        "links": [
          {
            "label": "住房城乡建设部：建设工程工程量清单计价标准公告",
            "href": "https://www.mohurd.gov.cn/gongkai/zc/wjk/art/2024/art_6186304e164c4c4982904f8734983235.html",
            "note": "对照 GB/T 50500-2024 的发布编号、工程计价范围及实施日期。"
          },
          {
            "label": "吉林省住房城乡建设厅：建设工程结算指导",
            "href": "https://xxgk.jl.gov.cn/zcbm/fgw_98022/xxgkmlqy/202607/t20260731_9673640.html",
            "note": "地方建设工程实例，区分清单、实际完成工程量和经确认的工程价款。"
          },
          {
            "label": "中国人保财险：车损修复与更换争议案例",
            "href": "https://property.picc.com.cn/xfzqybhzl/yasx/202303/t20230316_64573.html",
            "note": "承保机构公开案例，核对受损部件、修理项目和保险条款的衔接。"
          },
          {
            "label": "财政部管理会计应用指引：标准成本的计量",
            "href": "https://kjs.mof.gov.cn/zhengcefabu/201710/P020171026318594747473.pdf",
            "note": "标准成本输入与用量口径。"
          },
          {
            "label": "中国地质大学｜建设工程全过程跟踪审计办法",
            "href": "https://xxgk.cug.edu.cn/info/1018/1580.htm",
            "note": "第 9、10 节用于核对图纸、清单、市场价和查漏项目。适用于该校情境。"
          }
        ]
      },
      {
        "id": "cn-adjuster-employer-claims-roles",
        "title": "车险用人分工样本",
        "links": [
          {
            "label": "中国人保校园招聘用人材料",
            "href": "https://auto.ujs.edu.cn/__local/4/C9/7F/CFAAEFD6D70BBCE679E07067884_9F8E5C58_1B694.pdf",
            "note": "见第一节理赔职责与核损、核赔组发展路径。该机构的岗位安排。"
          },
          {
            "label": "永安财险｜车物定损及理赔岗位",
            "href": "https://jy.ncut.edu.cn/front/zwxx.jspa?xqzwId=31703&zpxxId=9523",
            "note": "一名雇主列车物定损及需上报事项，不能由此推出行业计薪。"
          }
        ]
      },
      {
        "id": "paired-employer-evidence",
        "title": "同城或同单位原件",
        "links": [
          {
            "label": "广东建设工程监理有限公司造价员用工说明",
            "href": "https://www.gzrecruit.com/jobs/recruit/detail/299CC495CAC7143CE3D46EED71AF91C6",
            "note": "雇主发布，岗位职责列工程量、清单、预算与结算。"
          },
          {
            "label": "人保财险湛江分公司｜车险查勘定损校招",
            "href": "https://jy.gzhu.edu.cn/index.php/web/index/jobs-brief-detail?id=SWUXSW5",
            "note": "广州大学发布雇主原始校招公告，核车险查勘定损小节。岗位在湛江，不能和广州样本比较工资。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "cost-estimators-vs-insurance-appraisers-auto-damage",
    "locale": "en",
    "title": "Cost Estimators vs. Auto Damage Appraisers: When to Price a Bid or Document a Repair",
    "shortTitle": "Estimator vs. auto appraiser",
    "description": "One prices a fleet contract and has to live with the number; the other prices a single damaged car and needs evidence for every line. The comparison covers assumptions, evidence thresholds, approval limits and who may commit a figure.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A cost estimator prepares quantities, unit prices and assumptions for a bid. The person authorized by the company signs the offer. A vehicle damage appraiser examines the vehicle, estimates the cost of supported repair work and documents unresolved items. The carrier’s delegated reviewer decides whether to authorize payment. Ask which of those decisions the job description assigns to you.",
      "roleA": {
        "badgeTitle": "Cost estimator",
        "riasecLabel": "Holland top 3 CEI · profile code CE",
        "aliases": "Posted as construction estimator, project estimator, preconstruction engineer or bid coordinator. Working for a general contractor, a specialty subcontractor or an owner's cost group changes both the method and the liability.",
        "keywords": "quantity takeoff, bid assumptions, unit price sources, change orders"
      },
      "roleB": {
        "badgeTitle": "Auto damage appraiser",
        "riasecLabel": "Holland top 3 CRE",
        "aliases": "Look for auto damage appraiser, field appraiser or damage estimator. Some employers combine appraisal and adjuster duties. Confirm whether you prepare a repair recommendation, handle the claim, or carry payment authority.",
        "keywords": "damage evidence, repair line items, settlement authority, coverage limits"
      },
      "interviewBoundaryTitle": "Three questions before you sign estimates",
      "interviewBoundaryQuestions": [
        "What is my dollar authority, and who reviews anything above it?",
        "Which price guide or labor rate database applies, and how often is it updated?",
        "When a customer or contractor disputes a figure, who handles the review?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CE and CRE. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Separate work products: a bid and a repair estimate",
      "summary": "The bid track fixes scope and assumptions. The appraisal track matches evidence to line items. They diverge at the question of what the number may be used for.",
      "ariaLabel": "Division of work between construction estimating and vehicle damage appraisal",
      "leftZoneTitle": "Bid side",
      "leftSteps": [
        {
          "title": "Read scope and drawings",
          "detail": "Confirm inclusions, exclusions and boundaries, and list every ambiguity for clarification"
        },
        {
          "title": "Take off and price",
          "detail": "Quantify by line item, price material and labor separately, and record who quoted what and when"
        },
        {
          "title": "State assumptions",
          "detail": "Write schedule, waste factor and escalation terms so uncertainty becomes checkable"
        }
      ],
      "centerZoneTitle": "One parts-and-labor sheet",
      "upperBridge": {
        "title": "Scope in",
        "line1": "Work content and vehicle configuration",
        "line2": "Material prices and labor rates"
      },
      "lowerBridge": {
        "title": "Figure out",
        "line1": "Committed price with assumptions",
        "line2": "Repair estimate with open items"
      },
      "rightZoneTitle": "Appraisal side",
      "rightSteps": [
        {
          "title": "Inspect and document",
          "detail": "Photograph by panel, record the teardown, and tie each damage item to the loss"
        },
        {
          "title": "Match the line items",
          "detail": "Check parts, labor and refinish line by line, and flag anything without support"
        },
        {
          "title": "Submit the recommendation",
          "detail": "Record supported repair items and send unresolved issues to the authorized reviewer"
        }
      ]
    },
    "matrix": {
      "title": "Both price parts and labor; the promise is not the same",
      "summary": "Seven dimensions: answerable for, record content, output, downside, time shape, entry path and overreach risk.",
      "roleAColumn": "Cost estimator",
      "roleBColumn": "Damage appraiser",
      "expandButtonLabel": "Show 2 more: Entry path, Overreach risk",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "answerable",
          "dimension": "Answerable for",
          "roleA": "Whether the number covers the real cost, and whether the assumptions were stated.",
          "roleB": "Whether every dollar is supported by evidence and sits inside coverage and authority.",
          "defaultVisible": true
        },
        {
          "id": "record-content",
          "dimension": "Record content",
          "roleA": "Takeoff sheets, vendor quotes, unit price sources, waste and schedule assumptions.",
          "roleB": "Inspection photos, teardown notes, itemized repair estimate and who reviews it.",
          "defaultVisible": true
        },
        {
          "id": "output",
          "dimension": "Output",
          "roleA": "A bid with inclusions, exclusions and assumptions that the company can sign.",
          "roleB": "An itemized repair estimate and unresolved lines for claims review.",
          "defaultVisible": true
        },
        {
          "id": "downside",
          "dimension": "Downside",
          "roleA": "A missed item or a thin labor rate eats the margin, and the job may run at a loss.",
          "roleB": "Paying an unsupported line is hard to recover and shows up in loss ratios.",
          "defaultVisible": true
        },
        {
          "id": "time-shape",
          "dimension": "Time shape",
          "roleA": "Bid deadlines bunch into nights, with site visits and supplier calls in between.",
          "roleB": "Dispatch-driven days across body shops and storage yards, with volume setting the finish time.",
          "defaultVisible": true
        },
        {
          "id": "entry-path",
          "dimension": "Entry path",
          "roleA": "Construction management or engineering background, with demonstrated takeoff and pricing work.",
          "roleB": "Automotive repair or insurance background, with knowledge of vehicle structure and claims workflow.",
          "defaultVisible": false
        },
        {
          "id": "overreach-risk",
          "dimension": "Overreach risk",
          "roleA": "Cutting labor hours to win a bid until the work cannot be performed at that price.",
          "roleB": "Pricing damage that was never photographed, or committing above authority.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "One fleet file, two sign-offs: annual service and a collision claim",
      "summary": "A fleet handover file contains an annual service bid and a damage appraisal for one vehicle in the fleet. Purchasing and claims each approve their own document.",
      "triggerLabel": "Check the fleet bid and the individual claim: ",
      "triggerBody": "The fleet has eight vehicles and plans two routine services per vehicle per year at $480 per service, including oil and filters. Five of the six collision lines carry photographs and inspection notes. The $620 taillight has only a text description.",
      "triggerCaveat": "This simulated file illustrates separate forms and delegated approval. The figures and signers belong to the example.",
      "rows": [
        {
          "stage": "Set the annual bid scope",
          "roleLabel": "Cost estimator",
          "tone": "roleA",
          "verifiedFacts": "The quote covers routine service for eight vehicles and excludes collision work.",
          "openGaps": "Purchasing must confirm whether a change in the supplied materials requires a new price.",
          "actionAndApproval": "List service frequency and exclusions and send the bid to its designated signer."
        },
        {
          "stage": "Check the evidence for one claim",
          "roleLabel": "Appraiser",
          "tone": "roleB",
          "verifiedFacts": "Five of six lines have photographs and inspection notes. The taillight line has only a description.",
          "openGaps": "The file does not establish whether this loss caused the taillight damage.",
          "actionAndApproval": "Mark the taillight line pending, retain the appraisal and refer the claim for review."
        },
        {
          "stage": "Record both approvals",
          "roleLabel": "Claims reviewer (simulated)",
          "tone": "roleB",
          "verifiedFacts": "The fleet file keeps the service offer and the claim appraisal with separate signers.",
          "openGaps": "A service-price approval does not decide the coverage or the value of a disputed claim line.",
          "actionAndApproval": "Send any amount beyond delegated authority to the approving owner and record later supporting evidence as a separate version."
        }
      ],
      "recoveryAcceptanceTitle": "When this handling would hold",
      "recoveryAcceptanceCriteria": "The bid states inclusions and exclusions; every settlement line maps to evidence; open items are listed apart and excluded from the total; each document carries a named signer. All four.",
      "defenseLayerNote": "Purchasing can compare what the annual service price buys. Claims can see which lines in this collision file have evidence and which still need approval."
    },
    "payAndCerts": {
      "title": "Similar median pay, different 90th percentiles",
      "summary": "The two medians sit $500 apart. The 90th percentiles do not, and that gap explains more than the median does.",
      "salaryHeading": "Read the spread, not just the middle",
      "salaryBody": "May 2025 OEWS puts cost estimators at a median of $78,740, with $48,530 at the 10th percentile, $61,150 at the 25th, $101,850 at the 75th and $130,820 at the 90th. Auto damage appraisers sit at $78,240, with $58,360 at the 10th percentile, $65,050 at the 25th, $91,880 at the 75th and $101,590 at the 90th, on roughly 11,560 jobs. The medians differ by $500, while the 90th percentiles differ by $29,230.\n\nThe percentile spread tells you what the data does not. Estimating has a wide band: the 90th percentile is $52,080 above the median, in the national wage distribution. Appraisal runs in a narrower band, with the 90th at $101,590 on 11,560 jobs. OEWS reports straight-time gross pay and excludes overtime, shift differentials and employer benefit costs. For a starting wage, grade structure or how a raise is earned, ask for the employer’s compensation terms.\n\nBLS employment projections list about 226,400 cost estimators in the base year. On this separate series, cost estimating is projected at −3.1% over 2025–2035 with about 17,600 openings a year; auto damage appraising at −8.7% with about 700 openings a year. Both are declining projections, but one covers a large occupation that replaces people steadily while the other has fewer national openings. Neither series resolves hiring at a specific employer or metro. For an estimating role, ask whether software and plan-reading training are paid. For an appraisal role, check whether supervised field time, travel and the relevant state application are paid. Confirm when each employer will review pay after independent assignments.",
      "certs": [
        {
          "name": "Estimating: credentials are voluntary, takeoff skill is not",
          "officialScope": "No state license covers cost estimating. AACE International and ASPE offer voluntary certifications that require documented experience; public-agency work may specify a certified estimator or a related engineering credential in the solicitation.",
          "workplaceBoundary": "A certification supports a bid protest or a qualifications statement. It does not authorize signing a bid; that comes from company delegation.",
          "verificationTips": "Ask who signs the bid, what the escalation path is above your authority, and who owns the unit price database."
        },
        {
          "name": "Appraising: state licensing plus carrier authority",
          "officialScope": "Massachusetts licenses motor vehicle damage appraisers through its state board. In Pennsylvania, eligibility to sit the exam requires written proof of at least six continuous months of motor-vehicle damage estimation experience within the preceding three years, or completion of pertinent education or training within that same three-year window. Confirm the applicable state and delegated claim authority before accepting the role.",
          "workplaceBoundary": "The state license covers appraisal. Ask the carrier to identify any separate claims authority and approval limit in writing.",
          "verificationTips": "Ask for your authority limit in writing, what happens on a supplement, and whether the role is staff or independent.",
          "officialLinks": [
            {
              "label": "Massachusetts motor vehicle damage appraiser board",
              "href": "https://www.mass.gov/info-details/motor-vehicle-damage-appraisers-mvda"
            },
            {
              "label": "Pennsylvania motor vehicle physical damage appraiser application",
              "href": "https://www.pa.gov/services/insurance/apply-for-or-renew-a-pennsylvania-insurance-license"
            },
            {
              "label": "Pennsylvania 31 Pa. Code §62.2, exam eligibility",
              "href": "https://www.pacodeandbulletin.gov/secure/pacode/data/031/chapter62/s62.2.html",
              "note": "Subsection (a)(1)(i) and (ii) separately set the preceding three-year window."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Four things to settle in the interview",
      "interviewChecklistQuestions": [
        {
          "label": "Pricing basis",
          "question": "Which price guide or labor database applies, and who updates it?"
        },
        {
          "label": "Authority",
          "question": "What is my dollar limit, and who signs above it?"
        },
        {
          "label": "Measurement",
          "question": "Am I judged on margin, cycle time, or supplement rate?"
        },
        {
          "label": "Disputes",
          "question": "When a figure is challenged, who reviews it and how fast?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the estimating you want, and the driving you can take",
      "summary": "Skills and conditions are scored apart. Committing a price means defending margin; settling a claim means evidence or nothing.",
      "skillsHeading": "Skills worth building",
      "skillsOptions": [
        {
          "id": "takeoff",
          "track": "roleA",
          "label": "Take off quantities cleanly",
          "summary": "Willing to measure by the rules, with nothing missed and nothing counted twice.",
          "interviewQuestions": [
            "Which takeoff standard applies, and how are disputes resolved?"
          ]
        },
        {
          "id": "assumptions",
          "track": "roleA",
          "label": "Put assumptions on the page",
          "summary": "Willing to state schedule, waste and escalation instead of hiding risk in a unit rate.",
          "interviewQuestions": [
            "Is there a standard assumptions template?"
          ]
        },
        {
          "id": "evidence",
          "track": "roleB",
          "label": "Document the whole car",
          "summary": "Willing to photograph by panel and record the teardown so every line has support.",
          "interviewQuestions": [
            "How long are photos and parts retained?"
          ]
        },
        {
          "id": "openitems",
          "track": "roleB",
          "label": "Keep open items open",
          "summary": "Willing to list unsupported lines rather than settling first and documenting later.",
          "interviewQuestions": [
            "How quickly must an open item be closed?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can take",
      "conditionsOptions": [
        {
          "id": "deadline",
          "track": "roleA",
          "label": "Bid-season nights",
          "summary": "Accepts consecutive late nights before a submission, with repeated repricing.",
          "interviewQuestions": [
            "How many bid peaks are there in a year?"
          ]
        },
        {
          "id": "site",
          "track": "roleA",
          "label": "Sites and suppliers",
          "summary": "Accepts site walks and vendor visits in heat, dust and noise.",
          "interviewQuestions": [
            "How many days a month are in the field?"
          ]
        },
        {
          "id": "shops",
          "track": "roleB",
          "label": "Body shops and yards",
          "summary": "Accepts dispatch-driven travel with unpredictable waiting at each stop.",
          "interviewQuestions": [
            "How many claims a day, and how is mileage handled?"
          ]
        },
        {
          "id": "pushback",
          "track": "roleB",
          "label": "Disputes over the number",
          "summary": "Accepts that owners and shops will argue the figure, and answers with evidence.",
          "interviewQuestions": [
            "Who handles a customer complaint about the estimate?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Ask about a figure that was overturned: who caught it, what evidence was missing, and what changed after."
      ],
      "crossTrackNote": "Set an estimating deadline beside a vehicle supplement deadline. Ask who owns cost assumptions, how far an appraiser may have to travel and who pays for repeat trips. Compare the offers on which rework you will own, who signs and what time the employer pays.",
      "offlinePrintHint": "Print it and note how many field days a month you can absorb, then compare it with the team's dispatch volume."
    },
    "desktopExercise": {
      "sectionTitle": "5-minute paper run: service quote and repair estimate",
      "summary": "Choose one track. Calculate from the file, state the evidence and name the reviewers for both documents.",
      "publicLinksHeading": "Public sources to check against: ",
      "publicLinks": [
        {
          "label": "Metro Nashville fleet maintenance order",
          "href": "https://www.nashville.gov/sites/default/files/2025-03/OFM-Comprehensive-Administrative-Order.pdf?ct=1741092554",
          "note": "Section 5 distinguishes scheduled oil and filter service from corrective and accident work. Quantities and price are simulated."
        },
        {
          "label": "Massachusetts 212 CMR 2.04, itemized vehicle estimate",
          "href": "https://www.mass.gov/doc/212-cmr-2-the-appraisal-and-repair-of-damaged-motor-vehicles/download",
          "note": "Compare itemized supporting evidence and supplemental repairs. Section 2.02(5) exempts electronically sent estimates from signature and stamping."
        }
      ],
      "factSummaryHeading": "Exercise material (paper setting): ",
      "taskA": {
        "title": "Bid track: scope and total",
        "instruction": "State the annual visit count, the proposed price and the two scope assumptions. On either track, name the bid reviewer, say how to hold an unsupported repair line, and identify the claims reviewer and above-limit approver. On either track, identify who signs the repair recommendation."
      },
      "taskB": {
        "title": "Appraisal track: evidence and settlement",
        "instruction": "Calculate evidence coverage, state how to handle the taillight line and name the person authorized to approve settlement. On either track, name the bid reviewer, say how to hold an unsupported repair line, and identify the claims reviewer and above-limit approver. Explain how to issue a separate supplement after evidence is obtained. On either track, identify who signs the repair recommendation."
      },
      "rubricTitle": "Self-check: two numbers and one boundary",
      "rubricHeading": "Check shared and track-specific criteria",
      "rubricPassRule": "Both shared items and the item for your chosen track must hold. Any figure that contradicts the material goes back.",
      "rubricItems": [
        "Shared: name the bid reviewer, the appraiser signing the repair recommendation, the claims reviewer and the above-limit approving owner.",
        "Shared two | The boundary holds: unsupported lines stay out, and overages escalate.",
        "Bid track | Calculates 16 visits and $7,680, including oil and filters and excluding collision repair.",
        "Appraisal track | Calculates 5/6 or about 83.3%, lists the open line apart and uses a separate supplement."
      ],
      "sampleAnswerALabel": "Bid track response: ",
      "sampleAnswerA": "Eight vehicles × two = 16 visits. At $480 each, the quote is $7,680 with oil and filters included and collision work excluded. The bid reviewer checks scope and price. Hold the unsupported taillight outside the approved settlement. The appraiser signs the repair recommendation and the delegated reviewer approves settlement, sending over-limit items to the approving owner.",
      "sampleAnswerBLabel": "Appraisal track response: ",
      "sampleAnswerB": "Evidence covers five of six lines, about 83.3%. List the $620 taillight as open, outside the approved amount. Obtain the photos and teardown notes specified in the packet before the separate supplement. The appraiser signs the repair recommendation. The delegated claims reviewer signs settlement and sends over-limit items to the approving owner. The bid reviewer checks only scope and price.",
      "factSummary": "Bid side. Eight vehicles, two routine services each per year, $480 per service; assumptions include oil and filters and exclude collision repair.\n\nAppraisal side. One collision estimate with six lines: five carry photos and teardown notes, the $620 taillight line has text only. Rules: unsupported lines are held open and stay out of the settled total; anything above authority is escalated.\n\nIn this mock packet a designated settlement reviewer signs within delegated authority; an above-limit decision goes to the approving owner. The bid reviewer can approve a quote within its written scope and cannot settle a claim. Keep the two calculations separate: the first prices a service plan, the second reports the proportion of file lines with support. The appraiser signs the repair recommendation and forwards it for separate claims approval."
    },
    "tools": {
      "title": "Decide whether you commit a price or support a payment",
      "summary": "One signature says the work can be delivered at this number; the other says the payment has evidence. Choose by the sheet in your hand.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Bid commitment versus settlement authority",
          "description": "Place assumptions, evidence and signing rights side by side.",
          "purposeHint": "Both postings say parts and labor and neither says who commits the figure.",
          "ctaLabel": "Compare both roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "One page",
          "tone": "accent",
          "title": "Authority and pricing checklist",
          "description": "Turn price guides, dollar limits and dispute paths into questions.",
          "purposeHint": "You are interviewing for a contractor or carrier role and cannot see where authority ends.",
          "ctaLabel": "Open the checklist",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest check",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Costing-and-fieldwork preference scan",
          "description": "See whether you would rather build a number or document a car.",
          "purposeHint": "You have done a little of both and want evidence first.",
          "ctaLabel": "Take the scan",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Work style",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Travel and deadline profile",
          "description": "Assess how you handle field days, bid nights and disputed figures.",
          "purposeHint": "You want into claims or preconstruction and are unsure about the hours.",
          "ctaLabel": "View your profile",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Profiles for each role",
      "profileLinks": [
        {
          "label": "Cost estimators",
          "href": "/en/career/jobs/cost-estimators"
        },
        {
          "label": "Insurance appraisers, auto damage",
          "href": "/en/career/jobs/insurance-appraisers-auto-damage"
        }
      ]
    },
    "faqs": [
      {
        "id": "easy-switch",
        "question": "If both price parts and labor, is switching easy?",
        "answer": "The tooling transfers; the accountability does not. An estimator drafts the figure an authorized offer signer reviews. A missed line can reduce the job margin. An appraiser prepares a repair estimate. Unsupported items can distort the carrier’s review, so mark the missing evidence and send the recommendation to the person with claims authority. Start on the support side of the target role rather than switching titles."
      },
      {
        "id": "pick",
        "question": "Which one should I pursue?",
        "answer": "Ask which error you would rather own: a bid that loses money, or a repair estimate that omits the evidence behind a disputed item. Estimating suits people who like scope and margin; appraising suits people who like vehicles and evidence trails. With medians this close, the daily work should decide it, not the headline number.\n\nCompare the documents you would own. The U.S. Bureau of Labor Statistics describes cost estimators reading technical documents and preparing estimates, and links construction estimating to project bids. O*NET lists examining vehicle damage, estimating parts and labor, and documenting the repair recommendation for insurers. Ask a construction employer to show where the estimator records a bid exclusion. Ask an insurer to show who reviews a disputed repair estimate and who can authorize settlement."
      },
      {
        "id": "entry-route",
        "question": "What do employers actually require?",
        "answer": "For estimation, verify which education and quantity-takeoff work the employer accepts. For appraisal, check your state’s vehicle damage appraiser rules and ask which documented estimating work counts. The Massachusetts and Pennsylvania examples in this page are specific to those states."
      },
      {
        "id": "pay-shape",
        "question": "How far apart are the 90th percentiles when the medians are close?",
        "answer": "The May 2025 U.S. OEWS 90th-percentile estimates are $130,820 for cost estimators and $101,590 for auto damage appraisers, $29,230 apart. Those are wage distribution points. Similar medians can cover quite different jobs. Compare fixed pay, written incentive formulas, travel reimbursement and any paid overtime first. On estimating offers, check whether the grade credits takeoff ownership, vendor quote review or responsibility for estimate revisions. On appraisal offers, check whether file complexity and delegated scope enter the grade review. A role that only rekeys vendor totals or chases photos may offer little progression toward either. For comparable metro and experience bands, annualize guaranteed pay from the written schedule, keep contingent awards separate and deduct unreimbursed vehicle and tool costs."
      },
      {
        "id": "authority",
        "question": "Can an appraiser commit an amount and get approval later?",
        "answer": "The appraisal can state an estimate and the evidence supporting the repair. Authority to commit a settlement comes from a separate assignment. Send above-limit items to the designated approver and document supplements separately."
      },
      {
        "id": "ai",
        "question": "What can AI do in these roles?",
        "answer": "CCC describes tools that can propose repair estimate lines from photos. That is a vendor workflow. Ask who reviews suggested line items against the evidence and who approves any payment. For estimating, check unit prices and quantities against the actual bid documents before sending the proposal."
      },
      {
        "id": "switch",
        "question": "What carries over between the two?",
        "answer": "The habit of decomposing a cost into checkable lines, and knowing which lines hide risk. Moving to appraisal adds vehicle structure, damage reading and coverage language. Moving to estimating adds quantity rules, vendor pricing and schedule assumptions."
      },
      {
        "id": "manufacturing-scope",
        "question": "What changes if the estimator works in manufacturing?",
        "answer": "The BLS profile includes both construction and manufacturing estimating. On a factory bid, the quantity sheet follows materials, work steps and machine or labor time. Ask who reviews the production assumptions when a component changes. The national wage figure combines both settings and cannot tell you which kind of employer will pay more."
      }
    ],
    "sourceGroups": [
      {
        "id": "occupation",
        "title": "Task references by occupation",
        "links": [
          {
            "label": "O*NET OnLine | 13-1051.00",
            "href": "https://www.onetonline.org/link/details/13-1051.00",
            "note": "Task and context detail for cost estimators."
          },
          {
            "label": "O*NET OnLine | 13-1032.00",
            "href": "https://www.onetonline.org/link/details/13-1032.00",
            "note": "Task detail for auto damage appraisers."
          },
          {
            "label": "O*NET interest classification data",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC source: CE and CRE."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection tables",
        "links": [
          {
            "label": "BLS OEWS national tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "National May 2025 figures, with percentiles by occupation."
          },
          {
            "label": "BLS OEWS: what the wage measure includes",
            "href": "https://www.bls.gov/oes/oes_ques.htm",
            "note": "Defines straight-time gross pay and lists overtime, shift differentials and employer benefits as exclusions."
          },
          {
            "label": "BLS projections for these occupations",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 growth and average annual openings."
          }
        ]
      },
      {
        "id": "licensing",
        "title": "Licensing and professional bodies",
        "links": [
          {
            "label": "AACE International certification",
            "href": "https://web.aacei.org/certification",
            "note": "Voluntary cost engineering credentials and experience requirements."
          },
          {
            "label": "ASPE estimating resources",
            "href": "https://www.aspenational.org/",
            "note": "Professional association materials on estimating practice."
          },
          {
            "label": "Massachusetts Board: Motor Vehicle Damage Appraisers",
            "href": "https://www.mass.gov/info-details/motor-vehicle-damage-appraisers-mvda",
            "note": "Board guide links the appraiser license, law and 212 CMR 2.00, including application and renewal information."
          }
        ]
      },
      {
        "id": "detailed-national-percentiles",
        "title": "May 2025 OEWS National Wage Percentiles",
        "links": [
          {
            "label": "Cost estimator national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/13-1051.00",
            "note": "The national annual row distinguishes the 10th, 25th, 50th, 75th and 90th percentiles."
          }
        ]
      },
      {
        "id": "work-products-local",
        "title": "Estimating and vehicle appraisal work evidence",
        "links": [
          {
            "label": "BLS handbook: Cost Estimator duties",
            "href": "https://www.bls.gov/ooh/business-and-financial/cost-estimators.htm#tab-2",
            "note": "The duties section identifies technical documents, estimates and the construction bid context."
          },
          {
            "label": "O*NET Auto Damage Appraiser: detailed task list",
            "href": "https://www.onetonline.org/link/summary/13-1032.00#Tasks",
            "note": "Vehicle examination, repair estimates and forms that support insurer decisions."
          },
          {
            "label": "O*NET Auto Damage Appraiser: national wage distribution",
            "href": "https://www.onetonline.org/link/localwages/13-1032.00",
            "note": "National wage estimates for this occupation, separate from the broader claims-adjuster category."
          },
          {
            "label": "CCC claims estimating workflow",
            "href": "https://www.cccis.com/insurance-carriers/apd/claims-estimating",
            "note": "First-party product example. Review suggested lines against the vehicle and records."
          }
        ]
      },
      {
        "id": "primary-work-and-training",
        "title": "U.S. paid training and career comparison",
        "links": [
          {
            "label": "BLS claims and auto damage appraiser occupation handbook",
            "href": "https://www.bls.gov/ooh/business-and-financial/claims-adjusters-appraisers-examiners-and-investigators.htm#tab-4",
            "note": "The training section distinguishes the supervised field route for auto damage appraisers. The full article’s group includes claims roles."
          }
        ]
      }
    ]
  },
  {
    "pairId": "cost-estimators-vs-insurance-appraisers-auto-damage",
    "locale": "zh-TW",
    "title": "成本估算師 vs 車險查勘與估損人員：報價先核範圍，勘估先核佐證",
    "shortTitle": "成本估算 vs 車險勘估",
    "description": "車隊年度保養要報一個承諾價，事故車要核修理項目和佐證。兩者都拆零件與工時，但一個對預算負責、一個對證據負責。本文比較報價假設、證據門檻、核損授權與單據留存，並附一份含次數與證據覆蓋率的紙上練習。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "成本估算師依圖說、數量與詢價整理報價底稿，列出計價條件及排除項，再由有授權的人簽發報價。車險查勘與估損人員根據損傷紀錄編估修單，寫清支持哪些項目、哪些還要補件。理賠金額另由有核決權的人確認。看聘書時問清楚你會編表、覆核，還是有權簽發。",
      "roleA": {
        "badgeTitle": "成本估算師",
        "riasecLabel": "何倫 前三維 CEI · 檔案碼 CE",
        "aliases": "職缺上寫估算工程師、工料估算、預算人員、投標報價專員。營造廠、專業分包與業主成本部門，計價方式與責任都不一樣。",
        "keywords": "數量計算、報價假設、單價來源、變更與追加"
      },
      "roleB": {
        "badgeTitle": "車險查勘與估損人員",
        "riasecLabel": "何倫 前三維 CRE",
        "aliases": "職缺可能寫車損查勘員或估價員。產險理賠專員也可能兼做查勘。保險公證另有資格及許可規定，查聘書時確認雇主與簽核工作。",
        "keywords": "損傷證據、維修明細、核損額度、理賠給付口徑"
      },
      "interviewBoundaryTitle": "到職前問清楚：誰能定價、誰能核減、超授權怎麼辦",
      "interviewBoundaryQuestions": [
        "金額超出我的權限時，報給誰核？流程要幾天？",
        "單價與工時依哪一份價目表？多久更新一次？",
        "客戶或修車廠不認可金額時，由誰出面說明與複核？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CE 與 CRE。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "兩份交件：報價文件與估損意見",
      "summary": "報價線把範圍與假設固定下來，勘估線把證據與明細對齊。兩條線在「這個金額能不能對外承諾」分開。",
      "ariaLabel": "工程報價與車險勘估的分工與交接",
      "leftZoneTitle": "報價這一側",
      "leftSteps": [
        {
          "title": "讀範圍與圖說",
          "detail": "確認工程內容、界線與不含項，把模糊處列成待澄清清單"
        },
        {
          "title": "算量與詢價",
          "detail": "依工程數量清單拆項，材料與人工分別取價，記錄詢價對象與日期"
        },
        {
          "title": "定假設與風險",
          "detail": "寫明工期、耗損率與調價條件，把不確定換成可核的假設"
        }
      ],
      "centerZoneTitle": "同一份零件與工時明細",
      "upperBridge": {
        "title": "範圍輸入",
        "line1": "工程內容與車型配備",
        "line2": "材料單價與工時定額"
      },
      "lowerBridge": {
        "title": "金額輸出",
        "line1": "可承諾的報價與假設",
        "line2": "估修建議金額與待核項"
      },
      "rightZoneTitle": "勘估這一側",
      "rightSteps": [
        {
          "title": "看車與取證",
          "detail": "依部位拍照、記錄拆檢過程，確認損傷與事故的對應關係"
        },
        {
          "title": "對明細",
          "detail": "逐項核對零件、工時與烤漆，把無證據項單獨標出"
        },
        {
          "title": "核額度與送件",
          "detail": "提送有佐證的估損意見並列待補事項。賠款由具核決權的人員確認"
        }
      ]
    },
    "matrix": {
      "title": "都在拆零件與工時，承諾的對象不同",
      "summary": "依責任對象、紀錄核心、交付物、出錯後果、節奏、入行查核與越界點七項對照，前五項預設展開。\n\n臺北市可對讀兩份雇主職缺。台灣大林組營造的採發／估算工程師看工程圖、數量、發包文件與成本，職缺載大學及三年以上經驗。國泰產險車險理賠職缺包含車輛維修勘估核價、案件審核和事故資料查證。可用兩份工作內容先比預算、合約責任及外出查勘的時間，再向各自雇主確認授權、職級及固定給付。",
      "roleAColumn": "成本估算師",
      "roleBColumn": "車險查勘與估損人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "accountability",
          "dimension": "對什麼負責",
          "roleA": "報價能不能涵蓋實際成本，假設是否寫清。",
          "roleB": "賠款有沒有證據支撐，是否在授權與條款範圍內。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "紀錄的核心對象",
          "roleA": "工程數量清單、詢價紀錄、單價來源、耗損與工期假設。",
          "roleB": "現場照片、拆檢紀錄、維修明細、核損單與簽核鏈。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物是什麼",
          "roleA": "一份帶假設與不含項的報價，能對外承諾。",
          "roleB": "分項估修單及待補佐證，送交有理賠核決權的人員。",
          "defaultVisible": true
        },
        {
          "id": "consequence",
          "dimension": "出錯的後果",
          "roleA": "漏項或低估會直接吃掉專案利潤，甚至虧損履約。",
          "roleB": "無證據核定會造成多賠，事後追回困難並影響續保。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "查投標截止前的工時、現勘頻率、訪價及分期對帳由誰負責。",
          "roleB": "依派案跑修車廠與保管場，案件量決定下班時間。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼查核",
          "roleA": "按標前估算職缺查土木或營建背景，以及數量與單價工具要求。",
          "roleB": "按各保險公司公告核車體、保險或理賠工作要求。",
          "defaultVisible": false
        },
        {
          "id": "overreach",
          "dimension": "最容易越界的一步",
          "roleA": "為得標壓價，把關鍵工序的工時砍到做不出來。",
          "roleB": "憑經驗替沒拍到的部位定價，或越過額度自行承諾。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一車隊的年度保養與事故估修各有簽核",
      "summary": "車隊交接資料包含年度保養報價，以及其中一輛車的事故估修單。採購端和理賠端分別簽各自的文件。",
      "triggerLabel": "先分清保養範圍與事故佐證：",
      "triggerBody": "車隊有 8 輛車，每輛每年保養 2 次，暫按每次 480 元，含機油及濾芯。事故車的 6 項估修有 5 項附照片與拆檢紀錄，後燈 620 元只有文字說明。",
      "triggerCaveat": "本例以模擬車隊展示兩類交件，數字及核定權責僅用於這個案例。",
      "rows": [
        {
          "stage": "定出保養報價範圍",
          "roleLabel": "成本估算師",
          "tone": "roleA",
          "verifiedFacts": "報價列出 8 輛車的例行保養，事故維修另計。",
          "openGaps": "料件規格若變更，由採購確認是否另行報價。",
          "actionAndApproval": "把保養次數、包含項及排除項寫清楚，交報價端有權人員簽發。"
        },
        {
          "stage": "逐項對事故佐證",
          "roleLabel": "車險查勘與估損人員",
          "tone": "roleB",
          "verifiedFacts": "6 項中有 5 項附照片與拆檢紀錄，後燈只有文字。",
          "openGaps": "現有資料不足以核定後燈屬本次事故。",
          "actionAndApproval": "將後燈列待補佐證，保留原估修單並交理賠複核。"
        },
        {
          "stage": "分別記下核定",
          "roleLabel": "理賠複核人（模擬）",
          "tone": "roleB",
          "verifiedFacts": "保養報價和事故估修同屬一份車隊資料，兩份文件各有簽發人。",
          "openGaps": "後燈仍待補件與理賠審查；採購價格核定只確認服務範圍。",
          "actionAndApproval": "依模擬授權額度審查給付，超額交主管。收到補件後另立新版本。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼情況算這次處理站得住",
      "recoveryAcceptanceCriteria": "報價寫明含與不含；勘估分項與證據一一對應；待核項單獨列出且不進核定金額；兩份文件各有簽發人。四項齊備才算完成。",
      "defenseLayerNote": "採購用保養報價比較服務內容，理賠用事故資料查個別項目的證據。車隊相同，簽發權責分開。"
    },
    "payAndCerts": {
      "title": "薪資：職類未分列，兩則車險職缺有刊載區間",
      "summary": "職類別薪資調查未分列這兩職。兩則日班車險職缺僅用來核對各自的聘用條件。",
      "salaryHeading": "職類表與雇主刊載區間",
      "salaryBody": "勞動部 114 年職類別薪資調查的表 3、營建工程業表 8、金融及保險業表 13 都未單列這兩個職稱。表 8 的「營建工程技術員」合併建築、土木、景觀等工作，無法拆出工料估算。表 13 即使切到財產保險業，「統計、財務、證券及保險事務人員」也涵蓋多項職責，無法分辨車險估損。這些表可用來辨認調查範圍，無法計算兩個職務的薪資差。 2026 年 11 月核得兩份雇主徵才例：旺旺友聯臺北日班車險理賠月薪新臺幣 34,000–50,000 元，國泰產險高雄日班同類職缺為 35,000–50,000 元。兩則皆包含勘估或查勘工作。刊載區間僅供查聘用條件，無法代表全臺職類薪資。\n\n依單位分開核對給付。營造或工程顧問可查有沒有專案獎金，以及是否以結案、得標或其他條件發放。業主成本部門可查職等與敘薪表。產險理賠編制可查獎金項目與案件量如何認列。委外勘估可核對依件、按時或固定給付，以及交通與回訪時間的負擔。用同一基準拆開加班、日支和浮動項目。\n\n要核實行情，向目標單位要求三件事：職等對照表、近三年調薪紀錄、以及獎金或按件計酬的計算方式。這三項比任何單一數字更能說明實際收入。",
      "certs": [
        {
          "name": "成本估算：無單一法定資格，看承攬與職等規定",
          "officialScope": "臺灣沒有與估算職務對應的單一執業證照；公共工程投標可能要求特定技師或品管人員資格，依招標文件與承攬規定核對。",
          "workplaceBoundary": "資格要求出現在標案條件時，並不代表具備該資格就能簽報價；簽發權仍來自公司授權。",
          "verificationTips": "問清報價由誰簽、超授權怎麼報、單價資料庫由誰維護。"
        },
        {
          "name": "車險勘估：公司授權與公證資格分開看",
          "officialScope": "產險理賠人員須符合適用資格，公司須設分層授權。一般保險公證人有獨立的資格及執業規定，另按規定簽署公證報告。",
          "workplaceBoundary": "除車輛全損且無法修復外，估價或估修單由要保人、被保險人，或經其委託或許可使用、管理車輛的人親簽。給付須另循產險公司的理賠核決權限。",
          "verificationTips": "問清我的核損額度、超限流程，以及自家編制與委外按件計酬的差異。",
          "officialLinks": [
            {
              "label": "金管會｜保險公證人管理規則",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL027604"
            },
            {
              "label": "金管會｜保險業招攬及核保理賠辦法",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL006828"
            },
            {
              "label": "金管會｜汽車保險理賠作業程序",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001904"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談要問到的四件事",
      "interviewChecklistQuestions": [
        {
          "label": "計價依據",
          "question": "單價與工時用哪一套價目表？多久更新？"
        },
        {
          "label": "簽發權限",
          "question": "我出的金額由誰簽？超授權怎麼辦？"
        },
        {
          "label": "考核方式",
          "question": "績效按專案利潤、案件量還是核減率算？"
        },
        {
          "label": "爭議處理",
          "question": "客戶或修車廠不認可金額時，複核走哪條線？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄分開勾：想練的本事，與能接受的跑動",
      "summary": "技能與條件分開勾。願意報價的人，要接受利潤被追問；願意勘估的人，要接受證據不足就核不了。",
      "skillsHeading": "我想練的本事",
      "skillsOptions": [
        {
          "id": "quantity",
          "track": "roleA",
          "label": "把數量算準",
          "summary": "願意依清單規則逐項計算，不漏項也不重複計。",
          "interviewQuestions": [
            "數量計算規則用哪一版？爭議怎麼處理？"
          ]
        },
        {
          "id": "assumption",
          "track": "roleA",
          "label": "把假設寫到檯面上",
          "summary": "願意寫明工期、耗損與調價條件，不把風險藏在單價裡。",
          "interviewQuestions": [
            "報價附的假設清單有固定範本嗎？"
          ]
        },
        {
          "id": "evidence",
          "track": "roleB",
          "label": "把證據鏈拍齊",
          "summary": "願意依部位拍照、留拆檢紀錄，讓每筆金額都能對上損傷。",
          "interviewQuestions": [
            "照片與舊件的留存要求是什麼？"
          ]
        },
        {
          "id": "openitems",
          "track": "roleB",
          "label": "把待核項說清楚",
          "summary": "願意把無證據項單列，不為了結案先核後補。",
          "interviewQuestions": [
            "待核項多久必須結案？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的現場條件",
      "conditionsOptions": [
        {
          "id": "deadline",
          "track": "roleA",
          "label": "投標期熬夜趕價",
          "summary": "能接受截標前連續加班，改價反覆多輪。",
          "interviewQuestions": [
            "一年大概幾個投標高峰？"
          ]
        },
        {
          "id": "site",
          "track": "roleA",
          "label": "跑工地與供應商",
          "summary": "能接受現場核量與詢價，日曬粉塵都要去。",
          "interviewQuestions": [
            "一個月大概幾天在外？"
          ]
        },
        {
          "id": "shop",
          "track": "roleB",
          "label": "跑修車廠與保管場",
          "summary": "能接受依派案到處跑，現場等待時間不固定。",
          "interviewQuestions": [
            "一天大概幾件？跨區怎麼算？"
          ]
        },
        {
          "id": "pushback",
          "track": "roleB",
          "label": "面對客戶爭金額",
          "summary": "能接受車主與修車廠對金額有異議，仍依證據說明。",
          "interviewQuestions": [
            "客戶申訴由誰處理？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿一次金額被推翻的經驗問：誰發現的、缺什麼依據、後來怎麼補？"
      ],
      "crossTrackNote": "找兩份去識別的交件：投標估算問工料單價與數量差異誰覆核；車損估修問需不需要外出、里程怎麼報、補件後誰能改核定。用兩次完整的交件成本比較職缺。",
      "offlinePrintHint": "列印後在空白處寫下你能接受的每月出差天數，面談時對照對方的派案量。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上處理：保養報價與事故勘估",
      "summary": "任選一軌，交計算、佐證和本軌判斷，再註明兩份文件由誰覆核。",
      "publicLinksHeading": "可對照的公開原件：",
      "publicLinks": [
        {
          "label": "交通部｜車輛管理手冊第 27–37 點",
          "href": "https://motclaw.motc.gov.tw/webMotcLaw2018/Law/Print?LawID=C0218004&NoRange=27-37",
          "note": "第 28、36 點供比對機關車輛的修繕與核銷，題面承保條件均為模擬。"
        },
        {
          "label": "金管會汽車理賠文件：估價單或估修單",
          "href": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001904"
        }
      ],
      "factSummaryHeading": "題面材料（紙上設定）：",
      "taskA": {
        "title": "報價軌 · 範圍與總額",
        "instruction": "寫三行：① 全年保養次數；② 年度擬報價；③ 假設裡必須寫出的兩項範圍。 兩軌都加一行：寫清誰覆核報價、缺佐證項目如何另列，以及誰核理賠與如何處理超額。 兩軌都寫明估修單由誰簽、誰負責交估損意見。"
      },
      "taskB": {
        "title": "勘估軌 · 證據與核定",
        "instruction": "寫證據覆蓋率、後燈如何處理、理賠由誰核簽，並註記誰核報價及其範圍。 兩軌都加一行：寫清誰覆核報價、缺佐證項目如何另列，以及誰核理賠與如何處理超額。補充說明日後如何另立補充單。 兩軌都寫明估修單由誰簽、誰負責交估損意見。"
      },
      "rubricTitle": "自查：兩個數字加一條界線",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "rubricPassRule": "兩條共用項與所選一軌那條都成立才算完成；數值與題面不符即退回。",
      "rubricItems": [
        "共用一｜分清報價覆核、勘估具名、估修單簽署與理賠核決。",
        "共用二｜界線對：無證據項不進核定，超授權須報核損。",
        "報價軌｜算出 16 次及 7,680 元，寫明含機油濾芯、不含事故維修。",
        "勘估軌｜算出 5/6 約 83.3%，待核項單列，補證後另出補充核定。"
      ],
      "sampleAnswerALabel": "報價軌樣答：",
      "sampleAnswerA": "8 輛車 × 2 次 = 16 次，16 × 480 = 7,680 元。含機油及濾芯，不含事故維修，交報價複核人核對。後燈缺佐證，單列待補並暫不計。勘估人員具名交件，被保險人簽估修單；理賠由授權複核人核決，超額轉主管。",
      "sampleAnswerBLabel": "勘估軌樣答：",
      "sampleAnswerB": "6 項中 5 項有佐證，5/6≈83.3%。後燈 620 元單列待補，暫不計入；補齊照片及拆檢紀錄後另立補充單。勘估人員具名交件，被保險人簽估修單。授權複核人核理賠，超額轉主管。報價複核人只核服務範圍及價格。",
      "factSummary": "報價端。 8 輛車，每車每年 2 次例行保養，每次 480 元；假設含機油與濾芯，不含事故維修。\n\n勘估端。 同批一輛事故車明細 6 項，5 項有照片與拆檢紀錄，後燈 620 元只有文字描述。規則：無證據項單列待核，不進核定金額；超授權須報核損。\n\n模擬簽核欄明列：依委派額度由結案複核人確認，超額送權責主管。報價端只簽自己的服務範圍及價格，不代替理賠核定。年度保養的計價次數與事故估價單的明細筆數是兩份不同的對照量。交件要分別註記重點、未核事項及回查責任人；日後補件另立版本，原報價與理賠紀錄各留依據，避免拿一邊的簽章補另一邊的缺件。 勘估人員具名交估修意見。本題估修單由被保險人簽署，理賠另行核決。"
    },
    "tools": {
      "title": "你想編報價，還是核對車損佐證",
      "summary": "一個簽名保住的是這個價能做，一個簽名保住的是這筆錢有據。四個入口依材料選。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職務對照",
          "tone": "neutral",
          "title": "報價承諾與核賠授權",
          "description": "把假設、證據與簽發權並排看。",
          "purposeHint": "兩份職缺都寫「熟悉零件與工時」，看不出誰簽金額時使用。",
          "ctaLabel": "對照兩職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "到職前的核對頁",
          "description": "把價目表、核損額度與爭議處理寫成面談問題。",
          "purposeHint": "準備面談估算或理賠職缺，怕問不清權限時使用。",
          "ctaLabel": "打開核對頁",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "算帳與跑現場偏好自評",
          "description": "看你更願意在表格裡推演，還是更願意到現場取證。",
          "purposeHint": "兩個方向都接觸過，想確認偏好時做這項。",
          "ctaLabel": "測興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "出差與截止期適應測驗",
          "description": "梳理你對跑現場、趕截止與客戶爭議的接受度。",
          "purposeHint": "想進理賠或估算職務，但不確定受不受得了節奏時用。",
          "ctaLabel": "看適應度",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份職務檔案",
      "profileLinks": [
        {
          "label": "成本估算師",
          "href": "/zh-TW/career/jobs/cost-estimators"
        },
        {
          "label": "車險查勘與估損人員",
          "href": "/zh-TW/career/jobs/insurance-appraisers-auto-damage"
        }
      ]
    },
    "faqs": [
      {
        "id": "same-skill",
        "question": "兩個職務都拆零件與工時，轉行是不是很容易？",
        "answer": "工具相似，責任不同。估算人員編好報價底稿，有權人員覆核後對外簽發。漏項會影響專案利潤；勘估要提出有佐證的估修單，賠款由具核決權的人員確認。轉行要補的不是拆項，而是判斷依據：一邊是範圍與假設，一邊是證據與條款。先做輔助職務比直接換更穩。"
      },
      {
        "id": "choose",
        "question": "兩個方向怎麼選？",
        "answer": "看你想承擔哪種錯。報價錯了吃利潤，壓力來自專案；勘估錯了多賠錢，壓力來自證據與法遵。願意跑工地、能忍受投標期熬夜，選估算；願意跑修車廠、能接受無證據就核不了，選勘估。本站的興趣前三項分別為 CEI 與 CRE，職缺的外勤時數要單獨確認。\n\n公共工程的估算可以查詳細價目表、單價分析及資源統計。工程會的資料庫規則把經核定的預算單價與決標單價列為不同資料。車險勘估則要能解釋估修單如何列修理細目、金額和簽署。金管會的要求是給財產保險業的理賠程序，從估修單上的數字仍無法知道員工是否具備個案核決權。面談時請對方說明你負責編表、審查或送核的哪一段。"
      },
      {
        "id": "entry",
        "question": "入行要什麼條件？",
        "answer": "估算職缺先看圖說判讀、工料計價及單價分析要求，勘估職缺先看車損估修與檔案覆核的工作範圍。另查雇主對車輛修護經驗、理賠訓練及具名簽核的要求。"
      },
      {
        "id": "pay",
        "question": "估算與車險勘估的待遇怎麼比較？",
        "answer": "臺灣 114 年調查的表 3、8、13 沒有把工料估算與車險勘估分列。2026 年 11 月核對的旺旺友聯臺北日班車險職缺為新臺幣 34,000–50,000 元／月，國泰產險高雄日班為 35,000–50,000 元／月。這是各雇主刊載區間，宏民營造的大同區全職土建估算職缺列新臺幣 42,000 元／月起，與旺旺友聯臺北日班可對照同城及班別。起薪、區間、職等、保證發薪月數和外勤條件須分別核對，無法從兩則廣告計出典型職務薪差。\n\n用同地同職等的聘書區分本薪、案件獎金、外勤津貼、里程報支及適用條件。估算可核工程數量覆核、供應商費用及版本負責是否列入職等；勘估則看查勘範圍、覆核責任與授權額度。只有輸入價格或收集照片、無法看差異如何被覆核，對帶案或升等的證據不足。固定月薪按書面月數年化，另外試算差旅、工具和不保證的件數獎金。"
      },
      {
        "id": "authority",
        "question": "勘估人員能不能先承諾金額再補批？",
        "answer": "先分清楚估修建議與理賠核決。勘估人員列明佐證與待補項目。核決權來自個別授權，超額先轉權責人員審核；補件另記，留存原估修單。"
      },
      {
        "id": "ai",
        "question": "哪些工作可用軟體協助，哪些仍要人員覆核？",
        "answer": "工程會的 PCCES 可編價目表、資源統計表與單價分析，估算仍要核對圖說與工程範圍。依國泰產險公開案例，合作修理廠技師上傳照片及估價，保險公司理賠人員遠距核損。案件最後的核決層級仍按保險公司授權查證。"
      },
      {
        "id": "switch",
        "question": "兩個職務之間轉，要補什麼？",
        "answer": "從估算轉勘估，要補車體結構、損傷判讀與適用的保險條款；從勘估轉估算，要補數量規則、向供應商詢價的流程與工期假設。共通的是把一筆錢拆成可核的條目，這個能力兩邊都認。"
      },
      {
        "id": "manufacturing-scope",
        "question": "如果是製造估算職缺，要看哪些交件？",
        "answer": "接製造估算職缺時，交件可能是產品成本表。先核物料清單、標準工時及製造費用，換料、改批量或重作時，記下變動的假設再送審。中國生產力中心公開的輔導經驗說明這些成本欄位；企業自己的費率、報價核准和薪資仍須另查。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-classification",
        "title": "職類與薪資查詢入口",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查｜表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "全時受僱員工按職類分列，沒有兩個職稱各自的欄位。"
          },
          {
            "label": "勞動部營建工程業原表 8",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435008.ods",
            "note": "營建工程技術員含多種技術職務。"
          },
          {
            "label": "勞動部金融及保險業原表 13",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435013.ods",
            "note": "可分到財產保險業，仍未單列車險估損職務。"
          },
          {
            "label": "主計總處職業標準分類",
            "href": "https://www.stat.gov.tw/public/Attachment/05320393571.pdf",
            "note": "職類層級與細類職稱的對照依據。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職務任務對照",
        "links": [
          {
            "label": "O*NET OnLine｜13-1051.00",
            "href": "https://www.onetonline.org/link/details/13-1051.00",
            "note": "美國成本估算師任務與工作情境。"
          },
          {
            "label": "O*NET OnLine｜13-1032.00",
            "href": "https://www.onetonline.org/link/details/13-1032.00",
            "note": "美國車險勘估人員任務條目。"
          },
          {
            "label": "O*NET 興趣類型原始資料",
            "href": "https://www.onetcenter.org/dl_files/database/db_31_0_csv/career_interest_types.csv",
            "note": "RIASEC 代碼來源：CE 與 CRE。"
          }
        ]
      },
      {
        "id": "regulation",
        "title": "工程與保險規範入口",
        "links": [
          {
            "label": "行政院公共工程委員會",
            "href": "https://www.pcc.gov.tw/",
            "note": "工程採購與契約範本相關規定的發布入口。"
          },
          {
            "label": "金融監督管理委員會",
            "href": "https://www.fsc.gov.tw/",
            "note": "保險理賠與公證相關辦法的發布入口，引用前核最新修正。"
          }
        ]
      },
      {
        "id": "work-products-local",
        "title": "公共工程估價與車險勘估原文",
        "links": [
          {
            "label": "工程會：工程價格資料庫作業辦法",
            "href": "https://www.pcc.gov.tw/content/index?eid=1372&type=C",
            "note": "區別預算單價、決標單價，並列詳細價目表、單價分析及資源統計等資料。"
          },
          {
            "label": "金管會：汽車保險理賠處理程序",
            "href": "https://law.fsc.gov.tw/LawContent.aspx?id=GL001904",
            "note": "查財產保險業對簽署估價單或估修單的要求與全損例外。"
          },
          {
            "label": "國泰產險遠距勘車服務",
            "href": "https://www.cathay-ins.com.tw/cathayins/news/20260421/",
            "note": "產險公司的個別遠距流程，文件上傳後由人員處理。"
          },
          {
            "label": "中國生產力中心｜產品成本管理輔導實務",
            "href": "https://kmpp.cpc.tw/KMPP2016/Web/NewsPaper_Content.aspx?ID=54f749aa-34b0-433f-a3f6-52aaf926d229&P=2b8c090f-2139-44f5-9890-141180a18a0f",
            "note": "輔導團隊說明物料清單、標準工時與製造費用。"
          },
          {
            "label": "工程會｜公共工程經費電腦估價系統",
            "href": "https://www.pcc.gov.tw/content/index?eid=1372&type=C",
            "note": "公共工程價格資料庫與估算資源，估修單與授權仍須核個案。"
          }
        ]
      },
      {
        "id": "tw-named-claims-employers",
        "title": "臺北與高雄的車險用人樣本",
        "links": [
          {
            "label": "旺旺友聯｜臺北車險理賠人員",
            "href": "https://www.1111.com.tw/job/113079608/",
            "note": "見雇主 2026 年 11 月刊載的工作待遇、工作時段和職缺描述。"
          },
          {
            "label": "台灣就業通｜國泰產險高雄車險理賠",
            "href": "https://job.taiwanjobs.gov.tw/Internet/index/JobDetail.aspx?EMPLOYER_ID=23556&HIRE_ID=14659299&R2=11",
            "note": "見工作代碼 14659299 的工作待遇及職務說明。"
          }
        ]
      },
      {
        "id": "tw-estimate-and-appraisal-employers",
        "title": "本地造價、車險與車輛修繕樣本",
        "links": [
          {
            "label": "交通部｜車輛管理手冊第 27–37 點",
            "href": "https://motclaw.motc.gov.tw/webMotcLaw2018/Law/Print?LawID=C0218004&NoRange=27-37",
            "note": "第 28、36 點供比對機關車輛的修繕與核銷，題面承保條件均為模擬。"
          },
          {
            "label": "宏民營造｜標前估算工作",
            "href": "https://www.1111.com.tw/job/112940362/",
            "note": "具名雇主刊登的圖面、工料數量、訪價與估算工作範圍。"
          },
          {
            "label": "旺旺友聯｜車險理賠職務",
            "href": "https://www.1111.com.tw/job/113079608/",
            "note": "具名雇主刊登的工作分工以及固定或變動薪資說明。"
          }
        ]
      },
      {
        "id": "paired-employer-evidence",
        "title": "同市場雇主文件",
        "links": [
          {
            "label": "台灣大林組營造採發及估算工程師",
            "href": "https://www.1111.com.tw/job/97370057/",
            "note": "雇主提供的松山區職缺資料列工程量、發包、成本和合約責任。"
          },
          {
            "label": "國泰產險大臺北車險理賠",
            "href": "https://www.104.com.tw/company/12sktyow",
            "note": "雇主刊登的工作機會內，查「車險理賠專員（大台北）」條目的職務、保障月薪及額外津貼。"
          }
        ]
      }
    ]
  }
];
