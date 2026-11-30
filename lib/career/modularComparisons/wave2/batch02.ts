import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch02: readonly ModularComparisonSpec[] = [
  {
    "pairId": "bus-and-truck-mechanics-and-diesel-engine-specialists-vs-electronic-equipment-installers-and-repairers-motor-vehicles",
    "locale": "zh",
    "title": "公交卡车机械师 vs 机动车电子设备安装维修工：一辆车两条故障线怎么分",
    "shortTitle": "公交卡车机械师 vs 机动车电子设备安装维修工",
    "description": "同一辆营运车，一边要交代动力与整车检验状态，一边要交代车载设备的适配、安装与功能复核。本文比较两岗的决策权限、记录对象、入行路径与工资口径。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一辆车报出两条故障，先要分清哪条属于整车、哪条属于后装设备。机械师按工单查动力与整车系统，判断这辆车能不能交班；电子设备维修工按适配与安装记录核设备本身和接口。前者对整车状态与检验结论负责，后者对设备功能和安装质量负责，接口归属没判明时两边都不能自行放行。",
      "roleA": {
        "badgeTitle": "公交卡车机械师与柴油机专员",
        "riasecLabel": "霍兰德 前三维 RCI",
        "aliases": "招聘常见“大车维修工”“柴油机修理工”“车队机务”。同样是修车，营运车队的机务要对接调度与检验，商用车服务站则对接客户验收。",
        "keywords": "工单、故障码、排放后处理、交车确认"
      },
      "roleB": {
        "badgeTitle": "机动车电子设备安装维修工",
        "riasecLabel": "霍兰德 前三维 RCI",
        "aliases": "招聘常见“车载设备安装技师”“汽车音响安装”“车机改装”。整车机电与新能源高压系统是相邻方向，作业授权要另核。",
        "keywords": "车型适配、安装单、功能复核、接口归属"
      },
      "interviewBoundaryTitle": "面试先问清三件事：接口归谁、谁签字、交什么单",
      "interviewBoundaryQuestions": [
        "这台车的后装设备接在整车上，出现间歇故障时，是我先判断还是机械师先判断？谁有权把问题退回对方？",
        "我签的是安装单还是功能复核单？出车放行由谁签，我的签名在流程里算哪一步？",
        "遇到需要拆动原车线束或涉及高压部件的作业，单位要求什么授权，谁在旁边复核？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RCI 与 RCI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一辆车报两条故障，从接单走到放行",
      "summary": "把同一辆营运车的两次报修并成一条流程看：机械师管整车状态与交班，电子设备维修工管后装设备与接口，两条线在“这车能不能出”这个节点上合流。",
      "ariaLabel": "营运车辆整车维修与车载电子设备维修的分工与交接",
      "leftZoneTitle": "机械师这一侧",
      "leftSteps": [
        {
          "title": "接单与复现",
          "detail": "按工单核对车型、里程、上次维修与报修描述，先复现告警再拆检"
        },
        {
          "title": "定位与修理",
          "detail": "查动力、传动、制动与排放后处理，按零部件版本记录更换与调整"
        },
        {
          "title": "检验与交班",
          "detail": "做适用检验，写清未解项与观察条件，交下一班确认运力"
        }
      ],
      "centerZoneTitle": "同一张车辆工单",
      "upperBridge": {
        "title": "回交复核结果",
        "line1": "设备功能与安装状态",
        "line2": "接口异常归属与待查项"
      },
      "lowerBridge": {
        "title": "交接车信息",
        "line1": "车型、线束与接口位置",
        "line2": "整车侧已排除的项目"
      },
      "rightZoneTitle": "电子设备维修工这一侧",
      "rightSteps": [
        {
          "title": "核适配",
          "detail": "对车型年款、配置与原车协议，确认设备能不能装、要不要转接件"
        },
        {
          "title": "安装与接线",
          "detail": "按安装单施工，记录取电位置、接地与走线，留下可复查的照片或标注"
        },
        {
          "title": "功能复核",
          "detail": "逐项验通话、导航、影音与告警联动，写明未通过项与复测条件"
        }
      ]
    },
    "matrix": {
      "title": "选方向前，把两条线的差别摆开",
      "summary": "两岗都会碰车辆电路，但碰的是不同对象。下表按决策、记录、交付、场所、负荷、入行与摩擦七项对照；提到的岗位样本只证明这种分工存在，不代表行业比例。",
      "roleAColumn": "公交卡车机械师与柴油机专员",
      "roleBColumn": "机动车电子设备安装维修工",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "这一次谁决定",
          "roleA": "整车能不能交班由机务按检验结果判断；涉及制动、转向等安全项，未达标就不能放行。",
          "roleB": "设备装不装、怎么装由安装方按适配结论定；改动原车线束或涉及高压部件时，要回到有授权的岗位。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "工单、故障码与复现条件、更换件批次、检验结论与未解项。",
          "roleB": "车型年款、设备型号与固件、取电与接地位置、功能逐项复核结果。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份能追溯到本次判断的维修与检验记录，加上对调度或客户的交车说明。",
          "roleB": "一份安装单加功能复核单，客户拿到的是哪些功能已验证、哪些还要复测。",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "在哪儿干、什么节奏",
          "roleA": "多在保修车间或车队场地，也有路侧与上门服务；节奏被班次和运力压着。",
          "roleB": "多在门店工位或客户停车点作业，单台车时长取决于拆装难度与走线。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与安全约束",
          "roleA": "举升、搬件、长时间站立，还要面对高温部件与尾气环境。",
          "roleB": "狭小空间内弯腰作业、拆装内饰，需注意气囊、高压与防盗系统误触发。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "看单位要求的维修经营资质、岗位培训与车型授权；维修质量与记录要求受行业规定约束。",
          "roleB": "看企业岗位培训与设备厂商培训；公开职业资料未给出与该职业一一对应的准入证书，须逐条核招聘公告。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "故障间歇出现、复现不了，仍要在交班前给调度一个明确答复。",
          "roleB": "问题出在整车还是设备常说不清，退货与返工责任容易在两边推。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "发动机告警和通话中断同时报上来，先放行还是先查归属",
      "summary": "纸面情境：一辆营运公交上午报了两条故障，机械师与电子设备维修工各持一份记录，两份记录对同一现象的归属判断不一致。",
      "triggerLabel": "两份记录对不上：",
      "triggerBody": "维修工单写“07:20 报发动机告警，路试后告警未复现，动力正常”；安装单写“08:05 通话设备间歇中断，上周更换过同型号设备，接口异常标注为车辆侧或设备侧未判明”。调度要求当天下午出车。",
      "triggerCaveat": "车型、时间与数值均为纸面设定，只用于练习交接与判断顺序，不构成维修建议，也不代表任何单位的真实流程。",
      "rows": [
        {
          "stage": "先核事实",
          "roleLabel": "机械师（整车侧）",
          "tone": "roleA",
          "verifiedFacts": "告警出现时间、故障码与路试结果有记录；更换件批次可查；制动与转向未做拆检。",
          "openGaps": "告警未复现，不能据此认定已排除；通话中断是否与整车供电有关，现有记录无法确认。",
          "actionAndApproval": "在交班单登记“未复现、待复核”。纸面放行栏保持空白，交机务负责人审查。"
        },
        {
          "stage": "核归属",
          "roleLabel": "电子设备维修工（设备侧）",
          "tone": "roleB",
          "verifiedFacts": "设备型号与安装日期可查。八点零五分，车队手写单标正常，设备工单记通话中断。未附接口及供电、接地记录或逐项复核。",
          "openGaps": "中断时的整车电压、逐项复核及故障归属仍待查。",
          "actionAndApproval": "把“归属未判明”写进复核单，将时间点和缺项交设备侧主管。"
        },
        {
          "stage": "合并决定",
          "roleLabel": "车队负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "同一辆车八点零五分的两份记录，一份写通话正常，另一份写通话中断。七点二十分的发动机告警另列。",
          "openGaps": "没有中断时的整车电压记录，也缺本题要求的签认。",
          "actionAndApproval": "合并两份纸面记录并保留各自缺项。车辆仍为待签认，不作排班决定。"
        }
      ],
      "recoveryAcceptanceTitle": "纸面放行记录何时可更新",
      "recoveryAcceptanceCriteria": "两侧记录时间点对齐，待补材料与审查意见进对应栏，再由机务负责人书面签认。尚无签认时，模拟档案保留“待查”。",
      "defenseLayerNote": "同一辆车上的两条故障可以互相影响，但责任不能合并：谁能判整车、谁能动线束、谁签字放行，按资格与授权分开记。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：两个行业口径，不能相减",
      "summary": "公开工资统计按行业公布，没有单列这两个职业；两岗常见的用人单位分别落在交通运输业与居民服务修理业，但实际签约单位也可能属于其他行业，须按对应行核对。能比较的是行业背景，不能比较的是两岗工资高低。",
      "salaryHeading": "行业均值说明什么，不能说明什么",
      "salaryBody": "国家统计局 2025 年城镇单位工资表按行业公布：交通运输、仓储和邮政业非私营单位年平均 133,981 元、私营 73,133 元；居民服务、修理和其他服务业非私营 70,226 元、私营 52,059 元。两组数都是行业口径，含行业内全部岗位，且两个行业本身不同。把它们相减得到的是行业均值差，不是这两个职业的工资差，本页不据此排序。\n\n比较聘书时，车队机务核对岗位等级、绩效、夜班、外出救援和检验责任是否分别计酬；商用车服务站如有产值提成，核对基数是否包含配件差价。车载设备安装如按件计费，再核单台工时、返工及旺季加班的结算条款。\n\n谈之前把固定月薪、绩效或提成口径、加班与值班补贴、返工责任分列，再要一份近三个月的实际发放结构。行业均值只能当背景，不能当谈判依据。",
      "certs": [
        {
          "name": "机动车维修经营与维修质量要求",
          "officialScope": "《机动车维修管理规定》对机动车维修经营的备案、质量管理与维修记录提出要求，维修经营者须按规定建立并保存维修档案。",
          "workplaceBoundary": "这是对经营者的要求，不等于个人持证上岗；个人能不能独立作业、能不能签检验结论，仍由单位授权与车型培训决定。",
          "verificationTips": "先看单位是否具备相应经营备案，再问自己的岗位在授权表上能签哪一类工单。",
          "officialLinks": [
            {
              "label": "机动车维修管理规定",
              "href": "https://xxgk.mot.gov.cn/jigou/fgs/202312/t20231204_3961931.html",
              "note": "维修经营、质量管理与维修记录相关条款。"
            }
          ]
        },
        {
          "name": "汽车维修工职业技能等级",
          "officialScope": "汽车维修工国家职业技能标准把该职业分为不同等级，考核内容覆盖检查、诊断与修理等模块，属技能水平评价。",
          "workplaceBoundary": "等级证书证明技能水平，不替代单位作业授权，也不覆盖高压系统等专项作业资格。",
          "verificationTips": "看招聘公告写的是“持证优先”还是“必须持证”，再核等级与岗位是否对得上。",
          "officialLinks": [
            {
              "label": "汽车维修工国家职业技能标准发布信息",
              "href": "https://chinajob.mohrss.gov.cn/h5/c/2019-01-16/232769.shtml",
              "note": "标准发布与等级设置说明。"
            }
          ]
        },
        {
          "name": "新能源车维修作业安全要求",
          "officialScope": "市场监管总局 2026 年发布的新能源车维修作业安全要求，针对高压系统作业环境提出安全规定。",
          "workplaceBoundary": "适用范围按标准文本界定，涉及高压部件的作业须由受训并授权的人员承担，普通机务不得代做。",
          "verificationTips": "问清单位的高压作业授权名单与培训记录，确认自己是否在名单内。",
          "officialLinks": [
            {
              "label": "新能源车维修作业安全要求发布信息",
              "href": "https://www.samr.gov.cn/xw/sj/art/2026/art_034fe3a706604d9dbb1af89a7833b84d.html",
              "note": "标准发布说明，具体条款以标准正文为准。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "谈薪之前先问清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "岗位性质",
          "question": "这个岗位是车队自有、服务站派驻还是劳务派遣？合同期多久，试用期怎么算？"
        },
        {
          "label": "计提口径",
          "question": "绩效按工时、产值还是台次计提？返工和客户投诉会不会扣减，扣多少？"
        },
        {
          "label": "授权范围",
          "question": "我能独立签哪一类工单？检验结论和高压作业是否需要别人复核？"
        }
      ]
    },
    "checklist": {
      "title": "用两栏清单判断你愿意练什么、能接受什么",
      "summary": "技能与工作条件分开勾。愿意对整车状态负责的人，也要确认单位给不给检验时间；喜欢装设备的人，不必接受长期在狭小空间里赶工。",
      "skillsHeading": "我想练的技能",
      "skillsOptions": [
        {
          "id": "diagnose-repeat",
          "track": "roleA",
          "label": "把间歇故障查成可复现的结论",
          "summary": "愿意按条件重现故障、记录当时的车辆状态，而不是靠换件试错。",
          "interviewQuestions": [
            "遇到复现不了的告警，单位允许留车观察多久？谁与调度沟通？"
          ]
        },
        {
          "id": "handover-note",
          "track": "roleA",
          "label": "给调度写一份能照着做的交车说明",
          "summary": "愿意把未解项、观察条件和限制写清楚，让下一班知道能不能用这辆车。",
          "interviewQuestions": [
            "交班记录是纸单还是系统？未解项会不会被要求先放行？"
          ]
        },
        {
          "id": "fit-check",
          "track": "roleB",
          "label": "装之前先核车型与协议",
          "summary": "愿意花时间对年款、配置与原车协议，避免装完才发现不兼容。",
          "interviewQuestions": [
            "适配资料由谁提供？遇到资料缺失时按什么流程确认？"
          ]
        },
        {
          "id": "function-log",
          "track": "roleB",
          "label": "把功能复核写成逐项清单",
          "summary": "愿意一项一项验完再交车，未通过项写明原因和复测条件。",
          "interviewQuestions": [
            "复核单有几项？客户签字前是否必须全部通过？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "shift-pressure",
          "track": "roleA",
          "label": "被班次追着的节奏",
          "summary": "能接受早班出车前集中处理故障，也要在运力紧张时坚持检验结论。",
          "interviewQuestions": [
            "早高峰前最多同时压几台车？检验时间是固定的还是可以争取？"
          ]
        },
        {
          "id": "field-work",
          "track": "roleA",
          "label": "路侧与上门服务",
          "summary": "能接受户外、夜间与临时出动，工具与安全防护要自己带齐。",
          "interviewQuestions": [
            "路侧救援怎么排班？出动有没有额外补贴和交通安排？"
          ]
        },
        {
          "id": "bench-time",
          "track": "roleB",
          "label": "长时间拆装与走线",
          "summary": "能接受弯腰、托举与反复拆装内饰，动作重复度高。",
          "interviewQuestions": [
            "一天平均装几台车？拆装内饰有没有专用工具和工位？"
          ]
        },
        {
          "id": "customer-explain",
          "track": "roleB",
          "label": "向车主解释兼容性限制",
          "summary": "能接受把“装不了”“只能部分实现”讲清楚，并承担解释后的退单风险。",
          "interviewQuestions": [
            "客户坚持要装不兼容的设备时，谁做最终决定？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一台返修车举例：谁判断归属、记录写在哪、最后谁签字放行？"
      ],
      "crossTrackNote": "两栏分属不同岗位也有用。用车队或门店的真实工单、返修记录与授权表，判断这个岗位是否同时满足你的技能兴趣和工作条件。",
      "offlinePrintHint": "打印后用两种记号分别勾选技能与条件，再把雇主给出的授权范围抄在旁边。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：两条故障，两份记录",
      "summary": "全程纸面完成，不需要任何设备。按下面摘录先列事实，再分别写两份记录，最后写一句放行意见。",
      "publicLinksHeading": "可查的公开原件：",
      "publicLinks": [
        {
          "label": "机动车维修管理规定",
          "href": "https://xxgk.mot.gov.cn/jigou/fgs/202312/t20231204_3961931.html",
          "note": "维修记录与质量管理要求，可作为交接单字段的参考。"
        },
        {
          "label": "O*NET 49-3031.00 任务条目",
          "href": "https://www.onetonline.org/link/details/49-3031.00",
          "note": "用于对照整车维修职责，不代表中国大陆准入。"
        },
        {
          "label": "O*NET 49-2096.00 任务条目",
          "href": "https://www.onetonline.org/link/details/49-2096.00",
          "note": "用于对照车载设备安装与诊断职责。"
        }
      ],
      "factSummaryHeading": "模拟工单摘录：",
      "taskA": {
        "title": "机务轨 · 交车确认单",
        "instruction": "写三行：已确认的整车状态、未解项与观察条件、本次能否交班及签字人。不得把未复现写成已排除。"
      },
      "taskB": {
        "title": "电装轨 · 安装与功能复核单",
        "instruction": "写设备匹配、附件与逐项结果哪些已知、哪些待查。标出两记录冲突，同两方责任人约纸面复核，不操作设备。"
      },
      "rubricTitle": "自查要点",
      "rubricHeading": "共用两项加所选一轨",
      "rubricPassRule": "共用两项与所选一轨全部做到，才算完成。",
      "rubricItems": [
        "共用一｜把已确认事实与待查项分开写，不把“未复现”当成“已排除”。",
        "共用二｜写明时间点，并指出两份记录的冲突在哪一句。",
        "机务轨｜给出交班结论、限制条件与签字人。",
        "电装轨｜给出适配结论、复核结果与归属判定的下一步。"
      ],
      "sampleAnswerALabel": "机务轨样答：",
      "sampleAnswerA": "07:20 警告和故障码已记，二十分钟未再现，原因仍开着。08:05 车队单写正常，设备单写通话中断；保留两原件。制动、转向无检查记录，模拟卡先挂起，由维修负责人补齐记录后核签。十四点排班列待确认。",
      "sampleAnswerBLabel": "电装轨样答：",
      "sampleAnswerB": "同型设备已更换，接口适配、供电与接地位置均无附件。08:05 两份记录分别写正常和通话中断，无逐项结果可核。先保留 07:20 与 08:05 时标及原记录，交设备主管索取接口记录和同刻度功能结果，再判应归哪个工作段。 另案 07:20 警告只在档案观察窗内未复现，不能作排除结论。请两个责任人对同一时刻的工单和随附结果做联合纸面复核。",
      "showPublicLinkNotes": true,
      "factSummary": "纸面设定。 车辆 12，营运公交，车龄 5 年。07:20 报发动机告警，故障码已记录，路试 20 分钟告警未复现。08:05 车载通话设备间歇中断，本周内第 3 次。上周更换过同型号通话设备，安装单记“接口异常，车辆侧或设备侧未判明”。当日 14:00 需出车。\n\n可核项。 告警时间、故障码、路试结果、设备型号与更换日期均有记录；制动与转向未拆检；中断时的整车电压无记录。\n\n两份模拟记录另有一处冲突：车队手写单标 08:05 电台正常，设备工单在同一时刻记中断，暂不能判为任一记录正确。纸面放行卡由维修负责人签，模拟设备主管复核安装归属。未附接口清单、供电测值或功能次表。"
    },
    "tools": {
      "title": "修车这行：先分清整车还是车载设备",
      "summary": "先想清楚你手里是哪份材料：一份招聘说明、一张工单，还是只有“想干修车这行”的模糊念头。四个入口各解决一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "手动选一个大车维修类职业和一个车载设备类职业，逐项看任务与工作环境。",
          "purposeHint": "两份招聘都写着“汽车维修”，却分不清谁判整车、谁管设备时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把面试要问的接口归属、签字权限和培训安排写成一页。",
          "purposeHint": "试做之后想追问单位的具体流程，但怕现场问漏。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意长期做哪类活动：动手拆装、查证原因，还是与人沟通协调。",
          "purposeHint": "还没定方向，只知道不想久坐办公室时先做这一项。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的班次压力、户外作业与重复拆装强度。",
          "purposeHint": "两个方向都不排斥，但想知道自己受不受得了早班和狭小空间作业。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "公交卡车机械师与柴油机专员",
          "href": "/zh/career/jobs/bus-and-truck-mechanics-and-diesel-engine-specialists"
        },
        {
          "label": "机动车电子设备安装维修工",
          "href": "/zh/career/jobs/electronic-equipment-installers-and-repairers-motor-vehicles"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "公交卡车机械师和机动车电子设备安装维修工怎么选？",
        "answer": "看你想对哪一种结果负责。愿意为整车状态、检验结论和能不能交班负责，选机务方向；更想对设备装得对不对、功能验没验完负责，选车载设备方向。两者都会碰车辆电路，但一个查整车系统，一个查后装设备与接口，用第一份交付物就能分辨。"
      },
      {
        "id": "cn-entry",
        "question": "在中国大陆入行，需要什么资格？",
        "answer": "两侧都没有与该职业一一对应的强制个人执业证书。机务方向要看单位是否具备相应维修经营备案、是否给车型与高压作业授权；车载设备方向主要看企业岗位培训与设备厂商培训。汽车维修工职业技能等级属水平评价，招聘公告常写“持证优先”，但持证不替代单位授权。"
      },
      {
        "id": "interface",
        "question": "车载设备的故障，怎么判断是车的问题还是设备的问题？",
        "answer": "先看有没有可对比的记录：设备侧要有时断时的整车电压与工况，整车侧要有同时段的供电与搭铁检查。两边数据能对上时间点，归属才有结论。缺数据时只能写“未判明”，并把联合测试条件写进工单，不能靠换件试错来定责任。"
      },
      {
        "id": "pay",
        "question": "两个职业的工资能直接比吗？",
        "answer": "不能。公开统计给的是行业口径：2025 年交通运输、仓储和邮政业非私营单位年平均 133,981 元、私营 73,133 元；居民服务、修理和其他服务业非私营 70,226 元、私营 52,059 元。两个行业不同，且都含行业内全部岗位。相减得到的是行业均值差，不是两岗工资差。要比就比同一城市、同一类型单位的实际发放结构。\n\n先按同城同级的保证带薪小时折算底薪，计件、返工、出勤与自购工具另列。定级看能否严谨定位故障或复核装配交付。若只接收工单或搬运器材，岗位成长应用另找有师傅复核的维修或装测记录。"
      },
      {
        "id": "automation",
        "question": "诊断软件和智能维保工具能替这两岗做哪些事？",
        "answer": "规则清楚、可复核的环节最容易被接手：读故障码、比对历史工单、按模板整理维修记录、提示保养到期、把设备复测结果画成记录。不能接手的是现场判断与责任：这辆车能不能交班、这条线束敢不敢动、归属未明时谁来签字。工具给的是线索和草稿，签字与放行仍由授权人员完成，也没有证据支持用某个比例描述替代程度。"
      },
      {
        "id": "switch",
        "question": "从整车维修转到车载设备，或反过来，哪些经验能带走？",
        "answer": "能带走的是共通的：看电路图、用万用表与诊断仪、按工单留记录、和客户或调度解释问题。带不走的是授权与专精：整车侧要重新学车型系统与检验要求，设备侧要重新学适配规则与厂商流程。转向前先用目标岗位的真实工单做一次纸面记录，看自己是否愿意长期写这类单子。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-repair",
        "title": "中国大陆维修经营、技能评价与作业安全",
        "links": [
          {
            "label": "机动车维修管理规定",
            "href": "https://xxgk.mot.gov.cn/jigou/fgs/202312/t20231204_3961931.html",
            "note": "维修经营备案、质量管理与维修记录要求。"
          },
          {
            "label": "汽车维修工国家职业技能标准",
            "href": "https://chinajob.mohrss.gov.cn/h5/c/2019-01-16/232769.shtml",
            "note": "技能等级设置与考核模块，属水平评价。"
          },
          {
            "label": "新能源车维修作业安全要求发布信息",
            "href": "https://www.samr.gov.cn/xw/sj/art/2026/art_034fe3a706604d9dbb1af89a7833b84d.html",
            "note": "高压系统作业安全规定，条款以标准正文为准。"
          },
          {
            "label": "汽车维修技术信息公开实施管理办法",
            "href": "https://xxgk.mot.gov.cn/jigou/ysfws/202006/t20200623_3315192.html",
            "note": "维修技术信息公开要求，影响独立维修方能否拿到资料。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计口径",
        "links": [
          {
            "label": "2025 年城镇单位年平均工资表（国家统计局）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "表 2 与表 5：交通运输业非私营 133,981 元、私营 73,133 元；居民服务修理业非私营 70,226 元、私营 52,059 元，均为行业口径。"
          },
          {
            "label": "国家统计局｜2025 年工资数据解读",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "统计范围与可比口径说明。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜49-3031.00 公交卡车机械师",
            "href": "https://www.onetonline.org/link/details/49-3031.00",
            "note": "美国职业任务条目，用于对照职责，不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜49-2096.00 车载电子设备安装维修",
            "href": "https://www.onetonline.org/link/details/49-2096.00",
            "note": "美国职业任务条目，用于对照设备安装与诊断职责。"
          },
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "美国工资调查入口，仅作方法参考，不能套用为中国大陆工资。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "bus-and-truck-mechanics-and-diesel-engine-specialists-vs-electronic-equipment-installers-and-repairers-motor-vehicles",
    "locale": "en",
    "title": "Bus and Truck Mechanics vs. Motor Vehicle Electronics Installers: Who Signs Off on a Two-Fault Vehicle?",
    "shortTitle": "Bus and Truck Mechanics vs. Motor Vehicle Electronics Installers",
    "description": "One revenue vehicle, two fault reports: the mechanic owns the vehicle-side condition and release check, while the electronics installer owns fit, installation and function verification. This comparison covers authority, records, entry paths and pay sourcing.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "When a vehicle reports two faults, the first job is deciding which fault belongs to the vehicle and which belongs to added equipment. The bus and truck mechanic works the work order, diagnoses the powerplant and vehicle systems, and prepares the release check, while the authorised shop lead signs it. The electronics installer verifies fit, installation and device function, and hands back an interface question when ownership is unclear. Neither side can release the vehicle alone while that question is open.",
      "roleA": {
        "badgeTitle": "Bus and truck mechanic",
        "riasecLabel": "Holland top 3 RCI",
        "aliases": "Postings may say diesel technician, fleet mechanic, or heavy-duty mechanic. A transit shop answers to dispatch; a dealership or independent shop answers to a service customer.",
        "keywords": "Work order, fault codes, aftertreatment, release check"
      },
      "roleB": {
        "badgeTitle": "Motor vehicle electronics installer",
        "riasecLabel": "Holland top 3 RCI",
        "aliases": "Postings may say mobile electronics installer, accessory technician, or 12-volt installer. Vehicle electrical repair and high-voltage work are adjacent categories with separate authorization.",
        "keywords": "Fitment check, installation order, function test, interface ownership"
      },
      "interviewBoundaryTitle": "Three questions to settle before you accept the job",
      "interviewBoundaryQuestions": [
        "When an add-on device fails intermittently, do I diagnose first or does the mechanic? Who can send the ticket back to the other side?",
        "Do I sign an installation order or a function verification sheet, and whose signature actually releases the vehicle?",
        "What authorization is required before I cut into factory harnesses or work near high-voltage components, and who checks the work?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RCI and RCI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One vehicle, two fault reports, one release decision",
      "summary": "Read the two repair lines as a single flow. The mechanic owns vehicle condition and the release check; the installer owns the added equipment and the interface. They converge at one question: does this vehicle go back into service today?",
      "ariaLabel": "How vehicle-side repair and add-on electronics work split and hand off on one revenue vehicle",
      "leftZoneTitle": "Mechanic side",
      "leftSteps": [
        {
          "title": "Take the ticket and reproduce",
          "detail": "Confirm unit, mileage and prior work, then try to reproduce the warning before teardown"
        },
        {
          "title": "Diagnose and repair",
          "detail": "Work powerplant, drivetrain, brake and aftertreatment faults, logging parts by revision"
        },
        {
          "title": "Inspect and hand off",
          "detail": "Run the applicable inspection, note open items and release conditions, and brief dispatch"
        }
      ],
      "centerZoneTitle": "The same vehicle work order",
      "upperBridge": {
        "title": "Equipment-side return",
        "line1": "Device function and install state",
        "line2": "Interface fault still unattributed"
      },
      "lowerBridge": {
        "title": "Vehicle-side handoff",
        "line1": "Trim, harness and connector locations",
        "line2": "Systems already ruled out"
      },
      "rightZoneTitle": "Installer side",
      "rightSteps": [
        {
          "title": "Verify fitment",
          "detail": "Match model year, trim and factory protocol, and decide whether an adapter is required"
        },
        {
          "title": "Install and connect",
          "detail": "Follow the installation order, log power, ground and routing points for later review"
        },
        {
          "title": "Test function",
          "detail": "Check each function in turn and record failed items with a retest condition"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences worth comparing before you pick a lane",
      "summary": "Golden Gate Transit lists bus mechanic and electronics technician as separate job classifications in its Bus Division. The mechanic description covers maintenance across fleet components and written verification of the work. The electronics description covers specific fare, sign, location and communications equipment. Ask which vehicle or equipment record you would own and which colleague reviews the other side. This staffing example comes from one employer and does not prove a national shop split.\n\nBoth roles touch vehicle wiring, but they touch different objects and answer to different people. The rows below compare authority, records, deliverables, setting, physical load, entry and friction. Postings cited here show that the split exists, not how common it is.",
      "roleAColumn": "Bus and truck mechanic",
      "roleBColumn": "Motor vehicle electronics installer",
      "expandButtonLabel": "Show 2 more: How entry is checked, Most underrated friction",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "authority",
          "dimension": "Who decides this time",
          "roleA": "The shop decides whether the unit is serviceable based on the inspection result. Brake or steering defects stop release.",
          "roleB": "The installer decides whether a device can be fitted as specified. Cutting factory wiring or working near high voltage moves the job to an authorized person.",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "What the record captures",
          "roleA": "Work order, fault codes and reproduction conditions, parts revision, inspection result and open items.",
          "roleB": "Model year, device and firmware version, power and ground points, and per-function test results.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What you hand over",
          "roleA": "A repair and inspection record that traces the release decision, plus a briefing for dispatch or the customer.",
          "roleB": "An installation order and a function sheet listing what passed and what still needs a retest.",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "Where and how fast",
          "roleA": "Shop bays, fleet yards and roadside calls, paced by the pull-out schedule.",
          "roleB": "Store bays and customer parking areas, with job length driven by trim removal and wire routing.",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "Physical and safety load",
          "roleA": "Lifting, parts handling and long standing hours, plus hot components and exhaust exposure.",
          "roleB": "Reaching into tight spaces and removing trim, with airbag, high-voltage and anti-theft precautions.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is checked",
          "roleA": "BLS describes a high school diploma plus on-the-job training as a common route, with some employers preferring postsecondary diesel coursework.",
          "roleB": "O*NET places the occupation in Job Zone Three, where vocational training or related experience can prepare you. Employers set their own training requirements.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Most underrated friction",
          "roleA": "An intermittent fault that will not reproduce still needs a yes-or-no answer before the next pull-out.",
          "roleB": "Vehicle versus device is often genuinely unclear, and return or rework cost lands on whoever guessed.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "An engine warning and a dropping radio call on the same bus",
      "summary": "Paper scenario: one transit bus logs two faults before the afternoon block. The work order and the installation order describe related symptoms and disagree on where the problem sits.",
      "triggerLabel": "Two records, two explanations: ",
      "triggerBody": "The work order reads: engine warning at 07:20, code stored, warning did not return on a 20-minute road test, power output normal. The installation order reads: radio drops calls intermittently, third time this week, same-model unit replaced last week, interface fault logged as vehicle side or device side, undetermined. Dispatch needs the bus at 14:00.",
      "triggerCaveat": "Vehicle, times and readings are paper constructs for practicing handoff order. They are not repair advice and do not describe any real shop's procedure.",
      "rows": [
        {
          "stage": "Confirm facts",
          "roleLabel": "Mechanic, vehicle side",
          "tone": "roleA",
          "verifiedFacts": "Warning time, stored code and road test result are logged; the replaced part revision is traceable; brakes and steering were not torn down.",
          "openGaps": "A warning that did not reproduce is not a cleared warning, and nothing yet links the dropped calls to vehicle power.",
          "actionAndApproval": "Record the warning as unreproduced and send the open fields to the shop lead. The mock release entry stays pending."
        },
        {
          "stage": "Attribute the fault",
          "roleLabel": "Installer, equipment side",
          "tone": "roleB",
          "verifiedFacts": "Device model and installation date are documented. At 08:05 the fleet note says normal and the equipment ticket records a dropped call. The file lacks interface, power and ground details and itemized verification.",
          "openGaps": "The supply condition at the time of the dropped call and the itemized verification records are missing.",
          "actionAndApproval": "Record the fault ownership as undetermined. Route the equipment record and missing entries to the installation supervisor."
        },
        {
          "stage": "Joint decision",
          "roleLabel": "Fleet lead, simulated",
          "tone": "roleA",
          "verifiedFacts": "For the same bus at 08:05, the fleet sheet records normal radio function and the equipment ticket records a dropped call. Keep the 07:20 engine warning separate.",
          "openGaps": "The record does not include a supply reading at the time of failure or a signed release.",
          "actionAndApproval": "Keep each track’s entry and missing source in the vehicle file. Record that release is pending. The mock file provides no scheduling decision."
        }
      ],
      "recoveryAcceptanceTitle": "When the release record can be updated",
      "recoveryAcceptanceCriteria": "Reconcile the recorded times and document outstanding findings in their assigned columns. Only the shop lead can sign the mock release record. Missing verification keeps the status open.",
      "defenseLayerNote": "The two faults can affect each other, but the accountability does not merge. Who judges the vehicle, who may alter a harness, and who signs release are recorded against separate authorizations."
    },
    "payAndCerts": {
      "title": "Pay and credentials: same survey, different occupational scope",
      "summary": "Both figures come from the May 2025 OEWS national estimates, so the market, period and unit match. What differs sharply is the work itself and the size of each occupation.",
      "salaryHeading": "What a median can and cannot tell you",
      "salaryBody": "OEWS puts the median annual wage for bus and truck mechanics and diesel engine specialists at $61,770, with the middle half between $50,540 at the 25th percentile and $75,470 at the 75th. The 10th percentile is $44,530 and the 90th is $88,740, across 289,960 wage and salary jobs.\n\nThe same release puts motor vehicle electronic equipment installers and repairers at a $48,420 median, with $35,590 at the 10th percentile and $70,170 at the 90th, across 8,550 estimated wage and salary jobs. Both are national estimates for wage and salary workers; neither is a starting rate, and neither includes self-employed installers. The annual 25th and 75th percentiles for Electronic Equipment Installers and Repairers, Motor Vehicles are $43,310 and $58,500, respectively.\n\nThe gap is real but it is not a career verdict. Check shift coverage, inspection responsibility and commercial-vehicle scope on fleet offers. Check base hourly pay, any piece rate and sales incentives on accessory installation offers. Ask for the pay structure rather than the headline: base rate, shift differential, overtime rule, and how rework is charged back. BLS also projects the two occupations in opposite directions over 2025–2035, with about 24,400 annual openings for mechanics against 400 for installers, which changes how much choice you will have in each market.",
      "certs": [
        {
          "name": "ASE truck and MECP installation credentials",
          "officialScope": "ASE offers a Medium/Heavy Truck series for vehicle service. MECP offers optional credentials for mobile electronics installation.",
          "workplaceBoundary": "These programs cover different skills. Inspection authority and permission to release a repaired vehicle are determined separately.",
          "verificationTips": "Identify whether the posting asks for ASE tests, a level of MECP certification, or both. Confirm which documented tasks the shop will assign.",
          "officialLinks": [
            {
              "label": "ASE certification test series",
              "href": "https://ase.com/tests/ase-certification-test-series/",
              "note": "Test areas and recertification rules."
            },
            {
              "label": "MECP installation certification",
              "href": "https://mecp.com/professionals/get-certified/",
              "note": "See the available mobile electronics installer credentials and exam paths."
            }
          ]
        },
        {
          "name": "EPA Section 609 refrigerant handling",
          "officialScope": "EPA requires technicians who service motor vehicle air-conditioning systems to complete Section 609 training and certification.",
          "workplaceBoundary": "The requirement attaches to the air-conditioning task, not to the job title. A mechanic who never opens an A/C system has no reason to hold it.",
          "verificationTips": "Ask whether the bay handles A/C work and whether the shop provides the training or expects it before hire.",
          "officialLinks": [
            {
              "label": "EPA Section 609 programs",
              "href": "https://www.epa.gov/mvac/section-609-technician-training-and-certification-programs",
              "note": "Training and certification program requirements."
            }
          ]
        },
        {
          "name": "Road-test licensing and state inspection authority",
          "officialScope": "FMCSA sets CDL classes. Pennsylvania offers a separate state safety inspection program for applicable vehicles and facilities.",
          "workplaceBoundary": "Check the vehicle and jurisdiction for road driving. The inspector and facility are separately governed by the state inspection program.",
          "verificationTips": "Ask who performs road tests and who signs inspections, then verify both authorities with the relevant agencies.",
          "officialLinks": [
            {
              "label": "FMCSA commercial driver licensing",
              "href": "https://www.fmcsa.dot.gov/cdl",
              "note": "Federal CDL framework; state issuance rules apply."
            },
            {
              "label": "Pennsylvania safety inspection program",
              "href": "https://www.pa.gov/agencies/dmv/vehicle-services/inspection-and-safety-requirements/safety-inspection-program",
              "note": "Example of a state-level inspection authorization."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Three questions before you discuss pay",
      "interviewChecklistQuestions": [
        {
          "label": "Pay structure",
          "question": "Is pay hourly, flag-rate or salary, and what counts toward the flag? How is rework handled?"
        },
        {
          "label": "Coverage",
          "question": "Does the schedule include nights, weekends or roadside calls, and what differential applies?"
        },
        {
          "label": "Scope",
          "question": "Will I be authorized to sign release or inspection results, or does a lead sign every ticket?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: what you want to learn, what you can live with",
      "summary": "Skills and conditions are separate decisions. Wanting responsibility for a vehicle does not oblige you to accept unpaid standby, and liking installation work does not oblige you to accept rushed trim jobs.",
      "skillsHeading": "Skills worth building",
      "skillsOptions": [
        {
          "id": "reproduce",
          "track": "roleA",
          "label": "Turn an intermittent fault into a repeatable finding",
          "summary": "You would rather control the conditions and record them than swap parts until the light stays off.",
          "interviewQuestions": [
            "When a warning will not reproduce, how long can the unit stay in the bay, and who talks to dispatch?"
          ]
        },
        {
          "id": "release-writing",
          "track": "roleA",
          "label": "Write a release note someone can act on",
          "summary": "You are willing to state open items and restrictions so the next shift knows what the vehicle may do.",
          "interviewQuestions": [
            "Is the release note paper or in the fleet system, and can open items travel with the vehicle?"
          ]
        },
        {
          "id": "fitment",
          "track": "roleB",
          "label": "Check fitment before the trim comes off",
          "summary": "You would spend the time on model year, trim and protocol so the install does not fail at the end.",
          "interviewQuestions": [
            "Who supplies fitment data, and what is the process when the data is missing?"
          ]
        },
        {
          "id": "function-sheet",
          "track": "roleB",
          "label": "Verify each function, not just the obvious one",
          "summary": "You are willing to test every listed function and note the failures with a retest condition.",
          "interviewQuestions": [
            "How many items are on the function sheet, and must all pass before the customer signs?"
          ]
        }
      ],
      "conditionsHeading": "Conditions I can accept",
      "conditionsOptions": [
        {
          "id": "schedule-pressure",
          "track": "roleA",
          "label": "Work paced by the pull-out board",
          "summary": "You can handle a morning rush of defects and still hold the line on an inspection result.",
          "interviewQuestions": [
            "How many units are typically waiting before the morning block, and is inspection time protected?"
          ]
        },
        {
          "id": "roadside",
          "track": "roleA",
          "label": "Roadside and field calls",
          "summary": "You accept outdoor, nighttime and on-call work, and you carry your own tools and PPE.",
          "interviewQuestions": [
            "How is the roadside rotation scheduled, and what call pay or vehicle is provided?"
          ]
        },
        {
          "id": "tight-spaces",
          "track": "roleB",
          "label": "Long stretches of trim and wiring work",
          "summary": "You accept reaching, lifting and repeated interior removal as the normal shape of the day.",
          "interviewQuestions": [
            "How many vehicles per day, and are trim tools and a dedicated bay provided?"
          ]
        },
        {
          "id": "explain-limits",
          "track": "roleB",
          "label": "Telling a customer the device will not do what they want",
          "summary": "You are willing to explain partial compatibility and absorb the pushback that follows.",
          "interviewQuestions": [
            "When a customer insists on an incompatible device, who makes the final call?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Walk me through the last comeback: who attributed the fault, where was it written down, and who signed the release?"
      ],
      "crossTrackNote": "The columns work across both jobs too. Use a real work order, a comeback record and the shop's authorization list to test whether a specific opening fits both your skills and your conditions.",
      "offlinePrintHint": "Print the page, mark skills and conditions with two different symbols, and copy the employer's authorization scope beside each mark."
    },
    "desktopExercise": {
      "sectionTitle": "A 5-minute paper exercise: two faults, two records",
      "summary": "Complete this on paper with no equipment. List verified facts first, then write each record, then state one release opinion with a signature.",
      "publicLinksHeading": "Sources you can check: ",
      "publicLinks": [
        {
          "label": "BLS diesel technicians overview",
          "href": "https://www.bls.gov/ooh/installation-maintenance-and-repair/diesel-service-technicians-and-mechanics.htm",
          "note": "Duties, work environment and preparation for the mechanic side."
        },
        {
          "label": "O*NET 49-3031.00",
          "href": "https://www.onetonline.org/link/details/49-3031.00",
          "note": "Task statements for the vehicle side."
        },
        {
          "label": "O*NET 49-2096.00",
          "href": "https://www.onetonline.org/link/details/49-2096.00",
          "note": "Task statements for the equipment side."
        }
      ],
      "factSummaryHeading": "Simulated work order excerpt: ",
      "taskA": {
        "title": "Vehicle track: release note",
        "instruction": "Write three lines: confirmed vehicle condition, open items with observation conditions, and whether the bus can go out plus who signs. Do not describe an unreproduced fault as cleared."
      },
      "taskB": {
        "title": "Equipment track: install and function sheet",
        "instruction": "Describe fitment and the available or missing records. Name the conflict and the leads who should review the two files together. Use paper only."
      },
      "rubricTitle": "Self-check",
      "rubricHeading": "Two shared items plus one track",
      "rubricPassRule": "Both shared items and every item in your chosen track must be met.",
      "rubricItems": [
        "Shared one: separate verified facts from open questions, and never treat unreproduced as cleared.",
        "Shared two: put times on events and name the sentence where the two records conflict.",
        "Vehicle track: state the release decision, the restriction and the signer.",
        "Equipment track: state fitment, test results and the next step for attributing the fault."
      ],
      "sampleAnswerALabel": "Vehicle track sample: ",
      "sampleAnswerA": "The 07:20 warning and stored code are documented. No recurrence in twenty minutes leaves the cause open. At 08:05 the fleet sheet says normal and the equipment ticket notes a drop. Neither resolves the discrepancy. Brake and steering checks are not recorded. Keep mock release pending for the shop lead. Do not assign the 14:00 service while that document is open.",
      "sampleAnswerBLabel": "Equipment track sample: ",
      "sampleAnswerB": "The replacement model matches the order. Interface fit, power, ground and the per-function log are undocumented. Keep the 07:20 warning separate from the 08:05 discrepancy: one file says normal, the other records a dropped call. Ask the equipment supervisor to obtain the installation and function records from the same observation. Segment ownership remains pending. The separate 07:20 warning did not recur in the logged observation window; its cause is still unresolved. Send both files with matched timestamps for joint review by the two leads.",
      "showPublicLinkNotes": true,
      "factSummary": "Paper construct. Unit 12, transit bus, five years in service. 07:20 engine warning, code stored, no recurrence on a 20-minute road test. 08:05 radio drops calls, third occurrence this week. Same-model radio replaced last week; installation order notes an interface fault that is either vehicle side or device side. Dispatch needs the bus at 14:00.\n\nVerifiable items. Warning time, stored code, road test result, device model and replacement date are all documented. Brakes and steering were not inspected. No system voltage was recorded when the calls dropped.\n\nThe mock fleet sheet calls the radio normal at 08:05; the equipment ticket lists a drop at the same time. Neither supersedes the other. The shop lead signs the mock release card. The equipment supervisor reviews the installation assignment. Interface details, supply readings and a per-function log are not attached."
    },
    "tools": {
      "title": "Start from the step where you are stuck",
      "summary": "Decide what you are actually holding: a job posting, a work order, or only a vague interest in working on vehicles. Each entry solves one of those.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Two-career comparison board",
          "description": "Pick one heavy-vehicle trade and one automotive electronics trade, then compare duties and work context side by side.",
          "purposeHint": "Two postings both say automotive and you cannot tell who owns the vehicle versus the device.",
          "ctaLabel": "Compare two roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action sheet",
          "tone": "accent",
          "title": "Exploration worksheet",
          "description": "Capture the authorization, sign-off and training questions you want answered before an interview.",
          "purposeHint": "The exercise raised questions you are likely to forget on the day.",
          "ctaLabel": "Open worksheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Holland interest inventory",
          "description": "See whether you prefer hands-on troubleshooting, analysis, or coordinating with other people.",
          "purposeHint": "You have no direction yet beyond not wanting a desk job.",
          "ctaLabel": "See interest profile",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "FermatMind career planning test",
          "description": "Sort out how much schedule pressure, outdoor work and repetitive disassembly you can tolerate.",
          "purposeHint": "Both lanes appeal to you, but you are unsure about early shifts or cramped work.",
          "ctaLabel": "Check work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual profiles",
      "profileLinks": [
        {
          "label": "Bus and truck mechanics",
          "href": "/en/career/jobs/bus-and-truck-mechanics-and-diesel-engine-specialists"
        },
        {
          "label": "Motor vehicle electronics installers",
          "href": "/en/career/jobs/electronic-equipment-installers-and-repairers-motor-vehicles"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between these two trades?",
        "answer": "Choose the outcome you want to own. The mechanic owns whether a vehicle is safe and serviceable and signs the release check. The installer owns whether a device fits, is installed correctly and passes its functions. Both read wiring diagrams, but one is accountable for the whole vehicle and the other for the added equipment and its interface."
      },
      {
        "id": "electrical",
        "question": "Do both jobs work on vehicle electrical systems?",
        "answer": "They can, on different objects. The mechanic diagnoses electrical faults inside vehicle systems, including charging, starting and chassis circuits. The installer works on added equipment and the connection points where that equipment meets the vehicle. The overlap is exactly the interface, which is why attribution has to be written down rather than assumed."
      },
      {
        "id": "entry",
        "question": "What does entry look like in the United States?",
        "answer": "For diesel work, BLS describes a high school diploma plus on-the-job training as a common path, with some employers preferring postsecondary diesel programs. O*NET places motor vehicle electronics installation in Job Zone Three, where vocational training or related experience can prepare you. In both cases the employer's own training and authorization decide what you may do unsupervised."
      },
      {
        "id": "pay",
        "question": "Can I compare the two salaries directly?",
        "answer": "You can compare them as occupational medians from the same survey. OEWS for May 2025 reports $61,770 for bus and truck mechanics and $48,420 for motor vehicle electronics installers, both national estimates for wage and salary workers. What you cannot do is assume your offer will sit at either median: fleet shift premiums, flag-rate bay work and rework policy move actual pay well away from the published figure.\n\nCompare guaranteed paid hours at the same location and grade. Add flat-rate or installation-job bonuses only if their terms apply, then list tools and unpaid redo time. Grading evidence includes a documented diagnosis or verified installation handoff. A job that only opens work orders gives little practice in either."
      },
      {
        "id": "outlook",
        "question": "Is one of these jobs disappearing?",
        "answer": "The published projections diverge. BLS projects the mechanic occupation at about 3.6 percent growth over 2025-2035 with roughly 24,400 annual openings, and the electronics installer occupation at about 14.5 percent decline with roughly 400 annual openings. Smaller occupations swing more on small absolute changes, so treat the installer figure as a warning to check local demand rather than a forecast about your own job."
      },
      {
        "id": "automation",
        "question": "What can diagnostic software and AI tools actually take over?",
        "answer": "Tools are strongest where rules are explicit and output is checkable: reading fault codes, matching a symptom to prior tickets, drafting a repair note, flagging maintenance intervals, logging repeated function-test results. They do not take over the accountable judgement: whether this bus leaves the yard, whether a harness may be cut, who signs when ownership is unresolved. A tool produces a draft; an authorized person still signs."
      }
    ],
    "sourceGroups": [
      {
        "id": "same-market-career-or-employer-originals",
        "title": "Two fleet roles at one California transit employer",
        "links": [
          {
            "label": "Golden Gate Transit bus mechanic",
            "href": "https://www.goldengate.org/assets/1/6/bus-mechanic-job-description2.pdf",
            "note": "Class specification covers fleet components, inspection, maintenance and written record verification."
          },
          {
            "label": "Golden Gate Transit electronics technician",
            "href": "https://www.goldengate.org/assets/1/6/mechanic-electronic-technician-job-description2.pdf",
            "note": "Separate classification covers on-board fare, signs, GPS and communications equipment."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection sources",
        "links": [
          {
            "label": "BLS OEWS data tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates used for both occupations, covering wage and salary workers."
          },
          {
            "label": "BLS occupational projections table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025-2035 employment and openings projections."
          },
          {
            "label": "BLS OEWS percentile methods",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "How percentile wages are defined; medians are not starting pay."
          },
          {
            "label": "O*NET table: Electronic Equipment Installers and Repairers, Motor Vehicles (49-2096.00)",
            "href": "https://www.onetonline.org/link/localwages/49-2096.00",
            "note": "United States annual wage row for Electronic Equipment Installers and Repairers, Motor Vehicles, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "occupation",
        "title": "Occupational profiles",
        "links": [
          {
            "label": "BLS diesel service technicians and mechanics",
            "href": "https://www.bls.gov/ooh/installation-maintenance-and-repair/diesel-service-technicians-and-mechanics.htm",
            "note": "Duties, work environment, preparation and pay tabs."
          },
          {
            "label": "O*NET 49-3031.00",
            "href": "https://www.onetonline.org/link/details/49-3031.00",
            "note": "Task statements for bus and truck mechanics."
          },
          {
            "label": "O*NET 49-2096.00",
            "href": "https://www.onetonline.org/link/details/49-2096.00",
            "note": "Task statements for motor vehicle electronic equipment installers and repairers."
          }
        ]
      },
      {
        "id": "credentials",
        "title": "Credential and compliance sources",
        "links": [
          {
            "label": "ASE certification test series",
            "href": "https://ase.com/tests/ase-certification-test-series/",
            "note": "Voluntary certification areas, including medium and heavy truck."
          },
          {
            "label": "EPA Section 609 programs",
            "href": "https://www.epa.gov/mvac/section-609-technician-training-and-certification-programs",
            "note": "Refrigerant handling certification tied to A/C service."
          },
          {
            "label": "FMCSA vehicle maintenance records",
            "href": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-396/section-396.3",
            "note": "Record-keeping requirements for regulated commercial vehicles."
          }
        ]
      }
    ]
  },
  {
    "pairId": "bus-and-truck-mechanics-and-diesel-engine-specialists-vs-electronic-equipment-installers-and-repairers-motor-vehicles",
    "locale": "zh-TW",
    "title": "大客車與大貨車維修技師 vs 汽車電裝技師：一輛車兩張報修單，誰簽交車",
    "shortTitle": "大客車與大貨車維修技師 vs 汽車電裝技師",
    "description": "同一輛營運車，一邊要交代底盤與動力狀態、能不能排班，一邊要交代車機的適配、安裝與功能複核。本文比較兩者的決定權、紀錄對象、入行條件與薪資資料的可比範圍。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一輛車同時出現底盤異音和車機斷訊，得先分清哪一項屬於車輛、哪一項屬於後裝設備。維修技師按工單查動力與底盤，判斷這輛車今天能不能排班；電裝技師按適配與安裝紀錄核設備本身和接線。前者對車輛狀態與交車結論負責，後者對設備功能與安裝品質負責，來源還沒判定前，兩邊都不該各自放車。",
      "roleA": {
        "badgeTitle": "大客車與大貨車維修技師",
        "riasecLabel": "何倫 前三維 RCI",
        "aliases": "職缺常寫「大車維修技師」「柴油引擎技師」「車隊保修人員」。客運車隊的保修要對調度與排班，代理商保修廠則對車主交車。",
        "keywords": "工單、故障碼、排氣後處理、交車確認"
      },
      "roleB": {
        "badgeTitle": "汽車電裝安裝與維修技師",
        "riasecLabel": "何倫 前三維 RCI",
        "aliases": "職缺常寫「車機安裝技師」「汽車音響安裝」「電裝改裝」。整車電系與電動車高壓系統屬相鄰但不同的授權範圍，不能直接互相支援。",
        "keywords": "車型適配、安裝單、功能複核、接線歸屬"
      },
      "interviewBoundaryTitle": "面談先問三件事：接線歸誰、誰簽交車、交哪張單",
      "interviewBoundaryQuestions": [
        "後裝車機出現間歇故障時，是我先判定還是維修技師先判定？誰可以把單子退回對方？",
        "我簽的是安裝單還是功能複核單？交車放行由誰簽，我的簽名在流程裡算哪一關？",
        "需要拆動原車線組或靠近高壓部件時，公司要求什麼授權，誰在旁邊複核？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RCI 與 RCI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一輛車兩張報修單，從接單走到放行",
      "summary": "把同一輛營運車的兩次報修併成一條流程：技師管車輛狀態與交車，電裝技師管後裝車機與接線，兩條線在「今天能不能排班」這個點上合流。",
      "ariaLabel": "營運車輛整車保修與車機電裝作業的分工與交接",
      "leftZoneTitle": "維修技師這一側",
      "leftSteps": [
        {
          "title": "接單與重現",
          "detail": "核對車號、里程、前次保修與報修描述，先重現異音再拆檢"
        },
        {
          "title": "判定與修護",
          "detail": "查動力、傳動、煞車與排氣後處理，按零件批號記錄更換與調整"
        },
        {
          "title": "檢驗與交車",
          "detail": "完成適用檢驗，寫明未解項與觀察條件，向調度說明可用範圍"
        }
      ],
      "centerZoneTitle": "同一張車輛工單",
      "upperBridge": {
        "title": "回交複核結果",
        "line1": "車機功能與安裝狀態",
        "line2": "接線異常歸屬與待查項"
      },
      "lowerBridge": {
        "title": "交接車資訊",
        "line1": "車型、線組與接頭位置",
        "line2": "車輛側已排除的項目"
      },
      "rightZoneTitle": "電裝技師這一側",
      "rightSteps": [
        {
          "title": "核適配",
          "detail": "對車型年式、配備與原車通訊協定，確認能不能裝、要不要轉接"
        },
        {
          "title": "安裝與接線",
          "detail": "依安裝單施工，記錄取電、搭鐵與走線位置，留下可回查的標註"
        },
        {
          "title": "功能複核",
          "detail": "逐項驗通話、導航、影音與警示連動，寫明未通過項與複測條件"
        }
      ]
    },
    "matrix": {
      "title": "選方向之前，先把兩條線的差別攤開",
      "summary": "兩者都會碰到車上的電，但碰的是不同對象。下表按決定權、紀錄、交付、場所、負荷、入行與摩擦七項對照；文中提到的職缺只證明這種分工存在，不代表行業比例。",
      "roleAColumn": "大客車與大貨車維修技師",
      "roleBColumn": "汽車電裝技師",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "這一次誰決定",
          "roleA": "車輛能不能交、能不能排班，由保修端依檢驗結果判定；煞車、轉向等安全項未達標就不能放車。",
          "roleB": "設備裝不裝、怎麼裝，由安裝端依適配結論決定；要動原車線組或靠近高壓部件時，得轉給有授權的人。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "紀錄的核心對象",
          "roleA": "工單、故障碼與重現條件、更換件批號、檢驗結論與未解項。",
          "roleB": "車型年式、設備型號與韌體、取電與搭鐵位置、逐項功能複核結果。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物長什麼樣",
          "roleA": "一份能追溯到這次判定的保修與檢驗紀錄，外加給調度或車主的交車說明。",
          "roleB": "一張安裝單加一張功能複核單，車主拿到的是哪些功能已驗、哪些還要複測。",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "在哪裡做、節奏如何",
          "roleA": "多在保修廠或車隊場地，也有路邊與到場服務；節奏被班表和運能壓著。",
          "roleB": "多在門市工位或車主停車處，單車工時取決於拆裝難度與走線。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與安全限制",
          "roleA": "頂車、搬件、長時間站立，還要面對高溫部件與廢氣環境。",
          "roleB": "在狹小空間彎腰作業、反覆拆內裝，要注意氣囊、高壓與防盜系統誤觸。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼核",
          "roleA": "看公司要求的車型授權與在職訓練；登記與作業安全要求應向地方主管機關與招募公告核對，本頁未取得具名法規。",
          "roleB": "看公司在職訓練與設備廠商訓練；本頁封存資料未列臺灣對應的單一強制證照，實際條件依招募公告。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "異音時有時無、重現不了，還是得在排班前給調度一個明確答案。",
          "roleB": "問題在車輛還是設備常說不清，退貨與返工責任容易在兩邊推。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "底盤異音和車機斷訊同時報上來，先放車還是先查歸屬",
      "summary": "紙面情境：一輛客運車輛上午出現兩筆報修，保修端與電裝端各持一份紀錄，兩份紀錄對同一現象的歸屬判定不一致。",
      "triggerLabel": "兩份紀錄對不上：",
      "triggerBody": "工單寫「07:20 反映底盤異音，路試 20 分鐘未重現，動力輸出正常」；安裝單寫「08:05 車機通話間歇中斷，上週更換同型號主機，接線異常標為車輛側或設備側未判定」。調度要求當天 14:00 出車。",
      "triggerCaveat": "車號、時間與數值皆為紙面設定，只用來練習交接順序，不構成修護建議，也不代表任何保修廠的實際流程。",
      "rows": [
        {
          "stage": "先核事實",
          "roleLabel": "維修技師（車輛側）",
          "tone": "roleA",
          "verifiedFacts": "異音發生時間、故障碼與路試結果都有紀錄；更換件批號可追；煞車與轉向未拆檢。",
          "openGaps": "異音未重現，不能當成已排除；通話中斷與車輛供電是否有關，現有紀錄無法判定。",
          "actionAndApproval": "紀錄「未重現、待複核」。紙上放車欄保留待簽，交保修主管審查。"
        },
        {
          "stage": "核歸屬",
          "roleLabel": "電裝技師（設備側）",
          "tone": "roleB",
          "verifiedFacts": "主機型號與安裝日期可查。八點零五分，車隊單寫正常，設備工單記通話中斷。未附介面、供電及搭鐵紀錄，也無逐項複核。",
          "openGaps": "中斷當下的系統電壓、逐項複核與故障歸屬仍待查。",
          "actionAndApproval": "把「歸屬未判定」寫進複核單，將時間和待補紀錄交電裝端主管。"
        },
        {
          "stage": "合併決定",
          "roleLabel": "車隊負責人（模擬）",
          "tone": "roleA",
          "verifiedFacts": "同一輛車八點零五分的兩份紀錄，一份寫車機通話正常，另一份寫通話中斷。七點二十分的底盤異音另外記。",
          "openGaps": "沒有中斷當下的電壓紀錄及書面放車簽核。",
          "actionAndApproval": "將兩份紀錄對照，保留各自缺漏。放車欄待權責人簽核，題面沒有排班結果。"
        }
      ],
      "recoveryAcceptanceTitle": "紙本放車紀錄何時可更新",
      "recoveryAcceptanceCriteria": "對齊兩份紀錄的時間，將待補材料與複核意見逐項填寫，再由保修主管簽核。證據不齊時，模擬紀錄保持「待查」。",
      "defenseLayerNote": "同一輛車的兩筆故障可能互相影響，但責任不能合併：誰判車輛、誰能動線組、誰簽放行，按授權分開記錄。"
    },
    "payAndCerts": {
      "title": "薪資與資格：先分清楚職類資料和單一職缺",
      "summary": "勞動部職類別薪資調查公布到職類層級，本頁沒有取得這兩個職稱的單獨數字；美國資料只作境外參考。能談的是你的職缺條件，不是兩個職稱的平均數。",
      "salaryHeading": "職類平均能說明什麼，不能說明什麼",
      "salaryBody": "勞動部 114 年職類別薪資調查以工業及服務業全時受僱員工為範圍，公布到職類層級，且不含政府機關、小學以上各級學校與自營作業者。汽車保修與車機電裝在該調查中並未單獨成列，因此本頁不引用任何「本職稱平均月薪」，也不把不同職類的數字相減當成兩者的差距。\n\n境外參考可用美國 BLS 2025 年 5 月 OEWS 全國資料：大客車與大貨車維修技師年薪中位數 61,770 美元（第 10 分位 44,530、第 90 分位 88,740），汽車電子設備安裝維修 48,420 美元（低標 35,590、高標 70,170）。兩者市場、統計期、幣別與口徑一致，可以並列閱讀，但不能換算成臺灣的月薪。\n\n在臺灣看實際聘書，分開列固定月薪與有條件給付。車隊保修可核值班、夜間出勤和檢驗責任是否給加給；代理商保修廠可核產值獎金是否以工時、零件或其他項目計算。車機安裝若採計件，確認每車工時、返工是否計件、忙季加班和保證工資。把各項有書面依據的給付換算到相同月份與工時。",
      "certs": [
        {
          "name": "整車保修：證照與授權查核要點",
          "officialScope": "本頁封存的臺灣資料未列整車維修技師的單一強制執業證照；事業單位的登記與作業安全要求須向主管機關核對，本頁不代為認定。",
          "workplaceBoundary": "個別職缺可能要求廠牌訓練證明或技能證明，這屬雇主條件，不是法定門檻；能不能獨立交車仍由公司授權決定。",
          "verificationTips": "面談時直接問：哪一類工單我可以自己簽、哪些要師傅在旁、交車單由誰核。"
        },
        {
          "name": "車機電裝：證照與授權查核要點",
          "officialScope": "本頁封存資料未列車機安裝的單一強制證照；設備廠商訓練與門市在職訓練是常見的能力來源。",
          "workplaceBoundary": "動到原車線組、氣囊或高壓系統時，需要另取得公司授權；廠商訓練證明不等於可以獨立改裝任何車型。",
          "verificationTips": "問清楚高壓與氣囊周邊作業的分工名單，以及改線前要誰同意。"
        }
      ],
      "interviewChecklistTitle": "談薪水之前先問三件事",
      "interviewChecklistQuestions": [
        {
          "label": "僱用型態",
          "question": "這個職缺是車隊自聘、代理商派駐還是派遣？合約期多長，試用期怎麼算？"
        },
        {
          "label": "獎金計算方式",
          "question": "獎金按工時、產值還是台數計算？返工與客訴會不會扣減，扣多少？"
        },
        {
          "label": "授權範圍",
          "question": "我可以獨立簽哪一類工單？檢驗結論與高壓作業是否需要他人複核？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄清單：想練什麼、能接受什麼",
      "summary": "技能與工作條件分開勾。願意對車輛狀態負責的人，也要確認公司給不給檢驗時間；喜歡裝車機的人，不必接受長期在狹小空間趕工。",
      "skillsHeading": "我想練的技能",
      "skillsOptions": [
        {
          "id": "reproduce",
          "track": "roleA",
          "label": "把時有時無的異音查成可重現的結論",
          "summary": "願意控制條件重現故障、記錄當下車況，而不是靠換件試誤。",
          "interviewQuestions": [
            "遇到重現不了的異音，公司容許留車觀察多久？誰跟調度溝通？"
          ]
        },
        {
          "id": "handover",
          "track": "roleA",
          "label": "寫一份調度看得懂的交車說明",
          "summary": "願意把未解項、觀察條件與使用限制寫清楚，讓下一班知道這輛車能做什麼。",
          "interviewQuestions": [
            "交車紀錄是紙本還是系統？未解項會不會被要求先放車？"
          ]
        },
        {
          "id": "fitment",
          "track": "roleB",
          "label": "動手前先核車型與通訊協定",
          "summary": "願意花時間對年式、配備與原車協定，避免裝完才發現不相容。",
          "interviewQuestions": [
            "適配資料由誰提供？資料缺漏時按什麼流程確認？"
          ]
        },
        {
          "id": "function-log",
          "track": "roleB",
          "label": "把功能複核寫成逐項清單",
          "summary": "願意一項一項驗完再交車，未通過的寫明原因與複測條件。",
          "interviewQuestions": [
            "複核單有幾項？車主簽收前是否必須全部通過？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "schedule",
          "track": "roleA",
          "label": "被班表追著跑的節奏",
          "summary": "能接受早班出車前集中處理故障，也要在運能吃緊時守住檢驗結論。",
          "interviewQuestions": [
            "早班前最多同時壓幾輛車？檢驗時間是固定的還是要自己爭取？"
          ]
        },
        {
          "id": "roadside",
          "track": "roleA",
          "label": "路邊與到場服務",
          "summary": "能接受戶外、夜間與臨時出勤，工具與防護要自己備齊。",
          "interviewQuestions": [
            "路邊救援怎麼排班？出勤有沒有加給與交通安排？"
          ]
        },
        {
          "id": "bench",
          "track": "roleB",
          "label": "長時間拆裝與走線",
          "summary": "能接受彎腰、托舉與反覆拆內裝，動作重複度高。",
          "interviewQuestions": [
            "一天平均裝幾輛車？拆內裝有沒有專用工具與固定工位？"
          ]
        },
        {
          "id": "explain",
          "track": "roleB",
          "label": "向車主說明相容性限制",
          "summary": "能接受把「裝不了」「只能部分實現」講清楚，並承受說明後的退單壓力。",
          "interviewQuestions": [
            "車主堅持要裝不相容的設備時，誰做最後決定？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一輛返修車為例：誰判定歸屬、紀錄寫在哪、最後誰簽放行？"
      ],
      "crossTrackNote": "兩欄分屬不同職缺也有用。用保修廠或門市的真實工單、返修紀錄與授權表，判斷這個職缺是否同時符合你的技能興趣與工作條件。",
      "offlinePrintHint": "列印後用兩種記號分別勾技能與條件，再把公司給的授權範圍抄在旁邊。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上試做：兩筆故障、兩份紀錄",
      "summary": "全程紙上完成，不需要任何設備。先列事實，再分別寫兩份紀錄，最後寫一句放行意見並簽名。",
      "publicLinksHeading": "可以查的公開原件：",
      "publicLinks": [
        {
          "label": "勞動部 114 年職類別薪資調查",
          "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
          "note": "職類層級薪資資料，可對照職缺所屬職類。"
        },
        {
          "label": "O*NET 49-3031.00 任務條目",
          "href": "https://www.onetonline.org/link/details/49-3031.00",
          "note": "用於對照整車保修職責，不代表臺灣准入條件。"
        },
        {
          "label": "O*NET 49-2096.00 任務條目",
          "href": "https://www.onetonline.org/link/details/49-2096.00",
          "note": "用於對照車機安裝與診斷職責。"
        }
      ],
      "factSummaryHeading": "模擬工單摘錄：",
      "taskA": {
        "title": "保修軌 · 交車確認單",
        "instruction": "寫三行：已確認的車況、未解項與觀察條件、這次能不能交車及簽核人。不得把未重現寫成已排除。"
      },
      "taskB": {
        "title": "電裝軌 · 安裝與功能複核單",
        "instruction": "寫設備型號、附件及個別功能結果有哪些已知待查。列兩份紀錄的衝突及需要會同複核的人員。只看書面。"
      },
      "rubricTitle": "自查要點",
      "rubricHeading": "共同兩項加所選一軌",
      "rubricPassRule": "共同兩項與所選軌全部做到，才算完成。",
      "rubricItems": [
        "共同一｜把已確認事實與待查項分開寫，不把「未重現」當成「已排除」。",
        "共同二｜標明時間點，並指出兩份紀錄衝突在哪一句。",
        "保修軌｜寫出交車結論、限制條件與簽核人。",
        "電裝軌｜寫出適配結論、複核結果與判定歸屬的下一步。"
      ],
      "sampleAnswerALabel": "保修軌樣答：",
      "sampleAnswerA": "07:20 底盤異音及故障碼已有紀錄，二十分鐘未重現仍不能判排除。08:05 車隊單寫正常，設備單寫通話中斷，兩份都保留。煞車、轉向未附檢查紀錄，紙面放行暫緩，由維修主管審查簽認；十四點排班待確認。",
      "sampleAnswerBLabel": "電裝軌樣答：",
      "sampleAnswerB": "換用品與工單同型，介面、供電接地和逐項功能表未附。保留 07:20 底盤異音及 08:05 電台衝突：一份寫正常、一份寫通話掉線。請設備主管補同次的安裝及功能紀錄，未齊前不判哪一段負責。 07:20 的異音在路試中未重現，不能當作已排除。有權責的兩位主管應先將同時點的工單與附件一起複核。",
      "showPublicLinkNotes": true,
      "factSummary": "紙面設定。 車號 12，客運車輛，車齡 5 年。07:20 反映底盤異音，故障碼已記錄，路試 20 分鐘未重現。08:05 車機通話中斷，本週第 3 次。上週更換同型號主機，安裝單記「接線異常，車輛側或設備側未判定」。當日 14:00 需出車。\n\n可核項目。 異音時間、故障碼、路試結果、主機型號與更換日期均有紀錄；煞車與轉向未拆檢；中斷當下的系統電壓沒有紀錄。\n\n兩份模擬紀錄另有衝突：車隊手寫單在 08:05 記電台正常，設備工單同時記通話中斷，不能直接選一份為準。紙面放行卡由維修主管簽，設備主管複核裝機歸屬。未附介面清單、供電數值或逐項功能表。"
    },
    "tools": {
      "title": "從你卡住的那一步挑一個入口",
      "summary": "先想清楚手上是哪份資料：一張招募公告、一張工單，還是只有「想進修車這行」的模糊念頭。四個入口各解決一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "手動選一個大車保修職類和一個車機電裝職類，逐項看任務與工作環境。",
          "purposeHint": "兩張招募公告都寫汽車修護，卻分不清誰判車輛、誰管設備時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把面談要問的接線歸屬、簽核權限與訓練安排寫成一頁。",
          "purposeHint": "試做之後想追問公司的實際流程，但怕現場問漏。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫職業興趣測驗",
          "description": "看你更願意長期做哪類活動：動手拆裝、追查原因，還是與人協調。",
          "purposeHint": "還沒定方向，只知道不想久坐辦公室時先做這一項。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的班表壓力、戶外作業與重複拆裝強度。",
          "purposeHint": "兩個方向都不排斥，但想知道自己受不受得了早班與狹小空間作業。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份單職檔案",
      "profileLinks": [
        {
          "label": "大客車與大貨車維修技師",
          "href": "/zh-TW/career/jobs/bus-and-truck-mechanics-and-diesel-engine-specialists"
        },
        {
          "label": "汽車電裝安裝與維修技師",
          "href": "/zh-TW/career/jobs/electronic-equipment-installers-and-repairers-motor-vehicles"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "大車維修技師和汽車電裝技師怎麼選？",
        "answer": "看你想對哪一種結果負責。願意為車輛狀態、檢驗結論和能不能交車負責，走保修方向；更想對設備裝得對不對、功能驗完沒有負責，走車機電裝方向。兩者都會碰車上的電，但一個查整車系統，一個查後裝設備與接線，用第一份交付物就能分辨。"
      },
      {
        "id": "entry",
        "question": "在臺灣入行需要什麼資格？",
        "answer": "本頁封存的資料沒有列到這兩個職稱的單一強制證照，也不能據此斷定「不需要」。實務上，保修端看公司要求的車型授權與在職訓練；電裝端看門市訓練與設備廠商訓練。招募公告若把證照或訓練列為條件或加分，屬雇主條件，投遞前請直接核對公告原文，並問清楚哪一類工作要師傅在旁。"
      },
      {
        "id": "interface",
        "question": "車機故障要怎麼判斷是車的問題還是設備的問題？",
        "answer": "先看有沒有對得上的紀錄：設備側要有中斷當下的系統電壓與工況，車輛側要有同時段的供電與搭鐵檢查。兩邊資料時間點對得上，歸屬才有結論。缺資料時只能寫「未判定」，並把聯合測試條件寫進工單，不能用換件試誤來分責任。"
      },
      {
        "id": "pay",
        "question": "兩者的薪水可以直接比嗎？",
        "answer": "在臺灣不行。勞動部職類別薪資調查公布到職類層級，且不含政府機關、小學以上學校與自營作業者，本頁沒有取得這兩個職稱的單獨數字，也不把不同職類的數字相減當成差距。美國 OEWS 2025 年 5 月的全國中位數（61,770 與 48,420 美元）可以並列閱讀，但那是另一個市場與幣別。要比，就比同一縣市、同一型態公司的實發結構。\n\n同縣市同職等按保證工時換算，另列計件、返修、加班及自備工具。保修看是否能獨立完成故障判讀，電裝看是否負責裝配紀錄及複核。只開工單或備料，不易有可回查的交件成果。"
      },
      {
        "id": "automation",
        "question": "診斷軟體和雲端保修系統能接手哪些工作？",
        "answer": "規則明確、結果可複核的環節最容易被接手：讀故障碼、比對歷史工單、依範本整理保修紀錄、提醒保養到期、把複測結果整理成表。不能接手的是現場判斷與責任：這輛車能不能排班、這條線組敢不敢動、歸屬未定時誰簽核。工具給的是線索與草稿，放行仍由授權人員簽名，也沒有證據支持用某個百分比描述替代程度。"
      },
      {
        "id": "switch",
        "question": "從整車保修轉車機電裝，或反過來，哪些經驗帶得走？",
        "answer": "帶得走的是共通的：看電路圖、用電表與診斷儀、按工單留紀錄、向車主或調度說明問題。帶不走的是授權與專精：保修端要重新學車型系統與檢驗要求，電裝端要重新學適配規則與廠商流程。轉換前先用目標職缺的真實工單做一次紙上紀錄，看自己願不願意長期寫這類單子。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-wage",
        "title": "臺灣薪資與職類資料",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "工業及服務業全時受僱員工，職類層級；不含政府機關、小學以上學校與自營作業者。"
          }
        ]
      },
      {
        "id": "us-reference",
        "title": "美國資料（僅作境外參考）",
        "links": [
          {
            "label": "BLS OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，涵蓋受僱支薪工作者；不能換算為臺灣月薪。"
          },
          {
            "label": "BLS 職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就業與空缺預測，市場為美國。"
          },
          {
            "label": "BLS 柴油維修技師職涯頁",
            "href": "https://www.bls.gov/ooh/installation-maintenance-and-repair/diesel-service-technicians-and-mechanics.htm",
            "note": "職責、工作環境與養成路徑，美國脈絡。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職業任務對照",
        "links": [
          {
            "label": "O*NET 49-3031.00",
            "href": "https://www.onetonline.org/link/details/49-3031.00",
            "note": "美國職業任務條目，用於對照保修職責，不構成臺灣准入依據。"
          },
          {
            "label": "O*NET 49-2096.00",
            "href": "https://www.onetonline.org/link/details/49-2096.00",
            "note": "美國職業任務條目，用於對照車機安裝與診斷職責。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "captains-mates-and-pilots-of-water-vessels-vs-sailors-and-marine-oilers",
    "locale": "zh",
    "title": "船长、大副与引航员 vs 水手与轮机加油工：离泊前一条异常读数怎么往上走",
    "shortTitle": "船长、大副与引航员 vs 水手与轮机加油工",
    "description": "同一条船，一边要整合甲板与机舱状态、决定是否按计划离泊，一边只在分工范围内观察、操作并如实上报。本文比较两边的决定权、记录方式、入行证书与工资口径。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "离泊前，甲板报“准备完毕”只覆盖甲板分工内的项目，不等于船可以走。船长对船舶安全负指挥责任，在引航区内由引航员提供操纵建议（分工细节须以引航法规原文与船上程序核对）；大副把甲板与装卸状态汇总到船桥。水手和轮机加油工在各自分工内观察、操作，把看到的位置、时刻和异常如实上报。能不能离泊，是船桥在收齐两侧状态之后做的决定，不是现场哪一岗自己宣布的。",
      "roleA": {
        "badgeTitle": "船长、大副与船舶引航员",
        "riasecLabel": "霍兰德 前三维 RCE",
        "aliases": "职务名称按船舶等级与航区细分：船长、大副、二副、三副，引航员另按引航机构与辖区聘用。招聘公告里的“船副”“驾驶员”通常指甲板部值班船副。",
        "keywords": "船舶操纵、值班安排、通航环境、离泊决定"
      },
      "roleB": {
        "badgeTitle": "水手与轮机加油工",
        "riasecLabel": "霍兰德 前三维 RCI · 档案码 RC",
        "aliases": "招聘常见“值班水手”“甲板工”“机工”“加油工”。同一条船上，甲板部与轮机部的分工、值班班次与上报对象都不同。",
        "keywords": "系泊作业、甲板保养、巡视记录、异常上报"
      },
      "interviewBoundaryTitle": "上船前问清三件事：向谁报、报了之后谁动、动之前谁批",
      "interviewBoundaryQuestions": [
        "发现异常读数时，我报给值班轮机员还是直接报船桥？中间要不要再确认一次？",
        "我这一班能做哪些操作、哪些必须等指示？写下“已按要求处理”时，谁核过？",
        "交班记录写在哪、由谁签？未完成事项由谁跟进到下一班？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RCE 与 RC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一条异常读数，从机舱走到船桥",
      "summary": "把离泊前的准备拆成两条线：一条在甲板与机舱按分工执行并上报，一条在船桥汇总状态、判断影响。两条线在“是否按原计划离泊”这个节点上合流。",
      "ariaLabel": "船舶离泊前甲板机舱作业与船桥决策的分工和上报路径",
      "leftZoneTitle": "船桥这一侧",
      "leftSteps": [
        {
          "title": "汇总状态",
          "detail": "收甲板、机舱与通航信息，分清已确认与仍在核查的项目"
        },
        {
          "title": "判断影响",
          "detail": "评估异常对操纵、靠离泊与航次计划的影响，必要时调整方案"
        },
        {
          "title": "下达并留痕",
          "detail": "把决定、限制与下次更新时间写进记录，交代到下一班"
        }
      ],
      "centerZoneTitle": "同一份值班与交班记录",
      "upperBridge": {
        "title": "上报异常",
        "line1": "位置、时刻与原始读数",
        "line2": "已完成与未完成的分工"
      },
      "lowerBridge": {
        "title": "回传决定",
        "line1": "是否按原计划离泊",
        "line2": "需要补做的检查与限制"
      },
      "rightZoneTitle": "甲板与机舱这一侧",
      "rightSteps": [
        {
          "title": "按分工执行",
          "detail": "系泊、甲板保养或机舱巡视，按当班指示完成分工内的项目"
        },
        {
          "title": "记录与上报",
          "detail": "写清位置、时刻、读数和已做的处理，报给直属值班人员"
        },
        {
          "title": "等指示再动",
          "detail": "超出分工的操作停在原地，等值班人员或船桥给出下一步"
        }
      ]
    },
    "matrix": {
      "title": "选方向前，把两条线的差别摆开",
      "summary": "这不是“高级岗与低级岗”的对比，而是两种责任结构：一边要在信息不全时下判断，一边要在分工范围内把事做准、把异常报清。下表按决定、记录、交付、节奏、负荷、入行与摩擦七项对照。",
      "roleAColumn": "船长、大副与船舶引航员",
      "roleBColumn": "水手与轮机加油工",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "这一次谁决定",
          "roleA": "是否按计划离泊、走哪条航路、要不要等，由船长在职责内决定；引航员在引航区内提供操纵建议，具体分工以引航法规原文与船上程序为准，本页不代为断言责任归属。",
          "roleB": "分工内的操作按当班指示执行；超出分工或涉及设备状态的判断，交由值班轮机员或船桥决定。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "船舶动态、值班安排、通航环境、已确认与待核项的处置结论。",
          "roleB": "巡视位置与时刻、设备读数、已完成事项、上报对象与回应。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份可追溯的航行与值班记录，加上对全船与岸端的交代。",
          "roleB": "一份班内作业与观察记录，接班的同岗能照着接着做。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "驾驶台值班按航行时段轮换，靠离泊与复杂航段需全程在位。",
          "roleB": "甲板或机舱按班次作业，装卸港与航行中节奏差别很大。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与环境负荷",
          "roleA": "长时间值守与信息判断为主，靠离泊时精神压力集中。",
          "roleB": "日晒、噪声、高温与封闭空间作业，体力消耗直接。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "按拟任职务、航区、船舶类别与等级取得船员适任证书；引航员另按引航员管理办法取得资格并受聘于引航机构。",
          "roleB": "受《船员条例》约束的甲板或机舱岗位，承担航行或轮机值班须取得相应船员适任证书并满足培训与任职资历；普通岗位的具体条件另按招募公告核。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "信息永远不完整，却必须在规定时刻给全船一个明确决定。",
          "roleB": "报了异常却迟迟没有回应时，要在“继续等”与“再报一次”之间拿捏。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "甲板说准备好了，机舱说读数还在核",
      "summary": "纸面情境：一条货船计划 15:00 离泊，甲板分工内项目已完成，机舱一处读数异常仍在核查，船桥要在原计划与等待之间做选择。",
      "triggerLabel": "两侧状态不一致：",
      "triggerBody": "甲板记录写“14:10 系泊与舷梯项目按要求完成”；机舱记录写“14:20 巡视发现 2 号辅机滑油压力偏低，已复测一次仍偏低，原因核查中”；引航计划原定 15:00 登轮，泊位窗口到 16:00。",
      "triggerCaveat": "船名、时刻与读数均为纸面设定，只用于练习上报与判断顺序，不构成操船建议，也不代表任何船舶或公司的实际程序。",
      "rows": [
        {
          "stage": "先核事实",
          "roleLabel": "值班水手（甲板侧）",
          "tone": "roleB",
          "verifiedFacts": "分工内的系泊与舷梯项目按时完成并已记录；甲板其余项目不在本班分工内。",
          "openGaps": "甲板“完成”只覆盖本班分工，不能推断全船具备离泊条件。",
          "actionAndApproval": "如实上报完成项与未覆盖项，等船桥指示再动；不代替其他工位确认状态。"
        },
        {
          "stage": "核读数",
          "roleLabel": "轮机加油工（机舱侧）",
          "tone": "roleB",
          "verifiedFacts": "读数偏低已复测一次，位置、时刻与数值有记录，已报值班轮机员。",
          "openGaps": "偏低原因未知，是否影响离泊所需工况尚未判断。",
          "actionAndApproval": "维持原状并按指示复测，不自行调整设备；由值班轮机员判断是否需要停机检查。"
        },
        {
          "stage": "合并决定",
          "roleLabel": "船长与大副（船桥侧）",
          "tone": "roleA",
          "verifiedFacts": "甲板分工完成、机舱异常待核、泊位窗口到 16:00，三项均有记录。",
          "openGaps": "异常对操纵与动力的影响未知，引航员尚未登轮。",
          "actionAndApproval": "由船长决定推迟离泊或按限制条件离泊；决定、限制与下次更新时间写入记录并交代下一班。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下恢复原计划",
      "recoveryAcceptanceCriteria": "机舱异常有结论或已排除对离泊工况的影响、甲板与机舱状态都在同一时点重新确认、船长与引航员就方案达成一致后，才回到原计划。任一缺失就按限制条件执行，并把待核项带进下一班记录。",
      "defenseLayerNote": "两边都在同一条船上、同一套安全体系里，但责任不合并：谁能操作、谁判断影响、谁下决定，按职务与授权分开记。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：两个职业在同一行业口径里，数字必然一样",
      "summary": "本页用交通运输、仓储和邮政业统计说明用工环境。行业表没有两种船员各自的薪资，同航区、船型和职级的合同才适合并排核对。",
      "salaryHeading": "同一行业口径，说明不了岗位差别",
      "salaryBody": "国家统计局 2025 年城镇单位工资表把交通运输、仓储和邮政业作为一个行业公布：非私营单位年平均 133,981 元，私营单位 73,133 元，均为税前、含行业内全部岗位。这两组数对船长、大副、引航员和水手、轮机加油工完全一样，因为来源根本没有分职业。\n\n所以行业均值不能用来比较这两岗，也不能用来判断船桥岗是否“更值钱”。比较具体聘书时，核对合同主体、航区、有薪在船和离船天数。职务工资、航行津贴、加班与航次奖按条款分项记录，岸基与海上安排也分别列出。\n\n谈的时候要问清合同主体是船东还是外派机构、在船与休假期间分别怎么计薪、航次奖按什么条件发放、证书培训与换证费用谁承担。行业均值只作背景，不能当谈判依据。",
      "certs": [
        {
          "name": "船员适任证书（船长、大副）",
          "officialScope": "按《船员条例》与海船船员适任考试和发证规则，船长、大副须按拟任职务、航区、船舶类别与等级参加考试或评估并取得相应适任证书。",
          "workplaceBoundary": "证书与职务、航区、船舶等级绑定，换船型或升职要重新核；证书在船不等于公司授权你独立承担全部职责。",
          "verificationTips": "核证书类别、等级与有效期，再对照招聘公告写的拟任职务和船舶类型。",
          "officialLinks": [
            {
              "label": "海船船员适任考试和发证规则（2026 年修订）",
              "href": "https://xxgk.mot.gov.cn/jigou/fgs/202607/t20260715_4209687.html",
              "note": "适任考试、评估与发证要求。"
            },
            {
              "label": "《船员条例》职务与证书条款",
              "href": "https://js.msa.gov.cn/art/2023/7/25/art_842_1121.html",
              "note": "船员任职、证书与值班相关条款转载。"
            }
          ]
        },
        {
          "name": "引航员适任证书",
          "officialScope": "《中华人民共和国引航员管理办法》按来源范围管理引航员的培训、证书与执业，引航员受聘于引航机构并按核准的引航区域执业。",
          "workplaceBoundary": "引航员资格与引航区域绑定，跨区域执业另按规定办理；登轮后提供的建议与船长责任的分工，须以法规原文与船上程序核对。",
          "verificationTips": "看招聘公告写的引航区域、等级与聘用主体，再核本人的核准范围。",
          "officialLinks": [
            {
              "label": "中华人民共和国引航员管理办法",
              "href": "https://xxgk.mot.gov.cn/jigou/fgs/202501/t20250120_4162795.html",
              "note": "资格、考试、注册与引航区域管理。"
            },
            {
              "label": "深圳港引航站 2026 年岗位表",
              "href": "https://jtys.sz.gov.cn/attachment/1/1669/1669938/12589925.pdf",
              "note": "具名岗位对资历与证书的实际要求示例。"
            }
          ]
        },
        {
          "name": "船员适任证书（值班水手、值班机工）",
          "officialScope": "受《船员条例》约束的甲板与机舱任职须取得相应船员适任证书；承担航行或轮机值班的，还要满足培训与任职资历要求。",
          "workplaceBoundary": "证书对应的是值班岗位类别，不等于可以在任何船型、任何机舱独立操作；具体作业仍按船上训练与授权。",
          "verificationTips": "问清招聘岗位是值班岗还是普通岗，证书类别与船上实际分工是否对得上。",
          "officialLinks": [
            {
              "label": "船员适任考试与发证规则（2026 年修订）",
              "href": "https://xxgk.mot.gov.cn/jigou/fgs/202607/t20260715_4209687.html",
              "note": "值班岗位的考试、评估与发证要求。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "签合同前先问清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "合同主体",
          "question": "合同是和船东签，还是和外派机构签？社保与工伤按哪一方缴纳？"
        },
        {
          "label": "在船计薪",
          "question": "在船与休假期间分别怎么计薪？航行津贴、加班与航次奖按什么条件发？"
        },
        {
          "label": "证书成本",
          "question": "培训、考试与换证费用由谁承担？证书到期期间如何安排上船？"
        }
      ]
    },
    "checklist": {
      "title": "两栏清单：想练什么、能接受什么",
      "summary": "技能与工作条件分开勾。想在船桥做判断的人，也要确认自己受不受得了长期值守；愿意做甲板机舱的人，不必把“先上船再说”当成唯一路径。",
      "skillsHeading": "我想练的技能",
      "skillsOptions": [
        {
          "id": "situational-call",
          "track": "roleA",
          "label": "在信息不全时下判断并留痕",
          "summary": "愿意把“已知、未知、下一步”写清楚，再作决定并承担结果。",
          "interviewQuestions": [
            "遇到状态未确认而时间窗又紧的情况，船上通常怎么记录这个决定？"
          ]
        },
        {
          "id": "bridge-brief",
          "track": "roleA",
          "label": "把两侧状态合成一句话交代",
          "summary": "愿意把甲板、机舱与通航信息压成一页交班，而不是照抄原始记录。",
          "interviewQuestions": [
            "交班是口头还是书面？未完成项有没有固定格式？"
          ]
        },
        {
          "id": "watch-record",
          "track": "roleB",
          "label": "把巡视写成可追溯的记录",
          "summary": "愿意记位置、时刻、读数与处理，让接班的人能接着判断。",
          "interviewQuestions": [
            "巡视记录多久一次？发现异常后复测的时间间隔有规定吗？"
          ]
        },
        {
          "id": "report-chain",
          "track": "roleB",
          "label": "按链条上报而不越级判断",
          "summary": "愿意先把异常报到直属值班人员，需要时再逐级上报，而不是自己下结论。",
          "interviewQuestions": [
            "如果值班人员没回应，第二次上报找谁？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "long-watch",
          "track": "roleA",
          "label": "长时间值守与不规律作息",
          "summary": "能接受按航行时段轮班、靠离泊全程在位，休假与在船节奏差异大。",
          "interviewQuestions": [
            "一个航次通常多长？在船与休假如何轮换？"
          ]
        },
        {
          "id": "responsibility",
          "track": "roleA",
          "label": "为全船决定承担压力",
          "summary": "能接受在时间窗与安全之间作取舍，并为决定留下可追溯的理由。",
          "interviewQuestions": [
            "公司对推迟离泊这类决定，事后如何复盘？"
          ]
        },
        {
          "id": "physical",
          "track": "roleB",
          "label": "日晒、噪声与封闭空间",
          "summary": "能接受甲板暴晒或机舱高温噪声，按规程佩戴防护用品。",
          "interviewQuestions": [
            "机舱值班的轮换与休息怎么安排？防护用品由谁提供？"
          ]
        },
        {
          "id": "hierarchy",
          "track": "roleB",
          "label": "清晰但严格的层级",
          "summary": "能接受按指示作业、按链条上报，不擅自扩大分工。",
          "interviewQuestions": [
            "新人上船后由谁带？独立值班前要完成哪些训练？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿上一次离泊前的异常举例：谁发现的、报给谁、最后谁决定等或走？"
      ],
      "crossTrackNote": "两栏分属不同职务也有用。用真实值班表、交班记录与训练安排，判断这个岗位是否同时符合你的技能兴趣与工作条件。",
      "offlinePrintHint": "打印后用两种记号分别勾技能与条件，再把船上实际的上报链条画在空白处。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：两张原始记录，一份船桥交班",
      "summary": "全程纸面完成。先写甲板与机舱的原始记录，再写船桥交班，最后标出哪些状态还不能确认。",
      "publicLinksHeading": "可以查的公开原件：",
      "publicLinks": [
        {
          "label": "《船员条例》职务与证书条款",
          "href": "https://js.msa.gov.cn/art/2023/7/25/art_842_1121.html",
          "note": "船员任职与证书要求，可用于核对岗位前提。"
        },
        {
          "label": "O*NET 53-5021.00 任务条目",
          "href": "https://www.onetonline.org/link/details/53-5021.00",
          "note": "用于对照船桥职责，不代表中国大陆准入。"
        },
        {
          "label": "O*NET 53-5011.00 任务条目",
          "href": "https://www.onetonline.org/link/details/53-5011.00",
          "note": "用于对照甲板与机舱支持职责。"
        }
      ],
      "factSummaryHeading": "模拟船岸记录摘录：",
      "taskA": {
        "title": "船桥轨 · 离泊前交班",
        "instruction": "写四行：已确认状态、仍在核查项、对原计划的影响、下一步与更新时间。写明谁下这个决定，不得替机舱下结论。"
      },
      "taskB": {
        "title": "甲板机舱轨 · 原始记录",
        "instruction": "写三行：位置与时刻、读数或完成项、上报对象与回应。标明仍未知的原因，记下未处置的事项。"
      },
      "rubricTitle": "自查要点",
      "rubricHeading": "共同两项加所选一轨",
      "rubricPassRule": "共同两项与所选一轨全部做到，才算完成。",
      "rubricItems": [
        "共同一｜把已确认、仍在核查、未知三类状态分开写。",
        "共同二｜给出明确时刻，并指出谁在什么时候必须回话。",
        "船桥轨｜写出决定、限制条件与签核人，不代替机舱判断原因。",
        "甲板机舱轨｜写出上报链条与未处理事项，不擅自扩大分工。"
      ],
      "sampleAnswerALabel": "船桥轨样答：",
      "sampleAnswerA": "离泊前交班（纸面模拟）：已确认—甲板分工内系泊与舷梯项目 14:10 完成；泊位窗口至 16:00；14:30 引航员尚未登轮。仍在核查—2 号辅机滑油压力 14:20 初记、14:25 复核仍偏低，原因未定，是否影响离泊工况待值班轮机员回报。影响—原定 15:00 离泊需重新评估。下一步—15:00 前若仍无结论，按推迟处理并通知引航；下次更新时间 14:50，由船长决定并记录。",
      "sampleAnswerBLabel": "甲板机舱轨样答：",
      "sampleAnswerB": "原始记录（纸面模拟）：甲板—14:10 系泊与舷梯项目完成，位置限甲板系泊区与舷梯；其余项目不在本班分工，未动。机舱—14:20 巡视 2 号辅机，滑油压力读数偏低，14:25 复测仍偏低，原因待查。14:26 报值班轮机员，对方确认收到、要求留原读数，14:50 回报。未处理—未调整设备、未自行判断能否离泊，等值班轮机员指示。",
      "showPublicLinkNotes": true,
      "factSummary": "纸面设定。 货船一条，计划 15:00 离泊，泊位窗口到 16:00。14:10 甲板报系泊与舷梯项目完成。14:20 机舱巡视发现 2 号辅机滑油压力偏低，14:25 复测仍偏低，原因核查中。14:30 引航员尚未登轮。\n\n状态分层。 甲板完成项只覆盖本班分工；机舱读数偏低已复测、原因未定；通航与泊位信息由船桥掌握，水手与加油工不掌握全船结论。 机舱记录：14:26 报给值班轮机员。对方确认收到，请留下原读数，约 14:50 向船桥更新。两次记录间未调整设备。15:00 前仍无结论则按模拟规定延后并通知引航员，由船长记录签核。"
    },
    "tools": {
      "title": "上船之前，先分清驾驶台还是甲板机舱",
      "summary": "先看手上是哪份材料：一份船员招募公告、一张交班记录，还是只有一个“想上船”的念头。四个入口各解决一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "手动选一个船桥职务和一个甲板机舱职务，逐项看任务与工作环境。",
          "purposeHint": "两则招募都写“船员”，却分不清谁做判断、谁做执行时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把要问的上报链条、证书成本与在船计薪写成一页。",
          "purposeHint": "试做之后想追问公司实际流程，但怕面谈时问漏。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意长期做判断协调，还是按规程操作与记录。",
          "purposeHint": "还没定方向，只知道不想坐办公室时先做这一项。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的值班强度、作息不规律与封闭作业环境。",
          "purposeHint": "两个方向都不排斥，但不确定自己受不受得了长时间在船。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "船长、大副与船舶引航员",
          "href": "/zh/career/jobs/captains-mates-and-pilots-of-water-vessels"
        },
        {
          "label": "水手与轮机加油工",
          "href": "/zh/career/jobs/sailors-and-marine-oilers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "船桥职务和水手、轮机加油工怎么选？",
        "answer": "看你想承担哪一种责任。愿意在信息不全时决定走不走、并为全船结果负责，就往船桥方向走，前提是先拿到对应职务与船舶等级的适任证书；更愿意把分工内的事做准、把异常如实报清，就先从甲板或机舱岗位积累在船资历，再决定要不要往值班岗走。"
      },
      {
        "id": "deck-ready",
        "question": "甲板报“准备完毕”，是不是就能确认可以离泊？",
        "answer": "不能。这条报告只覆盖甲板分工内的项目，船桥还要核机舱状态、通航环境与泊位条件。水手能做的是把完成项与未覆盖项分别写清，并按指示上报；离泊决定由船长在职责内作出，引航员在引航区内提供操纵建议。"
      },
      {
        "id": "cn-entry",
        "question": "在中国大陆上船，需要什么证书？",
        "answer": "船长、大副按拟任职务、航区、船舶类别与等级取得船员适任证书；引航员另按引航员管理办法取得资格并受聘于引航机构；甲板与机舱岗位同样要取得相应适任证书，承担航行或轮机值班还要满足培训与任职资历。核证书时要看类别、等级和有效期，别只看“有证”。"
      },
      {
        "id": "pay",
        "question": "这两类岗位的工资能比较吗？",
        "answer": "公开统计不能。本页借交通运输、仓储和邮政业数据交代行业背景，2025 年非私营单位年平均 133,981 元、私营 73,133 元，这是两岗共用的行业背景，两份职业各自的工资在这张表中看不到。比较实际聘用条件时，把航区、船型、合同主体和计薪方式列清，再看同一公司同级职务的发放项目。\n\n把同航区同级的保证受雇天数乘基础日薪，有薪轮休、靠泊补助和差旅另列。驾驶台定级要核适任资格与交班记录，甲板机舱辅助岗要核实际分工及监督。只有随船记录而无法参与训练或复核的机会要单独考虑。"
      },
      {
        "id": "automation",
        "question": "导航与监控系统能替这两类岗位做哪些事？",
        "answer": "能接手的是信息汇集与提示：把雷达、AIS、气象与机舱参数并到一块屏上，按规则报警，记录值班经过。不能接手的是判断与责任：是否按计划离泊、异常要不要停机、谁向全船下决定。系统可以提供依据，签字与操船仍由持证人员完成，也没有证据支持用某个比例描述替代程度。"
      },
      {
        "id": "switch",
        "question": "从甲板机舱岗位走向船桥，需要补什么？",
        "answer": "能带走的是在船资历、设备熟悉度和交班习惯；要补的是适任证书对应的理论与评估科目、值班训练与航区要求。实际路径通常是先完成培训与考试，再按职务逐级任职。转之前先确认目标职务对海上资历的具体要求，别把“在船年限”直接当成够格。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-credential",
        "title": "中国大陆船员与引航员资格",
        "links": [
          {
            "label": "海船船员适任考试和发证规则（2026 年修订）",
            "href": "https://xxgk.mot.gov.cn/jigou/fgs/202607/t20260715_4209687.html",
            "note": "适任考试、评估与发证要求。"
          },
          {
            "label": "《船员条例》职务与证书条款",
            "href": "https://js.msa.gov.cn/art/2023/7/25/art_842_1121.html",
            "note": "船员任职、证书与值班相关条款转载。"
          },
          {
            "label": "中华人民共和国引航员管理办法",
            "href": "https://xxgk.mot.gov.cn/jigou/fgs/202501/t20250120_4162795.html",
            "note": "引航员资格、注册与引航区域管理。"
          },
          {
            "label": "深圳港引航站 2026 年招聘公告",
            "href": "https://jtys.sz.gov.cn/zwgk/jtzx/tzgg/content/post_12589925.html",
            "note": "具名单位的岗位与资历要求示例。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计口径",
        "links": [
          {
            "label": "2025 年城镇单位年平均工资表（国家统计局）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "交通运输、仓储和邮政业：非私营 133,981 元、私营 73,133 元，行业口径，未分职业。"
          },
          {
            "label": "国家统计局｜2025 年工资数据解读",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "统计范围与可比口径说明。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜53-5021.00",
            "href": "https://www.onetonline.org/link/details/53-5021.00",
            "note": "美国船长、大副与引航员任务条目，不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜53-5011.00",
            "href": "https://www.onetonline.org/link/details/53-5011.00",
            "note": "美国水手与轮机加油工任务条目。"
          },
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "美国工资调查入口，仅作方法参考。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "captains-mates-and-pilots-of-water-vessels-vs-sailors-and-marine-oilers",
    "locale": "en",
    "title": "Captains, Mates and Pilots vs. Sailors and Marine Oilers: Who Decides When a Reading Says Wait",
    "shortTitle": "Captains, mates and pilots vs. sailors and marine oilers",
    "description": "One vessel, one sailing window: the bridge assembles deck and engine status and decides whether to sail, while ratings work inside their assignment and report what they see. This comparison covers authority, watch records, credential paths and how far the pay figures can be compared.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A deck report that assigned work is complete covers only that assignment, so it never by itself clears a vessel to sail. The master is accountable for the vessel's safety, and a pilot advises on handling inside pilotage waters, with the exact division written in pilotage rules and the ship's own procedures. Mates consolidate deck and cargo status for the bridge. Sailors and marine oilers observe, operate and report within their assignment. The decision to sail belongs to the bridge once both sides of the ship have reported.",
      "roleA": {
        "badgeTitle": "Master, mate or pilot",
        "riasecLabel": "Holland top 3 RCE",
        "aliases": "Titles split by vessel and route: master, chief mate, second and third mate, and separately a state-licensed pilot. A posting for a deck officer is not the same job as a posting at a pilot association.",
        "keywords": "Vessel handling, watch schedule, traffic and weather, sailing decision"
      },
      "roleB": {
        "badgeTitle": "Sailor or marine oiler",
        "riasecLabel": "Holland top 3 RCI · profile code RC",
        "aliases": "Postings may read able seaman, deckhand, ordinary seaman, wiper or oiler. Deck and engine departments keep separate watches, separate reporting lines and different physical environments.",
        "keywords": "Mooring, deck upkeep, engine rounds, exception reporting"
      },
      "interviewBoundaryTitle": "Three things to settle before you sign on",
      "interviewBoundaryQuestions": [
        "When I find an abnormal reading, do I report to the duty engineer, the mate on watch, or straight to the bridge?",
        "Which operations in my assignment can I perform alone, and which wait for an order? Who verifies what I record as done?",
        "Where does the handover get written, who signs it, and who carries an open item into the next watch?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RCE and RC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One abnormal reading, from the engine room to the bridge",
      "summary": "Read pre-departure work as two lines: one executes and reports inside an assignment, the other consolidates status and judges the effect. They meet at a single question, whether the vessel sails on the published plan.",
      "ariaLabel": "How deck and engine work reports up to the bridge before a vessel sails",
      "leftZoneTitle": "Bridge side",
      "leftSteps": [
        {
          "title": "Assemble status",
          "detail": "Collect deck, engine and traffic information, and separate confirmed items from open ones"
        },
        {
          "title": "Judge the effect",
          "detail": "Weigh the exception against handling, berthing and the voyage plan, then adjust if needed"
        },
        {
          "title": "Order and record",
          "detail": "Put the decision, restrictions and next update time into the record and the handover"
        }
      ],
      "centerZoneTitle": "One watch and handover record",
      "upperBridge": {
        "title": "Exception reported up",
        "line1": "Location, time and raw reading",
        "line2": "Assignment items done and not done"
      },
      "lowerBridge": {
        "title": "Decision sent down",
        "line1": "Sail on plan or hold",
        "line2": "Additional checks and restrictions"
      },
      "rightZoneTitle": "Deck and engine side",
      "rightSteps": [
        {
          "title": "Work the assignment",
          "detail": "Mooring, deck upkeep or engine rounds, completed as briefed for the watch"
        },
        {
          "title": "Record and report",
          "detail": "Write location, time, reading and what was already done, then report to the duty officer"
        },
        {
          "title": "Hold until cleared",
          "detail": "Anything outside the assignment stops where it is until an officer gives the next step"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences that matter before you pick a side",
      "summary": "This is not a senior-versus-junior ranking. It is two different accountability structures: one decides with incomplete information, the other executes accurately and reports clearly. Rows cover authority, records, deliverables, rhythm, physical load, entry and friction.",
      "roleAColumn": "Master, mate or pilot",
      "roleBColumn": "Sailor or marine oiler",
      "expandButtonLabel": "Show 2 more: How entry is checked, Most underrated friction",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "authority",
          "dimension": "Who decides this time",
          "roleA": "The master decides whether to sail, which route to take and whether to wait. A pilot advises on handling inside pilotage waters, and the split of responsibility follows the pilotage rules and the ship's procedures rather than an assumption in this article.",
          "roleB": "Assigned work runs on the duty officer's brief. Anything beyond the assignment, or any judgement about machinery condition, goes up the line.",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "What the record captures",
          "roleA": "Vessel movement, watch arrangements, traffic and weather, and the disposition of open items.",
          "roleB": "Round location and time, equipment readings, work completed, who was told and what came back.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What you hand over",
          "roleA": "A traceable navigational and watch record plus a briefing for the crew and the shore office.",
          "roleB": "A watch record that the relief on the same assignment can pick up and continue.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Where and how fast",
          "roleA": "Bridge watches rotate through the day, with continuous presence required for berthing and confined water.",
          "roleB": "Deck or engine work follows the watch bill; port days and sea days feel completely different.",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "Physical and mental load",
          "roleA": "Long periods of monitoring and judgement, with pressure concentrated during arrival and departure.",
          "roleB": "Sun, noise, heat and enclosed spaces, with effort that registers in the body immediately.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is checked",
          "roleA": "A merchant mariner credential at the appropriate officer level, plus endorsements for the route and tonnage. Pilots are separately licensed, often by a state board.",
          "roleB": "An entry-level merchant mariner credential with the required safety training, then sea time toward a rating endorsement.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Most underrated friction",
          "roleA": "The information is never complete, yet a clear decision is owed at a fixed time.",
          "roleB": "You reported an exception and no one answered, so you weigh waiting against reporting again.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Deck says ready, engine says still checking",
      "summary": "Paper scenario: a cargo vessel is scheduled to sail at 15:00. Deck work in the assignment is finished, one engine reading is still under investigation, and the bridge has to choose between the plan and a hold.",
      "triggerLabel": "The two sides disagree: ",
      "triggerBody": "The deck record reads: mooring and gangway items completed as assigned at 14:10. The engine record reads: during the 14:20 round, auxiliary engine No. 2 lube oil pressure read low, rechecked once and still low, cause under investigation. The pilot is booked for 15:00 and the berth window closes at 16:00.",
      "triggerCaveat": "Vessel, times and readings are paper constructs used to practise reporting order. They are not handling advice and do not describe any real vessel or company procedure.",
      "rows": [
        {
          "stage": "Confirm the facts",
          "roleLabel": "Able seaman, deck side",
          "tone": "roleB",
          "verifiedFacts": "Assigned mooring and gangway items were completed on time and recorded; the remaining deck items sit outside this watch's assignment.",
          "openGaps": "A completed assignment is not a statement about the whole vessel, and nothing here confirms engine readiness.",
          "actionAndApproval": "Report completed and out-of-scope items as they stand and wait for the bridge; do not certify another department's status."
        },
        {
          "stage": "Check the reading",
          "roleLabel": "Marine oiler, engine side",
          "tone": "roleB",
          "verifiedFacts": "The low reading was rechecked, and location, time and values are recorded with the duty engineer informed.",
          "openGaps": "The cause is unknown, so the effect on the machinery needed for departure has not been judged.",
          "actionAndApproval": "Keep the plant as found, recheck when told, and leave any adjustment to the duty engineer's decision."
        },
        {
          "stage": "Decide together",
          "roleLabel": "Master and chief mate, bridge side",
          "tone": "roleA",
          "verifiedFacts": "Deck assignment complete, engine exception open, berth window closing at 16:00, all three points recorded.",
          "openGaps": "The handling and power implications are unknown, and the pilot has not yet boarded.",
          "actionAndApproval": "The master decides to hold or to sail under restrictions, and the decision, restrictions and next update time go into the record for the next watch."
        }
      ],
      "recoveryAcceptanceTitle": "What has to be true to return to the published plan",
      "recoveryAcceptanceCriteria": "Record the watch scope, the unresolved finding and the duty engineer’s response deadline. If evidence remains incomplete, leave the ship’s status pending for the master to decide. A limited record never establishes clearance.",
      "defenseLayerNote": "Both sides sit inside one vessel and one safety system, but the accountability does not merge. Who may operate, who judges the effect, and who orders the departure are recorded against different roles."
    },
    "payAndCerts": {
      "title": "Pay and credentials: one survey, one very wide distribution",
      "summary": "Both figures come from the same May 2025 national wage release, so market, period and unit line up. What they do not share is the shape of the distribution or the credential behind the title.",
      "salaryHeading": "Reading a median against a spread",
      "salaryBody": "OEWS reports a median annual wage of $92,460 for captains, mates and pilots of water vessels, with $63,880 at the 25th percentile and $127,180 at the 75th. The 10th percentile is $47,420 and the 90th is $170,640, across 36,850 wage and salary jobs.\n\nSailors and marine oilers show a median of $51,520, with $41,430 at the 25th percentile, $67,590 at the 75th, $34,560 at the 10th and $83,620 at the 90th, across 31,670 jobs.\n\nThe two medians come from the same survey, so they can be read side by side. What matters more is the overlap at the bottom: an officer at the 10th percentile earns less than the median rating. The officer occupation is also a bundle of masters, mates and pilots across every vessel type, so its median hides both a junior mate on a small vessel and a state pilot on a large one. Treat these as two distributions with different shapes, not two rungs on one ladder. BLS projects about 4 percent growth for the officer group over 2025-2035 with roughly 3,800 annual openings.",
      "certs": [
        {
          "name": "Merchant mariner credential, officer endorsement",
          "officialScope": "The U.S. Coast Guard issues merchant mariner credentials with officer endorsements by route, tonnage and vessel type, verified through the National Maritime Center.",
          "workplaceBoundary": "The credential defines what you may serve as, not what a particular company will assign. Sea time, medical fitness and recency requirements apply at each upgrade.",
          "verificationTips": "Check the endorsement level and any tonnage or route limits against the posting, and confirm the medical certificate is current.",
          "officialLinks": [
            {
              "label": "USCG National Maritime Center checklists",
              "href": "https://www.dco.uscg.mil/nmc/checklist/",
              "note": "Application checklists by credential type."
            },
            {
              "label": "46 CFR 15.401",
              "href": "https://www.ecfr.gov/current/title-46/chapter-I/subchapter-B/part-15/subpart-D/section-15.401",
              "note": "Restrictions on serving under a credential."
            }
          ]
        },
        {
          "name": "State pilot license",
          "officialScope": "Pilotage in state waters is regulated by state boards, for example the Washington Board of Pilotage Commissioners, which sets candidate requirements and licensing steps.",
          "workplaceBoundary": "A state pilot license is separate from a federal officer credential and is limited to that state's pilotage grounds. It does not authorize pilotage elsewhere.",
          "verificationTips": "Read the state process page for the specific waters, then check the current candidate requirements, which usually include sea time and examination.",
          "officialLinks": [
            {
              "label": "Washington pilot licensing process",
              "href": "https://pilotage.wa.gov/process-overview",
              "note": "Steps from application to license."
            },
            {
              "label": "Washington pilot candidate requirements",
              "href": "https://pilotage.wa.gov/requirements-1",
              "note": "Sea time and examination expectations."
            }
          ]
        },
        {
          "name": "Entry-level credential and rating endorsement",
          "officialScope": "Ratings aboard inspected vessels need a merchant mariner credential, and deck or engine ratings need the safety training and sea time tied to their endorsement.",
          "workplaceBoundary": "An entry-level document lets you sail, not run a watch. Standing a navigational or engine watch requires the rating endorsement and the company's own authorization.",
          "verificationTips": "Ask whether the posting is an entry rating or a watchstanding rating, and check which endorsement the vessel actually requires.",
          "officialLinks": [
            {
              "label": "NMC application checklists",
              "href": "https://www.dco.uscg.mil/nmc/checklist/",
              "note": "Entry-level and rating application requirements."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Three questions before you discuss pay",
      "interviewChecklistQuestions": [
        {
          "label": "Day rate",
          "question": "Is pay a day rate, a monthly base, or a voyage bonus, and does it continue during crew change travel?"
        },
        {
          "label": "Rotation",
          "question": "What is the time-onboard to time-off rotation, and is the off-period unpaid?"
        },
        {
          "label": "Training cost",
          "question": "Who pays for the safety courses, medical exams and upgrades, and is there a repayment clause if I leave early?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: the craft you want, the conditions you can hold",
      "summary": "Interest in command does not oblige you to accept unlimited rotation, and interest in deck work does not oblige you to treat sea time as the only route. Mark the two columns separately.",
      "skillsHeading": "Craft worth developing",
      "skillsOptions": [
        {
          "id": "decide-record",
          "track": "roleA",
          "label": "Deciding with gaps, then writing it down",
          "summary": "You are willing to state what is known, what is not, and what happens next, then own the call.",
          "interviewQuestions": [
            "When a status is unresolved and the window is closing, how is that decision recorded aboard?"
          ]
        },
        {
          "id": "consolidate",
          "track": "roleA",
          "label": "Compressing two departments into one brief",
          "summary": "You would rather hand over a single page of status than forward raw reports.",
          "interviewQuestions": [
            "Is the handover spoken or written, and is there a fixed format for open items?"
          ]
        },
        {
          "id": "rounds",
          "track": "roleB",
          "label": "Rounds that someone can reconstruct later",
          "summary": "You are willing to log location, time, reading and action so the relief can continue the reasoning.",
          "interviewQuestions": [
            "How often are rounds logged, and is there a required interval for a recheck after an abnormal reading?"
          ]
        },
        {
          "id": "chain",
          "track": "roleB",
          "label": "Reporting up without overstepping",
          "summary": "You report to the duty officer first, escalate when needed, and leave the conclusion to the person accountable for it.",
          "interviewQuestions": [
            "If the duty officer does not respond, who is the second call?"
          ]
        }
      ],
      "conditionsHeading": "Conditions worth accepting",
      "conditionsOptions": [
        {
          "id": "rotation",
          "track": "roleA",
          "label": "Long watches and broken sleep",
          "summary": "You can hold a watch schedule and stay present through berthing, accepting that days blur across a voyage.",
          "interviewQuestions": [
            "How long is a typical voyage, and how is the onboard-to-off rotation structured?"
          ]
        },
        {
          "id": "pressure",
          "track": "roleA",
          "label": "Owning a whole-ship call",
          "summary": "You accept the weight of trading schedule against safety and leaving a defensible record either way.",
          "interviewQuestions": [
            "After a delayed departure, how does the company review the decision?"
          ]
        },
        {
          "id": "environment",
          "track": "roleB",
          "label": "Sun, noise and tight spaces",
          "summary": "You accept deck heat or engine room noise and wear the protective gear the task requires.",
          "interviewQuestions": [
            "How are engine watches rotated, and who supplies the PPE?"
          ]
        },
        {
          "id": "hierarchy",
          "track": "roleB",
          "label": "A clear, strict chain",
          "summary": "You work to orders, report up the line, and do not widen your own assignment.",
          "interviewQuestions": [
            "Who trains a new joiner, and what has to be signed off before standing a watch alone?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take the last departure exception: who found it, who was told, and who decided to hold or sail?"
      ],
      "crossTrackNote": "The columns work across both jobs. Use a real watch bill, a handover record and the company training matrix to see whether a specific berth fits your craft and your conditions.",
      "offlinePrintHint": "Print the page, mark the two columns with different symbols, and sketch the actual reporting chain in the margin."
    },
    "desktopExercise": {
      "sectionTitle": "A 5-minute paper exercise: two raw records, one bridge handover",
      "summary": "All on paper. Write the deck and engine records first, then the bridge handover, then mark which status items still cannot be confirmed.",
      "publicLinksHeading": "Sources you can check: ",
      "publicLinks": [
        {
          "label": "46 CFR 15.401",
          "href": "https://www.ecfr.gov/current/title-46/chapter-I/subchapter-B/part-15/subpart-D/section-15.401",
          "note": "Credential restrictions for watchstanding."
        },
        {
          "label": "O*NET 53-5021.00",
          "href": "https://www.onetonline.org/link/details/53-5021.00",
          "note": "Task statements for masters, mates and pilots."
        },
        {
          "label": "O*NET 53-5011.00",
          "href": "https://www.onetonline.org/link/details/53-5011.00",
          "note": "Task statements for sailors and marine oilers."
        }
      ],
      "factSummaryHeading": "Simulated ship's records: ",
      "taskA": {
        "title": "Bridge track: pre-departure handover",
        "instruction": "Write four lines: confirmed status, open items, effect on the plan, and the next step with an update time. Name who decides, and do not conclude the engine cause for them."
      },
      "taskB": {
        "title": "Deck and engine track: raw record",
        "instruction": "Write three lines: location and time, reading or completed item, and who was told with what response. Name any cause still unknown and the actions you left to the officer."
      },
      "rubricTitle": "Self-check",
      "rubricHeading": "Two shared items plus one track",
      "rubricPassRule": "Both shared items and every item in your chosen track must be met.",
      "rubricItems": [
        "Shared one: separate confirmed, under investigation and unknown.",
        "Shared two: put a clock on each event and name who owes the next answer.",
        "Bridge track: state the decision, the restrictions and the signer without inventing a cause.",
        "Deck and engine track: state the reporting chain and the untouched items."
      ],
      "sampleAnswerALabel": "Bridge track sample: ",
      "sampleAnswerA": "Pre-departure handover, paper exercise: confirmed - deck assignment for mooring and gangway completed 14:10; berth window open until 16:00. At 14:30 the pilot had not boarded. Open - auxiliary No. 2 lube oil pressure low at 14:20 and again at the 14:25 recheck, cause unknown, effect on departure not yet judged. Effect - the 15:00 sailing needs reassessment. Next - if no conclusion by 15:00, hold and inform the pilot; ask the duty engineer for a 14:50 update. The master makes and records the decision.",
      "sampleAnswerBLabel": "Deck and engine track sample: ",
      "sampleAnswerB": "Raw record, paper exercise: deck - mooring and gangway items completed 14:10, at the deck mooring station and gangway. Other items were outside the assigned watch. Engine - 14:20 round on auxiliary No. 2, lube oil pressure low at 14:20 and 14:25. Cause unknown. Reported at 14:26. The duty engineer confirmed receipt, asked to retain both readings and will update the bridge at 14:50. Not done - no plant adjustment, no judgement on whether the vessel can sail, awaiting the duty engineer.",
      "showPublicLinkNotes": true,
      "factSummary": "Paper construct. Cargo vessel, sailing planned for 15:00, berth window to 16:00. At 14:10 deck reports mooring and gangway items complete. At 14:20 an engine round finds auxiliary No. 2 lube oil pressure low, rechecked at 14:25 and still low, cause open. At 14:30 the pilot has not boarded.\n\nStatus layers. The deck completion covers this watch's assignment only. The low reading is rechecked with the cause unknown. Traffic and berth status sit with the bridge, not with the deck or engine rating. At 14:26 the rating told the duty engineer. The engineer confirmed receipt, asked for the readings to be kept, and will update the bridge at 14:50. The record confirms no adjustments were made. The mock bridge rule is to defer and inform the pilot if no finding is available by 15:00. The master signs the decision."
    },
    "tools": {
      "title": "Pick the entry that matches where you are stuck",
      "summary": "Decide what you are holding: a crew posting, a handover record, or just the intention to go to sea. Each entry answers one of those.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two berths",
          "tone": "neutral",
          "title": "Side-by-side job comparator",
          "description": "Choose one bridge role and one deck or engine role, then compare duties and work context.",
          "purposeHint": "Both postings say crew, and you cannot tell who judges versus who executes.",
          "ctaLabel": "Compare two berths",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action sheet",
          "tone": "accent",
          "title": "Interview preparation sheet",
          "description": "Write down the reporting chain, credential cost and day-rate questions before you talk to a crewing office.",
          "purposeHint": "The exercise raised questions you will otherwise forget at the table.",
          "ctaLabel": "Get the sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Interest type questionnaire",
          "description": "See whether you lean toward coordinating and judging, or toward procedure and hands-on work.",
          "purposeHint": "You have no direction yet beyond wanting to work at sea.",
          "ctaLabel": "Read my profile",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Work style and planning assessment",
          "description": "Sort out how much watch rotation, broken sleep and confined work you can sustain.",
          "purposeHint": "Both sides appeal, but you are unsure about months away from home.",
          "ctaLabel": "Check my fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual profiles",
      "profileLinks": [
        {
          "label": "Captains, mates and pilots",
          "href": "/en/career/jobs/captains-mates-and-pilots-of-water-vessels"
        },
        {
          "label": "Sailors and marine oilers",
          "href": "/en/career/jobs/sailors-and-marine-oilers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between an officer track and a rating track?",
        "answer": "Choose the accountability you want. The officer track means deciding whether the vessel sails and answering for the whole ship, which requires an officer endorsement at the right level for the route and tonnage. The rating track means executing an assignment precisely and reporting accurately, which builds sea time toward a rating endorsement and keeps the door to a license open later."
      },
      {
        "id": "deck-ready",
        "question": "Deck reports ready, so can the vessel sail?",
        "answer": "No. That report covers the deck assignment only. The bridge still needs engine status, traffic and berth conditions. The rating's job is to report what is done and what was never in scope; the master decides on departure, with a pilot advising on handling where pilotage is required."
      },
      {
        "id": "entry",
        "question": "What credentials does each side need in the United States?",
        "answer": "Officers hold a merchant mariner credential with an officer endorsement limited by route, tonnage and vessel type; pilots hold a separate state license for specific pilotage grounds. Ratings hold a merchant mariner credential with the safety training and sea time tied to their endorsement. In every case the credential sets what you may serve as, and the company still decides what it assigns."
      },
      {
        "id": "pay",
        "question": "Can the two pay figures be compared?",
        "answer": "They come from the same OEWS release for May 2025, so yes, as distributions. The officer group shows a $92,460 median against $51,520 for sailors and marine oilers, but the officer 10th percentile of $47,420 sits below the rating median, and the officer figure bundles masters, mates and pilots across all vessel types. Read the shape, not just the midpoint.\n\nCompare the same route and credential level using guaranteed paid days times the base day rate. List paid leave, travel and standby separately. Grade the bridge role on credential scope and handover responsibility. Look for watch assignments and documented supervision in a crew role. A log-entry assignment alone offers little responsibility evidence."
      },
      {
        "id": "automation",
        "question": "What can bridge automation and monitoring systems take over?",
        "answer": "They consolidate and prompt: fusing radar, AIS, weather and engine data onto one display, raising alarms on set parameters, and logging the passage of a watch. They do not take the decision. Whether to sail, whether to stop a machine, and who orders the crew remain with licensed people who sign for it. Trials of berthing-assistance systems show assistance being tested, not authority being transferred."
      },
      {
        "id": "switch",
        "question": "What carries over from a rating job to the officer track?",
        "answer": "Sea time, familiarity with the vessel and handover habits carry over. What has to be added is the theory and assessment for the officer endorsement, plus the training and recency requirements attached to it. Confirm the sea-time requirement for the specific endorsement before assuming years aboard are enough."
      }
    ],
    "sourceGroups": [
      {
        "id": "credentials",
        "title": "Credential and licensing sources",
        "links": [
          {
            "label": "USCG National Maritime Center checklists",
            "href": "https://www.dco.uscg.mil/nmc/checklist/",
            "note": "Application requirements by credential and endorsement."
          },
          {
            "label": "46 CFR 15.401",
            "href": "https://www.ecfr.gov/current/title-46/chapter-I/subchapter-B/part-15/subpart-D/section-15.401",
            "note": "Restrictions on serving under a credential."
          },
          {
            "label": "Washington pilot licensing process",
            "href": "https://pilotage.wa.gov/process-overview",
            "note": "Example of state-level pilotage licensing."
          },
          {
            "label": "Washington Pilotage Act",
            "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=88.16",
            "note": "Statutory basis for state pilotage."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection sources",
        "links": [
          {
            "label": "BLS OEWS data tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates for both occupations."
          },
          {
            "label": "BLS OEWS percentile methods",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "Percentile definitions; medians are not starting pay."
          },
          {
            "label": "BLS employment projections table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025-2035 employment and openings projections."
          }
        ]
      },
      {
        "id": "occupation",
        "title": "Occupational profiles",
        "links": [
          {
            "label": "O*NET 53-5021.00",
            "href": "https://www.onetonline.org/link/details/53-5021.00",
            "note": "Task statements for masters, mates and pilots."
          },
          {
            "label": "O*NET 53-5011.00",
            "href": "https://www.onetonline.org/link/details/53-5011.00",
            "note": "Task statements for sailors and marine oilers."
          }
        ]
      }
    ]
  },
  {
    "pairId": "captains-mates-and-pilots-of-water-vessels-vs-sailors-and-marine-oilers",
    "locale": "zh-TW",
    "title": "船長、船副與引水人 vs 甲板與輪機乙級船員：離泊前一個異常讀數怎麼往上走",
    "shortTitle": "船長、船副與引水人 vs 甲板與輪機乙級船員",
    "description": "同一艘船，一邊要整合甲板與機艙狀況、決定要不要照計畫離泊，一邊只在分工範圍內當值、操作並如實回報。本文比較兩邊的決定權、紀錄方式、證照條件與薪資資料的可比範圍。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "甲板回報「分工項目完成」，只涵蓋那一班被指派的範圍，不代表船可以走。船長對船舶安全負責，在引水區內由引水人提供操船建議，實際分工以引水法規原文與船上程序為準。船副把甲板與裝卸狀況彙整到當值船橋。乙級船員在分工內當值、操作，把看到的位置、時刻與異常如實回報。能不能離泊，是船橋收齊兩側狀況後做的決定，不是現場哪一崗自行宣布。",
      "roleA": {
        "badgeTitle": "船長、甲板部船副與引水人",
        "riasecLabel": "何倫 前三維 RCE",
        "aliases": "職稱依船舶等級與航線細分：船長、大副、二副、三副；引水人另由引水機構依引水區聘用。職缺寫「船副」「駕駛員」通常指甲板部當值船副。",
        "keywords": "操船、當值安排、通航環境、離泊決定"
      },
      "roleB": {
        "badgeTitle": "甲板與輪機部乙級船員",
        "riasecLabel": "何倫 前三維 RCI · 檔案碼 RC",
        "aliases": "職缺常寫「水手」「甲板工」「機艙加油工」「乙級船員」。同一艘船上，甲板部與輪機部的分工、當值班表與回報對象都不同。",
        "keywords": "繫泊、甲板保養、巡視紀錄、異常回報"
      },
      "interviewBoundaryTitle": "上船前問清三件事：向誰報、報了之後誰動、動之前誰核",
      "interviewBoundaryQuestions": [
        "發現異常讀數時，我報給當值輪機員還是直接報船橋？中間要不要再確認一次？",
        "我這一班能做哪些操作、哪些必須等指示？寫下「已依指示處理」時，誰核過？",
        "交班紀錄寫在哪、由誰簽？未完成事項由誰帶到下一班？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RCE 與 RC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一個異常讀數，從機艙走到船橋",
      "summary": "把離泊前的準備拆成兩條線：一條在甲板與機艙依分工執行並回報，一條在船橋彙整狀況、判斷影響。兩條線在「要不要照原計畫離泊」這個點上合流。",
      "ariaLabel": "船舶離泊前甲板機艙作業與船橋決定的分工與回報路徑",
      "leftZoneTitle": "船橋這一側",
      "leftSteps": [
        {
          "title": "彙整狀況",
          "detail": "收甲板、機艙與通航資訊，分清已確認與仍在查的項目"
        },
        {
          "title": "判斷影響",
          "detail": "評估異常對操船、靠離泊與航程的影響，必要時調整方案"
        },
        {
          "title": "下令並留痕",
          "detail": "把決定、限制與下次更新時間寫進紀錄，交代到下一班"
        }
      ],
      "centerZoneTitle": "同一份當值與交班紀錄",
      "upperBridge": {
        "title": "回報異常",
        "line1": "位置、時刻與原始讀數",
        "line2": "已完成與未完成的分工"
      },
      "lowerBridge": {
        "title": "回傳決定",
        "line1": "照原計畫離泊或等待",
        "line2": "需補做的檢查與限制"
      },
      "rightZoneTitle": "甲板與機艙這一側",
      "rightSteps": [
        {
          "title": "依分工執行",
          "detail": "繫泊、甲板保養或機艙巡視，按當班指示完成分工內項目"
        },
        {
          "title": "紀錄與回報",
          "detail": "寫明位置、時刻、讀數與已做的處理，報給直屬當值人員"
        },
        {
          "title": "等指示再動",
          "detail": "超出分工的操作停在原地，等當值人員或船橋給下一步"
        }
      ]
    },
    "matrix": {
      "title": "選方向前，先把兩條線的差別攤開",
      "summary": "這不是「高階與低階」的對照，而是兩種責任結構：一邊要在資訊不完整時下判斷，一邊要在分工內把事做準、把異常報清。下表按決定、紀錄、交付、節奏、負荷、入行與摩擦七項對照。",
      "roleAColumn": "船長、船副與引水人",
      "roleBColumn": "甲板與輪機乙級船員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "這一次誰決定",
          "roleA": "要不要照計畫離泊、走哪條航路、是否等待，由船長在職責內決定；引水人在引水區提供操船建議，責任分工以引水法規原文與船上程序為準。",
          "roleB": "分工內的操作依當班指示執行；超出分工或涉及機械狀況的判斷，交由當值輪機員或船橋決定。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "紀錄的核心對象",
          "roleA": "船舶動態、當值安排、通航環境、已確認與待查項的處理結論。",
          "roleB": "巡視位置與時刻、設備讀數、已完成事項、回報對象與回應。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物長什麼樣",
          "roleA": "一份可追溯的航行與當值紀錄，加上對全船與岸端的交代。",
          "roleB": "一份班內作業與觀察紀錄，接班的同職能者能照著接手。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "駕駛台當值按航行時段輪替，靠離泊與受限水域需全程在位。",
          "roleB": "甲板或機艙依當值班表作業，裝卸港與航行中的節奏差別很大。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與環境負荷",
          "roleA": "以長時間值守與資訊判斷為主，靠離泊時精神壓力集中。",
          "roleB": "日曬、噪音、高溫與密閉空間作業，體力消耗直接。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼核",
          "roleA": "船長與船副須具備對應職務、航線與船舶等級的船員適任證書；引水人依引水法取得考試與執業證書，並於核准的引水區執業。",
          "roleB": "乙級船員須具備相應船員證書與基本安全訓練，擔任當值職務另有訓練與海上資歷要求，實際條件依招募公告與主管機關規定。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "資訊永遠不完整，卻必須在固定時刻給全船一個明確決定。",
          "roleB": "回報了異常卻遲遲沒有回應時，要在「繼續等」與「再報一次」之間拿捏。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "甲板說準備好了，機艙說讀數還在查",
      "summary": "紙面情境：一艘貨船預計 15:00 離泊，甲板分工項目已完成，機艙一處讀數異常仍在查，船橋要在原計畫與等待之間做選擇。",
      "triggerLabel": "兩側狀況對不上：",
      "triggerBody": "甲板紀錄寫「14:10 繫泊與舷梯項目依指派完成」；機艙紀錄寫「14:20 巡視發現 2 號輔機滑油壓力偏低，複測一次仍偏低，原因查核中」；引水人原定 15:00 登輪，船席窗口到 16:00。",
      "triggerCaveat": "船名、時刻與讀數皆為紙面設定，只用來練習回報與判斷順序，不構成操船建議，也不代表任何船舶或公司的實際程序。",
      "rows": [
        {
          "stage": "先核事實",
          "roleLabel": "當值水手（甲板側）",
          "tone": "roleB",
          "verifiedFacts": "分工內的繫泊與舷梯項目按時完成並已記錄；甲板其餘項目不在本班分工內。",
          "openGaps": "甲板的「完成」只涵蓋本班分工，不能推論全船已具備離泊條件。",
          "actionAndApproval": "如實回報完成項與未涵蓋項，等船橋指示再動；不代替其他工位確認狀況。"
        },
        {
          "stage": "核讀數",
          "roleLabel": "機艙加油工（機艙側）",
          "tone": "roleB",
          "verifiedFacts": "偏低讀數已複測一次，位置、時刻與數值有紀錄，並已回報當值輪機員。",
          "openGaps": "偏低原因未知，是否影響離泊所需工況尚未判斷。",
          "actionAndApproval": "維持現狀並依指示複測，不自行調整設備；是否停機檢查由當值輪機員判斷。"
        },
        {
          "stage": "合併決定",
          "roleLabel": "船長與大副（船橋側）",
          "tone": "roleA",
          "verifiedFacts": "甲板分工完成、機艙異常待查、船席窗口到 16:00，三項均有紀錄。",
          "openGaps": "異常對操船與動力的影響未知，引水人尚未登輪。",
          "actionAndApproval": "由船長決定延後離泊或以限制條件離泊；決定、限制與下次更新時間寫入紀錄並交代下一班。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下恢復原計畫",
      "recoveryAcceptanceCriteria": "機艙異常有結論或已排除對離泊工況的影響、甲板與機艙狀況在同一時點重新確認、船長與引水人就方案達成一致後，才回到原計畫。任一缺漏就依限制條件執行，並把待查項帶進下一班紀錄。",
      "defenseLayerNote": "兩側在同一艘船、同一套安全體系裡，但責任不合併：誰能操作、誰判斷影響、誰下令，依職務與授權分開記錄。"
    },
    "payAndCerts": {
      "title": "薪資與證照：先分清楚職類資料與單一職缺",
      "summary": "勞動部職類別薪資調查公布到職類層級，本頁沒有取得這兩個職稱的單獨數字；美國資料只作境外參考，不能換算成臺灣的月薪。",
      "salaryHeading": "職類平均能說明什麼，不能說明什麼",
      "salaryBody": "勞動部 114 年職類別薪資調查以工業及服務業全時受僱員工為範圍，公布到職類層級，且不含政府機關、小學以上各級學校與自營作業者。船橋職務與乙級船員在該調查中並未單獨成列，因此本頁不引用任何「本職稱平均月薪」，也不把不同職類的數字相減當成兩者的差距。\n\n境外參考可用美國 BLS 2025 年 5 月 OEWS 全國資料：船長、船副與引水人年薪中位數 92,460 美元（第 10 分位 47,420、第 90 分位 170,640），水手與機艙加油工 51,520 美元（第 10 分位 34,560、第 90 分位 83,620）。兩者市場、統計期與幣別一致，可以並列閱讀，但那是另一個市場，不能換算成臺灣行情。\n\n回臺灣談職缺時，差距通常不在底薪名目，而在契約形式與航線。遠洋與近岸、國際航線與沿海航線、船東自聘與船員外派，計薪結構都不同：常見的是職務本薪加航行津貼、加班與航次獎金，岸上與海上期間的計發方式也不一樣。面談時請公司列出契約主體、在船與休假分別怎麼計薪、航次獎金條件，以及證照訓練與換證費用由誰負擔。",
      "certs": [
        {
          "name": "船員適任證書（船長、船副）",
          "officialScope": "船長與甲板部船副須具備對應職務、航線與船舶等級的船員適任證書，並完成規定的訓練與海上資歷。",
          "workplaceBoundary": "證書與職務、航線、船舶等級綁定，換船型或升職要重新核；有證也不等於公司會授權你獨立承擔全部職務。",
          "verificationTips": "核證書類別、等級與有效期限，再對照招募公告寫的職務與船舶類型。"
        },
        {
          "name": "引水人考試與執業證書",
          "officialScope": "依引水法規定，引水人須通過引水人考試、取得執業證書，並在核准的引水區執業。",
          "workplaceBoundary": "執業範圍與引水區綁定，跨區執業另有規定；登輪後提供的建議與船長責任如何劃分，須依引水法規原文與船上程序核對。",
          "verificationTips": "看招募公告寫的引水區與聘用主體，再核本人的執業證書範圍。",
          "officialLinks": [
            {
              "label": "引水法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070028",
              "note": "引水人考試、執業證書與引水區登記相關條文。"
            }
          ]
        },
        {
          "name": "乙級船員證書與基本安全訓練",
          "officialScope": "甲板與輪機部乙級船員須具備相應船員證書及基本安全訓練；擔任當值職務者另有訓練與海上資歷條件。",
          "workplaceBoundary": "證書對應的是職務類別，不代表可以在任何船型、任何機艙獨立當值；船上仍依訓練與授權分派工作。",
          "verificationTips": "問清職缺是當值職務還是一般職務，證書類別與船上實際分工是否對得上。"
        }
      ],
      "interviewChecklistTitle": "簽約前先問清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "契約主體",
          "question": "契約是與船東簽，還是與船員外派機構簽？勞健保與職災由哪一方辦理？"
        },
        {
          "label": "在船計薪",
          "question": "在船與休假期間分別怎麼計薪？航行津貼、加班與航次獎金依什麼條件發放？"
        },
        {
          "label": "證照成本",
          "question": "訓練、考試與換證費用由誰負擔？證照到期期間如何安排上船？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄清單：想練什麼、能接受什麼",
      "summary": "技能與工作條件分開勾。想在船橋做判斷的人，也要確認自己受不受得了長期值守；願意做甲板機艙的人，不必把「先上船再說」當成唯一路徑。",
      "skillsHeading": "我想練的技能",
      "skillsOptions": [
        {
          "id": "decide",
          "track": "roleA",
          "label": "在資訊不完整時下判斷並留痕",
          "summary": "願意把已知、未知與下一步寫清楚，再作決定並承擔結果。",
          "interviewQuestions": [
            "遇到狀況未確認而時間窗口又緊，船上通常怎麼記錄這個決定？"
          ]
        },
        {
          "id": "brief",
          "track": "roleA",
          "label": "把兩側狀況合成一段交代",
          "summary": "願意把甲板、機艙與通航資訊壓成一頁交班，而不是照抄原始紀錄。",
          "interviewQuestions": [
            "交班是口頭還是書面？未完成項有沒有固定格式？"
          ]
        },
        {
          "id": "rounds",
          "track": "roleB",
          "label": "把巡視寫成可追溯的紀錄",
          "summary": "願意記位置、時刻、讀數與處理，讓接班的人能接著判斷。",
          "interviewQuestions": [
            "巡視紀錄多久一次？發現異常後複測的間隔有規定嗎？"
          ]
        },
        {
          "id": "chain",
          "track": "roleB",
          "label": "依鏈回報而不越級判斷",
          "summary": "願意先把異常報給直屬當值人員，必要時再逐級回報，而不是自己下結論。",
          "interviewQuestions": [
            "如果當值人員沒有回應，第二次回報找誰？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "watch",
          "track": "roleA",
          "label": "長時間值守與不規律作息",
          "summary": "能接受按航行時段輪班、靠離泊全程在位，在船與休假的節奏差異大。",
          "interviewQuestions": [
            "一個航程通常多長？在船與休假如何輪換？"
          ]
        },
        {
          "id": "pressure",
          "track": "roleA",
          "label": "為全船決定承擔壓力",
          "summary": "能接受在時間窗口與安全之間取捨，並為決定留下可追溯的理由。",
          "interviewQuestions": [
            "公司對延後離泊這類決定，事後如何檢討？"
          ]
        },
        {
          "id": "physical",
          "track": "roleB",
          "label": "日曬、噪音與密閉空間",
          "summary": "能接受甲板曝曬或機艙高溫噪音，並依規定佩戴防護具。",
          "interviewQuestions": [
            "機艙當值的輪替與休息怎麼安排？防護具由誰提供？"
          ]
        },
        {
          "id": "hierarchy",
          "track": "roleB",
          "label": "清楚但嚴格的層級",
          "summary": "能接受依指示作業、依鏈回報，不擅自擴大分工。",
          "interviewQuestions": [
            "新人上船後由誰帶？獨立當值前要完成哪些訓練？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿上一次離泊前的異常為例：誰發現的、報給誰、最後誰決定等或走？"
      ],
      "crossTrackNote": "兩欄分屬不同職務也有用。用真實當值班表、交班紀錄與訓練安排，判斷這個職缺是否同時符合你的技能興趣與工作條件。",
      "offlinePrintHint": "列印後用兩種記號分別勾技能與條件，再把船上實際的回報鏈畫在空白處。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上試做：兩份原始紀錄，一份船橋交班",
      "summary": "全程紙上完成。先寫甲板與機艙的原始紀錄，再寫船橋交班，最後標出哪些狀況還不能確認。",
      "publicLinksHeading": "可以查的公開原件：",
      "publicLinks": [
        {
          "label": "引水法",
          "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070028",
          "note": "引水人資格與執業範圍，可對照職缺前提。"
        },
        {
          "label": "O*NET 53-5021.00 任務條目",
          "href": "https://www.onetonline.org/link/details/53-5021.00",
          "note": "用於對照船橋職責，不代表臺灣准入條件。"
        },
        {
          "label": "O*NET 53-5011.00 任務條目",
          "href": "https://www.onetonline.org/link/details/53-5011.00",
          "note": "用於對照甲板與機艙支援職責。"
        }
      ],
      "factSummaryHeading": "模擬船岸紀錄摘錄：",
      "taskA": {
        "title": "船橋軌 · 離泊前交班",
        "instruction": "寫四行：已確認狀況、仍在查核項、對原計畫的影響、下一步與更新時間。寫明誰下這個決定，不得替機艙下結論。"
      },
      "taskB": {
        "title": "甲板機艙軌 · 原始紀錄",
        "instruction": "寫三行：位置與時刻、讀數或完成項、回報對象與回應。標明仍未知的原因，記下未處理的事項。"
      },
      "rubricTitle": "自查要點",
      "rubricHeading": "共同兩項加所選一軌",
      "rubricPassRule": "共同兩項與所選一軌全部做到，才算完成。",
      "rubricItems": [
        "共同一｜把已確認、仍在查核、未知三類狀況分開寫。",
        "共同二｜給出明確時刻，並指出誰在什麼時候必須回話。",
        "船橋軌｜寫出決定、限制條件與簽核人，不代替機艙判斷原因。",
        "甲板機艙軌｜寫出回報鏈與未處理事項，不擅自擴大分工。"
      ],
      "sampleAnswerALabel": "船橋軌樣答：",
      "sampleAnswerA": "離泊前交班（紙面模擬）：已確認—甲板分工內繫泊與舷梯項目 14:10 完成；船席窗口至 16:00，14:30 引水人尚未登輪。仍在查核—2 號輔機滑油壓力 14:20 初記、14:25 複核仍偏低，原因未定，是否影響離泊工況待當值輪機員回報。影響—原定 15:00 離泊需重新評估。下一步—15:00 前若仍無結論，按延後處理並通知引水人；下次更新 14:50，由船長決定並記錄。",
      "sampleAnswerBLabel": "甲板機艙軌樣答：",
      "sampleAnswerB": "原始紀錄（紙面模擬）：甲板—14:10 繫泊與舷梯項目完成，地點限甲板繫泊區與舷梯，其餘項目不在本班分工。機艙—14:20 巡視 2 號輔機，滑油壓力讀數偏低，14:25 複測仍偏低，原因待查。14:26 回報當值輪機員，對方回覆收到、請保留原讀值，14:50 更新。未處理—未調整設備、未自行判斷能否離泊，等當值輪機員指示。",
      "showPublicLinkNotes": true,
      "factSummary": "紙面設定。 貨船一艘，預計 15:00 離泊，船席窗口到 16:00。14:10 甲板回報繫泊與舷梯項目完成。14:20 機艙巡視發現 2 號輔機滑油壓力偏低，14:25 複測仍偏低，原因查核中。14:30 引水人尚未登輪。\n\n狀況分層。 甲板完成項只涵蓋本班分工；機艙讀數偏低已複測、原因未定；通航與船席資訊由船橋掌握，乙級船員不掌握全船結論。 機艙於 14:26 通報當值輪機員，對方回覆收到、請保留原讀值，約 14:50 向船橋更新。兩次紀錄之間未調整設備。模擬規則是 15:00 前未確認即延後並通知引水人，由船長簽核紀錄。"
    },
    "tools": {
      "title": "從你卡住的那一步挑一個入口",
      "summary": "先看手上是哪份資料：一份船員招募公告、一份交班紀錄，還是只有一個「想上船」的念頭。四個入口各解決一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "手動選一個船橋職務和一個甲板機艙職務，逐項看任務與工作環境。",
          "purposeHint": "兩則招募都寫「船員」，卻分不清誰做判斷、誰做執行時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把要問的回報鏈、證照成本與在船計薪寫成一頁。",
          "purposeHint": "試做之後想追問公司實際流程，但怕面談時問漏。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫職業興趣測驗",
          "description": "看你更願意長期做判斷協調，還是依程序操作與記錄。",
          "purposeHint": "還沒定方向，只知道不想坐辦公室時先做這一項。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的當值強度、作息不規律與密閉作業環境。",
          "purposeHint": "兩個方向都不排斥，但不確定自己受不受得了長時間在船。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份單職檔案",
      "profileLinks": [
        {
          "label": "船長、甲板部船副與引水人",
          "href": "/zh-TW/career/jobs/captains-mates-and-pilots-of-water-vessels"
        },
        {
          "label": "甲板與輪機部乙級船員",
          "href": "/zh-TW/career/jobs/sailors-and-marine-oilers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "船橋職務和乙級船員怎麼選？",
        "answer": "看你想承擔哪一種責任。願意在資訊不完整時決定走不走、並為全船結果負責，就往船橋走，前提是先取得對應職務與船舶等級的適任證書；更願意把分工內的事做準、把異常如實報清，就先從甲板或機艙職務累積海上資歷，再決定要不要往當值職務走。"
      },
      {
        "id": "deck-ready",
        "question": "甲板回報「準備好了」，就能確認可以離泊嗎？",
        "answer": "不能。這份回報只涵蓋甲板分工內的項目，船橋還要核機艙狀況、通航環境與船席條件。乙級船員能做的是把完成項與未涵蓋項分別寫清並依指示回報；離泊決定由船長在職責內作出，引水人在引水區提供操船建議。"
      },
      {
        "id": "tw-entry",
        "question": "在臺灣上船需要什麼條件？",
        "answer": "船長與船副須具備對應職務、航線與船舶等級的船員適任證書；引水人依引水法通過考試、取得執業證書，並在核准的引水區執業；乙級船員須具備相應船員證書與基本安全訓練，擔任當值職務另有訓練與海上資歷條件。招募公告若列出具體證照要求，屬雇主條件，投遞前請核對原文。"
      },
      {
        "id": "pay",
        "question": "兩者的薪水可以直接比嗎？",
        "answer": "在臺灣不行。勞動部職類別薪資調查公布到職類層級，且不含政府機關、小學以上學校與自營作業者，本頁沒有取得這兩個職稱的單獨數字，也不把不同職類的數字相減當成差距。美國 OEWS 2025 年 5 月的全國中位數（92,460 與 51,520 美元）可以並列閱讀，但那是另一個市場與幣別。要比，就比同一航線、同一型態公司的實發結構。\n\n同航區與同職級，把保證在船天數乘基本日薪，有薪輪休、靠泊津貼、交通及離船期分列。駕駛台看適任職級與交班權，甲板機艙的助理看值勤分工和受督導的實績。若只抄日誌、沒有參與覆核，難累積權責。"
      },
      {
        "id": "automation",
        "question": "導航與監控系統能接手哪些工作？",
        "answer": "規則明確、結果可複核的環節最容易被接手：把雷達、AIS、氣象與機艙參數併到同一塊螢幕、依設定值發出警示、記錄當值經過。不能接手的是判斷與責任：要不要照計畫離泊、異常要不要停機、誰向全船下令。系統可以提供依據，簽核與操船仍由持證人員完成，也沒有證據支持用某個百分比描述替代程度。"
      },
      {
        "id": "switch",
        "question": "從乙級船員走向船橋，需要補什麼？",
        "answer": "帶得走的是海上資歷、設備熟悉度與交班習慣；要補的是適任證書對應的理論與評估科目、當值訓練與航線要求。實際路徑通常是先完成訓練與考試，再依職務逐級擔任。轉換前先確認目標職務對海上資歷的具體要求，別把「在船年資」直接當成夠格。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-credential",
        "title": "臺灣引水與船員資格",
        "links": [
          {
            "label": "引水法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=K0070028",
            "note": "引水人考試、執業證書與引水區登記資格。"
          }
        ]
      },
      {
        "id": "tw-wage",
        "title": "臺灣薪資資料",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "工業及服務業全時受僱員工，職類層級；不含政府機關、小學以上學校與自營作業者。"
          }
        ]
      },
      {
        "id": "us-reference",
        "title": "美國資料（僅作境外參考）",
        "links": [
          {
            "label": "BLS OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，涵蓋受僱支薪工作者。"
          },
          {
            "label": "美國 BLS 職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就業與空缺預測，市場為美國。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職業任務對照",
        "links": [
          {
            "label": "O*NET 53-5021.00",
            "href": "https://www.onetonline.org/link/details/53-5021.00",
            "note": "美國船長、船副與引水人任務條目，不構成臺灣准入依據。"
          },
          {
            "label": "O*NET 53-5011.00",
            "href": "https://www.onetonline.org/link/details/53-5011.00",
            "note": "美國水手與機艙加油工任務條目。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "career-technical-education-teachers-secondary-school-vs-instructional-coordinators",
    "locale": "zh",
    "title": "高中职业技术教育教师 vs 课程与教学协调员：一张跨班评分表归谁定",
    "shortTitle": "高中职业技术教育教师 vs 课程与教学协调员",
    "description": "同一个专业方向的两个班用同一份作业，两位教师对评分依据的理解不同。本文比较谁给本班打分、谁能改评分标准、记录怎么留、入行资格差在哪里。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "本班这门课的分数由任课教师给，依据是学生作品和课程目标；跨班要不要统一评分口径、新版本什么时候启用，得由承担教研或课程管理职责的人提出并经学校流程确认。教师可以提供样例、指出分歧、参与试评，但不能自己宣布全校换标准；协调员能组织校准、写修订建议，也不能替任课教师给某个学生打分。",
      "roleA": {
        "badgeTitle": "高中职业技术教育教师",
        "riasecLabel": "霍兰德 前三维 SCA · 档案码 S",
        "aliases": "招聘常见“专业课教师”“实训指导教师”“职教中心专业教师”。同一专业在不同学校可能归教务处、实训处或校企合作办管理。",
        "keywords": "课程目标、实训示范、作品评分、班级管理"
      },
      "roleB": {
        "badgeTitle": "课程与教学协调员",
        "riasecLabel": "霍兰德 前三维 SEI",
        "aliases": "岗位名称不统一：教研员、课程协调员、教学质量管理员、专业带头人。是否兼课、是否承担行政职务，各校差别很大。",
        "keywords": "跨班校准、样例试评、标准修订、教师培训"
      },
      "interviewBoundaryTitle": "面试问清三件事：谁定标准、谁给分、谁签字",
      "interviewBoundaryQuestions": [
        "这门课的评分标准是学校统一发，还是任课教师自定？改动要走什么流程、由谁批？",
        "协调岗要不要兼课？兼几个班，兼课部分的评分是否也要参与校准？",
        "跨班校准的结论对已经给出的成绩有没有追溯效力？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 S 与 SEI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一份作业，从本班评分走到跨班口径",
      "summary": "把评分这件事拆成两条线：一条在本班内完成，按课程目标给分并留下证据；一条跨班比较，把分歧收敛成可执行的修订建议。两条线在“新版从哪批学生开始用”这个节点上合流。",
      "ariaLabel": "职业技术教育教师评分与课程协调员跨班校准的分工与交接",
      "leftZoneTitle": "任课教师这一侧",
      "leftSteps": [
        {
          "title": "定本班任务",
          "detail": "按课程目标设计作业与评分要点，向学生说明交付要求"
        },
        {
          "title": "评作品留证据",
          "detail": "逐份标出证据位置，写清扣分理由，保留可复核的记录"
        },
        {
          "title": "报分歧与样例",
          "detail": "把拿不准的样例匿名化，提交给校准环节讨论"
        }
      ],
      "centerZoneTitle": "同一份评分标准与样例集",
      "upperBridge": {
        "title": "校准意见返教师",
        "line1": "新版要点与适用范围",
        "line2": "从哪批学生开始执行"
      },
      "lowerBridge": {
        "title": "试评材料交协调端",
        "line1": "匿名作品与评分依据",
        "line2": "本班执行中的难点"
      },
      "rightZoneTitle": "协调员这一侧",
      "rightSteps": [
        {
          "title": "收集与比较",
          "detail": "汇集各班评分记录与样例，找出同一要点下的判分差异"
        },
        {
          "title": "组织校准",
          "detail": "安排匿名试评，记录分歧点，形成修订提案而不是直接改分"
        },
        {
          "title": "提交与跟进",
          "detail": "把提案交课程负责人确认，明确版本与启用批次并跟进落实"
        }
      ]
    },
    "matrix": {
      "title": "选方向前，把两条线的差别摆开",
      "summary": "两岗都在教学现场，但一个对具体学生的成绩负责，一个对跨班口径的一致性负责。下表按决定、记录、交付、节奏、负荷、入行与摩擦七项对照。",
      "roleAColumn": "高中职业技术教育教师",
      "roleBColumn": "课程与教学协调员",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "这一次谁决定",
          "roleA": "本班成绩由任课教师按课程目标评定；涉及学生申诉或成绩更正，走学校规定的复核程序。",
          "roleB": "评分口径能否统一、新版何时启用，由协调岗提出、课程负责人或学校教学管理部门确认，协调岗不单独决定。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "作业要求、评分要点、每份作品的证据位置与扣分理由。",
          "roleB": "各班评分分布、样例试评结果、分歧清单、修订版本与启用批次。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份能向学生和家长解释的成绩与反馈，加上可复核的作品记录。",
          "roleB": "一份校准报告加修订提案，说明改哪一条、为什么改、从哪批开始。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "按课表与实训安排走，评分集中在交作业与期末，容易被集中压在一周内。",
          "roleB": "按学期节点走，听课、开会与材料整理穿插，忙闲取决于评估周期。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与情绪负荷",
          "roleA": "实训课要站着带操作、盯安全，还要处理学生差异与家长沟通。",
          "roleB": "大量阅读与会议，要在教师之间协调分歧，容易两头不讨好。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "按学校与真实学段核教师资格类别；专业课还常要求相关行业经历或技能水平证明。",
          "roleB": "公开职业资料没有给出与该职业一一对应的资格证；实际条件看学校是否要求教学经历、教研成果或兼任管理职务。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "同一份作业，两位教师对“证据够不够”的判断不同，学生立刻会比较。",
          "roleB": "提出的修订没有强制力，落地要靠教师认同与学校流程，推不动时只能反复解释。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一份成本报告，两个班给出不同分数",
      "summary": "纸面情境：两个职教班做同一项成本报告作业，一位教师按“有来源就算合格”给分，另一位要求“来源与用量都要能对上”。协调员收到分歧后组织试评。",
      "triggerLabel": "同题不同判：",
      "triggerBody": "A 班样例：报告列出材料单价与供应商，但没有用量；教师给 82 分，评语写“来源清楚”。B 班样例：报告列了单价与用量，但未注明来源；教师给 68 分，评语写“依据不足”。两位教师都认为自己按课程目标评的。",
      "triggerCaveat": "班级、分数与作品内容均为纸面设定，只用于练习评分与校准流程，不代表任何学校的真实评分办法。",
      "rows": [
        {
          "stage": "先核事实",
          "roleLabel": "任课教师（本班）",
          "tone": "roleA",
          "verifiedFacts": "两份作品都能追溯到具体学生与提交时间；评分要点里“费用依据”一条只写了“须说明来源”，没写是否必须含用量。",
          "openGaps": "课程目标原文对“依据完整”的界定不明确，两位教师的理解都能自圆其说。",
          "actionAndApproval": "先按现有要点给分并写清理由，把“要点表述不清”作为问题上报，不擅自改分。"
        },
        {
          "stage": "组织试评",
          "roleLabel": "课程协调员",
          "tone": "roleB",
          "verifiedFacts": "两个班的评分记录与样例已匿名化；同一要点下的分差集中在“是否要求用量”这一点。",
          "openGaps": "没有第三方评过这批样例，无法判断哪种理解更贴近课程目标。",
          "actionAndApproval": "组织匿名试评并记录分歧，形成修订提案；提案须交课程负责人确认，协调员不直接改任何学生的分数。"
        },
        {
          "stage": "定版与启用",
          "roleLabel": "课程负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "修订提案指出要点需补“用量与来源同时可核”，并给出试评分歧数据。",
          "openGaps": "新版公布的日期与首批收件范围待课程负责人写明；已评成绩不动。",
          "actionAndApproval": "课程负责人确认新版及公布后的首批收件。已评成绩用原规则，协调岗留启用记录。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下可以按新版执行",
      "recoveryAcceptanceCriteria": "证据标准、试评分歧及首次适用批次有书面记录，经任课教师试评后用于已提前通知的后续收件。已评成绩保留原规则。",
      "defenseLayerNote": "评分权与标准制定权分开：教师对学生成绩负责，协调岗对口径一致性负责，确认权在学校。三者混在一起，学生申诉时就没有可核的依据。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：行业均值相同，资格门槛不同",
      "summary": "本页两岗共用教育行业的工资统计作参照，表里没有可比的两个职业数字。比较实际岗位时，再核教师资格与聘用条款。",
      "salaryHeading": "行业均值为什么区分不了这两岗",
      "salaryBody": "国家统计局 2025 年城镇单位工资表把教育作为一个行业公布：非私营单位年平均 133,539 元，私营单位 63,908 元，均为税前、含行业内全部岗位。这是两岗共用的一组行业背景，表里没有教师或课程协调员的单独薪资，也未区分校内岗位等级。\n\n境外参考（口径不同，不能与上面的数字混用）：美国 BLS 2025 年 5 月 OEWS 全国资料显示，高中职业技术教育教师年薪中位数 66,270 美元，第 10 分位 50,040、第 90 分位 101,340；课程与教学协调员中位数 77,440 美元。同一调查中协调员的中位数较高。学历和教学经历是可另核的聘任条件，工资表无法解释中位数差额的成因。\n\n在国内谈具体岗位时，要分清编制内外与合同类型：公办学校按岗位等级与绩效工资发放，兼课、班主任、实训管理可能另计；民办学校与培训机构更看课时量与招生绩效。协调岗若属管理岗，还可能涉及职务津贴与考核周期。问清工资构成、绩效基数、兼课课时费与假期计薪方式，比看行业均值有用。",
      "certs": [
        {
          "name": "教师资格（按学校与学段核类别）",
          "officialScope": "《教师资格条例》把教师资格分为若干类别，中等职业学校教师资格与中等职业学校实习指导教师资格分别设立，取得后按类别在相应学校任教。",
          "workplaceBoundary": "资格类别与任教学校、学段绑定，跨类别任教要另行取得；有证不等于学校会安排你上某门专业课，专业课还常看行业经历。",
          "verificationTips": "先看招聘公告要求哪一类教师资格，再核自己的证书类别与任教学科是否对得上。",
          "officialLinks": [
            {
              "label": "教师资格条例",
              "href": "https://www.moe.gov.cn/jyb_sjzl/sjzl_zcfg/zcfg_jyxzfg/202204/t20220422_620496.html",
              "note": "教师资格分类、取得与适用学校的规定。"
            }
          ]
        },
        {
          "name": "专业课相关的技能或行业经历证明",
          "officialScope": "职业技术教育专业课常要求与所教专业相关的行业经历或技能水平证明，具体要求由学校与地方教育部门在招聘中列明。",
          "workplaceBoundary": "这类证明属于岗位条件，不等于执业许可；不同学校对年限与形式的要求差别很大，须逐条核对公告。",
          "verificationTips": "把公告里的“相关行业经历”“技能等级”原文抄下来，再问人事认定口径。"
        },
        {
          "name": "课程协调岗：无一一对应资格证",
          "officialScope": "公开职业资料没有给出与课程与教学协调员一一对应的资格证；实际聘用条件由学校设定，常见要求包括教学经历、教研成果或兼任管理职务。",
          "workplaceBoundary": "若该岗兼课，仍须具备相应教师资格；不兼课也不代表可以替代任课教师给学生评分。",
          "verificationTips": "问清岗位是否兼课、是否属管理岗、考核由谁做，再判断与自己的资格是否匹配。"
        }
      ],
      "interviewChecklistTitle": "谈待遇前先问清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "岗位性质",
          "question": "这个岗位是编制内、合同制还是劳务派遣？协调岗是否属管理岗，考核周期多长？"
        },
        {
          "label": "课时与绩效",
          "question": "周课时多少？超课时、实训管理与班主任工作怎么计？绩效基数含哪些项目？"
        },
        {
          "label": "资格要求",
          "question": "公告要求哪一类教师资格？专业课的行业经历如何认定，需要什么证明？"
        }
      ]
    },
    "checklist": {
      "title": "两栏清单：想练什么、能接受什么",
      "summary": "技能与工作条件分开勾。想站稳讲台的人，也要确认学校给不给备课与实训准备时间；想做校准的人，不必接受长期兼课加行政两头压。",
      "skillsHeading": "我想练的技能",
      "skillsOptions": [
        {
          "id": "rubric-writing",
          "track": "roleA",
          "label": "把评分要点写到别人也能用",
          "summary": "愿意把“证据够不够”写成可观察的标准，而不是凭经验判断。",
          "interviewQuestions": [
            "学校有没有统一的评分要点模板？新教师的评分会不会被抽查？"
          ]
        },
        {
          "id": "feedback",
          "track": "roleA",
          "label": "给出学生能照着改的反馈",
          "summary": "愿意指出具体位置与改法，而不是只写“依据不足”。",
          "interviewQuestions": [
            "作业反馈是书面还是面批？一个班多少人？"
          ]
        },
        {
          "id": "calibration",
          "track": "roleB",
          "label": "把分歧收敛成一条可执行条款",
          "summary": "愿意用匿名样例试评，把“各有道理”变成能写进标准的表述。",
          "interviewQuestions": [
            "跨班校准多久做一次？分歧最后由谁裁定？"
          ]
        },
        {
          "id": "follow-through",
          "track": "roleB",
          "label": "跟进新版是否真的落地",
          "summary": "愿意在启用后回看执行情况，而不是发完文件就算完成。",
          "interviewQuestions": [
            "新版启用后有没有回访机制？不执行时怎么处理？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "grading-load",
          "track": "roleA",
          "label": "集中批改与期末高峰",
          "summary": "能接受交作业与期末阶段评分量陡增，并在假期前后处理补考与复核。",
          "interviewQuestions": [
            "一位教师带几个班？期末评分有没有集中安排的时间？"
          ]
        },
        {
          "id": "workshop-safety",
          "track": "roleA",
          "label": "实训现场的安全责任",
          "summary": "能接受带操作课时盯设备与人身安全，并承担相应的管理责任。",
          "interviewQuestions": [
            "实训课的师生比是多少？设备维护由谁负责？"
          ]
        },
        {
          "id": "committee-work",
          "track": "roleB",
          "label": "大量会议与材料",
          "summary": "能接受听课、开会与报告撰写占据大量时间，成果不直接体现在课堂上。",
          "interviewQuestions": [
            "一年要交哪些材料？有没有固定的评估周期？"
          ]
        },
        {
          "id": "no-authority",
          "track": "roleB",
          "label": "有建议权没有决定权",
          "summary": "能接受提案要经别人确认，落地靠沟通而不是指令。",
          "interviewQuestions": [
            "修订提案的确认链条是怎样的？被否时如何留档？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿上学期一次评分争议举例：谁发现的、怎么校准、最后谁定版？"
      ],
      "crossTrackNote": "两栏分属不同岗位也有用。用真实的评分表、校准记录与教研安排，判断这个岗位是否同时符合你的技能兴趣与工作条件。",
      "offlinePrintHint": "打印后用两种记号分别勾技能与条件，再把学校的定版流程画在空白处。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：两份作品，一条修订",
      "summary": "全程纸面完成。先对照两份样稿找出可核证据和评分定义的缺口，再写校准议程和定版建议，注明签核人。",
      "publicLinksHeading": "可以查的公开原件：",
      "publicLinks": [
        {
          "label": "教师资格条例",
          "href": "https://www.moe.gov.cn/jyb_sjzl/sjzl_zcfg/zcfg_jyxzfg/202204/t20220422_620496.html",
          "note": "教师资格分类与适用学校，可用于核对岗位前提。"
        },
        {
          "label": "O*NET 25-2032.00 任务条目",
          "href": "https://www.onetonline.org/link/details/25-2032.00",
          "note": "用于对照职业技术教育教师职责，不代表中国大陆准入。"
        },
        {
          "label": "O*NET 25-9031.00 任务条目",
          "href": "https://www.onetonline.org/link/details/25-9031.00",
          "note": "用于对照课程协调职责。"
        }
      ],
      "factSummaryHeading": "模拟评分材料：",
      "taskA": {
        "title": "教师轨 · 本班评分单",
        "instruction": "分别写样稿中的可核材料与缺项。指出评分表缺哪条定义，说明为何暂不报分。"
      },
      "taskB": {
        "title": "协调轨 · 校准议程",
        "instruction": "写四行：待校准的要点、试评安排、需要收集的证据、修订提案与确认人。不得在议程里直接改学生分数。"
      },
      "rubricTitle": "自查要点",
      "rubricHeading": "共同两项加所选一轨",
      "rubricPassRule": "共同两项与所选一轨全部做到，才算完成。",
      "rubricItems": [
        "共同一｜评语指向作品中的具体位置，不用“较好”“不足”这类空话。",
        "共同二｜指出要点本身的模糊处，而不是把分歧归因于学生水平。",
        "教学轨｜引用已有栏目并标明缺项，不编总分。",
        "协调轨｜给出校准步骤、证据清单与确认人，不改动已给出的分数。"
      ],
      "sampleAnswerALabel": "教师轨样答：",
      "sampleAnswerA": "样稿一的报价栏有单价及供应商、数量栏未给，无法复算总额。样稿二列价格和数量、未给来源，金额能试算而出处不可查。原表既未定义何谓数据可核，也没有分值及样稿完整内容，因此先写形成性意见，将评分尺度交教学负责人确定。",
      "sampleAnswerBLabel": "协调轨样答：",
      "sampleAnswerB": "校准议程（纸面模拟）：待校准要点—数据可核是否要求来源与用量同时具备。试评安排—两班各抽 5 份匿名样例，两位教师独立打分后比对。需收集证据—分差分布、各自引用的课程目标原句、学生常见缺项。修订提案—将要点改为“来源与用量须同时可核，缺一项按半分计”，并写明启用批次。确认人—课程负责人；协调岗只提交提案，不改任何学生的既有分数。 匿名样稿一缺数量栏，匿名样稿二缺来源栏；两项都记进本次校准的待比较列。",
      "showPublicLinkNotes": true,
      "factSummary": "纸面设定。 作业为“某零件小批量成本报告”。评分要点只有四项：结构完整、数据可核、说明清楚、结论可行。样例一：列出材料单价与供应商，未给用量。样例二：列出单价与用量，未注明来源。\n\n已知条件。 两份样例都来自同一专业方向的两个班，提交时间相差三天；课程目标原文未界定“数据可核”是否要求同时具备来源与用量。\n\n模拟流程：课程负责人核准评分说明；后续可提议用去标识样稿校准。新规则只适用于明确公布后收件的批次。"
    },
    "tools": {
      "title": "教书还是做课程：先看你要签哪张单",
      "summary": "先看手上是哪份材料：一份教师招聘公告、一份校内岗位说明，还是只有一个“想教书”的念头。四个入口各解决一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "手动选一个教学岗和一个课程管理岗，逐项看任务与工作环境。",
          "purposeHint": "两个岗位都写“教学相关”，却分不清谁给分、谁定标准时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把要问的资格类别、课时安排与定版流程写成一页。",
          "purposeHint": "试做之后想追问学校实际流程，但怕面谈时问漏。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意长期带班教学，还是做研究、协调与推动改进。",
          "purposeHint": "还没定方向，只知道想留在教育现场时先做这一项。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的课时强度、会议密度与没有决定权的工作方式。",
          "purposeHint": "两个方向都不排斥，但不确定自己受不受得了大量协调工作。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "高中职业技术教育教师",
          "href": "/zh/career/jobs/career-technical-education-teachers-secondary-school"
        },
        {
          "label": "课程与教学协调员",
          "href": "/zh/career/jobs/instructional-coordinators"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "职业技术教育教师和课程协调员怎么选？",
        "answer": "看你更愿意对什么负责。愿意对一群学生的成绩与成长负责、喜欢站在实训现场，就走教师方向，前提是先拿到对应类别的教师资格；更愿意比较各班做法、推动标准一致，就走协调方向，但要接受提案需经别人确认、成果不直接体现在课堂上。"
      },
      {
        "id": "who-grades",
        "question": "跨班统一评分后，谁给学生打分？",
        "answer": "仍是任课教师。统一的是评分要点与证据标准，不是把打分权收上去。协调岗能组织试评、记录分歧、提出修订，确认权在学校课程负责人或教学管理部门；任何改动都要说明从哪批学生开始适用、是否追溯。"
      },
      {
        "id": "cn-entry",
        "question": "在中国大陆做职教教师，需要什么资格？",
        "answer": "核心是教师资格，且类别要与任教学校、学段对应；中等职业学校教师资格与实习指导教师资格分别设立。专业课还常要求相关行业经历或技能水平证明，具体由学校在招聘中列明。协调岗没有一一对应的资格证，条件由学校设定，兼课仍需相应教师资格。"
      },
      {
        "id": "pay",
        "question": "两个岗位的工资能比较吗？",
        "answer": "公开统计不能。教育行业 2025 年城镇非私营单位年平均 133,539 元、私营 63,908 元，这是两岗共用的行业背景，表内没有两份职业各自的工资。在同一地区、同一类型学校比较聘书时，核对聘用方式、岗位等级、课时量与是否兼任管理职务。\n\n同地区同聘期，用保证月数折算基本工资，实训带班、假期和培训加给另列。教学看能否设计评分并提供反馈，协调看试评校准、教师支持和制度落地。只整理材料、不参与反馈或校准的岗位，对下一职级帮助有限。"
      },
      {
        "id": "automation",
        "question": "评分软件和 AI 工具能替这两岗做哪些事？",
        "answer": "能接手的是整理与提示：按要点生成评分草稿、统计各班分数分布、把常见缺项归类、提醒校准时间。不能接手的是判断与责任：这份作品的证据够不够、要点该怎么改、新版从哪批学生开始用。工具可以给出初评，签字与定版仍由人完成，也没有证据支持用某个比例描述替代程度。"
      },
      {
        "id": "switch",
        "question": "两者之间转岗，哪些经验能带走？",
        "answer": "教师转协调，能带走的是课堂经验、评分记录与对学生的了解，要补的是跨班比较方法与教师培训技巧；协调岗回课堂，能带走的是对标准的整体把握，要补的是具体课程设计、带班经验与任教资格。转之前先用目标岗位的真实材料做一次纸面任务，看自己是否愿意长期做这类工作。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-qualification",
        "title": "中国大陆教师资格与岗位条件",
        "links": [
          {
            "label": "教师资格条例",
            "href": "https://www.moe.gov.cn/jyb_sjzl/sjzl_zcfg/zcfg_jyxzfg/202204/t20220422_620496.html",
            "note": "教师资格分类、取得与适用学校的规定。"
          },
          {
            "label": "职业分类大典发布信息",
            "href": "https://rsj.xlgl.gov.cn/rsj/zwgk/gsgg/2025042911363847198/2025042911360419576.pdf",
            "note": "职业分类依据，可用于核对岗位归属。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计口径",
        "links": [
          {
            "label": "2025 年城镇单位年平均工资表（国家统计局）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "教育行业：非私营 133,539 元、私营 63,908 元，行业口径，未分职业。"
          },
          {
            "label": "国家统计局｜2025 年工资数据解读",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "统计范围与可比口径说明。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜25-2032.00",
            "href": "https://www.onetonline.org/link/details/25-2032.00",
            "note": "美国职业技术教育教师任务条目，不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜25-9031.00",
            "href": "https://www.onetonline.org/link/details/25-9031.00",
            "note": "美国课程与教学协调员任务条目。"
          },
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "美国工资调查入口，仅作方法参考。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "career-technical-education-teachers-secondary-school-vs-instructional-coordinators",
    "locale": "en",
    "title": "CTE Teachers vs. Instructional Coordinators: Who Owns the Cross-Class Rubric",
    "shortTitle": "CTE teachers vs. instructional coordinators",
    "description": "Two sections run the same assignment and two teachers read the evidence differently. This comparison separates who grades, who may revise the rubric, how the record is kept, and where the credential requirements diverge.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The teacher of record grades the section, using student work against the course objectives. Whether sections should share one evidence standard, and when a new version takes effect, is proposed by whoever carries the instructional coaching or curriculum role and then confirmed through the school's own approval path. A coordinator can run calibration and write the revision, but cannot award a student's grade; a teacher can flag a weak rubric and submit samples, but cannot declare a schoolwide change.",
      "roleA": {
        "badgeTitle": "CTE teacher, secondary",
        "riasecLabel": "Holland top 3 SCA · profile code S",
        "aliases": "Postings may say career and technical education teacher, trades instructor, or CTE instructor. The same program can sit under a comprehensive high school, an area technical center, or a district career academy.",
        "keywords": "Course objectives, shop demonstration, scoring evidence, classroom management"
      },
      "roleB": {
        "badgeTitle": "Instructional coordinator",
        "riasecLabel": "Holland top 3 SEI",
        "aliases": "Titles vary widely: curriculum coordinator, instructional coach, program specialist, assessment coordinator. Whether the job includes a teaching load changes the week entirely.",
        "keywords": "Cross-class calibration, anchor papers, rubric revision, teacher training"
      },
      "interviewBoundaryTitle": "Three questions to settle before you accept",
      "interviewBoundaryQuestions": [
        "Is the rubric issued by the district or written by the teacher, and what approval does a change need?",
        "Does this coordinator role carry a teaching load, and if so do those sections join the calibration cycle?",
        "Does a calibration decision apply retroactively to grades already issued?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report S and SEI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One assignment, from section grading to a shared standard",
      "summary": "Split grading into two lines. One runs inside a section and produces a defended score. The other compares sections and turns disagreement into a workable revision. They meet at the question of which cohort first uses the new version.",
      "ariaLabel": "How CTE teacher grading and coordinator calibration divide and hand off",
      "leftZoneTitle": "Teacher side",
      "leftSteps": [
        {
          "title": "Set the task",
          "detail": "Build the assignment and its evidence criteria from the course objectives, then publish them"
        },
        {
          "title": "Score with evidence",
          "detail": "Mark the location of the evidence in each submission and record why points came off"
        },
        {
          "title": "Escalate the gap",
          "detail": "Anonymize the ambiguous samples and send them into the calibration cycle"
        }
      ],
      "centerZoneTitle": "One rubric and one sample set",
      "upperBridge": {
        "title": "Approved revision to teachers",
        "line1": "New criteria and scope",
        "line2": "Which cohort starts first"
      },
      "lowerBridge": {
        "title": "Work samples to the coordinator",
        "line1": "Anonymized work and criteria",
        "line2": "Where the rubric ran out"
      },
      "rightZoneTitle": "Coordinator side",
      "rightSteps": [
        {
          "title": "Collect and compare",
          "detail": "Gather section records and samples, and locate where the same criterion produced different scores"
        },
        {
          "title": "Run calibration",
          "detail": "Set up blind scoring, log the disagreements, and draft a revision rather than rescoring"
        },
        {
          "title": "Submit and follow up",
          "detail": "Send the draft for approval, then confirm version, start date and adoption"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences to weigh before choosing a side",
      "summary": "Both jobs live inside instruction, but one answers for a set of student grades and the other for consistency across sections. Rows compare authority, records, deliverables, rhythm, load, entry and friction.",
      "roleAColumn": "CTE teacher",
      "roleBColumn": "Instructional coordinator",
      "expandButtonLabel": "Show 2 more: How entry is checked, Most underrated friction",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "authority",
          "dimension": "Who decides this time",
          "roleA": "The teacher of record awards the grade against the objectives, and a grade appeal follows the school's review process rather than a colleague's opinion.",
          "roleB": "The coordinator proposes a shared standard and a start date; an administrator or curriculum director confirms it. Coordinators do not unilaterally change a student's grade.",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "What the record captures",
          "roleA": "Assignment brief, evidence criteria, the location of evidence in each submission, and the reason for each deduction.",
          "roleB": "Score distributions by section, blind scoring results, a disagreement log, the revision version and the cohort it applies to.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What you hand over",
          "roleA": "A grade and feedback a student and parent can follow, backed by work that can be re-examined.",
          "roleB": "A calibration memo plus a revision, stating what changes, why, and who it starts with.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Where and how fast",
          "roleA": "Driven by the bell schedule and shop rotations, with grading piling up at submission and term end.",
          "roleB": "Driven by the school calendar, with observations, meetings and document work clustered around review cycles.",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "Physical and emotional demands",
          "roleA": "Standing through lab sessions, watching for safety, and managing a wide range of student readiness.",
          "roleB": "Heavy reading and meeting load, negotiating between adults who each believe their reading is defensible.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is checked",
          "roleA": "A state CTE certificate or credential, often with a work-experience route that substitutes industry hours for some coursework.",
          "roleB": "Typically a teaching background plus a graduate degree; this page found no separate coordinator license to point to, so the district posting governs.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Most underrated friction",
          "roleA": "Two teachers reading the same rubric differently is visible to students within a day.",
          "roleB": "A revision has no force of its own; adoption depends on teacher buy-in and administrative follow-through.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "The same cost report, two different scores",
      "summary": "Paper scenario: two sections complete the same cost-report assignment. One teacher accepts a cited supplier as sufficient evidence; the other requires quantities as well. The coordinator receives both sets.",
      "triggerLabel": "Same task, different reading: ",
      "triggerBody": "Section A sample: unit prices and a supplier listed, no quantities, scored 82 with the note that sourcing was clear. Section B sample: unit prices and quantities listed, no cited source, scored 68 with the note that evidence was insufficient. Each teacher says the score follows the objectives.",
      "triggerCaveat": "Sections, scores and work content are paper constructs for practising calibration. They do not describe any real school's grading policy.",
      "rows": [
        {
          "stage": "Confirm the facts",
          "roleLabel": "Teacher of record",
          "tone": "roleA",
          "verifiedFacts": "Both samples trace to a named student and submission date. The rubric line on cost evidence says only that sourcing must be explained, and never mentions quantities.",
          "openGaps": "The objective does not define complete evidence, so both readings are defensible on the text as written.",
          "actionAndApproval": "Score against the current rubric, record the reasoning, and escalate the ambiguous wording instead of adjusting the grade quietly."
        },
        {
          "stage": "Run calibration",
          "roleLabel": "Coordinator (calibration)",
          "tone": "roleB",
          "verifiedFacts": "Records and samples from both sections are anonymized, and the spread concentrates on whether quantities are required.",
          "openGaps": "No third reader has scored this set, so there is no evidence about which reading matches the intent of the objective.",
          "actionAndApproval": "Run blind scoring, log the disagreement, draft a revision, and route it for approval without rescoring any student."
        },
        {
          "stage": "Set the version",
          "roleLabel": "Curriculum director, simulated",
          "tone": "roleA",
          "verifiedFacts": "The draft proposes requiring source and quantity together, supported by the scoring spread.",
          "openGaps": "The director has yet to document advance notice and the first submission group. Issued grades stay as recorded.",
          "actionAndApproval": "The director approves the version for the first submission group after advance notice. The old version stays with issued grades."
        }
      ],
      "recoveryAcceptanceTitle": "What has to be true before the new version runs",
      "recoveryAcceptanceCriteria": "Keep the evidence criterion, differences in trial scoring and the first eligible group in writing. After instructor calibration, use the revised rubric for submissions notified in advance. Keep issued grades under the original rubric.",
      "defenseLayerNote": "Grading authority and standard-setting authority are separate: teachers answer for student grades, coordinators for consistency, and the school for confirming a version. Blur them and an appeal has nothing to test."
    },
    "payAndCerts": {
      "title": "Pay and credentials: comparable medians, different entry gates",
      "summary": "Both occupations appear in the same May 2025 wage release at occupational level, so the medians can be read together. The entry requirements behind them are not comparable at all.",
      "salaryHeading": "What the two medians show",
      "salaryBody": "OEWS puts the median annual wage for secondary career and technical education teachers at $66,270, with $60,590 at the 25th percentile, $80,060 at the 75th, $50,040 at the 10th and $101,340 at the 90th, across 111,420 wage and salary jobs.\n\nInstructional coordinators show a median of $77,440, across 248,700 jobs, with BLS projecting about 1.6 percent growth over 2025-2035 and roughly 23,100 annual openings. BLS reports the national annual 10th, 25th, 50th, 75th and 90th percentiles for Instructional Coordinators at $47,980, $60,780, $77,440, $98,820, $121,670, respectively.\n\nThe national coordinator median exceeds the secondary CTE teacher median by $11,170. The survey does not attribute the difference to career stage, degree or district. BLS entry profiles list graduate study and related experience for coordinators. Compare that time and tuition with the teacher route, then apply the actual terms and local salary schedule to the same contract length.",
      "certs": [
        {
          "name": "State CTE teaching certificate or credential",
          "officialScope": "CTE teachers are licensed by the state, and many states run a separate route that accepts documented industry experience in place of some educator preparation coursework.",
          "workplaceBoundary": "The credential names the subjects and grade levels you may teach. A strong industry background does not by itself authorize a classroom assignment.",
          "verificationTips": "Check the state's CTE route and the specific subject codes on the certificate against the posting, then confirm the district accepts the industry-hours documentation.",
          "officialLinks": [
            {
              "label": "Washington OSPI CTE teacher certification",
              "href": "https://ospi.k12.wa.us/certification/first-time-certification/cte-teacher",
              "note": "Example of a state CTE certification route."
            },
            {
              "label": "Washington industry-experience route handout",
              "href": "https://ospi.k12.wa.us/sites/default/files/2026-09/handout-cteexperienceroutebusinessindustry-9-2026.pdf",
              "note": "How documented industry experience substitutes for preparation."
            }
          ]
        },
        {
          "name": "Designated Subjects CTE credential (California)",
          "officialScope": "The California Commission on Teacher Credentialing issues designated subjects credentials for CTE assignment areas, with the leaflet setting out requirements for each subject.",
          "workplaceBoundary": "Authorization is limited to the subjects listed on the credential and to the assignment settings the commission authorizes.",
          "verificationTips": "Read the leaflet for the subject area first, then check the commission's authorizing-documents page for the assignment you would actually hold.",
          "officialLinks": [
            {
              "label": "CTC leaflet CL-888",
              "href": "https://www.ctc.ca.gov/credentials/leaflets/cl-888/",
              "note": "Requirements for designated subjects CTE credentials."
            },
            {
              "label": "Documents authorizing CTE assignments",
              "href": "https://www.ctc.ca.gov/employers/assignment-resources/settings/cte/documents-authorizing/",
              "note": "Which documents cover which CTE assignments."
            }
          ]
        },
        {
          "name": "Coordinator role: no separate license identified",
          "officialScope": "This page found no standalone licence for instructional coordinators. Postings typically state their own combination of teaching experience, a graduate degree and, in some districts, an administrative credential for supervisory duties; state assignment documents can also name coordinator roles without creating a separate licence category.",
          "workplaceBoundary": "If the role supervises staff or evaluates teachers, an administrative credential may be required; if it only coaches, a teaching license plus experience often suffices.",
          "verificationTips": "Ask whether the position evaluates personnel, and read the posting for the exact credential wording rather than assuming a teaching license is enough."
        }
      ],
      "interviewChecklistTitle": "Three questions before you discuss the salary schedule",
      "interviewChecklistQuestions": [
        {
          "label": "Placement",
          "question": "Where would I land on the salary schedule, and do industry years count toward placement?"
        },
        {
          "label": "Extra duty",
          "question": "Are stipends paid for advising a student organization, running the shop, or summer program work?"
        },
        {
          "label": "Credential cost",
          "question": "Who pays for the credential program, exams and renewal, and is there a service obligation attached?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: craft you want, conditions you can hold",
      "summary": "Wanting a classroom does not oblige you to accept unpaid shop upkeep, and wanting to coach teachers does not oblige you to accept a role with responsibility but no authority. Mark the columns separately.",
      "skillsHeading": "Craft worth developing",
      "skillsOptions": [
        {
          "id": "rubric",
          "track": "roleA",
          "label": "Writing a rubric someone else can apply",
          "summary": "You would turn a vague standard into observable evidence instead of relying on feel.",
          "interviewQuestions": [
            "Does the school share a rubric template, and are new teachers' scores sampled for consistency?"
          ]
        },
        {
          "id": "feedback",
          "track": "roleA",
          "label": "Feedback a student can act on",
          "summary": "You point to the exact place and the fix, rather than writing that evidence is weak.",
          "interviewQuestions": [
            "Is feedback written, conferenced, or both, and how many students are in a section?"
          ]
        },
        {
          "id": "converge",
          "track": "roleB",
          "label": "Turning disagreement into one clause",
          "summary": "You use blind scoring to convert two defensible readings into wording both can apply.",
          "interviewQuestions": [
            "How often does calibration run, and who breaks a tie?"
          ]
        },
        {
          "id": "adoption",
          "track": "roleB",
          "label": "Checking whether the change actually landed",
          "summary": "You follow up after the memo instead of treating issuance as completion.",
          "interviewQuestions": [
            "Is there a follow-up visit after a revision, and what happens if a team ignores it?"
          ]
        }
      ],
      "conditionsHeading": "Conditions worth accepting",
      "conditionsOptions": [
        {
          "id": "grading-peaks",
          "track": "roleA",
          "label": "Grading that arrives in waves",
          "summary": "You can absorb the submission and term-end crush and still handle appeals afterwards.",
          "interviewQuestions": [
            "How many sections per teacher, and is protected grading time built into the calendar?"
          ]
        },
        {
          "id": "shop-safety",
          "track": "roleA",
          "label": "Safety responsibility in a lab",
          "summary": "You accept watching equipment and bodies at once, and the accountability that comes with it.",
          "interviewQuestions": [
            "What is the student-to-instructor ratio in lab, and who maintains the equipment?"
          ]
        },
        {
          "id": "meetings",
          "track": "roleB",
          "label": "Meetings and documents",
          "summary": "You accept that observation, meetings and reporting consume the week, with little visible output.",
          "interviewQuestions": [
            "What documentation cycles exist, and when do they fall in the year?"
          ]
        },
        {
          "id": "influence-only",
          "track": "roleB",
          "label": "Influence without authority",
          "summary": "You accept that proposals need approval and adoption depends on persuasion.",
          "interviewQuestions": [
            "Who signs off on a revision, and what happens to a rejected proposal?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take the last grading dispute: who noticed it, how was it calibrated, and who set the final version?"
      ],
      "crossTrackNote": "The columns apply across both jobs. Use a real rubric, a calibration log and the meeting calendar to test whether a specific opening fits your craft and your conditions.",
      "offlinePrintHint": "Print the page, mark the two columns with different symbols, and sketch the approval chain in the margin."
    },
    "desktopExercise": {
      "sectionTitle": "A 5-minute paper exercise: two submissions, one revision",
      "summary": "Work entirely on paper. Identify checkable evidence and the missing scoring definition in the two submissions. Draft a calibration agenda and a version recommendation, and name the approver.",
      "publicLinksHeading": "Sources you can check: ",
      "publicLinks": [
        {
          "label": "BLS CTE teachers overview",
          "href": "https://www.bls.gov/ooh/education-training-and-library/career-and-technical-education-teachers.htm",
          "note": "Duties, preparation and pay for the teaching role."
        },
        {
          "label": "O*NET 25-2032.00",
          "href": "https://www.onetonline.org/link/details/25-2032.00",
          "note": "Task statements for secondary CTE teachers."
        },
        {
          "label": "O*NET 25-9031.00",
          "href": "https://www.onetonline.org/link/details/25-9031.00",
          "note": "Task statements for instructional coordinators."
        }
      ],
      "factSummaryHeading": "Simulated scoring packet: ",
      "taskA": {
        "title": "Teacher track: section scoring sheet",
        "instruction": "Identify the evidence and missing item in each sample. Identify the scoring criterion with no agreed definition and explain why no numeric grade can be assigned."
      },
      "taskB": {
        "title": "Coordinator track: calibration agenda",
        "instruction": "Write four lines: the criterion under review, the blind scoring plan, the evidence to collect, and the proposal with its approver. Do not rescore any student in the agenda."
      },
      "rubricTitle": "Self-check",
      "rubricHeading": "Two shared items plus one track",
      "rubricPassRule": "Both shared items and every item in your chosen track must be met.",
      "rubricItems": [
        "Shared one: every comment cites a location in the work, not a general impression.",
        "Shared two: name the weakness in the rubric instead of blaming student ability.",
        "Teacher | Cite the available entries and missing evidence without inventing a score.",
        "Coordinator track: give the steps, the evidence list and the approver without touching issued grades."
      ],
      "sampleAnswerALabel": "Teacher track sample: ",
      "sampleAnswerA": "In sample one, the quote lists unit prices and a supplier but no quantities, so the total is not reproducible. Sample two provides prices and quantities but no source, so the number can be checked without verifying its basis. The rubric gives no points scale and does not define verifiable data. Record feedback only, flag both omissions and refer the scoring rule to the program lead.",
      "sampleAnswerBLabel": "Coordinator track sample: ",
      "sampleAnswerB": "Calibration agenda, paper exercise: criterion under review - whether verifiable data requires source and quantities together. Plan - draw five anonymized samples per section and have both teachers score independently before comparing. Evidence - spread by criterion, the objective sentences each teacher cited, and the missing elements students repeat. Proposal - require both elements and record a half-credit rule for partial evidence, with a named starting cohort. Approver - mock program lead; the coordinator submits and does not alter issued grades. Mark the missing quantities field in sample one and the absent source field in sample two in the calibration grid.",
      "showPublicLinkNotes": true,
      "factSummary": "Paper construct. Assignment: a small-batch cost report for a machined part. Rubric has four lines only: structure, verifiable data, clarity, feasible conclusion. Sample one lists unit prices and a supplier but no quantities. Sample two lists prices and quantities but no source.\n\nGiven conditions. Both samples come from two sections of the same program, submitted three days apart. The objective never says whether verifiable data requires both a source and quantities.\n\nThe mock program lead approves rubric changes. A coordinator can propose a blind review using anonymized work. Apply any new rule only to a cohort told about it in advance."
    },
    "tools": {
      "title": "Pick the entry that matches where you are stuck",
      "summary": "Decide what you are holding: a teaching posting, an internal role description, or just the intention to work in a school. Each entry answers one of those.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Role comparison workspace",
          "description": "Choose one classroom role and one curriculum role, then compare duties and working conditions.",
          "purposeHint": "Both postings say instruction, and you cannot tell who grades versus who sets the standard.",
          "ctaLabel": "Compare the roles",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action sheet",
          "tone": "accent",
          "title": "Question sheet for interviews",
          "description": "Write down the credential category, teaching load and approval chain questions before you walk in.",
          "purposeHint": "The exercise surfaced questions you will forget under pressure.",
          "ctaLabel": "Take the sheet",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Interest type self-check",
          "description": "See whether you lean toward teaching a group or toward analysing practice across classrooms.",
          "purposeHint": "You know you want to stay in education but not in which capacity.",
          "ctaLabel": "View my type",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Work style planning inventory",
          "description": "Sort out how much meeting load and influence-without-authority work you can sustain.",
          "purposeHint": "Both appeal, but you are unsure about a calendar full of coordination.",
          "ctaLabel": "Check the fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual profiles",
      "profileLinks": [
        {
          "label": "Career and technical education teachers",
          "href": "/en/career/jobs/career-technical-education-teachers-secondary-school"
        },
        {
          "label": "Instructional coordinator (25-9031)",
          "href": "/en/career/jobs/instructional-coordinators"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between teaching and coordinating?",
        "answer": "Choose the accountability you want. Teaching means answering for one group of students, their work and their safety in a lab, and it needs a state CTE credential for the subjects you would teach. Coordinating means answering for consistency across sections, with proposals that need someone else's approval, and it usually follows several years of teaching."
      },
      {
        "id": "who-grades",
        "question": "If sections share a rubric, who actually assigns the grade?",
        "answer": "The teacher of record, always. Calibration aligns the evidence standard, not the authority to grade. A coordinator can run blind scoring, log the disagreement and draft new wording, while a director or curriculum lead confirms the version and states which cohort it covers."
      },
      {
        "id": "entry",
        "question": "What credentials does each role need?",
        "answer": "CTE teachers need a state certificate or credential naming their subjects and grade levels, and many states accept documented industry experience in place of some preparation coursework. For coordinators this page found no separate license; districts set their own mix of teaching experience, a graduate degree and, where the role evaluates staff, an administrative credential."
      },
      {
        "id": "pay",
        "question": "Can the two salaries be compared?",
        "answer": "Yes at the level of national medians from the same May 2025 release: $66,270 for secondary CTE teachers and $77,440 for instructional coordinators. BLS lists different entry preparation for the two jobs, but the wage figures do not isolate how education or experience affects the gap. Neither median predicts a district placement, which follows a published salary schedule.\n\nCompare the same district and appointment length, using guaranteed salary months or paid hours. Show summer work, lab coverage and professional-development pay separately. Teaching grade can reflect assessment design and feedback. Coordination grade can reflect calibration and adoption. Materials entry alone gives little evidence of either responsibility."
      },
      {
        "id": "automation",
        "question": "What can grading software and AI tools take over here?",
        "answer": "They handle preparation and pattern work: drafting a first pass against a rubric, charting score distributions, clustering the errors students repeat, and reminding people that calibration is due. They cannot decide whether this submission meets the standard, whether the rubric should change, or which cohort starts on the new version. A tool can produce a draft; a person signs the grade and the version."
      },
      {
        "id": "switch",
        "question": "What carries over when moving between the two?",
        "answer": "A teacher moving into coordination brings classroom credibility, scoring records and knowledge of where students struggle, and needs to add cross-class analysis and adult coaching. A coordinator returning to the classroom brings a system view, and needs current subject content, lab management and the right credential. Test it with one real task from the target role before committing."
      }
    ],
    "sourceGroups": [
      {
        "id": "credentials",
        "title": "Credential sources",
        "links": [
          {
            "label": "California CTC leaflet CL-888",
            "href": "https://www.ctc.ca.gov/credentials/leaflets/cl-888/",
            "note": "Designated subjects CTE credential requirements."
          },
          {
            "label": "California CTE authorizing documents",
            "href": "https://www.ctc.ca.gov/employers/assignment-resources/settings/cte/documents-authorizing/",
            "note": "Which document covers which CTE assignment."
          },
          {
            "label": "Washington OSPI CTE certification",
            "href": "https://ospi.k12.wa.us/certification/first-time-certification/cte-teacher",
            "note": "State CTE certification route."
          },
          {
            "label": "Washington industry route handout",
            "href": "https://ospi.k12.wa.us/sites/default/files/2026-09/handout-cteexperienceroutebusinessindustry-9-2026.pdf",
            "note": "Industry experience as a preparation substitute."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection sources",
        "links": [
          {
            "label": "BLS OEWS data tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates for both occupations."
          },
          {
            "label": "O*NET local wages, 25-2032.00",
            "href": "https://www.onetonline.org/link/localwages/25-2032.00",
            "note": "Detailed annual percentiles for CTE teachers."
          },
          {
            "label": "BLS employment projections",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025-2035 growth and openings."
          },
          {
            "label": "O*NET table: Instructional Coordinators (25-9031.00)",
            "href": "https://www.onetonline.org/link/localwages/25-9031.00",
            "note": "United States annual wage row for Instructional Coordinators, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "occupation",
        "title": "Occupational profiles",
        "links": [
          {
            "label": "BLS CTE teachers chapter",
            "href": "https://www.bls.gov/ooh/education-training-and-library/career-and-technical-education-teachers.htm",
            "note": "Duties, work environment and preparation."
          },
          {
            "label": "O*NET 25-2032.00",
            "href": "https://www.onetonline.org/link/details/25-2032.00",
            "note": "Task statements for secondary CTE teachers."
          },
          {
            "label": "O*NET 25-9031.00",
            "href": "https://www.onetonline.org/link/details/25-9031.00",
            "note": "Task statements for instructional coordinators."
          }
        ]
      }
    ]
  },
  {
    "pairId": "career-technical-education-teachers-secondary-school-vs-instructional-coordinators",
    "locale": "zh-TW",
    "title": "技術型高中專業科目教師 vs 課程與教學統籌人員：一份跨班評分規準歸誰定",
    "shortTitle": "技術型高中專業科目教師 vs 課程與教學統籌人員",
    "description": "同一個群科的兩個班用同一份作業，兩位教師對評分依據的看法不同。本文比較誰給分、誰能改規準、紀錄怎麼留，以及兩邊的證照條件差在哪裡。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "自己班這門課的分數由授課教師打，依據是學生作品與課程目標；跨班要不要統一評分規準、新版什麼時候開始用，得由擔任課程或教學統籌職務的人提案，再經學校程序確認。教師可以提供樣本、指出分歧、參與試評，卻不能自行宣布全校換規準；統籌人員能安排校準、寫修訂建議，也不能替授課教師打某個學生的分數。",
      "roleA": {
        "badgeTitle": "技術型高中專業與技術科目教師",
        "riasecLabel": "何倫 前三維 SCA · 檔案碼 S",
        "aliases": "職缺常寫「專業科目教師」「實習科目教師」「技高群科教師」。同一個群科在不同學校可能歸教務處、實習處或建教合作業務單位管理。",
        "keywords": "課程目標、實習示範、作品評分、班級經營"
      },
      "roleB": {
        "badgeTitle": "課程與教學統籌人員",
        "riasecLabel": "何倫 前三維 SEI",
        "aliases": "職稱不統一：課程領導人、教學輔導教師、課程統籌、教務主任。是否兼課、是否帶行政職務，各校差別很大；督學屬教育行政機關的視導職，與校內課程統籌不是同一職務。",
        "keywords": "跨班校準、樣本試評、規準修訂、教師增能"
      },
      "interviewBoundaryTitle": "面談問清三件事：誰定規準、誰給分、誰核可",
      "interviewBoundaryQuestions": [
        "這門課的評分規準是學校統一發，還是授課教師自訂？修改要走什麼程序、由誰核可？",
        "這個職務要不要兼課？兼幾個班，兼課部分是否也要參與校準？",
        "跨班校準的結論，對已經送出的成績有沒有追溯效力？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 S 與 SEI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一份作業，從班內評分走到跨班規準",
      "summary": "把評分拆成兩條線：一條在班內完成，依課程目標給分並留下證據；一條跨班比較，把分歧收斂成可執行的修訂建議。兩條線在「新版從哪一屆開始用」這個點上合流。",
      "ariaLabel": "技術型高中教師評分與課程統籌人員跨班校準的分工與交接",
      "leftZoneTitle": "授課教師這一側",
      "leftSteps": [
        {
          "title": "定班內任務",
          "detail": "依課程目標設計作業與評分重點，向學生說明交付要求"
        },
        {
          "title": "評作品留證據",
          "detail": "逐份標出證據位置，寫明扣分理由，保留可複核的紀錄"
        },
        {
          "title": "報分歧與樣本",
          "detail": "把拿不準的樣本去識別化，送進校準討論"
        }
      ],
      "centerZoneTitle": "同一份評分規準與樣本集",
      "upperBridge": {
        "title": "校準意見回教師端",
        "line1": "新版重點與適用範圍",
        "line2": "從哪一屆學生開始適用"
      },
      "lowerBridge": {
        "title": "試評資料送課程協調端",
        "line1": "去識別化作品與評分依據",
        "line2": "班內執行遇到的難處"
      },
      "rightZoneTitle": "統籌人員這一側",
      "rightSteps": [
        {
          "title": "蒐集與比較",
          "detail": "彙整各班評分紀錄與樣本，找出同一重點下的給分差異"
        },
        {
          "title": "安排校準",
          "detail": "辦理匿名試評，記錄分歧點，形成修訂提案而不是直接改分"
        },
        {
          "title": "送核與追蹤",
          "detail": "把提案送課程負責人核可，明定版本與適用屆別並追蹤落實"
        }
      ]
    },
    "matrix": {
      "title": "選方向前，先把兩條線的差別攤開",
      "summary": "兩者都在教學現場，但一個對具體學生的成績負責，一個對跨班規準的一致性負責。下表按決定、紀錄、交付、節奏、負荷、入行與摩擦七項對照。",
      "roleAColumn": "技術型高中專業科目教師",
      "roleBColumn": "課程與教學統籌人員",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "這一次誰決定",
          "roleA": "班內成績由授課教師依課程目標評定；涉及成績申訴或更正，走學校規定的複核程序。",
          "roleB": "評分規準能否統一、新版何時啟用，由統籌職提案、課程負責人或教務單位核可，統籌職不單獨決定。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "紀錄的核心對象",
          "roleA": "作業要求、評分重點、每份作品的證據位置與扣分理由。",
          "roleB": "各班分數分布、樣本試評結果、分歧清單、修訂版本與適用屆別。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物長什麼樣",
          "roleA": "一份能向學生與家長說明的成績與回饋，加上可複核的作品紀錄。",
          "roleB": "一份校準報告加修訂提案，說明改哪一條、為什麼改、從哪一屆開始。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "依課表與實習安排走，評分集中在交作業與期末，常被壓在同一週。",
          "roleB": "依學期節點走，觀課、會議與資料整理穿插，忙閒取決於評鑑週期。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與情緒負荷",
          "roleA": "實習課要站著帶操作、盯安全，還要處理學生差異與家長溝通。",
          "roleB": "大量閱讀與會議，要在教師之間協調分歧，容易兩面不討好。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼核",
          "roleA": "一般途徑須具備中等學校職業類科（群科）教師證書；專業及技術科目另得依《高級中等學校專業及技術教師遴聘辦法》以相關業界經歷遴聘，適用條件以簡章與主管機關認定為準。",
          "roleB": "本頁封存資料未列與該職務一一對應的證照；實際條件多為教師證書加教學年資，或兼任行政職務。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "同一份作業，兩位教師對「證據夠不夠」看法不同，學生馬上會比較。",
          "roleB": "修訂沒有強制力，落實要靠教師認同與行政追蹤，推不動時只能反覆說明。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一份成本報告，兩個班給出不同分數",
      "summary": "紙面情境：兩個班做同一項成本報告作業，一位教師認為「有來源就算合格」，另一位要求「來源與用量都要對得上」。統籌人員收到分歧後辦理試評。",
      "triggerLabel": "同題不同判：",
      "triggerBody": "A 班樣本：列出材料單價與供應商，沒有用量；教師給 82 分，評語寫「來源清楚」。B 班樣本：列出單價與用量，未註明來源；教師給 68 分，評語寫「依據不足」。兩位教師都表示自己是依課程目標評分。",
      "triggerCaveat": "班級、分數與作品內容皆為紙面設定，只用來練習評分與校準流程，不代表任何學校的實際評分辦法。",
      "rows": [
        {
          "stage": "先核事實",
          "roleLabel": "授課教師（班內）",
          "tone": "roleA",
          "verifiedFacts": "兩份作品都能追溯到具體學生與繳交時間；評分重點中「費用依據」一條只寫「須說明來源」，沒寫是否必須含用量。",
          "openGaps": "課程目標原文對「依據完整」的界定不明確，兩位教師的理解都能自圓其說。",
          "actionAndApproval": "先依現行重點給分並寫明理由，把「重點表述不清」列為問題上報，不擅自改分。"
        },
        {
          "stage": "辦理試評",
          "roleLabel": "課程統籌人員",
          "tone": "roleB",
          "verifiedFacts": "兩個班的評分紀錄與樣本已去識別化；同一重點下的分差集中在「是否要求用量」這一點。",
          "openGaps": "沒有第三方評過這批樣本，無法判斷哪一種理解更貼近課程目標。",
          "actionAndApproval": "辦理匿名試評並記錄分歧，形成修訂提案；提案須送課程負責人核可，統籌人員不直接改任何學生的分數。"
        },
        {
          "stage": "定版與啟用",
          "roleLabel": "課程負責人（模擬）",
          "tone": "roleA",
          "verifiedFacts": "修訂提案指出重點需補「用量與來源同時可核」，並附上試評分差資料。",
          "openGaps": "等課程負責人寫明預先公告時點及首批收件範圍，已登成績保留。",
          "actionAndApproval": "課程負責人核可新版與公告後首批收件。已登成績保留原規準，統籌端留啟用紀錄。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下可以依新版執行",
      "recoveryAcceptanceCriteria": "規準、試評分歧及首批適用批次有書面紀錄。授課教師試評後，僅用於已預先通知的後續收件，已登成績沿用原規準。",
      "defenseLayerNote": "評分權與規準制定權分開：教師對學生分數負責，統籌人員對一致性負責，核可權在學校。三者混在一起，學生申訴時就沒有可核的依據。"
    },
    "payAndCerts": {
      "title": "薪資與證照：先分清楚職類資料與單一職缺",
      "summary": "勞動部職類別薪資調查公布到職類層級，本頁沒有取得這兩個職稱的單獨數字；美國資料只作境外參考，不能換算成臺灣的月給。",
      "salaryHeading": "職類平均能說明什麼，不能說明什麼",
      "salaryBody": "勞動部 114 年職類別薪資調查以工業及服務業全時受僱員工為範圍，公布到職類層級，且不含政府機關、小學以上各級學校與自營作業者。技術型高中教師與課程統籌人員在該調查中並未單獨成列，本頁因此不引用任何「本職稱平均月薪」，也不把不同職類的數字相減。\n\n境外參考可用美國 BLS 2025 年 5 月 OEWS 全國資料：技術型高中專業科目教師年薪中位數 66,270 美元（第 10 分位 50,040、第 90 分位 101,340），課程與教學統籌人員 77,440 美元。同一調查中，統籌人員的中位數高於專業科目教師。調查未估算學位與教學年資各自對薪資的影響。\n\n在臺灣比較聘書時，先核聘期和本薪，再看導師費、超鐘點或行政職責是否列入給付；若有招生或課程考核，也查是否另計。逐項問清給付條件、寒暑假是否計薪、授課節數及行政工時，避免把尚未寫入合約的加給算成固定收入。",
      "certs": [
        {
          "name": "中等學校職業類科教師證書，或專業及技術教師遴聘",
          "officialScope": "一般途徑須取得對應群科的中等學校教師證書並完成教育實習與檢定；技術型高中的專業及技術科目另得依《高級中等學校專業及技術教師遴聘辦法》，以相關業界經歷與專門技能遴聘。",
          "workplaceBoundary": "兩條路徑的適用科目、年限與審查方式不同，須依當年度簡章與主管機關認定；證書或遴聘都只對應特定群科，跨群科任教要另行取得。",
          "verificationTips": "先看招募公告寫的是「教師證」還是「遴聘」，再核自己的證書科目或業界年資是否符合該簡章。",
          "officialLinks": [
            {
              "label": "高級中等學校專業及技術教師遴聘辦法",
              "href": "https://edu.law.moe.gov.tw/LawContent.aspx?id=FL008709",
              "note": "專業及技術教師的遴聘條件與程序。"
            }
          ]
        },
        {
          "name": "相關業界經歷或技術能力證明",
          "officialScope": "技術型高中專業科目常要求與任教科目相關的業界經歷或技術能力證明，具體年限與形式由學校及主管機關在招募條件中列明。",
          "workplaceBoundary": "這類證明屬聘用條件，不是執業許可；不同學校對年限與證明的認定差別很大，須逐條核對公告。",
          "verificationTips": "把公告寫的「相關業界經歷」「技術能力」原文抄下來，再問人事認定方式。"
        },
        {
          "name": "課程統籌職：無一一對應證照",
          "officialScope": "本頁封存的臺灣資料未列與課程與教學統籌人員一一對應的證照；實際聘用條件多為教師證書加教學年資，或兼任行政職務。",
          "workplaceBoundary": "若該職兼課，仍須具備對應群科的教師證書；不兼課也不代表可以替代授課教師給學生評分。",
          "verificationTips": "問清職務是否兼課、是否列行政職、考核由誰辦理，再判斷與自身資格是否相符。"
        }
      ],
      "interviewChecklistTitle": "談待遇前先問清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "聘任型態",
          "question": "這個職缺是正式教師、代理代課還是約聘？統籌職是否列行政職，考核週期多長？"
        },
        {
          "label": "鐘點與加給",
          "question": "每週授課節數多少？超鐘點、實習輔導與導師職務怎麼計？寒暑假是否計薪？"
        },
        {
          "label": "證照條件",
          "question": "公告要求哪一個群科的教師證書？業界經歷如何認定，需要什麼證明？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄清單：想練什麼、能接受什麼",
      "summary": "技能與工作條件分開勾。想在講台站穩的人，也要確認學校給不給備課與實習準備時間；想做校準的人，不必接受長期兼課加行政兩頭壓。",
      "skillsHeading": "我想練的技能",
      "skillsOptions": [
        {
          "id": "rubric",
          "track": "roleA",
          "label": "把評分重點寫到別人也能用",
          "summary": "願意把「證據夠不夠」寫成可觀察的標準，而不是憑經驗判斷。",
          "interviewQuestions": [
            "學校有沒有統一的評分規準範本？新進教師的評分會不會被抽查？"
          ]
        },
        {
          "id": "feedback",
          "track": "roleA",
          "label": "給出學生能照著改的回饋",
          "summary": "願意指出具體位置與改法，而不是只寫「依據不足」。",
          "interviewQuestions": [
            "作業回饋是書面還是面批？一個班多少人？"
          ]
        },
        {
          "id": "calibrate",
          "track": "roleB",
          "label": "把分歧收斂成一條可執行條文",
          "summary": "願意用匿名樣本試評，把「各有道理」變成能寫進規準的表述。",
          "interviewQuestions": [
            "跨班校準多久辦一次？分歧最後由誰裁定？"
          ]
        },
        {
          "id": "follow",
          "track": "roleB",
          "label": "追蹤新版是否真的落實",
          "summary": "願意在啟用後回看執行情況，而不是發完文件就算完成。",
          "interviewQuestions": [
            "新版啟用後有沒有回訪機制？不執行時怎麼處理？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "grading",
          "track": "roleA",
          "label": "集中批改與期末高峰",
          "summary": "能接受交作業與期末評分量陡增，並在假期前後處理補考與複核。",
          "interviewQuestions": [
            "一位教師帶幾個班？期末評分有沒有集中安排的時間？"
          ]
        },
        {
          "id": "safety",
          "track": "roleA",
          "label": "實習現場的安全責任",
          "summary": "能接受帶操作課時同時盯設備與人身安全，並承擔相應責任。",
          "interviewQuestions": [
            "實習課的師生比是多少？設備維護由誰負責？"
          ]
        },
        {
          "id": "meetings",
          "track": "roleB",
          "label": "大量會議與文書",
          "summary": "能接受觀課、開會與報告撰寫占去大量時間，成果不直接反映在課堂上。",
          "interviewQuestions": [
            "一年要交哪些資料？有沒有固定的評鑑週期？"
          ]
        },
        {
          "id": "no-authority",
          "track": "roleB",
          "label": "有建議權沒有決定權",
          "summary": "能接受提案要經別人核可，落實靠溝通而不是指令。",
          "interviewQuestions": [
            "修訂提案的核可鏈長什麼樣？被否時如何留檔？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿上學期一次評分爭議為例：誰發現的、怎麼校準、最後誰定版？"
      ],
      "crossTrackNote": "兩欄分屬不同職缺也有用。用真實的評分規準、校準紀錄與教學研究安排，判斷這個職缺是否同時符合你的技能興趣與工作條件。",
      "offlinePrintHint": "列印後用兩種記號分別勾技能與條件，再把學校的定版流程畫在空白處。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上試做：兩份作品，一條修訂",
      "summary": "全程紙上完成。先從兩份作業找出可核對的證據與評分定義的缺漏，再擬校準議程與定稿建議，註明核可人員。",
      "publicLinksHeading": "可以查的公開原件：",
      "publicLinks": [
        {
          "label": "勞動部 114 年職類別薪資調查",
          "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
          "note": "職類層級薪資資料，可對照職缺所屬職類。"
        },
        {
          "label": "O*NET 25-2032.00 任務條目",
          "href": "https://www.onetonline.org/link/details/25-2032.00",
          "note": "用於對照技術型高中教師職責，不代表臺灣聘用條件。"
        },
        {
          "label": "O*NET 25-9031.00 任務條目",
          "href": "https://www.onetonline.org/link/details/25-9031.00",
          "note": "用於對照課程統籌職責。"
        }
      ],
      "factSummaryHeading": "模擬評分材料：",
      "taskA": {
        "title": "教師軌 · 班內評分單",
        "instruction": "分別列出兩份作業的可核資料與缺項，指出評分說明缺哪項定義，說明暫不給分。"
      },
      "taskB": {
        "title": "統籌軌 · 校準議程",
        "instruction": "寫四行：待校準的重點、試評安排、需蒐集的證據、修訂提案與核可人。不得在議程裡直接改學生分數。"
      },
      "rubricTitle": "自查要點",
      "rubricHeading": "共同兩項加所選一軌",
      "rubricPassRule": "共同兩項與所選一軌全部做到，才算完成。",
      "rubricItems": [
        "共同一｜評語指向作品中的具體位置，不用「尚可」「不足」這類空話。",
        "共同二｜指出規準本身的模糊處，而不是把分歧歸因於學生程度。",
        "教師軌｜指到現有欄位及缺件，不能補造分數。",
        "統籌軌｜給出校準步驟、證據清單與核可人，不改動已送出的分數。"
      ],
      "sampleAnswerALabel": "教師軌樣答：",
      "sampleAnswerA": "第一份的報價欄有單價及供應商，缺數量，總額不能複算。第二份列價格及數量，來源欄未附，能試算但查不到依據。評分表未定義何謂資料可核，也無分值尺度。先留回饋，將分數判定交課程權責人確認。",
      "sampleAnswerBLabel": "統籌軌樣答：",
      "sampleAnswerB": "校準議程（紙面模擬）：待校準重點—數據可核是否要求來源與用量同時具備。試評安排—兩班各抽 5 份匿名樣本，兩位教師獨立評分後比對。需蒐集證據—分差分布、各自引用的課程目標原句、學生常見缺項。修訂提案—將重點改為「來源與用量須同時可核，缺一項按半分計」，並寫明適用屆別。核可人—課程負責人；統籌人員只送提案，不改任何學生的既有分數。 匿名作業一缺數量欄，匿名作業二缺來源欄，都列入這次校準核對單。",
      "showPublicLinkNotes": true,
      "factSummary": "紙面設定。 作業為「某零件小批量成本報告」。評分重點只有四項：結構完整、數據可核、說明清楚、結論可行。樣本一：列出材料單價與供應商，未給用量。樣本二：列出單價與用量，未註明來源。\n\n已知條件。 兩份樣本來自同一群科的兩個班，繳交時間相差三天；課程目標原文未界定「數據可核」是否要求同時具備來源與用量。\n\n模擬流程由課程負責人核准評分說明。可提案用去識別作業校準，新規則僅用於已事先告知的收件梯次。"
    },
    "tools": {
      "title": "從你卡住的那一步挑一個入口",
      "summary": "先看手上是哪份資料：一份教師招募公告、一份校內職務說明，還是只有一個「想教書」的念頭。四個入口各解決一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "手動選一個教學職和一個課程統籌職，逐項看任務與工作環境。",
          "purposeHint": "兩個職缺都寫「教學相關」，卻分不清誰給分、誰定規準時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把要問的證書群科、授課節數與定版流程寫成一頁。",
          "purposeHint": "試做之後想追問學校實際流程，但怕面談時問漏。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫職業興趣測驗",
          "description": "看你更願意長期帶班教學，還是做研究、協調與推動改進。",
          "purposeHint": "還沒定方向，只知道想留在教學現場時先做這一項。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的授課節數、會議密度與沒有決定權的工作方式。",
          "purposeHint": "兩個方向都不排斥，但不確定自己受不受得了大量協調工作。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份單職檔案",
      "profileLinks": [
        {
          "label": "技術型高中專業與技術科目教師",
          "href": "/zh-TW/career/jobs/career-technical-education-teachers-secondary-school"
        },
        {
          "label": "課程與教學統籌人員",
          "href": "/zh-TW/career/jobs/instructional-coordinators"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "技術型高中教師和課程統籌人員怎麼選？",
        "answer": "看你更願意對什麼負責。願意對一群學生的成績與成長負責、喜歡站在實習現場，就走教師方向，前提是先取得對應群科的教師證書；更願意比較各班做法、推動規準一致，就走統籌方向，但要接受提案需經他人核可、成果不直接反映在課堂上。"
      },
      {
        "id": "who-grades",
        "question": "跨班統一評分之後，誰給學生打分數？",
        "answer": "仍是授課教師。統一的是評分規準與證據標準，不是把打分權收上去。統籌人員能辦理試評、記錄分歧、提出修訂，核可權在課程負責人或教務單位；任何改動都要說明從哪一屆開始適用、是否追溯。"
      },
      {
        "id": "tw-entry",
        "question": "在臺灣擔任技術型高中專業科目教師，需要什麼條件？",
        "answer": "一般途徑是對應群科的中等學校教師證書，並完成教育實習與檢定程序；技術型高中的專業及技術科目另得依《高級中等學校專業及技術教師遴聘辦法》，以業界經歷與專門技能遴聘，適用科目與年限依當年度簡章。專業科目常另要求相關業界經歷或技術能力證明。課程統籌職在本頁封存資料中沒有對應證照，實務條件多為教師證書加教學年資，或兼任行政職務；若兼課，仍需該群科教師證書或符合遴聘規定。"
      },
      {
        "id": "pay",
        "question": "兩者的薪水可以直接比嗎？",
        "answer": "在臺灣不行。勞動部職類別薪資調查公布到職類層級，且不含政府機關、小學以上學校與自營作業者，本頁沒有取得這兩個職稱的單獨數字。美國 OEWS 2025 年 5 月的全國中位數（66,270 與 77,440 美元）可以並列閱讀，但那是另一個市場與幣別。要比，就比同一縣市、同一聘任型態的實際支給結構。\n\n同縣市同聘期，按契約核有薪月份，實作帶班、暑期及進修給付另列。教學職看評量設計及回饋，教務統籌看試評和教師支援。若只是整理材料且不參與回饋或校準，難累積相應職等實績。"
      },
      {
        "id": "automation",
        "question": "評分軟體與 AI 工具能接手哪些工作？",
        "answer": "規則明確、結果可複核的環節最容易被接手：依規準產生初評草稿、統計各班分數分布、把常見缺項歸類、提醒校準時間。不能接手的是判斷與責任：這份作品的證據夠不夠、規準該怎麼改、新版從哪一屆開始用。工具可以給初評，核可與定版仍由人完成，也沒有證據支持用某個百分比描述替代程度。"
      },
      {
        "id": "switch",
        "question": "兩者之間轉任，哪些經驗帶得走？",
        "answer": "教師轉統籌，帶得走的是課堂經驗、評分紀錄與對學生的了解，要補的是跨班比較方法與教師增能技巧；統籌人員回到課堂，帶得走的是對規準的整體掌握，要補的是具體課程設計、帶班經驗與任教資格。轉任前先用目標職務的真實材料做一次紙上任務，看自己是否願意長期做這類工作。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資資料",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "工業及服務業全時受僱員工，職類層級；不含政府機關、小學以上學校與自營作業者。"
          }
        ]
      },
      {
        "id": "us-reference",
        "title": "美國資料（僅作境外參考）",
        "links": [
          {
            "label": "BLS OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，涵蓋受僱支薪工作者。"
          },
          {
            "label": "BLS 職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就業與空缺預測，市場為美國。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職業任務對照",
        "links": [
          {
            "label": "O*NET 25-2032.00",
            "href": "https://www.onetonline.org/link/details/25-2032.00",
            "note": "美國技術型高中教師任務條目，不構成臺灣聘用依據。"
          },
          {
            "label": "O*NET 25-9031.00",
            "href": "https://www.onetonline.org/link/details/25-9031.00",
            "note": "美國課程與教學統籌人員任務條目。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "chemical-engineers-vs-manufacturing-engineers",
    "locale": "zh",
    "title": "化学工程师 vs 制造工程师：一批涂层不达标，先改配方还是先改产线",
    "shortTitle": "化学工程师 vs 制造工程师",
    "description": "同一批涂层附着力偏低，检验区又在排队。一个要从工艺参数与材料表现找原因，一个要从工位、节拍与返工记录找瓶颈。本文比较两边的判断依据、交付物、入行资格与工资口径。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "附着力不达标是材料与过程的问题，排队是产能与节拍的问题，混在一起谈就会互相甩锅。化学工程师用工艺记录、实验与过程数据复核这一批为什么偏离，给出偏差分析与复测计划；制造工程师用工位记录、返工与排队数据判断瓶颈在哪、改动后是否真的有效。改配方或改参数要经工艺授权，改排程或动工装要经生产授权，两边都不能单方面替对方下结论。",
      "roleA": {
        "badgeTitle": "化学工程师",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "岗位常写“工艺工程师”“配方工程师”“化工研发工程师”。同一职名在炼化、精细化工、涂料与新能源材料里做的事差别很大；技术员属不同职级，须另核。",
        "keywords": "工艺参数、材料性能、偏差分析、放大验证"
      },
      "roleB": {
        "badgeTitle": "制造工程师",
        "riasecLabel": "霍兰德 前三维 RIC",
        "aliases": "岗位常写“制程工程师”“生产工程师”“工业工程师（制造方向）”。职名混用普遍，实际职责看是否管工装、节拍与产线改善。",
        "keywords": "工位节拍、瓶颈定位、返工统计、改善验证"
      },
      "interviewBoundaryTitle": "面试问清三件事：谁能改参数、谁能动排程、谁验收",
      "interviewBoundaryQuestions": [
        "工艺参数和配方由谁批准变更？我要走什么申请，评审由哪些岗位参加？",
        "产线排程与工装调整由谁定？出现质量与交付冲突时，谁有优先权？",
        "改善项目做完，由谁验收？验收看哪几项数据、看多久？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 RIC 与 RIC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一批涂层出问题，从取样走到放行",
      "summary": "把同一批异常拆成两条线：一条追材料与过程为什么偏离，一条追产线为什么堵、改了有没有效。两条线在“这批能不能放、下一批怎么调”这个节点上合流。",
      "ariaLabel": "涂层批次异常时化学工艺复核与产线改善的分工与交接",
      "leftZoneTitle": "化学工程师这一侧",
      "leftSteps": [
        {
          "title": "取样与比对",
          "detail": "按批次取留样，比对同配方历史数据与本次过程记录"
        },
        {
          "title": "定位偏差",
          "detail": "从投料、温度曲线、固化条件逐项排除，写清证据强度"
        },
        {
          "title": "给复测方案",
          "detail": "提出小试或复测条件，标明哪些结论还需验证才能放大"
        }
      ],
      "centerZoneTitle": "同一份批次与产线记录",
      "upperBridge": {
        "title": "回传产线事实",
        "line1": "排队起点与返工分布",
        "line2": "改动前后对比数据"
      },
      "lowerBridge": {
        "title": "交接异常批次",
        "line1": "批次号、留样与偏离项",
        "line2": "已排除与待验证的方向"
      },
      "rightZoneTitle": "制造工程师这一侧",
      "rightSteps": [
        {
          "title": "定位瓶颈",
          "detail": "看排队从哪个工位开始，用同类批次核对是否重复出现"
        },
        {
          "title": "设计改善",
          "detail": "调整工位分配、工装或检验节拍，写明预期效果与风险"
        },
        {
          "title": "验证与固化",
          "detail": "按事前定的指标对比改动前后，达标才写进作业标准"
        }
      ]
    },
    "matrix": {
      "title": "选方向前，把两条线的差别摆开",
      "summary": "两个岗位都可能被叫“工艺”，但一个对物质变化负责，一个对流程稳定负责。下表按决定、记录、交付、场所、负荷、入行与摩擦七项对照。",
      "roleAColumn": "化学工程师",
      "roleBColumn": "制造工程师",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "这一次谁决定",
          "roleA": "配方与工艺参数的变更由工艺授权链批准；工程师给分析与建议，不能自行改生产参数。",
          "roleB": "排程、工位分配与工装调整由生产授权链决定；改善方案要经评审才能上线。",
          "defaultVisible": true
        },
        {
          "id": "record",
          "dimension": "记录的核心对象",
          "roleA": "投料与批次、温度与时间曲线、留样检测结果、偏差与排除过程。",
          "roleB": "工位排队时长、返工与报废分布、设备可用率、改动前后对比。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份偏差分析加复测计划，写清结论的证据强度与放大风险。",
          "roleB": "一份瓶颈分析加改善验证报告，写清改了什么、数据怎么变。",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "在哪儿干、什么节奏",
          "roleA": "实验室、中试与装置现场三点跑，放大阶段常要跟班。",
          "roleB": "产线现场与办公室交替，改善期要在现场盯数据。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与安全约束",
          "roleA": "接触化学品与高温装置，须按危险化学品管理与个体防护要求作业。",
          "roleB": "长时间站立巡线，噪声与设备风险并存，赶交付时压力集中。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "化工相关专业本科起步为主；涉及化工工程设计并承担签章责任时，另核注册化工工程师执业资格。",
          "roleB": "机械、工业工程或相关专业起步；公开职业资料未给出与该职业一一对应的注册资格，实际看企业内训与项目经历。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "偏差原因常常只能给到“高度可能”，但产线要的是立刻能不能放行。",
          "roleB": "改善见效慢，交付压力却按天算，容易被要求先放行再补验证。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "附着力偏低，检验区又排到了 45 分钟",
      "summary": "纸面情境：一条涂层产线的 B 批附着力低于内控要求，同时检验区排队。工艺记录缺一栏，产线希望先放行再补数据。",
      "triggerLabel": "质量与交付同时报警：",
      "triggerBody": "批次记录写：A 批附着力合格，检验前等待 40 分钟；B 批附着力偏低，等待 45 分钟；B 批的固化温度记录缺一个时段。产线提出“先按让步接收放行，下一批再调”。",
      "triggerCaveat": "批次、数值与时间为纸面设定，只用于练习判断顺序与交接，不构成工艺或放行建议，也不代表任何工厂的实际规程。",
      "rows": [
        {
          "stage": "先核事实",
          "roleLabel": "化学工程师（工艺侧）",
          "tone": "roleA",
          "verifiedFacts": "A、B 两批的投料与检测结果可比；B 批固化温度记录缺一个时段，属记录缺失而非数值异常。",
          "openGaps": "缺该时段温度，无法判断是否发生欠固化；附着力下降与等待时间是否相关也未知。",
          "actionAndApproval": "先补记录与留样复测，把结论标为“待验证”；是否让步接收不由工艺单方决定。"
        },
        {
          "stage": "核产线",
          "roleLabel": "制造工程师（产线侧）",
          "tone": "roleB",
          "verifiedFacts": "排队从检验工位开始，A 批 40 分钟、B 批 45 分钟；同期另有两批出现类似等待。",
          "openGaps": "排队是检验能力不足还是前工序波动，尚未用工位数据区分。",
          "actionAndApproval": "标出排队起点与重复出现的批次，提出节拍或工位调整方案，报生产主管批准。"
        },
        {
          "stage": "合并决定",
          "roleLabel": "质量与生产负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "工艺侧待复测，产线侧待验证，两边的数据都还不支持“先放行”。",
          "openGaps": "客户交期与内控要求的冲突没有书面处理意见。",
          "actionAndApproval": "由质量负责人按让步接收程序评估，生产负责人确认交付影响；两方签署后执行，并把结论回填批次档案。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下可以恢复正常放行",
      "recoveryAcceptanceCriteria": "固化时段记录补齐或复测证明性能达标、排队原因有结论、让步接收（若采用）有书面批准并限定批次，才恢复正常放行。任一缺失就维持加严检验，并保留待查标记。",
      "defenseLayerNote": "质量判定与产能安排是两套权限：工程师能证明“这一批是什么状态”，但不能代替质量负责人决定放行；产线能改流程，但不能改判定标准。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：职业口径缺失时，不拿行业均值顶上",
      "summary": "本页没有取得与这两个职业精确对应的中国大陆职业工资。行业均值含大量非工程岗位，用它推断工程师收入会失真，因此本页不给这类替代值。",
      "salaryHeading": "为什么这里不填一个数",
      "salaryBody": "国家统计局 2025 年城镇单位工资表按行业公布，制造业非私营单位年平均 113,594 元、私营 76,055 元；科学研究和技术服务业非私营 182,064 元、私营 83,560 元。这些数字包含行业内的操作、销售、管理与工程等各类岗位，不是工程师职业口径。用它们估算化学工程师或制造工程师的工资，会把不同岗位混在一起，本页因此不据此推断。\n\n境外参考来自美国 BLS 2025 年 5 月 OEWS。化学工程师职业年薪中位数 125,040 美元，第 10 分位 79,420、第 90 分位 182,880，就业 21,900 人。制造工程师所在的工业工程师父职业（SOC 17-2112）中位数 102,440 美元、第 10 分位 74,370。这个工资与就业数据均为父组范围，不能相减当成两岗差。\n\n在国内谈具体岗位时，值得问的是：岗位属研发、工艺还是生产支持；是否有项目奖或改善奖；倒班与驻厂补贴怎么算；注册资格是否影响岗位等级与签章权。这些比行业均值更能解释收入差异。",
      "certs": [
        {
          "name": "注册化工工程师执业资格",
          "officialScope": "注册化工工程师属勘察设计类执业资格，通过考试取得后按专业范围执业，涉及化工工程设计文件签章时须由具备资格的人员承担。",
          "workplaceBoundary": "该资格与设计签章责任绑定，不是所有化工岗位都要求；生产现场工艺岗是否需要，取决于岗位是否承担设计文件责任。",
          "verificationTips": "先看岗位是否涉及设计文件与签章，再核考试科目与注册专业范围是否匹配。",
          "officialLinks": [
            {
              "label": "注册化工工程师考试考务通知",
              "href": "https://rst.hunan.gov.cn/rst/hnrsksw/c103116/202601/t20260115_33893930.html",
              "note": "考试组织与报考条件的官方通知示例，其他省份按当地考务文件核。"
            }
          ]
        },
        {
          "name": "危险化学品安全管理要求",
          "officialScope": "《危险化学品安全法》对生产、储存、使用等环节提出安全管理要求，涉及重点监管工艺的岗位须经培训与授权。",
          "workplaceBoundary": "这是对单位的法定义务与岗位授权要求，不等于个人持证即可独立操作；具体作业仍按企业规程与作业票执行。",
          "verificationTips": "问清岗位是否属重点监管工艺、需要哪些培训记录与作业授权。",
          "officialLinks": [
            {
              "label": "中华人民共和国危险化学品安全法",
              "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2026/art_4e160e51cc134696a183a5f531f097e5.html",
              "note": "生产、储存与使用环节的安全管理要求。"
            }
          ]
        },
        {
          "name": "制造侧：无对应注册执业资格",
          "officialScope": "公开职业资料没有给出与制造工程师一一对应的注册执业资格；能力认定以学历、企业内训与项目验证记录为主。",
          "workplaceBoundary": "不设注册资格不代表没有门槛：涉及特种设备、消防或电气作业时，相关作业仍须按规定由持证人员承担。",
          "verificationTips": "问清岗位是否涉及特种设备或特种作业，再核自己的培训记录是否覆盖。"
        }
      ],
      "interviewChecklistTitle": "谈薪之前先问清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "岗位定位",
          "question": "这个岗位属研发、工艺还是生产支持？考核看项目节点还是产线指标？"
        },
        {
          "label": "奖金结构",
          "question": "项目奖或改善奖按什么条件发？量产爬坡期的加班与驻厂补贴怎么算？"
        },
        {
          "label": "授权边界",
          "question": "我能批准哪一级参数或工装变更？超出范围时走谁的评审？"
        }
      ]
    },
    "checklist": {
      "title": "两栏清单：想练什么、能接受什么",
      "summary": "技能与工作条件分开勾。喜欢追根因的人，也要确认企业给不给做验证的时间；喜欢推改善的人，不必接受长期在赶交付与做验证之间拉扯。",
      "skillsHeading": "我想练的技能",
      "skillsOptions": [
        {
          "id": "deviation",
          "track": "roleA",
          "label": "把偏差写成可复现的因果链",
          "summary": "愿意用数据排除变量，而不是用经验直接下结论。",
          "interviewQuestions": [
            "出现批次异常时，允许留样复测几次？复测排期谁定？"
          ]
        },
        {
          "id": "scale-up",
          "track": "roleA",
          "label": "把小试结论安全放大",
          "summary": "愿意在小试、中试与量产之间明确哪些结论还不能外推。",
          "interviewQuestions": [
            "中试装置由谁维护？放大失败时如何复盘？"
          ]
        },
        {
          "id": "bottleneck",
          "track": "roleB",
          "label": "用数据指出瓶颈在哪一站",
          "summary": "愿意先量排队与返工分布，再谈改工位还是改节拍。",
          "interviewQuestions": [
            "产线数据能拿到多细？按工位还是按班次？"
          ]
        },
        {
          "id": "verification",
          "track": "roleB",
          "label": "给改善定事前指标",
          "summary": "愿意在动手前写清验收指标与观察周期，避免事后挑数据。",
          "interviewQuestions": [
            "改善项目验收由谁签字？观察期一般多长？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "site-work",
          "track": "roleA",
          "label": "实验室与装置现场两头跑",
          "summary": "能接受现场爬塔、跟班与气味噪声环境，并按规程穿戴防护。",
          "interviewQuestions": [
            "现场作业的频率多高？防护用品与洗眼器是否齐备？"
          ]
        },
        {
          "id": "uncertainty",
          "track": "roleA",
          "label": "结论带不确定性",
          "summary": "能接受“高度可能但未证实”的表述，并坚持补验证而不是先下结论。",
          "interviewQuestions": [
            "结论还没定时，产线要求放行怎么处理？"
          ]
        },
        {
          "id": "delivery-pressure",
          "track": "roleB",
          "label": "交付压在改善之前",
          "summary": "能接受赶单时先保交付，同时把验证补上并留记录。",
          "interviewQuestions": [
            "赶单期改善项目会暂停吗？暂停后谁跟进重启？"
          ]
        },
        {
          "id": "cross-team",
          "track": "roleB",
          "label": "在多个部门之间推动",
          "summary": "能接受方案要说服工艺、质量与生产三方，落地靠协调而非指令。",
          "interviewQuestions": [
            "改善方案被质量否决时，有没有复议流程？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿上一批异常举例：谁发现的、谁做的分析、最后谁批准放行或返工？"
      ],
      "crossTrackNote": "两栏分属不同岗位也有用。用真实的批次档案、产线数据与变更评审记录，判断这个岗位是否同时符合你的技能兴趣与工作条件。",
      "offlinePrintHint": "打印后用两种记号分别勾技能与条件，再把企业的变更审批链画在空白处。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：两批记录，一份放行意见",
      "summary": "全程纸面完成。先写工艺复核，再写产线定位，最后写一份放行或加严的意见并说明谁签。",
      "publicLinksHeading": "可以查的公开原件：",
      "publicLinks": [
        {
          "label": "危险化学品安全法全文",
          "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2026/art_4e160e51cc134696a183a5f531f097e5.html",
          "note": "生产与使用环节的安全管理要求。"
        },
        {
          "label": "O*NET 17-2041.00 任务条目",
          "href": "https://www.onetonline.org/link/details/17-2041.00",
          "note": "用于对照化学工程师职责，不代表中国大陆准入。"
        },
        {
          "label": "O*NET 17-2112.03 任务条目",
          "href": "https://www.onetonline.org/link/details/17-2112.03",
          "note": "用于对照制造工程师职责。"
        }
      ],
      "factSummaryHeading": "模拟批次记录：",
      "taskA": {
        "title": "工艺轨 · 偏差复核单",
        "instruction": "写可比条件、原料批次与温度记录缺口、供质量负责人复核的证据，以及现有资料能支持的判断。"
      },
      "taskB": {
        "title": "产线轨 · 瓶颈与改善单",
        "instruction": "写四行：排队起点、重复出现的批次、拟改的节拍或工位、验收指标与观察周期。写明需要谁批准。"
      },
      "rubricTitle": "自查要点",
      "rubricHeading": "共同两项加所选一轨",
      "rubricPassRule": "共同两项与所选一轨全部做到，才算完成。",
      "rubricItems": [
        "共同一｜把记录缺失与数值异常分开写，不混为一谈。",
        "共同二｜给出明确结论边界，并写清谁有权放行或加严。",
        "工艺轨｜写出复测方案与证据强度，不外推未验证结论。",
        "产线轨｜写出量化指标与观察周期，不用“明显改善”这类说法。"
      ],
      "sampleAnswerALabel": "工艺轨样答：",
      "sampleAnswerA": "两批同配方同检测方法，留样齐全。原料批次不同，B 的固化温度缺一段，等待时长也不同。这些条件不足以判断偏差原因。提交质量负责人补查原料批记录、固化日志及原方法复核结果，再判是否有相同条件可比。本题不能支持放行。 B 批附着力实测低于内控限值；缺温度记录是另一件事，放行或加严由质量负责人决定。",
      "sampleAnswerBLabel": "产线轨样答：",
      "sampleAnswerB": "瓶颈与改善单（纸面模拟）：排队起点—检验工位，A 批 40 分钟、B 批 45 分钟。重复出现—同期另两批同类等待，说明不是单批偶发。拟改—在检验前增设外观预检工位，把不合格件提前拦下，减少复检占比。验收指标—平均等待时长与复检率，观察两周。批准—生产主管批准排程与工位调整，质量部门确认判定标准不变。 B 批附着力实测不合格，温度则缺一段记录；产线改善只处理等待，质量负责人决定让步放行或加严。",
      "showPublicLinkNotes": true,
      "factSummary": "纸面设定。 A 批：附着力合格，检验前等待 40 分钟。B 批：附着力低于内控值，等待 45 分钟，固化温度记录缺一个时段。两批同配方，投料批次不同。产线希望让步接收。\n\n可核项。 两批留样都在，检测方法相同；B 批缺的是记录不是数值；同期另有两批出现类似等待。\n\n本题授权：生产主管审批排程与工位，质量负责人决定是否让步放行或加严。"
    },
    "tools": {
      "title": "先分清是批次状态还是产线瓶颈",
      "summary": "先看手上是哪份材料：一份工程师招聘公告、一份批次档案，还是只有一个“想做工艺”的念头。四个入口各解决一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "手动选一个化工工艺岗和一个制造工程岗，逐项看任务与工作环境。",
          "purposeHint": "两份招聘都写“工艺工程师”，却分不清谁对材料负责、谁对产线负责时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把要问的授权边界、变更评审与验收指标写成一页。",
          "purposeHint": "试做之后想追问企业实际流程，但怕面谈时问漏。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意长期做实验与数据分析，还是做现场改善与协调。",
          "purposeHint": "还没定方向，只知道想进制造业技术岗时先做这一项。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的现场环境、倒班与交付压力。",
          "purposeHint": "两个方向都不排斥，但不清楚自己受不受得了装置现场。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "化学工程师",
          "href": "/zh/career/jobs/chemical-engineers"
        },
        {
          "label": "制造工程师",
          "href": "/zh/career/jobs/manufacturing-engineers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "化学工程师和制造工程师怎么选？",
        "answer": "看你想追哪一类原因。愿意对物质变化、工艺窗口与安全边界负责，喜欢用实验证明结论，就走化工方向；愿意对流程稳定、节拍与改善效果负责，喜欢在现场用数据推着改，就走制造方向。两个职名在很多工厂都被叫“工艺”，投简历前先看岗位写的是管配方还是管产线。"
      },
      {
        "id": "boundary",
        "question": "一批产品不达标又赶交付，先改哪一项？",
        "answer": "先分开两件事：这批处于什么状态，以及产线为什么堵。前者靠工艺复核与复测，后者靠工位与返工数据。两者都完成后，才谈让步接收或返工。放行属质量授权，排程属生产授权，任何一方都不能用自己的结论替代对方的判断。"
      },
      {
        "id": "cn-entry",
        "question": "在中国大陆入行需要什么资格？",
        "answer": "化工方向一般从化工相关专业本科起步，涉及化工工程设计并承担签章责任时，需要注册化工工程师执业资格；生产现场还要按危险化学品安全管理要求接受培训与作业授权。制造方向公开资料没有一一对应的注册资格，看学历、企业内训与项目验证记录；涉及特种设备或特种作业时，相关作业须由持证人员承担。"
      },
      {
        "id": "pay",
        "question": "这两个职业的工资能比较吗？",
        "answer": "国内行业均值和美国父组都不能算出这两岗的工资差。对比同城同级的书面报价，先单列底薪、驻厂或轮班津贴及条件绩效。工艺岗可核验证责任和变更审查是否计入定级，制造岗可核产线改善和异常复核的权责。只抄数据却无复核与独立交件机会的岗位不一定符合转岗目标。按保底发薪月数折成年额，另列加班、差旅和未保证的项目奖。"
      },
      {
        "id": "automation",
        "question": "过程模拟与排产系统能替这两岗做哪些事？",
        "answer": "能接手的是计算与呈现：物料与能量衡算、参数趋势比对、排产模拟、瓶颈热图、报告初稿。不能接手的是判断与责任：这个偏离能不能接受、这批能不能放、改动后风险由谁承担。模型输出依赖输入假设，假设错了结论就错，签字仍要由有授权的人完成。"
      },
      {
        "id": "switch",
        "question": "两者之间转岗，哪些经验能带走？",
        "answer": "化工转制造，能带走的是数据分析与实验设计习惯，要补工装、节拍与工位验证；制造转化工，能带走的是问题追踪与改善方法，要补化工原理、过程安全与材料验证。转之前先用目标岗位的真实记录做一次纸面分析，看自己是否愿意长期处理这类问题。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-qualification",
        "title": "中国大陆资格与安全要求",
        "links": [
          {
            "label": "注册化工工程师考试考务通知",
            "href": "https://rst.hunan.gov.cn/rst/hnrsksw/c103116/202601/t20260115_33893930.html",
            "note": "考试组织与报考条件的官方通知示例。"
          },
          {
            "label": "中华人民共和国危险化学品安全法",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2026/art_4e160e51cc134696a183a5f531f097e5.html",
            "note": "生产、储存与使用环节的安全管理要求。"
          }
        ]
      },
      {
        "id": "cn-wage",
        "title": "工资统计口径",
        "links": [
          {
            "label": "2025 年城镇单位年平均工资表（国家统计局）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "表 7：制造业非私营 113,594 元、私营 76,055 元；科学研究和技术服务业非私营 182,064 元、私营 83,560 元，均为行业口径。"
          },
          {
            "label": "国家统计局｜2025 年工资数据解读",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "统计范围与可比口径说明。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜17-2041.00",
            "href": "https://www.onetonline.org/link/details/17-2041.00",
            "note": "美国化学工程师任务条目，不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜17-2112.03",
            "href": "https://www.onetonline.org/link/details/17-2112.03",
            "note": "美国制造工程师任务条目。"
          },
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "美国工资调查入口，仅作方法参考。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "chemical-engineers-vs-manufacturing-engineers",
    "locale": "en",
    "title": "Chemical Engineers vs. Manufacturing Engineers: When a Coating Batch Misses Spec",
    "shortTitle": "Chemical engineers vs. manufacturing engineers",
    "description": "One coating batch falls below adhesion spec while the inspection queue backs up. One role works the material and process record, the other works stations, takt and rework. This comparison separates evidence, authority, deliverables and how far the wage data can be trusted.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Adhesion failure is a question about material and process; a backed-up queue is a question about capacity and flow. Mixing them produces a meeting where each side blames the other. The chemical engineer shows why this batch departed from the process window, using batch records, lab work and trend data, and proposes the retest. The manufacturing engineer shows where the queue starts and whether a change actually moved it. Process and formulation changes need process authorization; schedule and tooling changes need production authorization.",
      "roleA": {
        "badgeTitle": "Chemical engineer",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Postings may say process engineer, formulation engineer, or development engineer. The same title covers very different work in refining, specialty chemicals, coatings and battery materials.",
        "keywords": "Process window, material performance, deviation analysis, scale-up"
      },
      "roleB": {
        "badgeTitle": "Manufacturing engineer",
        "riasecLabel": "Holland top 3 RIC",
        "aliases": "Postings may say process engineer, production engineer, or industrial engineer in manufacturing. Titles overlap heavily, so read whether the job owns tooling, takt and line improvement.",
        "keywords": "Station takt, bottleneck location, rework counts, improvement validation"
      },
      "interviewBoundaryTitle": "Three questions before you accept the offer",
      "interviewBoundaryQuestions": [
        "Who approves a process parameter or formulation change, and which functions sit on that review?",
        "Who owns the production schedule and tooling changes, and who decides when quality and delivery conflict?",
        "When an improvement project closes, who signs acceptance, against which metrics and over what period?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report RIC and RIC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One bad batch, from sampling to release",
      "summary": "Split the exception into two lines. One explains why material and process drifted; the other explains why the line backed up and whether the fix worked. They meet at a single decision: what happens to this batch, and what changes for the next one.",
      "ariaLabel": "How process investigation and line improvement split when a coating batch misses spec",
      "leftZoneTitle": "Chemical engineering side",
      "leftSteps": [
        {
          "title": "Sample and compare",
          "detail": "Pull retained samples and compare against the same formulation's history and this run's records"
        },
        {
          "title": "Locate the deviation",
          "detail": "Rule out charge, temperature profile and cure conditions one at a time, stating how strong each piece of evidence is"
        },
        {
          "title": "Specify the retest",
          "detail": "Define lab or pilot conditions, and mark which conclusions cannot yet be scaled"
        }
      ],
      "centerZoneTitle": "One batch and line record",
      "upperBridge": {
        "title": "Return the line facts",
        "line1": "Where the queue starts",
        "line2": "Before-and-after figures"
      },
      "lowerBridge": {
        "title": "Hand off the batch",
        "line1": "Batch number, retains, deviation",
        "line2": "Ruled out versus still open"
      },
      "rightZoneTitle": "Manufacturing engineering side",
      "rightSteps": [
        {
          "title": "Find the bottleneck",
          "detail": "Identify the station where waiting begins and check whether similar batches repeat the pattern"
        },
        {
          "title": "Design the change",
          "detail": "Adjust staffing, tooling or inspection takt, with an expected effect and a stated risk"
        },
        {
          "title": "Validate and lock in",
          "detail": "Compare before and after on pre-agreed metrics, and only then write it into the work standard"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences to weigh before choosing a lane",
      "summary": "Both jobs may be advertised as process engineering, but one answers for transformation of material and the other for stability of flow. Rows cover authority, records, deliverables, setting, physical demands, entry and friction.",
      "roleAColumn": "Chemical engineer",
      "roleBColumn": "Manufacturing engineer",
      "expandButtonLabel": "Show 2 more: How entry is checked, Most underrated friction",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "authority",
          "dimension": "Who decides this time",
          "roleA": "Formulation and parameter changes move through the process authorization chain. The engineer analyses and recommends; the engineer does not turn the valve.",
          "roleB": "Schedule, staffing and tooling changes belong to production authorization, and an improvement goes live only after review.",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "What the record captures",
          "roleA": "Charge and batch identity, temperature and time profile, retained-sample results, deviation and elimination log.",
          "roleB": "Queue time by station, rework and scrap distribution, equipment availability, before-and-after comparison.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What you hand over",
          "roleA": "A deviation report with a retest plan that states evidence strength and scale-up risk.",
          "roleB": "A bottleneck analysis with a validation report showing what changed and which numbers moved.",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "Where the week happens",
          "roleA": "Split across lab, pilot unit and plant, with shift coverage during scale-up trials.",
          "roleB": "Line floor and desk in alternation, with long stretches on the floor during a trial.",
          "defaultVisible": true
        },
        {
          "id": "physical",
          "dimension": "Physical and safety demands",
          "roleA": "Chemical exposure and hot equipment, governed by process safety management where covered processes apply.",
          "roleB": "Long standing rounds, noise and machine hazards, with pressure concentrated around delivery dates.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is checked",
          "roleA": "An accredited engineering degree, with a PE license required where the role signs off on engineering work for the public.",
          "roleB": "An engineering or industrial engineering degree; this page found no occupation-specific license, so employer training and project history carry the weight.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Most underrated friction",
          "roleA": "The honest answer is often 'highly likely but unproven', while the line wants a release decision today.",
          "roleB": "Improvements pay off slowly while delivery is measured daily, so validation gets deferred under pressure.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Adhesion below spec while inspection waits 45 minutes",
      "summary": "Paper scenario: batch B on a coating line falls below the internal adhesion limit while the inspection station queues. One cure-temperature interval is missing from the record, and the line wants to ship on concession.",
      "triggerLabel": "Quality and delivery alarm together: ",
      "triggerBody": "Batch record: batch A passed adhesion with a 40-minute wait before inspection; batch B failed adhesion with a 45-minute wait, and one cure-temperature interval is missing from the log. Production proposes releasing B on concession and adjusting the next batch.",
      "triggerCaveat": "Batches, values and times are paper constructs for practising decision order and handoff. They are not process or release advice and do not describe any plant's procedure.",
      "rows": [
        {
          "stage": "Confirm the facts",
          "roleLabel": "Chemical engineer, process side",
          "tone": "roleA",
          "verifiedFacts": "Batches A and B share a formulation and a test method, and retained samples exist. Batch B is missing a record interval, which is a documentation gap rather than an abnormal reading.",
          "openGaps": "Without that interval, undercure cannot be ruled out, and no data yet links the adhesion drop to the longer wait.",
          "actionAndApproval": "Recover the interval and retest the retain, label the conclusion unverified, and leave the concession decision to quality."
        },
        {
          "stage": "Check the line",
          "roleLabel": "Manufacturing engineer, line side",
          "tone": "roleB",
          "verifiedFacts": "Waiting begins at the inspection station: 40 minutes for A, 45 for B, with two other batches showing a similar wait in the same period.",
          "openGaps": "The data does not yet separate inspection capacity from upstream variation.",
          "actionAndApproval": "Map the queue origin and the repeated batches, propose a takt or staffing change, and route it to the production manager."
        },
        {
          "stage": "Decide together",
          "roleLabel": "Quality and production leads, simulated",
          "tone": "roleA",
          "verifiedFacts": "The process side needs a retest and the line side needs validation; neither body of evidence supports releasing now.",
          "openGaps": "The conflict between the customer date and the internal limit has no written disposition.",
          "actionAndApproval": "Quality evaluates the concession under its own procedure, production confirms the delivery effect, and both signatures go into the batch file."
        }
      ],
      "recoveryAcceptanceTitle": "What has to be true to return to normal release",
      "recoveryAcceptanceCriteria": "The missing interval is recovered or a retest shows the batch meets spec, the queue cause has a conclusion, and any concession is approved in writing with a named batch scope. Miss any of those and inspection stays tightened with the item still open.",
      "defenseLayerNote": "Quality disposition and capacity planning are separate authorities. An engineer can establish what state a batch is in; only quality decides release. A line can change how work flows; it cannot change the acceptance limit."
    },
    "payAndCerts": {
      "title": "Pay and credentials: one occupation and a parent group",
      "summary": "The two wage figures come from the same release, but only one of them is a clean occupation-level number. The other arrives with a parent-group caveat that has to travel with it.",
      "salaryHeading": "Reading the two medians honestly",
      "salaryBody": "OEWS for May 2025 reports a median annual wage of $125,040 for chemical engineers, with $97,820 at the 25th percentile, $157,190 at the 75th, $79,420 at the 10th and $182,880 at the 90th, across 21,900 jobs. BLS projects about 5 percent growth over 2025-2035, with roughly 1,100 openings a year.\n\nO*NET lists manufacturing engineering as a specialty. The $102,440 median, $83,600 at the 25th percentile and $74,370 at the 10th are May 2025 wage estimates for the industrial engineers parent occupation, SOC 17-2112. The published employment and growth also refer to that group. No separate national wage estimate for the specialty is supplied here. The annual 75th and 90th percentiles for Industrial Engineers (the broader series used for manufacturing engineers) are $129,250 and $159,860, respectively.\n\nUse the chemical engineer figure as an occupation benchmark and the industrial engineer figure as context for the broader field. A difference between the two medians cannot estimate a manufacturing specialty wage gap. Before comparing offers, check whether the role is based at a plant or a design office, whether shifts or travel are paid separately, and how the employer values responsibility for sign-off and improvement work.",
      "certs": [
        {
          "name": "Professional engineer license (PE)",
          "officialScope": "NCEES administers the exams and the state boards issue licenses. NCEES offers a Chemical PE exam. State rules determine when the role, use of a protected title or a specific document requires licensure.",
          "workplaceBoundary": "Texas has a conditional exemption for specified work by employees of qualifying private entities. California protects both Chemical Engineer and Industrial Engineer titles and separately regulates the practice of civil, electrical and mechanical engineering. Verify the role and the document’s approval requirements in the state where the work is done.",
          "verificationTips": "Read the state board's rules on exemption before assuming a PE is needed, then check whether the role signs documents that leave the company.",
          "officialLinks": [
            {
              "label": "NCEES licensure overview",
              "href": "https://ncees.org/licensure/",
              "note": "How the PE process works across states."
            },
            {
              "label": "NCEES PE Chemical exam",
              "href": "https://ncees.org/exams/pe-exam/chemical/",
              "note": "Exam specification for chemical engineering."
            },
            {
              "label": "Texas Occupations Code § 1001.057",
              "href": "https://pels.texas.gov/downloads/lawrules.pdf",
              "note": "Texas Occupations Code § 1001.057 and related exceptions for specific employers and activities."
            },
            {
              "label": "California board: PE application and categories",
              "href": "https://www.bpelsg.ca.gov/applicants/appintrope",
              "note": "Chemical and Industrial are title acts; the civil, electrical and mechanical practice rules are separate."
            }
          ]
        },
        {
          "name": "Accredited engineering degree",
          "officialScope": "Licensure and most employer expectations start from an ABET-accredited engineering program, which the ABET directory lets you verify by institution and program.",
          "workplaceBoundary": "Accreditation is a property of the program, not of the graduate. It affects licensure eligibility and some employer screening, not day-to-day authority on the floor.",
          "verificationTips": "Check the specific program, not just the university, if you are planning a licensure path.",
          "officialLinks": [
            {
              "label": "ABET accredited program search",
              "href": "https://amspub.abet.org/aps/",
              "note": "Verify program-level accreditation."
            }
          ]
        },
        {
          "name": "Process safety management coverage",
          "officialScope": "OSHA's PSM standard, 29 CFR 1910.119, applies to covered processes handling highly hazardous chemicals and sets requirements for process hazard analysis, operating procedures and training.",
          "workplaceBoundary": "PSM is an employer obligation that shapes what an engineer may change and how; it is not a personal certificate, and covering a process does not by itself authorize an individual to alter it.",
          "verificationTips": "Ask whether the unit is a covered process and which management-of-change procedure applies to your work.",
          "officialLinks": [
            {
              "label": "OSHA 29 CFR 1910.119",
              "href": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119",
              "note": "Process safety management requirements."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Three questions before you discuss the offer",
      "interviewChecklistQuestions": [
        {
          "label": "Role center",
          "question": "Is this a development, process or production support role, and is the bonus tied to project milestones or line metrics?"
        },
        {
          "label": "Change authority",
          "question": "What level of parameter or tooling change can I approve, and what triggers a formal management-of-change review?"
        },
        {
          "label": "Site conditions",
          "question": "What shift coverage and on-call rotation applies during trials, and how is that compensated?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: craft you want, conditions you can hold",
      "summary": "Interest in root-cause work does not oblige you to accept permanent on-call, and interest in line improvement does not oblige you to accept validation that always loses to the shipping date. Mark the columns apart.",
      "skillsHeading": "Craft worth developing",
      "skillsOptions": [
        {
          "id": "deviation",
          "track": "roleA",
          "label": "Building a causal chain that survives review",
          "summary": "You would rule out variables with data rather than assert a cause from experience.",
          "interviewQuestions": [
            "How many retests are allowed on a retained sample, and who schedules them?"
          ]
        },
        {
          "id": "scale-up",
          "track": "roleA",
          "label": "Scaling a lab result without surprises",
          "summary": "You state plainly which conclusions cannot yet be extrapolated beyond the pilot.",
          "interviewQuestions": [
            "Who maintains the pilot unit, and how is a failed scale-up reviewed?"
          ]
        },
        {
          "id": "bottleneck",
          "track": "roleB",
          "label": "Naming the station where flow stops",
          "summary": "You measure queue and rework before proposing staffing or takt changes.",
          "interviewQuestions": [
            "How granular is the line data, by station or by shift?"
          ]
        },
        {
          "id": "metrics-first",
          "track": "roleB",
          "label": "Setting the acceptance metric first",
          "summary": "You write the success measure and observation window before touching the line.",
          "interviewQuestions": [
            "Who signs acceptance on an improvement, and how long is the observation window?"
          ]
        }
      ],
      "conditionsHeading": "Conditions worth accepting",
      "conditionsOptions": [
        {
          "id": "site",
          "track": "roleA",
          "label": "Lab and plant in the same week",
          "summary": "You accept climbing, shift coverage and odour or noise, with the PPE the task requires.",
          "interviewQuestions": [
            "How often is field work required, and are eyewash and PPE stations maintained?"
          ]
        },
        {
          "id": "uncertainty",
          "track": "roleA",
          "label": "Conclusions that stay provisional",
          "summary": "You can say highly likely without overclaiming, and hold the line until a retest lands.",
          "interviewQuestions": [
            "When the conclusion is still open and the line wants release, who absorbs that pressure?"
          ]
        },
        {
          "id": "delivery",
          "track": "roleB",
          "label": "Delivery that outranks improvement",
          "summary": "You accept prioritising shipments while still recording what validation is owed.",
          "interviewQuestions": [
            "Do improvement projects pause during peak season, and who restarts them?"
          ]
        },
        {
          "id": "persuasion",
          "track": "roleB",
          "label": "Moving three departments at once",
          "summary": "You accept that adoption depends on convincing process, quality and production.",
          "interviewQuestions": [
            "If quality rejects an improvement, is there an appeal step?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take the last off-spec batch: who found it, who ran the analysis, and who authorised release or rework?"
      ],
      "crossTrackNote": "The columns apply across both jobs. Use a real batch file, the line dashboard and the change-review log to test whether an opening fits your craft and your conditions.",
      "offlinePrintHint": "Print the page, mark the two columns with different symbols, and sketch the change-approval chain in the margin."
    },
    "desktopExercise": {
      "sectionTitle": "A 5-minute paper exercise: two batch records, one release opinion",
      "summary": "All on paper. Write the process review, then the line diagnosis, then one release-or-hold opinion with the signer named.",
      "publicLinksHeading": "Sources you can check: ",
      "publicLinks": [
        {
          "label": "OSHA process safety standard",
          "href": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119",
          "note": "Process safety requirements that shape change authority."
        },
        {
          "label": "O*NET 17-2041.00",
          "href": "https://www.onetonline.org/link/details/17-2041.00",
          "note": "Task statements for chemical engineers."
        },
        {
          "label": "O*NET 17-2112.03",
          "href": "https://www.onetonline.org/link/details/17-2112.03",
          "note": "Task statements for manufacturing engineers."
        }
      ],
      "factSummaryHeading": "Simulated batch record: ",
      "taskA": {
        "title": "Process track: deviation review",
        "instruction": "Write four lines: comparable observations, the different raw-material lot and missing documentation, a proposed verification for the quality owner, and whether the evidence supports a causal claim."
      },
      "taskB": {
        "title": "Line track: bottleneck and improvement",
        "instruction": "Write four lines: where the queue starts, which batches repeat it, the takt or staffing change proposed, and the acceptance metric with its observation window. Name the approver."
      },
      "rubricTitle": "Self-check",
      "rubricHeading": "Two shared items plus one track",
      "rubricPassRule": "Both shared items and every item in your chosen track must be met.",
      "rubricItems": [
        "Shared one: keep a documentation gap separate from an out-of-spec value.",
        "Shared two: state the limit of your conclusion and who may release or tighten.",
        "Process track: give the retest plan and evidence strength without extrapolating.",
        "Line track: give measurable metrics and a window, not a claim that it looks better."
      ],
      "sampleAnswerALabel": "Process track sample: ",
      "sampleAnswerA": "Deviation review: the formulations and test methods match, but the raw-material lots differ and B has no cure-temperature interval on record. Preserve both gaps. The different wait times provide another comparison, not a proven cause. Ask quality to compare approved tests and recover the missing log before deciding whether further review is needed. The packet does not support a release decision. B failed the adhesion limit. The missing temperature entry is a separate gap. Only the quality lead can approve a concession or tighter acceptance.",
      "sampleAnswerBLabel": "Line track sample: ",
      "sampleAnswerB": "Bottleneck and improvement, paper exercise: origin - inspection station, 40 minutes for A and 45 for B. Repetition - two other batches in the same period, so this is not a one-off. Change - add a visual pre-check ahead of inspection to divert obvious rejects and cut re-inspection volume. Metric - mean wait and re-inspection rate over two weeks. Approval - production manager for the staffing and sequence change, with quality confirming the acceptance limit stays untouched. B failed adhesion and its missing temperature interval is a separate gap. The trial addresses waiting only. The quality lead owns any release or change to acceptance.",
      "showPublicLinkNotes": true,
      "factSummary": "Paper construct. Batch A: adhesion passes, 40-minute wait before inspection. Batch B: adhesion below the internal limit, 45-minute wait, one cure-temperature interval missing. Same formulation, different raw material lots. Production asks for release on concession.\n\nVerifiable items. Both retains exist and share a test method. What batch B is missing is a record entry, not an out-of-range value. Two other batches in the same period show similar waits.\n\nFor this exercise the production manager approves scheduling and staffing. The quality lead decides any concession release or tighter acceptance."
    },
    "tools": {
      "title": "Pick the entry that matches where you are stuck",
      "summary": "Decide what you are holding: an engineering posting, a batch file, or only the intention to work in manufacturing. Each entry answers one of those.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Two-track job matcher",
          "description": "Choose a process chemistry role and a line engineering role, then compare duties and environments.",
          "purposeHint": "Both postings say process engineer and you cannot tell who owns the material.",
          "ctaLabel": "Match the tracks",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action sheet",
          "tone": "accent",
          "title": "Change-authority question list",
          "description": "Write down what you want to ask about approvals, review boards and acceptance metrics.",
          "purposeHint": "The exercise raised process questions you will forget in the room.",
          "ctaLabel": "Save the list",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Interest pattern check",
          "description": "See whether you prefer bench and analysis work or floor-level improvement and coordination.",
          "purposeHint": "You want a technical role in manufacturing but not yet which one.",
          "ctaLabel": "See my pattern",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Shift and pressure inventory",
          "description": "Sort out how much plant environment, on-call and delivery pressure you can hold.",
          "purposeHint": "Both tracks appeal, but you are unsure about night coverage and odour.",
          "ctaLabel": "Test the fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual profiles",
      "profileLinks": [
        {
          "label": "Chemical engineers",
          "href": "/en/career/jobs/chemical-engineers"
        },
        {
          "label": "Manufacturing engineers",
          "href": "/en/career/jobs/manufacturing-engineers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between these two engineering roles?",
        "answer": "Choose the cause you want to chase. Chemical engineering means answering for material transformation, process windows and safety boundaries, and proving conclusions in a lab. Manufacturing engineering means answering for flow, takt and whether a change worked, proved on the floor. Many plants call both of them process engineer, so read the posting for whether it owns formulation or the line."
      },
      {
        "id": "boundary",
        "question": "A batch is off spec and the shipment is due, so what gets changed first?",
        "answer": "Separate the two questions. Decide what state the batch is in through process review and retest, and decide why the line is blocked through queue and rework data. Only then discuss concession or rework. Release belongs to quality authority and scheduling to production authority, and neither can substitute its conclusion for the other's decision."
      },
      {
        "id": "entry",
        "question": "What credentials does each role need in the United States?",
        "answer": "Both usually start from an ABET-accredited engineering degree. A PE license is required where engineering work is offered to the public or signed for external use, and chemical engineering has its own PE exam; many plant roles fall under an industrial exemption instead. This page found no occupation-specific license for manufacturing engineers, so employer training and project history carry the weight, plus whatever certification applies to specific equipment."
      },
      {
        "id": "pay",
        "question": "Can the two salaries be compared?",
        "answer": "Compare the offers, not the two national medians as if both were named specialties. At the same location and level, put base pay and guaranteed hours first, then list shift pay, project incentives and unreimbursed travel separately. Check whether the chemical process role credits validation or change review and whether the manufacturing role credits line-improvement ownership and review authority. A title that adds data entry without access to records or acceptance decisions may do little for progression. Annualize guaranteed cash and report contingent pay under its written conditions."
      },
      {
        "id": "automation",
        "question": "What can process simulation and scheduling tools take over?",
        "answer": "They handle calculation and presentation: mass and energy balances, parameter trend comparisons, schedule simulation, bottleneck heat maps, first-draft reports. They do not take the judgement or the signature: whether a deviation is acceptable, whether this batch ships, and who owns the risk of a change. Simulation quality depends entirely on the assumptions fed in, and an authorised person still signs."
      },
      {
        "id": "switch",
        "question": "What carries over between the two roles?",
        "answer": "Moving to the line, you bring data discipline and experimental design, and need to add tooling, takt and station validation. Moving to process work, you bring problem tracking and improvement method, and need chemistry, process safety and material validation depth. Try one real task from the target role on paper before committing."
      }
    ],
    "sourceGroups": [
      {
        "id": "licensure",
        "title": "Licensure and safety sources",
        "links": [
          {
            "label": "NCEES licensure overview",
            "href": "https://ncees.org/licensure/",
            "note": "How the PE process works across states."
          },
          {
            "label": "NCEES PE Chemical exam",
            "href": "https://ncees.org/exams/pe-exam/chemical/",
            "note": "Chemical engineering exam specification."
          },
          {
            "label": "Texas industry exemption",
            "href": "https://pels.texas.gov/exemptions.html",
            "note": "Example of statutory exemption language."
          },
          {
            "label": "OSHA 29 CFR 1910.119",
            "href": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119",
            "note": "Process safety management requirements."
          }
        ]
      },
      {
        "id": "wage",
        "title": "Wage and projection sources",
        "links": [
          {
            "label": "BLS OEWS data tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 national estimates for both occupations."
          },
          {
            "label": "BLS OEWS technical notes",
            "href": "https://www.bls.gov/oes/2025/may/oes_tec.htm",
            "note": "Definitions and reliability guidance for the estimates."
          },
          {
            "label": "BLS employment projections",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025-2035 growth and openings."
          },
          {
            "label": "O*NET table: Manufacturing Engineers (17-2112.03)",
            "href": "https://www.onetonline.org/link/localwages/17-2112.03",
            "note": "United States annual wage row for Industrial Engineers, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "occupation",
        "title": "Occupational profiles",
        "links": [
          {
            "label": "O*NET 17-2041.00",
            "href": "https://www.onetonline.org/link/details/17-2041.00",
            "note": "Task statements for chemical engineers."
          },
          {
            "label": "O*NET 17-2112.03",
            "href": "https://www.onetonline.org/link/details/17-2112.03",
            "note": "Task statements for manufacturing engineers."
          },
          {
            "label": "ABET program search",
            "href": "https://amspub.abet.org/aps/",
            "note": "Program-level accreditation lookup."
          }
        ]
      }
    ]
  },
  {
    "pairId": "chemical-engineers-vs-manufacturing-engineers",
    "locale": "zh-TW",
    "title": "化學工程師 vs 製造工程師：一批塗層不合格，先改配方還是先改產線",
    "shortTitle": "化學工程師 vs 製造工程師",
    "description": "同一批塗層附著力偏低，檢驗區又在排隊。一邊要從製程參數與材料表現找原因，一邊要從工站、節拍與返工紀錄找瓶頸。本文比較兩邊的判斷依據、交付物、入行條件與薪資資料的可比範圍。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "附著力不合格是材料與製程的問題，排隊是產能與節拍的問題，兩件混在一起談就會互相推責。化學工程師用批次紀錄、實驗與趨勢資料說明這一批為什麼偏離製程窗口，並提出複測方案；製造工程師用工站紀錄、返工與等待時間判斷瓶頸在哪、改了到底有沒有效。改配方或改參數要走製程授權，改排程或動治具要走生產授權，兩邊都不能替對方下結論。",
      "roleA": {
        "badgeTitle": "化學工程師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "職缺常寫「製程工程師」「配方工程師」「化工開發工程師」。同一個職稱在煉油、特用化學、塗料與電池材料裡做的事差很多。",
        "keywords": "製程窗口、材料性能、偏差分析、放大驗證"
      },
      "roleB": {
        "badgeTitle": "製造工程師",
        "riasecLabel": "何倫 前三維 RIC",
        "aliases": "職缺常寫「製程工程師」「生產工程師」「工業工程師（製造）」。職稱混用普遍，實際職責看是否管治具、節拍與產線改善。",
        "keywords": "工站節拍、瓶頸定位、返工統計、改善驗證"
      },
      "interviewBoundaryTitle": "面談問清三件事：誰能改參數、誰能動排程、誰驗收",
      "interviewBoundaryQuestions": [
        "製程參數與配方由誰核准變更？我要走什麼申請，審查會有哪些職務參加？",
        "產線排程與治具調整由誰決定？品質與交期衝突時，誰有優先權？",
        "改善案完成後由誰驗收？看哪幾項指標、觀察多久？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 RIC 與 RIC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一批塗層出問題，從取樣走到放行",
      "summary": "把同一批異常拆成兩條線：一條追材料與製程為什麼偏離，一條追產線為什麼塞、改了有沒有效。兩條線在「這批能不能放、下一批怎麼調」這個點上合流。",
      "ariaLabel": "塗層批次異常時製程複核與產線改善的分工與交接",
      "leftZoneTitle": "化學工程師這一側",
      "leftSteps": [
        {
          "title": "取樣與比對",
          "detail": "依批次取留樣，比對同配方歷史資料與本次製程紀錄"
        },
        {
          "title": "定位偏差",
          "detail": "從投料、溫度曲線、固化條件逐項排除，寫明證據強度"
        },
        {
          "title": "給複測方案",
          "detail": "提出小試或複測條件，標明哪些結論還要驗證才能放大"
        }
      ],
      "centerZoneTitle": "同一份批次與產線紀錄",
      "upperBridge": {
        "title": "回傳產線事實",
        "line1": "排隊起點與返工分布",
        "line2": "改動前後對比資料"
      },
      "lowerBridge": {
        "title": "交接異常批次",
        "line1": "批次號、留樣與偏離項",
        "line2": "已排除與待驗證方向"
      },
      "rightZoneTitle": "製造工程師這一側",
      "rightSteps": [
        {
          "title": "定位瓶頸",
          "detail": "看排隊從哪個工站開始，用同類批次核對是否重複出現"
        },
        {
          "title": "設計改善",
          "detail": "調整工站分配、治具或檢驗節拍，寫明預期效果與風險"
        },
        {
          "title": "驗證與固化",
          "detail": "依事前訂的指標比對改動前後，達標才寫進作業標準"
        }
      ]
    },
    "matrix": {
      "title": "選方向前，先把兩條線的差別攤開",
      "summary": "兩個職務都可能被叫「製程」，但一個對物質變化負責，一個對流程穩定負責。下表按決定、紀錄、交付、場所、負荷、入行與摩擦七項對照。",
      "roleAColumn": "化學工程師",
      "roleBColumn": "製造工程師",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "這一次誰決定",
          "roleA": "配方與製程參數變更由製程授權鏈核准；工程師給分析與建議，不能自行改生產參數。",
          "roleB": "排程、工站分配與治具調整由生產授權鏈決定；改善方案要經審查才能上線。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "紀錄的核心對象",
          "roleA": "投料與批次、溫度與時間曲線、留樣檢測結果、偏差與排除過程。",
          "roleB": "工站等待時間、返工與報廢分布、設備可用率、改動前後對比。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物長什麼樣",
          "roleA": "一份偏差分析加複測計畫，寫明結論的證據強度與放大風險。",
          "roleB": "一份瓶頸分析加改善驗證報告，寫明改了什麼、資料怎麼變。",
          "defaultVisible": true
        },
        {
          "id": "setting",
          "dimension": "在哪裡做、節奏如何",
          "roleA": "實驗室、試量產與現場三點跑，放大階段常要跟班。",
          "roleB": "產線現場與辦公室交替，改善期要在現場盯資料。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與安全限制",
          "roleA": "接觸化學品與高溫設備，須依危險物品與製程安全管理規定作業。",
          "roleB": "長時間站立巡線，噪音與設備風險並存，趕交期時壓力集中。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼核",
          "roleA": "以化工相關系所畢業為主；涉及工程設計與簽證責任時，另依技師法規與公司授權分工。",
          "roleB": "以機械、工業工程或相關系所畢業為主；本頁封存資料未列與該職務一一對應的技師證照，實際看公司訓練與專案經歷。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "偏差原因常常只能說到「高度可能」，產線卻要一個今天能不能放的答案。",
          "roleB": "改善見效慢，交期壓力卻按天算，容易被要求先放行再補驗證。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "附著力偏低，檢驗區又排到 45 分鐘",
      "summary": "紙面情境：一條塗層產線的 B 批附著力低於內控值，同時檢驗區排隊。製程紀錄缺一個時段，產線希望先放行再補資料。",
      "triggerLabel": "品質與交期同時告急：",
      "triggerBody": "批次紀錄寫：A 批附著力合格，檢驗前等待 40 分鐘；B 批附著力偏低，等待 45 分鐘；B 批的固化溫度紀錄缺一個時段。產線提出「先以特採放行，下一批再調」。",
      "triggerCaveat": "批次、數值與時間皆為紙面設定，只用來練習判斷順序與交接，不構成製程或放行建議，也不代表任何工廠的實際規程。",
      "rows": [
        {
          "stage": "先核事實",
          "roleLabel": "化學工程師（製程側）",
          "tone": "roleA",
          "verifiedFacts": "A、B 兩批投料與檢測方法可比，留樣齊全；B 批固化溫度缺一個時段，屬紀錄缺漏而非數值異常。",
          "openGaps": "缺該時段溫度，無法判斷是否固化不足；附著力下降與等待時間是否有關也未知。",
          "actionAndApproval": "先補紀錄與留樣複測，把結論標為「待驗證」；是否特採不由製程單方決定。"
        },
        {
          "stage": "核產線",
          "roleLabel": "製造工程師（產線側）",
          "tone": "roleB",
          "verifiedFacts": "排隊從檢驗工站開始，A 批 40 分鐘、B 批 45 分鐘；同期另有兩批出現類似等待。",
          "openGaps": "排隊是檢驗能力不足還是前段波動，尚未用工站資料區分。",
          "actionAndApproval": "標出排隊起點與重複出現的批次，提出節拍或工站調整方案，報生產主管核准。"
        },
        {
          "stage": "合併決定",
          "roleLabel": "品質與生產主管（模擬）",
          "tone": "roleA",
          "verifiedFacts": "製程側待複測、產線側待驗證，兩邊資料都還不支持「先放行」。",
          "openGaps": "客戶交期與內控值的衝突沒有書面處理意見。",
          "actionAndApproval": "由品質主管依特採程序評估，生產主管確認交期影響；雙方簽核後執行，並把結論回填批次檔案。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下可以恢復正常放行",
      "recoveryAcceptanceCriteria": "固化時段紀錄補齊或複測證明性能達標、排隊原因有結論、特採（若採用）有書面核准並限定批次，才恢復正常放行。任一缺漏就維持加嚴檢驗，並保留待查標記。",
      "defenseLayerNote": "品質判定與產能安排是兩套權限：工程師能證明「這一批是什麼狀態」，但不能代替品質主管決定放行；產線能改流程，但不能改判定標準。"
    },
    "payAndCerts": {
      "title": "薪資與資格：職業級數字與職類代理要分清",
      "summary": "勞動部職類別薪資調查對化學工程師有職業級數字（工業及服務業 67,901 元／月）；製造工程師只有「品管、工管及生管工程師」的職類代理值，兩者口徑不同，本頁不做加減。",
      "salaryHeading": "職業級與職類代理，不能相減",
      "salaryBody": "勞動部 114 年職類別薪資調查以工業及服務業全時受僱員工為範圍，公布到職類層級，且不含政府機關、小學以上各級學校與自營作業者。化學工程師有職業級數字：工業及服務業平均經常性薪資每月 67,901 元、113 年全年 119.2 萬元；製造業別為每月 69,725 元、全年 129.2 萬元（114 年 7 月及 113 年全年）。\n\n製造工程師在該調查中未單獨成列，凍結資料只有「品管、工管及生管工程師」的職類代理值：工業及服務業 60,621 元／月、製造業 59,987 元／月。一個是職業級、一個是職類層級，口徑不同，本頁不把兩者相減當成「誰比較高」。\n\n境外參考來自美國 BLS 2025 年 5 月 OEWS。化學工程師職業年薪中位數 125,040 美元，第 10 分位 79,420、第 90 分位 182,880。製造工程專項的工資及就業採工業工程師父職類 17-2112，中位數 102,440 美元、第 10 分位 74,370。父類數字不能當成專項的職業統計。回臺灣評估聘書時，另核本薪、輪班待命、專案獎金與訓練是否影響職等。",
      "certs": [
        {
          "name": "化學工程師：技師資格與簽證責任",
          "officialScope": "涉及工程設計與簽證的業務，依技師相關法規由具資格者辦理；一般製程或研發生產職務未必要求技師資格。",
          "workplaceBoundary": "技師資格與簽證責任綁定，不是所有化工職務的門檻；公司內部仍有授權與審查程序，有資格不代表可自行變更製程。",
          "verificationTips": "先看職缺是否涉及對外出圖或簽證，再核該職務在公司的授權層級。"
        },
        {
          "name": "化學品與製程安全管理要求",
          "officialScope": "使用、儲存或製造危害性化學品的場所，須依職業安全衛生與危險物品相關規定辦理，涉及特定製程者另有製程安全評估與作業許可要求。",
          "workplaceBoundary": "這是事業單位的法定義務與作業授權要求，不等於個人領有證照即可獨立操作；實際作業仍依作業許可與公司規程。",
          "verificationTips": "問清職務是否屬需製程安全評估的單元，以及動火、密閉空間等作業許可怎麼簽。"
        },
        {
          "name": "製造工程師：無一一對應證照",
          "officialScope": "本頁封存資料未列與製造工程師一一對應的技師證照；能力認定以學歷、公司訓練與專案驗證紀錄為主。",
          "workplaceBoundary": "不設對應證照不代表沒有門檻：涉及特定設備或作業（如起重、堆高機、電氣作業）時，仍須由具資格人員執行。",
          "verificationTips": "問清職務是否涉及依法需受訓的作業或特定設備，再核自己的訓練紀錄是否涵蓋。"
        }
      ],
      "interviewChecklistTitle": "談待遇前先問清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "職務定位",
          "question": "這個職缺屬研發、製程還是量產支援？考核看專案節點還是產線指標？"
        },
        {
          "label": "獎金與津貼",
          "question": "專案或改善獎金依什麼條件發？輪班、待命與駐外津貼怎麼算？"
        },
        {
          "label": "授權層級",
          "question": "我可以核准哪一級參數或治具變更？超出範圍時走誰的審查？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄清單：想練什麼、能接受什麼",
      "summary": "技能與工作條件分開勾。喜歡追根因的人，也要確認公司給不給做驗證的時間；喜歡推改善的人，不必接受長期在趕交期與補驗證之間拉扯。",
      "skillsHeading": "我想練的技能",
      "skillsOptions": [
        {
          "id": "deviation",
          "track": "roleA",
          "label": "把偏差寫成可重現的因果鏈",
          "summary": "願意用資料排除變數，而不是憑經驗直接下結論。",
          "interviewQuestions": [
            "出現批次異常時，允許留樣複測幾次？複測排程由誰定？"
          ]
        },
        {
          "id": "scale",
          "track": "roleA",
          "label": "把小試結論安全放大",
          "summary": "願意在小試、試量產與量產之間說清楚哪些結論還不能外推。",
          "interviewQuestions": [
            "試量產設備由誰維護？放大失敗時如何檢討？"
          ]
        },
        {
          "id": "bottleneck",
          "track": "roleB",
          "label": "用資料指出瓶頸在哪一站",
          "summary": "願意先量等待與返工分布，再談改工站還是改節拍。",
          "interviewQuestions": [
            "產線資料能拿到多細？依工站還是依班別？"
          ]
        },
        {
          "id": "metric",
          "track": "roleB",
          "label": "替改善訂出事前指標",
          "summary": "願意在動手前寫明驗收指標與觀察期，避免事後挑資料。",
          "interviewQuestions": [
            "改善案驗收由誰簽核？觀察期一般多長？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "site",
          "track": "roleA",
          "label": "實驗室與現場兩頭跑",
          "summary": "能接受進現場、爬塔與跟班，並面對氣味與噪音環境，依規穿戴防護。",
          "interviewQuestions": [
            "現場作業頻率多高？防護具與沖淋設備是否齊備？"
          ]
        },
        {
          "id": "uncertainty",
          "track": "roleA",
          "label": "結論帶著不確定性",
          "summary": "能接受「高度可能但未證實」的說法，並堅持補驗證而不是先下結論。",
          "interviewQuestions": [
            "結論還沒定時，產線要求放行怎麼處理？"
          ]
        },
        {
          "id": "delivery",
          "track": "roleB",
          "label": "交期壓在改善之前",
          "summary": "能接受趕單時先保交期，同時把驗證補上並留紀錄。",
          "interviewQuestions": [
            "趕單期改善案會暫停嗎？暫停後誰追蹤重啟？"
          ]
        },
        {
          "id": "cross",
          "track": "roleB",
          "label": "在跨部門之間推動",
          "summary": "能接受方案要說服製程、品質與生產三方，落實靠協調而不是指令。",
          "interviewQuestions": [
            "改善方案被品質否決時，有沒有複議流程？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿上一批異常為例：誰發現的、誰做分析、最後誰核准放行或返工？"
      ],
      "crossTrackNote": "兩欄分屬不同職缺也有用。用真實的批次檔案、產線資料與變更審查紀錄，判斷這個職缺是否同時符合你的技能興趣與工作條件。",
      "offlinePrintHint": "列印後用兩種記號分別勾技能與條件，再把公司的變更核准鏈畫在空白處。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上試做：兩批紀錄，一份放行意見",
      "summary": "全程紙上完成。先寫製程複核，再寫產線定位，最後寫一份放行或加嚴的意見並說明誰簽核。",
      "publicLinksHeading": "可以查的公開原件：",
      "publicLinks": [
        {
          "label": "職類別薪資調查表 3（工業及服務業）",
          "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
          "note": "化學工程師 67,901 元／月；製造工程師未單獨成列。"
        },
        {
          "label": "O*NET 17-2041.00 任務條目",
          "href": "https://www.onetonline.org/link/details/17-2041.00",
          "note": "用於對照化學工程師職責，不代表臺灣聘用條件。"
        },
        {
          "label": "O*NET 17-2112.03 任務條目",
          "href": "https://www.onetonline.org/link/details/17-2112.03",
          "note": "用於對照製造工程師職責。"
        }
      ],
      "factSummaryHeading": "模擬批次紀錄：",
      "taskA": {
        "title": "製程軌 · 偏差複核單",
        "instruction": "寫可比條件、原料批號與溫度紀錄缺口、要補給品質主管的證據及目前能判斷的範圍。"
      },
      "taskB": {
        "title": "產線軌 · 瓶頸與改善單",
        "instruction": "寫四行：排隊起點、重複出現的批次、擬改的節拍或工站、驗收指標與觀察期。寫明需要誰核准。"
      },
      "rubricTitle": "自查要點",
      "rubricHeading": "共同兩項加所選一軌",
      "rubricPassRule": "共同兩項與所選一軌全部做到，才算完成。",
      "rubricItems": [
        "共同一｜把紀錄缺漏與數值異常分開寫，不混為一談。",
        "共同二｜寫出明確的結論邊界，並說明誰有權放行或加嚴。",
        "製程軌｜寫出複測方案與證據強度，不外推未驗證的結論。",
        "產線軌｜寫出量化指標與觀察期，不用「明顯改善」這類說法。"
      ],
      "sampleAnswerALabel": "製程軌樣答：",
      "sampleAnswerA": "兩批配方及檢測方法一致，留樣完整，但原料批號不同，B 缺一段固化溫度，等待時間也不一。偏差原因未定。請品質主管補查原料批次、固化紀錄及原方法複核結果；先保留待查，無法據此放行。 B 批附著力低於內控限值，缺溫度紀錄是另一項待查。放行或加嚴由品質主管決定。",
      "sampleAnswerBLabel": "產線軌樣答：",
      "sampleAnswerB": "瓶頸與改善單（紙面模擬）：排隊起點—檢驗工站，A 批 40 分鐘、B 批 45 分鐘。重複出現—同期另兩批同類等待，不是單批偶發。擬改—在檢驗前增設外觀預檢工站，把不合格件提前攔下，降低複檢比例。驗收指標—平均等待時間與複檢率，觀察兩週。核准—生產主管核准排程與工站調整，品質部門確認判定標準不變。 B 批附著力實測不合格，另缺一段溫度紀錄。產線改善只處理等待，是否放行或加嚴由品質主管決定。",
      "showPublicLinkNotes": true,
      "factSummary": "紙面設定。 A 批：附著力合格，檢驗前等待 40 分鐘。B 批：附著力低於內控值，等待 45 分鐘，固化溫度紀錄缺一個時段。兩批同配方，投料批號不同。產線希望以特採放行。\n\n可核項目。 兩批留樣都在，檢測方法相同；B 批缺的是紀錄不是數值；同期另有兩批出現類似等待。\n\n本題權限：生產主管核准排程與工站，品質主管決定是否讓步放行或加嚴。"
    },
    "tools": {
      "title": "從你卡住的那一步挑一個入口",
      "summary": "先看手上是哪份資料：一份工程師招募公告、一份批次檔案，還是只有一個「想做製程」的念頭。四個入口各解決一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "手動選一個化工製程職和一個製造工程職，逐項看任務與工作環境。",
          "purposeHint": "兩份招募都寫製程工程師，卻分不清誰對材料負責、誰對產線負責時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把要問的授權層級、變更審查與驗收指標寫成一頁。",
          "purposeHint": "試做之後想追問公司實際流程，但怕面談時問漏。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫職業興趣測驗",
          "description": "看你更願意長期做實驗與資料分析，還是做現場改善與協調。",
          "purposeHint": "還沒定方向，只知道想進製造業技術職時先做這一項。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的現場環境、輪班與交期壓力。",
          "purposeHint": "兩個方向都不排斥，但不清楚自己受不受得了現場環境。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份單職檔案",
      "profileLinks": [
        {
          "label": "化學工程師",
          "href": "/zh-TW/career/jobs/chemical-engineers"
        },
        {
          "label": "製造工程師",
          "href": "/zh-TW/career/jobs/manufacturing-engineers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "化學工程師和製造工程師怎麼選？",
        "answer": "看你想追哪一類原因。願意對物質變化、製程窗口與安全邊界負責，喜歡用實驗證明結論，就走化工方向；願意對流程穩定、節拍與改善效果負責，喜歡在現場用資料推動修改，就走製造方向。兩個職稱在許多工廠都被叫製程工程師，投遞前先看職缺寫的是管配方還是管產線。"
      },
      {
        "id": "boundary",
        "question": "一批產品不合格又要趕交期，先改哪一項？",
        "answer": "先把兩件事分開：這批處於什麼狀態，以及產線為什麼塞。前者靠製程複核與複測，後者靠工站與返工資料。兩件都完成後，才談特採或返工。放行屬品質權限，排程屬生產權限，任何一方都不能用自己的結論取代對方的判斷。"
      },
      {
        "id": "tw-entry",
        "question": "在臺灣入行需要什麼條件？",
        "answer": "兩個職務多以化工、機械或工業工程相關系所畢業為起點。涉及工程設計與簽證的業務，依技師法規由具資格者辦理；一般製程或量產支援職務未必要求技師資格。本頁封存資料未列製造工程師的一一對應證照，實際條件看公司訓練與專案經歷；若涉及特定作業或設備，仍須由具資格人員執行。"
      },
      {
        "id": "pay",
        "question": "兩者的薪水可以直接比嗎？",
        "answer": "臺灣化學工程師有本職類資料，製造工程師可見品管、工管及生管工程師的合併值。美國 102,440 美元也屬工業工程師父類。比聘書時先拆本薪、輪班、駐廠與有條件的績效。同地同職等核對製程端的驗證及變更責任，與製造端的改善成果及異常複核是否反映在升等。若只填入數據卻不參與複核，需考量進階空間。固定給付折成年額，另列加班與差旅費。"
      },
      {
        "id": "automation",
        "question": "製程模擬與排程系統能接手哪些工作？",
        "answer": "規則明確、結果可複核的環節最容易被接手：物料與能量衡算、參數趨勢比對、排程模擬、瓶頸熱圖、報告初稿。不能接手的是判斷與責任：這個偏離能不能接受、這批能不能放、改動後風險由誰承擔。模擬結果取決於輸入假設，假設錯了結論就錯，簽核仍要由有授權的人完成。"
      },
      {
        "id": "switch",
        "question": "兩者之間轉職，哪些經驗帶得走？",
        "answer": "化工轉製造，帶得走的是資料分析與實驗設計習慣，要補治具、節拍與工站驗證；製造轉化工，帶得走的是問題追蹤與改善方法，要補化工原理、製程安全與材料驗證。轉職前先用目標職務的真實紀錄做一次紙上分析，看自己是否願意長期處理這類問題。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資資料",
        "links": [
          {
            "label": "職類別薪資調查表 3（工業及服務業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "化學工程師 67,901 元／月、全年 119.2 萬元；製造工程師未單獨成列。"
          },
          {
            "label": "職類別薪資調查表 5（製造業）",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435005.ods",
            "note": "化學工程師製造業別 69,725 元／月；「品管、工管及生管工程師」代理值 59,987 元／月。"
          }
        ]
      },
      {
        "id": "us-reference",
        "title": "美國資料（僅作境外參考）",
        "links": [
          {
            "label": "BLS OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計，涵蓋受僱支薪工作者。"
          },
          {
            "label": "BLS 職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就業與空缺預測，市場為美國。"
          },
          {
            "label": "OSHA 製程安全管理標準",
            "href": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.119",
            "note": "美國製程安全管理要求，用於理解變更審查的概念。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職業任務對照",
        "links": [
          {
            "label": "O*NET 17-2041.00",
            "href": "https://www.onetonline.org/link/details/17-2041.00",
            "note": "美國化學工程師任務條目，不構成臺灣聘用依據。"
          },
          {
            "label": "O*NET 17-2112.03",
            "href": "https://www.onetonline.org/link/details/17-2112.03",
            "note": "美國製造工程師任務條目。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "choreographers-vs-dancers",
    "locale": "zh",
    "title": "编舞师 vs 舞者：换到更窄的场地，第八拍撞位谁来改",
    "shortTitle": "编舞师 vs 舞者",
    "description": "同一段舞从宽舞台搬到窄排练场，两名舞者在第八拍同时到达同一标记点。本文比较谁定版本、谁反馈问题、记录怎么留、入行靠什么，以及两份薪酬资料为什么不能直接比。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "动作与队形的版本由编舞师定，舞者在排练中发现问题、反馈冲突，并按要求执行新版本。舞者可以提出“这个拍点两个人会同时到同一个点”，但不能自己改整段走位；编舞师可以改入场顺序与位置，也要把改动写进版本记录、让全组按同一版排练。出了问题先分清是版本没更新，还是执行没跟上。",
      "roleA": {
        "badgeTitle": "编舞师",
        "riasecLabel": "霍兰德 前三维 ASE · 档案码 AS",
        "aliases": "岗位常写“舞蹈编导”“形体设计”“动作指导”。在院团、商业演出与影视项目中，职责范围差别很大：有的只管一段，有的要带整台。",
        "keywords": "动作结构、队形调度、版本记录、排练带领"
      },
      "roleB": {
        "badgeTitle": "舞者",
        "riasecLabel": "霍兰德 前三维 ARS",
        "aliases": "招聘常见“舞蹈演员”“群舞演员”“跟组演员”。同一职名在院团是编制岗，在商业项目里可能是按场次结算的临时合作。",
        "keywords": "动作执行、拍点记忆、伙伴距离、现场反馈"
      },
      "interviewBoundaryTitle": "进组前问清三件事：谁定版本、改动怎么通知、出了事谁负责",
      "interviewBoundaryQuestions": [
        "走位改动由谁确认？改完通过什么方式通知全组，口头还是书面？",
        "如果我发现走位会撞人或踩不到标记，向谁报、多久内要有回复？",
        "版本更新后如果有人还按旧版跳，责任怎么算？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 AS 与 ARS。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "一个撞位问题，从排练场走到版本记录",
      "summary": "把一次走位冲突拆成两条线：一条在排练场发现并上报，一条在编舞侧判断并改版。两条线在“全组按哪一版走”这个节点上合流。",
      "ariaLabel": "场地变更后编舞改版与舞者执行反馈的分工与交接",
      "leftZoneTitle": "编舞师这一侧",
      "leftSteps": [
        {
          "title": "判断影响",
          "detail": "看这一改会不会破坏整体队形与音乐对位，必要时改整段"
        },
        {
          "title": "改版并试走",
          "detail": "调整入场顺序或位置，让全组按新版走一遍确认可行"
        },
        {
          "title": "记录与交代",
          "detail": "更新版本号与走位图，说明从哪次排练起执行"
        }
      ],
      "centerZoneTitle": "同一份走位与版本记录",
      "upperBridge": {
        "title": "上报冲突",
        "line1": "拍点、位置与人数",
        "line2": "现场可用空间"
      },
      "lowerBridge": {
        "title": "下发新版本",
        "line1": "改后的顺序与标记点",
        "line2": "从哪次排练开始执行"
      },
      "rightZoneTitle": "舞者这一侧",
      "rightSteps": [
        {
          "title": "按版执行",
          "detail": "记住本版走位与拍点，在排练中按同一版走完"
        },
        {
          "title": "发现冲突",
          "detail": "记下哪一拍、哪两个位置会重叠，用手机或纸面标出"
        },
        {
          "title": "上报并等版",
          "detail": "向编舞或排练负责人说明冲突，等新版本再改动作"
        }
      ]
    },
    "matrix": {
      "title": "选方向前，把两条线的差别摆开",
      "summary": "两岗在同一间排练场里，但一个对整段结构负责，一个对自己和伙伴的位置负责。下表按决定、记录、交付、节奏、负荷、入行与摩擦七项对照。",
      "roleAColumn": "编舞师",
      "roleBColumn": "舞者",
      "expandButtonLabel": "展开其余 2 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "decision",
          "dimension": "这一次谁决定",
          "roleA": "动作与队形的版本由编舞师定，改整段还是只改一处也由其判断；涉及整台结构时还要与导演或艺术负责人确认。",
          "roleB": "本版动作按编舞要求执行；发现冲突可以提出，但不能自行改整段，也不能代替他人决定位置。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "记录的核心对象",
          "roleA": "版本号、走位图、音乐对位、改动原因与生效场次。",
          "roleB": "个人标记点、与伙伴的距离、拍点提示、自己容易出错的段落。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物长什么样",
          "roleA": "一份可复排的版本说明，别人拿着它能把这段重新排出来。",
          "roleB": "一次按新版本完成的演出或排练，加上对现场问题的具体反馈。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "节奏与场所",
          "roleA": "集中排练期与合成期最忙，演出期还要盯场次微调。",
          "roleB": "排练与演出交替，演出季可能连续多场，身体恢复时间被压缩。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "体力与身体风险",
          "roleA": "长时间站立示范与反复走位，示范动作本身也有受伤风险。",
          "roleB": "高强度重复与地面动作，脚踝、膝盖与腰背是常见损耗点。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎么核",
          "roleA": "公开职业资料没有给出与该职业一一对应的资格证；实际看作品、编创经历与带排练能力。",
          "roleB": "以试演与作品片段为主，院团多要求专业院校背景或同等训练年限，商业项目更看现场配合。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "改动一处会牵动整段，改完还要让所有人真的改过来。",
          "roleB": "发现问题的人往往不是能改的人，报得太晚就只能带着风险上台。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "第八拍两条走位交叉，原 B 点已取消",
      "summary": "纸面情境：一段群舞从宽舞台换到较窄排练场，两名舞者在第八拍从相对方向换位，标记点被取消一个，双方仍按旧版走。",
      "triggerLabel": "旧版走位遇到新场地：",
      "triggerBody": "旧走位图写：第八拍甲到 A 点、乙到 B 点，两人相对穿行。新场地取消 B 点，可用宽度比原舞台窄约一米。排练时两人在第八拍相撞，均未受伤。距首演还有五天。",
      "triggerCaveat": "人物、拍点与尺寸均为纸面设定，只用于练习上报与改版顺序，不构成排练或安全建议，也不代表任何团方的实际做法。",
      "rows": [
        {
          "stage": "先核事实",
          "roleLabel": "舞者（执行侧）",
          "tone": "roleB",
          "verifiedFacts": "相撞发生在第八拍，双方都按旧版走位执行；新场地的可用宽度与标记点变化有现场记录。",
          "openGaps": "是版本没更新，还是更新了但没传达到位，现有记录看不出来。",
          "actionAndApproval": "如实上报拍点、位置与场地变化，暂停该段单独练习，等新版本；不自行改动整段。"
        },
        {
          "stage": "判断改法",
          "roleLabel": "编舞师（版本侧）",
          "tone": "roleA",
          "verifiedFacts": "旧版依赖两个相对标记点，新场地只剩一个；同类调整在第三段有过先例。",
          "openGaps": "改成错位穿行会不会影响后面的队形与音乐对位，还没试过。",
          "actionAndApproval": "改入场顺序并让全组试走一遍，确认可行后更新版本号；整台结构若受影响，须与导演确认。"
        },
        {
          "stage": "传达与执行",
          "roleLabel": "排练负责人（模拟）",
          "tone": "roleA",
          "verifiedFacts": "新版本已试走通过，改动涉及四人两处位置。",
          "openGaps": "缺席当日排练的演员尚未看到新版；首演前只剩三次合排。",
          "actionAndApproval": "由排练负责人确认新版生效场次，书面通知全组并安排补排；未参加补排者不得直接上台。"
        }
      ],
      "recoveryAcceptanceTitle": "什么条件下可以按新版上台",
      "recoveryAcceptanceCriteria": "新版走位有书面记录与版本号、全组（含缺席者）都完成一次按新版的完整走位、场地标记点已按新场地重设，才按新版上台。任一条件缺失，暂停该段。替代走位须由编舞与导演按新场地确认，并全组补排通过后再放行。",
      "defenseLayerNote": "发现问题的人与能改版本的人分开，是这套流程的关键：舞者负责如实上报，编舞负责判断与改版，排练负责人负责让所有人真的改过来。"
    },
    "payAndCerts": {
      "title": "薪酬与资格：国内看行业，美国看同一调查的时薪",
      "summary": "国内两岗共用文化、体育和娱乐业行业工资。美国 2025 年 5 月同一调查有两个职业的时薪中位数，可在该市场按小时比较。",
      "salaryHeading": "为什么这里不给一个高低结论",
      "salaryBody": "国家统计局 2025 年城镇单位工资表把文化、体育和娱乐业作为一个行业公布：非私营单位年平均 129,447 元，私营单位 64,015 元，均为税前、含行业内全部岗位。两岗共用这一组行业参照。此表没有各自的薪资，院团编制、项目合作与商业演出也未单独区分。\n\n美国 BLS 2025 年 5 月 OEWS 同时公布两岗时薪。编舞师中位数 26.59 美元／小时，低端十分位 16.39、高端 66.65；舞者中位数 24.80 美元／小时，低端 14.88、高端 52.30。同一调查的时薪中位差为 1.79 美元。无需假设全年有足够排练和演出工时。\n\n在国内谈实际收入，关键在合同形式：院团编制按岗位等级与演出场次计发；项目制按排练期与演出场次结算，排练是否有报酬、差旅与住宿谁承担、取消场次怎么算，都会明显改变实际到手。问清这些，比看行业均值有用。",
      "certs": [
        {
          "name": "编舞：无一一对应职业资格",
          "officialScope": "公开职业资料没有给出与编舞师一一对应的职业资格证；能力认定以作品、编创经历与带排练记录为主。",
          "workplaceBoundary": "没有统一资格证不等于没有门槛：院团与项目方会自行设试排、面试或作品评审，标准各家不同。",
          "verificationTips": "问清对方看的是完整作品、片段还是现场试排，再准备对应材料。"
        },
        {
          "name": "舞者：以试演与作品片段核能力",
          "officialScope": "舞者入行主要靠试演与作品片段，专业院团多要求相关专业训练背景或同等年限，商业项目更看现场配合与可排期。",
          "workplaceBoundary": "试演通过只代表这一次被选中，不代表具备长期合约或教学资格；带课另看教学经历。",
          "verificationTips": "确认试演内容（自选片段还是指定组合）、是否需要即兴，以及是否有复试。"
        }
      ],
      "interviewChecklistTitle": "签约前先问清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "合同形式",
          "question": "是院团编制、项目合约还是按场次结算？排练期有没有报酬？"
        },
        {
          "label": "工作量",
          "question": "一周排练几次、每次多久？演出季连续几场？中间有没有恢复日？"
        },
        {
          "label": "署名与版权",
          "question": "作品署名怎么写？后续复排、录像与商用是否需要另行授权？"
        }
      ]
    },
    "checklist": {
      "title": "两栏清单：想练什么、能接受什么",
      "summary": "技能与工作条件分开勾。想做编创的人，也要确认团方给不给试排时间；愿意上台的人，不必接受没有恢复日的连续场次。",
      "skillsHeading": "我想练的技能",
      "skillsOptions": [
        {
          "id": "structure",
          "track": "roleA",
          "label": "把一段动作写成别人能复排的说明",
          "summary": "愿意用走位图、拍点与文字把版本固定下来，而不是只留在自己身上。",
          "interviewQuestions": [
            "团里有没有固定的版本记录方式？改动由谁归档？"
          ]
        },
        {
          "id": "coach",
          "track": "roleA",
          "label": "带一群人真的改过来",
          "summary": "愿意重复示范、盯细节，也要处理有人跟不上或不愿改的情况。",
          "interviewQuestions": [
            "排练时间怎么分配？缺席的人怎么补？"
          ]
        },
        {
          "id": "marking",
          "track": "roleB",
          "label": "把自己的标记点记成可复用的方法",
          "summary": "愿意记录自己在哪些拍点容易出错，用固定方法校准位置。",
          "interviewQuestions": [
            "合成期会有几次带服装带灯光的排练？"
          ]
        },
        {
          "id": "reporting",
          "track": "roleB",
          "label": "把现场问题报得清楚可改",
          "summary": "愿意说清哪一拍、哪两个人、可用空间多少，而不是只说“这里不舒服”。",
          "interviewQuestions": [
            "发现问题后一般向谁报？多久能得到回复？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作条件",
      "conditionsOptions": [
        {
          "id": "rehearsal-load",
          "track": "roleA",
          "label": "集中排练与合成期的高强度",
          "summary": "能接受连续多日长时间排练，并在合成期反复调整。",
          "interviewQuestions": [
            "合成期一般几天？每天排练多少小时？"
          ]
        },
        {
          "id": "authorship",
          "track": "roleA",
          "label": "署名与改动的边界",
          "summary": "能接受导演或艺术负责人对整台结构有最终决定权，同时争取自己段落的署名。",
          "interviewQuestions": [
            "作品署名怎么定？他人改动我的段落要经谁同意？"
          ]
        },
        {
          "id": "body",
          "track": "roleB",
          "label": "身体损耗与恢复",
          "summary": "能接受高强度重复与地面动作，也要自己安排热身、拉伸与恢复。",
          "interviewQuestions": [
            "有没有随团或可联系的康复资源？受伤期间如何安排？"
          ]
        },
        {
          "id": "season",
          "track": "roleB",
          "label": "演出季的连续场次",
          "summary": "能接受一段时间内高频演出，中间休息有限。",
          "interviewQuestions": [
            "一个演出季多少场？连续几场后有休息？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次场地变更为例：谁发现的、怎么改版、谁通知全组？"
      ],
      "crossTrackNote": "两栏分属不同岗位也有用。用真实的排练记录、版本说明与合同条款，判断这个岗位是否同时符合你的技能兴趣与工作条件。",
      "offlinePrintHint": "打印后用两种记号分别勾技能与条件，再把团方的改版流程画在空白处。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分钟纸面试做：一张走位图，一次改版",
      "summary": "全程纸面完成。标出冲突，再分别写候选改版和舞者报告，说明由谁确认、在哪次合排前确认。",
      "publicLinksHeading": "可以查的公开原件：",
      "publicLinks": [
        {
          "label": "O*NET 27-2032.00 任务条目",
          "href": "https://www.onetonline.org/link/details/27-2032.00",
          "note": "用于对照编舞职责，不代表中国大陆准入。"
        },
        {
          "label": "O*NET 27-2031.00 任务条目",
          "href": "https://www.onetonline.org/link/details/27-2031.00",
          "note": "用于对照舞者职责。"
        },
        {
          "label": "BLS｜OEWS 数据表入口",
          "href": "https://www.bls.gov/oes/tables.htm",
          "note": "美国工资调查入口，仅作方法参考。"
        }
      ],
      "factSummaryHeading": "模拟走位说明：",
      "taskA": {
        "title": "编舞轨 · 改版说明",
        "instruction": "写四行：冲突点、改后的顺序与位置、对后续段落的影响、版本号与生效场次。写明若影响整台结构需与谁确认。 另写要查看的发布和收件记录，并标明目前能确认哪一步。"
      },
      "taskB": {
        "title": "舞者轨 · 现场反馈单",
        "instruction": "写三行：哪一拍、哪两个人、可用空间多少；你已做的处理；你需要谁在多长时间内回复。不得自行改整段。 另写要查看的发布和收件记录，并标明目前能确认哪一步。"
      },
      "rubricTitle": "自查要点",
      "rubricHeading": "共同两项加所选一轨",
      "rubricPassRule": "共同两项与所选一轨全部做到，才算完成。",
      "rubricItems": [
        "共同一｜写清拍点、人员与空间三个要素，不用“感觉会撞”这种描述。",
        "共同二｜区分新版尚未发布与已发布但未传达现场，写明要查发布单和收件记录。",
        "编舞轨｜给出可复排的改版与生效场次，写明对后续段落的影响。",
        "舞者轨｜给出具体反馈与等待条件，不代替编舞改版。"
      ],
      "sampleAnswerALabel": "编舞轨样答：",
      "sampleAnswerA": "第 8 拍旧图让甲到 A、乙到已取消的 B，新场地约少一米，两人相对穿行。拟 v3：乙第 7 拍先去 C，乙到位后甲第 8 拍去 A。第 9 拍和下一段待合排核对；获批才用于首演。导演确认影响整台的改动。查新版发布单和排练场收件记录。现场只有 v2，不能区分新版未发与已发未达。",
      "sampleAnswerBLabel": "舞者轨样答：",
      "sampleAnswerB": "旧 v2 在第 8 拍让甲、乙对穿到 A、B，B 已取消、宽度约少一米。暂停该段。请编舞在下次合排前给新版和生效场次，不自行移动贴标。查新版编号及发布时间，再查排练场收件记录。两项均缺，暂不能区分未发版与已发未达。",
      "showPublicLinkNotes": true,
      "factSummary": "纸面设定。 群舞一段，八人。旧版：第八拍甲到 A 点、乙到 B 点，两人相对穿行。新场地取消 B 点，可用宽度比原舞台窄约一米。首演还有五天，已合排两次。\n\n已知条件。 旧版走位图仍有 A、B 两点标注；新场地地面已按旧图贴标；有一名演员上次合排缺席。 模拟旧图为 v2。场地方另给一个待试标记 C，画在 A 外侧审定范围内。只试错开出发：乙第 7 拍先去 C，到位后甲第 8 拍再去 A；未实测第 9 拍和下一段。编舞须在下次合排前回覆；导演确认影响整台的变更。 材料只有现场 v2，未附新版发布或送达记录。"
    },
    "tools": {
      "title": "舞台上的分工，从哪一步开始问",
      "summary": "先看手上是哪份材料：一份剧组招募、一张走位图，还是只有一个“想跳舞”的念头。四个入口各解决一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任务",
          "meta": "双岗对照",
          "tone": "neutral",
          "title": "职业对比工具",
          "description": "手动选一个编创岗和一个表演岗，逐项看任务与工作环境。",
          "purposeHint": "两份招募都写“舞蹈相关”，却分不清谁定版本、谁执行时使用。",
          "ctaLabel": "手选两岗",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记下一步",
          "meta": "行动记录",
          "tone": "accent",
          "title": "职业探索工作表",
          "description": "把要问的合同形式、排练报酬与署名安排写成一页。",
          "purposeHint": "试做之后想追问团方实际流程，但怕面谈时问漏。",
          "ctaLabel": "打开工作表",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看兴趣",
          "meta": "60 题",
          "tone": "roleA",
          "title": "霍兰德职业兴趣测试",
          "description": "看你更愿意长期做创作与调度，还是做执行与配合。",
          "purposeHint": "还没定方向，只知道想留在舞台相关行业时先做这一项。",
          "ctaLabel": "看职业兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 题",
          "tone": "roleB",
          "title": "费马职业测试",
          "description": "梳理你能接受的排练强度、演出季密度与收入不稳定。",
          "purposeHint": "两个方向都不排斥，但不清楚自己受不受得了项目制收入。",
          "ctaLabel": "看工作偏好",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "两岗位档案",
      "profileLinks": [
        {
          "label": "编舞师",
          "href": "/zh/career/jobs/choreographers"
        },
        {
          "label": "舞者",
          "href": "/zh/career/jobs/dancers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "编舞师和舞者怎么选？",
        "answer": "看你想对什么负责。愿意对整段结构与版本负责、喜欢带人排练并处理调度，就往编创方向走；愿意对执行质量与现场配合负责、喜欢用身体完成作品，就走表演方向。两者在同一间排练场工作，但一个定版本，一个执行版本，用“谁改的最后一句”就能分辨。"
      },
      {
        "id": "collision",
        "question": "舞者发现走位会撞人，能自己改吗？",
        "answer": "不能自己改整段。正确做法是先把拍点、人员和可用空间说清，报给编舞或排练负责人，等新版本再按新版排练。编舞判断改动会不会影响后续队形与音乐对位，改完要更新版本号并让全组（含缺席者）走一遍，才算真正落地。"
      },
      {
        "id": "cn-entry",
        "question": "在中国大陆入行需要什么资格？",
        "answer": "两岗都没有一一对应的职业资格证。舞者主要靠试演与作品片段，专业院团多要求相关专业训练背景或同等年限；编舞靠作品、编创经历与带排练能力，院团与项目方会自行设试排或作品评审。投递前问清对方看的是完整作品、片段还是现场试排。"
      },
      {
        "id": "pay",
        "question": "两岗的收入能比较吗？",
        "answer": "国内公开表的 2025 年城镇非私营单位 129,447 元和私营单位 64,015 元为文化、体育和娱乐业年平均。美国 2025 年 5 月 OEWS 的编舞师时薪中位数是 26.59 美元、舞者 24.80 美元。同一调查每小时差 1.79 美元，项目实际收入还要看保证场次和排练是否计酬。\n\n同城同层级对照保证场次与带薪排练，工资先按可保证的时间算。编舞的版权、返稿和代排责任另列，舞者的演出、替补及取消费另算。只承担签到或传通告的岗位，不能按创作或表演责任估价。"
      },
      {
        "id": "automation",
        "question": "录像回放与动作捕捉能替这两岗做哪些事？",
        "answer": "能接手的是记录与比对：把排练录下来做版本对照、用动作捕捉核对队形间距、把走位图数字化便于改版、自动生成场次表。不能接手的是判断与责任：这一段该不该改、改成什么、谁上台。工具能让讨论有依据，署名与上台安排仍由人决定。"
      },
      {
        "id": "switch",
        "question": "两者之间转换，哪些经验能带走？",
        "answer": "舞者转编创，能带走的是动作语汇、呼吸节奏与对伙伴距离的理解，要补的是全组调度、版本记录与带人排练；编舞转表演，要按角色重新测试身体条件与动作要求，并适应被安排的位置。转之前先用一段真实作品做一次纸面改版，看自己是否愿意长期做这类判断。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-wage",
        "title": "工资统计口径",
        "links": [
          {
            "label": "2025 年城镇单位年平均工资表（国家统计局）",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "文化、体育和娱乐业：非私营 129,447 元、私营 64,015 元，行业口径，未分职业。"
          },
          {
            "label": "国家统计局｜2025 年工资数据解读",
            "href": "https://www.stats.gov.cn/sj/sjjd/202605/t20260515_1963706.html",
            "note": "统计范围与可比口径说明。"
          }
        ]
      },
      {
        "id": "occupation-reference",
        "title": "职业任务对照资料",
        "links": [
          {
            "label": "O*NET OnLine｜27-2032.00",
            "href": "https://www.onetonline.org/link/details/27-2032.00",
            "note": "美国编舞师任务条目，不构成中国大陆准入依据。"
          },
          {
            "label": "O*NET OnLine｜27-2031.00",
            "href": "https://www.onetonline.org/link/details/27-2031.00",
            "note": "美国舞者任务条目。"
          }
        ]
      },
      {
        "id": "wage-reference",
        "title": "境外工资资料（不可换算）",
        "links": [
          {
            "label": "BLS｜OEWS 数据表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全国估计；编舞按年薪、舞者按小时发布，单位不同。"
          },
          {
            "label": "BLS 职业预测表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就业预测，市场为美国。"
          }
        ]
      },
      {
        "id": "us-ooh-hourly-comparison",
        "title": "美国同表时薪",
        "links": [
          {
            "label": "BLS Dancers and Choreographers · Pay",
            "href": "https://www.bls.gov/ooh/entertainment-and-sports/dancers-and-choreographers.htm#tab-5",
            "note": "May 2025 两职业同表时薪。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "choreographers-vs-dancers",
    "locale": "en",
    "title": "Choreographers vs. Dancers: When a Smaller Stage Breaks the Eighth Count",
    "shortTitle": "Choreographers vs. dancers",
    "description": "A piece moves from a wide stage to a narrow rehearsal room and two dancers arrive at the same mark on the eighth count. This comparison covers who owns the version, who reports the conflict, how changes are recorded, and why the two wage figures cannot be placed on one scale.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The choreographer owns the movement and staging version; dancers report what breaks in rehearsal and perform the version they are given. A dancer can say that two people arrive at one mark on the same count, but cannot restage the section alone. A choreographer can reorder entrances and shift positions, and then has to write it down and get the whole cast on that version. When something goes wrong, the first question is whether the version changed or whether the change never reached the room.",
      "roleA": {
        "badgeTitle": "Choreographer",
        "riasecLabel": "Holland top 3 ASE · profile code AS",
        "aliases": "Credits read as choreographer, movement director, or staging consultant. The scope ranges from one number to an entire evening, and the contract usually says which.",
        "keywords": "Movement structure, staging plan, version control, rehearsal leadership"
      },
      "roleB": {
        "badgeTitle": "Dancer",
        "riasecLabel": "Holland top 3 ARS",
        "aliases": "Postings say company dancer, ensemble member, or project dancer. The same title can be a salaried company position or a per-show engagement with no rehearsal pay.",
        "keywords": "Count accuracy, personal marks, spacing to partners, floor feedback"
      },
      "interviewBoundaryTitle": "Three things to settle before the first rehearsal",
      "interviewBoundaryQuestions": [
        "Who confirms a staging change, and how does the cast hear about it: in the room, by message, or on paper?",
        "If I find a spacing conflict that risks a collision, who do I tell and how fast should an answer come back?",
        "If someone performs the old version after a change, how is that handled?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report AS and ARS. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "One spacing conflict, from the floor to the version log",
      "summary": "Split a staging conflict into two lines: one surfaces it in rehearsal, the other judges and re-versions it. They meet at the only question that matters on opening week: which version does the cast perform?",
      "ariaLabel": "How staging revision and dancer feedback divide after a venue change",
      "leftZoneTitle": "Choreographer side",
      "leftSteps": [
        {
          "title": "Judge the impact",
          "detail": "Check whether the fix breaks the formation or the musical phrasing, and widen the change if needed"
        },
        {
          "title": "Revise and walk it",
          "detail": "Change the entrance order or positions and run the whole cast through once"
        },
        {
          "title": "Log and brief",
          "detail": "Update the version number and staging chart, and say from which rehearsal it applies"
        }
      ],
      "centerZoneTitle": "One staging and version record",
      "upperBridge": {
        "title": "Conflict goes up",
        "line1": "Count, positions and cast size",
        "line2": "Usable floor width"
      },
      "lowerBridge": {
        "title": "New version comes down",
        "line1": "Revised order and marks",
        "line2": "Which rehearsal starts it"
      },
      "rightZoneTitle": "Dancer side",
      "rightSteps": [
        {
          "title": "Perform the version",
          "detail": "Learn the current marks and counts, and run the section as written"
        },
        {
          "title": "Find the conflict",
          "detail": "Note which count and which two positions overlap, on paper or on video"
        },
        {
          "title": "Report and hold",
          "detail": "Tell the choreographer or rehearsal director, and wait for a version instead of improvising"
        }
      ]
    },
    "matrix": {
      "title": "Seven differences to weigh before you pick a side",
      "summary": "Both jobs share a rehearsal room, but one answers for the structure of the whole section and the other for their own position and their partners'. Rows cover authority, records, deliverables, rhythm, physical cost, entry and friction.",
      "roleAColumn": "Choreographer",
      "roleBColumn": "Dancer",
      "expandButtonLabel": "Show 2 more: How entry is checked, Most underrated friction",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "authority",
          "dimension": "Who decides this time",
          "roleA": "The choreographer sets the movement and staging version and decides whether a fix is local or structural, with the director confirming changes to the evening's shape.",
          "roleB": "Dancers perform the current version and may raise a conflict, but do not restage the section or reassign someone else's mark.",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "What the record captures",
          "roleA": "Version number, staging chart, musical counts, the reason for the change and the performance it takes effect from.",
          "roleB": "Personal marks, distance to partners, count cues, and the passages where they habitually drift.",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "What you hand over",
          "roleA": "A restageable version document that lets someone else remount the section without you.",
          "roleB": "A performance or run-through on the current version, plus specific feedback about what failed on the floor.",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "Where the month goes",
          "roleA": "Heavy in the rehearsal and technical period, with small adjustments continuing through the run.",
          "roleB": "Rehearsal and performance alternate, and a run can stack shows with little recovery time.",
          "defaultVisible": true
        },
        {
          "id": "physical",
          "dimension": "Physical cost and injury risk",
          "roleA": "Long standing hours and repeated demonstration, with injury risk in the demonstrating itself.",
          "roleB": "High repetition and floor work, with ankles, knees and lower back absorbing most of it.",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "How entry is checked",
          "roleA": "No occupation-specific licence was found for this page; work samples, credits and the ability to run a room carry the decision.",
          "roleB": "Audition and reel. Companies usually expect conservatory training or equivalent years; commercial projects weigh availability and how fast you pick up staging.",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "Most underrated friction",
          "roleA": "One fix ripples through the section, and then you have to make everyone actually change.",
          "roleB": "The person who spots the problem is rarely the person who can fix it, and a late report means performing with the risk.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Crossing routes on count eight after mark B disappears",
      "summary": "Paper scenario: an ensemble piece moves from a wide stage into a narrower rehearsal room. One of the two marks is gone, and both dancers are still running the old version.",
      "triggerLabel": "Old staging, new floor: ",
      "triggerBody": "The old chart reads: on count eight, dancer A reaches mark A and dancer B reaches mark B, crossing in opposite directions. The new room has no B mark and roughly one metre less usable width. They collided during rehearsal with no injury. Opening is in five days.",
      "triggerCaveat": "People, counts and dimensions are paper constructs for practising the reporting and revision order. They are not staging or safety advice and do not describe any company's practice.",
      "rows": [
        {
          "stage": "Confirm the facts",
          "roleLabel": "Dancer, floor side",
          "tone": "roleB",
          "verifiedFacts": "The collision happened on count eight, both were running the old staging, and the change in usable width and marks is documented.",
          "openGaps": "The record cannot show whether the version was never updated or was updated and never reached the room.",
          "actionAndApproval": "Report the count, positions and floor change, hold that section rather than improvising, and wait for a version."
        },
        {
          "stage": "Judge the fix",
          "roleLabel": "Choreographer, version side",
          "tone": "roleA",
          "verifiedFacts": "The old staging depends on two opposing marks; the new room allows one; a similar adjustment was made in the third section.",
          "openGaps": "Whether an offset crossing damages the later formation or the musical phrasing has not been tried.",
          "actionAndApproval": "Reorder the entrance, walk the full cast through it, then issue a new version; structural changes go to the director first."
        },
        {
          "stage": "Brief and perform",
          "roleLabel": "Rehearsal director, simulated",
          "tone": "roleA",
          "verifiedFacts": "The new version has been walked through and affects four dancers in two positions.",
          "openGaps": "A dancer who missed that rehearsal has not seen the change, and only three full calls remain before opening.",
          "actionAndApproval": "The rehearsal director names the effective performance, notifies the cast in writing and schedules a pickup; anyone who misses it does not go on."
        }
      ],
      "recoveryAcceptanceTitle": "What has to be true before the cast performs the new version",
      "recoveryAcceptanceCriteria": "The revised staging is written down with a version number, every cast member including absentees has run the full section once, and the floor marks match the new room. If any condition fails, hold the section. The choreographer and production director must approve an alternative for the new floor and the full cast must rehearse it before release.",
      "defenseLayerNote": "Separating the person who reports from the person who re-versions is the whole safeguard: dancers report accurately, choreographers judge and revise, rehearsal staff make the change reach every body on stage."
    },
    "payAndCerts": {
      "title": "Hourly medians are comparable. Guaranteed hours still matter.",
      "summary": "The two May 2025 employee estimates use hourly wages. Compare guaranteed work separately.",
      "salaryHeading": "Why no single ranking is offered here",
      "salaryBody": "The May 2025 U.S. OEWS reports an hourly median of $26.59 for choreographers, with the 10th percentile at $16.39 and 90th at $66.65. Dancers have $24.80 at the median, $14.88 at the 10th and $52.30 at the 90th. That is a $1.79 difference between published hourly medians, independent of how many hours either person actually works.\n\nThe wage estimates concern employees. Employment projections use a separate base and can include self-employment. The projection table lists roughly 4,700 choreographer jobs and 13,800 dancer jobs in 2025. Those counts do not determine what a contract pays for rehearsals, travel, or a cancelled performance. The hourly 25th and 75th percentiles for Choreographers are $20.00 and $36.40, respectively. The hourly 25th and 75th percentiles for Dancers are $17.23 and $38.36, respectively.\n\nThe practical difference in the United States is the contract. Company positions pay a weekly or annual salary under a collective bargaining agreement, with rehearsal weeks and layoff periods specified. Project work pays per performance or per rehearsal day, and the difference between being paid for rehearsal and being paid only for shows can exceed the difference between the two occupational medians. Ask which structure applies before comparing anything.",
      "certs": [
        {
          "name": "Choreography: no occupation-specific credential",
          "officialScope": "No licence or certificate was found that governs choreographic work. Hiring turns on produced work, credits and the ability to run a rehearsal room.",
          "workplaceBoundary": "The absence of a credential does not mean an open door: companies and producers set their own review, and union agreements can govern who may be engaged for covered work.",
          "verificationTips": "Ask what the reviewer will look at, whether a full work or an excerpt, and whether a live call is part of the process."
        },
        {
          "name": "Dancer: audition-based entry",
          "officialScope": "Entry runs through audition and reel. Conservatory training or equivalent years are the common expectation for company contracts; commercial engagements weigh availability and how quickly you absorb staging.",
          "workplaceBoundary": "A successful audition covers that engagement, not future seasons, and it confers no teaching credential if you later want to teach.",
          "verificationTips": "Confirm whether the audition is a solo, a set combination, or both, and whether callbacks are separate."
        }
      ],
      "interviewChecklistTitle": "Three questions before you sign",
      "interviewChecklistQuestions": [
        {
          "label": "Contract shape",
          "question": "Is this a company contract, a project engagement or per-show pay, and are rehearsal days compensated?"
        },
        {
          "label": "Volume",
          "question": "How many rehearsal hours per week, how long is the run, and is there a scheduled rest day in a multi-show week?"
        },
        {
          "label": "Credit and rights",
          "question": "How is credit worded, and does remounting, recording or commercial reuse require a separate agreement?"
        }
      ]
    },
    "checklist": {
      "title": "Two columns: craft you want, conditions you can hold",
      "summary": "Wanting to create does not oblige you to accept unpaid development time, and wanting to perform does not oblige you to accept a run with no recovery day. Mark the columns separately.",
      "skillsHeading": "Craft worth developing",
      "skillsOptions": [
        {
          "id": "document",
          "track": "roleA",
          "label": "Writing a section someone else can remount",
          "summary": "You would fix counts, marks and intent on paper rather than keeping the piece in your body.",
          "interviewQuestions": [
            "Does the company keep a staging archive, and who files revisions?"
          ]
        },
        {
          "id": "run-room",
          "track": "roleA",
          "label": "Getting a whole cast to actually change",
          "summary": "You are willing to repeat demonstrations and manage the dancer who cannot or will not adjust.",
          "interviewQuestions": [
            "How is rehearsal time allocated, and how are absentees caught up?"
          ]
        },
        {
          "id": "marks",
          "track": "roleB",
          "label": "A repeatable way to find your mark",
          "summary": "You log where you drift and use a consistent check rather than relying on memory.",
          "interviewQuestions": [
            "How many spacing and technical rehearsals happen before opening?"
          ]
        },
        {
          "id": "specific-report",
          "track": "roleB",
          "label": "Reporting a problem in a form someone can fix",
          "summary": "You name the count, the two people and the space available instead of saying it feels wrong.",
          "interviewQuestions": [
            "Who receives a floor problem, and what response time is normal?"
          ]
        }
      ],
      "conditionsHeading": "Conditions worth accepting",
      "conditionsOptions": [
        {
          "id": "tech-week",
          "track": "roleA",
          "label": "Long days through technical rehearsals",
          "summary": "You can hold a schedule of consecutive long calls and keep adjusting under time pressure.",
          "interviewQuestions": [
            "How many days does tech take, and how many hours per day?"
          ]
        },
        {
          "id": "credit",
          "track": "roleA",
          "label": "Shared authorship",
          "summary": "You accept that a director shapes the evening while you negotiate credit for your own section.",
          "interviewQuestions": [
            "How is credit worded, and who approves changes to my section?"
          ]
        },
        {
          "id": "wear",
          "track": "roleB",
          "label": "Wear and recovery",
          "summary": "You accept repetition and floor work, and take responsibility for warm-up and recovery routines.",
          "interviewQuestions": [
            "Is there access to a physio or rehabilitation resource, and what happens if I am injured?"
          ]
        },
        {
          "id": "run-length",
          "track": "roleB",
          "label": "Dense performance weeks",
          "summary": "You can sustain several shows a week with limited rest between them.",
          "interviewQuestions": [
            "How many shows in the run, and when is the scheduled day off?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Take the last staging change: who found the problem, who revised it, and how did the whole cast learn the new version?"
      ],
      "crossTrackNote": "The columns work across both jobs. Use a real rehearsal log, a staging chart and the contract language to test whether an engagement fits your craft and your conditions.",
      "offlinePrintHint": "Print the page, mark the two columns with different symbols, and sketch the revision chain in the margin."
    },
    "desktopExercise": {
      "sectionTitle": "A 5-minute paper exercise: one staging chart, one revision",
      "summary": "Work entirely on paper. Mark the conflict. Write a proposed revision and a separate dancer’s report, with the approver and response deadline.",
      "publicLinksHeading": "Sources you can check: ",
      "publicLinks": [
        {
          "label": "O*NET 27-2032.00",
          "href": "https://www.onetonline.org/link/details/27-2032.00",
          "note": "Task statements for choreographers."
        },
        {
          "label": "O*NET 27-2031.00",
          "href": "https://www.onetonline.org/link/details/27-2031.00",
          "note": "Task statements for dancers."
        },
        {
          "label": "BLS OEWS tables",
          "href": "https://www.bls.gov/oes/tables.htm",
          "note": "Wage survey entry point; note the differing units."
        }
      ],
      "factSummaryHeading": "Simulated staging note: ",
      "taskA": {
        "title": "Choreographer track: revision note",
        "instruction": "Write four lines: the conflict, the revised order and marks, the effect on later sections, and the version number with its effective performance. Name who confirms a structural change. Name both missing logs."
      },
      "taskB": {
        "title": "Dancer track: floor report",
        "instruction": "Write three lines: give the count, the two roles and the reported change in width. Propose the next safe rehearsal step and say who should respond by the next full call. Keep choreography changes with the choreographer. Name both missing logs."
      },
      "rubricTitle": "Self-check",
      "rubricHeading": "Two shared items plus one track",
      "rubricPassRule": "Both shared items and every item in your chosen track must be met.",
      "rubricItems": [
        "Shared one: name the count, the people and the space, not a feeling that it will collide.",
        "Shared two: separate a revision never issued from one issued but not delivered. Identify the two records.",
        "Choreographer track: give a restageable revision with an effective performance and its downstream effect.",
        "Dancer track: give a specific report with a deadline, without assuming authority to revise."
      ],
      "sampleAnswerALabel": "Choreographer track sample: ",
      "sampleAnswerA": "Revision v2 sends the two dancers through one another on count eight. B is gone and the room is about one metre narrower. Propose v3: dancer B moves to C on seven, then dancer A moves to A on eight after B reaches C. Test count nine and the next entrance at the next full call. Use v3 at opening only after approval. Refer whole-show changes to the director. Check the release entry and room receipt. Floor v2 alone cannot distinguish unissued from issued but undelivered.",
      "sampleAnswerBLabel": "Dancer track sample: ",
      "sampleAnswerB": "At count eight, v2 sends dancer A to mark A and dancer B to the canceled mark B along crossing routes. The room is about one metre narrower. Keep the passage on hold and ask the choreographer for a revised version and its effective rehearsal before the next full call. Check the release entry and room receipt. Both are absent here, so unissued and issued but undelivered remain possible.",
      "showPublicLinkNotes": true,
      "factSummary": "Paper construct. Ensemble section, eight dancers. Old chart: on count eight, A reaches mark A and B reaches mark B, crossing. The new room removes mark B and offers about one metre less usable width. Opening is in five days. Two full calls have already taken place.\n\nGiven conditions. The old chart still shows marks A and B. The new floor is taped to the old chart. One dancer missed the last call. The mock chart is revision v2. The room sketch marks candidate C outside A, inside the proposed lane. Only a staggered proposal may be tested: B goes to C on seven, then A goes to A on eight after B arrives. Count nine and the next section have not been tested. The choreographer replies before the next full call; the director confirms any change to the full show. No later release log or receipt is supplied."
    },
    "tools": {
      "title": "Pick the entry that matches where you are stuck",
      "summary": "Decide what you are holding: a company call, a staging chart, or only the wish to work on stage. Each entry answers one of those.",
      "cards": [
        {
          "id": "compare",
          "badge": "Check tasks",
          "meta": "Two roles",
          "tone": "neutral",
          "title": "Creative versus performing tracks",
          "description": "Choose a creation role and a performance role, then compare duties and working conditions.",
          "purposeHint": "Both calls say dance and you cannot tell who owns the version.",
          "ctaLabel": "Compare the tracks",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Plan next step",
          "meta": "Action sheet",
          "tone": "accent",
          "title": "Contract question planner",
          "description": "Write down what you need to ask about contract shape, rehearsal pay and credit.",
          "purposeHint": "The exercise raised questions that vanish once the room gets loud.",
          "ctaLabel": "Write it down",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Check interests",
          "meta": "60 items",
          "tone": "roleA",
          "title": "Creative or performing preference check",
          "description": "See whether you lean toward shaping structure or toward executing it on stage.",
          "purposeHint": "You want to stay in dance but not yet in which capacity.",
          "ctaLabel": "Check my lean",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "Check fit",
          "meta": "94 items",
          "tone": "roleB",
          "title": "Income stability inventory",
          "description": "Sort out how much rehearsal intensity, run density and irregular income you can hold.",
          "purposeHint": "Both tracks appeal, but project income worries you.",
          "ctaLabel": "Test the fit",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual profiles",
      "profileLinks": [
        {
          "label": "Choreographers",
          "href": "/en/career/jobs/choreographers"
        },
        {
          "label": "Dancers",
          "href": "/en/career/jobs/dancers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "How do I choose between choreographing and performing?",
        "answer": "Choose what you want to answer for. Choreography means owning the structure and the version, running the room and taking the credit and the criticism for the whole section. Performing means owning execution and the live relationship with partners. Both stand in the same studio, but only one of them decides what the last draft says."
      },
      {
        "id": "collision",
        "question": "If a dancer sees a collision coming, can they just fix it?",
        "answer": "Not the whole section. The workable move is to report the count, the two positions and the usable width, hold that passage, and wait for a version. The choreographer judges whether the fix damages later formations or the musical phrasing, then issues a version number and runs the full cast through it, including anyone who missed the call."
      },
      {
        "id": "entry",
        "question": "What does entry look like in the United States?",
        "answer": "Dancers enter through audition and reel, with conservatory training or equivalent years as the usual expectation for company contracts. For choreographers this page found no occupation-specific licence, so produced work, credits and the ability to run a rehearsal decide it. Union agreements can also govern who may be engaged for covered productions, which is worth checking before a first contract."
      },
      {
        "id": "pay",
        "question": "Can the two pay figures be compared?",
        "answer": "The U.S. May 2025 hourly medians are comparable at $26.59 for choreographers and $24.80 for dancers. To compare actual offers, count paid revisions and coaching for choreography, and paid rehearsals, performances and standby for dance. Annualize guaranteed hours only and list conditional cancellation or travel payments separately.\n\nFor the same city and grade, compare guaranteed calls and paid rehearsal time. List licensing or revision fees for the choreography role and performance, understudy or cancellation payments for the dancer separately. A call-sheet assistant has less evidence of artistic responsibility than someone who owns a revision or performs."
      },
      {
        "id": "automation",
        "question": "What can video review and motion capture take over?",
        "answer": "Recording and comparison: version-to-version review of rehearsal footage, spacing checks against a captured skeleton, digital staging charts that update in one place, and automatic show reports. They cannot decide whether a section should change, what it should become, or who goes on stage. Tools make the argument evidence-based; authorship and casting stay human."
      },
      {
        "id": "switch",
        "question": "What carries over between the two?",
        "answer": "A dancer moving into creation brings vocabulary, breath timing and an instinct for partner distance, and needs to add whole-cast staging, version records and the discipline of running a room. A choreographer moving back on stage has to retest their body against a role and accept being placed. Try one real revision on paper before committing."
      }
    ],
    "sourceGroups": [
      {
        "id": "wage",
        "title": "Wage and projection sources",
        "links": [
          {
            "label": "BLS OEWS data tables",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "May 2025 estimates; choreographers annual, dancers hourly."
          },
          {
            "label": "BLS OEWS percentile methods",
            "href": "https://www.bls.gov/oes/oes_perc.htm",
            "note": "How percentile wages are defined."
          },
          {
            "label": "BLS employment projections",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025-2035 outlook for both occupations."
          },
          {
            "label": "O*NET table: Choreographers (27-2032.00)",
            "href": "https://www.onetonline.org/link/localwages/27-2032.00",
            "note": "United States hourly wage row for Choreographers, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          },
          {
            "label": "O*NET table: Dancers (27-2031.00)",
            "href": "https://www.onetonline.org/link/localwages/27-2031.00",
            "note": "United States hourly wage row for Dancers, based on May 2025 BLS OEWS. Columns P10, P25, P50, P75 and P90."
          }
        ]
      },
      {
        "id": "occupation",
        "title": "Occupational profiles",
        "links": [
          {
            "label": "O*NET 27-2032.00",
            "href": "https://www.onetonline.org/link/details/27-2032.00",
            "note": "Task statements for choreographers."
          },
          {
            "label": "O*NET 27-2031.00",
            "href": "https://www.onetonline.org/link/details/27-2031.00",
            "note": "Task statements for dancers."
          }
        ]
      },
      {
        "id": "us-ooh-hourly-comparison",
        "title": "Comparable U.S. hourly wage rows",
        "links": [
          {
            "label": "BLS Dancers and Choreographers · Pay",
            "href": "https://www.bls.gov/ooh/entertainment-and-sports/dancers-and-choreographers.htm#tab-5",
            "note": "May 2025 hourly wages from the same survey."
          }
        ]
      }
    ]
  },
  {
    "pairId": "choreographers-vs-dancers",
    "locale": "zh-TW",
    "title": "舞蹈編創與排練指導 vs 舞者：換到較窄的場地，第八拍撞位誰來改",
    "shortTitle": "舞蹈編創與排練指導 vs 舞者",
    "description": "同一段舞從大舞台搬到較窄的排練場，兩位舞者在第八拍同時到達同一個標記點。本文比較誰定版本、誰回報問題、紀錄怎麼留、入行看什麼，以及兩份薪資資料為何不能直接比。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-29",
    "dateModified": "2026-11-29",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "動作與走位的版本由編創與排練指導決定，舞者在排練中發現問題、回報衝突，並照新版本執行。舞者可以說「這個拍點兩個人會同時到同一個位置」，但不能自己改整段走位；編創可以改進場順序與位置，也要把改動寫進版本紀錄、讓全組照同一版排練。出事時先分清是版本沒更新，還是更新了卻沒傳達到場上。",
      "roleA": {
        "badgeTitle": "舞蹈編創與排練指導",
        "riasecLabel": "何倫 前三維 ASE · 檔案碼 AS",
        "aliases": "職稱常寫「編舞家」「舞蹈編導」「排練指導」「動作設計」。在舞團、商業演出與影像專案裡，職責範圍差很多：有的只管一段，有的要帶整晚節目。",
        "keywords": "動作結構、走位調度、版本紀錄、帶排練"
      },
      "roleB": {
        "badgeTitle": "舞者與舞蹈表演人員",
        "riasecLabel": "何倫 前三維 ARS",
        "aliases": "招募常見「舞者」「群舞演員」「專案舞者」。同一個職稱在舞團可能是編制職，在商業專案可能是按場次計酬的臨時合作。",
        "keywords": "動作執行、拍點記憶、與夥伴距離、現場回報"
      },
      "interviewBoundaryTitle": "進組前問清三件事：誰定版本、改動怎麼通知、出事誰負責",
      "interviewBoundaryQuestions": [
        "走位改動由誰確認？改完用什麼方式通知全組，口頭還是書面？",
        "如果我發現走位會撞人或踩不到標記點，向誰回報、多久內要得到回覆？",
        "版本更新後如果有人還照舊版跳，責任怎麼算？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 AS 與 ARS。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "一個撞位問題，從排練場走到版本紀錄",
      "summary": "把一次走位衝突拆成兩條線：一條在排練場發現並回報，一條在編創端判斷與改版。兩條線在「全組照哪一版走」這個點上合流。",
      "ariaLabel": "場地變更後編創改版與舞者回報的分工與交接",
      "leftZoneTitle": "編創與排練指導這一側",
      "leftSteps": [
        {
          "title": "判斷影響",
          "detail": "看這一改會不會破壞整體隊形與音樂對位，必要時改整段"
        },
        {
          "title": "改版並試走",
          "detail": "調整進場順序或位置，讓全組照新版走一遍確認可行"
        },
        {
          "title": "記錄與交代",
          "detail": "更新版本號與走位圖，說明從哪一次排練起執行"
        }
      ],
      "centerZoneTitle": "同一份走位與版本紀錄",
      "upperBridge": {
        "title": "回報衝突",
        "line1": "拍點、位置與人數",
        "line2": "現場可用寬度"
      },
      "lowerBridge": {
        "title": "下發新版本",
        "line1": "改後的順序與標記點",
        "line2": "從哪一次排練開始適用"
      },
      "rightZoneTitle": "舞者這一側",
      "rightSteps": [
        {
          "title": "照版本執行",
          "detail": "記住本版走位與拍點，在排練中照同一版走完"
        },
        {
          "title": "發現衝突",
          "detail": "記下哪一拍、哪兩個位置會重疊，用紙面或錄影標出"
        },
        {
          "title": "回報並等待",
          "detail": "向編創或排練指導說明衝突，等新版本再改動作"
        }
      ]
    },
    "matrix": {
      "title": "選方向前，先把兩條線的差別攤開",
      "summary": "兩者在同一間排練場工作，但一個對整段結構負責，一個對自己與夥伴的位置負責。下表按決定、紀錄、交付、節奏、負荷、入行與摩擦七項對照。",
      "roleAColumn": "舞蹈編創與排練指導",
      "roleBColumn": "舞者",
      "expandButtonLabel": "展開其餘 2 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "authority",
          "dimension": "這一次誰決定",
          "roleA": "動作與走位的版本由編創決定，改整段還是只改一處也由其判斷；涉及整晚節目結構時還要與藝術總監或導演確認。",
          "roleB": "本版動作照編創要求執行；發現衝突可以提出，但不能自行改整段，也不能代替他人決定位置。",
          "defaultVisible": true
        },
        {
          "id": "records",
          "dimension": "紀錄的核心對象",
          "roleA": "版本號、走位圖、音樂對位、改動原因與生效場次。",
          "roleB": "個人標記點、與夥伴的距離、拍點提示、自己容易跑掉的段落。",
          "defaultVisible": true
        },
        {
          "id": "deliverable",
          "dimension": "交付物長什麼樣",
          "roleA": "一份可重新排練的版本說明，別人拿著它能把這段重排出來。",
          "roleB": "一次照新版本完成的排練或演出，加上對現場問題的具體回報。",
          "defaultVisible": true
        },
        {
          "id": "rhythm",
          "dimension": "節奏與場所",
          "roleA": "集中排練期與技術彩排期最忙，演出期還要盯場次微調。",
          "roleB": "排練與演出交替，演出季可能連續多場，身體恢復時間被壓縮。",
          "defaultVisible": true
        },
        {
          "id": "load",
          "dimension": "體力與身體風險",
          "roleA": "長時間站立示範與反覆走位，示範動作本身也有受傷風險。",
          "roleB": "高強度重複與地板動作，腳踝、膝蓋與腰背是常見耗損點。",
          "defaultVisible": true
        },
        {
          "id": "entry",
          "dimension": "入行怎麼核",
          "roleA": "本頁封存資料未列與該職務一一對應的證照；實際看作品、編創經歷與帶排練能力。",
          "roleB": "以試演與作品片段為主，舞團多要求科班訓練背景或同等年限，商業專案更看現場配合與檔期。",
          "defaultVisible": false
        },
        {
          "id": "friction",
          "dimension": "最容易被低估的摩擦",
          "roleA": "改一處會牽動整段，改完還要讓所有人真的改過來。",
          "roleB": "發現問題的人往往不是能改的人，報得太晚就只能帶著風險上台。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "第八拍兩條走位交錯，原 B 點已取消",
      "summary": "紙面情境：一段群舞從大舞台換到較窄的排練場，兩位舞者在第八拍從相對方向換位，其中一個標記點被取消，雙方仍照舊版走。",
      "triggerLabel": "舊版走位遇上新場地：",
      "triggerBody": "舊走位圖寫：第八拍甲到 A 點、乙到 B 點，兩人相對穿越。新場地取消 B 點，可用寬度比原舞台少約一公尺。排練時兩人在第八拍相撞，均未受傷。距首演還有五天。",
      "triggerCaveat": "人物、拍點與尺寸皆為紙面設定，只用來練習回報與改版順序，不構成排練或安全建議，也不代表任何團隊的實際做法。",
      "rows": [
        {
          "stage": "先核事實",
          "roleLabel": "舞者（執行側）",
          "tone": "roleB",
          "verifiedFacts": "相撞發生在第八拍，雙方都照舊版走位執行；新場地的可用寬度與標記點變化有現場紀錄。",
          "openGaps": "是版本沒更新，還是更新了卻沒傳達到場上，現有紀錄看不出來。",
          "actionAndApproval": "如實回報拍點、位置與場地變化，暫停該段單獨練習並等新版本；不自行改動整段。"
        },
        {
          "stage": "判斷改法",
          "roleLabel": "編創（版本側）",
          "tone": "roleA",
          "verifiedFacts": "舊版依賴兩個相對標記點，新場地只剩一個；同類調整在第三段有過先例。",
          "openGaps": "改成錯位穿越會不會影響後面的隊形與音樂對位，還沒試過。",
          "actionAndApproval": "改進場順序並讓全組試走一遍，確認可行後更新版本號；整晚結構若受影響，須與藝術總監確認。"
        },
        {
          "stage": "傳達與執行",
          "roleLabel": "排練指導（模擬）",
          "tone": "roleA",
          "verifiedFacts": "新版本已試走通過，改動涉及四人兩處位置。",
          "openGaps": "缺席當次排練的演員還沒看到新版；首演前只剩三次總排。",
          "actionAndApproval": "由排練指導確認新版生效場次，書面通知全組並安排補排；未參加補排者不得直接上台。"
        }
      ],
      "recoveryAcceptanceTitle": "什麼條件下可以照新版上台",
      "recoveryAcceptanceCriteria": "新版走位有書面紀錄與版本號、全組（含缺席者）都完成一次照新版的完整走位、場地標記點已依新場地重設，才照新版上台。任一條件缺漏就先暫停該段。替代走位須經編舞與導演確認符合新場地，並由全組補排通過後才放行。",
      "defenseLayerNote": "發現問題的人與能改版本的人分開，是這套流程的關鍵：舞者負責如實回報，編創負責判斷與改版，排練指導負責讓所有人真的改過來。"
    },
    "payAndCerts": {
      "title": "薪資與資格：一個按年、一個按小時，不換算比較",
      "summary": "勞動部職類別薪資調查公布到職類層級，本頁沒有取得這兩個職稱的單獨數字；美國資料一個按年薪、一個按時薪發布，單位不同，本頁不做換算後的高低結論。",
      "salaryHeading": "為什麼這裡不給一個高低的答案",
      "salaryBody": "勞動部 114 年職類別薪資調查以工業及服務業全時受僱員工為範圍，公布到職類層級，且不含政府機關、小學以上各級學校與自營作業者。編創與舞者在該調查中並未單獨成列，因此本頁不引用任何「本職稱平均月薪」，也不拿藝文產業整體的數字相減當成兩者差距。\n\n美國 BLS 2025 年 5 月 OEWS 同列兩職時薪。編創中位數 26.59 美元，低端十分位 16.39、高端 66.65；舞者中位數 24.80 美元，低端 14.88、高端 52.30。兩筆時薪中位可比較，相差 1.79 美元。全年帶薪時數與商演專案報價另算。\n\n回臺灣談實際收入，關鍵在合約形式：舞團編制依職等與演出場次計發；專案制按排練期與演出場次結算，排練是否有酬、交通與住宿誰負擔、取消場次怎麼算，都會明顯改變實際到手。面談時把這些問清楚，比看職類平均有用。",
      "certs": [
        {
          "name": "編創：無一一對應證照",
          "officialScope": "本頁封存資料未列與編創職務一一對應的證照；能力認定以作品、編創經歷與帶排練紀錄為主。",
          "workplaceBoundary": "沒有對應證照不等於沒有門檻：團隊與製作方會自設試排、面談或作品審查，標準各家不同。",
          "verificationTips": "問清對方看的是完整作品、片段還是現場試排，再準備對應材料。"
        },
        {
          "name": "舞者：以試演與作品片段核能力",
          "officialScope": "舞者入行主要靠試演與作品片段，舞團多要求科班訓練背景或同等年限，商業專案更看現場配合與可排檔期。",
          "workplaceBoundary": "試演通過只代表這一次被選中，不代表取得長期合約或教學資格；帶課另看教學經歷。",
          "verificationTips": "確認試演內容（自選片段還是指定組合）、是否需要即興，以及是否有複試。"
        }
      ],
      "interviewChecklistTitle": "簽約前先問清三件事",
      "interviewChecklistQuestions": [
        {
          "label": "合約形式",
          "question": "是舞團編制、專案合約還是按場次計酬？排練期有沒有酬勞？"
        },
        {
          "label": "工作量",
          "question": "一週排練幾次、每次多久？演出季連續幾場？中間有沒有休息日？"
        },
        {
          "label": "署名與權利",
          "question": "作品署名怎麼寫？後續重演、錄影與商業使用是否需要另外授權？"
        }
      ]
    },
    "checklist": {
      "title": "兩欄清單：想練什麼、能接受什麼",
      "summary": "技能與工作條件分開勾。想做編創的人，也要確認團隊給不給試排時間；願意上台的人，不必接受沒有休息日的連續場次。",
      "skillsHeading": "我想練的技能",
      "skillsOptions": [
        {
          "id": "document",
          "track": "roleA",
          "label": "把一段動作寫成別人能重排的說明",
          "summary": "願意用走位圖、拍點與文字把版本固定下來，而不是只留在自己身上。",
          "interviewQuestions": [
            "團裡有沒有固定的版本紀錄方式？改動由誰歸檔？"
          ]
        },
        {
          "id": "lead",
          "track": "roleA",
          "label": "帶一群人真的改過來",
          "summary": "願意重複示範、盯細節，也要處理有人跟不上或不願改的情況。",
          "interviewQuestions": [
            "排練時間怎麼分配？缺席的人怎麼補？"
          ]
        },
        {
          "id": "marks",
          "track": "roleB",
          "label": "把自己的標記點記成可複用的方法",
          "summary": "願意記下自己在哪些拍點容易跑掉，用固定方法校正位置。",
          "interviewQuestions": [
            "技術彩排與總排各有幾次？"
          ]
        },
        {
          "id": "report",
          "track": "roleB",
          "label": "把現場問題報得清楚可改",
          "summary": "願意說清哪一拍、哪兩個人、可用寬度多少，而不是只說「這裡不舒服」。",
          "interviewQuestions": [
            "發現問題後一般向誰回報？多久能得到回覆？"
          ]
        }
      ],
      "conditionsHeading": "我能接受的工作條件",
      "conditionsOptions": [
        {
          "id": "rehearsal",
          "track": "roleA",
          "label": "集中排練與技術期的高強度",
          "summary": "能接受連續多日長時間排練，並在技術期反覆調整。",
          "interviewQuestions": [
            "技術期一般幾天？每天排練多少小時？"
          ]
        },
        {
          "id": "credit",
          "track": "roleA",
          "label": "署名與改動的邊界",
          "summary": "能接受藝術總監對整晚結構有最終決定權，同時爭取自己段落的署名。",
          "interviewQuestions": [
            "作品署名怎麼定？他人改動我的段落要經誰同意？"
          ]
        },
        {
          "id": "body",
          "track": "roleB",
          "label": "身體耗損與恢復",
          "summary": "能接受高強度重複與地板動作，也要自己安排暖身、收操與恢復。",
          "interviewQuestions": [
            "有沒有可聯繫的復健資源？受傷期間如何安排？"
          ]
        },
        {
          "id": "season",
          "track": "roleB",
          "label": "演出季的連續場次",
          "summary": "能接受一段時間內高頻演出，中間休息有限。",
          "interviewQuestions": [
            "一個演出季幾場？連續幾場後有休息？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "拿最近一次場地變更為例：誰發現的、怎麼改版、誰通知全組？"
      ],
      "crossTrackNote": "兩欄分屬不同職缺也有用。用真實的排練紀錄、版本說明與合約條文，判斷這個職缺是否同時符合你的技能興趣與工作條件。",
      "offlinePrintHint": "列印後用兩種記號分別勾技能與條件，再把團隊的改版流程畫在空白處。"
    },
    "desktopExercise": {
      "sectionTitle": "5 分鐘紙上試做：一張走位圖，一次改版",
      "summary": "全程紙上完成。標出衝突，分別寫改版提案和舞者回報，說明由誰確認以及回覆期限。",
      "publicLinksHeading": "可以查的公開原件：",
      "publicLinks": [
        {
          "label": "勞動部 114 年職類別薪資調查",
          "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
          "note": "職類層級薪資資料，可對照職缺所屬職類。"
        },
        {
          "label": "O*NET 27-2032.00 任務條目",
          "href": "https://www.onetonline.org/link/details/27-2032.00",
          "note": "用於對照編創職責，不代表臺灣聘用條件。"
        },
        {
          "label": "O*NET 27-2031.00 任務條目",
          "href": "https://www.onetonline.org/link/details/27-2031.00",
          "note": "用於對照舞者職責。"
        }
      ],
      "factSummaryHeading": "模擬走位說明：",
      "taskA": {
        "title": "編創軌 · 改版說明",
        "instruction": "寫四行：衝突點、改後的順序與位置、對後續段落的影響、版本號與生效場次。寫明若影響整晚結構需與誰確認。 另寫需要查的發行與收件紀錄，並說明目前能確認哪一步。"
      },
      "taskB": {
        "title": "舞者軌 · 現場回報單",
        "instruction": "寫三行：哪一拍、哪兩個人、可用寬度多少；你已做的處理；你需要誰在多長時間內回覆。不得自行改整段。 另寫需要查的發行與收件紀錄，並說明目前能確認哪一步。"
      },
      "rubricTitle": "自查要點",
      "rubricHeading": "共同兩項加所選一軌",
      "rubricPassRule": "共同兩項與所選一軌全部做到，才算完成。",
      "rubricItems": [
        "共同一｜寫清拍點、人員與空間三個要素，不用「感覺會撞」這種描述。",
        "共同二｜區分新版尚未發行與已發行但未傳到現場，寫出要查發行與收件紀錄。",
        "編創軌｜給出可重排的改版與生效場次，寫明對後續段落的影響。",
        "舞者軌｜給出具體回報與等待條件，不代替編創改版。"
      ],
      "sampleAnswerALabel": "編創軌樣答：",
      "sampleAnswerA": "第 8 拍舊 v2 為甲乙交叉到 A、B，B 已取消、場地少約一公尺。擬 v3：乙第 7 拍先到 C，乙到位後，甲第 8 拍去 A。第 9 拍和下一段留待總排驗證；核可後首演用。影響整晚時報藝術總監。查新版發行單和排練場收件紀錄。現場只有 v2，還不能區分未發行與已發未達。",
      "sampleAnswerBLabel": "舞者軌樣答：",
      "sampleAnswerB": "第 8 拍舊 v2 讓甲乙各到 A、B 並交叉，B 已取消、場地少約一公尺。本段先暫停。請編創在下次總排前給新版及生效場次，未收到不移地貼。查新版編號、發行時間與排練場收件紀錄。兩項皆未附，還不能區分未發行或已發未達。",
      "showPublicLinkNotes": true,
      "factSummary": "紙面設定。 群舞一段，八人。舊版：第八拍甲到 A 點、乙到 B 點，兩人相對穿越。新場地取消 B 點，可用寬度比原舞台少約一公尺。首演還有五天，已完成兩次總排。\n\n已知條件。 舊版走位圖仍有 A、B 兩點標註；新場地地面已照舊圖貼標；有一名演員上次總排缺席。 模擬舊圖是 v2。場地圖另給試排點 C，畫在 A 點外側的預留線內。先提錯開出發：乙第 7 拍先到 C，乙到位後甲第 8 拍去 A；第 9 拍和下一段尚未試排。編創在下次總排前回覆，影響整晚的變更由藝術總監確認。 資料只附現場 v2，無新版發行或送達紀錄。"
    },
    "tools": {
      "title": "從你卡住的那一步挑一個入口",
      "summary": "先看手上是哪份資料：一份團隊招募、一張走位圖，還是只有一個「想跳舞」的念頭。四個入口各解決一件事。",
      "cards": [
        {
          "id": "compare",
          "badge": "核任務",
          "meta": "雙職對照",
          "tone": "neutral",
          "title": "職業對照工具",
          "description": "手動選一個編創職和一個表演職，逐項看任務與工作環境。",
          "purposeHint": "兩份招募都寫舞蹈相關，卻分不清誰定版本、誰執行時使用。",
          "ctaLabel": "手選兩職",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記下一步",
          "meta": "行動紀錄",
          "tone": "accent",
          "title": "職業探索工作表",
          "description": "把要問的合約形式、排練酬勞與署名安排寫成一頁。",
          "purposeHint": "試做之後想追問團隊實際流程，但怕面談時問漏。",
          "ctaLabel": "打開工作表",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "看興趣",
          "meta": "60 題",
          "tone": "roleA",
          "title": "何倫職業興趣測驗",
          "description": "看你更願意長期做創作與調度，還是做執行與配合。",
          "purposeHint": "還沒定方向，只知道想留在表演相關行業時先做這一項。",
          "ctaLabel": "看職業興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "assessment",
          "badge": "核工作偏好",
          "meta": "94 題",
          "tone": "roleB",
          "title": "費馬職業測驗",
          "description": "整理你能接受的排練強度、演出季密度與收入不穩定。",
          "purposeHint": "兩個方向都不排斥，但不清楚自己受不受得了專案制收入。",
          "ctaLabel": "看工作偏好",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "兩份單職檔案",
      "profileLinks": [
        {
          "label": "舞蹈編創與排練指導",
          "href": "/zh-TW/career/jobs/choreographers"
        },
        {
          "label": "舞者與舞蹈表演人員",
          "href": "/zh-TW/career/jobs/dancers"
        }
      ]
    },
    "faqs": [
      {
        "id": "choose",
        "question": "編創與舞者怎麼選？",
        "answer": "看你想對什麼負責。願意對整段結構與版本負責、喜歡帶人排練並處理調度，就往編創方向走；願意對執行品質與現場配合負責、喜歡用身體完成作品，就走表演方向。兩者在同一間排練場工作，但一個定版本，一個執行版本，用「誰改最後一句」就能分辨。"
      },
      {
        "id": "collision",
        "question": "舞者發現走位會撞人，能自己改嗎？",
        "answer": "不能自己改整段。可行做法是先把拍點、人員與可用寬度說清，回報給編創或排練指導，暫停該段並等新版本。編創判斷改動會不會影響後續隊形與音樂對位，改完要更新版本號並讓全組（含缺席者）走一遍，才算真正落實。"
      },
      {
        "id": "tw-entry",
        "question": "在臺灣入行需要什麼條件？",
        "answer": "兩者在本頁封存資料中都沒有與職務一一對應的證照。舞者主要靠試演與作品片段，舞團多要求科班訓練背景或同等年限；編創靠作品、編創經歷與帶排練能力，團隊與製作方會自設試排或作品審查。投遞前問清對方看的是完整作品、片段還是現場試排。"
      },
      {
        "id": "pay",
        "question": "兩者的收入可以直接比嗎？",
        "answer": "美國 2025 年 5 月 OEWS 同列兩職時薪，編創中位 26.59 美元、舞者 24.80 美元，兩者相差 1.79 美元。全年支薪時數須照合約核對，臺灣也不能用藝文業均值估兩個職名差。\n\n同縣市同資歷，先按保證上工時數與場次折算保底。編創的授權、修訂及帶排另列，舞者的演出、替補及取消給付另列。若只負責點名與轉發通知，不宜用有編排或表演責任的行情估。"
      },
      {
        "id": "automation",
        "question": "錄影回放與動作捕捉能接手哪些工作？",
        "answer": "記錄與比對最容易被接手：把排練錄下來做版本對照、用動作捕捉核對隊形間距、把走位圖數位化便於改版、自動產生場次表。不能接手的是判斷與責任：這一段該不該改、改成什麼、誰上台。工具能讓討論有依據，署名與上台安排仍由人決定。"
      },
      {
        "id": "switch",
        "question": "兩者之間轉換，哪些經驗帶得走？",
        "answer": "舞者轉編創，帶得走的是動作語彙、呼吸節奏與對夥伴距離的理解，要補的是全組調度、版本紀錄與帶人排練；編創轉表演，要依角色重新測試身體條件與動作要求，並適應被安排的位置。轉換前先用一段真實作品做一次紙上改版，看自己是否願意長期做這類判斷。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-pay",
        "title": "臺灣薪資資料",
        "links": [
          {
            "label": "勞動部 114 年職類別薪資調查",
            "href": "https://www.mol.gov.tw/1607/1632/1633/90814/post",
            "note": "工業及服務業全時受僱員工，職類層級；不含政府機關、小學以上學校與自營作業者。"
          }
        ]
      },
      {
        "id": "us-reference",
        "title": "美國資料（僅作境外參考）",
        "links": [
          {
            "label": "BLS OEWS 資料表入口",
            "href": "https://www.bls.gov/oes/tables.htm",
            "note": "2025 年 5 月全國估計；編創按年薪、舞者按小時發布，單位不同。"
          },
          {
            "label": "BLS 職業預測表",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "2025–2035 年就業預測，市場為美國。"
          }
        ]
      },
      {
        "id": "occupation",
        "title": "職業任務對照",
        "links": [
          {
            "label": "O*NET 27-2032.00",
            "href": "https://www.onetonline.org/link/details/27-2032.00",
            "note": "美國編創任務條目，不構成臺灣聘用依據。"
          },
          {
            "label": "O*NET 27-2031.00",
            "href": "https://www.onetonline.org/link/details/27-2031.00",
            "note": "美國舞者任務條目。"
          }
        ]
      },
      {
        "id": "us-ooh-hourly-comparison",
        "title": "美國同表時薪",
        "links": [
          {
            "label": "BLS Dancers and Choreographers · Pay",
            "href": "https://www.bls.gov/ooh/entertainment-and-sports/dancers-and-choreographers.htm#tab-5",
            "note": "2025 年 5 月兩職同表時薪。"
          }
        ]
      }
    ]
  }
];
